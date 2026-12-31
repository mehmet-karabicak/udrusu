state.journal??={}
const noteKey=(set,kind)=>set+'-'+kind
function journalAction(set,kind,label){
 if(!acct.active||previewing)return ''
 const key=noteKey(set,kind)
 return '<button type=button class=saveEntry data-entry="'+key+'" onclick="H.pin(this)">'+(state.journal[key]?'✓ Saved':'＋ '+label)+'</button>'
}
function restoreHighlight(set){
 const text=state.journal[set+'-rule']?.highlight
 if(text)for(const block of el('desk').querySelectorAll('.explanation'))paintHighlight(block,decodeURIComponent(text))
}
// Keep the selected range when the save control receives pointer focus.
document.addEventListener('mousedown',e=>{
 if(e.target.closest('[data-entry$="-rule"]'))e.preventDefault()
})
function pin(node){
 const key=node.dataset.entry
 if(!acct.active||!key)return

 if(!state.journal[key]&&acct.limits.notes!==null&&(Object.keys(state.journal).length+storyNoteCount())>=acct.limits.notes)return acct.premium()
 const selection=window.getSelection()
 const anchor=selection?.anchorNode
 const block=(anchor?.nodeType===1?anchor:anchor?.parentElement)?.closest('.explanation')
 const text=key.endsWith('-rule')&&block&&block.contains(selection.focusNode)?selection.toString().trim().slice(0,600):''
 if(state.journal[key]&&!text)return journal(Math.floor(parseInt(key)/4),key)
 state.journal[key]={note:state.journal[key]?.note||'',highlight:encodeURIComponent(text.toWellFormed()),at:Date.now()}
 save()
 node.textContent='✓ Saved'
 if(text){clearMarks(block.closest('section,.gpage'));paintHighlight(block,text)}
}
function clearMarks(root){
 for(const mark of root?.querySelectorAll('.explanation mark')||[])mark.replaceWith(document.createTextNode(mark.textContent))
}
function paintHighlight(block,text){
 if(!text||block.querySelector('mark'))return
 const index=block.textContent.indexOf(text)
 if(index<0)return
 const tree=document.createTreeWalker(block,NodeFilter.SHOW_TEXT)
 const ranges=[]
 let pos=0
 while(tree.nextNode()){
  const node=tree.currentNode,end=pos+node.length
  if(end>index&&pos<index+text.length)ranges.push([node,Math.max(0,index-pos),Math.min(node.length,index+text.length-pos)])
  pos=end
 }
 for(const [node,a,b] of ranges){
  const range=document.createRange()
  range.setStart(node,a);range.setEnd(node,b);range.surroundContents(document.createElement('mark'))
 }
}
function journalData(key){
 const [s,kind]=key.split('-'),set=Number(s),c=course[set],entry=state.journal[key]
 const title='Lesson '+(1+Math.floor(set/4))+' · Set '+num(set)+' · '+c[0]
 let ar=c[3],body=c[4],label='Example',url='',question=null
 if(kind==='source'){
  const [ref,a,en]=extracts[set]
  ;[label,url]=citationFor(ref);ar=a;body=en
 }else if(kind==='rule'){
  ar='';label='Grammar';body=decodeURIComponent(entry.highlight)||c[2]+'\n\n'+c[5]
 }else if(kind.startsWith('q')){
  question=Number(kind.slice(1))
  const exercise=c[6][question]
  label='Exercise '+(question+1)+' · '+exercise[1]
  ar=''
  const tmp=document.createElement('div')
  tmp.innerHTML=exercise[2];body=tmp.textContent
 }
 const extra=kind==='source'&&typeof companionCitations!=='undefined'&&companionCitations[set]
 const base={label,url,ar,body}
 const passages=extra?(extra.first?[extra,base]:[base,extra]):null
 return {passages,title,set,kind,ar,body,label,url,question,note:decodeURIComponent(entry.note)}
}
function entriesFor(unit){
 return Object.keys(state.journal).filter(k=>unit<0||Math.floor(parseInt(k)/4)===unit).sort((a,b)=>parseInt(a)-parseInt(b)||state.journal[a].at-state.journal[b].at)
}
let notebookLesson=-1
function journal(unit=-1,focus=''){
 if(unit!==notebookLesson)pageNumbers.notebook=0
 notebookLesson=unit
 const rows=entriesFor(unit)
 const choices=[...new Set(entriesFor(-1).map(k=>Math.floor(parseInt(k)/4)))]
 const picker='<select aria-label="Filter by lesson" onchange="H.journal(+this.value)"><option value="-1">All lessons</option>'+choices.map(n=>'<option value="'+n+'" '+(unit===n?'selected':'')+'>Lesson '+(n+1)+'</option>').join('')+'</select>'
 const content=rows.map(k=>{
  const {passages,title,set,ar,body,label,url,question,note,kind}=journalData(k)
  const citation=({label,url})=>url?'<a target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(label)+' ↗</a>':esc(label)
  const fullRule=kind==='rule'&&!state.journal[k].highlight&&typeof savedLessonRule==='function'
  return '<article id="entry-'+k+'" class="journalEntry'+(fullRule?' savedRule':'')+'"><small>'+esc(title)+'</small>'+(passages?passages.map(p=>'<h3>'+citation(p)+'</h3>'+arabic(esc(p.ar))+'<p>'+isolateArabic(esc(p.body))+'</p>').join('<hr>'):'<h3>'+citation({label,url})+'</h3>'+
  (ar?arabic(esc(ar)):'')+(fullRule?savedLessonRule(set):'<p>'+(kind==='rule'&&state.journal[k].highlight?'<mark>'+esc(body)+'</mark>':isolateArabic(esc(body)))+'</p>'))+
  '<details '+(note||focus===k?'open':'')+'><summary>'+(note?'Personal note':'Add a note')+'</summary><textarea data-note="'+k+'" maxlength=1200 dir=auto aria-label="Personal note" placeholder="Add a personal note…">'+esc(note)+'</textarea></details><div class=journalActions>'+
  (question===null?button('Open set ↗','lesson('+set+')'):button('Try again →','redo('+set+','+question+')'))+
  '<button type=button data-remove="'+k+'">Remove</button></div></article>'
 }).join('')
 const total=entriesFor(-1).length+storyNoteCount()
 libraryScreen('notebook',shelfHeading('My notebook',total+(acct.limits.notes===null?'':' of '+acct.limits.notes)+' entries')+
 '<div class="journalActions shelfTools"><input type=search dir=auto aria-label="Search notebook" placeholder="Search saved entries">'+picker+(rows.length?button('Download PDF','exportNotes('+unit+')','go'):'')+'</div>'+
  (acct.limits.notes!==null&&total>=acct.limits.notes?'<p>Free notebook limit reached. <button onclick="acct.premium()">Explore Premium ↗</button></p>':'')+
 (unit<0?storyNotes():'')+'<div class=journalGrid>'+(content||storyNoteCount()&&unit<0&&' '||'<p>Save an example, a grammar explanation or an excerpt from a lesson. You can also save individual exercises here to try again.</p>')+'</div><p id=noEntries hidden>No matching entries in this lesson.</p>')
 paginateShelf('notebook',el('entry-'+focus))
 const find=dlg().querySelector('.shelfTools input')
 find.oninput=()=>{
  const q=clean(find.value.trim())
  for(const article of dlg().querySelectorAll('.journalEntry')){
   article.classList.toggle('filteredOut',!clean(article.textContent+' '+(article.querySelector('textarea')?.value||'')).includes(q))
  }
  paginateShelf('notebook',null,true)
  el('noEntries').hidden=!total||!!dlg().querySelector('.journalEntry:not(.filteredOut)')
 }
 for(const box of dlg().querySelectorAll('[data-note]'))box.oninput=()=>{
  box.closest('details').querySelector('summary').textContent=box.value?'Personal note':'Add a note'
  state.journal[box.dataset.note].note=encodeURIComponent(box.value.toWellFormed());save()
 }
 for(const b of dlg().querySelectorAll('[data-remove]'))b.onclick=()=>{
  if(!confirm('Remove this entry and its personal note?'))return
  delete state.journal[b.dataset.remove];save()
  if(b.dataset.remove===lesson+'-rule')clearMarks(el('desk'))
  document.querySelectorAll('[data-entry="'+b.dataset.remove+'"]').forEach(x=>x.textContent='＋ Save')
  journal(entriesFor(unit).length?unit:-1)
 }
 if(focus)el('entry-'+focus)?.scrollIntoView({block:'center'})
}
function redo(set,n){
 const t=exerciseTask(set,n)
 start([t],'Notebook practice')
}
function exportInk(hex){
 return getComputedStyle(document.documentElement).getPropertyValue('--study-'+hex).trim()||'#'+hex
}
async function exportNotes(unit){
 if(!await acct.authorize('exports'))return
 try{
 const pages=[],stamp=new Image()
 stamp.src='/favicon.svg?v=kufic02n'
 await Promise.all([stamp.decode(),document.fonts.ready])
 let ctx,y
 function page(){
  const canvas=document.createElement('canvas')
  canvas.width=1190;canvas.height=1684;ctx=canvas.getContext('2d');ctx.scale(2,2)
  ctx.fillStyle='#fbf7ef';ctx.fillRect(0,0,595,842)
  ctx.fillStyle=exportInk('302033');ctx.fillRect(0,0,595,80)
  ctx.drawImage(stamp,36,21,36,36)
  ctx.fillStyle='#e9c784';ctx.font='30px Newsreader,Georgia';ctx.fillText('udrusu',80,51)
  ctx.fillStyle='#fbf7ef';ctx.font='15px Arial';ctx.fillText('MY NOTEBOOK',435,44)
  ctx.fillStyle=exportInk('6c4a70');ctx.font='12px Arial';ctx.fillText(acct.learnerName,40,814,410);ctx.fillText('Page '+(pages.length+1),500,814)
  pages.push(canvas);y=110
 }
 function line(text,size=15,color=exportInk('302033'),rtl=false){
  const font=size+'px '+(rtl?'Amiri':'"Source Sans 3", Amiri, Arial')
  ctx.font=font
  let current=''
  function flush(){
   const height=rtl?size*2:size*1.65
   if(y+height>790)page()
   ctx.font=font;ctx.direction=rtl?'rtl':'ltr';ctx.textAlign=rtl?'right':'left';ctx.fillStyle=color
   ctx.fillText(current,rtl?554:41,y+size,512);y+=height;current=''
  }
  for(const word of text.split(/\s+/)){
   if(current&&ctx.measureText(current+' '+word).width>510)flush()
   if(ctx.measureText(word).width>510){
    for(const ch of word){if(ctx.measureText(current+ch).width>510)flush();current+=ch}
   }else current+=(current?' ':'')+word
  }
  if(current)flush()
 }
 page()
 for(const key of entriesFor(unit)){
  const r=journalData(key)
  if(y>(r.passages?460:650))page()
  line(r.title,13,'#83612f')
  for(const p of r.passages||[r]){
   if(y>650)page()
   line(p.label,18)
   if(p.ar)line(p.ar,24,exportInk('302033'),true)
   if(r.kind==='rule'){
    for(const part of p.body.split(/\r?\n/)){
     if(!part.trim()){y+=8;continue}
     if(!state.journal[key].highlight&&['A note on pronunciation','For later'].includes(part.trim())){
      if(y+56>790)page()
      line(part,17,'#83612f')
     }else line(part)
    }
   }else line(p.body)
   if(p.url){line(p.url,12,exportInk('6c4a70'));y+=8}
  }
  if(r.note){line('Personal note',13,'#83612f');for(const p of r.note.split('\n'))line(p,15,exportInk('3e2b40'),/^[\s]*[ء-ي]/.test(p))}
  y+=12;ctx.fillStyle='#d6c9ac';ctx.fillRect(41,y,513,1);y+=16
 }
 const link=document.createElement('a')
 link.href=URL.createObjectURL(pdfPage(pages));link.download='Udrusu-Notebook.pdf';link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 }catch{el('afNotice').textContent='Could not export the notebook. Try a single lesson.'}
}
