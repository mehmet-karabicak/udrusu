// Reveal only the current reading example. Scored choices never use this behavior.
const revealed=new WeakSet()
function enableReveal(e){
 if(e.hasAttribute('data-reveal'))return
 e.dataset.reveal=''
 e.title='Hold to show all vowel marks · Space on keyboard'
 if(!e.closest('button,a'))e.tabIndex=0
 if(e.dataset.boundReveal)return
 e.dataset.boundReveal='true'
 function show(){
  if(!e.hasAttribute('data-reveal'))return
  revealed.add(e);refresh()
 }
 function hide(){if(revealed.delete(e))refresh()}
 e.addEventListener('pointerdown',event=>{
  if(event.button!==0)return
  e.setPointerCapture(event.pointerId);show()
 })
 for(const name of ['lostpointercapture','pointerup','pointercancel','blur'])e.addEventListener(name,hide)
 const focus=e.closest('button,a')||e
 focus.addEventListener('keydown',event=>{
  if(event.code==='Space'&&e.hasAttribute('data-reveal')){event.preventDefault();if(!event.repeat)show()}
 })
 focus.addEventListener('keyup',hide)
 focus.addEventListener('blur',hide)
}
function disableReveal(e){
 revealed.delete(e);delete e.dataset.reveal;e.removeAttribute('title')
 if(!e.closest('button,a'))e.removeAttribute('tabindex')
}
