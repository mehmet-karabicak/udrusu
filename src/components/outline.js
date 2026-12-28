let started={}
try{started=JSON.parse(acct.store.getItem('halaMadinaB1L1Started'))||{}}catch{}
function allowed(i){return !H.blocked(i)&&Number.isInteger(i)&&i>=0&&i<course.length&&course.slice(0,i).every((_,j)=>saved[j])}
let previewing=false
function previewMenu(){
 if(!acct.admin)return ''
 return '<label class=previewMenu>Admin preview<select aria-label="Preview any set" onchange="grammar.begin(Number(this.value),true)"><option value="" disabled selected>Jump to any set…</option>'+course.map((x,i)=>'<option value="'+i+'">'+num(i)+' · '+x[0]+'</option>').join('')+'</select></label>'
}
function outline(j,side=false){
const start=j*4,ids=[start,start+1,start+2,start+3],done=ids.filter(i=>saved[i]).length
const status=done===4?'Complete':done||ids.some(i=>started[i])?'In progress':'Not started'
const sign='<span class="seal lessonStamp" data-lesson="'+j+'" style="--filled:'+done*25+'%" role="img" aria-label="'+status+'" title="'+status+'"></span>'
const first=course.findIndex((_,i)=>!saved[i])
const title=side?'Lesson '+(j+1):'<span class=lessonname><small>Lesson '+(j+1)+'</small>'+outlines[j][0]+'</span>'
const open=side?expanded[j]:Math.floor(first/4)===j
return '<details class=module '+(open?'open':'')+'><summary '+(side?'onclick="grammar.fold('+j+',this)"':'')+'>'+sign+title+'<span class=count>'+(side?'':status+' · ')+done+'/4</span></summary>'+ids.map(i=>{
const peek=acct.admin&&(previewing||!allowed(i)),locked=!peek&&!allowed(i)
return '<button '+(locked&&H.blocked(i)?'disabled title="Pass Checkpoint '+(H.roman[H.gate(i)])+' first"':locked?'disabled title="Finish Set '+num(first)+' first"':'onclick="grammar.begin('+i+(peek?',true':'')+')"')+' class="'+(side&&lesson===i?'current':'')+'"><span>'+num(i)+'</span>'+course[i][0]+(locked?'<span class=lock aria-label="Locked"></span>':peek?' · Preview':saved[i]?'<i class="setComplete" role="img" aria-label="Completed" title="Completed"></i>':i===first?' →':'')+'</button>'
}).join('')+'</details>'
}

function bank(set){H.bank(true,set)}
