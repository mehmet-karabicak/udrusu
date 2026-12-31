const $=id=>document.getElementById(id),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let modal=$('account'),mail=false,user=null,data={},pending=false,writing=false,failed=false,timer,ready=false
const defaults={theme:'light',english:18,arabic:32,question:23,answer:20,vowels:'full',goal:15,language:'',motivation:'Understand the Qur’an'}
let pref={...defaults}
const store={getItem:k=>data[k]||null,setItem(k,v){data[k]=v;changed()},get halaMeaning(){return data.halaMeaning},set halaMeaning(v){this.setItem('halaMeaning',v)}}
async function call(action,params={}){
const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...params,action,id:user?.id}),keepalive:action==='sync'&&JSON.stringify(params).length<48000})
const j=await r.json()
if(!r.ok)throw Error(j.error||'Please try again.')
return j
}
function changed(){if(!user){sessionStorage.setItem('guestStudy',JSON.stringify(data));return}
pending=true;clearTimeout(timer);timer=setTimeout(flush,120)}
async function flush(){
if(writing)return writing
if(!user||!pending||failed)return
writing=(async()=>{while(pending&&!failed){pending=false
try{user.rev=(await call('sync',{progress:data,rev:user.rev})).rev}
catch(e){failed=true;$('syncNote').textContent='Not saved. '+e.message+' Reload to reconnect.'}
}})()
await writing;writing=false
}
window.addEventListener('pagehide',()=>flush())
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
const channel=typeof BroadcastChannel!=='undefined'?new BroadcastChannel('halaAccounts'):null
if(channel)channel.onmessage=()=>location.reload()
function reload(){channel?.postMessage('session');location.reload()}
function field(id,label,type='text',attrs=''){return '<label>'+label+'<input name="'+id+'" type="'+type+'" required '+attrs+'></label>'}
function btn(t,a,cls=''){return '<button type=button class="'+cls+'" onclick="acct.'+a+'">'+t+'</button>'}
function box(title,html,submit,callback){
modal.setAttribute('aria-labelledby','accountTitle');modal.innerHTML='<div class=top><small><a class=brandHome href="#" aria-label="Udrusu home">{{udrusuWordmark}}</a> · '+(user?esc(user.plan):'Local accounts')+'</small>'+btn('Close ×','dismiss()')+'</div><h2 id=accountTitle>'+title+'</h2><form id=accountForm>'+html+'<div id=accError role=alert></div>'+(submit?'<button class=go>'+submit+'</button>':'')+'</form>'
if(user?.setup){
 modal.querySelector('.top').remove()
 window.scrollTo(0,0)
}else if(!modal.open)modal.showModal()
const brandLink=modal.querySelector('.brandHome')
if(brandLink)brandLink.onclick=e=>{e.preventDefault();if(modal.querySelector(".top button")?.hidden)return;dismiss();if(!modal.open)grammar.home()}
modal.scrollTop=0
$('accountForm').onsubmit=async e=>{e.preventDefault();let b=e.submitter;if(b)b.disabled=true
try{await callback?.(Object.fromEntries(new FormData(e.target)))}catch(err){$('accError').textContent=err.message;$('accError').scrollIntoView({block:'nearest'})}finally{if(b)b.disabled=false}}
}
function dismiss(){if(!user?.setup)modal.close()}
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren()})
const emailField=()=>field('email','Email address','email','autocomplete=username maxlength=254')
const pinField=()=>field('emailCode','8-digit code','text','inputmode=numeric autocomplete=one-time-code pattern="[0-9]{8}" maxlength=8')
function signedIn(a){
 sessionStorage.removeItem('guestStudy')
 if(a.recovery)sessionStorage.setItem('recovery:'+a.user.id,a.recovery)
 reload()
}
function confirmEmail(email,registration){
 box('Check your email','<p>Enter the code sent to <strong>'+esc(email)+'</strong>. It expires in 15 minutes.</p>'+pinField()+'<p>Check your spam folder if it hasn’t arrived.</p>'+btn('Send another code','resendCode()','switch')+btn('Back',registration?'auth()':'profile()'),'Verify email',async f=>{
  if(registration)return signedIn(await call('register',{...registration,...f,progress:data}))
  await call('verifyExisting',{code:f.emailCode});user.verified=true;profile()
 })
 $('accountForm').dataset.recipient=email
}
async function resendCode(){
 const form=$('accountForm')
 try{
  await call('requestVerification',{email:form.dataset.recipient})
  if(form===$('accountForm'))$('accError').textContent='A new code was sent. Use the most recent email.'
 }catch(e){if(form===$('accountForm'))$('accError').textContent=e.message}
}
async function verifyAccount(){
 try{await call('requestVerification');confirmEmail(user.email)}
 catch(e){$('accError').textContent=e.message}
}
function passwordHelp(){
 box('Reset your password','<p>Enter the email address you used to sign up. We’ll send a code if the account exists.</p>'+emailField()+btn('Use a saved recovery code', "auth('legacy')",'switch')+btn('Back to sign in',"auth('login')"),'Send reset code',async ({email})=>{
  await call('requestReset',{email})
  box('Choose a new password','<p>If <strong>'+esc(email)+'</strong> has an account, a code will arrive shortly. It expires in 15 minutes.</p>'+pinField()+field('password','New password · at least 12 characters','password','minlength=12 maxlength=256 autocomplete=new-password')+btn('Request another code',"auth('reset')",'switch'),'Reset password',async f=>signedIn(await call('reset',{email,...f})))
 })
}
function auth(action='register'){
if(action==='reset'&&mail)return passwordHelp()
if(action==='legacy')action='reset'
const join=action==='register',reset=action==='reset'
box(join?'Create your account':reset?'Recover your account':'Welcome back',
'<p>'+(join?'Your progress and study preferences stay on this computer. Choose a unique password for udrusu.'+(mail?' We’ll send you a verification code.':'')+'':reset?'Use the recovery code you saved when you signed up.':'Sign in to continue studying on this computer.')+'</p>'+
(join?field('name','What should we call you?','text','maxlength=48 autocomplete=given-name'):'')+
field('email','Email address','email','autocomplete=username maxlength=254')+
(reset?field('code','Recovery code'):'')+field('password',action==='login'?'Password':'Password · at least 12 characters','password','minlength=12 maxlength=256 autocomplete='+(action==='login'?'current-password':'new-password'))+
'<div class=row>'+btn(join?'Already registered? Sign in':'Create account',join?"auth('login')":"auth()",'switch')+(action==='login'?btn('Forgot password?', "auth('reset')",'switch'):reset?btn('Sign in',"auth('login')"):'')+'</div>',
join?(mail?'Send verification code':'Create free account'):reset?'Reset password':'Sign in',async f=>{
const a=await call(action,{...f,progress:join?data:undefined})
if(a.pending)return confirmEmail(f.email,f)
signedIn(a)})
}
function codeView(code){modal.oncancel=e=>e.preventDefault();
box('Keep this recovery code','<p>Save this private code in a password manager. You’ll need it if you forget your password. It won’t be shown again after you continue.</p><code>'+esc(code)+'</code><p>Local accounts don’t send email. Already used udrusu? After setup, select your name and choose Import progress.</p>', 'I’ve saved it · Continue',()=>{modal.oncancel=null;sessionStorage.removeItem('recovery:'+user.id);if(user.setup)return setupStep();dismiss();profile()});if(!user.setup)modal.querySelector(".top button").hidden=true
}
function profile(){openAccount('profile')}
function settings(){openAccount('settings')}
function openAccount(page){
 if(!user)return auth('login')
 if(modal.open)dismiss()
 if(location.hash==='#'+page)accountRoute()
 else location.hash=page
}
function duration(seconds){
 const minutes=Math.floor(seconds/60)
 return minutes>=60?Math.floor(minutes/60)+'h '+minutes%60+'m':minutes?minutes+' min':seconds?'Under 1 min':'0 min'
}
function recordPage(){
 const r=H.records(),times=JSON.parse(data.halaTime||'{}')
 const week=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i-6);return {label:d.toLocaleDateString('en',{weekday:'short'}),seconds:times[d.toDateString()]||0}})
 const max=Math.max(pref.goal*60,...week.map(d=>d.seconds))
 const row=(a,b)=>'<div><dt>'+a+'</dt><dd>'+esc(String(b))+'</dd></div>'
 const premium=user.plan==='Premium'
 const badge=premium?'<span class=premiumMark>Premium member</span>':'<small>My profile</small>'
 return `<div class="identity${premium?' premiumIdentity':''}"><div>${badge}<h1>${esc(user.name)}</h1><p>${esc(pref.motivation)} · ${pref.goal} minutes a day</p></div><div class=planLinks><a href="#membership">${premium?"Manage membership":"Explore Premium"} →</a><a href="#settings">Edit profile & settings →</a></div></div>
 <div class=ledger>
 <div><h2>Udrusu Arabic <em>Foundations</em></h2>
 <progress value="${r.sets}" max="${r.total}" aria-label="Sets completed"></progress>
 <dl>${row('Sets completed',r.sets+' of '+r.total)}${row('Lessons completed',r.lessons+' of '+r.lessonCount)}${row('Perfect sets',r.perfect)}${row('Checkpoints passed',r.passed+' of '+r.tests.length)}</dl>
 <h2>Study activity</h2><p>Last seven days · ${duration(week.reduce((s,d)=>s+d.seconds,0))}</p>
 <div class=week>${week.map(d=>'<div><span>'+ (d.seconds&&d.seconds<60?'&lt;1':Math.floor(d.seconds/60))+'m</span><i><b style="height:'+100*d.seconds/max+'%"></b></i>'+d.label+'</div>').join('')}</div>
 <dl>${row('Total study time',duration(Object.values(times).reduce((s,t)=>s+Number(t),0)))}${row('Days studied',Object.values(times).filter(t=>t>0).length)}</dl></div>
 <div><h2>Personal details</h2><dl>${row('Email',user.email)}${mail?row('Email status',user.verified?'Verified':'Not verified'):''}${row('Native language',pref.language||'Not set')}${premium?'<div><dt>Membership</dt><dd class=premiumPlan>Premium</dd></div>':row('Membership',user.plan)}${user.courseAdmin?row('Role','Course administrator'):''}</dl>
 <h2>My library</h2><dl>${row('Vocabulary entries',r.words)}${row('Words mastered',r.mastered)}${row('Starred words',r.starred)}${row('Grammar notes',r.sets)}</dl>
 <h2>Checkpoint records</h2>${r.tests.some(t=>t.tries)?'<dl>'+r.tests.map((t,i)=>t.tries?row('Checkpoint '+(i+1),t.best+'/20 best · '+t.tries+(t.tries===1?' attempt':' attempts')):'').join('')+'</dl>':'<p>Your best scores and attempts will appear here after your first checkpoint.</p>'}</div></div>${H.collection()}`
}
