function lessonAudioText(ar,specimen=false){
 const path=sentenceFiles[ar.normalize().trim().replace(/[.؟]$/,'')]
 if(!path)return spokenWords(ar,specimen)
 return '<span class="spokenWord" tabindex="0" role="button" data-clip="'+path+'" aria-label="Listen to '+ar+'">'+ar+'</span>'
}
function lineOfArabic(ar){
 return '<div class="readingLine"><div class="ar" lang="ar" dir="rtl">'+lessonAudioText(ar,true)+'</div></div>'
}
function lessonProse(text){
 return text.split(/(?<=[.?])\s+(?=[A-Z\p{Script=Arabic}])/u).reduce((out,s)=>{
  if(!out.length||out.at(-1).length+s.length>170)out.push(s)
  else out[out.length-1]+=' '+s
  return out
 },[]).map(p=>'<div class="lessonParagraph">'+isolateArabic(p,lessonAudioText)+'</div>').join('')
}
function notes(i=lesson,d=course[i]){
 const lines=lessonLines[i],translations=d[4].split(/(?<=[.?])\s+| · /)
 const paired=lines.length===translations.length&&i!==19
 const example=lines.map((a,j)=>lineOfArabic(a)+(paired?'<p>'+translations[j]+'</p>':'')).join('')
 const translation=paired?'':i===19?'<details><summary>Show translation</summary><p>'+d[4]+'</p></details>':'<p>'+d[4]+'</p>'
 return '<div class="studytext explanation lessonCopy">'+lessonProse(d[2])+'</div><div class="specimen lessonSample">'+example+translation+'</div><div class="explanation lessonCopy">'+lessonRule(i,d[5])+'</div>'
}
