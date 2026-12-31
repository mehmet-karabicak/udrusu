function checkpoint(n){
 const c=state.tests[n],ok=complete(n),draft=state.attempts[n]
 const cp=checkpoints[n-1],size=cp.size??20,pass=cp.pass??16
 const start=1+(checkpoints[n-2]?.end||0)/4
 const status=!ok?'Finish Lessons '+start+'–'+cp.end/4+' to unlock':
  draft?'In progress · '+draft.marks.length+'/'+size+' answered':
  passed(n)?'Passed · Best '+c.best+'/'+size:
  c?'Try again · Best '+c.best+'/'+size:size+' questions · '+pass+' correct to pass'
 const action=ok?'<span class="cpArrow" aria-hidden="true">→</span>':
  '<svg width="20" height="22" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="9" width="14" height="11" rx="2"/><path d="M6 9V6a4 4 0 0 1 8 0v3M10 13v3"/></svg>'
 return '<button class="afrow checkpoint courseCheckpoint" '+(ok?'onclick="H.take('+n+')"':'disabled')+'>'+
  '<span class="cpStamp'+(passed(n)?' earned':'')+'" aria-hidden="true"></span><span class="cpCopy"><small>Checkpoint '+roman[n]+'</small>'+
  '<strong>'+cp.title+'</strong><span>'+status+'</span></span>'+action+'</button>'
}
state.attempts??={}
let syncTicket=0
async function checkpointSync(){
 const ticket=++syncTicket
 const note=el('cpSave')
 if(note)note.textContent='Saving…'
 const ok=await acct.syncProgress()
 if(ticket===syncTicket&&el('cpSave'))el('cpSave').textContent=ok?'Saved to account':'Not synced. Check your connection before leaving.'
 return ok
}
function take(n){
 if(!complete(n))return
 const draft=state.attempts[n],c=state.tests[n],failed=c?.failed||[]
 const count=draft?.marks.length||0
 const info=draft?'In progress · '+count+' of 20 answered':'20 questions · 16 correct to pass'
 const label=draft?'Resume checkpoint':'Begin checkpoint'
 const cumulative=n===6&&!draft?.questions.every(t=>t.set>=80)
 panel('Checkpoint '+n,'<div class=cpStart><small>Udrusu Foundations　 /　 Lessons '+(cumulative?1:(checkpoints[n-2]?.end||0)/4+1)+'–'+checkpoints[n-1].end/4+'</small><h1>'+checkpoints[n-1].title+'</h1><h2>'+info+'</h2><progress value="'+count+'" max="20"></progress><p>'+(cumulative?'This exam draws on all four parts of Foundations, with six questions from Lessons 21–23. ':'')+'Each submitted answer is saved to your account. You can continue on another device once it’s synced.</p><div class=cpActions>'+button((!draft&&c?'Retake checkpoint':label)+' →','beginTest('+n+')','go')+(draft?button('Restart checkpoint','restartTest('+n+')'):'')+'</div>'+previousResults(n)+'<div class="cpActions cpBottom">'+(failed.length?button('Practise latest mistakes','repair('+n+')'):'')+button('Return to dashboard','done()')+'</div></div>',true)
}
function restartTest(n){
 const d=document.createElement('dialog')
 d.className='resetPrompt'
 d.setAttribute('aria-labelledby','cpConfirm')
 d.innerHTML='<form method="dialog"><h2 id=cpConfirm>Restart checkpoint '+n+'?</h2><p>This will discard the current attempt and start at question 1. Your completed attempts and best score will stay saved.</p><div><button autofocus value="cancel">Cancel</button><button value="restart" class=go>Restart</button></div></form>'
 document.body.append(d)
 d.onclose=()=>{d.remove();if(d.returnValue==='restart'){delete state.attempts[n];beginTest(n)}}
 d.showModal()
}
function beginTest(n){
 practiceTest=0
 if(!complete(n))return
 const d=state.attempts[n] ??= {questions:exam(n),marks:[]}
 run=d.questions;mode='Checkpoint '+n;test=n;pos=d.marks.length
 fail=run.filter((_,i)=>d.marks[i]===false)
 save();render()
}
async function leaveTest(){
 if(await checkpointSync())done()
 else if(confirm('Your progress has not synced. Leave anyway? Another device may still show an older attempt.'))done()
}
