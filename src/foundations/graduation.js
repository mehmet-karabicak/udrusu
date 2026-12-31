function graduation(celebrate=false){
 if(!graduated())return
 if(location.hash==='#profile')location.hash=''
 const {scores,strong,revisit}=bookAnalysis(),date=bookDate()
 const rays=Array.from({length:24},(_,i)=>'<i style="--angle:'+i*15+'deg;--reach:'+(80+i%4*14)+'px"></i>').join('')
 const emblem='<div class="finishMark" aria-hidden="true"><div class="finishHalo"></div>'+rays+
  ['-1,-1','1,-1','1,1','-1,1'].map(v=>'<b style="--x:'+v.split(',')[0]+';--y:'+v.split(',')[1]+'"></b>').join('')+
  '<div class="finishGold"></div></div>'
 const marks=scores.map((score,i)=>button('<span>'+roman[i+1]+'</span><span>'+divisions[i]+'</span><strong>'+score+' / 6 ↗</strong>','take('+(i+1)+')','finishRow')).join('')
 const actions=button('Download certificate','bookPDF(false)','go')+button('Checkpoint IV results','lastReport(4)')+button('Download report','bookPDF(true)')
 const study=acct.limits.mastery?'<details><summary>Personalised review</summary><p>Strengths · '+esc(strong)+'</p>'+
  (revisit.length?'<small>Revisit these topics</small>'+revisit.map(r=>button('<span>'+esc(r.name)+'</span><span aria-hidden=true>→</span>','focusPractice('+r.key+')')).join(''):'')+'</details>':button('Grammar progress','strengths()')
 panel('Foundations · Completion','<div class="finishGrid'+(celebrate?' celebrateBook':'')+'">'+
  '<article class="finishAward">'+emblem+'<small>Udrusu · Arabic</small><h1>Foundations complete</h1><p class="finishName">'+esc(acct.learnerName)+'</p>'+
  (date?'<time>'+date+'</time>':'')+'<div class="finishStats"><span><b>16</b>Lessons</span><span><b>64</b>Sets</span><span><b>384</b>Exercises</span></div><div class="finishActions">'+actions+'</div></article>'+
  '<section class="finishRecord"><small>Academic record</small><h2>4 checkpoints passed</h2><p>Best scores across all attempts</p>'+marks+
  '<div class="finishActions">'+button('Open review','review()')+button('Daily reading','readToday()')+'</div>'+study+'</section></div>',true)
 if(celebrate)cue('complete')
}
