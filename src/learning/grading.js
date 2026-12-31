const keyboard='ابتثجحخدذرزسشصضطظعغفقكلمنهويأإآؤئءةى'
let matchLeft=-1,matchMap=[],matchOrder=[]
function render(){
if(pos>=run.length)return results()
let t=run[pos],k=t.kind,body=''
const spacing=k==='fix'&&t.a==='بيت و كتاب'
if(spacing)t={...t,prompt:'The Arabic phrase for “a house and a book” has one extra space. Delete that space in the box below.'}
locked=false;assisted=false;matchLeft=-1;matchMap=[]
let head={transform:'Change the sentence',vocal:'Restore the vowel marks',tiles:'Build the sentence',recall:'Recall the word',recognize:'Recognize the word',fix:spacing?'Fix the spacing':'Find the error',vowel:'Place the ending',match:'Match the pairs',change:'Transform the sentence',write:'Write in Arabic',select:'Choose one answer',flash:'Flashcards'}[k]
if(k==='transform')body='<p>Choose one form in each column, keeping the words that still fit.</p>'+transformBody(t)
else if(k==='vocal')body='<input id=answerAF dir=rtl lang=ar aria-label="Add the missing vowels" autocomplete=off><p>Place the cursor after a letter and choose its mark.</p><div id=vowelKeys class=afkeys dir=rtl>'+[...'ًٌٍَُِّْٰ'].map(m=>'<button type=button class=arab data-mark="'+m+'">ـ'+m+'</button>').join('')+'<button type=button>Reset</button></div>'
else if(k==='tiles'){
 placed=[]
 body='<p>Choose the tiles in order, leaving one unused. Tap a tile again to return it.</p><div class=cpTiles id=cpBuilt dir=rtl lang=ar></div><div class=cpTiles id=cpPool dir=rtl lang=ar></div>'
}else if(k==='match'){
matchOrder=shuffle(t.a.split('|').map((_,i)=>i));if(matchOrder.every((x,i)=>x===i))matchOrder.reverse()
body='<div class=afpairs>'+t.a.split('|').map((a,i)=>button(a,'pair('+i+',0)','arab')+button(t.b.split('|')[matchOrder[i]],'pair('+i+',1)')).join('')+'</div><p id=pairInfo>Choose an item on the left, then its match on the right. Select a pair again to change it.</p>'
}else if(spacing){body=''}else if(k==='fix'){
body='<p>Write the corrected sentence below.</p><div class="arab fixWords" dir="rtl" lang="ar">'+esc(t.a)+'</div>'
}else if(t.a)body=arabic(t.a)
if(k==='vowel')body+='<div class=afkeys>'+['ُ','َ','ِ','ٌ','ً','ٍ'].map((v,i)=>button('ـ'+v,'vowel('+i+')','arab')).join('')+'</div>'
if(k==='select'&&t.a&&t.a.includes('___'))body=body.replace('___','<span style="display:inline-block;width:2.2em;border-bottom:2px solid currentColor;vertical-align:baseline"></span>');
if(k==='select'||k==='recognize')body+=(t.options||t.choices.map(i=>words[i].en)).map((o,i)=>button(o,'option('+i+')','afrow')).join('')
if(['write','change','fix','recall'].includes(k)){
body+='<input id=answerAF dir=rtl lang=ar placeholder="…" aria-label="Arabic answer" autocomplete=off><p>Vowel marks are optional. If you add them, they’re checked. Punctuation is optional.</p><details><summary>Arabic keyboard</summary><div class=afkeys dir=rtl>'+[...keyboard].map((a,i)=>button(a,'key('+i+')')).join('')+button('Space','key(-1)')+button('⌫','key(-2)')+'</div></details>'
if(!test&&!practiceTest&&k!=='recall'&&k!=='fix'&&record('g'+t.set).level<3)body+=button('Show a hint','hint()')+'<div id=helpAF></div>'
}
if(k==='flash')body+=button('Reveal translation','reveal()','go')
panel(mode+' · '+(pos+1)+' / '+run.length,'<progress max="'+run.length+'" value="'+pos+'"></progress><h2>'+head+'</h2><div class=afprompt>'+t.prompt+'</div><div id=afbody>'+(t.audioId!=null?audioPrompt(t.audioId):'')+body+'</div><div id=outAF role=status aria-live=polite aria-atomic=true></div><footer>'+(k==='flash'?'':'<button id=markAF class=go onclick="H.mark()">Check answer</button>')+'</footer>',true,!!test,practiceTest)
if(!test&&!practiceTest)practiceFrame(k)
if(k==='tiles')drawTiles()
if(k==='transform')bindTransform()
if(k==='vocal')bindVowels(t)
if(k==='select'||k==='recognize'||k==='vowel')el('markAF').hidden=true
if(test)checkpointSync()
let input=el('answerAF');if(spacing){input.value=t.a;input.setAttribute('aria-label','Edit the spacing in the Arabic phrase');input.nextElementSibling.textContent='Keep all the letters in their original order.'}if(input)input.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat){e.preventDefault();if(!el('markAF').disabled)mark()}}
if(test||practiceTest){
 const hints=el('afbody').querySelectorAll(':scope > p')
 if(k==='match'&&!state.matchHintSeen){state.matchHintSeen=true;save()}
 else hints.forEach(hint=>hint.remove())
}
}
function keypress(i){
const e=el('answerAF');if(!e||locked)return
const a=e.selectionStart,b=e.selectionEnd
e.setRangeText(i===-1?' ':i===-2?'':keyboard[i],i===-2&&a===b?Math.max(0,a-1):a,b,'end');e.focus()
}
function hint(){
let t=run[pos],stage=record('g'+t.set).level
assisted=true
let parts=t.b.split(' ')
el('helpAF').innerHTML=stage>=2?'First letter: '+t.b[0]:stage===1?'First word: '+parts[0]:shuffle(stage===0&&record('g'+t.set).tries>0?[...parts,...['قلم','كتاب','هذا'].filter(w=>!parts.includes(w)).slice(0,1)]:parts).map((w,i)=>button(w,'insert(this)','arab')).join(' ')
}
function insert(b){const e=el('answerAF');e.value=(e.value+' '+b.textContent).trim()}
function pair(i,col){
if(!col){matchLeft=i;delete matchMap[i]}
else if(matchLeft>=0){let old=matchMap.indexOf(i);if(old>=0)delete matchMap[old];matchMap[matchLeft]=i;matchLeft=-1}
el('afbody').querySelectorAll('button').forEach((b,j)=>{let n=Math.floor(j/2),id=j%2?matchMap.indexOf(n):matchMap[n]===undefined?-1:n;b.dataset.pair=id<0?'':String(id+1);b.classList.toggle('selected',j%2===0&&n===matchLeft)})
}
function option(i){
 if(locked)return
 const t=run[pos],given=(t.options||t.choices.map(j=>words[j].en))[i]
 if(!test){
  const options=t.options||t.choices.map(j=>words[j].en)
  el('afbody').querySelectorAll('.afrow').forEach((b,j)=>{
   if(options[j]===t.b||j===i)b.dataset.verdict=options[j]===t.b?'right':'wrong'
  })
 }
 if(!test&&!practiceTest)el('afbody').querySelectorAll('.afrow')[i]?.classList.add('practicePick')
 const meaning=t.choices&&!t.options?words[t.choices[i]].ar:null
 grade(given===t.b,meaning?'“'+esc(given)+'” corresponds to <bdi>'+meaning+'</bdi>.':explainChoice(given,t.b))
}
function vowel(i){let t=run[pos],v='ًٌٍَُِ'[i];el('afbody').querySelector('.arab').textContent=t.a+v;grade(t.b===v,explainChoice(t.a+v,t.a+t.b))}
function mark(){
if(locked)return next()
let t=run[pos],e=el('answerAF')
if(t.kind==='tiles'||t.kind==='transform'){
 const given=t.kind==='tiles'?placed.map(i=>t.options[i]).join(' '):[...el('afbody').querySelectorAll('[aria-pressed=true]')].map(b=>b.textContent).join(' ')
 return grade(given===t.b,explainChoice(given,t.b))
}
if(t.kind==='vocal')return grade(e.value.trim().normalize()===t.b.normalize(),explainChoice(e.value,t.b))
if(t.kind==='match'&&matchMap.filter(x=>x!==undefined).length===matchOrder.length)return grade(matchMap.every((n,i)=>matchOrder[n]===i))
if(!e||!e.value.trim()){el('outAF').textContent=t.kind==='fix'?'Type the corrected sentence in the answer box first.':'Complete the task above before checking.';if(e)e.focus();return}
const model=t.alternatives?.find(a=>arabicAnswer(e.value,a))||t.b
 grade(arabicAnswer(e.value,model),explainChoice(e.value,model))
}
function solution(t){return t.kind==='vowel'?arabic(t.a+t.b):t.kind==='match'?t.a.split('|').map((x,i)=>'<p>'+x+' — '+t.b.split('|')[i]+'</p>').join(''):arabic(t.b)}
function grade(ok,diagnosis=''){
if(locked)return
cue(ok?'correct':'wrong')
locked=true;let t=run[pos],k=t.key||'g'+t.set,id=t.err||[k,t.kind,t.b].join(':')
evidence(t.set,t.kind+':'+t.set+':'+String(t.b).slice(0,65),ok,t.prompt,!/^[wr]\d/.test(k)&&t.audioId==null&&!['flash','recognize','recall','vocal'].includes(t.kind),assisted)
if(ok&&mode==='Daily reading')state.readDate=today();if(!ok){fail.push(t);state.errors[id]={task:t,set:t.set}}
else if(!assisted)delete state.errors[id]
if(!assisted||!ok)rate(k,ok);if(ok&&assisted){const r=record(k);r.tries++;state.cards[k]=r}
if(test){
 state.attempts[test].marks.push(!!ok)
 if(pos===run.length-1)finishCheckpoint()
}
keepSeals()
save()
if(!test&&!practiceTest){dlg().querySelector('progress').value=pos+1;if(t.kind==='flash')return next()}
if(test){
 const studio=el('studio')
 studio.querySelector('progress').value=pos+1
 if(pos===run.length-1){
  const exit=studio.querySelector('.cap button')
  exit.textContent='Dashboard'
  exit.onclick=leaveTest
 }
 checkpointSync()
}
el('afbody').querySelectorAll('button:not([data-rate]),input').forEach(b=>b.disabled=true)
el('outAF').innerHTML='<div class="feedback '+(ok?'':'wrong')+'"><strong>'+(ok?assisted?'✓ Correct with a hint':'✓ Correct':'✕ Incorrect')+'</strong>'+(t.kind==='transform'?transformResult(t):!ok?'<div>Correct answer</div>'+solution(t):'')+(!ok&&diagnosis?'<p>'+diagnosis+'</p>':'')+'<div>'+(t.a==='بيت و كتاب'?'The و meaning “and” attaches to the following word, كتاب. The space after بيت stays.':t.reason)+'</div></div>'
const b=el('markAF');b.textContent=pos===run.length-1?'See results →':'Continue →';b.hidden=false;b.focus({preventScroll:true});
const box=dlg(),edge=box.getBoundingClientRect()
const room=el('outAF').getBoundingClientRect().top-edge.top-box.querySelector('.cap').offsetHeight-10
const extra=b.getBoundingClientRect().bottom-edge.bottom+18
if(extra>0&&room>0)revealNext(box,Math.min(extra,room))
}
function next(){if(locked&&pos<run.length){pos++;render()}}
let bookCelebration=false
function finishCheckpoint(){
 const right=run.length-fail.length
 const c=state.tests[test]||{}
 const marks=state.attempts[test].marks
 bookCelebration=test===6&&!c.passed&&right>=(checkpoints[test-1].pass??16)
 delete state.attempts[test]
 state.tests[test]={history:reports(c),passed:c.passed||right>=(checkpoints[test-1].pass??16),best:Math.max(c.best||0,right),tries:(c.tries||0)+1,failed:fail,report:{sets:run.map(t=>t.set),marks,date:Date.now()}}
}
function results(){
let right=run.length-fail.length,extra=''
if(test){
 if(bookCelebration&&test===6&&graduated()){bookCelebration=false;graduation(true)}
 else lastReport(test)
 checkpointSync();return
}
if(practiceTest){
 panel('Checkpoint '+practiceTest+' · Practice','<h1>'+right+' / '+run.length+' correct</h1><p>Your checkpoint score is unchanged.</p>'+(fail.length?button('Retry missed questions','retry()','go'):''),true,false,practiceTest)
 return
}
const flash=run.every(t=>t.kind==='flash')
panel(mode,'<div class=practiceSummary><img src="/favicon.svg?v=kufic02n" width="62" height="62" alt=""><small>Session complete</small><h1>'+right+' of '+run.length+(flash?' remembered':' correct')+'</h1><p>'+(fail.length?fail.length+(fail.length===1?' item':' items')+' to revisit.':flash?'You remembered every card.':'All answers correct.')+'</p><div>'+button(libraryReturn?'Back to '+shelves[libraryReturn.split('/')[0]]:'Back to practice','backToLibrary()',fail.length?'':'go')+(fail.length?button(flash?'Repeat missed cards':'Practise mistakes','retry()','go'):'')+'</div></div>',true)
practiceFrame('summary')
}
function retry(){start([...fail],'Targeted practice',0,practiceTest)}
function done(){libraryReturn='';leavePractice();close();home()}
function lessonLink(i){if(allowed(i)){leavePractice();close();beginLesson(i)}else if(gate(i))take(gate(i))}
