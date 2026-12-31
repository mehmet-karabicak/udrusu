export function curriculum(course,record){
 const steps=[],sets=[],lessons=[]
 for(const [partIndex,part] of course.parts.entries()){
  for(const lesson of part.lessons){
   const group={...lesson,number:lessons.length+1,sets:[]}
   lessons.push(group)
   for(const data of lesson.sets){
    const step={...data,lesson:group.number,number:sets.length+1}
    sets.push(step)
    group.sets.push(step)
    steps.push(step)
   }
  }
  if(part.assessment) steps.push({...part.assessment,checkpoint:partIndex+1})
 }
 const done=s=>!!(record.results[s.id]?.passed || record.results[s.id]?.passedBefore)
 const next=()=>steps.find(s=>!done(s))
 const allowed=s=>steps.includes(s)&&(done(s)||s===next())
 const label=s=>s.checkpoint?'Checkpoint '+s.checkpoint:'Set '+String(s.number).padStart(2,'0')
 return {steps,sets,lessons,next,allowed,label,done}
}
export function shuffle(items){
 const out=[...items]
 for(let i=out.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[out[i],out[j]]=[out[j],out[i]]
 }
 return out
}
export function correct(q,value){
 if(q.kind==='match')return q.pairs.every(([a,b])=>value[a]===b)
 if(q.kind==='tiles')return [q.answer,...(q.alternatives||[])].includes(value.join(' '))
 return q.answer===value
}
export function finish(step,attempt){
 const score=attempt.answers.filter(a=>!a.missed).length
 return {score,passed:score>=(step.pass||0)}
}

