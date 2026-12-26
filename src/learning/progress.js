const read=()=>{try{return JSON.parse(acct.store.getItem('halaStudy2'))||{}}catch{return {}}}
const state={cards:{},errors:{},tests:{},stars:{},known:{},rules:{},...read()}
let warning=false
function save(){try{acct.store.setItem('halaStudy2',JSON.stringify(state))}catch{warning=true}}
const today=()=>{let d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
const dayText=d=>d<=today()?'Due now':d===today()+1?'Tomorrow':'In '+(d-today())+' days'
const ids=()=>words.map((w,i)=>i).filter(i=>saved[words[i].set])
const sets=()=>course.map((_,i)=>i).filter(i=>saved[i])
const record=k=>state.cards[k]||{level:0,due:today(),hits:0,tries:0}
const due=k=>record(k).due<=today()
function rate(k,ok){
const r=record(k);r.tries++;r.hits+=+ok
if(!ok){r.level=0;r.due=today();r.missed=true}
else if(due(k)){r.due=today()+[1,3,7,14,30][Math.min(4,r.level)];r.level++;r.missed=false}
state.cards[k]=r;save()
}
function log(set,n,ok,repeat){if(previewing)return
let k='s'+set+'-'+n
evidence(set,k,ok,course[set][6][n][1]);save()
if(!ok){state.errors[k]={set,n};rate('g'+set,false)}
else if(!repeat&&state.errors[k]){delete state.errors[k];save()}
}
