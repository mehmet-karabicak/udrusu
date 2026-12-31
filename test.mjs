import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
process.env.HALA_DATA=mkdtempSync(join(tmpdir(),'udrusu-'))
delete process.env.RAILWAY_PROJECT_ID
delete process.env.UDRUSU_HOSTED
const {api}=await import('./server.mjs')
test('origin, registration, sync conflict, profile, logout and login',async()=>{
 const origin='http://localhost:3417'
 let cookie=''
 async function call(action,data={},status=200,source=origin){
  const r=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin:source,cookie,'content-type':'application/json'},body:JSON.stringify({action,...data})}))
  assert.equal(r.status,status)
  cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie
  return r.json()
 }
 await call('load',{},403,'https://example.org')
 const credentials={email:'test@example.org',password:crypto.randomUUID()}
 const {user}=await call('register',{...credentials,name:'Test'})
 assert.equal(user.courseAdmin,false)
 const priorKey=process.env.OPENAI_API_KEY
 try{
  process.env.OPENAI_API_KEY='mock'
  const blocked=await call('ask',{id:user.id,set:0,word:-1,question:'Why?',history:[]})
  assert.equal(blocked.verificationRequired,true)
 }finally{if(priorKey===undefined)delete process.env.OPENAI_API_KEY;else process.env.OPENAI_API_KEY=priorKey}
 const id=user.id
 await call('ask',{id,set:100,word:-1,question:'Why?',history:[]},400)
 if(!process.env.OPENAI_API_KEY&&!(await import('node:fs')).existsSync('.env.local'))assert.equal((await call('ask',{id,set:0,word:-1,question:'Why?',history:[]})).offline,true)
 const data={id,rev:0,progress:{halaMadinaB1L1:'{"0":{"best":6}}'}}
 await call('sync',data)
 await call('sync',data,409)
 await call('profile',{id,name:'Student',settings:{english:18,arabic:32,question:22,answer:18,goal:10,vowels:'full'}})
 const settings=(await call('load')).user.settings
 assert.equal(user.limits.questions,1)
 await call('profile',{id,name:'Student',settings:{...settings,palette:'blue'}},403)
 await call('profile',{id,name:'Test',settings:{...settings,vowels:'adaptive'}},403)
 await call('access',{id,feature:'exports'},403)
 assert.equal((await call('load',{})).user.library,null)
 await call('access',{id,feature:'reading',index:0},403)
 await call('access',{id,feature:'reading',index:2},403)
 await call('access',{id,feature:'reading',index:3},403)
 const journal=Object.fromEntries(Array.from({length:11},(_,i)=>[i+'-rule',{note:'',highlight:''}]))
 await call('sync',{id,rev:1,progress:{halaStudy2:JSON.stringify({journal})}},403)
 await call('billing',{id,change:'monthly'})
 assert.equal((await call('load')).user.limits.questions,20)
 await call('access',{id,feature:'exports'})
 assert.equal((await call('billing',{id,change:'cancel'})).billing.cancelled,true)
 assert.equal((await call('billing',{id,change:'resume'})).billing.history.length,1)
 assert.equal(settings.theme,'light')
 await call('profile',{id,name:'Student',settings:{...settings,theme:'unknown'}},400)
 await call('profile',{id,name:'Student',settings:{...settings,palette:'unknown'}},400)
 await call('profile',{id,name:'Student',settings:{...settings,vowels:'adaptive',theme:'dark',palette:'blue',language:'Urdu'}})
 await call('logout')
 assert.equal((await call('load')).user,null)
 const login=await call('login',credentials)
 assert.equal(login.user.name,'Student')
 assert.equal(login.user.settings.theme,'dark')
 assert.equal(login.user.settings.palette,'blue')
 assert.equal(login.user.settings.vowels,'adaptive')
 assert.equal(login.user.settings.language,'Urdu')
 await call('access',{id,feature:'reading',index:0})
 const {morning,morningVocabulary}=login.user.library
 const {voyage,voyageVocabulary}=login.user.library
 assert.equal(voyage.length,16)
 for(const [ar,en,gloss] of voyage){
  const words=ar.replace(/[.،؟:]/g,'').split(' ')
  assert.equal(words.length,gloss.split('|').length)
  for(const w of words)assert.ok(voyageVocabulary[w],w)
 }
 assert.equal(morning.length,10)
 assert.deepEqual(morning.map(([ar])=>morningVocabulary[ar.split(' ')[0]][0]),['فَتَحَ','كَانَ','خَرَجَ','مَشَى','شَمَّ','وَقَفَ','اِشْتَرَى','وَضَعَ','رَجَعَ','أَكَلَ'])
 assert.equal(morningVocabulary['فَتَحْتُ'][1],'he opened')
 assert.deepEqual(login.user.progress,data.progress)
 await call('sync',{id,rev:login.user.rev,progress:{halaStudy2:JSON.stringify({journal,readers:{24:true}})}})
 await call('billing',{id,change:'cancel'})
 const {DatabaseSync}=await import('node:sqlite')
 const local=new DatabaseSync(join(process.env.HALA_DATA,'hala.sqlite'))
 local.prepare("UPDATE demo_plans SET info=json_set(info,'$.end',1) WHERE uid=?").run(id)
 local.close()
 const expired=(await call('load')).user
 assert.equal(expired.plan,'Free')
 assert.equal(expired.settings.vowels,'full')
 assert.equal(Object.keys(JSON.parse(expired.progress.halaStudy2).journal).length,11)
 await call('access',{id,feature:'exports'},403)
 await call('sync',{id,rev:expired.rev,progress:expired.progress})
 await call('sync',{id,rev:expired.rev+1,progress:{halaStudy2:JSON.stringify({readers:{30:true}})}},403)
 await call('delete',credentials)
})

