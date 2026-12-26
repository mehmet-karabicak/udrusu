const lessonClips=new Set(/*lessonAudio*/[])
function wordList(){
 if(!words.some(w=>w.set===lesson))return ''
 const rows=words.map((w,i)=>w.set===lesson?'<div><dt lang=ar dir=rtl>'+w.ar+'</dt><dd>'+w.en+'</dd>'+wordAudio(i)+'</div>':'').join('')
 return '<details open class=setGloss><summary>'+'Words in this set'+'</summary><dl>'+rows+'</dl></details>'
}
const wordPath=i=>'/audio/lesson-'+num(words[i].unit)+'/word-'+num(i)+'.mp3'
// Pause forms omit the final case ending.
const pauseFormIds=new Set([254,257,267,280,282,283,294,300,310])
function wordAudio(i){
 const path=wordPath(i)
 if(!lessonClips.has(path))return ''
 const label=pauseFormIds.has(i+1)?'Listen (pause form)':i===6?'Listen to question':'Listen'
 const example={6:'أَهَذَا كِتَابٌ؟',18:'وَقَلَمٌ',24:'الْكِتَابُ',73:'لِبِلَالٍ'}[i]
 const target=example||words[i].ar
 return '<div class=recording dir=ltr>'+(example?'<bdi lang=ar dir=rtl>'+example+'</bdi>':'')+'<audio preload=none src="'+path+'"></audio><button type=button data-rate="1" aria-label="'+label+' · '+target+'">▷ '+label+'</button><button type=button data-rate="0.75" aria-label="'+label+' · '+target+' · 0.75×">0.75×</button><span role=status></span></div>'
}
let playingExample
function stopExample(){playingExample?.pause();playingExample=null}
new MutationObserver(()=>{if(playingExample&&!playingExample.isConnected)stopExample()}).observe(document.body,{childList:true,subtree:true})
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
