// Day numbers represent local calendar dates, even across daylight-saving changes.
export function weekSummary(start,days,time){
 const rows=Array.from({length:7},(_,i)=>{
  const date=new Date((start+i)*86400000)
  const key=date.toUTCString().slice(0,16).replace(/(\w+), (\d+) (\w+) (\d+)/,'$1 $3 $2 $4')
  const log=days[start+i]||{}
  return {date,seconds:Number(time[key])||0,answers:log.answers||0,right:log.right||0,sets:log.sets||0,words:log.words||0,topics:log.topics||{}}
 })
 const sum=k=>rows.reduce((a,r)=>a+r[k],0)
 const answers=sum('answers'),topics={}
 for(const row of rows)for(const [key,[good,bad]] of Object.entries(row.topics)){
  if(!/^\d+$/.test(key))continue
  const c=topics[key]??={good:0,bad:0,days:0}
  c.good+=good;c.bad+=bad;c.days++
 }
 const entries=Object.entries(topics)
 const strong=entries.filter(([,c])=>c.days>=2&&c.good>=3&&c.good>=4*c.bad).map(([k])=>+k)
 const weak=entries.filter(([,c])=>c.bad&&c.good<4*c.bad).sort((a,b)=>b[1].bad-a[1].bad).map(([k])=>+k)
 return {rows,active:rows.filter(r=>r.seconds||r.answers||r.sets).length,minutes:Math.round(sum('seconds')/60),sets:sum('sets'),words:sum('words'),answers,right:sum('right'),accuracy:answers?Math.round(100*sum('right')/answers):null,strong,weak}
}

export const topics=[
 ['Pointing words',1,5,8,21,25,27],['Questions',2,3,4,6,26,44,56,72],['Joining with وَ',7],
 ['Definiteness',9],['Nominal sentences',10,29,30],['Pronunciation',11,12],
 ['Prepositions and case',13,15,16,31,60],['Pronouns',14,45],['Iḍāfah · possession',17,18,19],
 ['Names and address',20],['Gender',22,23],['Belonging',24,28,36,39],['Location',32],
 ['Adjective agreement',33,34,55],['Relative clauses',35,48],['Possessive endings',37,38,46,58],
 ['Past verbs',40,47,54,59],['Attached pronouns',41,42],['Verbs and objects',43],
 ['Human plurals',49,50],['Group pronouns',51,52,53,57],['Nonhuman plurals',61,62,63,64,65,66,67,68],
 ['Dual forms',69,70,71],['Numbers and agreement',73,74,75,76,77,78,79,80],
 ['Reading in context',81,82,83,84],['Diptotes',85,86,87,88,89,90,91,92]
]
