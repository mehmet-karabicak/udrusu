const task=(set,kind,prompt,a,b,reason)=>({set,kind,prompt,a,b,reason})
const special=course.flatMap((c,i)=>c[6].flatMap(([kind],j)=>kind==='match'?[exerciseTask(i,j)]:[])),gapPractice=[]
function production(i,v=0){
 const ex=course[i][6]
 const ids=ex.flatMap(([kind],j)=>kind==='build'?[j]:[])
 const alternatives=ex.flatMap(([kind],j)=>kind==='choice'||kind==='pick'?[j]:[])
 return exerciseTask(i,[...ids,...alternatives][v])
}
function exam(n=1){
 const assessment=assessments[n-1]
 const sources=n===3?[46,33,39,44,40,45]:n===2?[28,26,29,20,17,27]:[12,1,8,6,13,2]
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