test('email verification, welcome, reset, revocation and security notices',async t=>{
 process.env.NODE_ENV='test'
 process.env.RESEND_API_KEY='mock'
 const mails=[]
 t.mock.method(globalThis,'fetch',async(url,req)=>{
  if(url==='https://api.openai.com/v1/responses')return Response.json({status:'completed',usage:{input_tokens:600,output_tokens:100},output:[{content:[{type:'output_text',text:'Verified reply'}]}]})
  assert.equal(url,'https://api.resend.com/emails')
  mails.push(JSON.parse(req.body))
  return Response.json({id:'test'})
 })
 const origin='http://localhost:3417'
 let cookie=''
 const credentials={name:'Demo',email:'demo@example.org',password:crypto.randomUUID()}
 async function call(action,data={},status=200,session=cookie){
  const r=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin,cookie:session,'content-type':'application/json'},body:JSON.stringify({action,...data})}))
  const result=await r.json()
  assert.equal(r.status,status,action+' '+result.error)
  cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie
  return result
 }
 const pin=()=>mails.at(-1).text.match(/\b\d{8}\b/)[0]
 assert.equal((await call('register',credentials)).pending,true)
 assert.equal((await call('load')).user,null)
 const emailCode=pin()
 await call('register',{...credentials,emailCode:'incorrect'},400)
 await call('requestVerification',{email:credentials.email},429)
 const result=await call('register',{...credentials,emailCode})
 assert.equal(result.user.verified,true)
 const oldKey=process.env.OPENAI_API_KEY
 try{
  process.env.OPENAI_API_KEY='mock'
  const question={id:result.user.id,set:0,word:-1,question:'Why?',history:[]}
  assert.equal((await call('ask',question)).answer,'Verified reply')
  assert.equal((await call('ask',question)).limited,true)
 }finally{if(oldKey===undefined)delete process.env.OPENAI_API_KEY;else process.env.OPENAI_API_KEY=oldKey}
 assert.equal(result.recovery,null)
 const {sendWeeklyReports}=await import('./server.mjs')
 const id=result.user.id,weekDate=new Date('2026-12-28T14:00:00Z')
 const d=Date.UTC(2026,11,25)/86400000
 const log={days:{[d]:{answers:5,right:4,words:3,sets:1,topics:{8:[0,1]}}},journal:{'0-rule':{note:'PRIVATE',highlight:''}}}
 await call('sync',{id,rev:0,progress:{halaStudy2:JSON.stringify(log)}})
 await sendWeeklyReports(weekDate)
 assert.equal(mails.length,2)
 const options={english:18,arabic:32,question:22,answer:18,goal:10,vowels:'full'}
 await call('profile',{id,name:'Demo',settings:{...options,weeklyEmail:true}},403)
 await call('billing',{id,change:'annual'})
 await call('profile',{id,name:'Demo',settings:{...options,weeklyEmail:true}})
 await sendWeeklyReports(weekDate)
 await sendWeeklyReports(weekDate)
 assert.equal(mails.length,3)
 const weekly=mails.pop()
 assert.match(weekly.text,/4 of 5 correct/)
 assert.doesNotMatch(weekly.text,/PRIVATE/)
 assert.equal(JSON.parse((await call('load')).user.progress.halaStudy2).journal['0-rule'].note,'PRIVATE')
 await call('profile',{id,name:'Demo',settings:options})
 assert.match(mails[1].from,/hello@udrusu.com/)
 const old=cookie
 cookie=''
 await call('register',{...credentials,emailCode},400)
 await call('requestReset',{email:credentials.email})
 const code=pin()
 const reset={email:credentials.email,emailCode:code,password:crypto.randomUUID()}
 await call('reset',reset)
 assert.match(mails.at(-1).from,/security@udrusu.com/)
 assert.equal((await call('load',{},200,old)).user,null)
 await call('reset',reset,400,'')
 await call('password',{current:reset.password,password:crypto.randomUUID()})
 assert.equal(mails.length,5)
 await call('requestReset',{email:'unknown@example.org'},200,'')
 assert.equal(mails.length,5)
 delete process.env.RESEND_API_KEY
})

