function reports(c){return c?.report?[...c.history||[],c.report]:[]}
function reportDate(r){return new Date(r.date).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}
function previousResults(n){
 const c=state.tests[n]
 if(!c)return ''
 const list=reports(c)
 const rows=list.map((r,i)=>{
  const score=r.marks.filter(Boolean).length
  return button('<span>Attempt '+(c.tries-list.length+i+1)+' · '+reportDate(r)+'</span><strong>'+score+'/20 · '+(score>=16?'Passed':'Try again')+' ↗</strong>','lastReport('+n+','+i+')','cpResultRow')
 }).reverse().join('')
 return '<section class=cpPast><h2>Previous results</h2><p>Best '+c.best+'/20 · '+c.tries+(c.tries===1?' attempt':' attempts')+'</p>'+rows+'</section>'
}
function lastReport(n,index=-1){
 const list=reports(state.tests[n])
 if(index<0)index=list.length-1
 if(list[index])reportCard(n,index)
 else take(n)
}
// A single high-resolution page preserves browser shaping for Arabic and mixed-script names.
function pdfPage(input){
 const pages=Array.isArray(input)?input:[input]
 const chunks=[],offsets=[0]
 let size=0
 function put(data){chunks.push(data);size+=data.length}
 function obj(id,body){offsets[id]=size;put(id+' 0 obj\n'+body+'\nendobj\n')}
 put('%PDF-1.4\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 obj(2,'<< /Type /Pages /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] /Count '+pages.length+' >>')
 pages.forEach((canvas,i)=>{
  const base=3+i*3
  obj(base,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Sheet '+(base+2)+' 0 R >> >> /Contents '+(base+1)+' 0 R >>')
  const draw='q 595 0 0 842 0 0 cm /Sheet Do Q'
  obj(base+1,'<< /Length '+draw.length+' >>\nstream\n'+draw+'\nendstream')
  const bytes=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.96).split(',')[1]),c=>c.charCodeAt(0))
  offsets[base+2]=size
  put((base+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+canvas.width+' /Height '+canvas.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n')
  put(bytes);put('\nendstream\nendobj\n')
 })
 const start=size
 put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
 for(const offset of offsets.slice(1))put(String(offset).padStart(10,'0')+' 00000 n \n')
 put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n')
 return new Blob(chunks,{type:'application/pdf'})
}
async function reportPDF(n,index){
 const stamp=new Image()
 stamp.src=document.querySelector('link[rel=icon][type="image/svg+xml"]').href
 await Promise.all([stamp.decode(),document.fonts.ready])
 const c=state.tests[n],list=reports(c),r=list[index],attempt=c.tries-list.length+index+1
 const score=r.marks.filter(Boolean).length
 const canvas=document.createElement('canvas')
 canvas.width=1785;canvas.height=2526
 const ctx=canvas.getContext('2d'),ink=exportInk('2b1e2c'),gold='#eacb84',muted=exportInk('644567')
 ctx.scale(3,3)
 function text(value,x,y,size,color=ink,font='Arial',align='left',width=495){
  ctx.fillStyle=color;ctx.textAlign=align;ctx.font=size+'px '+font;ctx.fillText(value,x,y,width)
 }
 function rule(y){ctx.fillStyle='#d7c7a3';ctx.fillRect(44,y,507,1)}
 ctx.fillStyle='#fbf7ef';ctx.fillRect(0,0,595,842)
 ctx.fillStyle=ink;ctx.fillRect(0,0,595,100)
 ctx.drawImage(stamp,41,30,40,40)
 text('udrusu',88,62,34,gold,'Newsreader, Georgia')
 text('UDRUSU FOUNDATIONS   /   CHECKPOINT '+n,551,55,11,'#fffbee','Arial','right')
 text('REPORT CARD',44,149,11,muted)
 text(checkpoints[n-1].title,44,195,33,ink,'Newsreader, Georgia')
 text(acct.learnerName,44,225,15,ink,'Arial','left',360)
 text(reportDate(r),551,225,13,muted,'Arial','right')
 rule(245)
 text(score+' / 20',44,311,46,ink,'Newsreader, Georgia')
 text(score*5+'%',225,306,21,muted)
 text(score>=16?'Passed':'Try again',551,306,24,ink,'Newsreader, Georgia','right')
 rule(337)
 const combined=n===6&&r.sets.some(i=>i<80),span=combined?16:4
 text(combined?'PART':'LESSON',44,371,11,muted);text('ANSWERS',318,371,11,muted);text('SCORE',551,371,11,muted,'Arial','right')
 const units=[...new Set(r.sets.map(i=>Math.floor(i/span)))].sort((a,b)=>a-b)
 units.forEach((unit,j)=>{
  const marks=r.marks.filter((_,i)=>Math.floor(r.sets[i]/span)===unit),y=combined?410+j*46:420+j*72
  rule(y-(combined?21:32))
  text((combined?'Part ':'Lesson ')+(unit+1),44,y-4,11,muted)
  text(combined?divisions[unit]:outlines[unit][0],44,y+17,16,ink,'Newsreader, Georgia, Amiri','left',255)
  marks.forEach((ok,k)=>{
   const x=326+k* Math.min(22,155/marks.length)
   ctx.fillStyle=ok?'#226553':'#994535';ctx.beginPath();ctx.arc(x,y+3,8,0,Math.PI*2);ctx.fill()
   ctx.strokeStyle='white';ctx.lineWidth=1.35;ctx.beginPath()
   if(ok){ctx.moveTo(x-4,y+3);ctx.lineTo(x-1,y+6);ctx.lineTo(x+4,y)}
   else{ctx.moveTo(x-3,y);ctx.lineTo(x+3,y+6);ctx.moveTo(x+3,y);ctx.lineTo(x-3,y+6)}
   ctx.stroke()
  })
  text(marks.filter(Boolean).length+' / '+marks.length,551,y+8,14,ink,'Arial','right')
 })
 rule(676)
 text('Attempt '+attempt+'     ·     Best '+c.best+'/20     ·     Pass 16/20',297.5,708,14,muted,'Arial','center')
 rule(734)
 text('udrusu.com',297.5,793,16,ink,'Newsreader, Georgia','center')
 return new File([pdfPage(canvas)],'Udrusu-Checkpoint-'+n+'-Attempt-'+attempt+'.pdf',{type:'application/pdf'})
}
async function shareReport(n,index){
 if(!await acct.authorize('exports'))return
 let file
 try{file=await reportPDF(n,index)}
 catch{el('afNotice').textContent='Could not create the PDF. Please try again.';return}
 if(navigator.share&&navigator.canShare?.({files:[file]})){
  try{await navigator.share({files:[file],title:'Udrusu · Checkpoint '+n});return}
  catch(e){if(e.name==='AbortError')return}
 }
 const link=document.createElement('a')
 link.download=file.name;link.href=URL.createObjectURL(file)
 document.body.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}

