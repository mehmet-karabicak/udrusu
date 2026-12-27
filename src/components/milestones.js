// The same six divisions drive the course outline, final exam and results.
const divisions=['Foundations','Possession and reference','Description and pronouns','Plurals and agreement','Dual forms and numbers','Reading and case endings']
function rosette(index){
 const count=[8,10,12,6,16,8,16][index%7]
 const shape=['M0 -45L10 -25L0 -10L-10 -25Z','M0 -44Q18 -25 0 -12Q-18 -25 0 -44Z','M0 -44L13 -19L-13 -19Z'][index%3]
 const ring=Array.from({length:count},(_,i)=>'<path transform="rotate('+360*i/count+')" d="'+shape+'"/>').join('')
 return '<svg class=rosette aria-hidden=true viewBox="-52 -52 104 104" fill="none" stroke="currentColor" stroke-width="1.45"><circle r="48"/>'+ring+(index===6?'<circle r="40"/><g transform="scale(.79) rotate(11.25)">'+ring+'</g>':'')+'<path fill="currentColor" stroke="none" d="M0 -16L5 -11L12 -12L11 -5L16 0L11 5L12 12L5 11L0 16L-5 11L-12 12L-11 5L-16 0L-11 -5L-12 -12L-5 -11Z"/><circle r="5" stroke="none" fill="#143b33"/></svg>'
}
function courseMap(side=false){
 const parts=checkpoints.slice()
 if((parts.at(-1)?.end||0)<course.length)parts.push({end:course.length})
 return previewMenu()+parts.map(({end},i)=>{
  const start=checkpoints[i-1]?.end||0,n=i+1
  const done=course.slice(start,end).filter((_,j)=>saved[start+j]).length
  const range=end-start===4?'Lesson '+end/4:'Lessons '+(start/4+1)+'–'+end/4
  const heading=side?'<div class=mapLabel>'+roman[n]+' · '+divisions[i]+'</div>':
   '<div class="mapHeading '+(passed(n)?'earned':'')+'">'+rosette(i)+'<div><small>Part '+roman[n]+' · '+range+'</small><h3>'+divisions[i]+'</h3></div><div class=mapCount>'+(passed(n)?'✓ Passed':done+' / '+(end-start)+' sets')+'</div></div>'
  const rows=outlines.slice(start/4,end/4).map((_,k)=>outline(start/4+k,side)).join('')
  if(side)return '<details class="coursePart"'+(rows.includes('class="current"')?' open':'')+'><summary class="mapLabel">'+roman[n]+' · '+divisions[i]+'</summary>'+rows+'</details>'
  return heading+rows+(checkpoints[i]?checkpoint(n):'')
 }).join('')
}
function graduated(){return complete(6)&&checkpoints.every((_,i)=>passed(i+1))}
function achievementList(){
 const r=records(),time=JSON.parse(acct.store.getItem('halaTime')||'{}')
 const days=new Set(Object.keys(time).filter(d=>time[d]>0).map(d=>Date.parse(d+' GMT')/86400000))
 for(const d of Object.keys(state.days))days.add(+d)
 const milestones=[
  ['First lesson','Finish one lesson',r.lessons,1],
  ['Exam day','Pass a checkpoint',r.passed,1],
  ['Full marks','Score 20/20 on a checkpoint',Math.max(0,...r.tests.map(t=>t.best||0)),20],
  ['Word scholar','Master 100 words',r.mastered,100],
  ['Steady study','Study on 30 different days',days.size,30],
  ['Independent reader','Answer a daily reading correctly',state.readDate!=null?1:0,1],
  ['Madina Book 1','Finish all sets and pass six checkpoints',graduated()?6:Math.min(5,r.passed),6]
 ]
 return milestones.map(([title,goal,value,target],i)=>({title,goal,value,target,earned:value>=target||state.seals?.[i]===true}))
}
function keepSeals(){
 if(!acct.active||previewing)return
 state.seals??={}
 achievementList().forEach((s,i)=>{if(s.value>=s.target)state.seals[i]=true})
}
function collection(){
 const items=achievementList()
 if(items.some((x,i)=>x.earned&&!state.seals?.[i])&&!previewing){keepSeals();save()}
 return '<section class=sealShelf><small>Achievements · '+items.filter(x=>x.earned).length+' of 7</small><h2>My seals</h2><div class=sealGrid>'+items.map((x,i)=>'<div class="'+(x.earned?'earned':'waiting')+'">'+rosette(i)+'<strong>'+x.title+'</strong><span>'+x.goal+'</span><small>'+(x.earned?'✓ Earned':x.value+' / '+x.target)+'</small></div>').join('')+'</div>'+(graduated()?button('Book 1 report & certificate →','graduation()','go'):'')+'</section>'
}
function bookDate(){
 const dates=checkpoints.map((_,i)=>reports(state.tests[i+1]).find(r=>r.marks.filter(Boolean).length>=16)?.date).filter(Boolean)
 return dates.length===6?new Date(Math.max(...dates)).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):''
}
function bookAnalysis(){
 const scores=checkpoints.map((_,i)=>state.tests[i+1].best)
 const areas=priorities().filter(x=>state.concepts[x.key]?.questions.length>=3)
 const steady=areas.filter(x=>state.concepts[x.key].days>=2&&state.concepts[x.key].recent.every(Boolean))
 const strongest=divisions[scores.indexOf(Math.max(...scores.slice(0,5)))]
 return {scores,strong:steady.length?steady.slice(0,3).map(x=>x.name).join(' · '):strongest,
  revisit:areas.filter(x=>state.concepts[x.key].recent.includes(0)).slice(0,3)}
}
function graduation(celebrate=false){
 if(!graduated())return
 if(location.hash==='#profile')location.hash=''
 const {scores,strong,revisit}=bookAnalysis()
 const date=bookDate()
 panel('Book 1 · Completion','<article class="bookHonours'+(celebrate?' celebrateBook':'')+'"><div class=bookMedal>'+rosette(6)+'</div><small>Madina Arabic · Book 1</small><h1>Book 1 complete</h1><p>'+esc(acct.learnerName)+(date?' · '+date:'')+'</p><p>23 lessons · 92 sets · 552 exercises</p><div class=cpActions>'+button('Download certificate','bookPDF(false)','go')+button('Download report','bookPDF(true)')+'</div></article>'+
 '<div class=bookRecord><h2>Academic record</h2><p>Best scores across all attempts</p>'+scores.map((score,i)=>button('<span>'+roman[i+1]+' · '+(i===5?'Final exam':divisions[i])+'</span><strong>'+score+' / 20 ↗</strong>','take('+(i+1)+')','afrow')).join('')+
 (acct.limits.mastery?'<h3>Strengths</h3><p>'+strong+'</p><h3>Prepare for Book 2</h3><p>Book 2 is not available yet. '+(revisit.length?'Start with these topics from your recent mistakes.':'Keep your vocabulary fresh with a mixed review and a daily reading.')+'</p>'+
 revisit.map(r=>button(r.name+' ↗','focusPractice('+r.key+')')).join(''):button('Grammar progress','strengths()'))+button('Open review →','review()')+button('Daily reading →','readToday()')+'</div>',true)
 if(celebrate)cue('complete')
}
async function bookPDF(report){
 if(report&&!await acct.authorize('exports'))return
 if(!graduated())return
 try{
  const stamp=new Image(),medal=new Image()
  stamp.src='/favicon.svg?v=kufic02m'
  const svg=rosette(6).replace('<svg class=rosette aria-hidden=true','<svg xmlns="http://www.w3.org/2000/svg" width="520" height="520"').replaceAll('currentColor','#ae8131')
  medal.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
  await Promise.all([stamp.decode(),medal.decode(),document.fonts.ready])
  const c=document.createElement('canvas');c.width=1785;c.height=2526
  const g=c.getContext('2d');g.scale(3,3)
  const ink='#102d28',gold='#926920'
  function text(value,y,size,color=ink,x=297.5,align='center',max=470){
   g.font=size+'px '+(size>=22?'Newsreader,Georgia,Amiri':'"Source Sans 3",Amiri,Arial')
   g.fillStyle=color;g.textAlign=align;g.fillText(value,x,y,max)
  }
  g.fillStyle='#faf6eb';g.fillRect(0,0,595,842);g.strokeStyle=gold
  for(const d of [20,25])g.strokeRect(d,d,595-d*2,842-d*2)
  g.fillStyle=ink;g.fillRect(26,26,543,86);g.drawImage(stamp,212,48,40,40)
  text('udrusu',82,36,'#f7d386',260,'left')
  const date=bookDate()
  if(!report){
   g.drawImage(medal,219,152,157,157)
   text('MADINA ARABIC   /   BOOK 1',347,15,gold)
   text('Certificate of completion',405,40)
   text('Awarded to',458,18)
   text(acct.learnerName,516,42,gold)
   text('for completing all 23 lessons and 92 practice sets',576,19)
   text('and passing all six assessments in Madina Arabic Book 1.',606,19)
   if(date)text(date,684,19)
  }else{
   const {scores,strong,revisit}=bookAnalysis()
   text('Madina Book 1 · Academic record',177,30)
   text(acct.learnerName,220,26,gold)
   text('23 lessons   ·   92 sets   ·   552 exercises',255,17)
   text('BEST SCORES',306,14,gold,58,'left')
   scores.forEach((score,i)=>{
    text(roman[i+1]+'   '+(i===5?'Final exam':divisions[i]),343+i*36,18,ink,58,'left',375)
    text(score+' / 20',343+i*36,18,ink,537,'right')
   })
   text('STRENGTHS',565,14,gold);text(strong,595,18)
   text('SUGGESTED REVISION',645,14,gold)
   text(revisit.map(r=>r.name).join(' · ')||'Continue mixed review and daily reading.',675,18)
   if(date)text(date,730,16)
  }
  text('Issued by udrusu   ·   udrusu.com',785,16,gold)
  const a=document.createElement('a');a.download='Udrusu-Book-1-'+(report?'Report':'Certificate')+'.pdf'
  a.href=URL.createObjectURL(pdfPage(c));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }catch{el('afNotice').textContent='Could not generate the PDF. Please try again.'}
}
