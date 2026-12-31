function decorate(){
if(!$('front'))return
if(!user){
$('front').querySelector('nav>div').innerHTML='<a href="#course">Curriculum</a>'+btn('Sign in',"auth('login')")+btn('Get started','auth()','go')
$('startBtn').textContent='Try a free lesson →';$('startBtn').onclick=trial
$('hub').hidden=true;$('welcome').hidden=false;guest();return
}
let b=$('member');if(!b){b=document.createElement('button');b.id='member';b.onclick=()=>profile();$('front').querySelector('nav>div').append(b)}b.textContent=user.name;b.setAttribute('aria-label','My profile · '+user.name)
let h=$('hub').querySelector('h1');if(h){const owner=$('studyOwner');if(owner)owner.textContent=user.name
if(!$('goalView'))h.insertAdjacentHTML('afterend','<div id=goalView></div>');goal()}
}
const day=()=>new Date().toDateString()
function goal(){
if(!$('goalView'))return
const seconds=JSON.parse(data.halaTime||'{}')[day()]||0
$('goalView').textContent=Math.floor(seconds/60)+' / '+pref.goal+' min'
$('dayRing').style.setProperty('--arc',Math.min(360,6*seconds/pref.goal)+'deg')
$('dayLabel').textContent=seconds>=60*pref.goal?'Daily goal reached':'Today’s goal'
}
let last=Date.now()
for(let event of ['pointerdown','keydown','scroll'])document.addEventListener(event,()=>last=Date.now(),true)
setInterval(()=>{if(user&&!$('memberPage')&&!window.grammar?.previewing&&!document.hidden&&Date.now()-last<60000&&(document.body.classList.contains('studying')||$('studio')?.open)){
let t=JSON.parse(data.halaTime||'{}');t[day()]=(t[day()]||0)+15;store.setItem('halaTime',JSON.stringify(t));goal()}},15000)
function remember(i,queue,score,attempts){if(user&&!window.grammar?.previewing)store.setItem('halaResume',JSON.stringify({i,queue,score,attempts}))}
function resume(){return JSON.parse(data.halaResume||'{}')}
async function boot(){
try{
const account=await call('load');mail=account.mail;user=account.user
data=user?user.progress:JSON.parse(sessionStorage.getItem('guestStudy')||'{}')
pref={...defaults,...user?.settings};apply(document.documentElement,pref)
if(user?.setup){
 setupPage()
 document.documentElement.style.visibility='visible'
 return
}
for(let script of document.querySelectorAll('script[type="text/hala"]')){const node=document.createElement('script');node.textContent=script.textContent;document.body.append(node)}
new ResizeObserver(()=>{
 const root=document.documentElement
 root.style.setProperty('--page-half',root.clientWidth/2+'px')
}).observe(document.documentElement)
ready=true;decorate();refresh();accountRoute()
new MutationObserver(refresh).observe(document.body,{childList:true,subtree:true})
document.documentElement.style.visibility='visible'
if(user){let k='recovery:'+user.id,code=sessionStorage.getItem(k);if(code){codeView(code)}else if(sessionStorage.getItem('begin:'+user.id)){
 sessionStorage.removeItem('begin:'+user.id)
 if(user.placed===64)$('course').scrollIntoView()
 else grammar.begin(user.placed||0)
}}
}catch(e){document.documentElement.style.visibility='visible';$('syncNote').textContent='Could not load udrusu. Check that the local server is running, then refresh.'}
}
window.addEventListener('DOMContentLoaded',boot)