function reportCard(n,index){
 const c=state.tests[n],list=reports(c),r=list[index],marks=r.marks,right=marks.filter(Boolean).length,passedNow=right>=16
 const practice=index===list.length-1&&c.failed.length
 const sections=[...new Set(r.sets.map(i=>Math.floor(i/4)))].sort((a,b)=>a-b)
 const rows=sections.map(unit=>{
  const questions=r.sets.map((set,i)=>Math.floor(set/4)===unit?i:-1).filter(i=>i>=0)
  const earned=questions.filter(i=>marks[i]).length
  return '<tr><th scope=row><small>Lesson '+(unit+1)+'</small><br>'+esc(outlines[unit][0])+'</th><td>'+questions.map(i=>'<span class="cpDot '+(marks[i]?'hit':'miss')+'" aria-hidden=true>'+(marks[i]?'✓':'×')+'</span>').join('')+'</td><td>'+earned+' / '+questions.length+'</td></tr>'
 }).join('')
 const message=passedNow?(checkpoints[n-1].end===course.length?'You’ve completed Part '+roman[n]+'.':n===1?'You’ve completed the first part of Foundations.':'You can continue to Lesson '+(checkpoints[n-1].end/4+1)+'.'):'You need '+(16-right)+' more correct '+(right===15?'answer':'answers')+' to pass.'
 panel('Checkpoint '+n+' · Results','<article class=cpCard><small>Foundations · Checkpoint '+n+' · Report card</small><div class=cpByline>'+esc(acct.learnerName)+'　 ·　 '+reportDate(r)+'</div><h1>'+checkpoints[n-1].title+'</h1><div class=cpScore><div><strong>'+right+' / 20</strong>　'+right*5+'%</div><b>'+(passedNow?'Passed':'Try again')+'</b></div><p>'+message+'</p><table><thead><tr><th>Lesson</th><th>Answers</th><th>Score</th></tr></thead><tbody>'+rows+'</tbody></table><p>Attempt '+(c.tries-list.length+index+1)+' · Best '+c.best+'/20 · Pass 16/20</p></article><div class=cpActions>'+button('Share PDF','shareReport('+n+','+index+')','go')+(practice?button('Practise mistakes','repair('+n+')'):'')+(n===6&&graduated()?button('View completion record','graduation()'):'')+button('Checkpoint details','take('+n+')')+'</div>',true)
}





function repair(n){start(state.tests[n].failed,'Targeted practice',0,n)}
