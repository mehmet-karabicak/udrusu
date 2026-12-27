function roomSpecimen(d){
 return '<div class=specimen><div class=ar lang=ar dir=rtl>'+d[3].split('. ').map(s=>spokenWords(s,true)).join('.<br>')+'</div><details><summary>Show translation</summary><p>'+d[4]+'</p></details></div>'
}
function roomPractice(){
 if(lesson!==19)return
 const task=el('task')
 const passage=document.createElement('details')
 passage.innerHTML='<summary>Read the Arabic passage</summary><div class=ar lang=ar dir=rtl>'+course[19][3]+'</div>'
 task.before(passage)
 if(queue[0]!==5)return
 passage.open=true
 const names=['الْكِتَابُ الْجَدِيدُ','الْكِتَابُ الْقَدِيمُ','الْحَقِيبَةُ','الْقَلَمُ']
 const destinations=['الْمَكْتَبُ الْكَبِيرُ','الْمَكْتَبُ الصَّغِيرُ','الْحَقِيبَةُ']
 const places=[-1,-1,-1,-1]
 let active=0
 el('desk').querySelector('section h1').textContent='Reconstruct the room'
 el('desk').querySelector('.question').textContent='Where does each item belong?'
 el('desk').querySelector('.instruction').textContent='Select an item, then a desk or the inside of the bag. Select it again to move it.'
 function paint(){
  task.innerHTML='<div class=roomItems>'+names.map((n,i)=>'<button lang=ar class=ar aria-pressed="'+(active===i)+'">'+n+'</button>').join('')+'</div><div class=roomDesks>'+destinations.map((d,i)=>'<button '+(active<0||active===2&&i===2?'disabled':'')+'><span class=ar lang=ar>'+d+'</span><div aria-live=polite>'+names.filter((_,j)=>places[j]===i).map(n=>'<div lang=ar class=ar>'+n+'</div>').join('')+'</div></button>').join('')+'</div>'
  task.querySelectorAll('.roomItems button').forEach((b,i)=>b.onclick=()=>{active=i;paint();task.querySelectorAll('.roomItems button')[i].focus({preventScroll:true})})
  task.querySelectorAll('.roomDesks button').forEach((b,i)=>b.onclick=()=>{
   places[active]=i
   active=places.indexOf(-1)
   paint()
   if(active>=0)task.querySelectorAll('.roomItems button')[active].focus({preventScroll:true})
   else el('submitAnswer').focus({preventScroll:true})
  })
  picks=places.includes(-1)?[]:[places.join()==='0,1,0,2'?q[4]:(q[4]+1)%3]
  el('submitAnswer').disabled=!picks.length
 }
 paint()
}
