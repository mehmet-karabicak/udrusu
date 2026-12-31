import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {data} from './site-data.mjs'
import course from './course.mjs'
import {twelvePhrases} from './lesson-twelve-audio.mjs'

// Reviewed through batch 8 (feedback, distractor and prompt edits, positions unchanged). A change calls for a saved-record compatibility
// check before accepting a new baseline. These hashes contain no learner data.
const baseline={
  "sets": "4056fab2290e1e3bc90b3692a82b4bbe422959a29eb8ca1f14ba70df9d56cef3",
  "questions": "41727061ef08eb5bb7432352cbd31c3e822be3834864d93ca9189f3d64fdb44b",
  "words": "3687aa0ae719567a7f91373aaaa511352ce19643fc45c811e94387cba55c94b1",
  "gates": "8bebf0c13295f1824f3888d843fe468f4240d837b99fe32bfbc689f6e2b70406",
  "tests": "a5c0b1959162170fbb425aaf2d8f764fd75ac592818c9fcb0d64f2b811ea2613",
  "sources": "3f78701f5f1947d03eaae3ef7ac2cb6ffcf9336b95c224364ed0719247043441"
}
test('Foundations saved positions and checkpoint drafts retain their original content',()=>{
 const current={
  sets:course.parts.flatMap(p=>p.lessons.flatMap(l=>l.sets.map(s=>s.id))),
  questions:data.course.map(s=>s[6]),
  words:data.words.map(w=>[w.ar,w.set]),
  gates:data.checkpoints,
  tests:course.parts.map(p=>p.assessment),
  sources:data.extracts.map(x=>x?.slice(0,2))
 }
 for(const [key,value] of Object.entries(current)){
  const digest=createHash('sha256').update(JSON.stringify(value)).digest('hex')
  assert.equal(digest,baseline[key],key+' changed. Review affected saved positions and active drafts before updating the baseline.')
 }
})

test('Lesson 12 vocabulary uses the verified recordings without changing sentence numbering',()=>{
 for(const [word,n] of [['مَسْجِدٌ','10'],['قَرْيَةٌ','09']]){
  assert.equal(data.words.find(w=>w.set===45&&w.ar===word).clip,'/audio/foundations/lesson12-'+n+'.mp3')
 }
 assert.equal(twelvePhrases['مِنَ الْبَيْتِ'],'/audio/sentences/lesson12-09.mp3')
 assert.equal(twelvePhrases['خَرَجَ الرَّجُلُ مِنَ الْقَرْيَةِ'],'/audio/sentences/lesson12-10.mp3')
})

