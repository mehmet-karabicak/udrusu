import test from 'node:test'
import assert from 'node:assert/strict'
import course from './course.mjs'
import {curriculum,correct,finish} from './engine.mjs'
test('every exercise is solvable and each prerequisite unlocks in order',()=>{
 const state={results:{}}
 const c=curriculum(course,state)
 assert.equal(c.sets.length,20)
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