test('checkpoint order and marks persist across sessions, stale updates and invalid attempts are rejected',async()=>{
 const origin='http://localhost:3417'
 async function request(action,data,cookie='',status=200){
  const response=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin,cookie,'content-type':'application/json'},body:JSON.stringify({action,...data})}))
  assert.equal(response.status,status)
  return {user:(await response.json()).user,cookie:response.headers.get('set-cookie')?.split(';')[0]}
 }
 const credentials={email:'checkpoint@example.org',password:crypto.randomUUID()}
 const first=await request('register',{...credentials,name:'Learner'})
 const id=first.user.id
 const questions=Array.from({length:20},(_,i)=>({kind:'tiles',prompt:'Build a sentence',set:i%16,b:'هذا قلم',reason:'Two words',options:['قلم','هذا','ذلك']}))
 const attempt={questions,marks:[true,false,true]}
 const progress=d=>({halaStudy2:JSON.stringify({attempts:{1:d}})})
 await request('sync',{id,rev:0,progress:progress(attempt)},first.cookie)
 const second=await request('login',credentials)
 assert.deepEqual(JSON.parse(second.user.progress.halaStudy2).attempts[1],attempt)
 await request('sync',{id,rev:second.user.rev,progress:progress({...attempt,marks:[1]})},second.cookie,400)
 await request('sync',{id,rev:second.user.rev,progress:progress({...attempt,marks:[]})},second.cookie)
 await request('sync',{id,rev:second.user.rev,progress:progress(attempt)},first.cookie,409)
})

