import test from 'node:test'
import assert from 'node:assert/strict'
import {data} from './site-data.mjs'
import foundations from './course.mjs'
import {existsSync} from 'node:fs'
test('the notebook keeps every Foundations answer and multiword match intact',()=>{
 const sets=foundations.parts.flatMap(p=>p.lessons.flatMap(l=>l.sets))
 assert.equal(data.course.length,sets.length)
 for(const [i,s] of sets.entries()){
  for(const [k,q] of s.questions.entries()){
   const [kind,,,text,key,,extra]=data.course[i][6][k]
   if(kind==='match')assert.deepEqual(text.split('|').map((w,j)=>[w,key[j]]),q.pairs)
   else if(kind==='build'){
    assert.equal(text,q.answer)
    assert.deepEqual([...text.split(' '),...extra],q.options)
   }else if(kind==='choice')assert.equal(text[key],q.answer)
   else assert.equal(text.split(' ')[key[0]],q.answer)
  }
  if(s.source)assert.equal(data.meanings[i].length,data.extracts[i][1].split(' ').length)
  assert.ok(data.topics.some(t=>t.includes(i+1)))
 }
})
test('vocabulary is introduced once and every linked clip exists',()=>{
 assert.equal(data.words.length,new Set(data.words.map(w=>w.ar)).size)
 for(const word of data.words)if(word.clip)assert.ok(existsSync(new URL('../../public'+word.clip,import.meta.url)))
})

test('only excerpts with an unexplained form include a later note',()=>{
 for(const excerpt of data.extracts.filter(Boolean)){
  const [now,later]=excerpt[3]
  assert.ok(now?.trim(),excerpt[0])
  if(later!==undefined)assert.ok(later.trim(),excerpt[0])
 }
})
test('first four lessons reserve later notes for Sets 02, 09, 11, 13 and 14',()=>{
 assert.deepEqual(data.extracts.slice(0,16).flatMap((e,i)=>e?.[3][1]?[i+1]:[]),[2,9,11,13,14])
})
test('matching titles and prompts distinguish pronunciation from translation',()=>{
 for(const set of data.course)for(const [kind,title,prompt,,answers] of set[6]){
  if(kind!=='match')continue
  const phonetic=answers.every(a=>/^(al|an|ash)-/.test(a))
  assert.match(title,phonetic?/pronunciations/:/meanings/)
  assert.match(prompt,phonetic?/pronounced/:/translation/)
 }
})

test('Lesson 6 has four indexed rules, vocabulary and linked verses',()=>{
 assert.deepEqual(data.extracts.slice(20,24).map(x=>x[0]),['110:1','56:89','26:85','1:4'])
 for(let i=20;i<24;i++){
  const ref=data.extracts[i][0]
  assert.equal(data.links[ref][1],'https://quran.com/'+ref.replace(':','/'))
  assert.ok(data.guides[i][4])
  assert.ok(data.words.some(w=>w.set===i&&w.unit===5))
  for(const [kind,,,options] of data.course[i][6]){
   if(kind==='choice')assert.equal(new Set(options.map(o=>o.replace(/\p{M}/gu,''))).size,options.length)
  }
 }
})

test('Foundations uses its own course name and counts with or without a demo account',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {assemble}=await import('../page.mjs')
 for(const demo of [false,true]){
  const html=assemble(process.cwd(),(path,s)=>adapt(path,s,demo))
  assert.ok(html.includes('Udrusu Arabic <em>Foundations</em>'))
  assert.ok(!/\bMadina\b/i.test(html))
  assert.ok(html.includes(data.course.length+' practice sets'))
 }
 assert.ok(assemble().includes('Madina Arabic <em>Book 1</em>'))
})

test('Lesson 7 indexes pronouns, verses and a complete reading passage',()=>{
 assert.deepEqual(data.extracts.slice(24,28).map(x=>x[0]),['20:18','111:4','2:2','111:5'])
 for(let i=24;i<28;i++){
  assert.ok(data.words.some(w=>w.unit===6&&w.set===i))
  assert.ok(data.guides[i][4])
  assert.doesNotMatch(data.course[i][5],/###|^>/)
  assert.equal(data.extracts[i][3].length,[24,27].includes(i)?2:1)
  assert.equal(data.course[i][3].split(/(?<=[.])\s+| · /).length,data.course[i][4].split(/(?<=[.])\s+| · /).length)
 }
})

test('Lesson 8 has four complete sets and eight labelled dialogue turns',async()=>{
 const {lines}=await import('./sentences.mjs')
 assert.deepEqual(data.extracts.slice(28,32).map(e=>e[0]),['20:18','20:12','20:17','12:90'])
 for(let i=28;i<32;i++){
  assert.ok(data.words.some(w=>w.unit===7&&w.set===i))
  assert.ok(data.tutorExamples[i].length>=2&&data.guides[i][4])
  assert.doesNotMatch(data.course[i][5],/###|^>|\|/)
  assert.equal(data.extracts[i][3].length,[29,30].includes(i)?2:1)
  for(const [kind,,,opts] of data.course[i][6])if(kind==='choice'||kind==='match'){
   const labels=kind==='match'?opts.split('|'):opts
   assert.equal(new Set(labels.map(s=>s.replace(/\p{M}/gu,''))).size,labels.length)
  }
 }
 assert.equal(lines[31].length,8)
 assert.equal(data.course[31][4].match(/Bilal:|Maryam:/g).length,8)
})

test('both checkpoints use their own scene, source sets and six-question report',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {runInNewContext}=await import('node:vm')
 const ctx={course:[],shuffle:a=>a}
 runInNewContext(adapt('curriculum/book-1/practice.js',''),ctx)
 assert.deepEqual(data.checkpoints.map(c=>[c.end,c.pass,c.size]),[[16,5,6],[32,5,6]])
 for(const n of [1,2]){
  const tasks=ctx.exam(n)
  assert.equal(tasks.length,6)
  for(const t of tasks){
   assert.equal(Math.floor(t.set/16),n-1)
   assert.ok(ctx.sceneCard(t.set).includes(foundations.parts[n-1].assessment.example.split('\n')[0]))
  }
 }
 const {dialogueClips}=await import('./sentences.mjs')
 assert.equal(Object.keys(dialogueClips).length,13)
})

test('named account styles follow the study palette with the original default',async()=>{
 const {assemble}=await import('../page.mjs')
 const page=assemble()
 assert.ok(page.includes('linear-gradient(112deg,var(--study-231825,#231825)'))
 assert.ok(page.includes('--muted:var(--study-6c4a70,#6c4a70)'))
 assert.ok(page.includes('color:var(--study-261a28,#261a28)'))
})
