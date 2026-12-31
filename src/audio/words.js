const lessonClips=new Set(/*lessonAudio*/[])
function wordList(){
 if(!words.some(w=>w.set===lesson))return ''
 const rows=words.map((w,i)=>w.set===lesson?'<div><dt lang=ar dir=rtl>'+w.ar+'</dt><dd>'+w.en+'</dd>'+wordAudio(i)+'</div>':'').join('')
 return '<details open class=setGloss><summary>'+'Words in this set'+'</summary><dl>'+rows+'</dl></details>'
}
const wordPath=i=>'/audio/lesson-'+num(words[i].unit)+'/word-'+num(i)+'.mp3'
// These recordings use the pause form and omit the final case ending.
const pauseFormIds=new Set([254,257,267,280,282,283,294,300,310])
function wordAudio(i){
 const path=wordPath(i)
 if(!lessonClips.has(path))return ''
 const label=pauseFormIds.has(i+1)?'Listen (pause form)':i===6?'Listen to question':'Listen'
 const example=recordedExample(i)
 const target=example||words[i].ar
 return recordingHTML(path,label,example,target)
}
function recordedExample(i){return {6:'أَهَذَا كِتَابٌ؟',18:'وَقَلَمٌ',24:'الْكِتَابُ',73:'لِبِلَالٍ'}[i]}
function recordingHTML(path,label,example,target){
 return '<div class=recording dir=ltr>'+(example?'<bdi lang=ar dir=rtl>'+example+'</bdi>':'')+'<audio preload=none src="'+path+'"></audio><button type=button data-rate="1" aria-label="'+label+' · '+target+'">▷ '+label+'</button><button type=button data-rate="0.75" aria-label="'+label+' · '+target+' · 0.75×">0.75×</button><span role=status></span></div>'
}
let playingExample,spokenTarget
function stopExample(){
 playingExample?.pause()
 if(spokenTarget?.classList.contains('passageControls')){
  spokenTarget.querySelector('[data-play-passage]').disabled=false
  spokenTarget.querySelector('[data-stop-passage]').disabled=true
 }
 playingExample=null
 spokenTarget=null
}
document.addEventListener('click',event=>{
 const control=event.target.closest('.passageControls button')
 if(!control)return
 stopExample()
 if(!control.dataset.playPassage)return
 if(typeof narrativeAudio==='undefined'||!Object.values(narrativeAudio).includes(control.dataset.playPassage))return
 const group=control.closest('.passageControls')
 const status=group.querySelector('[role=status]')
 status.textContent=''
 control.disabled=true
 group.querySelector('[data-stop-passage]').disabled=false
 pronounce(group,control.dataset.playPassage)
})
new MutationObserver(()=>{if(playingExample&&!(spokenTarget||playingExample).isConnected)stopExample()}).observe(document.body,{childList:true,subtree:true})
window.addEventListener('hashchange',stopExample)
document.addEventListener('click',async e=>{
 const control=e.target.closest('.recording button')
 if(!control)return
 const group=control.parentElement,a=group.querySelector('audio'),status=group.querySelector('span')
 const stop=!a.paused&&a.playbackRate===Number(control.dataset.rate)
 stopExample()
 if(stop)return
 playingExample=a
 a.currentTime=0;a.playbackRate=Number(control.dataset.rate);a.preservesPitch=true
 status.textContent=''
 a.onpause=a.onended=()=>a.paused&&group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'))
 try{await a.play();if(!a.paused)control.setAttribute('aria-pressed','true')}catch(err){if(err.name!=='AbortError')status.textContent='Audio unavailable'}
})

// Match the recorded form before display preferences remove vowel marks.
const pronunciations=new Map()
words.forEach((w,i)=>{
 const path=wordPath(i)
 if(!lessonClips.has(path)||pauseFormIds.has(i+1))return
 const form=recordedExample(i)||w.ar
 if(!/\s/.test(form))pronunciations.set(form.normalize(),path)
})
function spokenWords(text,specimen=false){
 let found=false
 const html=text.replace(/[\p{Script=Arabic}\u0640-\u065f\u0670]+/gu,word=>{
  const path=pronunciations.get(word.normalize())
  if(!path)return specimen?'<span lang="ar">'+word+'</span>':word
  found=true
  const label='Listen to '+word
  const content=specimen?'<span lang="ar">'+word+'</span>':word
  return '<span role="button" tabindex="0" class="spokenWord" data-clip="'+path+'" aria-label="'+label+'" title="'+label+'">'+content+'</span>'
 })
 return found?html:text
}
function pronounce(target,path=target.dataset.clip){
 if(target.closest('.usage, .afreading, .citation'))return
 stopExample()
 const clip=new Audio(path)
 playingExample=clip
 spokenTarget=target
 clip.onended=()=>{if(playingExample===clip)stopExample()}
 clip.play().catch(err=>{
  if(playingExample===clip){
   stopExample()
   if(err.name!=='AbortError'){
    const status=target.querySelector('[role=status]')
    if(status)status.textContent='Audio unavailable'
    else target.title='Audio unavailable'
   }
  }
 })
}
document.addEventListener('click',event=>{
 const target=event.target.closest('.spokenWord')
 if(target&&!window.getSelection()?.toString().trim())pronounce(target)
})
document.addEventListener('keydown',event=>{
 if(!event.target.matches('.spokenWord')||!['Enter',' '].includes(event.key))return
 event.preventDefault()
 if(!event.repeat)pronounce(event.target)
})
