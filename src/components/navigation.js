(()=>{
const dashboard=document.getElementById('dashToggle'),lessons=document.getElementById('lessonToggle'),menu=document.getElementById('menuToggle')
const toolsToggle=document.getElementById('toolsToggle')
const controls=[dashboard,lessons,menu,toolsToggle].filter(Boolean)
toolsToggle?.addEventListener('focusout',e=>{if(!e.relatedTarget?.closest('#studyTools'))toolsToggle.setAttribute('aria-expanded','false')})
document.getElementById('studyTools')?.addEventListener('focusout',e=>{if(!e.relatedTarget?.closest('#studyTools,#toolsToggle'))toolsToggle.setAttribute('aria-expanded','false')})
function collapse(except){
 for(const button of controls)if(button!==except)button.setAttribute('aria-expanded','false')
}
for(const button of controls)button.addEventListener('click',()=>{
 collapse(button)
 if(button!==menu)button.setAttribute('aria-expanded',button.getAttribute('aria-expanded')!=='true')
 if(button===lessons&&lessons.getAttribute('aria-expanded')==='true'){
 const rail=document.getElementById('syllabus'),active=rail.querySelector('.current')
 if(active)rail.scrollTop+=active.getBoundingClientRect().top-rail.getBoundingClientRect().top-rail.clientHeight/2
 }
})
menu.closest('nav').addEventListener('focusout',e=>{
 if(e.relatedTarget&&!e.relatedTarget.closest('#menuToggle,#studyLinks'))menu.setAttribute('aria-expanded','false')
})
dashboard.closest('nav').addEventListener('focusout',e=>{
 if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))dashboard.setAttribute('aria-expanded','false')
})
matchMedia('(max-width:1200px)').addEventListener('change',()=>collapse())
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||document.querySelector('dialog[open]'))return
 const active=controls.find(b=>b.getAttribute('aria-expanded')==='true'&&b.offsetWidth)
 if(active){collapse();active.focus()}
})
document.addEventListener('click',e=>{
 if(e.target.closest('#toolsToggle,#dashToggle,#menuToggle,#lessonToggle,#syllabus'))return
 collapse()
})
})()
