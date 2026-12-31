const units=[
['Words of prayer','','رَبِّ|rabbi|My Lord','زِدْنِي|zidnī|Increase me','عِلْمًا|ʿilman|Knowledge','رَحْمَة|raḥma|Mercy'],
['Greeting someone','','السَّلَامُ|as-salāmu|Peace','عَلَيْكُمْ|ʿalaykum|Upon you','صَبَاح|ṣabāḥ|Morning','مَسَاء|masāʾ|Evening'],
['Introducing yourself','','أَنَا|anā|I','مِنْ|min|From','اِسْم|ism|Name','أَيْنَ|ayna|Where'],
['At the mosque','','الْمَسْجِد|al-masjid|The mosque','قَرِيب|qarīb|Near','بَاب|bāb|Door','بَعِيد|baʿīd|Far'],
['Prayer times','','صَلَاة|ṣalāh|Prayer','الْفَجْر|al-fajr|Dawn','وَقْت|waqt|Time','مَتَى|matā|When'],
['Sharing a meal','','أُرِيدُ|urīdu|I want','مَاء|māʾ|Water','خُبْز|khubz|Bread','تَمْر|tamr|Dates']]
const phrases=[
['My Lord, increase me in knowledge.','رَبِّ زِدْنِي عِلْمًا','My Lord, ___ in knowledge.','In زِدْنِي, the ending نِي means “me”. What is being requested?','Knowledge','A longer life','From the prayer in Qur’an 20:114. The ending in رَبِّ conveys “my”.'],
['Peace be upon you.','السَّلَامُ عَلَيْكُمْ','Peace be ___ .','You hear this at the start of a conversation. What is the speaker doing?','Offering a greeting','Asking the time','The ending كُمْ addresses a group. This greeting is also commonly used with one person.'],
['I am from Pakistan.','أَنَا مِنْ بَاكِسْتَانَ','I am ___ Pakistan.','What does the speaker tell you?','Where they are from','Where they are going','Arabic often leaves out “am” in the present tense. Try replacing Pakistan with تُرْكِيَا (Türkiye).'],
['The mosque is near the house.','الْمَسْجِدُ قَرِيبٌ مِنَ الْبَيْتِ','The mosque is ___ the house.','The word الْبَيْت means “the house”. How far apart are the two places?','Close together','Far apart','قَرِيبٌ مِنْ means “near”. The vowel in مِنَ helps connect it to الْبَيْتِ.'],
['When is the dawn prayer?','مَتَى صَلَاةُ الْفَجْرِ','When is the ___ prayer?','Which reply would answer this question?','At five in the morning','At the mosque','صَلَاةُ الْفَجْرِ links two nouns. Literally, it means “the prayer of dawn”.'],
['I want water and bread.','أُرِيدُ مَاءً وَخُبْزًا','I want ___ and bread.','Which two things should you bring?','Water and bread','Bread and dates','The prefix وَ means “and”. It attaches directly to the next word.']]
const deck=i=>units[i].slice(2).map(s=>s.split('|')),all=units.flatMap((_,i)=>deck(i))
let state={done:0}
try{state=JSON.parse(acct.store.halaMeaning)||state}catch{}
function say(i,b){
function fail(){b.title='Install an Arabic speech voice to listen';b.insertAdjacentHTML('afterend','<span>Arabic audio unavailable on this device.</span>');b.disabled=true}
try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(all[i][0]);u.lang='ar-SA';u.rate=.8;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fail()};speechSynthesis.speak(u)}catch{fail()}}
function shuffle(a){a=[...a];for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[k],a[j]]=[a[j],a[k]]}return a}
let u=Math.min(state.done,5),stepNo=0,d,selected,count,tiles,order,review=false
state.finished??=Array.from({length:state.done},(_,i)=>i)
const num=i=>String(i+1).padStart(2,'0')
function sidebar(){
rail.innerHTML='<header><a class=brandHome href="#" onclick="event.preventDefault();grammar.home()">{{udrusuWordmark}}</a></header><small>Arabic in context</small>'+units.map(([name],i)=>'<button class="'+(i===u&&!review?'current':'')+'" onclick="begin('+i+')"><span>'+num(i)+'</span>'+name+(state.finished.includes(i)?' ✓':'')+'</button>').join('')+'<button onclick="begin(u,true)" class="'+(review?'current':'')+'">Mixed review</button><p>'+state.finished.length+' of 6 lessons complete</p>'
}
function begin(i,r=false){document.body.className="";window.scrollTo(0,0);u=i;review=r;stepNo=0;render()}
function entries(ids){return ids.map(i=>'<div class="entry row"><b lang=ar>'+all[i][0]+'</b><span>'+all[i][1]+'</span>'+all[i][2]+'<button onclick="say('+i+',this)">▷ Listen</button></div>').join('')}
function library(){panel.innerHTML='<button onclick="render()">← Return to exercise</button><h1>Vocabulary</h1>'+entries(all.map((_,i)=>i))}
function render(){
sidebar();selected=[null,null];count=0;order=[]
if(!stepNo)d=review?shuffle(all.map((_,i)=>i)).slice(0,4):[0,1,2,3].map(j=>4*u+j)
let n=review?2:5
if(stepNo===n){
if(!review&&!state.finished.includes(u))state.finished.push(u)
state.done=state.finished.length
try{acct.store.halaMeaning=JSON.stringify(state)}catch{notice.textContent='Progress is available in this tab only.'}
sidebar();panel.innerHTML='<small>Session complete</small><h1>'+ (review?'Mixed review':units[u][0])+'</h1>'+entries(d)+'<footer><button onclick="renderAgain()">Repeat</button><button class=go onclick="begin('+(state.finished.length===6?'u,true':units.findIndex((_,i)=>!state.finished.includes(i)))+')">'+(state.finished.length===6?'Mixed review':'Next unfinished lesson')+' →</button></footer>';return}
let title=['Match the pairs','Recall from memory','Find the missing word','Read in context','Build the sentence'][stepNo],body='',desc=''
if(stepNo===0){
desc='Match each Arabic expression with its English meaning.'
body='<div class=grid>'+[0,1].map(c=>'<div class=col>'+shuffle(d).map(i=>'<button class="opt '+(!c?'ar':'')+'" onclick="pair('+c+','+i+',this)">'+all[i][c*2]+'</button>').join('')+'</div>').join('')+'</div>'
}else if(stepNo===1){
desc='Type the English meaning for <b lang=ar>'+all[d[2]][0]+'</b> <button onclick="say('+d[2]+',this)">▷ Listen</button>'
body='<input id=typed aria-label="Your answer" placeholder="Your answer" autocomplete=off oninput="go.disabled=!this.value.trim()" onkeydown="if(event.key===\'Enter\')go.click()">'

}else if(stepNo===2){
desc=phrases[u][2]+' Choose the Arabic equivalent.'
body='<div class=grid>'+shuffle(d).map(i=>'<button class="opt ar" onclick="chooseAnswer('+i+',this)">'+all[i][0]+'</button>').join('')+'</div>'
}else if(stepNo===3){
desc='<div lang=ar>'+phrases[u][1]+'</div><br>'+phrases[u][3]
body='<div class=grid>'+shuffle([4,5]).map(i=>'<button class=opt onclick="chooseAnswer('+i+',this)">'+phrases[u][i]+'</button>').join('')+'</div>'
}else{
desc=phrases[u][0]+' Tap words in reading order. Tap again to undo.'
tiles=phrases[u][1].split(' ')
let mix=shuffle(tiles.map((_,i)=>i));if(mix.every((k,i)=>k===i))mix.reverse()
body='<div class="tray line" dir=rtl id=placed></div><div class=tray dir=rtl>'+mix.map(i=>'<button class="opt ar" id=t'+i+' onclick="order.push('+i+');draw()">'+tiles[i]+'</button>').join('')+'</div>'
}
panel.innerHTML='<div class=row><small>'+(review?'Review':'Lesson '+num(u))+'　 /　 '+num(stepNo)+' of 0'+n+'</small><div class=meter>'+Array.from({length:n},(_,i)=>'<i class="'+(i<=stepNo?'fill':'')+'"></i>').join('')+'</div></div><h1>'+title+'</h1><p>'+desc+'</p>'+body+'<footer><div role=status id=feedback>'+(stepNo?'':'0 of 4 matched')+'</div><button class=go id=go disabled onclick="check()">'+(stepNo?'Check answer':'Continue →')+'</button></footer><details><summary>Study notes & pronunciation</summary>'+entries(d)+(review?'': '<div lang=ar>'+phrases[u][1]+'</div>'+phrases[u][0]+'<p>'+phrases[u][6]+'</p>')+'</details>'
}
function renderAgain(){stepNo=0;render()}
function pair(c,i,b){
selected[c]?.b.classList.remove('selected');selected[c]={i,b};b.classList.add('selected')
if(selected.every(Boolean)){
let ok=selected[0].i===selected[1].i
for(let {b} of selected){b.classList.remove('selected');if(ok){b.disabled=true;b.classList.add('paired')}}
selected=[null,null];if(ok)count++
feedback.textContent=ok?count+' of 4 matched':'Try another pairing.'
go.disabled=count!==4
}}
function draw(){placed.innerHTML=order.map((i,k)=>'<button class="opt ar" onclick="order.splice('+k+',1);draw()">'+tiles[i]+'</button>').join('');tiles.forEach((_,i)=>document.getElementById('t'+i).disabled=order.includes(i));go.disabled=order.length!==tiles.length}
function chooseAnswer(i,b){selected[0]?.b.classList.remove('selected');selected[0]={i,b};b.classList.add('selected');go.disabled=false}
function norm(s){return s.toLowerCase().replace(/[^a-z0-9]/g,'')}
function check(){
if(!stepNo){stepNo++;render();return}
let ok=stepNo===1?[all[d[2]][2],...({0:['lord'],1:['increase me in'],2:['learning'],4:['the peace'],5:['on you'],12:['mosque'],13:['close','nearby'],14:['gate'],15:['distant'],16:['salah'],17:['fajr'],18:['the time'],20:['i would like'],23:['date']}[d[2]]||[])].map(norm).includes(norm(typed.value)):stepNo===2?selected[0].i===d[1]:stepNo===3?selected[0].i===4:order.map(i=>tiles[i]).join(' ')===tiles.join(' ')
feedback.textContent=ok?(stepNo===3?phrases[u][6]:'Correct.'):'Try again or open the study notes below.'
if(ok){panel.querySelectorAll('.opt,input').forEach(b=>b.disabled=true);go.textContent='Continue →';go.onclick=()=>{stepNo++;render()}}
}
function resumeCourse(){let i=units.findIndex((_,j)=>!state.finished.includes(j));begin(i<0?0:i)}
function explore(i){
example.innerHTML=deck(0).slice(0,3).map(([ar,r,en],k)=>'<button dir=ltr aria-pressed="'+(i===k)+'" class="'+(k===i?'chosen':'')+'" onclick="explore('+k+');example.children['+k+'].focus({preventScroll:true})"><b lang=ar>'+ar+'</b><i>'+r+'</i>'+en+'</button>').join('')
gloss.innerHTML=['<b>Rabb</b> means “Lord.” Here, <b>rabbi</b> is how the speaker addresses Allah directly as “my Lord.”','<b>Zid</b> means “increase.” The ending <b>−nī</b> means “me.” Together they form a request.','<b>ʿIlm</b> means “knowledge.” Here, <b>ʿilman</b> tells us what the speaker is asking for more of.'][i]
}
function landing(){
document.body.className='home';sidebar()
startBtn.textContent=state.finished.length===6?'Review the course →':state.finished.length?'Continue learning →':'Start the first lesson →'
topics.innerHTML=units.map(([name],i)=>'<button onclick="begin('+i+')"><small>'+num(i)+'</small>'+name+(state.finished.includes(i)?' ✓':'')+'<p>'+phrases[i][0]+'</p></button>').join('')
explore(1);window.scrollTo(0,0)
}
landing()
