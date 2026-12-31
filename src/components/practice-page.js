let practiceTab=0
function leavePractice(){
 el('practicePage')?.remove()
 if(location.hash==='#practice')history.replaceState(null,'',location.pathname+location.search)
}
function review(tab=practiceTab){
 leaveLibrary();libraryReturn=""
 if(dlg().open)close()
 if(location.hash!=='#practice')history.pushState(null,'','#practice')
 practiceTab=tab
 let page=el('practicePage')
 if(!page){
  page=document.createElement('div')
  page.id='practicePage'
  document.body.append(page)
 }
 const {v,g,m}=count(),dueCount=v.length+g.length+m.length
 const available=sets().length
 const row=(name,desc,fn)=>button('<span><strong>'+name+'</strong><span>'+desc+'</span></span><i aria-hidden=true>→</i>',fn,'practiceRow')
 const drillRow=(name,desc,key)=>row(name,desc,"practice('"+key+"')")
 const cards=[]
 if(tab===0){
  if(v.length)cards.push(drillRow('Vocabulary',v.length+' due','vocab'))
  if(g.length)cards.push(drillRow('Grammar',g.length+' topics due','grammar'))
  if(m.length)cards.push(drillRow('Previous mistakes',m.length+' to revisit','errors'))
  if(ids().length)cards.push(drillRow('Flashcards','Recall up to 12 words','flash'))
  if(reading())cards.push(row('Daily reading',state.readDate===today()?'Read again':'One passage · 1 min','readToday()'))
  if(available)cards.push(row('Grammar progress','Review by topic','strengths()'))
 }else if(tab===1&&available){
  for(const [key,name,desc] of [
   ['match','Match the pairs','Connect related items'],['vowel','Final vowels','Choose the ending'],
   ['fix','Find the error','Correct a sentence'],['change','Rewrite from memory','Practise sentence patterns'],
   ['write','Write in Arabic','Translate from memory']]){
   if(key==='write'||special.some(t=>t.kind===key&&saved[t.set]))cards.push(drillRow(name,desc,key))
  }
  if(recordedIds().length)cards.push(drillRow('Listening','Meaning and dictation','audio'))
  if(transformTasks().length)cards.push(drillRow('Change the sentence','Guided transformations','transform'))
  if(vocalTasks().length)cards.push(drillRow('Restore vowel marks','Add the missing ḥarakāt','vocal'))
 }else if(tab===2)cards.push(...checkpoints.map((_,i)=>checkpoint(i+1)))
 const title=dueCount?'Today’s review':available?'You’re caught up':'Your first review'
 const note=dueCount?'Up to 12 questions from your review queue.':available?'Keep practising with a short drill or revisit a checkpoint.':'Complete your first set to unlock practice.'
 const action=dueCount?button('Start mixed review →',"practice('mixed')",'go'):available?button('Flashcards →',"practice('flash')",'go'):button('Start Set 01 →','lesson(0)','go')
 const restoreFocus=page.contains(document.activeElement)&&document.activeElement.matches('.practiceTabs button:focus-visible')
 const switching=page.dataset.tab!==undefined&&Number(page.dataset.tab)!==tab&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 const oldHeight=switching?page.querySelector('.practiceLead').getBoundingClientRect().height:0
 page.dataset.tab=tab

 page.innerHTML='<div class=practiceWrap><nav><a class=brandHome href="#" aria-label="Udrusu home" onclick="event.preventDefault();H.done()">{{udrusuWordmark}}</a>'+button('Dashboard','done()')+'</nav><div role=main><div class=practiceLead><div><small>Practice · Udrusu Foundations</small><h1>'+title+'</h1><p>'+note+'</p></div>'+action+'</div>'+
 '<div class=practiceTabs role=group aria-label="Practice sections">'+['Review','Skills','Checkpoints'].map((label,i)=>'<button aria-pressed="'+(tab===i)+'" onclick="H.review('+i+')">'+label+'</button>').join('')+'</div>'+
 '<div class=practiceGrid>'+cards.join('')+'</div>'+(!cards.length&&tab===1?'<p>Skill drills unlock as you finish sets.</p>':'')+'</div></div>'
 if(tab!==0)page.querySelector('.practiceLead').innerHTML='<div><small>Practice · Udrusu Foundations</small><h1>'+(tab===1?'Skill drills':'Checkpoints')+'</h1></div>'
 page.scrollTop=0
 if(switching){
  const lead=page.querySelector('.practiceLead')
  const height=lead.getBoundingClientRect().height
  const timing={duration:200,easing:'cubic-bezier(.2,.7,.3,1)'}
  lead.animate([{height:oldHeight+'px',overflow:'hidden'},{height:height+'px',overflow:'hidden'}],timing)
  for(const node of page.querySelectorAll('.practiceGrid,.practiceGrid + p')){
   node.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],timing)
  }
  for(const child of lead.children)child.animate([{opacity:0},{opacity:1}],timing)
 }
 if(restoreFocus)page.querySelector('[aria-pressed=true]').focus({preventScroll:true})
}
function practiceRoute(){
 if(location.hash==='#practice'&&acct.active)review()
 else if(el('practicePage')){leavePractice();if(dlg().open)close()}
}
window.addEventListener('hashchange',practiceRoute)
if(location.hash==='#practice')queueMicrotask(practiceRoute)
function practiceFrame(kind){
 const d=dlg()
 d.classList.add('practiceSession')
 d.dataset.kind=kind
 d.querySelector('.cap button').textContent=kind==='summary'?'Dashboard':'End session'
 if(kind==='flash')d.querySelector('footer').hidden=true
 if(kind!=='summary'){
  d.querySelector('.cap button').onclick=backToLibrary
  d.oncancel=e=>{e.preventDefault();backToLibrary()}
 }
}
