let expanded=outlines.map(()=>false),past=[],cursor=0
function remember(){
 const section=el('desk').querySelector('section')
 if(!section)return
 const copy=section.cloneNode(true)
 copy.querySelector('footer').remove()
 if(q[0]==='type')copy.querySelector('input').value=el('entry').value
 copy.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'))
 past.push(copy)
}
function browse(delta){
 const desk=el('desk'),live=desk.querySelector('section')
 desk.querySelector('.archive')?.remove()
 cursor=Math.max(0,Math.min(past.length,cursor+delta))
 live.hidden=cursor<past.length
 desk.scrollTo({top:0,behavior:'instant'})
 if(live.hidden){
 const copy=past[cursor].cloneNode(true)
 copy.className='archive'
 const footer=document.createElement('footer')
 footer.innerHTML=(cursor?btn('← Back','browse(-1)'):'<span>Previous answer</span>')+btn(cursor===past.length-1?'Return to exercise →':'Next →','browse(1)','go')
 copy.append(footer);desk.append(copy);
 }
 window.scrollTo(0,0)
}
const el=id=>document.getElementById(id),key='halaMadinaB1L1',num=n=>String(n+1).padStart(2,'0')
let saved={},lesson,queue,q,picks,items,checked,correct,score,attempts
try{saved=JSON.parse(acct.store.getItem(key))||{}}catch{}
const btn=(label,action,cls='')=>'<button class="'+cls+'" onclick="grammar.'+action+'">'+label+'</button>'