test('page assembly, branding and design tokens',async()=>{
 const {page}=await import('./server.mjs')
 const html=await page().text()
 assert.doesNotMatch(html,/<!-- include |\{\{udrusuWordmark\}\}|\/\*lessonAudio\*\//)
 const scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
 assert.ok(scripts.length>=5)
 for(const [,source] of scripts)assert.doesNotThrow(()=>new Function(source))
 assert.ok(html.match(/class=udBrand/g)?.length>=5)
 const css=[...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n')
 for(const [,token] of css.matchAll(/var\((--(?:ui-|brand-|control-)[\w-]+)/g)){
  assert.ok(css.includes(token+':'),'Missing design token '+token)
 }
 assert.match(css,/\.night\{color-scheme:dark/)
 assert.match(css,/prefers-reduced-motion:reduce/)
})

test('Book 1 assembles all lessons, exercises, references and vocabulary',async()=>{
 const {assemble}=await import('./src/page.mjs')
 const html=assemble()
 const source=html.slice(html.indexOf('const categories='),html.indexOf('function arabicAnswer'))
 const {course,words,outlines,extracts,meanings}=new Function(source+'\nreturn {course,words,outlines,extracts,meanings}')()
 assert.equal(outlines.length,23)
 assert.equal(course.length,92)
 assert.equal(extracts.length,92)
 assert.equal(meanings.length,92)
 assert.ok(words.length>=326)
 for(const [i,set] of course.entries()){
  assert.equal(set[6].length,6,'Exercise count in set '+(i+1))
  assert.ok(set[0]&&set[2]&&set[3]&&set[5]&&extracts[i][1]&&meanings[i].length,'Missing content for set '+(i+1))
 }
})

test('Qur’an links, verse references and coverage follow completed sets',async()=>{
 const {assemble}=await import('./src/page.mjs')
 const html=assemble()
 const source=html.slice(html.indexOf('const qIndex='),html.indexOf('function qParts('))
 const {chapters,qIndex,qStats,verseRef}=new Function(source+';return {chapters,qIndex,qStats,verseRef}')()
 assert.equal(chapters.length,7)
 assert.equal(qIndex.total,77429)
 assert.equal(qStats({}).count,0)
 const progress={}
 for(let i=0;i<92;i++){
  const previous=qStats(progress)
  progress[i]={best:6}
  const current=qStats(progress)
  assert.ok(current.count>=previous.count&&current.verses>=previous.verses)
  assert.ok(current.verses<=6236&&current.count<=qIndex.total)
  assert.equal(current.complete,Object.values(qIndex.ready).filter(n=>n<=i+1).length)
 }
 for(const [id,,lines] of chapters){
  lines.forEach(([ar,tr,set],v)=>{
   const ref=verseRef(id,v)
   assert.equal(ar.split(' ').length,tr.split('|').length,ref)
   assert.equal(ar.split(' ').length,qIndex.passages[ref].length,ref)
   assert.ok(set>=0&&set<92)
  })
 }
 assert.equal(verseRef(2,0),'2:255')
 assert.equal(qIndex.passages['113:2'][0],15)
 assert.equal(qIndex.passages['2:255'][19],4)
})

test('practice follows completed sets, recorded files, word familiarity and specific errors',async()=>{
 const {page,lessonAudio}=await import('./server.mjs')
 const html=await page().text()
 const source=html.slice(html.indexOf('const categories='),html.indexOf('function arabicAnswer'))
 const skills=html.slice(html.indexOf('const pauseFormIds='),html.indexOf('function wordAudio(i)'))+html.slice(html.indexOf('function adaptive(text)'),html.indexOf('function weekSummary('))
 const feedback=html.slice(html.indexOf('const contrastNotes='),html.indexOf('function notebookFeedback'))
 const cards={},saved={}
 const api=new Function('cards','saved',source+'\n'+feedback+'\n'+skills+`
 const record=k=>cards[k]||{level:0}
 const clean=x=>x.replace(/[ً-ْٰـ]/g,'')
 const ids=()=>words.map((_,i)=>i).filter(i=>saved[words[i].set])
 const shuffle=a=>[...a].reverse()
 const task=(set,kind,prompt,a,b,reason)=>({set,kind,prompt,a,b,reason})
 const mastery=i=>record('w'+i).level>=3&&record('r'+i).level>=2
 const num=i=>String(i+1).padStart(2,'0')
 const lessonClips=new Set(${JSON.stringify([...lessonAudio])})
 const wordPath=i=>'/audio/lesson-'+num(words[i].unit)+'/word-'+num(i)+'.mp3'
 const isolateArabic=s=>s
 return {words,wordPath,adaptive,transformTasks,listeningTasks,vocalTasks,explainChoice}`)(cards,saved)
 assert.equal(api.transformTasks().length,0)
 assert.equal(api.listeningTasks().length,0)
 saved[0]={best:6}
 assert.equal(api.adaptive('قَلَمٌ'),'قَلَمٌ')
 cards.w2={level:1}
 assert.equal(api.adaptive('قَلَمٌ'),'قلمٌ')
 cards.w2.level=3;cards.r2={level:2}
 assert.equal(api.adaptive('قَلَمٌ'),'قلم')
 cards.r2.missed=true
 assert.equal(api.adaptive('قَلَمٌ'),'قَلَمٌ')
 assert.match(api.explainChoice('فِي بَيْتٌ','فِي بَيْتٍ'),/below/)
 assert.match(api.explainChoice('فِي الْبَيْتِ','فِي بَيْتٍ'),/article/)
 for(let i=0;i<92;i++)saved[i]={best:6}
 for(const t of api.transformTasks()){
  const target=t.b.split(' '),other=t.alt.split(' ')
  assert.equal(target.length,t.a.split(' ').length)
  target.forEach((w,i)=>assert.notEqual(w,other[i]))
 }
 assert.ok(api.vocalTasks().length)
 assert.equal(lessonAudio.size,326)
 for(let i=0;i<326;i++)assert.ok(lessonAudio.has(api.wordPath(i)))
 const audio=api.listeningTasks()
 assert.deepEqual(new Set(audio.map(t=>t.kind)),new Set(['select','recognize','recall','tiles']))
 for(const t of audio)assert.ok(lessonAudio.has(api.wordPath(t.audioId)))
})

test('grammar review separates vocabulary, limits same-day gains and prioritizes misses',async()=>{
 const {assemble}=await import('./src/page.mjs')
 const {topics,weekSummary}=await import('./src/learning/week.mjs')
 const html=assemble()
 const code=html.slice(html.indexOf('const topicOf='),html.indexOf('state.journal??='))
 let day=Date.UTC(2026,11,21)/86400000
 const state={}
 const t=new Function('state','today','topics',`
 const saved={0:true,16:true},acct={active:true},record=()=>({due:today()})
 ${code}
 return {evidence,priorities,topicOf}`)(state,()=>day,topics)
 for(let i=0;i<92;i++)assert.ok(t.topicOf(i)>=0)
 t.evidence(16,'word',true,'',false)
 assert.equal(Object.keys(state.concepts).length,0)
 t.evidence(16,'first',true)
 t.evidence(16,'second',true)
 const c=state.concepts[t.topicOf(16)]
 assert.equal(c.due,day+1)
 day++
 t.evidence(16,'third',true)
 assert.equal(c.due,day+3)
 const r=weekSummary(day-1,state.days,{'Mon Dec 21 2026':180})
 assert.equal(r.active,2)
 assert.equal(r.minutes,3)
 assert.equal(r.answers,4)
 assert.deepEqual(r.strong,[t.topicOf(16)])
 t.evidence(16,'third',false)
 assert.equal(c.due,day)
 assert.equal(t.priorities()[0].focus,16)
})

test('Book 1 final samples all parts and keeps the final three lessons in focus',async()=>{
 const {page}=await import('./server.mjs')
 const html=await page().text()
 const extract=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b))
 const source=extract('const categories=','function arabicAnswer')+
  extract('const checkpoints=[','const roman=')+
  extract('const task=(set,kind','let run=[],pos=')
 const generate=new Function('state','shuffle',source+'\nreturn exam(6)')
 for(let tries=0;tries<4;tries++){
  const tasks=generate({tests:{6:{tries}}},a=>tries<2?[...a].reverse():[...a])
  assert.equal(new Set(tasks.map(t=>t.set)).size,20)
  assert.deepEqual([0,1,2,3,4,5].map(j=>tasks.filter(t=>Math.floor(t.set/16)===j).length),[2,3,3,3,3,6])
  for(const lesson of [20,21,22])assert.equal(tasks.filter(t=>Math.floor(t.set/4)===lesson).length,2)
  assert.ok(tasks.every(t=>t.prompt&&t.reason&&t.b))
 }
})

test('Graded readings have aligned glosses and two distinct comprehension checks',async()=>{
 const {page}=await import('./server.mjs')
 const html=await page().text()
 const {readers:readings}=await import('./src/book-readings.mjs')
 assert.ok(!html.includes(readings[0][2]))
 assert.equal(readings.length,12)
 for(const [n,title,ar,gloss,en,note,...checks] of readings){
  assert.ok(n>=1&&n<=92&&title&&en&&note)
  assert.equal(ar.split(' ').length,gloss.split('|').length,title)
  assert.equal(checks.length,2)
  for(const q of checks){
   assert.equal(q.length,5)
   assert.equal(new Set(q.slice(1,4)).size,3)
  }
 }
})

test('Ask Udrusu uses the selected example, completed references and linguistic scope',async()=>{
 const {page}=await import('./server.mjs')
 const html=await page().text()
 const slice=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b))
 const saved={0:true,12:true}
 const answer=new Function('saved',slice('const categories=','function arabicAnswer')+
 slice('const roman=','const dateLabel=')+
 slice('const tutorTokens=', 'function tutorReply(')+'function tutorReply('+html.split('function tutorReply(')[1].split('\n}')[0]+'\n}\nreturn tutorReply')(saved)
 assert.match(answer(0,false,-1,'Where is “is”?').text,/English supplies/)
 assert.match(answer(12,false,2,'Why the kasrah?').text,/preposition/)
 assert.match(answer(16,false,2,'Why the kasrah?').text,/iḍāfah/)
 assert.deepEqual(answer(15,false,3,'Why the kasrah?').refs,[12])
 assert.match(answer(23,true,0,'What is the tafsir?').text,/qualified scholar/)
 assert.match(answer(23,true,0,'',3).title,/to whom/)
})

