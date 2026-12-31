// The divider is editorial. It must never consume a word gloss.
function excerptDivider(index,position){
 const boundary=excerptBreaks[index]
 return boundary && position===boundary[0]?' '+boundary[1]+' ':''
}
function markedExcerpt(index,text){
 const boundary=excerptBreaks[index]
 if(!boundary)return text
 const words=text.split(' ')
 words.splice(boundary[0],0,boundary[1])
 return words.join(' ')
}
function sentenceClip(k,i){
 return (i<40&&fullEndingClips[k])||sentenceFiles[k]
}
function lessonAudioText(ar,specimen=false,i=lesson){
 if((i===43||i===47||i===51||i===55||i===59||i===63)&&lessonLines[i].includes(ar))return ar
 const k=ar.normalize().trim().replace(/[.؟]$/,'')
 const passage=i%4===3&&lessonLines[i].some(t=>t.split(/(?<=[.؟])\s+/u).some(s=>s.normalize().trim().replace(/[.؟]$/,'')===k))

 if(passage&&i in narrativeAudio)return ar
 if(i===32&&specimen)return spokenWords(ar,true)
 const path=passage&&i===31?dialogueClips[k]:(i>=60&&i<=62&&sixteenClips[k])||sentenceClip(k,i)
 if(passage&&!path||privateClips.includes(path)&&!acct.limits.audio)return ar
 if(!path)return spokenWords(ar,specimen)
 return '<span class="spokenWord" tabindex="0" role="button" data-clip="'+path+'" aria-label="Listen to '+ar+'">'+ar+'</span>'
}
function lineOfArabic(ar,i=lesson){
 return '<div class="readingLine"><div class="ar" lang="ar" dir="rtl">'+(i>=36&&i<=63?'<span>'+lessonAudioText(ar,true,i)+'</span>':lessonAudioText(ar,true,i))+'</div></div>'
}
function lessonProse(text,format=lessonAudioText){
 return text.split(/(?<=[.?])\s+(?=[A-Z\p{Script=Arabic}])/u).reduce((out,s)=>{
  if(!out.length||out.at(-1).length+s.length>170)out.push(s)
  else out[out.length-1]+=' '+s
  return out
 },[]).map(p=>'<div class="lessonParagraph">'+isolateArabic(p,format)+'</div>').join('')
}
function dialogueLines(lines,setIndex=31){
 return lines.map((line,i)=>'<div class="dialogueTurn"><small>'+(setIndex===59?(i%2?'Aḥmad':'Yūsuf'):(i%2?'Maryam':'Bilal'))+'</small>'+line.split(/(?<=[.؟])\s+/u).map(a=>lineOfArabic(a,setIndex)).join('')+'</div>').join('')
}
function passageControls(i){

 if(!(i in narrativeAudio))return ''

 if(!narrativeAudio[i])return '<small>Passage audio coming soon</small>'
 return '<div class="passageControls" dir="ltr" role="group" aria-label="Passage audio"><button type="button" class="go" data-play-passage="'+narrativeAudio[i]+'">▷ Play</button><button type="button" data-stop-passage disabled>■ Stop</button><small role="status"></small></div>'
}
// Keyed by teaching set. Use the form and meaning in the passage.
const readingGlosses={
 20:{'الْغُرْفَةُ':'the room','الْقَدِيمُ':'old','الصَّغِيرِ':'small'},
 24:{'مِفْتَاحُ':'key'},
 28:{'بِلَالٌ':'Bilal','مَرْيَمُ':'Maryam'},
 32:{'مَنْ':'whose','خَالِدٍ':'Khalid'},
 36:{'الْفَصْلِ':'the classroom','الْكُرْسِيِّ':'the chair'},
 40:{'وَثَقِيلَةٌ':'and heavy','نَادَى':'he called','وَحَمَلَ':'and he carried','وَضَعَ':'he placed','الدَّرْسُ':'the lesson','صَعْبٌ':'difficult'},
 44:{'قَالَ':'he said','هَلْ':'introduces a yes-or-no question','نَسِيتِ':'you forgot (feminine)','قُلْتُ':'I said','نَعَمْ':'yes','نَسِيتُ':'I forgot'},
 64:{'طَرَقَ':'knocked','مُسَافِرٌ':'a traveller','الْمُسَافِرُ':'the traveller','أُرِيدُ':'I want','فَقَطْ':'only','فَقَدَّمَ':'so he served','لِضَيْفِهِ':'to his guest','فَكَيْفَ':'but how','الضِّيَافَةِ':'hospitality'},
 60:{'عِنْدَ':'at the door (عِنْدَ الْبَابِ)','مَعَنَا':'with us','الْكُوبُ':'the cup','لَهُ':'for him','مَعَ':'with','الْحَلِيبِ':'the milk','أَيْضًا':'too'},
 56:{
  'تَسْكُنُ':'lives','أُسْرَةٌ':'a family','مَكْتَبَةٌ':'a library','الْأَبُ':'the father','وَالْأُمُّ':'and the mother',
  'كَثِيرَةٌ':'many','بَعْضُهَا':'some of them','مَسَاءٍ':'evening','مُخْتَلِفَةً':'different','رَتَّبَ':'arranged',
  'نَظِيفَةٌ':'clean','وَمُرَتَّبَةٌ':'and organised'
 },
 52:{
  'خَبَّازٌ':'a baker','وَمَخْبَزُهُ':'and his bakery','يَخْبِزُ':'he bakes','أَمْسِ':'yesterday',
  'تَعَطَّلَ':'broke down','الْفُرْنُ':'the oven','أَخُوهُ':'his brother','وَأَصْلَحَ':'and he repaired','الْيَوْمَ':'today','كَالْعَادَةِ':'as usual'
 },
 48:{
  'صَدِيقِي':'my friend','الْعَصْرِ':'the afternoon (ʿAṣr)',
  'مَشَيْتُ':'I walked','وَمَرَرْتُ':'and I passed by',
  'فَاشْتَرَيْتُ':'so I bought','خُبْزًا':'bread','صَلَّيْنَا':'we prayed'
 }
}
function glossReading(html,set){
 const words=readingGlosses[set]
 if(!words)return html
 const seen=new Set()
 // Skip markup, including Arabic in audio labels.
 return html.replace(/<[^>]*>|[\p{Script=Arabic}\u064b-\u065f\u0670]+/gu,ar=>{
  const en=words[ar]
  if(!en||seen.has(ar))return ar
  seen.add(ar)
  return '<span class="grammarTerm readingWord" tabindex="0" role="term" aria-description="'+en+'">'+ar+'</span>'
 })
}
function notes(i=lesson,d=course[i]){
 const lines=lessonLines[i],translations=d[4].split(/(?<=[.?])\s+| · /)
 const reading=[19,23,27,31,35,39,43,47,51,55,59,63].includes(i)
 const paired=lines.length===translations.length&&!reading
 const example=i===31||i===59?dialogueLines(lines,i):lines.map((a,j)=>((i===47&&[6,10].includes(j)||i===51&&[3,5].includes(j))?'<div style="height:1em"></div>':'')+lineOfArabic(a,i)+(paired?'<p>'+translations[j]+'</p>':'')).join('')
 const listening=i===31&&Object.keys(dialogueClips).length<13?'<small>Dialogue audio coming soon</small>':''
 const translation=paired?'':reading?'<details><summary>Show translation</summary><p>'+(i===47||i===51?translations.map((t,n)=>((i===51?[3,5]:[6,10]).includes(n)?'</p><p>':'')+t).join(' '):d[4]).replace(/ (?=Bilal:|Maryam:|Aḥmad:|Yūsuf:)/g,'</p><p>')+'</p></details>':'<p>'+d[4]+'</p>'
 return '<div class="studytext explanation lessonCopy">'+lessonProse(d[2])+'</div><div class="specimen lessonSample">'+passageControls(i)+glossReading(example,i+1)+listening+translation+'</div><div class="explanation lessonCopy">'+lessonRule(i,d[5])+'</div>'
}
