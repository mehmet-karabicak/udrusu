import course from './course.mjs'
import {curriculum,shuffle,correct,finish} from './engine.mjs'
const key='preview:'+course.id
const state=JSON.parse(localStorage.getItem(key)||'null')||{results:{},sessions:{},dark:matchMedia('(prefers-color-scheme: dark)').matches}
const save=()=>localStorage.setItem(key,JSON.stringify(state))
const {steps,sets,lessons,next,allowed,label,done}=curriculum(course,state)
const main=document.querySelector('main')
const theme=()=>document.documentElement.classList.toggle('night',state.dark)
theme()
document.querySelector('#theme').onclick=()=>{state.dark=!state.dark;theme();save()}
const ar=t=>'<bdi dir="rtl" lang="ar">'+t+'</bdi>'
const mix=t=>t.replace(/[\u0621-\u065f\u0670]+(?:\.? +[\u0621-\u065f\u0670]+)*/gu,ar)
const go=(url,title,c='')=>'<a class="'+c+'" href="#'+url+'">'+title+'</a>'
const tool=(action,text,c='')=>'<button data-do="'+action+'" class="'+c+'">'+text+'</button>'
const pct=(n,total)=>'<progress value="'+n+'" max="'+total+'"></progress>'
const audio={'بَابٌ':'01/word-06','مَفْتُوحٌ':'03/word-27','مُغْلَقٌ':'03/word-28','كِتَابٌ':'01/word-02','الْكِتَابُ':'03/word-25','نَجْمٌ':'03/word-34','وَالشَّمْسُ':'03/word-36'}
const words=s=>s.words.map(([a,b])=>'<div class="row entry">'+ar(a)+'<span>'+b+'</span>'+(audio[a]?tool('play:'+audio[a],'▷ Listen')+tool('slow:'+audio[a],'0.75×'):'')+'</div>').join('')
const glossary=s=>'<details><summary>'+(s.checkpoint?'Word lookup':'Words in this set')+'</summary>'+words(s)+'</details>'
const notes=s=>'<p>'+mix(s.intro)+'</p><figure>'+ar(s.example)+'<figcaption>'+s.translation+'</figcaption></figure><p>'+mix(s.rule)+'</p>'
function source(s){
 if(!s.source)return ''
 const [name,url,line,gloss,translation,note]=s.source
 return '<section class="source '+(name.startsWith('Qur')?'verse':'hadith')+'"><a target="_blank" rel="noopener" href="'+url+'">'+name+' ↗</a> · excerpt<div dir="rtl">'+line.split(' ').map((w,i)=>'<button data-gloss="'+gloss.split('|')[i]+'">'+ar(w)+'</button>').join(' ')+'</div><output>Choose a word for its meaning</output><h3>'+translation+'</h3><details><summary>Explore the grammar</summary><p>'+mix(note)+'</p></details></section>'
}
let step,attempt,preview,player,slot
function home(){
 const n=next(),count=sets.filter(done).length
 const entry=s=>'<div class="row item">'+(allowed(s)?go(s.id,'<small>'+label(s)+'</small> '+s.title+(done(s)?' ✓':' →')):'<span><small>'+label(s)+'</small> '+s.title+'</span>'+go(s.id+'/preview','Preview'))+'</div>'
 return '<small>Local preview · '+count+' of '+sets.length+' sets complete</small><h1>'+course.title+'</h1>'+pct(count,sets.length)+
 '<section class="focus"><small>'+(n?'Up next · '+label(n):'Part complete')+'</small><h2>'+(n?n.title:'Your reading journey')+'</h2>'+
 (n?go(n.id+(state.sessions[n.id]?'/practice':''),state.sessions[n.id]?'Continue →':'Begin →','primary'):go('rules','Review grammar →','primary'))+'</section>'+
 course.parts.map((part,i)=>'<h2>'+part.title+'</h2>'+lessons.filter(l=>part.lessons.some(x=>x.sets[0].id===l.sets[0].id)).map(l=>{
 const completed=l.sets.filter(done).length
 return '<details '+(l.number===n?.lesson?'open':'')+'><summary><small>Lesson '+l.number+' · '+completed+'/'+l.sets.length+'</small>'+l.title+'</summary>'+l.sets.map(entry).join('')+'</details>'
 }).join('')+(part.assessment?entry(steps.find(x=>x.id===part.assessment.id)):'')).join('')+
 '<p class="muted">Progress stays in this browser. Preview lets you explore locked sets without changing your results.</p>'
}
function library(vocab,target){
 const learnt=sets.filter(done)
 return '<small>'+course.title+'</small><h1>'+(vocab?'Vocabulary bank':'Grammar reference')+'</h1>'+
 (learnt.length?learnt.map(s=>'<details id="ref-'+s.id+'" '+(target===s.id?'open':'')+'><summary><small>Lesson '+s.lesson+' · '+label(s)+'</small>'+s.title+'</summary>'+(vocab?words(s):notes(s)+source(s))+go(s.id,'Revisit set →','link')+'</details>').join(''):'<p>Your first completed set will appear here.</p>'+go(sets[0].id,'Start the first set →','primary'))
}
const path=()=>step.id+(preview?'/preview':'')
function intro(){
 const s=step
 return '<div class="row">'+go('home','← Course')+'<small>'+(preview?'Preview · ':'')+(s.lesson?'Lesson '+s.lesson+' · ':'')+label(s)+'</small></div><h1>'+s.title+'</h1>'+
 (s.checkpoint?'<p>Read this new scene at your own pace. You can look up words throughout. You need '+s.pass+' of '+s.questions.length+' correct on your first try to pass.</p>'+figure(s)+glossary(s):notes(s)+glossary(s)+source(s))+
 '<footer>'+go(path()+'/practice',attempt?'Continue →':s.checkpoint?'Begin checkpoint →':'Practise →','primary')+
 (state.results[slot]?go(path()+'/result','Last result'):'')+'</footer>'
}
const figure=s=>'<figure>'+ar(s.example)+'</figure>'
function result(){
 const s=step,r=state.results[slot]
 if(!r)return intro()
 const after=steps[steps.indexOf(s)+1]
 return '<article class="result"><img src="/favicon.svg" width="72" alt=""><small>'+label(s)+(preview?' · Preview':'')+'</small><h1>'+(r.passed?(s.checkpoint?'Checkpoint passed':'Set complete'):'Another try')+'</h1><h2>'+s.title+'</h2><p>'+r.score+' of '+s.questions.length+' correct on the first try.</p>'+
 (r.misses||[]).map(i=>'<details><summary>'+mix(s.questions[i].prompt)+'</summary>'+mix(s.questions[i].why)+'</details>').join('')+
 '<footer>'+(r.passed&&after&&!preview?go(after.id,label(after)+' →','primary'):go('home','Course outline','primary'))+go(path()+'/practice','Try again')+'</footer>'+
 (!s.checkpoint?'<details><summary>Review the rule</summary>'+notes(s)+'</details>'+(done(s)?go('words/'+s.id,'Words in this set','link'):''):'')+'</article>'
}
function fresh(){
 return {index:0,answers:step.questions.map(q=>({value:q.kind==='tiles'?[]:q.kind==='match'?{}:'',options:q.pairs?shuffle(q.pairs.map(p=>p[1])):q.kind==='word'?q.options:shuffle(q.options)}))}
}
const current=()=>attempt.answers[attempt.index]
const question=()=>step.questions[attempt.index]
function practice(){
 const q=question(),a=current(),v=a.value
 const btn=(i,t,selected,disabled=false)=>'<button data-do="pick:'+i+'" aria-pressed="'+selected+'" '+(disabled||a.ok?'disabled':'')+'>'+mix(t)+'</button>'
 const choices=a.options.map((o,i)=>btn(i,o,v===o,q.kind==='tiles'&&v.includes(o))).join('')
 let body='<div class="choices">'+choices+'</div>'
 if(q.kind==='word')body='<div class="tiles" dir="rtl">'+choices+'</div>'
 if(q.kind==='tiles')body='<div class="tiles answer" dir="rtl">'+v.map(o=>btn(a.options.indexOf(o),o,true)).join('')+'</div><div class="tiles bank" dir="rtl">'+choices+'</div>'
 if(q.pairs)body='<div class="pairs">'+q.pairs.map(([w],i)=>'<label>'+ar(w)+'<select data-pair="'+i+'" '+(a.ok?'disabled':'')+'><option value="">Choose a match…</option>'+a.options.map(o=>'<option '+(v[w]===o?'selected':'')+'>'+o+'</option>').join('')+'</select></label>').join('')+'</div>'
 const ready=q.pairs?q.pairs.every(([w])=>v[w]):v.length
 return '<div class="row">'+go(path(),'← '+label(step))+'<small>'+(preview?'Preview · ':'')+(attempt.index+1)+' / '+step.questions.length+'</small>'+tool('reset','↻ Restart')+'</div>'+pct(attempt.index+Number(!!a.ok),step.questions.length)+
 (step.checkpoint?figure(step)+glossary(step):'')+'<h2>'+mix(q.prompt)+'</h2>'+body+
 '<div role="status">'+(a.ok||a.error?'<section class="'+(a.ok?'yes':'no')+'"><strong>'+(a.ok?'Correct':'Try again')+'</strong><br>'+mix(q.why)+'</section>':'')+'</div>'+
 '<footer>'+(attempt.index?tool('back','← Back'):'')+(a.ok?tool('next',attempt.index+1===step.questions.length?'See results →':'Continue →','primary'):'<button class="primary" data-do="check" '+(ready?'':'disabled')+'>Check answer</button>')+'</footer>'+
 (step.checkpoint?'':'<details><summary>Review the rule</summary>'+notes(step)+'</details>')
}
function render(){
 player?.pause()
 const [id,mode,view]=location.hash.slice(1).split('/')
 step=steps.find(s=>s.id===id)
 preview=mode==='preview'||(step&&!allowed(step))
 slot=step?.id+(preview?'-preview':'')
 attempt=state.sessions[slot]
 const action=view||mode
 if(step&&action==='practice'&&!attempt){attempt=state.sessions[slot]=fresh();save()}
 main.innerHTML=['words','rules'].includes(id)?library(id==='words',mode):!step?home():action==='practice'?practice():action==='result'?result():intro()
 scrollTo(0,0)
 if(mode)document.getElementById('ref-'+mode)?.scrollIntoView()
}
function refresh(scroll=false){
 save()
 const expanded=Array.from(main.querySelectorAll('details'),d=>d.open)
 main.innerHTML=practice()
 if(!scroll)main.querySelectorAll('details').forEach((d,i)=>d.open=expanded[i])
 else scrollTo(0,0)
}
main.onchange=e=>{
 if(!e.target.matches('select'))return
 const a=current()
 a.value[question().pairs[e.target.dataset.pair][0]]=e.target.value
 a.error=false
 refresh()
 main.querySelector('[data-pair="'+e.target.dataset.pair+'"]').focus({preventScroll:true})
}
function explain(e){
 const btn=e.target.closest('[data-gloss]')
 if(btn)btn.closest('section').querySelector('output').textContent=btn.dataset.gloss
}
main.onpointerover=main.onfocusin=explain
main.onclick=e=>{
 explain(e)
 const button=e.target.closest('[data-do]')
 if(!button)return
 const [cmd,arg]=button.dataset.do.split(':')
 if(cmd==='play'||cmd==='slow'){
  player?.pause()
  player=new Audio('/audio/lesson-'+arg+'.mp3')
  player.playbackRate=cmd==='slow'?0.75:1
  player.play().catch(()=>button.textContent='Unavailable')
  return
 }
 const q=question(),a=current()
 if(cmd==='reset'){
  if(!confirm('Restart this '+(step.checkpoint?'checkpoint':'set')+'? Your current answers will be cleared.'))return
  attempt=state.sessions[slot]=fresh()
 }else if(cmd==='pick'){
  const o=a.options[arg]
  if(q.kind==='tiles')a.value=a.value.includes(o)?a.value.filter(t=>t!==o):[...a.value,o]
  else a.value=o
  a.error=false
 }else if(cmd==='check'){
  a.ok=correct(q,a.value)
  if(!a.ok)a.error=a.missed=true
 }else if(cmd==='back')attempt.index--
 else if(cmd==='next'&&a.ok){
  if(attempt.index===step.questions.length-1){
   const r=finish(step,attempt)
   r.misses=attempt.answers.flatMap((v,i)=>v.missed?[i]:[])
   r.passedBefore=done(step)&&!preview
   state.results[slot]=r
   delete state.sessions[slot]
   save()
   location.replace('#'+path()+'/result')
   return
  }
  attempt.index++
 }
 refresh(['next','back','reset'].includes(cmd))
 if(cmd==='check')main.querySelector('footer').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
window.onhashchange=render
render()

