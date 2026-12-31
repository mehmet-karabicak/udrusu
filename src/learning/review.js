const count=()=>({v:ids().filter(i=>due('w'+i)||due('r'+i)),g:priorities().filter(r=>r.when<=today()).map(r=>r.focus),m:Object.keys(state.errors)})
function vocab(i,recall){
const contrasts=ids().filter(j=>clean(words[j].ar)===clean(words[i].ar))
if(recall&&contrasts.length>1)return {...task(words[i].set,'select','Which form means “'+words[i].en+'”?',null,words[i].ar,'The vowel marks distinguish these forms.'),options:shuffle(contrasts.map(j=>words[j].ar)),key:'r'+i,id:i}
const w=words[i],other=shuffle(ids().filter(j=>j!==i&&words[j].en!==w.en)).slice(0,3)
return Object.assign(task(w.set,recall?'recall':'recognize',recall?'Write the Arabic for “'+w.en+'”.':'Choose the English meaning.',recall?null:w.ar,recall?w.ar:w.en,'Set '+num(w.set)+' · '+w.group),{id:i,choices:shuffle([i,...other]),key:(recall?'r':'w')+i})
}
function gram(i){
const lvl=record('g'+i).level,sp=special.find(t=>t.set===i)
let t=sp&&lvl%3===0?{...sp}:production(i,lvl%2)
t.key='g'+i;return t
}
function mistake(k){
let e=state.errors[k]
if(e.task)return {...e.task,err:k}
return {...exerciseTask(e.set,e.n),err:k}
}
function exerciseTask(set,n){
const e={set,n}
const [kind,title,prompt,text,a,why,extra]=course[e.set][6][e.n]
let t=task(e.set,kind==='build'||kind==='type'?'write':'select',prompt,null,text,why)
if(kind==='match')return task(set,'match',prompt,text,a.join('|'),why)
if(kind==='build')t.alternatives=course[e.set][6][e.n][8]
if(kind==='build')t.prompt='Write the Arabic translation. '+prompt.replace(/<\/?span[^>]*>/g,' ').trim()
if(kind==='choice'){const parts=prompt.split('<bdi dir="rtl" lang="ar">');if(parts[1]){t.prompt=parts[0];t.a=parts[1].split('<')[0]}t.options=shuffle(text);t.b=text[a]}
if(kind==='type')t.b=course[e.set][6][e.n][7]||text
if(kind==='pick'){t.a=text;t.options=text.split(' ');t.b=t.options[a[0]]}
return t
}
function start(list,name,n=0,practice=0){
if(!list.length)return review()
practiceTest=practice;run=list;mode=name;pos=0;fail=[];test=n;render()
}
async function practice(k){
 if(['audio','transform','vocal'].includes(k)&&!await acct.authorize(k))return
if(k==='flash')return start(shuffle(ids()).slice(0,12).map(i=>({...vocab(i,false),kind:'flash',prompt:'Recall the meaning before revealing it.'})),'Vocabulary')
if(k==='audio')return start(listeningTasks(),'Listening')
if(k==='transform')return start(shuffle(transformTasks()),'Sentence workshop')
if(k==='vocal')return start(shuffle(vocalTasks()).slice(0,12),'Vowel practice')
let {v,g,m}=count(),list=[]
if(k==='mixed'||k==='errors')list=m.map(mistake)
if(k==='grammar')return start(g.slice(0,12).map(gram),'Grammar review')
if(k==='mixed'){
 const priority=g.slice(0,4).map(gram)
 const rest=shuffle([...list,...g.slice(4).map(gram),...v.map(i=>vocab(i,due('r'+i)&&record('w'+i).level>0))])
 return start(shuffle([...priority,...rest].slice(0,12)),'Mixed review')
}
if(k==='vocab')list.push(...v.map(i=>vocab(i,due('r'+i)&&(!due('w'+i)||record('w'+i).level>0))))
if(k==='write')list=sets().map(i=>production(i,Math.random()<.5?0:1))
if(!list.length)list=special.filter(t=>saved[t.set]&&t.kind===k)
start(shuffle(list).slice(0,12),'Practice')
}
