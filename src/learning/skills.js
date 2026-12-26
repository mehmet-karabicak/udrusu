// Match vocalized forms first. Never merge forms like مِنْ and مَنْ.
function adaptive(text){
 return text.replace(/[\p{Script=Arabic}\u064b-\u065f\u0670]+/gu,token=>{
  const word=token.normalize('NFC')
  const i=words.findIndex(w=>w.ar.normalize('NFC')===word)
  if(i<0||!saved[words[i].set])return token
  const seen=record('w'+i),recall=record('r'+i)
  if(seen.missed||recall.missed||!seen.level)return token
  if(mastery(i))return clean(token)
  return token.replace(/[ً-ْٰ]+(?=[ء-ي])/gu,'')
 })
}

// Each column can be changed independently, including words that should stay put.
const transformations=[
 [3,'Turn “This is a book” into a yes-or-no question.','هَذَا كِتَابٌ','أَهَذَا كِتَابٌ','أَ attaches to the first word. The noun stays the same.','هَذَا قَلَمٌ'],
 [5,'Point to the same pen farther away.','هَذَا قَلَمٌ','ذَلِكَ قَلَمٌ','Distance changes the pointing word. The pen stays the same.','هَذَا كِتَابٌ'],
 [10,'Say “The door is open.” Make only the subject definite.','بَابٌ مَفْتُوحٌ','الْبَابُ مَفْتُوحٌ','The article identifies the door. The second word tells us something about it and keeps tanwīn.','بَابٌ الْمَفْتُوحُ'],
 [22,'Introduce a female doctor instead of a male doctor.','هَذَا طَبِيبٌ','هَذِهِ طَبِيبَةٌ','The doctor is female, so the pointing word and the noun both change.'],
 [25,'Point to that same car farther away.','هَذِهِ سَيَّارَةٌ','تِلْكَ سَيَّارَةٌ','تِلْكَ points to a distant feminine noun.','هَذِهِ حَقِيبَةٌ'],
 [33,'Change the sentence to “This is a new female student.”','هَذَا طَالِبٌ جَدِيدٌ','هَذِهِ طَالِبَةٌ جَدِيدَةٌ','The noun becomes feminine. Both the pointing word and the adjective agree with it.'],
 [34,'Turn “The book is new” into the phrase “the new book”.','الْكِتَابُ جَدِيدٌ','الْكِتَابُ الْجَدِيدُ','The adjective now describes a definite noun inside a single phrase. Both take the article.','كِتَابٌ جَدِيدٌ'],
 [37,'Change “This is my book” to “This is his book.”','هَذَا كِتَابِي','هَذَا كِتَابُهُ','The attached pronoun changes the owner. The word for “this” still points to the book.','ذَلِكَ كِتَابِي'],
 [40,'Change “I went to the mosque” to “He went to the mosque.”','ذَهَبْتُ إِلَى الْمَسْجِدِ','ذَهَبَ إِلَى الْمَسْجِدِ','The verb ending identifies the person. Neither the direction nor the destination changes.','ذَهَبْتُ مِنَ الْبَيْتِ'],
 [50,'Introduce several male teachers instead of one.','هَذَا مُعَلِّمٌ','هَؤُلَاءِ مُعَلِّمُونَ','The pointing word refers to several people. The ending ـُونَ marks the plural of this noun.'],
 [61,'Point to several books nearby.','هَذَا كِتَابٌ','هَذِهِ كُتُبٌ','The plural of book is كُتُبٌ. Nonhuman plurals take feminine singular agreement here.'],
 [70,'Point to exactly two books nearby.','هَذَا كِتَابٌ','هَذَانِ كِتَابَانِ','Both words take dual forms to indicate exactly two.']
]
function transformTasks(){
 return transformations.filter(([n])=>saved[n-1]).map(([n,p,a,b,r,alt])=>({...task(n-1,'transform',p,a,b,r),alt:alt||a}))
}
function transformBody(t){
 const target=t.b.split(' '),alt=t.alt.split(' ')
 return arabic(t.a)+'<div class=transformGrid dir=rtl>'+t.a.split(' ').map((w,i)=>
 '<div>'+shuffle([w,w===target[i]?alt[i]:target[i]]).map(x=>'<button type=button class=arab dir=rtl lang=ar aria-pressed=false>'+esc(x)+'</button>').join('')+'</div>').join('')+'</div>'
}
function bindTransform(){
 const grid=el('afbody').querySelector('.transformGrid')
 el('markAF').disabled=true
 grid.onclick=e=>{
  const chosen=e.target.closest('button')
  if(!chosen||locked)return
  for(const b of chosen.parentElement.children)b.setAttribute('aria-pressed',String(b===chosen))
  el('markAF').disabled=grid.querySelectorAll('[aria-pressed=true]').length!==grid.children.length
 }
}
function transformResult(t){
 const before=t.a.split(' ')
 return '<div class="arab transformResult" dir=rtl lang=ar>'+t.b.split(' ').map((x,i)=>x===before[i]?esc(x):'<strong>'+esc(x)+'</strong>').join(' ')+'</div>'
}

