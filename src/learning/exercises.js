function exerciseTools(){
 const tools=document.createElement('div')
 tools.className='exerciseTools'
 const reset=document.createElement('button'),toggle=document.createElement('button')
 reset.textContent='↺  Reset set'
 reset.onclick=()=>{
  const dialog=document.createElement('dialog')
  dialog.className='resetPrompt'
  dialog.setAttribute('aria-labelledby','resetTitle')
  dialog.innerHTML='<form method="dialog"><h2 id="resetTitle">Restart Set '+num(lesson)+'?</h2><p>You’ll return to question 1 with a fresh score. Previous completions and your best score will stay saved.</p><div><button autofocus value="cancel">Cancel</button><button class="go" value="reset">Reset set</button></div></form>'
  document.body.append(dialog)
  dialog.onclose=()=>{
   dialog.remove()
   if(dialog.returnValue!=='reset'||!reset.isConnected)return
   past=[];cursor=score=attempts=0
   queue=course[lesson][6].map((_,i)=>i)
   show()
   const title=el('desk').querySelector('section h1')
   title.tabIndex=-1;title.focus({preventScroll:true})
  }
  dialog.showModal()
 }
 function icon(){
  toggle.title=muted?'Enable sound effects':'Mute sound effects'
  toggle.setAttribute('aria-label',toggle.title)
  toggle.innerHTML='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="'+(muted?'M16 10l5 5m0-5-5 5':'M16 9q3 3 0 6M19 6q6 6 0 12')+'"/></svg>'
 }
 toggle.onclick=()=>{
  muted=!muted
  if(muted)stopExample()
  if(muted)Object.values(effects).forEach(a=>a.pause())
  try{localStorage.setItem('udrusu.muteEffects',muted?'yes':'no')}catch{}
  icon()
 }
 icon()
 tools.append(toggle,reset)
 el('desk').querySelector('nav>span:last-child').replaceWith(tools)
}

