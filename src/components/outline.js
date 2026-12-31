let started={}
try{started=JSON.parse(acct.store.getItem('halaMadinaB1L1Started'))||{}}catch{}
function allowed(i){return !H.blocked(i)&&Number.isInteger(i)&&i>=0&&i<course.length&&course.slice(0,i).every((_,j)=>j<acct.placed||saved[j])}
let previewing=false
function previewMenu(){
 if(!acct.admin)return ''
 return '<label class=previewMenu>Admin preview<select aria-label="Preview any set" onchange="grammar.begin(Number(this.value),true)"><option value="" disabled selected>Jump to any set…</option>'+course.map((x,i)=>'<option value="'+i+'">'+num(i)+' · '+x[0]+'</option>').join('')+'</select></label>'
}
const pendingDashboardStamps=new Map()
function dashboardProgress(j,done,status,sign){
 if(done===4){
  if(pendingDashboardStamps.has(j))requestAnimationFrame(()=>{
   const stamp=document.querySelector('#topics .lessonStamp[data-lesson="'+j+'"]')
   if(!stamp||!pendingDashboardStamps.has(j))return
   pendingDashboardStamps.get(j)?.disconnect()
   const observer=new IntersectionObserver(entries=>{
    if(!entries.some(e=>e.isIntersecting))return
    observer.disconnect()
    if(pendingDashboardStamps.delete(j))stamp.classList.add('justEarned')
   })
   pendingDashboardStamps.set(j,observer)
   observer.observe(stamp)
  })
  return sign
 }
 if(status==='Not started')return ''
 return lessonSegments(done)
}
function lessonSegments(done){
 return '<span class=lessonSegments aria-hidden=true>'+Array.from({length:4},(_,i)=>'<i'+(i<done?' class=filled':'')+'></i>').join('')+'</span>'
}
function outline(j,side=false){
const start=j*4,ids=[start,start+1,start+2,start+3],done=ids.filter(i=>saved[i]).length
const placed=start<acct.placed&&done<4
const status=done===4?'Complete':done||ids.some(i=>started[i])?'In progress':'Not started'
const sign='<span class="seal lessonStamp" data-lesson="'+j+'" style="--filled:'+done*25+'%" role="img" aria-label="'+status+'" title="'+status+'"></span>'
const first=course.findIndex((_,i)=>!(i<acct.placed)&&!saved[i])
const title=side?'Lesson '+(j+1):'<span class=lessonname><small>Lesson '+(j+1)+'</small>'+outlines[j][0]+'</span>'
const open=side?expanded[j]:Math.floor(first/4)===j
return '<details class=module '+(open?'open':'')+'><summary '+(side?'onclick="grammar.fold('+j+',this)"':'')+'>'+title+'<span class=count>'+(placed?'<span class=placedBadge>◇ Placed out</span>':(side?(done===4?sign:done?lessonSegments(done):''):dashboardProgress(j,done,status,sign)+'<span class=mapReader>'+status+' · </span>')+done+'/4')+'</span></summary>'+ids.map(i=>{
const peek=acct.admin&&(previewing||!allowed(i)),locked=!peek&&!allowed(i)
return '<button '+(locked&&H.blocked(i)?'disabled title="Pass Checkpoint '+(H.roman[H.gate(i)])+' first"':locked?'disabled title="Finish Set '+num(first)+' first"':'onclick="grammar.begin('+i+(peek?',true':'')+')"')+' class="'+(side&&lesson===i?'current':'')+'"><span>'+num(i)+'</span>'+course[i][0]+(locked?'<span class=lock aria-label="Locked"></span>':peek?' · Preview':saved[i]?'<i class="setComplete" role="img" aria-label="Completed" title="Completed"></i>':i===first?' →':'')+'</button>'
}).join('')+'</details>'
}

function bank(set){H.bank(true,set)}
