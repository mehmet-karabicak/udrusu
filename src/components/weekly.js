let weekRequest=0,weekOffset=0
async function weekly(offset=0){
 const ticket=++weekRequest,route=location.hash,paid=acct.limits.weekly
 if(!paid)offset=0
 if(paid&&(!await acct.authorize('weekly')||ticket!==weekRequest||location.hash!==route))return
 weekOffset=offset
 const start=today()-(new Date().getDay()+6)%7+offset*7
 const time=JSON.parse(acct.store.getItem('halaTime')||'{}')
 const report=weekSummary(start,state.days,time)
 const format=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
 const label=format(report.rows[0].date)+' – '+format(report.rows[6].date)+' '+report.rows[6].date.getUTCFullYear()
 const calendar=report.rows.map((r,i)=>{
  const name=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]
  const value=r.seconds?Math.max(1,Math.round(r.seconds/60))+'m':r.answers||r.sets?'✓':'–'
  return '<div class="'+(value!=='–'?'studied':'')+'">'+name+'<strong>'+r.date.getUTCDate()+'</strong>'+value+'</div>'
 }).join('')
 const header=shelfHeading(paid?'Weekly report':'Your week so far',paid?esc(acct.learnerName):'Free preview')
 const dates='<div class=weekNav>'+(paid?button('← Earlier','weekly('+(offset-1)+')'):'')+'<strong>'+label+'</strong>'+(offset<0?button('Later →','weekly('+(offset+1)+')'):paid?'<span>This week</span>':'')+'</div>'
 const activity=header+dates+'<div class=weekDays>'+calendar+'</div>'
 if(!paid)return libraryScreen('weekly',activity+'<p class=weekTotal>'+report.minutes+' minutes · '+report.active+' active days</p><div class=weekOffer><h2>Inside the full report</h2><p>See how your accuracy changed, which rules are sticking and what to practise next. Get your summary by email on Mondays.</p><button class=go onclick="acct.premium()">Explore Premium →</button></div>')
 const previous=weekSummary(start-7,state.days,time)
 const first=Object.keys(state.days).map(Number).sort((a,b)=>a-b)[0]
 const tracked=first!==undefined&&first<start+7
 const stat=(v,name)=>'<div><strong>'+v+'</strong>'+name+'</div>'
 const trend=report.accuracy==null?'No graded answers recorded.':report.right+' of '+report.answers+' correct'+(previous.accuracy==null?'':' · '+previous.accuracy+'% the week before')
 const topicsList=list=>list.map(k=>button(topics[k][0]+' ↗','focusPractice('+k+')')).join('')
 const next=report.weak[0]
 libraryScreen('weekly',activity+
 '<div class=weekStats>'+stat(report.active+'/7','Study days')+stat(report.minutes,'Minutes')+stat(tracked?report.sets:'–','New sets')+stat(tracked?report.words:'–','New words & phrases')+'</div>'+
 '<div class=weekInsights><div><h2>Accuracy'+(report.accuracy==null?'':' · '+report.accuracy+'%')+'</h2><p>'+trend+'</p>'+
 (report.strong.length?'<h3>Consistent across days</h3>'+topicsList(report.strong):'')+'</div>'+
 '<div><h2>Next step</h2><p>'+(next!==undefined?'Try two short sessions on “'+topics[next][0]+'” this week.':report.active?'Try a mixed review before your next set.':'Start with one short study session.')+'</p>'+
 (next!==undefined?button('Practise now →','focusPractice('+next+')','go'):button('Open review →','review()','go'))+
 (report.weak.length>1?'<h3>Also worth revisiting</h3>'+topicsList(report.weak.slice(1)):'')+'</div></div>'+
 (!tracked&&report.minutes>0?'<p class=weekTotal>Detailed results begin with your first recorded answer. Earlier study time is included.</p>':''))
}
