const task=(set,kind,prompt,a,b,reason)=>({set,kind,prompt,a,b,reason})
const special=course.flatMap((c,i)=>c[6].flatMap(([kind],j)=>kind==='match'?[exerciseTask(i,j)]:[])),gapPractice=[]
function production(i,v=0){
 const ex=course[i][6]
 const ids=ex.flatMap(([kind],j)=>kind==='build'?[j]:[])
 const alternatives=ex.flatMap(([kind],j)=>kind==='choice'||kind==='pick'?[j]:[])
 return exerciseTask(i,[...ids,...alternatives][v])
}
// Resolve from the course so existing drafts also benefit without rewriting saved attempts.
function checkpointTileCorrect(t,given){
 if(given===t.b)return true
 if(!t.scene||t.kind!=='tiles')return false
 const questions=assessments[Math.floor(t.set/16)]?.questions
 const q=questions?.find(q=>q.kind==='tiles'&&q.answer===t.b&&q.prompt===t.prompt)
 return !!q?.alternatives?.includes(given)
}
function exam(n=1){
 const assessment=assessments[n-1]
 const sources=n===4?[48,54,56,58,60,62]:n===3?[46,38,39,44,40,45]:n===2?[30,26,29,20,17,27]:[12,1,8,6,13,10]
 return assessment.questions.map((q,k)=>{
  const t=task(sources[k],q.kind==='tiles'?'tiles':'select',q.prompt,q.kind==='word'?q.options.join(' '):null,q.answer,q.why)
  return {...t,options:q.kind==='word'?q.options:shuffle(q.options),scene:true}
 })
}
function sceneCard(set){
 const assessment=assessments[Math.floor(set/16)]
 const entries=assessment.words.map(([ar,en])=>'<div><dt lang="ar" dir="rtl">'+ar+'</dt><dd>'+en+'</dd></div>').join('')
 return '<div class="specimen"><div class="ar" dir=rtl lang=ar>'+assessment.example.replaceAll('\n','<br>')+'</div><details class="sceneLookup"><summary>Word lookup</summary><dl>'+entries+'</dl></details></div>'
}
function reading(){
 const list=sets().flatMap(i=>course[i][6].flatMap(([kind,,prompt],n)=>kind==='choice'&&/[ء-ي]/.test(prompt)?[exerciseTask(i,n)]:[]))
 if(!list.length)return ''
 return {...list[today()%list.length],key:'daily'+today()}
}
function readToday(){const t=reading();if(t)start([t],'Daily reading')}
