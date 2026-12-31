import test from 'node:test'
import assert from 'node:assert/strict'
import course from './course.mjs'
import {curriculum,correct,finish} from './engine.mjs'
test('every exercise is solvable and each prerequisite unlocks in order',()=>{
 const state={results:{}}
 const c=curriculum(course,state)
 assert.equal(c.sets.length,64)
 assert.equal(new Set(c.steps.map(s=>s.id)).size,c.steps.length)
 for(const s of c.steps){
  assert.equal(c.next(),s)
  assert.ok(c.allowed(s))
  assert.equal(s.questions.length,6)
  for(const q of s.questions){
   const opts=q.options||q.pairs.map(p=>p[1])
   assert.equal(opts.length,new Set(opts).size,q.prompt)
   const answer=q.pairs?Object.fromEntries(q.pairs):q.kind==='tiles'?q.answer.split(' '):q.answer
   if(!q.pairs)for(const w of [answer].flat())assert.ok(opts.includes(w),w)
   assert.ok(correct(q,answer))
   assert.ok(!correct(q,q.pairs?{}:q.kind==='tiles'?[]:''))
  }
  if(s.source)assert.equal(s.source[2].split(' ').length,s.source[3].split('|').length)
  state.results[s.id]=finish(s,{answers:s.questions.map(()=>({}))})
 }
 assert.equal(c.next(),undefined)
})
test('independent order and lengths, checkpoint gates, retry and progress',()=>{
 const a={id:'one'},b={id:'two'},exam={id:'gate',pass:2}
 const state={results:{0:{passed:true}}}
 const c=curriculum({parts:[{lessons:[{sets:[a]}],assessment:exam},{lessons:[{sets:[b]}]}]},state)
 assert.equal(c.next().id,'one')
 assert.ok(!c.allowed(c.steps[2]))
 state.results.one={passed:true}
 state.results.gate=finish(exam,{answers:[{}, {missed:true}]})
 assert.ok(!c.allowed(c.steps[2]))
 state.results.gate=finish(exam,{answers:[{},{}]})
 assert.ok(c.allowed(c.steps[2]))
})
test('Set 51 accepts the time phrase before or after the action',()=>{
 const q=course.parts[3].lessons[0].sets[2].questions[5]
 for(const s of ['أَشْرَبُ الْقَهْوَةَ كُلَّ صَبَاحٍ','كُلَّ صَبَاحٍ أَشْرَبُ الْقَهْوَةَ'])assert.ok(correct(q,s.split(' ')))
 assert.ok(!correct(q,'كُلَّ أَشْرَبُ الْقَهْوَةَ صَبَاحٍ'.split(' ')))
})

test('reviewed alternatives preserve the tile pool and grammatical endings',()=>{
 const {sets}=curriculum(course,{})
 let total=0
 for(const s of sets)for(const q of s.questions){
  if(q.kind!=='tiles')continue
  for(const variant of q.alternatives||[]){
   const tokens=variant.split(' ')
   assert.deepEqual([...tokens].sort(),q.answer.split(' ').sort())
   assert.ok(correct(q,tokens))
   assert.ok(!correct(q,tokens.slice(1)))
   total++
  }
 }
 assert.equal(total,25) // Includes Set 51's existing time-first answer.
 assert.ok(!correct(sets[34].questions[4],['الطَّالِبَةُ','وَصَلَتِ']))
 assert.ok(!correct(sets[37].questions[2],['فَتَحَ','الْبَابُ','خَالِدًا']))
})

test('checkpoint tiles use the required count and grade old drafts against reviewed answers',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {readFileSync}=await import('node:fs')
 const {runInNewContext}=await import('node:vm')
 const {data}=await import('./site-data.mjs')
 const ctx={assessments:course.parts.map(p=>p.assessment),course:data.course,shuffle:a=>a,exerciseTask:()=>({})}
 runInNewContext(readFileSync(new URL('practice.js',import.meta.url),'utf8'),ctx)
 const grading=adapt('learning/grading.js',readFileSync(new URL('../learning/grading.js',import.meta.url),'utf8'))
 assert.ok(grading.includes("Choose '+t.b.split(' ').length+' tiles in Arabic reading order."))
 assert.ok(grading.includes("else if(k!=='tiles')hints.forEach"))
 assert.ok(grading.includes('checkpointTileCorrect(t,given)'))
 const counts=[]
 for(let n=1;n<=4;n++)for(const t of ctx.exam(n)){
  if(t.kind!=='tiles')continue
  counts.push(t.b.split(' ').length)
  assert.ok(ctx.checkpointTileCorrect(t,t.b))
  assert.ok(!ctx.checkpointTileCorrect(t,t.options.join(' ')))
 }
 assert.deepEqual(counts,[2,2,2,3,4,4])
 const draft=JSON.parse(JSON.stringify(ctx.exam(3)[2]))
 assert.ok(!draft.alternatives)
 for(const alt of ctx.assessments[2].questions[2].alternatives)assert.ok(ctx.checkpointTileCorrect(draft,alt))
 assert.ok(!ctx.checkpointTileCorrect(draft,'فَتَحَ بَابُ الدُّكَّانَ سَعِيدٌ'))
})
