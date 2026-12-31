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
  const r=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin:source,cookie,'content-type':'application/json'},body:JSON.stringify({course:'foundations',action,...data})}))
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
  const r=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin,cookie:session,'content-type':'application/json'},body:JSON.stringify({course:'foundations',action,...data})}))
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
  const response=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin,cookie,'content-type':'application/json'},body:JSON.stringify({course:'foundations',action,...data})}))
  assert.equal(response.status,status)
  return {user:(await response.json()).user,cookie:response.headers.get('set-cookie')?.split(';')[0]}
 }
 const credentials={email:'checkpoint@example.org',password:crypto.randomUUID()}
 const first=await request('register',{...credentials,name:'Learner'})
 const id=first.user.id
 const questions=Array.from({length:6},(_,i)=>({kind:'tiles',prompt:'Build a sentence',set:i%16,b:'هذا قلم',reason:'Two words',options:['قلم','هذا','ذلك']}))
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

test('Both entry points serve only Foundations and its recordings',async()=>{
 const {page}=await import('./server.mjs')
 const {resources}=await import('./src/foundations/adapter.mjs')
 const {existsSync}=await import('node:fs')
 const html=await page().text()
 assert.equal(html,await page(true).text())
 assert.doesNotMatch(html,/\bMadina\b|Book 1|courseNotice/i)
 for(const path of resources)assert.ok(existsSync('public'+path),path)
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

test('AI tutor uses trusted set content and bounded history without account identifiers',async()=>{
 const {askAI,validAsk}=await import('./src/tutor.mjs')
 const b={set:16,word:2,question:'Why the kasrah?',history:[['What is it?','A desk.']],id:'private-id'}
 assert.ok(validAsk(b))
 assert.ok(!validAsk({...b,history:Array(3).fill(b.history[0])}))
 const answer=await askAI(b,{0:{best:6}},'mock',async(url,options)=>{
  const payload=JSON.parse(options.body),input=JSON.parse(payload.input)
  assert.equal(input.word,'الْمَكْتَبِ.')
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
test('Foundations keeps account progress across routes',async()=>{
 const origin='http://localhost:3417'
 let cookie=''
 async function call(action,params={}){
  const res=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin,cookie,'content-type':'application/json'},body:JSON.stringify({course:'foundations',action,...params})}))
  cookie=res.headers.get('set-cookie')?.split(';')[0]||cookie
  const body=await res.json()
  assert.equal(res.status,200,body.error)
  return body.user||body
 }
 const course='foundations',book={halaMadinaB1L1:'{"1":{"best":4}}'}
 const {id}=await call('register',{email:'foundation@example.org',password:crypto.randomUUID(),name:'Learner',progress:book})
 assert.deepEqual((await call('load',{course})).progress,book)
 const progress={halaMadinaB1L1:'{"0":{"best":6}}',halaStudy2:JSON.stringify({tests:{1:{best:6,failed:[],report:{sets:[0,1,2,3,4,5],marks:Array(6).fill(true),date:Date.now()}}}})}
 await call('sync',{id,course,rev:0,progress})
 assert.deepEqual((await call('load')).progress,progress)
 await call('sync',{id,rev:1,progress})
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

test('Ten adaptive questions cover each part and require consecutive passes',async()=>{
 const {placementBank,placementDraft,placementStep,placementResult:score}=await import('./src/placement.mjs')
 assert.deepEqual(placementDraft('[0,1,2]'),[0,1])
 assert.equal(score(Array(9).fill(0)),null)
 assert.equal(score(Array(11).fill(0)),null)
 assert.equal(score(Array(10).fill(5)),null)
 for(let i=0;i<=4;i++)assert.equal(score([...Array(i*2).fill(0),...Array(8-i*2).fill(3),0,0]).placed,i*16)
 for(let mask=0;mask<1024;mask++){
  const a=[],seen=new Set()
  for(let n=0;n<10;n++){
   const [part,id]=placementStep(a)
   assert.equal(new Set(placementBank[part][id][3]).size,3)
   seen.add(part+':'+id)
   a.push((mask>>n)&1)
  }
  assert.equal(seen.size,10)
  assert.equal(score(a).stages.reduce((n,s)=>n+s.total,0),10)
 }
 assert.equal(score([0,1,0,0,0,0,0,0,0,0]).placed,64)
 assert.equal(score([0,1,0,0,0,0,0,0,0,1]).placed,0)
})

test('Placement survives sign-in, protects prior access and leaves study records untouched',async()=>{
 const origin='http://localhost:3417'
 let cookie='',id
 async function request(action,params={},status=200){
  const res=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin,cookie,'content-type':'application/json'},body:JSON.stringify({course:'foundations',action,id,...params})}))
  const result=await res.json()
  assert.equal(res.status,status,result.error)
  cookie=res.headers.get('set-cookie')?.split(';')[0]||cookie
  return result
 }
 const login={email:'placement@example.org',password:crypto.randomUUID()}
 const progress={halaMadinaB1L1:'{"0":{"best":5}}',halaResume:'{"i":1,"queue":[3,4,5],"score":2,"attempts":3}'}
 await request('placement',{answers:[]},401)
 const account=(await request('register',{...login,name:'Learner',progress})).user
 id=account.id
 const setup={initialSetup:true,name:'Learner',settings:{english:18,arabic:32,question:22,answer:18,goal:10,vowels:'full'}}
 assert.ok(account.setup)
 await request('placement',{beginner:true},403)
 await request('profile',setup)
 await request('placement',{placed:64,answers:[0]},400)
 const answers=[0,0,0,0,0,3,3,3,0,3]
 for(const [index,answer] of answers.entries())await request('placementAnswer',{index,answer})
 await request('placementAnswer',{index:10,answer:0},409)
 await request('logout')
 const after=(await request('login',login)).user
 assert.deepEqual(JSON.parse(after.setup.answers).ten,answers)
 assert.deepEqual(after.progress,progress)
 assert.equal(after.rev,account.rev)
 assert.equal((await request('placement')).placed,32)
 await request('profile',setup)
 await request('placement',{beginner:true},403)
 const finished=(await request('load')).user
 assert.equal(finished.setup,null)
 assert.equal(finished.placed,32)
 assert.deepEqual((await request('load')).user.progress,progress)
})

