function lessonIntro(){
 shell('<small>'+'Set '+num(lesson)+'　 /　 Grammar'+'</small><h1>'+course[lesson][0]+'</h1>'+notes()+H.journalAction(lesson,'example','Save sentence')+H.journalAction(lesson,'rule','Save rule or selection')+wordList()+usage()+(extracts[lesson]?H.journalAction(lesson,'source','Save excerpt'):'')+'<footer><span>'+'6 exercises'+(saved[lesson]?' · Best first try '+saved[lesson].best+'/6':'')+'</span>'+btn('Start practice →','show()','go')+'</footer>')
 H.restoreHighlight(lesson)
}
