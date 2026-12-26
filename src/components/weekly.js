function weekly(offset=0){
 const now=today(),start=now-(new Date().getDay()+6)%7+offset*7
 const time=JSON.parse(acct.store.getItem('halaTime')||'{}')
 const report=weekSummary(start,state.days,time),previous=weekSummary(start-7,state.days,time)
 const format=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
 const label=format(report.rows[0].date)+' – '+format(report.rows[6].date)+' '+report.rows[6].date.getUTCFullYear()
 const calendar=report.rows.map((r,i)=>{
  const name=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]
  const value=r.seconds?Math.max(1,Math.round(r.seconds/60))+'m':r.answers||r.sets?'✓':'–'
  return '<div class="'+(value!=='–'?'studied':'')+'">'+name+'<strong>'+r.date.getUTCDate()+'</strong>'+value+'</div>'
 }).join('')
 const first=Object.keys(state.days).map(Number).sort((a,b)=>a-b)[0]
 const tracked=first!==undefined&&first<start+7
 const stat=(v,name)=>'<div><strong>'+v+'</strong>'+name+'</div>'
 const trend=report.accuracy==null?'No graded answers recorded':report.right+' of '+report.answers+' correct'+(previous.accuracy==null?'':' · '+previous.accuracy+'% the week before')
 const topicsList=list=>list.map(k=>button(topics[k][0]+' ↗','focusPractice('+k+')')).join('')
 const next=report.weak[0]
 panel('Weekly report','<div class="studyRecord cpCard"><small>Book 1 · Weekly report</small><h1>'+esc(acct.learnerName)+'</h1><div class=journalActions>'+
 button('← Earlier','weekly('+(offset-1)+')')+'<strong>'+label+'</strong>'+(offset<0?button('Later →','weekly('+(offset+1)+')'):'<span>This week</span>')+'</div>'+
 '<div class=weekDays>'+calendar+'</div><div class=weekStats>'+stat(report.active+'/7','Study days')+stat(report.minutes,'Minutes')+stat(tracked?report.sets:'–','New sets')+stat(tracked?report.words:'–','New words & phrases')+'</div>'+
 '<h2>Accuracy · '+(report.accuracy==null?'–':report.accuracy+'%')+'</h2><p>'+trend+'</p>'+
 (report.strong.length?'<h3>Consistent across days</h3>'+topicsList(report.strong):'')+
 (report.weak.length?'<h3>Worth revisiting</h3>'+topicsList(report.weak):'')+
 '<h3>Next step</h3><p>'+(next!==undefined?'Practise '+topics[next][0]+' again on two different days this week.':report.active?'Try a mixed review before your next set.':'Start with one short study session.')+'</p>'+
 (next!==undefined?button('Practise now →','focusPractice('+next+')','go'):button('Open review →','review()','go'))+
 (!tracked||first>start?'<p>Earlier time records are included. Detailed results begin with your first answer after this update.</p>':'')+'</div>')
}
