function dashboard(){
let back=acct.active
el('welcome').hidden=!!back
el('hub').hidden=!back
if(!back)return
let {v,g,m}=count(),i=path(),go=i===-7?'View academic record':i<0?'Take checkpoint':'Continue learning',sample=sets()[today()%sets().length]
if(acct.resume().i===i&&i>=0&&acct.resume().queue?.length)go='Resume exercise';let lessonName=i===-7?'Foundations complete':i<0?'Checkpoint '+roman[-i]:course[i][0]
const p=acct.plan,done=sets(),n=done.length,focus=p.motivation
if(i===0&&go!=='Resume exercise')go='Start first lesson'
const tile=(label,n,fn)=>n?button('<strong>'+n+'</strong>'+label+' ↗',fn,'unit'):'<div class=unit><strong>0</strong>'+label+'</div>'
const spoken=focus==='Speak Arabic',grammarGoal=focus==='Study grammar',prayer=focus==='Understand my Salah',had=focus==='Read hadith'
const pick=list=>list[today()%list.length]
const relevant=done.filter(k=>extracts[k]&&/^[a-z]/.test(extracts[k][0])===had)
const j=n?done[n-1]:0
let feature=''
if(prayer){
const lines=[
['رَبِّ زِدْنِي عِلْمًا','My Lord, increase me in knowledge.','Qur’an 20:114 · excerpt','The ending of رَبِّ gives us “my” in “my Lord”. How does that compare with “our Lord” in رَبَّنَا?','20/114'],
['الْحَمْدُ لِلَّهِ','All praise belongs to Allah.','Qur’an 1:2 · excerpt','At the start of al-Fātiḥah, الْحَمْدُ names the praise. The next word tells us who it belongs to.','1/2'],
['إِيَّاكَ نَعْبُدُ','You alone we worship.','Qur’an 1:5 · excerpt','The word for “You” comes first for emphasis. That’s why the translation includes “alone”.','1/5']]
const [ar,en,src,hint,url]=pick(lines.slice(1))
feature='<div class="afreading gold"><a target="_blank" rel="noopener" href="https://quran.com/'+url+'">'+src+' ↗</a><div class=arab dir=rtl lang=ar>'+ar.split(' ').map((w,k)=>'<button class=meaning data-gloss="'+(url==='1/2'?['All praise','belongs to Allah']:['You alone','we worship'])[k]+'">'+w+'</button>').join(' ')+'</div><details><summary>Translation</summary><div class=translated>'+en+'</div></details><details><summary>Grammar notes</summary><p>'+hint+' We’ll explore the grammar behind this in a later lesson.</p></details></div>'
}else if(spoken||grammarGoal){
feature='<div class="afreading personal"><small>'+(n?'From set '+num(j):'First lesson preview')+'</small><div class=arab dir=rtl lang=ar>'+acct.display(course[j][3])+'</div><details><summary>'+(spoken?'Check what you said':'Reveal the explanation')+'</summary>'+course[j][4]+(spoken?'':'<p>'+course[j][2]+'</p>')+'</details>'+(n?button(grammarGoal?'Practise this rule →':'Practise this set →','train('+j+')'):'')+'</div>'
}else feature=highlight(relevant.length?pick(relevant):extracts.findIndex(x=>x&&/^[a-z]/.test(x[0])===had)).replace('From Set ',relevant.length?'From set ':'Preview · Set ')
let message=prayer?'A line from al-Fātiḥah to reflect on in your next prayer.':spoken?'How would you say “'+course[j][4]+'” aloud? See if you can say it before reading the Arabic.':grammarGoal?'How do the words fit together in this example?':had?'A short hadith excerpt. Select a word to see what it means.':'A verse excerpt. Select a word to explore its meaning.'
if(i<0&&state.attempts[-i])go='Resume checkpoint'
const total=v.length+g.length+m.length
el('hub').innerHTML='<div class=afwelcome><div><small style="text-transform:none">'+new Date().toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}).replace(/^([A-Za-z]+),?\s+/, '$1, ')+'</small><h1 id=studyOwner></h1><div class=studyCourse>Udrusu Foundations</div></div><button class=dayBox onclick="acct.revisit()"><span id=dayRing></span><span><small id=dayLabel></small><b id=goalView></b>Edit study plan ↗</span></button></div>'+
'<div class=afdash><div class=afnext><small>Udrusu Foundations　 /　 '+(i>=0?'Lesson '+(1+Math.floor(i/4))+' · Set '+num(i):i===-7?'Completed':'Assessment')+'</small><h2>'+lessonName+'</h2><p>'+(i>=0?'Example · '+course[i][4]:i===-7?'Your report and certificate are ready.':checkpoints[-i-1].title)+'</p>'+button(go+' →','resume()','go')+'<progress aria-label="Book progress" value="'+n+'" max="'+course.length+'"></progress><div>'+n+' of '+course.length+' sets complete</div></div>'+
'<div class=afstats><small>Spaced review</small><h2>'+(total?'Ready for review':n?'All caught up':'Your practice queue')+'</h2><div class=metrics>'+tile('Words due',v.length,"practice('vocab')")+tile('Grammar topics',g.length,"practice('grammar')")+tile('Mistakes',m.length,"practice('errors')")+'</div>'+(n||total?button('Review →','review()')+(reading()?button(state.readDate===today()?'✓ Daily reading':'Daily reading →','readToday()'):''):'<p>After your first set, words and grammar will appear here when it’s time to review.</p>')+'</div></div>'+
'<div class=journalActions>'+button('My notebook · '+(Object.keys(state.journal).length+storyNoteCount()),'journal()')+button('Reading room ↗','room()')+button('Weekly report ↗','weekly()')+'</div>'+
'<div class=focusGrid><div><small>Your focus</small><h2></h2><p>'+message+'</p></div>'+feature+'</div>'
el('hub').querySelector('.focusGrid h2').textContent=focus
welcomeDashboard(el('hub'))
}
function road(){return courseMap()}
function exitStudio(){if(document.body.classList.contains('home')){dashboard();if(el('topics'))el('topics').innerHTML=road();acct.decorate()}else if(document.body.classList.contains('studying')){el('syllabus').innerHTML=acct.active?courseMap(true):''}}
function records(){
 const done=sets(),vocab=ids()
 return {sets:done.length,total:course.length,lessonCount:outlines.length,
 lessons:outlines.filter((_,j)=>[0,1,2,3].every(k=>saved[j*4+k])).length,
 perfect:done.filter(i=>saved[i].best===course[i][6].length).length,
 words:vocab.length,mastered:vocab.filter(mastery).length,starred:vocab.filter(i=>state.stars[i]).length,
 tests:checkpoints.map((_,i)=>state.tests[i+1]||{}),passed:checkpoints.filter((_,i)=>passed(i+1)).length}
}
