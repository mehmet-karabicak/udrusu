;(()=>{
const tip=document.getElementById('wordTip')
let active
function hide(){
active?.classList.remove('showing')
active=null;tip.hidden=true
}
function reveal(b){
hide();if(b.closest('#studio'))return;active=b;b.classList.add('showing')
tip.textContent=b.dataset.gloss
tip.className=b.closest('.hadith')?'turquoise':''
tip.hidden=false
const r=b.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,c=r.left+r.width/2
const x=Math.max(8,Math.min(c-w/2,document.documentElement.clientWidth-w-8))
const below=r.top<h+18
tip.classList.toggle('below',below)
tip.style.left=x+'px'
tip.style.top=(below?r.bottom+10:r.top-h-10)+'px'
tip.style.setProperty('--arrow',Math.max(10,Math.min(w-10,c-x))+'px')
}
document.addEventListener('pointerover',e=>{if(e.pointerType!=='touch'&&e.target.matches('.meaning'))reveal(e.target)})
document.addEventListener('pointerout',e=>{if(e.target===active&&e.pointerType!=='touch')hide()})
document.addEventListener('focusin',e=>{if(e.target.matches('.meaning'))reveal(e.target)})
document.addEventListener('focusout',e=>{if(e.target===active)hide()})
document.addEventListener('click',e=>{if(e.target.matches('.meaning')&&!e.target.closest('#studio'))reveal(e.target);else hide()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
window.addEventListener('scroll',hide,true)
window.addEventListener('resize',hide)
})()
