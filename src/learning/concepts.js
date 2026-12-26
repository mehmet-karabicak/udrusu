// Each set has a primary concept. Individual prompts can test another skill.

const topicOf=set=>topics.findIndex(t=>t.includes(set+1))
function questionTopic(set,title){
 if(/preposition|after فِي|after عَلَى/i.test(title))return topicOf(12)
 if(/adjective|description agree/i.test(title))return topicOf(32)
 if(/iḍāfah|idafah|owner of/i.test(title))return topicOf(16)
 if(/dual ending|dual form/i.test(title))return topicOf(68)
 return topicOf(set)
}
state.concepts??={}
state.days??={}
function dayLog(){
 return state.days[today()]??={answers:0,right:0,sets:0,words:0,topics:{}}
}
function logCompletion(i){
 if(!acct.active||saved[i]||previewing)return
 const day=dayLog()
 day.sets++;day.words+=words.filter(w=>w.set===i).length;save()
}
function evidence(set,id,ok,title='',grammar=true,help=false){
 if(!acct.active)return
 const d=dayLog()
 d.answers++;d.right+=Number(ok)
 const key=questionTopic(set,title)
 if(!grammar||key<0||help&&ok)return
 const result=d.topics[key]??=[0,0]
 result[ok?0:1]++
 const c=state.concepts[key]??={days:0,questions:[],level:0,recent:[],due:today()}
 const fresh=c.last!==today()
 if(fresh)c.days++
 if(!c.questions.includes(id))c.questions.push(id)
 c.questions=c.questions.slice(-24)
 c.last=today();c.lastSet=set
 c.recent=[...c.recent.slice(-11),+ok]
 if(!ok){c.level=0;c.due=today();c.miss=set}
 else if(c.due<=today()&&(fresh||c.miss!=null||c.level===0)){
  c.due=today()+[1,3,7,14,30][Math.min(c.level,4)]
  c.level++;delete c.miss
 }
}
function priorities(){
 return topics.flatMap(([name,...numbers],key)=>{
  const available=numbers.map(n=>n-1).filter(i=>saved[i])
  const c=state.concepts[key]
  if(c&&saved[c.lastSet]&&!available.includes(c.lastSet))available.push(c.lastSet)
  if(!available.length)return []
  const misses=c?.recent.filter(x=>!x).length||0
  const when=c?.due??Math.min(...available.map(i=>record('g'+i).due))
  const focus=available.includes(c?.miss)?c.miss:available[(c?.days||0)%available.length]
  return [{key,focus,name,when,available,priority:(c?.miss!=null?100:0)+misses*4+Math.min(20,today()-when),detail:!c?'Awaiting practice':c.days<2||c.questions.length<3?'Building evidence · '+c.days+(c.days===1?' day':' days'):c.recent.reduce((a,b)=>a+b,0)+' of '+c.recent.length+' recent answers correct · '+c.days+' days'}]
 }).sort((a,b)=>b.priority-a.priority)
}
async function focusPractice(key){
 if(!await acct.authorize('focus'))return
 const entry=priorities().find(t=>t.key===key)
 if(!entry)return
 const pool=[entry.focus,...entry.available.filter(i=>i!==entry.focus)]
 start(pool.flatMap(i=>[production(i,0),production(i,1),...special.filter(t=>t.set===i)]).slice(0,8),entry.name)
}
async function strengths(){
 if(!await acct.authorize('mastery'))return
 const rows=priorities()
 panel('Grammar review','<h1>Grammar progress</h1><p>Recent mistakes come first. An unassisted correct review extends the interval. Vocabulary is scheduled separately.</p>'+rows.map(r=>button('<div><strong>'+r.name+'</strong><br>'+r.detail+'</div><span>'+dayText(r.when)+' ↗</span>','focusPractice('+r.key+')','afrow')).join('')+button('Back to review','review()'))
}