function vocalTasks(){
 return ids().filter(i=>/^[ء-يً-ْ]+$/u.test(words[i].ar)&&/[ً-ْ]/.test(words[i].ar)).map(i=>{
  const w=words[i]
  return {...task(w.set,'vocal','Restore the vowel marks for “'+w.en+'”.',clean(w.ar),w.ar,'Compare the marks on each letter with the fully vocalized word.'),key:'r'+i}
 })
}
function bindVowels(t){
 const input=el('answerAF')
 input.value=t.a
 input.oninput=()=>{el('markAF').disabled=!/[ً-ْ]/.test(input.value)}
 input.oninput()
 el('vowelKeys').onclick=e=>{
  if(locked||e.target.tagName!=='BUTTON')return
  const mark=e.target.dataset.mark
  if(!mark){input.value=t.a;input.setSelectionRange(1,1)}
  else{
   const p=input.selectionStart
   input.setRangeText(mark,p,input.selectionEnd,'end')
   input.setSelectionRange(Math.min(input.value.length,p+2),Math.min(input.value.length,p+2))
  }
  input.focus();input.oninput()
 }
 input.setSelectionRange(1,1)
}
const recordedIds=()=>ids().filter(i=>lessonClips.has(wordPath(i))&&!pausedNumbers.has(i+1)&&![6,18,24,73].includes(i))
function listeningTasks(){
 const all=recordedIds(),singles=all.filter(i=>!words[i].ar.includes(' '))
 const phrases=all.filter(i=>words[i].ar.includes(' '))
 const list=[]
 if(saved[8]&&all.includes(1)&&lessonClips.has(wordPath(24))){
  const id=Math.random()<.5?1:24
  const options=[words[1].ar,'الْكِتَابُ']
  list.push({...task(8,'select','Which form of “book” do you hear?',null,options[id===1?0:1],'The article at the beginning distinguishes “the book” from “a book”.'),options:shuffle(options),audioId:id,key:'g8'})
 }
 for(const i of shuffle(phrases).slice(0,2)){
  const w=words[i],text=w.ar.replace(/؟/g,''),parts=text.split(' ')
  const other=shuffle(singles).find(j=>!parts.includes(words[j].ar))
  if(other===undefined)continue
  list.push({...task(w.set,'tiles','Arrange the words you hear.',null,text,w.en),audioId:i,key:'r'+i,options:shuffle([...parts,words[other].ar])})
 }
 for(const i of shuffle(singles).slice(0,12-list.length)){
  const w=words[i],kind=['select','recognize','recall'][list.length%3]
  const other=shuffle(singles.filter(j=>j!==i&&clean(words[j].ar)!==clean(w.ar)&&words[j].en!==w.en)).slice(0,3)
  if(kind!=='recall'&&!other.length)continue
  const en=kind==='recognize',opts=shuffle([i,...other])
  list.push({...task(w.set,kind,en?'Which meaning matches the recording?':kind==='select'?'Which word did you hear?':'Write the word you hear.',null,en?w.en:w.ar,w.ar+' · '+w.en),key:(en?'w':'r')+i,audioId:i,...(en?{choices:opts.filter((j,n)=>opts.findIndex(o=>words[o].en===words[j].en)===n)}:{options:opts.map(j=>words[j].ar)})})
 }
 return shuffle(list)
}
function audioPrompt(i){
 return '<div class="recording listenPrompt"><audio preload=none src="'+wordPath(i)+'"></audio><button type=button data-rate="1">▷ Listen</button><button type=button data-rate="0.75">0.75×</button><span role=status></span></div>'
}
