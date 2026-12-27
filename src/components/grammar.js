let queryG='',topicG='',unitG=''
function library(reset=true){
if(reset){pageNumbers.grammar=0;queryG=topicG=unitG=''}
const have=sets(),groups=[...new Set(have.map(i=>guides[i][0]))].sort()
libraryScreen('grammar',shelfHeading('Grammar library',have.length+' of '+course.length+' notes')+(have.length?'<div class=shelfFilters><input type=search id=gfind dir=auto placeholder="Search English or Arabic" aria-label="Search grammar" value="'+esc(queryG)+'" oninput="H.searchG()"><div class=afkeys>'+selectList('Topic',[['','All topics'],...groups.map(t=>[t,t])],topicG).replace('H.filterBank()','H.searchG()')+selectList('Unit',[['','All lessons'],...outlines.map((o,i)=>[i,'Lesson '+(i+1)])],unitG).replace('H.filterBank()','H.searchG()')+'</div></div><div id=glist></div>':'<h2>Your first note</h2><p>After Set 01, you’ll find an explanation of هَذَا and how two words can make a complete sentence.</p>'+button('Open Set 01','lesson(0)','go')))
if(have.length)searchG(false)
}
function searchG(reset=true){
queryG=el('gfind').value;topicG=el('Topic').value;unitG=el('Unit').value
const norm=x=>clean(x).normalize('NFD').replace(/[\u0300-\u036f\u0640\u0653-\u0655ʿʾ’]/g,'').replace(/idafa(h)?/g,'idafah')
let matches=sets().filter(i=>(!topicG||guides[i][0]===topicG)&&(!unitG||Math.floor(i/4)==unitG)&&norm([...guides[i],...course[i].slice(0,6),extracts[i]?.[1]].join(' ')).includes(norm(queryG)))
el('glist').innerHTML=matches.map(i=>button('<div><small>Lesson '+(1+Math.floor(i/4))+' · Set '+num(i)+' · '+guides[i][0]+'</small><br><strong>'+guides[i][1]+'</strong></div>›','note('+i+')','afrow')).join('')||'<p>No matching notes yet. Only completed sets appear here.</p>'
 paginateShelf('grammar',null,reset)
}
function note(i){
if(!saved[i])return library()
libraryScreen('grammar/'+i,button('← All notes','library(false)')+'<div class=gpage><h2>'+guides[i][1]+'</h2>'+notes(i,course[i])+askBox(i)+journalAction(i,'rule','Save rule or selection')+'<div class=pitfall><strong>Common mix-up</strong><br>'+guides[i][4]+'</div>'+button('Practise this rule →','train('+i+')','go')+usage(i,true)+(extracts[i]?journalAction(i,'source','Save excerpt'):'')+'</div>')
const tokens=el('studio').querySelectorAll('.citation .meaning')
tokens.forEach(b=>{
 const explain=()=>{
 tokens.forEach(item=>item.classList.toggle('activeWord',item===b))
 el('gmeaning').textContent=b.dataset.gloss
 }
 b.onclick=b.onfocus=b.onmouseenter=explain
})
}
function train(i){
if(!saved[i])return
const list=[production(i,0),production(i,1),...special.filter(t=>t.set===i),...gapPractice.filter(t=>t.set===i)]
start(shuffle(list),'Grammar · Set '+num(i))
}
