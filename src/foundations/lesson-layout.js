function lessonAudioText(ar,specimen=false,i=lesson){
 const k=ar.normalize().trim().replace(/[.؟]$/,'')
 const passage=i%4===3&&lessonLines[i].some(t=>t.split(/(?<=[.؟])\s+/u).some(s=>s.normalize().trim().replace(/[.؟]$/,'')===k))
 if(passage&&!acct.limits.audio)return ar
 const path=passage&&i===31?dialogueClips[k]:sentenceFiles[k]
 if(passage&&!path||privateClips.includes(path)&&!acct.limits.audio)return ar
 if(!path)return spokenWords(ar,specimen)
 return '<span class="spokenWord" tabindex="0" role="button" data-clip="'+path+'" aria-label="Listen to '+ar+'">'+ar+'</span>'
}
function lineOfArabic(ar,i=lesson){
 return '<div class="readingLine"><div class="ar" lang="ar" dir="rtl">'+lessonAudioText(ar,true,i)+'</div></div>'
}
function lessonProse(text){
 return text.split(/(?<=[.?])\s+(?=[A-Z\p{Script=Arabic}])/u).reduce((out,s)=>{
  if(!out.length||out.at(-1).length+s.length>170)out.push(s)
  else out[out.length-1]+=' '+s
  return out
 },[]).map(p=>'<div class="lessonParagraph">'+isolateArabic(p,lessonAudioText)+'</div>').join('')
}
function dialogueLines(lines){
 return lines.map((line,i)=>'<div class="dialogueTurn"><small>'+(i%2?'Maryam':'Bilal')+'</small>'+line.split(/(?<=[.؟])\s+/u).map(a=>lineOfArabic(a,31)).join('')+'</div>').join('')
}
function notes(i=lesson,d=course[i]){
 const lines=lessonLines[i],translations=d[4].split(/(?<=[.?])\s+| · /)
 const reading=[19,23,27,31].includes(i)
 const paired=lines.length===translations.length&&!reading
 const example=i===31?dialogueLines(lines):lines.map((a,j)=>lineOfArabic(a,i)+(paired?'<p>'+translations[j]+'</p>':'')).join('')
 const listening=i%4!==3?'':i===31&&Object.keys(dialogueClips).length<13?'<small>Premium · Dialogue audio coming soon</small>':acct.limits.audio?'':'<button type="button" class="planTag" onclick="acct.premium()">Premium · Listen to this passage ↗</button>'
 const translation=paired?'':reading?'<details><summary>Show translation</summary><p>'+d[4].replace(/ (?=Bilal:|Maryam:)/g,'</p><p>')+'</p></details>':'<p>'+d[4]+'</p>'
 return '<div class="studytext explanation lessonCopy">'+lessonProse(d[2])+'</div><div class="specimen lessonSample">'+example+listening+translation+'</div><div class="explanation lessonCopy">'+lessonRule(i,d[5])+'</div>'
}
