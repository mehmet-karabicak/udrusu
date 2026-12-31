function placement(savedAnswers){
 const parts=['Finding a complete thought','Places and connections','Following an action','Reading across sentences']
 const topics=['Build sentences and match descriptions to nouns.','Connect people, places and possessions.','Follow past actions and identify who did what.','Read about habits, questions and requests.']
 const numerals=['I','II','III','IV']
 const answers=[],missed=new Set()

 modal.innerHTML='<div class="placementTest"><header><small>Placement test</small><button type="button">Start from Lesson 1</button></header><section></section><div role="alert"></div></div>'
 const d=modal.firstElementChild,area=d.querySelector('section'),exit=d.querySelector('button')
 function render(html){
  area.innerHTML=html
  const heading=area.querySelector('h2')
  heading.id='placementTitle'
  heading.tabIndex=-1
  heading.focus({preventScroll:true})
  window.scrollTo(0,0)
 }
 exit.onclick=()=>{
  if(!answers.length)return setupStep()
  if(confirm('End the test and begin Lesson 1? You won’t be able to retake the test.'))finishSetup(true)
 }
 for(const answer of savedAnswers)advance(answer)
 const completed=placementResult(answers)
 if(completed)results(completed)
 else question()
 function advance(answer){
  const [stage,index]=placementStep(answers)
  if(answer!==0)missed.add(placementBank[stage][index][0])
  answers.push(answer)
 }
 function question(){
  exit.textContent=answers.length?'Start from Lesson 1':'← Back'
  const [stage,index]=placementStep(answers)
  const number=answers.length+1
  const [,prompt,arabic,options]=placementBank[stage][index]
  const order=[0,1,2]
  for(let i=2;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[order[i],order[j]]=[order[j],order[i]]
  }
  const choices=[...order,3].map(id=>{
   const label=options[id]||'I don’t know'
   return '<button type="button" aria-pressed="false" data-id="'+id+'">'+(/[ء-ي]/.test(label)?'<bdi lang="ar" dir="rtl">'+label+'</bdi>':label)+'</button>'
  }).join('')
  render('<div class="ptTrack"><small>Question '+number+' of 10</small><span>'+parts[stage]+'</span></div><progress aria-label="Questions answered" max="10" value="'+answers.length+'"></progress><h2>'+prompt+'</h2>'+(arabic?'<div class="ptArabic" lang="ar" dir="rtl">'+arabic+'</div>':'')+'<div class="ptChoices">'+choices+'</div><footer><button class="ptGo" disabled>'+(number===10?'See results':'Continue')+' →</button></footer>')
  const next=area.querySelector('.ptGo'),buttons=area.querySelectorAll('[data-id]')
  let selected
  for(const button of buttons)button.onclick=()=>{
   selected=Number(button.dataset.id)
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
   next.disabled=false
  }
  next.onclick=async()=>{
   if(selected===undefined||next.disabled)return
   next.disabled=exit.disabled=true
   buttons.forEach(b=>b.disabled=true)
   const error=d.querySelector('[role=alert]')
   error.textContent=''
   try{
    await call('placementAnswer',{index:answers.length,answer:selected})
    advance(selected)
    const result=placementResult(answers)
    if(result)results(result)
    else question()
   }catch(e){
    error.textContent=e.message
    buttons.forEach(b=>b.disabled=false)
    next.disabled=false
   }finally{exit.disabled=false}
  }
 }
 function results({stages,placed}){
  exit.hidden=true
  const level=placed/16,full=level===4,lesson=level*4+1
  const rows=parts.map((name,i)=>{
   const s=stages[i]
   return '<li><span>'+numerals[i]+' · '+name+'</span><strong>'+s.score+' / '+s.total+'</strong></li>'
  }).join('')
  const existing=user.placed||0
  const revision=[...missed].slice(0,4)
  render('<div class="placementResult"><small>Your recommended starting point</small><h2>'+(full?'Ready for the checkpoints':'Lesson '+lesson)+'</h2><p>'+(full?'You passed all four parts. Try the checkpoints to confirm your knowledge.':topics[level])+'</p><ol>'+rows+'</ol><p class="ptNote">The last two questions double-check your starting point. We recommend the first part that needs more practice.</p>'+(revision.length?'<h3>Worth revisiting</h3><p>'+revision.join(' · ')+'</p>':'')+'<p class="ptNote">'+(placed>existing?'Earlier sets will be marked “Placed out”. They remain open for review. ':existing>placed?'You’ll keep your earlier placement. ':'')+'The certificate requires completing all sets and passing all four checkpoints.</p><footer><button class="ptGo">'+(full?'View checkpoints':'Begin Lesson '+lesson)+' →</button>'+(level?'<button>Start from Lesson 1</button>':'')+'</footer></div>')
  const buttons=area.querySelectorAll('footer button')
  buttons[0].onclick=()=>finishSetup(false)
  if(buttons[1])buttons[1].onclick=()=>finishSetup(true)
 }
}
