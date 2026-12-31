const checkpoints=[
 {end:16,title:'Foundations'},
 {end:32,title:'Sentence construction'},
 {end:48,title:'Description and conversation'},
 {end:64,title:'People and things'},
 {end:80,title:'Pairs and quantities'},
 {end:92,title:'Foundations final exam'}
]
const roman=['','I','II','III','IV','V','VI']
const complete=n=>!!checkpoints[n-1]&&course.slice(0,checkpoints[n-1].end).every((_,i)=>saved[i])
const eligible=n=>!!checkpoints[n-1]&&course.slice(0,checkpoints[n-1].end).every((_,i)=>i<acct.placed||saved[i])
const passed=n=>!!state.tests[n]?.passed
const gate=i=>checkpoints.map((c,j)=>j+1).find(n=>i>=checkpoints[n-1].end&&!(checkpoints[n-1].end<=acct.placed)&&!passed(n))
const blocked=i=>!saved[i]&&!!gate(i)
function paidLabel(fn){
 const skill=/^practice\('(audio|transform|vocal)'/.exec(fn)?.[1]
 const label={weekly:'weekly',strengths:'mastery',focusPractice:'focus',exportNotes:'exports',shareReport:'exports'}[fn.split('(')[0]]
 const feature=skill||label||(fn==='bookPDF(true)'?'exports':null)
 const reading=/^passage\((\d+)/.exec(fn)
 return (feature&&!acct.limits[feature])||(reading&&Number(reading[1])>=acct.limits.readings)?'<span class=planTag>Premium</span>':''
}
const button=(label,fn,cls='')=>'<button class="'+cls+'" onclick="H.'+fn+'">'+label+paidLabel(fn)+'</button>'
const arabic=a=>'<div class="arab" dir="rtl" lang="ar">'+a+'</div>'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const clean=x=>x.normalize('NFC').toLowerCase().replace(/[ً-ْٰـ؟،.,!?“”]/g,'').replace(/\s+/g,' ').trim()
const dateLabel=k=>dayText(record(k).due)
const mastery=i=>record('w'+i).level>=3&&record('r'+i).level>=2
