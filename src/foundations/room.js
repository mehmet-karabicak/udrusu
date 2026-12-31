function roomSpecimen(d){
 return '<div class=specimen><div class=ar lang=ar dir=rtl>'+d[3].split('. ').map(s=>spokenWords(s,true)).join('.<br>')+'</div><details><summary>Show translation</summary><p>'+d[4]+'</p></details></div>'
}
function roomPractice(){
 if(![19,23,27,31,35,39,43,47,51,55,59,63].includes(lesson))return
 const task=el('task')
 const passage=document.createElement('details')
 passage.innerHTML='<summary>Read the Arabic passage</summary>'+passageControls(lesson)+'<div class=ar lang=ar dir=rtl>'+(lesson===31||lesson===59?dialogueLines(lessonLines[lesson],lesson):lessonLines[lesson].map(a=>lineOfArabic(a,lesson)).join(''))+'</div>'
 task.before(passage)
 if(lesson!==19){passage.open=true;return}
 if(queue[0]!==5)return
 passage.open=true
 const names=['الْكِتَابُ الْجَدِيدُ','الْكِتَابُ الْقَدِيمُ','الْحَقِيبَةُ','الْقَلَمُ']
 const destinations=['الْمَكْتَبُ الْكَبِيرُ','الْمَكْتَبُ الصَّغِيرُ','الْحَقِيبَةُ']
 const places=[-1,-1,-1,-1]
 let active=0
 el('desk').querySelector('section h1').textContent='Reconstruct the room'
 el('desk').querySelector('.question').textContent='Where does each item belong?'
 el('desk').querySelector('.instruction').textContent='Drag an item or select it and tap a destination. You can move it again.'
 task.innerHTML='<div class="roomShelf" data-place="-1"></div><div class="roomGrid">'+destinations.map((d,i)=>'<div class="roomZone" data-place="'+i+'"><button class="roomLabel" lang="ar" dir="rtl">'+(i===2?'فِي الْحَقِيبَةِ':d)+'</button><div class="roomShelf"></div></div>').join('')+'</div>'
 const zones=[...task.querySelectorAll('[data-place]')]
 const tiles=names.map((name,i)=>{
  const b=document.createElement('button')
  b.lang='ar';b.dir='rtl';b.className='roomChip';b.textContent=name;b.draggable=true
  b.onclick=e=>{e.stopPropagation();active=i;refresh()
   const clip=sentenceClip(name.normalize(),lesson)||pronunciations.get(name.normalize())
   if(clip&&!muted)pronounce(b,clip)}
  b.ondragstart=e=>{if(checked)return e.preventDefault();active=i;e.dataTransfer.setData('text/plain',String(i));refresh()}
  zones[0].append(b)
  return b
 })
 function refresh(){
  tiles.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))
  zones[3].querySelector('button').disabled=active===2
  el('submitAnswer').disabled=places.includes(-1)
 }
 function move(j){
  if(checked||active<0||active===2&&j===2)return
  const b=tiles[active],before=b.getBoundingClientRect()
  places[active]=j
  const dest=zones[j+1]
  ;(j<0?dest:dest.querySelector('.roomShelf')).append(b)
  const after=b.getBoundingClientRect()
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)b.animate([{transform:'translate('+(before.x-after.x)+'px,'+(before.y-after.y)+'px)'},{transform:'none'}],{duration:220,easing:'ease-out'})
  active=places.indexOf(-1)
  picks=active>=0?[]:[places.join()==='0,1,0,2'?q[4]:(q[4]+1)%3]
  refresh()
  ;(tiles[active]||b).focus({preventScroll:true})
 }
 zones.forEach((z,k)=>{
  z.onclick=()=>move(k-1)
  z.ondragover=e=>e.preventDefault()
  z.ondrop=e=>{e.preventDefault();move(k-1)}
 })
 refresh()
}
