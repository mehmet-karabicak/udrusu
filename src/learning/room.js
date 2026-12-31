let currentReader=-1,roomVoice,showMarks=true
let roomTrack
function stopRoom(){
 if(roomTrack){roomTrack.pause();roomTrack.currentTime=0;roomTrack=null}
 if(roomVoice){roomVoice=null;window.speechSynthesis?.cancel()}
 const b=el('roomPlay')
 if(b)b.textContent='▷ Listen'
}
function courseShelf(){
 const available=readerTitles.filter(([n])=>saved[n-1])
 const completeCount=available.filter(([n])=>state.readers?.[n]).length
 const next=readerTitles.find(([n])=>!saved[n-1])
 return '<section class=reader><h2>Course readings</h2><p>'+completeCount+' of '+available.length+' available readings complete</p>'+
 (next?'<p>Finish Set '+num(next[0]-1)+' to unlock “'+next[1]+'”.</p>':'')+
 readerTitles.map(([n,title],i)=>saved[n-1]?button('<span><small>Set '+num(n-1)+' · '+readerLevel(i)+'</small><br>'+title+'</span><span>'+(state.readers?.[n]?'✓ Read':'Read →')+'</span>','passage('+i+')','afrow'):'').reverse().join('')+
 (!available.length?button('Start learning →','lesson(0)','go'):'')+'</section>'
}
function readerLevel(i){return (i<4?'Starter':i<8?'Developing':'Consolidation')+' · '+(i<4?2:i<8?3:4)+' min'}
async function passage(i){
 if(!await acct.authorize('reading',i))return
 if(!acct.library.readers[i]||!saved[acct.library.readers[i][0]-1])return
 currentReader=i
 const [n,title,ar,gloss,en,note,...checks]=acct.library.readers[i]
 showMarks=acct.plan.vowels!=='hidden'
 panel('Reading room','<section class=reader>'+button('← All readings','room()')+'<h1>'+title+'</h1><small>Set '+num(n-1)+' · '+readerLevel(i)+'</small>'+
 '<div class=readerBar><button id=roomMarks onclick="H.roomMarks()"></button><button id=roomPlay onclick="H.speakRoom()">▷ Listen</button></div><div id=roomStatus role=status></div>'+
 '<div id=roomText dir=rtl lang=ar>'+ar.split(' ').map((w,j)=>'<button type=button onclick="H.glossRoom('+j+')" aria-pressed=false></button>').join(' ')+'</div>'+
 '<div id=roomGloss aria-live=polite>Select a word to see its meaning.</div>'+
 '<details><summary>Translation</summary><p>'+en+'</p></details><details><summary>Grammar notes</summary><p>'+isolateArabic(note)+'</p></details>'+
 '<h2>Check your understanding</h2>'+checks.map(([prompt,...rest],j)=>'<div class=readerCheck><p>'+prompt+'</p>'+shuffle([1,2,3]).map(k=>button(rest[k-1],'answerRoom('+j+','+k+',this)')).join('')+'<p role=status></p></div>').join('')+'<div id=roomEnd role=status></div></section>',true)
 window.speechSynthesis?.getVoices()
 el('roomGloss').addEventListener('click',stopRoom)
 paintRoom()
}
function paintRoom(){
 const parts=acct.library.readers[currentReader][2].split(' ')
 el('roomText').querySelectorAll('button').forEach((b,j)=>b.textContent=showMarks?parts[j]:parts[j].replace(/[ً-ْٰ]/g,''))
 el('roomMarks').textContent=showMarks?'Hide vowels':'Show vowels'
}
function roomMarks(){showMarks=!showMarks;paintRoom()}
function glossRoom(j){
 const [n,,ar,gloss]=acct.library.readers[currentReader],word=ar.split(' ')[j].replace(/[.؟]/g,'')
 const clip=words.findIndex((w,i)=>w.set<n&&w.ar.normalize()===word.normalize()&&lessonClips.has(wordPath(i)))
 el('roomText').querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)))
 el('roomGloss').innerHTML='<bdi lang=ar>'+word+'</bdi> · '+gloss.split('|')[j]+(clip<0?'':wordAudio(clip))
}
function speakRoom(){
 if(roomVoice)return stopRoom()
 const synth=window.speechSynthesis
 const voice=synth?.getVoices().find(v=>/^ar(-|_|$)/i.test(v.lang)&&v.localService)
 const status=el('roomStatus')
 if(!voice){status.textContent='Install an Arabic voice on your device for full readings. Recorded words are available by tapping individual words.';return}
 stopExample()
 const u=roomVoice=new SpeechSynthesisUtterance(acct.library.readers[currentReader][2])
 u.voice=voice;u.lang=voice.lang;u.rate=.85
 status.textContent='Device voice · '+voice.name
 el('roomPlay').textContent='Stop'
 u.onend=u.onerror=e=>{
  if(roomVoice!==u)return
  roomVoice=null;el('roomPlay').textContent='▷ Listen'
  if(e.type==='error')status.textContent='Device voice unavailable.'
 }
 synth.speak(u)
}
function answerRoom(j,k,b){
 const row=b.closest('.readerCheck'),hint=row.querySelector('[role=status]')
 b.disabled=true
 if(k!==1){hint.textContent='Try again. '+acct.library.readers[currentReader][6+j][4];return}
 row.querySelectorAll('button').forEach(x=>x.disabled=true)
 row.dataset.correct='true'
 hint.textContent='✓ Correct. '+acct.library.readers[currentReader][6+j][4]
 if(dlg().querySelectorAll('.readerCheck[data-correct]').length!==2)return
 const n=acct.library.readers[currentReader][0]
 state.readers??={}
 state.readers[n]=true;save()
 const next=acct.library.readers[currentReader+1]
 el('roomEnd').innerHTML='<p>Reading complete · 2 of 2</p>'+button('All readings','room()')+(next&&saved[next[0]-1]?button('Next reading →','passage('+(currentReader+1)+')','go'):'')
}