test('Set 14 describes written endings and keeps the Lesson 5 link',()=>{
 const note=data.extracts[13][3][1]
 assert.match(note,/kasratayn/)
 assert.match(note,/Lesson 5/)
 assert.doesNotMatch(note,/end in the sound/)
})
test('saved quotations preserve boundaries without shifting word glosses',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {readFileSync}=await import('node:fs')
 const {runInNewContext}=await import('node:vm')
 const component=name=>adapt('components/'+name+'.js',readFileSync(new URL('../components/'+name+'.js',import.meta.url),'utf8'))
 const notebook=component('notebook')
 const journal=component('journal')
 const ctx={...data,state:{journal:{}},num:i=>String(i+1),citationFor:r=>data.links[r]}
 runInNewContext(notebook.slice(0,notebook.indexOf('function lessonAudioText'))+
  journal.slice(journal.indexOf('function journalData'),journal.indexOf('function entriesFor')),ctx)
 runInNewContext(component('excerpts'),ctx)
 for(const [i,refs] of [[17,['22/70','17/4']],[30,['20/17','2/2']],[48,['28/21','30/48']],[61,['1/6','23/118']]]){
  const key=i+'-source'
  ctx.state.journal[key]={note:'Keep',at:1}
  const row=ctx.journalData(key),html=ctx.usage(i,true)
  assert.equal(row.note,'Keep')
  assert.deepEqual(Array.from(row.passages,p=>p.url),refs.map(ref=>'https://quran.com/'+ref))
  for(const p of row.passages){
   assert.ok(html.includes(p.url)&&html.includes(p.body))
   assert.ok(html.replace(/<[^>]+>/g,'').includes(p.ar))
  }
 }
 for(const i of [57,58,60,61])assert.match(ctx.usage(i,true),/Verse<\/small>/)
 assert.match(ctx.usage(54,true),/Verses<\/small>/)
 assert.match(ctx.usage(59,true),/Excerpts<\/small>/)
 ctx.state.journal['40-rule']={note:'',highlight:'Earlier%20selection'}
 assert.equal(ctx.journalData('40-rule').body,'Earlier selection')
 for(const [i,pos,mark] of [[46,4,'…'],[53,3,'…'],[54,3,'۝'],[59,2,'۝']]){
  const key=i+'-source'
  ctx.state.journal[key]={note:'saved',highlight:'',at:1}
  const row=ctx.journalData(key)
  const tokens=row.ar.split(' ')
  assert.equal(tokens.splice(pos,1)[0],mark)
  assert.equal(tokens.join(' '),data.extracts[i][1])
  assert.equal(row.note,'saved')
  assert.equal(ctx.excerptDivider(i,pos).trim(),mark)
  assert.equal(ctx.excerptDivider(i,pos-1),'')
 }
})
test('returning Foundations account retains saved work and an unfinished checkpoint after login',async()=>{
 const {mkdtempSync}=await import('node:fs')
 const {tmpdir}=await import('node:os')
 const {join}=await import('node:path')
 process.env.HALA_DATA=mkdtempSync(join(tmpdir(),'foundations-compat-'))
 delete process.env.RAILWAY_PROJECT_ID
 delete process.env.UDRUSU_HOSTED
 const {api}=await import('../../server.mjs')
 const origin='http://localhost:3417'
 let cookie=''
 async function call(action,params={}){
  const res=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin,cookie,'content-type':'application/json'},body:JSON.stringify({action,...params})}))
  cookie=res.headers.get('set-cookie')?.split(';')[0]||cookie
  const body=await res.json()
  assert.equal(res.status,200,body.error)
  return body.user||body
 }
 const credentials={email:'compat@example.org',password:crypto.randomUUID()}
 const {id}=await call('register',{...credentials,name:'Learner'})
 const questions=course.parts[3].assessment.questions.map((q,i)=>({
  set:[50,54,56,58,60,62][i],kind:q.kind==='tiles'?'tiles':'select',prompt:q.prompt,
  b:q.answer,reason:q.why,options:q.options,scene:true
 }))
 // A pre-batch-5 attempt must keep its original tile question through sync.
 questions[0]={set:50,kind:'tiles',prompt:'Build “Salim opens his shop every morning” as it appears in the passage.',b:'يَفْتَحُ سَالِمٌ دُكَّانَهُ كُلَّ صَبَاحٍ',reason:'The present tense describes a habit. The phrase كُلَّ صَبَاحٍ means every morning.',options:'يَفْتَحُ سَالِمٌ دُكَّانَهُ كُلَّ صَبَاحٍ فَتَحَ'.split(' '),scene:true}
 const note={note:'Keep',highlight:'',at:1}
 const study={
  stars:{0:true},journal:{'0-rule':{...note,highlight:'The%20moon'},'0-q0':note,'46-source':note,'53-source':note},
  errors:{'s0-0':{set:0,n:0}},attempts:{4:{questions,marks:[true,false]}},
  tests:Object.fromEntries([1,2,3].map(n=>[n,{passed:true,best:6,tries:1,failed:[],report:{sets:Array.from({length:6},(_,i)=>(n-1)*16+i),marks:Array(6).fill(true),date:Date.now()}}]))
 }
 const progress={halaMadinaB1L1:JSON.stringify(Object.fromEntries(Array.from({length:64},(_,i)=>[i,{best:6}]))),halaStudy2:JSON.stringify(study)}
 await call('sync',{course:'foundations',id,rev:0,progress})
 await call('logout')
 cookie=''
 await call('login',credentials)
 assert.deepEqual((await call('load',{course:'foundations'})).progress,progress)
})
