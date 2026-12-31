const verseRef=(id,v)=>id+':'+(id===2?255:v+1)
function qStats(progress){
 let through=0
 while(through<92&&progress[through])through++
 const sum=list=>list.slice(1,through+1).reduce((a,b)=>a+b,0)
 const count=sum(qIndex.counts)
 return {through,count,percent:(100*count/qIndex.total).toFixed(1),verses:sum(qIndex.first),complete:sum(qIndex.complete)}
}
function qParts(id,v,i,w){
 const vocab=qIndex.passages[verseRef(id,v)][i]
 const key=clean(w)
 const grammar=[]
 if(/^وَ/.test(w)&&!['وَالْعَصْرِ','وَسِعَ','وَقَبَ'].includes(w))grammar.push([7,'The attached وَ joins this to what comes before it.'])
 if(/^(و)?ال/.test(key)&&key!=='الله'&&!/^(الذي|الذين)$/.test(key))grammar.push([9,'The article الـ makes this word definite.'])
 if(key==='له')grammar.push([39,'لَهُ combines “to” with “him”. Here it refers to Allah.'])
 if(key==='لله')grammar.push([24,'لِـ is attached to the name of Allah and expresses belonging.'])
 if(key==='عليهم')grammar.push([51,'The attached هِمْ means “them” after the preposition.'])
 if(key==='العالمين')grammar.push([49,'The ending ـِينَ is a plural ending here. Set 49 introduces the related ـُونَ pattern.'])
 if(key==='الذين')grammar.push([35,'الَّذِينَ means “those who”. Set 35 introduces its singular counterpart الَّذِي.'])
 if(key==='والعصر')grammar.push([7,'Here وَ introduces an oath. Set 07 teaches a different use of وَ meaning “and”.'])
 return {key,vocab,grammar}
}
function qSet(n,label){
 const i=n-1
 return '<div class=qSet><span>'+label+' · Set '+num(i)+' · '+esc(course[i][0])+'</span>'+
 (saved[i]?button('Review set ↗','lesson('+i+')'):allowed(i)?button('Open set ↗','lesson('+i+')'):'<small>Upcoming</small>')+'</div>'
}
function quran(n=activeVerse){
 activeVerse=n
 const [id,name,lines]=chapters[n],stats=qStats(saved)
 const fmt=x=>x.toLocaleString('en-US')
 const counter=(value,title)=>'<div><strong>'+value+'</strong>'+title+'</div>'
 const picker=chapters.map(([id,name],i)=>'<option value="'+i+'" '+(n===i?'selected':'')+'>'+name+' · '+(id===2?'2:255':id)+'</option>').join('')
 const ready=Object.entries(qIndex.ready).filter(([,set])=>set<=stats.through).map(([ref])=>'<a href="https://quran.com/'+ref.replace(":","/")+'" target="_blank" rel="noopener">'+ref+' ↗</a>')
 const coverage='<div class=qCoverage><small>Foundations · Qur’anic vocabulary</small><div class=qStats>'+
 counter(stats.percent+'%','word occurrences linked')+counter(fmt(stats.verses),'verses with a match')+counter(stats.complete,stats.complete===1?'verse fully linked':'verses fully linked')+
 '</div><progress max="'+qIndex.total+'" value="'+stats.count+'" aria-label="Vocabulary coverage"></progress>'+(ready.length?'<div class=qReady>Try reading '+ready.join(' · ')+'</div>':'')+'<details><summary>'+fmt(stats.count)+' of '+fmt(qIndex.total)+' word occurrences · How we count</summary>'+
 '<p>Across 6,236 verses, each written word counts once. We match selected base words from completed sets in course order, including inflected forms. An attached “and” alone does not count. Unmapped words are left out of the matches.</p><p>This measures vocabulary exposure. Meanings can change in context, and even a fully linked verse may contain new grammar. Your personal marks affect the reader only.</p><a href="https://corpus.quran.com/download/" target="_blank" rel="noopener">Quranic Arabic Corpus v0.4 · Kais Dukes ↗</a></details></div>'
 const content=lines.map(([ar,tr,j,tip],v)=>{
  const ref=verseRef(id,v)
  const tokens=ar.split(' ').map((w,i)=>{
   const {key,vocab,grammar}=qParts(id,v,i,w)
   const classes=[vocab&&saved[vocab-1]?'qStudied':'',grammar.some(([s])=>saved[s-1])?'qStructure':'',state.known[key]?'qMarked':''].join(' ')
   return '<button type=button class="meaning '+classes+'" data-gloss="'+esc(tr.split('|')[i])+'" aria-pressed="false" onclick="H.word('+v+','+i+')">'+w+'</button>'
  }).join(' ')
  return '<article class="verseAF qVerse" id="qv'+v+'"><a href="https://quran.com/'+ref.replace(':','/')+'" target="_blank" rel="noopener">'+ref+' · Translation ↗</a><div class=qLine dir=rtl lang=ar>'+tokens+'</div><div id="gl'+v+'" class=qDetail aria-live=polite></div><details><summary>'+(saved[j]?'Studied':'Preview')+' · '+esc(course[j][0])+'</summary><p>'+isolateArabic(tip)+'</p>'+qSet(j+1,'Grammar')+'</details></article>'
 }).join('')
 libraryScreen('quran','<div class=qReader><div class="shelfHeading qNav"><h1>'+name+'</h1><select aria-label="Choose a passage" onchange="H.quran(+this.value)">'+picker+'</select></div>'+
 '<div class=qLayout><div class=qSide><div class=qGuide><small>This passage</small><div id=qSummary></div><div class=qLegend><span class=qStudied>Studied word</span><span class=qStructure>Familiar pattern</span><span>★ Marked familiar</span></div></div>'+
 '<details class=qMore><summary>Qur’an vocabulary · '+stats.percent+'% linked</summary>'+coverage+'</details></div>'+
 '<div class=qVerses><p>Choose a word for its meaning and lesson links.</p>'+content+'</div></div></div>')
 const wide=matchMedia('(min-width: 881px)')
 const more=dlg().querySelector('.qMore')
 more.open=wide.matches
 wide.onchange=e=>{more.open=e.matches}
 dlg().releaseReader=()=>{wide.onchange=null}
 updateReading()
 const tip=document.createElement('div')
 tip.className='qGloss';tip.hidden=true;tip.dir='ltr';tip.lang='en'
 dlg().append(tip)
 const hide=()=>{tip.hidden=true}
 dlg().onscroll=hide
 for(const b of dlg().querySelectorAll('.qLine button')){
  function reveal(){
   tip.textContent=b.dataset.gloss;tip.hidden=false
   const box=dlg().getBoundingClientRect(),r=b.getBoundingClientRect()
   tip.style.left=Math.max(10,Math.min(dlg().clientWidth-tip.offsetWidth-10,r.left-box.left+(r.width-tip.offsetWidth)/2))+'px'
   tip.style.top=(dlg().scrollTop+(r.top-box.top<tip.offsetHeight+70?r.bottom+6:r.top-tip.offsetHeight-6)-box.top)+'px'
  }
  b.onpointerenter=e=>{if(e.pointerType!=='touch')reveal()}
  b.onfocus=()=>{if(b.matches(':focus-visible'))reveal()}
  b.onblur=b.onpointerleave=b.onpointerdown=hide
 }
}
function updateReading(){
 let linked=0,marked=0
 const tokens=dlg().querySelectorAll('.qLine button')
 tokens.forEach(b=>{
  const familiar=!!state.known[clean(b.textContent)]
  b.classList.toggle('qMarked',familiar)
  linked+=Number(b.classList.contains('qStudied'))
  marked+=Number(familiar)
 })
 const lines=chapters[activeVerse][2]
 const patterns=lines.filter(line=>saved[line[2]]).length
 el('qSummary').textContent=linked+' of '+tokens.length+' words linked · '+marked+' marked · '+patterns+' of '+lines.length+' grammar notes studied'
}
function word(v,i,toggle=false){
 const [id,,lines]=chapters[activeVerse], [ar,tr]=lines[v],w=ar.split(' ')[i]
 const {key,vocab,grammar}=qParts(id,v,i,w)
 const detail=el('gl'+v),buttons=el('qv'+v).querySelectorAll('.qLine button')
 const b=buttons[i],wasOpen=b.getAttribute('aria-pressed')==='true'
 dlg().querySelector('.qGloss').hidden=true
 if(toggle){
  state.known[key]=!state.known[key];save();updateReading()
  detail.querySelector('button').textContent=state.known[key]?'Undo familiar':'Mark familiar'
  return
 }
 buttons.forEach(node=>node.setAttribute('aria-pressed','false'))
 if(wasOpen){detail.replaceChildren();return}
 b.setAttribute('aria-pressed','true')
 detail.innerHTML='<div class=qSet><strong><bdi dir=rtl lang=ar>'+w+'</bdi> · '+esc(tr.split('|')[i])+'</strong>'+button(state.known[key]?'Undo familiar':'Mark familiar','word('+v+','+i+',true)')+'</div>'+
 (vocab?qSet(vocab,'Related vocabulary'):'')+grammar.map(([n,copy])=>'<p>'+isolateArabic(copy)+'</p>'+qSet(n,'Related grammar')).join('')+
 (!vocab&&!grammar.length?'<p>No direct Foundations link yet. You can mark this word as familiar.</p>':'')
 if(detail.getBoundingClientRect().bottom>dlg().getBoundingClientRect().bottom)detail.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
}
