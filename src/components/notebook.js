const notes=(i=lesson,d=course[i])=>'<div class="studytext explanation">'+isolateArabic(d[2])+'</div><div class=specimen><div class=ar lang=ar>'+d[3]+'</div><p>'+d[4]+'</p></div><div class=explanation>'+isolateArabic(d[5])+'</div>'

function home(){
stopExample()
el('dashToggle').setAttribute('aria-expanded','false');previewing=false
const leavingStudy=document.body.classList.contains('studying')
if(!el('topics'))el('course').innerHTML='<div id=topics></div>'
landingBase()
if(!acct.active){
 if(leavingStudy&&location.hash)history.replaceState(history.state,'',location.pathname+location.search)
 acct.decorate()
 return
}
el('course').innerHTML='<small>Udrusu Foundations</small><h2>Course outline</h2><p>'+Object.keys(saved).length+' of '+course.length+' sets complete'+(Object.keys(saved).length===course.length?' · Revisit any set below.':acct.placed?' · Placed-out sets are open for review. Complete all sets and pass all checkpoints to earn your certificate.':' · Complete each set to unlock the next.')+'</p><div id=topics>'+H.road()+'</div><details id=extra><summary>Extra practice · Original vocabulary lessons</summary>'+units.map(([name],i)=>'<button onclick="begin('+i+')">'+name+'</button>').join('')+'</details>'
let first=course.findIndex((_,i)=>!saved[i])
for(let b of [el('startBtn'),el('front').querySelector('nav button.go')])b.onclick=()=>H.resume();H.dashboard()
el('startBtn').textContent=(first<0?'Review chapter':first?'Continue chapter':'Start the first lesson')+'　→';acct.decorate()
}
let glide=0
function stopGlide(){cancelAnimationFrame(glide);glide=0}
for(const event of ['wheel','touchstart','pointerdown','keydown'])document.addEventListener(event,stopGlide,{passive:true,capture:true})
function revealNext(desk,distance){
 stopGlide()
 const start=desk.scrollTop,delta=Math.min(distance,desk.scrollHeight-desk.clientHeight-start)
 if(delta<=0)return
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){desk.scrollTop=start+delta;return}
 const duration=Math.min(300,180+delta*.34)
 let began
 function step(now){
 began??=now
 const t=Math.min(1,(now-began)/duration)
 desk.scrollTop=start+delta*(t*t*(3-2*t))
 glide=t<1?requestAnimationFrame(step):0
 }
 glide=requestAnimationFrame(step)
}
