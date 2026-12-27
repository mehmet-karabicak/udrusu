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
