function accountRoute(){
 if(!user||user.setup)return
 const editing=location.hash==='#settings',plans=location.hash==='#membership',visible=editing||plans||location.hash==='#profile'
 let root=$('memberPage')
 if(!visible){root?.remove();document.documentElement.classList.remove('memberView');return}
 if(!root){root=document.createElement('div');root.id='memberPage';document.body.append(root)}
 document.documentElement.classList.add('memberView')
 root.innerHTML=`<nav aria-label="Account"><a href="#" class=wordmark onclick="grammar.home()">{{udrusuWordmark}}</a><a href="#profile" ${editing||plans?'':'aria-current=page'}>Profile</a><a href="#settings" ${editing?'aria-current=page':''}>Settings</a><button type=button onclick="acct.logout()">Sign out</button></nav>
 <div role=main><a href="#" class=return onclick="grammar.home()">← Dashboard</a>
 ${document.body.classList.contains('studying')?'<a class=return href="#">Return to lesson →</a>':''}
 ${plans?membershipPage():editing?'<h1>Settings</h1><form id=preferences></form>':recordPage()}
 <div id=memberError role=alert></div></div>`
 if(editing)renderSettings()
 root.querySelector('h1').tabIndex=-1
 root.querySelector('h1').focus({preventScroll:true})
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',accountRoute)

async function logout(){await flush();try{await call('logout');try{sessionStorage.removeItem('udrusu.dashboardFlight')}catch{};history.replaceState(null,'',location.pathname);reload()}catch(e){($('accError')||$('memberError')).textContent=e.message}}
function security(del=false){
box(del?'Delete your account?':'Change your password',(del?'<p>This permanently removes your account, progress and study history from udrusu. You can export a copy first.</p>':'')+field(del?'password':'current','Current password','password','autocomplete=current-password')+(del?'':field('password','New password','password','minlength=12 autocomplete=new-password')),del?'Permanently delete account':'Save password',async f=>{
await flush();const a=await call(del?'delete':'password',f);if(a.recovery)sessionStorage.setItem('recovery:'+user.id,a.recovery);reload()})
}
const ranges=[['english','English lesson text',15,24],['arabic','Arabic passages',24,56],['question','Question text',18,34],['answer','Answer buttons',16,32]]
function palettePicker(){
 const paid=user.plan==='Premium'
 const lock='<svg class="paletteLock" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="8" width="12" height="10" rx="2"/><path d="M6.5 8V6a3.5 3.5 0 0 1 7 0v2M10 12v2"/></svg>'
 return '<fieldset class="paletteChoices"><legend>Colour palette</legend>'+Object.entries(studyPalettes).map(([key,[name,ink,accent]])=>{
  const locked=!paid&&key!=='aubergine'
  return '<label><input type="radio" name="palette" value="'+key+'" '+(key===(pref.palette||'aubergine')?'checked ':'')+
   (locked?'aria-label="'+name+' · Premium preview"':'')+'><span style="background:linear-gradient(120deg,'+ink+' 50%,'+accent+' 50%)"></span>'+name+(locked?lock:'')+'</label>'
 }).join('')+'</fieldset>'+(paid?'':'<div id="paletteOffer" hidden><span role="status"></span> · <a class="planLink" href="#membership">Unlock with Premium ↗</a></div>')
}
function renderSettings(){
 const form=$('preferences')
 const select=(name,label,items)=>'<label>'+label+'<select name="'+name+'">'+items.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join('')+'</select></label>'
 form.innerHTML=`<fieldset><legend>Personal information</legend>
 ${field('name','Display name','text','maxlength=48 value="'+esc(user.name)+'"')}
 <label>Native language (optional)<input name=language maxlength=50 value="${esc(pref.language)}"></label>
 <p>${esc(user.email)} ${mail?(user.verified?'· Verified':btn('Verify email','verifyAccount()')):''}</p></fieldset>
 <fieldset><legend>Study plan</legend>
 ${select('motivation','Learning goal',goals.map(g=>[g,g]))}
 <label>Daily goal in minutes<input type=number name=goal min=5 max=60 value="${pref.goal}" required></label></fieldset>
 <fieldset><legend>Weekly report</legend>
 ${select('weeklyEmail','Email delivery', [['off','Off'],['on','Mondays · 14:00 UTC']])}
 <p>${!mail?'Email delivery is unavailable on this server.':!user.verified?'Verify your email before turning on weekly reports.':'Receive a summary of active weeks at your verified address. Personal notes are never included.'}</p></fieldset>
 <fieldset><legend>Appearance & reading</legend>
 ${palettePicker()}
 ${select('theme','Appearance',[['light','Light mode'],['dark','Dark mode']])}
 ${select('vowels','Arabic vowel marks (harakat)',[['full','Show all'],['adaptive','Adaptive · based on practice'],['guided','Keep shaddah only'],['hidden','Hide vowel marks']])}
 <p>Exercises keep the marks you need to answer.</p>
 <div class=tune><div>${ranges.map(([id,label,min,max])=>'<label>'+label+'<output id="'+id+'Size"></output><input type=range min='+min+' max='+max+' name='+id+' value='+pref[id]+'></label>').join('')}${btn('Default reading sizes','resetSizes()')}</div>
 <p id=adaptiveHelp hidden>Adaptive reading starts with all marks. Successful reviews leave just the endings, then hide the marks. A mistake brings them back. Hold an underlined example or focus it and hold Space to reveal the full form.</p><div class=readingSample><div class=previewEn>Where is the book?</div><div id=arabicSample lang=ar dir=rtl></div><div class=previewQ>Which word means “book”?</div><span class=previewBtn>Book · <bdi lang=ar>كِتَابٌ</bdi></span></div></div></fieldset>
 <div class=saveBar><button type=submit class=go>Save changes</button><span role=status id=saveStatus></span></div>
 <fieldset><legend>Account & security</legend>
 <p>${esc(user.plan)} membership</p>
 ${btn('Manage membership','premium()')}${btn('Change password','security()')}${btn('Sign out','logout()')}</fieldset>
 <fieldset><legend>Study data</legend>${btn('Export progress','backup()')}${btn('Import progress','transfer()')}${btn('Delete account','security(true)','danger')}</fieldset>`
 for(const k of ['theme','vowels','motivation'])form.elements[k].value=pref[k]
 form.elements.weeklyEmail.value=pref.weeklyEmail?'on':'off'
 form.elements.weeklyEmail.options[1].disabled=!mail||!user.verified
 if(!limits().weekly){
  form.elements.weeklyEmail.disabled=true
  form.elements.weeklyEmail.closest('fieldset').querySelector('p').innerHTML='<a class=planLink href="#membership">Weekly email reports · Premium ↗</a>'
 }
 if(!limits().adaptive){
  const opt=form.elements.vowels.querySelector('[value=adaptive]')
  opt.disabled=true;opt.textContent='Adaptive · Premium'
  form.elements.vowels.closest('label').insertAdjacentHTML('afterend','<a class=planLink href="#membership">Explore adaptive vowel marks ↗</a>')
 }
 form.oninput=preview;preview()
 form.onsubmit=async e=>{
  e.preventDefault()
  const f=Object.fromEntries(new FormData(form)),name=f.name.trim()
  if(!name){form.elements.name.focus();$('saveStatus').textContent='Please enter your name.';return}
  if(user.plan!=='Premium')f.palette='aubergine'
  f.weeklyEmail=f.weeklyEmail==='on'
  delete f.name
  for(const k of [...ranges.map(x=>x[0]),'goal'])f[k]=Number(f[k])
  const submit=form.querySelector('[type=submit]'),status=form.querySelector('#saveStatus')
  submit.disabled=true;status.textContent='Saving…'
  try{
   await call('profile',{name,settings:f})
   user.name=name;user.settings=pref=f;draft=null
   apply(document.documentElement,pref);H.dashboard();decorate();refresh()
   status.textContent='Changes saved'
  }catch(error){status.textContent=error.message}
  finally{submit.disabled=false}
 }
}
function apply(node,p){if(node===document.documentElement){
 node.classList.toggle("night",!!user&&p.theme==="dark")
 if(user?.plan==='Premium'&&p.palette&&p.palette!=='aubergine')node.dataset.palette=p.palette
 else delete node.dataset.palette
 }for(const [k,v] of Object.entries({english:'ens',arabic:'ars',question:'qs',answer:'bs'}))node.style.setProperty('--'+v,p[k]+'px')}
function strip(s,mode){return mode==='adaptive'?window.H?.adaptive(s)??s:mode==='full'?s:s.replace(mode==='guided'?/[ً-ِْٰ]/g:/[ً-ْٰ]/g,'')}
function preview(){const form=$('preferences'),p=Object.fromEntries(new FormData(form));$('saveStatus').textContent='';apply(form,p);$('adaptiveHelp').hidden=p.vowels!=='adaptive';
 const sample=form.querySelector('.readingSample')
 const offer=form.querySelector('#paletteOffer')
 if(offer){
  offer.hidden=p.palette==='aubergine'
  offer.querySelector('span').textContent=offer.hidden?'':studyPalettes[p.palette][0]+' preview'
 }
 sample.dataset.previewPalette=p.palette||'aubergine'
 sample.classList.toggle('dim',p.theme==='dark')
 for(let [id] of ranges)$(id+'Size').textContent=p[id]+' px';$('arabicSample').textContent=strip('أَيْنَ الْكِتَابُ؟',p.vowels)}
function resetSizes(){for(let [k] of ranges)$('preferences').elements[k].value=defaults[k];preview()}
const originals=new WeakMap()
function refresh(){
for(let e of document.querySelectorAll('.specimen [lang=ar],.setGloss dt,.usage .meaning,.afreading .meaning,.verseAF .meaning,.afword [lang=ar],#example b[lang=ar],#studio>.arab')){
if(e.children.length||e.closest('#afbody,#task,.qReader,.usage.verse,.afreading.gold,.usage:not(.hadith),.verseAF,.afreading:not(.personal)'))continue
let old=originals.get(e)
if(!old||old.shown!==e.textContent)old={text:e.textContent}
old.shown=revealed.has(e)?old.text:strip(old.text,pref.vowels);
if(pref.vowels==='adaptive'&&(revealed.has(e)||old.text!==old.shown))enableReveal(e);else if(e.hasAttribute('data-reveal'))disableReveal(e);
 originals.set(e,old);if(e.textContent!==old.shown)e.textContent=old.shown
}
}
function backup(){
const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify({format:'hala-v1',progress:data})],{type:'application/json'}));link.download='udrusu-progress.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
function transfer(){
box('Bring your progress over','<p>Open the original Hala.html in the browser you used to study. Choose “Export progress”, then select that file here.</p><p>Import replaces your current course progress. Your account and reading settings stay the same.</p>'+btn('Export my current progress','backup()')+'<input required name=file type=file accept=".json"><label><input style="width:auto" required type=checkbox> Replace my current progress</label>','Import progress',async f=>{
if(f.file.size>1600000)throw Error('This file is too large.')
let doc=JSON.parse(await f.file.text())
if(doc.format!=='hala-v1'||!doc.progress||!Object.keys(doc.progress).length)throw Error('No saved udrusu progress found.')
await flush();await call('sync',{rev:user.rev,progress:doc.progress});location.reload()})
}