test('Placed-out sets unlock later lessons without awarding graduation',async()=>{
 const {assemble}=await import('./src/page.mjs')
 const html=assemble()
 const acct={placed:32},saved={},state={tests:{}},course=Array(64).fill(null)
 const gates=html.slice(html.indexOf('const complete=n=>'),html.indexOf('function paidLabel'))
 const path=html.slice(html.indexOf('function path(){'),html.indexOf('function resume(){let i=path()'))
 const graduated=html.match(/function graduated\(\)\{[^}]+\}/)[0]
 const check=new Function('acct','saved','state','course','checkpoints',gates+path+graduated+';return {path,eligible,blocked,graduated}')(acct,saved,state,course,[16,32,48,64].map(end=>({end})))
 assert.equal(check.path(),32)
 assert.equal(check.blocked(32),false)
 assert.equal(check.blocked(48),true)
 assert.equal(check.eligible(2),true)
 for(let i=32;i<48;i++)saved[i]={best:5}
 assert.equal(check.path(),-3)
 state.tests[3]={passed:true}
 assert.equal(check.path(),48)
 acct.placed=64
 assert.equal(check.path(),-1)
 for(let i=1;i<=4;i++)state.tests[i]={passed:true}
 assert.equal(check.graduated(),false)
 assert.equal(check.path(),0)
 for(let i=0;i<64;i++)saved[i]={best:5}
 assert.equal(check.graduated(),true)
 assert.equal(check.path(),-7)
})
