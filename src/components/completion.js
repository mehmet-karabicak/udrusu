function celebrateSet(){
 cue('complete')
 const section=el('desk').querySelector('section')
 const badge=document.createElement('div')
 badge.className='setAward'
 badge.setAttribute('aria-hidden','true')
 badge.innerHTML='<div class="awardLine"></div><div class="awardSeal"></div><div class="awardLine"></div>'
 section.prepend(badge)
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const seal=badge.querySelector('.awardSeal')
 const perfect=score===6
 const count=perfect?24:16
 const width=Math.min(300,badge.clientWidth*.45)
 for(let i=0;i<count;i++){
  const angle=2*Math.PI*i/count
  const star=document.createElement('i')
  const distance=.65+.35*((i*7)%11)/10
  const x=width*Math.cos(angle)*distance,y=90*Math.sin(angle)*distance
  const size=i%3===0?20:11
  star.style.cssText='width:'+size+'px;height:'+size+'px'
  badge.append(star)
  const burst=star.animate([
   {opacity:0,transform:'scale(.15)'},
   {opacity:1,offset:.18},
   {opacity:.95,transform:'translate('+x*.8+'px,'+y*.8+'px) rotate(90deg)',offset:.55},
   {opacity:0,transform:'translate('+x+'px,'+(y+18)+'px) rotate(160deg) scale(.2)'}
  ],{delay:210+(i%5)*32,duration:850+(i%4)*85,easing:'ease-out',fill:'both'})
  burst.onfinish=()=>star.remove()
 }
}

function finish(){
if(previewing){
 shell('<small>Preview complete</small><h1>'+course[lesson][0]+'</h1><footer>'+btn('Back to dashboard','home()')+(course[lesson+1]?btn('Preview next set →','begin('+(lesson+1)+',true)','go'):'')+'</footer>')
 return celebrateSet()
}
acct.remember(-1,[],0,0)
H.logCompletion(lesson)
const firstClear=!saved[lesson]
saved[lesson]={best:Math.max(score,saved[lesson]?.best||0)}
let message=''
try{acct.store.setItem(key,JSON.stringify(saved))}catch{message='Progress is available in this tab only.'}
if(!acct.active){shell('<small>Free lesson complete</small><h1>Your first Arabic sentence</h1><p>You solved all six exercises. '+score+' were correct on the first try.</p><p>Create an account to keep this progress, start your vocabulary bank and unlock the next set.</p><button class=go onclick="acct.auth()">Create free account →</button>');celebrateSet();return}
let next=H.path()
shell('<small>'+ (next===-7?'All available sets complete':'Set complete')+'</small><h1>'+course[lesson][0]+'</h1><div class=studytext>You solved all six exercises. '+score+' of 6 were correct on the first try.</div><p>'+message+'</p>'+'<button onclick="H.note('+lesson+')">Grammar note</button>'+btn('View vocabulary bank','bank('+lesson+')')+'<button onclick="H.journal()">My notebook</button><details><summary>Review the rule</summary>'+notes()+'</details><footer>'+btn('Repeat set','begin('+lesson+')')+(next===-7?btn('Back to course →','home()','go'):next<0?'<button class=go onclick="H.resume()">Checkpoint '+(-next)+' →</button>':btn('Set '+num(next)+' →','begin('+next+')','go'))+'</footer>')
if(firstClear){
 const completedLesson=Math.floor(lesson/4)
 if([0,1,2,3].every(i=>saved[completedLesson*4+i]))pendingDashboardStamps.set(completedLesson,null)
 const stamp=el('syllabus').querySelector('.lessonStamp[data-lesson="'+Math.floor(lesson/4)+'"]')
 if(stamp?.style.getPropertyValue('--filled')==='100%')stamp.classList.add('justEarned')
}
celebrateSet()
}
window.grammar={get previewing(){return previewing},bank,fold:(j,node)=>expanded[j]=!node.parentNode.open,browse,home,begin:beginLesson,show,select,type}
