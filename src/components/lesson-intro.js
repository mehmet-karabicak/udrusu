function lessonIntro(){
 shell('<small>'+'Set '+num(lesson)+'　 /　 Grammar'+'</small><h1>'+course[lesson][0]+'</h1>'+notes()+H.journalAction(lesson,'example','Save sentence')+H.journalAction(lesson,'rule','Save rule or selection')+wordList()+usage()+(extracts[lesson]?H.journalAction(lesson,'source','Save excerpt'):'')+'<footer><span>'+'6 exercises'+(saved[lesson]?' · Best first try '+saved[lesson].best+'/6':'')+'</span>'+btn('Start practice →','show()','go')+'</footer>')
 if(lesson===46&&location.pathname.startsWith('/foundations')){
  const foot=document.querySelector('#desk footer')
  if(foot)foot.insertAdjacentHTML('beforebegin',`
   <button type="button" class="storySuggestion" onclick="H.room()">
    <span class="rrArt" aria-hidden="true"></span>
    <span><small>Reading Room</small><strong>A morning in Damascus</strong>
    <span>Read about a walk through the old market after dawn.</span></span>
    <span aria-hidden="true">↗</span>
   </button>`)
 }
 H.restoreHighlight(lesson)
}
