let draft=null
function onboard(step=0){
if(!draft){
draft={...pref}
const goal=sessionStorage.getItem('introGoal')
if(!user.settings.goal&&goals.includes(goal))draft.motivation=goal
sessionStorage.removeItem('introGoal')
}
const choice=(name,value,title,description='')=>'<label class=option><input type=radio name="'+name+'" value="'+value+'" '+(String(draft[name])===String(value)?'checked':'')+'><span>'+title+(description?'<em>'+description+'</em>':'')+'</span></label>'
const titles=['What brings you to Arabic?','What fits into your day?','How do you like to read?']
const back=step?btn('← Back','previous('+(step-1)+')','prevStep'):''
let copy='<div class=setup><div class=row><small>Step '+(step+1)+' of 3</small>'+back+'</div><div class=stepMeter>'+[0,1,2].map(i=>'<i class="'+(i<=step?'lit':'')+'"></i>').join('')+'</div>'
if(!step)copy+='<p>Welcome, '+esc(user.name)+'. Choose your main goal. We’ll keep it on your dashboard as a reminder.</p>'+goals.map(v=>choice('motivation',v,v)).join('')+'<label>Native language <span>· Optional</span><input name=language maxlength=50 value="'+esc(draft.language)+'" placeholder="For example, Turkish or Urdu"></label><p>Lessons are currently taught in English.</p>'
if(step===1)copy+='<p>Your goal measures active study time. You can change it at any point, and there’s no penalty for missing a day.</p>'+[[5,'A short review'],[10,'A little practice each day'],[15,'A lesson and time to review'],[30,'A longer study session'],...([5,10,15,30].includes(+draft.goal)?[]:[[draft.goal,'Your current daily goal']])].map(([n,d])=>choice('goal',n,n+' minutes',d)).join('')
if(step===2)copy+='<p>Adjust the example until it’s comfortable. You can also change question and answer sizes later in My account.</p><div class=prev><div class=previewAr dir=rtl lang=ar id=onArabic></div><div class=previewEn>My Lord, increase me in knowledge.</div></div><label>Harakat · vowel marks<select name=vowels><option value=full>Show all marks</option>'+(limits().adaptive?'<option value=adaptive>Adaptive · based on practice</option>':'')+'<option value=guided>Shaddah only</option><option value=hidden>Hide vowel marks</option></select></label>'+ranges.slice(0,2).map(([k,title,min,max])=>'<label>'+title+'<output id="'+k+'Out"></output><input type=range name='+k+' min='+min+' max='+max+' value='+draft[k]+'></label>').join('')+'<p>Exercises keep the marks you need to answer.</p>'
box(titles[step],copy+'</div>',step===2?'Save my study plan →':'Continue →',async fields=>{
Object.assign(draft,fields)
if(step<2)return onboard(step+1)
for(const k of ['goal','english','arabic'])draft[k]=Number(draft[k])
await call('profile',{name:user.name,settings:draft})
user.settings=pref={...draft};draft=null;apply(document.documentElement,pref);if(user.setup)return setupStep();H.dashboard();refresh();decorate()
const done=Object.keys(JSON.parse(data.halaMadinaB1L1||'{}')).length||!!resume().queue?.length
box('Your study plan is ready','<div class="plan"><small>'+pref.goal+' minutes a day</small><h3>'+esc(pref.motivation)+'</h3><p>'+(done?'Your saved progress is ready. You can pick up where you left off.':'Your first set explores how two words can make a full Arabic sentence.')+'</p></div><div class=row>'+btn('View dashboard','dismiss()')+btn('Import previous progress','transfer()','switch')+'</div>',done?'Continue learning →':'Begin my first lesson →',()=>{dismiss();H.resume()})

})
const form=$('accountForm')
if(user.setup){
 const skip=document.createElement('button')
 skip.type='button';skip.className='skipPlan';skip.textContent='Skip preferences'
 skip.onclick=async()=>{
  skip.disabled=true
  try{
   await call('profile',{name:user.name,settings:pref})
   user.settings=pref;draft=null;setupStep()
  }catch(e){$('accError').textContent=e.message;skip.disabled=false}
 }
 form.append(skip)
}
if(step===2){
form.elements.vowels.value=draft.vowels
form.oninput=()=>{Object.assign(draft,Object.fromEntries(new FormData(form)));apply(modal,draft);$('onArabic').textContent=strip('رَبِّ زِدْنِي عِلْمًا',draft.vowels);for(const k of ['english','arabic'])$(k+'Out').textContent=draft[k]+' px'}
form.oninput()
}
modal.querySelector('h2').tabIndex=-1;modal.querySelector('h2').focus({preventScroll:true})
}
function previous(step){Object.assign(draft,Object.fromEntries(new FormData($('accountForm'))));onboard(step)}

function trial(){grammar.begin(0)}
function setupPage(){
 document.documentElement.classList.add('settingUp')
 const page=document.createElement('div')
 page.id='firstRun'
 page.innerHTML='<header><a class=brandHome href="/foundations" aria-label="Udrusu home">{{udrusuWordmark}}</a><button type="button">Sign out</button></header><main></main>'
 page.querySelector('button').onclick=logout
 modal.remove()
 modal=page.querySelector('main')
 modal.id='account'
 document.body.append(page)
 const code=sessionStorage.getItem('recovery:'+user.id)
 if(code)codeView(code)
 else setupStep()
}
function setupStep(){
 if(!user.settings.goal)return onboard()
 const answers=placementDraft(user.setup.answers)
 if(answers.length)return placement(answers)
 modal.innerHTML='<small>Udrusu Foundations</small><h2>Where would you like to begin?</h2><p>Choose your starting point. The placement test is only available during setup.</p><button id="firstLesson" class="startChoice"><strong>Start from Lesson 1 →</strong><span>Learn from the beginning, one set at a time.</span></button><button id="findLevel" class="startChoice"><strong>Take the placement test →</strong><span>Answer 10 questions to find your starting lesson.</span></button><div id="accError" role="alert"></div>'
 $('firstLesson').onclick=()=>finishSetup(true)
 $('findLevel').onclick=()=>placement([])
 window.scrollTo(0,0)
}
async function finishSetup(beginner){
 const controls=modal.querySelectorAll('button:not(:disabled)')
 controls.forEach(b=>b.disabled=true)
 try{
  await call('placement',{beginner})
  sessionStorage.setItem('begin:'+user.id,'1')
  history.replaceState(null,'',location.pathname)
  reload()
 }catch(e){
  modal.querySelector('[role=alert]').textContent=e.message
  controls.forEach(b=>b.disabled=false)
 }
}
