function phoneLayout(){
 const phone=matchMedia('(max-width:700px)')
 const icons=[
 'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 'M20 8a9 9 0 1 0 0 8M20 3v5h-5M8 12l3 3 5-6',
 'M3 4h4v16H3zM10 4h3v16h-3zM16 5l3-1 3 15-3 1z',
 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0Z']
 const svg=d=>'<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+d+'"/></svg>'
 const dock=document.createElement('nav')
 dock.id='phoneDock';dock.setAttribute('aria-label','Main navigation')
 dock.innerHTML=['Home','Learn','Practice','Library','Profile'].map((label,i)=>'<button type=button>'+svg(icons[i])+label+'</button>').join('')
 dock.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const i=Array.from(dock.children).indexOf(b)
  if(b.hasAttribute('aria-current')&&i!==0&&i!==1){
   if(i===4)acct.profile()
   if(i===3)bank()
   if(i===2)review(0)
   return
  }
  const fromAccount=!!el('memberPage')
  if(fromAccount){history.replaceState(null,'',location.pathname+location.search);window.dispatchEvent(new Event('hashchange'))}
  leavePractice();leaveLibrary()
  if(i===4)acct.profile()
  else if(i===3)bank()
  else if(i===2)review(0)
  else{
   history.replaceState(null,'',location.pathname+location.search)
   home()
   if(i===1)location.hash='course'
   sync()
   window.scrollTo({top:0,behavior:'instant'})
  }
  sync()
 }
 function filters(group){
  if(group.querySelector('.phoneFilters'))return
  const fields=group.querySelector('.afkeys,select')
  if(!fields)return
  const b=document.createElement('button')
  b.className='phoneFilters'
  b.type='button'
  b.setAttribute('aria-expanded','false')
  const update=()=>{
   const n=[...group.querySelectorAll('select')].filter(s=>s.selectedIndex>0).length
   b.innerHTML=svg('M3 7h5m4 0h9M3 17h10m4 0h4M8 4v6h4V4ZM13 14v6h4v-6Z')+(group.classList.contains('shelfTools')?'Tools':'Filters')+(n?' ('+n+')':'')
  }
  b.onclick=()=>b.setAttribute('aria-expanded',String(b.getAttribute('aria-expanded')!=='true'))
  fields.before(b);group.onchange=update;update()
 }
 function fold(target,label){
  if(!target||target.previousElementSibling?.classList.contains('phoneMore'))return
  const b=document.createElement('button')
  b.className='phoneMore';b.textContent=label
  b.setAttribute('aria-expanded','false')
  b.onclick=()=>b.setAttribute('aria-expanded',String(b.getAttribute('aria-expanded')!=='true'))
  target.before(b)
 }
 function sync(){
  if(!phone.matches)return
  if(acct.active){
   // replaceState can leave the old :target active after returning home.
   el('front').classList.toggle('phoneOutline',location.hash==='#course')
   const section=el('memberPage')?4:currentShelf?currentShelf==='weekly'?0:3:el('practicePage')?2:document.body.classList.contains('studying')||location.hash==='#course'?1:0
   Array.from(dock.children).forEach((b,i)=>i===section?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'))
  }
  const root=dlg()
  root.querySelectorAll('.shelfFilters,.shelfTools').forEach(filters)
  fold(root.querySelector('.qGuide'),'Passage details')
  fold(root.querySelector('.weekStats'),'Study totals')
  const metrics=el('hub')?.querySelector('.metrics')
  fold(metrics,'Review counts')
  for(const heading of document.querySelectorAll('#memberPage .ledger h2')){
   const target=heading.nextElementSibling
   if(target?.tagName==='DL')fold(target,heading.textContent)
  }
  const card=root.querySelector('.practiceSession[data-kind=flash] #afbody')
  if(card&&!card.querySelector('.swipeNote')){
   const note=document.createElement('div')
   note.className='swipeNote'
   note.textContent=card.querySelector('h2')?'← Still learning　 ·　 I knew it →':'Tap the card to reveal'
   card.append(note)
  }
 }
 let touch
 document.addEventListener('touchstart',e=>{
  const card=e.target.closest('.practiceSession[data-kind=flash] #afbody')
  touch=phone.matches&&card&&e.touches.length===1?{card,x:e.touches[0].clientX,y:e.touches[0].clientY}:null
 },{passive:true})
 document.addEventListener('touchcancel',()=>touch=null)
 document.addEventListener('touchend',e=>{
  if(!touch)return
  const {card,x,y}=touch
  touch=null
  if(!card.isConnected||!phone.matches||!card.querySelector('h2')||locked)return
  const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y
  if(Math.abs(dx)<58||Math.abs(dx)<Math.abs(dy)*1.6)return
  if(e.cancelable)e.preventDefault()
  grade(dx>0)
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)dlg().querySelector('#afbody')?.animate([{opacity:.35,transform:'translateX('+(dx>0?-18:18)+'px)'},{opacity:1,transform:'none'}],{duration:170})
 },{passive:false})
 document.addEventListener('click',e=>{
  if(!phone.matches||e.target.closest('button'))return
  const card=e.target.closest('.practiceSession[data-kind=flash] #afbody')
  if(card&&!card.querySelector('h2'))reveal()
 })
 const observer=new MutationObserver(records=>{
  sync()
  const feedback=records.find(({target})=>['response','outAF'].includes(target.id)&&target.textContent)?.target
  if(!feedback)return
  requestAnimationFrame(()=>{
   if(!phone.matches||!feedback.isConnected)return
   const scroller=feedback.closest('#desk,#studio')
   const footer=scroller?.querySelector('footer:has(#submitAnswer),footer:has(#markAF)')
   if(!footer)return
   const r=feedback.getBoundingClientRect()
   const top=scroller.getBoundingClientRect().top+(scroller.querySelector('.cap')?.offsetHeight||0)
   const end=footer.getBoundingClientRect().top
   const distance=Math.min(r.bottom-end+14,r.top-top-8)
   if(distance>0)revealNext(scroller,distance)
  })
 })
 function adapt(){
  observer.disconnect()
  if(phone.matches){
   if(acct.active)document.body.append(dock)
   observer.observe(document.body,{subtree:true,childList:true})
   sync()
  }else{
   dock.remove()
   el('front').classList.remove('phoneOutline')
   document.querySelectorAll('.shelfFilters,.shelfTools').forEach(g=>g.onchange=null)
   document.querySelectorAll('.phoneFilters,.phoneMore,.swipeNote').forEach(n=>n.remove())
  }
 }
 window.addEventListener('hashchange',sync)
 phone.addEventListener('change',adapt)
 adapt()
}
queueMicrotask(phoneLayout)
