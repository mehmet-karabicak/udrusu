const roots={
'كتاب':['ك ت ب','Masculine','كُتُب','كَتَبَ · he wrote, كَاتِب · writer, مَكْتَب · desk'],
'قلم':['ق ل م','Masculine','أَقْلَام','قَلَّمَ · he trimmed'],
'بيت':['ب ي ت','Masculine','بُيُوت','بَاتَ · he spent the night'],
'مسجد':['س ج د','Masculine','مَسَاجِد','سَجَدَ · he prostrated'],
'مفتاح':['ف ت ح','Masculine','مَفَاتِيح','فَتَحَ · he opened, مَفْتُوح · open'],
'طالب':['ط ل ب','Masculine','طُلَّاب','طَلَبَ · he sought'],
'معلم':['ع ل م','Masculine','مُعَلِّمُونَ','عِلْم · knowledge, عَلَّمَ · he taught'],
'مدرسة':['د ر س','Feminine','مَدَارِس','دَرْس · lesson, دَرَسَ · he studied'],
'باب':['ب و ب','Masculine','أَبْوَاب','بَوَّاب · doorkeeper'],
'حقيبة':['ح ق ب','Feminine','حَقَائِب',''],
'مكتب':['ك ت ب','Masculine','مَكَاتِب','كِتَاب · book, كَاتِب · writer'],
'رجل':['ر ج ل','Masculine','رِجَال',''],
'غرفة':['غ ر ف','Feminine','غُرَف',''],
'سوق':['س و ق','Masculine','أَسْوَاق',''],
'جديد':['ج د د','Masculine','جُدُد','جَدِيدَة · new (feminine)']
}
function difficult(i){return ['r','w'].some(k=>{let r=record(k+i);return r.missed||r.tries&&r.hits/r.tries<.7})}
const status=i=>mastery(i)?'Mastered':difficult(i)?'Needs practice':record('w'+i).tries+record('r'+i).tries?'Learning':'Encountered'
const selectList=(id,opts,v)=>'<select aria-label="'+id+'" id="'+id+'" onchange="H.filterBank()">'+opts.map(([x,y])=>'<option value="'+x+'" '+(v===String(x)?'selected':'')+'>'+y+'</option>').join('')+'</select>'
function bankForms(w){
 if(w.plural)return [w.singular,w.plural].map(a=>'<bdi>'+a+'</bdi>').join(' · ')
 if(!w.present)return w.ar
 return [w.past,w.present,w.imperative].filter(Boolean).map(form=>'<bdi'+(form===w.ar?'':' style="font-weight:400"')+'>'+form+'</bdi>').join(' · ')
}
function bank(newView=true,targetSet){
if(!ids().length)return libraryScreen('vocabulary','<h1>Vocabulary bank</h1><p>Complete a set to save its words here. You’ll be able to hear each word, see it in a sentence and practise recalling it.</p><div class="specimen"><div class="arab" lang="ar" dir="rtl">هَذَا قَلَمٌ</div><p>This is a pen.</p></div>'+button('Open Set 01 →','lesson(0)','go'))
if(newView){pageNumbers.vocabulary=0;search=category=unit=filter=''}
libraryScreen('vocabulary',shelfHeading('Vocabulary bank',ids().length+' entries')+'<div class=shelfFilters><input id=afSearch aria-label="Search vocabulary" type=search dir=auto placeholder="Search Arabic or English" value="'+esc(search)+'" oninput="H.filterBank()"><div class=afkeys>'+selectList('Lesson',[['','All lessons'],...outlines.map((x,i)=>[i,'Lesson '+(i+1)])],unit)+selectList('Category',[['','All types'],...[...new Set(ids().map(i=>words[i].group))].sort().map(x=>[x,x])],category)+selectList('Status',[['','All words'],...['Starred','Needs practice','Mastered','Due'].map(x=>[x,x])],filter)+'</div></div><div id=afList></div>')
filterBank(false,targetSet)
if(Number.isInteger(targetSet)){
 const panel=dlg(),heading=el('bankSet'+targetSet)
 if(heading){
 const list=el('afList')
 const align=()=>{
   if(!heading.isConnected||!panel.isConnected)return
   const inset=panel.querySelector('.cap').offsetHeight+16
   const end=list.getBoundingClientRect().bottom-parseFloat(getComputedStyle(list).paddingBottom)
   list.style.paddingBottom=Math.max(0,panel.clientHeight-inset-(end-heading.getBoundingClientRect().top))+'px'
   panel.scrollTop+=heading.getBoundingClientRect().top-panel.getBoundingClientRect().top-inset
 }
 align()
 bankObserver=new ResizeObserver(align)
 bankObserver.observe(panel)
 bankObserver.observe(list)
 const release=()=>bankObserver?.disconnect()
 panel.onwheel=panel.ontouchstart=panel.onpointerdown=panel.onkeydown=release
 }
}
}
function filterBank(reset=true,targetSet){
bankObserver?.disconnect()
el('afList').style.paddingBottom='';search=el('afSearch').value;category=el('Category').value;unit=el('Lesson').value;filter=el('Status').value
let norm=s=>clean(s).replace(/[أإآ]/g,'ا')
visible=ids().filter(i=>{let w=words[i];return (!unit||w.unit==unit)&&(!category||category===w.group)&&norm([w.ar,w.en,w.past,w.present,w.imperative,w.singular,w.plural].join(' ')).includes(norm(search))&&(!filter||filter==='Starred'&&state.stars[i]||filter==='Due'&&(due('w'+i)||due('r'+i))||status(i)===filter)})
el('afList').innerHTML=visible.length?'<div class=afkeys>'+button('Flashcards',"drill('flash')",'go')+button('Arabic → English',"drill('recognize')")+button('English → Arabic',"drill('recall')")+'<span>'+visible.length+' results</span></div>'+visible.map((i,j)=>{
let w=words[i];return (!j||words[visible[j-1]].set!==w.set?'<h3 id=bankSet'+w.set+'>Lesson '+(w.unit+1)+' · Set '+num(w.set)+' · '+course[w.set][0]+'</h3>':'')+'<div class=afword>'+'<button class="star" data-star="'+i+'" aria-label="Star '+esc(w.en)+'" aria-pressed="'+!!state.stars[i]+'" onclick="H.star('+i+')">'+(state.stars[i]?'★':'☆')+'</button>'+button('<b dir=rtl lang=ar>'+bankForms(w)+'</b><div>'+w.en+'<br><span>'+w.group+' · '+status(i)+'</span></div>','detail('+i+')','afrow')+'</div>'
}).join(''):'<p>'+(ids().length?'No matches. Clear a filter or try a different spelling.':'Complete your first set to save its vocabulary.')+'</p>'
 paginateShelf('vocabulary',el('bankSet'+targetSet)?.nextElementSibling,reset)
}
function star(i,inside=false){
 state.stars[i]=!state.stars[i];save()
 if(inside)return detail(i)
 if(filter==='Starred')return filterBank()
 const b=el('afList').querySelector('[data-star="'+i+'"]')
 if(b){b.textContent=state.stars[i]?'★':'☆';b.setAttribute('aria-pressed',String(!!state.stars[i]))}
}
function detail(i){
const w=words[i],root=roots[clean(w.ar)],r=record('r'+i),a=record('w'+i)
let base=clean(w.ar),ex=[...new Set(sets().flatMap(j=>[course[j][3],...course[j][6].filter(q=>q[0]==='build').map(q=>q[3])]).filter(x=>clean(x).split(' ').some(y=>[base,'ال'+base,'و'+base,'وال'+base].includes(y))||base.includes(' ')&&clean(x).includes(base)))].slice(0,3)
libraryScreen('vocabulary/'+i,button('← Vocabulary','bank(false)')+button(state.stars[i]?'★ Starred':'☆ Star','star('+i+',true)')+(w.plural?'<small>Singular · Plural</small>'+arabic(bankForms(w)):w.present?'<small>Past · Present'+(w.imperative?' · Imperative':'')+'</small>'+arabic(bankForms(w)):arabic(w.ar))+'<h2>'+w.en+'</h2>'+tag(w.group)+tag(status(i))+(wordAudio(i)||button('▷ Listen','listen('+i+')'))+'<p>First introduced in Lesson '+(w.unit+1)+', Set '+num(w.set)+'.</p>'+[a,r].map((x,j)=>'<p><b>'+(j?'Recall':'Recognition')+'</b>　'+x.hits+' / '+x.tries+' correct · '+dayText(x.due)+'</p>').join('')+(ex.length?'<h3>From your lessons</h3>'+ex.map(arabic).join(''):'<h3>Example from this set</h3>'+arabic(course[w.set][3]))+(root?'<details><summary>Beyond this lesson · Word family</summary><p>Root　'+root[0]+'<br>'+root[1]+' · Plural　'+root[2]+'<br>'+root[3]+'</p></details>':'')+button('Review Set '+num(w.set),'lesson('+w.set+')'))
}
function listen(i){
try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(words[i].ar);u.lang='ar-SA';u.rate=.82;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))el('afNotice').textContent='Arabic voice unavailable on this device.'};speechSynthesis.speak(u)}catch{el('afNotice').textContent='Arabic audio unavailable.'}
}
function drill(k){
let list=shuffle(visible).slice(0,12).map(i=>k==='flash'?{...vocab(i,false),kind:'flash',prompt:'Recall the meaning before revealing it.'}:vocab(i,k==='recall'))
start(list,'Vocabulary')
}
function reveal(){
let t=run[pos]
const keyboardReveal=el('afbody').querySelector('button:focus-visible')
dlg().querySelector('.afprompt').textContent='Did you remember the meaning?'
el('afbody').innerHTML=arabic(t.a)+'<h2>'+t.b+'</h2>'+button('Still learning','grade(false)')+button('I knew it','grade(true)','go')
if(keyboardReveal)el('afbody').querySelector('button').focus({preventScroll:true})
}