test('AI tutor uses trusted set content and bounded history without account identifiers',async()=>{
 const {askAI,validAsk}=await import('./src/tutor.mjs')
 const b={set:12,word:2,question:'Why the kasrah?',history:[['What is it?','A desk.']],id:'private-id'}
 assert.ok(validAsk(b))
 assert.ok(!validAsk({...b,history:Array(3).fill(b.history[0])}))
 const answer=await askAI(b,{0:{best:6}},'mock',async(url,options)=>{
  const payload=JSON.parse(options.body),input=JSON.parse(payload.input)
  assert.equal(input.word,'الْمَكْتَبِ')
  assert.deepEqual(input.completed,[1])
  assert.equal(payload.store,false)
  assert.ok(!options.body.includes('private-id'))
  return Response.json({status:'completed',output:[{type:'message',content:[{type:'output_text',text:'Sample'}]}]})
 })
 assert.equal(answer,'Sample')
})

test('Free AI reservations share one UTC monthly cap and keep uncertain charges',async()=>{
 const {reserveFree,askAI}=await import('./src/tutor.mjs')
 const {DatabaseSync}=await import('node:sqlite')
 const db=new DatabaseSync(':memory:')
 db.exec('CREATE TABLE tutor_budget(month TEXT PRIMARY KEY,spent INTEGER NOT NULL)')
 const sql=s=>db.prepare(s),now=Date.UTC(2026,11,31,23,59)
 const first=await reserveFree(sql,now,4990000)
 const both=await Promise.all([reserveFree(sql,now,10000),reserveFree(sql,now,10000)])
 assert.equal(both.filter(Boolean).length,1)
 await first(undefined)
 const b={set:0,word:-1,question:'Why?',history:[]}
 assert.equal(await askAI(b,{},'mock',()=>assert.fail('over budget'),{sql,now}),null)
 const next=Date.UTC(2027,0,1)
 const request=async()=>Response.json({status:'completed',usage:{input_tokens:1000,output_tokens:200},output:[{content:[{type:'output_text',text:'Answer'}]}]})
 assert.equal(await askAI(b,{},'mock',request,{sql,now:next}),'Answer')
 assert.equal(sql('SELECT spent FROM tutor_budget WHERE month=?').get('2027-01').spent,1650)
 assert.equal(await askAI(b,{},'mock',request),'Answer')
 assert.equal(sql('SELECT spent FROM tutor_budget WHERE month=?').get('2026-12').spent,5000000)
 db.close()
})
test('Foundations keeps real account progress separate from Book 1',async()=>{
 const origin='http://localhost:3417'
 let cookie=''
 async function call(action,params={}){
  const res=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin,cookie,'content-type':'application/json'},body:JSON.stringify({action,...params})}))
  cookie=res.headers.get('set-cookie')?.split(';')[0]||cookie
  const body=await res.json()
  assert.equal(res.status,200,body.error)
  return body.user||body
 }
 const course='foundations',book={halaMadinaB1L1:'{"1":{"best":4}}'}
 const {id}=await call('register',{email:'foundation@example.org',password:crypto.randomUUID(),name:'Learner',progress:book})
 assert.deepEqual((await call('load',{course})).progress,{})
 const progress={halaMadinaB1L1:'{"0":{"best":6}}',halaStudy2:JSON.stringify({tests:{1:{best:6,failed:[],report:{sets:[0,1,2,3,4,5],marks:Array(6).fill(true),date:Date.now()}}}})}
 await call('sync',{id,course,rev:0,progress})
 assert.deepEqual((await call('load')).progress,book)
 await call('sync',{id,rev:1,progress:book})
 assert.deepEqual((await call('load',{course})).progress,progress)
 const {page}=await import('./server.mjs')
 const html=await page(true).text()
 assert.ok(html.includes("course:'foundations'")&&!html.includes("local-foundations")&&html.includes("A room with two desks"))
})

test('all signed-in palettes preserve aubergine contrast, transparency and distinct surfaces',async()=>{
 const {themePage,luminance}=await import('./src/palette-style.mjs')
 const {studyPalettes}=await import('./src/palettes.mjs')
 const shades=['1c141f','2b1e2d','302033','49334c','644d67','947698','d8c9d9','f7f4f7','30203324']
 const page=themePage('<style id="interface">'+shades.map(h=>'body{color:#'+h+'}').join('')+'</style>')
 const light=h=>luminance(h.slice(0,6).match(/../g).map(x=>parseInt(x,16)))
 for(const key of Object.keys(studyPalettes).filter(k=>k!=='aubergine')){
  const rule=page.split('html[data-palette="'+key+'"]{')[1].split('}')[0]
  let prev=-1
  for(const shade of shades){
   const tone=rule.split('--study-'+shade+':#')[1].split(';')[0]
   assert.notEqual(tone,shade)
   assert.equal(tone.slice(6),shade.slice(6))
   assert.ok(Math.abs(light(tone)-light(shade))<.005)
   if(shade.length===6){assert.ok(light(tone)>prev);prev=light(tone)}
  }
 }
})