function sidebarToggle(){
 const chapter=el('chapter'),button=document.createElement('button')
 button.className='sidebarToggle'
 button.type='button'
 button.setAttribute('aria-controls','syllabus')
 button.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="3"/><path d="M9 3v18"/><path class="railArrow" d="m17 9-3 3 3 3"/></svg>'
 function sync(){
  const open=!chapter.classList.contains('railClosed')
  button.setAttribute('aria-expanded',String(open))
  button.title=open?'Hide lesson sidebar':'Show lesson sidebar'
  button.setAttribute('aria-label',button.title)
 }
 button.onclick=()=>{
  chapter.classList.toggle('railClosed')
  sync()
  const rail=el('syllabus'),active=rail.querySelector('.current')
  if(active&&rail.clientHeight)rail.scrollTop+=active.getBoundingClientRect().top-rail.getBoundingClientRect().top-rail.clientHeight/2
 }
 sync()
 el('desk').querySelector('nav>span').prepend(button)
}
function shell(content,exercise=false){
 document.querySelector('.stampFlight')?.remove()
stopExample()
stopGlide()
document.body.className=exercise?'studying exercising':'studying'
el('studyBar').classList.toggle('trialMode',!acct.active);el('lessonToggle').setAttribute('aria-expanded','false')
el('menuToggle').setAttribute('aria-expanded','false')
el('syllabus').innerHTML=acct.active?H.courseMap(true):''
el('desk').innerHTML='<nav class=row><span>Lesson '+(1+Math.floor(lesson/4))+'　 /　 Set '+num(lesson)+'</span><span>'+Object.keys(saved).length+' of '+course.length+' complete</span></nav>'+(previewing?'<div class=previewNotice>Admin preview · Practice won’t be saved. <button onclick="grammar.home()">Exit preview ↗</button></div>':'')+'<section>'+content+'</section>'+H.askBox(lesson,true,exercise?queue[0]:null)
if(acct.active)sidebarToggle()
if(exercise)exerciseTools()
el('desk').scrollTo({top:0,behavior:'instant'})
if(matchMedia('(min-width:801px)').matches){
 const rail=el('syllabus'),active=rail.querySelector('.current')
 if(active)rail.scrollTop+=active.getBoundingClientRect().top-rail.getBoundingClientRect().top-rail.clientHeight/2+active.offsetHeight/2
}
window.scrollTo(0,0)
}
function beginLesson(i,preview=false){
if(!acct.active&&i!==0)return acct.auth()
if(!Number.isInteger(i)||!course[i]||(preview?!acct.admin:!allowed(i)))return
previewing=preview
if(!previewing){
started[i]=true
try{acct.store.setItem(key+'Started',JSON.stringify(started))}catch{}
}
expanded=expanded.map((_,j)=>j===Math.floor(i/4));past=[];cursor=0;lesson=i;queue=course[i][6].map((_,j)=>j);score=attempts=0
lessonIntro()
}
function show(){
if(!queue.length)return finish();acct.remember(lesson,queue,score,attempts)
q=course[lesson][6][queue[0]]
let [kind,title,desc,text,answer,why,extra]=q,html='';if(title==='Choose the English translation')desc=desc.replace('Which English sentence matches this Arabic sentence? ','')
desc=desc.replace(/___ ([\u0600-\u06ff]+)/g,'<bdi dir="rtl" lang="ar"><span class="blank"></span>$1</bdi>')
picks=[];checked=false
items=kind==='choice'?text:text.split(kind==='match'?'|':' ')
if(kind==='build'){
items=shuffle(extra?items.concat(extra):items)
if(items.join(' ')===text)items.reverse()
html='<div class="tray line" dir=rtl id=placed></div>'
}
if(kind==='match'){
 picks=items.map(()=>-1)
 const order=shuffle(answer.map((_,i)=>i))
 if(order.every((v,i)=>v===i))order.reverse()
 html='<div class=afpairs>'+items.map((w,i)=>btn(w,'select('+i+',0)','ar')+btn(answer[order[i]],'select('+order[i]+',1)')).join('')+'</div>'
}else if(kind==='tag'){
picks=items.map(()=>-1)
html=items.map((w,i)=>'<div class=annotate><div class=ar lang=ar>'+w+'</div>'+categories.map((c,k)=>btn(c,'select('+i+','+k+')')).join('')+'</div>').join('')
}else if(kind==='type'){
html='<input dir=rtl lang=ar id=entry aria-label="Arabic answer" placeholder="…" autocomplete=off><div class=tray dir=rtl>'+[...extra].map((a,i)=>btn(a,'type('+i+')','opt ar')).join('')+btn('⌫','type(-1)','opt')+'</div>'
}else{
html+='<div class="'+(kind==='choice'?'col':'tray')+'" '+(kind==='choice'?'':'dir=rtl')+'>'+items.map((w,i)=>btn(w,'select('+i+')','opt '+(/\p{Script=Arabic}/u.test(w)&&!/[a-z]/i.test(w)?'ar':''))).join('')+'</div>'
}
const labels={match:'Choose an item on the left, then its match on the right.',build:'Choose tiles in Arabic reading order. Tap again to undo.',pick:'Select one word',choice:'Choose one answer',tag:'Choose one class per row',type:'Type or tap the letters below. Vowel marks are optional and checked if included.'}
shell('<div class=row><small>'+(attempts>=6?'Review':num(attempts)+' / 06')+'</small><div class=meter>'+course[lesson][6].map((_,i)=>'<i class="'+(i<6-queue.length?'fill':'')+'"></i>').join('')+'</div></div><h1>'+title+'</h1><div class="question '+kind+'">'+desc+'</div><div class=instruction>'+labels[kind]+'</div><div style="margin-top:16px" id=task>'+html+'</div>'+H.journalAction(lesson,'q'+queue[0],'Save exercise')+'<div role=status id=response></div><footer>'+(past.length?btn('← Back','browse(-1)'):'')+'<span id=statusText></span><button class=go id=submitAnswer disabled>Check answer</button></footer><details><summary>Review the rule</summary>'+notes()+usage()+'</details>',true)
el('submitAnswer').onclick=check
if(kind==='type'){el('entry').oninput=draw;el('entry').onkeydown=e=>{if(e.key==='Enter'&&!checked)el('submitAnswer').click()}}
draw()
}
function draw(){
let kind=q[0],ready=picks.length>0
if(kind==='type')ready=el('entry').value.trim().length>0
else if(kind==='match'){
 ready=!picks.includes(-1)
 el('task').querySelectorAll('button').forEach((b,j)=>{
 const pos=j%2?picks.indexOf(q[4].indexOf(b.textContent)):Math.floor(j/2)
 b.dataset.pair=pos<0||picks[pos]<0?'':String(pos+1)
 mark(b,!(j%2)&&picks.active===pos)
 })
}else if(kind==='tag'){
ready=!picks.includes(-1)
el('task').querySelectorAll('button').forEach((b,i)=>mark(b,picks[Math.floor(i/3)]===i%3))
}else{
el('task').querySelectorAll('.opt').forEach((b,i)=>{mark(b,picks.includes(i));b.hidden=kind==='build'&&picks.includes(i)})
if(kind==='build')ready=picks.length===q[3].split(' ').length; if(kind==='build')el('placed').innerHTML=picks.map(i=>btn(items[i],'select('+i+')','ar chosen')).join('')
}
el('submitAnswer').disabled=!ready
}
function mark(b,on){b.classList.toggle('chosen',on);b.setAttribute('aria-pressed',on)}
function select(i,k){
if(checked)return
const origin=q[0]==='build'&&typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches?el('task').querySelector('button[onclick="grammar.select('+i+')"]:not([hidden])')?.getBoundingClientRect():null
if(q[0]==='match'){
 if(!k){
 const path=typeof sentenceFiles==='undefined'?null:sentenceFiles[items[i].normalize()]||pronunciations.get(items[i].normalize())
 if(!muted&&path)pronounce(el('task'),path)
 picks.active=i;picks[i]=-1}
 else if(picks.active!=null){const old=picks.indexOf(i);if(old>=0)picks[old]=-1;picks[picks.active]=i;delete picks.active}
}else if(q[0]==='tag')picks[i]=k
else if(q[0]==='choice'||q[0]==='pick')picks=[i]
else if(picks.includes(i))picks=picks.filter(j=>j!==i)
else if(q[0]!=='build'||picks.length<q[3].split(' ').length)picks.push(i)
draw()
if(origin){
const tile=el('task').querySelector('button[onclick="grammar.select('+i+')"]:not([hidden])')
const r=tile.getBoundingClientRect()
tile.animate([{transform:'translate('+(origin.x-r.x)+'px,'+(origin.y-r.y)+'px)'},{transform:'none'}],{duration:190,easing:'ease-out'})
}
}
function type(i){
if(checked)return
let e=el('entry');e.value=i<0?e.value.slice(0,-1):e.value+q[6][i];draw()
}
function check(){
if(checked){remember();cursor=past.length;let j=queue.shift();if(!correct)queue.push(j);attempts++;show();return}
let [kind,,,text,a,why]=q,solution
if(kind==='match'){correct=picks.every((v,i)=>v===i);solution=items.map((w,i)=>'<bdi>'+w+'</bdi> — '+a[i]).join(' · ')}
if(kind==='choice'){correct=picks[0]===a;solution=items[a]}
if(kind==='tag'){correct=picks.join()===a.join();solution=items.map((w,i)=>'<bdi>'+w+'</bdi> — '+categories[a[i]]).join(' · ')}
if(kind==='build'){const given=picks.map(i=>items[i]).join(' ');correct=given===text||!!q[8]?.includes(given);solution=correct?given:text}
if(kind==='pick'){correct=picks.slice().sort().join()===a.join();solution=a.map(i=>items[i]).join(' · ')}
if(kind==='type'){solution=q[7]||text;correct=arabicAnswer(el('entry').value,solution)}
checked=true
if(kind==='choice'||kind==='pick'||kind==='tag'){
 const answers=kind==='choice'?[a]:a
 el('task').querySelectorAll(kind==='tag'?'.annotate button':'.opt').forEach((b,i)=>{
  const row=Math.floor(i/3)
  const right=kind==='tag'?answers[row]===i%3:answers.includes(i)
  const selected=kind==='tag'?picks[row]===i%3:picks.includes(i)
  if(right||selected)b.dataset.verdict=right?'right':'wrong'
 })
}
if(kind==='match')el('task').querySelectorAll('.afpairs button').forEach((b,i)=>{
 const row=Number(b.dataset.pair)-1
 b.dataset.verdict=picks[row]===row?'right':'wrong'
})
if(kind==='build')el('placed').querySelectorAll('button').forEach((b,i)=>{
 b.dataset.verdict=correct||items[picks[i]]===text.split(' ')[i]?'right':'wrong'
})
cue(correct?'correct':'wrong')
H.log(lesson,queue[0],correct,attempts>=6);if(correct&&attempts<6)score++;if(queue.length>1||!correct)acct.remember(lesson,[...queue.slice(1),...(correct?[]:[queue[0]])],score,attempts+1)
el('task').querySelectorAll('button,input').forEach(b=>b.disabled=true)
el('response').className=correct?'':'miss'
el('response').innerHTML='<b>'+(correct?'Correct':'Review this answer')+'</b><br>'+(correct?'':'<bdi>'+solution+'</bdi><br>'+notebookFeedback(kind,solution)+' ')+why
if(!correct){
 const link=document.createElement('button')
 link.textContent='Review the rule · Set '+num(lesson)
 link.type='button';link.className='ruleJump'
 link.onclick=()=>{const rule=el('desk').querySelector('section>details');rule.open=true;rule.querySelector('summary').focus();rule.scrollIntoView({block:'nearest'})}
 el('response').append(link)
}
el('statusText').textContent=correct?'':'You’ll try this again.'
el('submitAnswer').textContent=correct&&queue.length===1?'See results →':'Continue →'
const nextButton=el('submitAnswer'),desk=el('desk')
nextButton.focus({preventScroll:true})
const viewport=window.visualViewport
const bottom=Math.min(desk.getBoundingClientRect().bottom,viewport?viewport.offsetTop+viewport.height:innerHeight)
const overflow=nextButton.getBoundingClientRect().bottom-bottom
if(overflow>0)revealNext(desk,overflow+20)
}
