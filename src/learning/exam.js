function production(i,v=0){const p=pairs[i];const model=p[v*2+1],example=course[i][6].find(q=>q[0]==='build'&&q[3]===model);return task(i,'write',(i===10?'':'Translate into Arabic. ')+p[v*2],null,model,example?.[5]||p[4])}
function foundationExam(variant){
 const distractors=['ذَلِكَ','ذَلِكَ','هَذَا','ذَلِكَ','هَذَا','ذَلِكَ','وَبَيْتٌ','وَهَذَا',null,'الْقَلَمُ',null,null,'مِنْ','مَا','فِي','عَلَى']
 function build(t,extra){
  const parts=t.b.split(' ')
  const options=shuffle([...parts,extra])
  if(options.slice(0,-1).join(' ')===t.b)options.reverse()
  return {...t,kind:'tiles',options}
 }
 const list=distractors.map((extra,i)=>extra?build(production(i,variant),extra):production(i,variant))
 list.push(build(task(13,'tiles','Translate into Arabic. “She is in the house.” Begin with “she”.',null,'هِيَ فِي الْبَيْتِ','هِيَ refers to her. The noun after فِي takes a kasrah.'),'هُوَ'))
 for(const id of [2,9,12])list.push({...special.find(t=>t.set===id)})
 return shuffle(list)
}
let placed=[]
function drawTiles(){
 const t=run[pos]
 const tile=i=>button(esc(t.options[i]),'tile('+i+')','arab')
 el('cpBuilt').innerHTML=placed.map(tile).join('')
 el('cpPool').innerHTML=t.options.map((_,i)=>placed.includes(i)?'':tile(i)).join('')
 const full=placed.length===t.options.length-1
 el('markAF').disabled=!full
 el('cpPool').querySelectorAll('button').forEach(b=>b.disabled=full)
}
function tile(i){
 if(locked)return
 if(placed.includes(i))placed=placed.filter(x=>x!==i)
 else if(placed.length<run[pos].options.length-1)placed.push(i)
 else return
 drawTiles()
}

function exam(n){
let start=checkpoints[n-2]?.end||0,variant=(state.tests[n]?.tries||0)%2
if(n===1)return foundationExam(variant)
if(n>=4){
 const end=checkpoints[n-1].end
 const ids=shuffle(Array.from({length:end-start},(_,j)=>start+j))
 const base=ids.map((i,k)=>{
 const custom=special.find(t=>t.set===i)
 if(i>=84||k%2===0)return {...custom}
 return production(i,variant)
 })
 const more=shuffle(gapPractice.filter(t=>t.set>=start&&t.set<end)).slice(0,20-base.length)
 const pool=shuffle([...base,...more.map(t=>({...t,options:shuffle(t.options)}))])
 if(n!==6)return pool
 // Sample distinct sets, keeping two questions from each of the last three lessons.
 const sample=(items,count)=>[...new Map(items.map(t=>[t.set,t])).values()].slice(0,count)
 const earlier=[2,3,3,3,3].flatMap((count,i)=>sample(exam(i+1),count))
 const final=[20,21,22].flatMap(j=>sample(pool.filter(t=>Math.floor(t.set/4)===j),2))
 return shuffle([...earlier,...final])
}
let mix=shuffle(special.filter(t=>t.set>=start&&t.set<start+16))
let base=Array.from({length:16},(_,j)=>production(start+j,variant))
for(let t of mix.slice(0,4))base[t.set-start]=t
return shuffle([...base,...mix.slice(4,8)])
}
