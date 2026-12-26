function limits(){return user?.limits||benefits(user?.plan)}
function premium(){
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 openAccount('membership')
}
function quota(){
 if(!user?.verified)return 'Verify your email for AI questions'
 const left=user.remaining??limits().questions
 return 'AI questions left today · '+left+' / '+limits().questions+(!left&&!limits().weekly?' · <a href="#membership" onclick="event.preventDefault();acct.premium()">See Premium ↗</a>':'')
}
async function askTutor(params){
 const reply=await call('ask',params)
 if(Number.isInteger(reply.remaining)){
  user.remaining=reply.remaining
  document.querySelectorAll('.askQuota').forEach(n=>n.innerHTML=quota())
 }
 return reply
}
async function authorize(feature,index){
 if(feature==='reading'?index>=limits().readings:!limits()[feature]){premium();return false}
 try{return (await call('access',{feature,index})).allowed===true}
 catch(e){
  const notice=$('afNotice')
  if(notice?.closest('dialog[open]'))notice.textContent=e.message
  else window.alert(e.message)
  return false
 }
}
const money=cents=>'$'+(cents/100).toFixed(2)
const billingDate=ms=>new Date(ms).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
function membershipPage(){
 const b=user.billing,paid=user.plan==='Premium',active=b?.end
 const action=(key,label)=>'<button type=button onclick="acct.changePlan(this,\''+key+'\')">'+label+'</button>'
 const status=active?(b.cancelled?'Access ends ':'Renews ')+billingDate(b.end)+' · '+money(prices[b.cycle])+' '+b.cycle:paid?'Complimentary access · No automatic renewal':'Free plan · No payment required'
 const usage=Object.keys(JSON.parse(data.halaStudy2||'{}').journal||{}).length
 const rows=[
 ['Ask Udrusu','1 question a day','20 questions a day'],
 ['Notebook','10 entries','Unlimited entries'],
 ['Reading room','First 3 readings','All 12 readings'],
 ['Review','Spaced review & mistakes','Also targets weak topics'],
 ['Extra practice','Core exercises','Listening, transformations & vowel restoration'],
 ['Vowel marks','Manual controls','Manual & adaptive'],
 ['Progress','Scores & certificates','Mastery analysis, weekly reports & email'],
 ['PDF downloads','Certificate','Also notebook, checkpoints & transcript']]
 return `<div class="identity premiumIdentity planHero"><div>
 <span class="${paid?'premiumMark':'freeMark'}">${paid?'Premium member':'Free member'}</span>
 <h1>${paid?'Your Premium plan':'Explore Premium'}</h1><p>${status}</p></div>
 <div class=planUsage><small>YOUR STUDY TOOLS</small><p>${quota()}</p><p>${usage}${paid?'':' of 10'} notebook entries</p></div></div>
 <div class=plansGrid><div><h2>Compare plans</h2>
 <p>Both plans include all 23 lessons, audio, vocabulary, grammar, Qur’an and hadith examples, and every checkpoint.</p>
 <table><thead><tr><th>Study tools</th><th>Free</th><th>Premium</th></tr></thead>
 <tbody>${rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table>
 <p class=planNote>AI requires a verified email. Daily limits reset at midnight UTC. Free AI is subject to a shared monthly budget.</p></div>
 <div class=planBilling><h2>${paid?'Membership':'Choose a plan'}</h2>
 ${paid?'<p>'+status+'</p>'+(active?action(b.cancelled?'resume':'cancel',b.cancelled?'Resume renewal':'Cancel renewal'):'<a class=planLink href="#settings">Reading & email settings →</a>'):
 Object.entries(prices).map(([key,c])=>'<div class=planPrice><strong>'+money(c)+'</strong> / '+(key==='annual'?'year · Save 33%':'month')+(b?action(key,key==='annual'?'Try annual':'Try monthly'):'')+'</div>').join('')}
 ${b&&(!paid||active)?'<p class=planNote>Local simulation only. No payment is collected. You can cancel renewal at any time.</p>':!paid?'<p>Checkout is not available yet.</p>':''}
 <h3>Billing history</h3>${b?.history?.length?b.history.map(h=>'<p>'+billingDate(h.at)+' · '+money(h.cents)+'<br>Simulated '+h.cycle+' renewal period</p>').join(''):'<p class=planNote>No payments recorded.</p>'}</div></div>`
}
async function changePlan(button,change){
 const msg=prices[change]?'Start a local '+change+' Premium simulation for '+money(prices[change])+'? No charge will be made.':change==='cancel'?'Stop renewal? Premium stays active through the current period.':'Resume simulated renewal?'
 if(!confirm(msg))return
 button.disabled=true
 try{
  await flush();if(writing)await writing
  if(failed||pending)throw Error('Sync your progress before changing plans.')
  await call('billing',{change});reload()
 }catch(e){button.disabled=false;$('memberError').textContent=e.message}
}
