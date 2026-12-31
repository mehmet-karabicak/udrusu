const morningTitle='A morning in Damascus'
const storyData=state.damascus??={notes:[]}
const voyageTitle='The Merchant’s Voyage'
const voyageData=state.voyage??={notes:[]}
const storyNoteCount=()=>storyData.notes.length+voyageData.notes.length
function room(){
 const v=voyageData
 const action=!acct.library?'Explore Premium →':v.finished?'Read again →':v.page==null?'Start reading →':'Resume reading →'
 const p=storyData.page??0
 const covers=[[voyageTitle,"Beginner","Travel",3,75],["The bookseller","Intermediate","Daily life",5,48],["Beyond the valley","Advanced","Travel",7,77]]
 panel('Reading Room',`<section class=rr><h1>Reading Room</h1>
 <div class="rrHero rrArt"><div><small>${storyData.finished?'Story complete':storyData.page==null?'Featured story':'Continue reading'}</small>
 <h2>${morningTitle}</h2>
 ${storyData.page==null?'Premium · 5 pages':'<progress max="5" value="'+(p+1)+'"></progress> Page '+(p+1)+' of 5'}
 <div>${button(!acct.library?'Explore Premium →':storyData.finished?'Read again →':storyData.page==null?'Start reading →':'Resume reading →','damascus('+(storyData.finished?0:p)+')','go')}</div></div></div>
 <div class="row rrFilters"><h2>Choose a story</h2><select aria-label="Story level"><option>All levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select><select aria-label="Story topic"><option>All topics</option><option>Travel</option><option>Daily life</option></select></div>
 <div class=rrGrid>${covers.map(([name,level,topic,time,x],i)=>`<article data-level="${level}" data-topic="${topic}">${i===0?voyageArt(1,true):`<div class=rrArt style="background-position:${x}% ${[34,66.8,99.4][i]}%"></div>`}<h3>${name}</h3>${level} ${i===0?'· 8 pages<div>'+button(action,'voyage('+(v.finished?0:v.page??0)+')','go')+'</div>':'· '+time+' min<br><small>Coming soon</small>'}</article>`).join('')}</div>
 <p id=rrEmpty hidden>No stories match these filters.</p>${courseShelf()}</section>`,true)
 const filters=dlg().querySelector('.rrFilters')
 filters.onchange=()=>{
 const [level,topic]=filters.querySelectorAll('select')
 for(const card of dlg().querySelectorAll('.rrGrid article'))card.hidden=!!((level.selectedIndex&&card.dataset.level!==level.value)||(topic.selectedIndex&&card.dataset.topic!==topic.value))
 el('rrEmpty').hidden=!!dlg().querySelector('.rrGrid article:not([hidden])')
 }
}
function storyPair(i,j,isVoyage){
 const {morning,morningVocabulary}=acct.library
 const [ar,en,words]=(isVoyage?acct.library.voyage:morning)[i]
 if(j==null)return [ar,en]
 const word=ar.split(' ')[j].replace(/[.،؟:]/g,'')
 return (isVoyage?acct.library.voyageVocabulary:morningVocabulary)[word]??[word,words.split('|')[j]]
}
function storyNotes(){return bookNotes(storyData,morningTitle,'damascus')+bookNotes(voyageData,voyageTitle,'voyage')}
function bookNotes(storyData,title,fn){
 if(!acct.library||!storyData.notes.length)return ''
 return '<details open><summary>Reading Room · '+title+'</summary>'+storyData.notes.map(key=>{
 const [i,j]=key.split(':').map(Number),[ar,en]=storyPair(i,j,fn==='voyage')
 return '<div class="row journalEntry"><bdi lang=ar class=ar>'+ar+'</bdi>'+en+button('Page '+(1+Math.floor(i/2))+' ↗',fn+'('+Math.floor(i/2)+')')+button('Remove',fn+'(-2,'+i+','+(j??-1)+')')+'</div>'
 }).join('')+'</details>'
}
function damascus(...args){return readBook(false,...args)}
function voyage(...args){return readBook(true,...args)}
function readBook(isVoyage,p,line,word){
 const storyData=isVoyage?voyageData:state.damascus
 const fn=isVoyage?'voyage':'damascus'
 stopRoom()
 if(p===-2){storyData.notes=storyData.notes.filter(k=>k!==String(line)+(word<0?'':':'+word));save();return journal()}
 if(!acct.library)return acct.premium()
 const lines=isVoyage?acct.library.voyage:acct.library.morning
 const pages=lines.length/2
 if(p===pages){storyData.finished=true;save();return room()}
 storyData.page=p
 storyData.finished=false
 save()
 const pair=lines.slice(p*2,p*2+2)
 panel('Reading Room',`<section class="rr rrBook">
 <div class=row>${button('← Reading Room','room()')}${button('My notebook','journal()')}</div>
 ${isVoyage?voyageArt(p):'<div class=rrArt></div>'}<h1>${isVoyage?voyageTitle:morningTitle}</h1><div class=rrTools><small>Page ${p+1} of ${pages}</small>
 <div class=rrPlayer><button id=rrPlay>▶ Listen</button><select aria-label="Reading speed" id=rrSpeed><option value=".75">0.75×</option><option selected value="1">1×</option><option value="1.25">1.25×</option></select></div></div>
 <div role=status id=rrStatus></div>
 ${pair.map(([ar,en,words],i)=>`<div dir=rtl lang=ar class="ar rrLine">${ar.split(' ').map((w,j)=>`<button data-i="${2*p+i}" data-j="${j}" data-en="${words.split('|')[j]}">${acct.display(w)}</button>`).join(' ')}</div>`).join('')}
 <div id=rrPick>Tap any word for its meaning</div>
 <div class=rrPlayer><button id=rrTranslate>Show translation</button><button id=rrSave>＋ Save sentence</button></div>
 <div hidden id=rrEnglish>${pair.map(a=>a[1]).join('<br>')}</div>
 <div class=row>${p?button('← Previous',fn+'('+(p-1)+')'):'<span></span>'}${button(p===pages-1?'Finish story →':'Next page →',fn+'('+(p+1)+')','go')}</div></section>`,true)
 let selected,selectedWord
 function pinStory(key,b){
 if(storyData.notes.includes(key))return journal()
 if(acct.limits.notes!==null&&storyNoteCount()+Object.keys(state.journal).length>=acct.limits.notes)return acct.premium()
 storyData.notes.push(key);save();b.textContent='Saved · Open notebook'
 }
 const pick=el('rrPick'),hint=pick.textContent,saveLabel=el('rrSave').textContent
 function clearPick(){
  selected=selectedWord=undefined
  pick.textContent=hint
  el('rrSave').textContent=saveLabel
 }
 function addClose(){
  const close=document.createElement('button')
  close.textContent='×'
  close.setAttribute('aria-label','Clear selection')
  close.onclick=clearPick
  pick.append(close)
 }
 for(const b of dlg().querySelectorAll('.rrLine button'))b.onclick=()=>{
 if(selectedWord===b)return clearPick()
 selectedWord=b
 selected=b.dataset.i
 pick.innerHTML=b.dataset.en+' <button>＋ Save word</button>'
 pick.querySelector('button').onclick=e=>pinStory(selected+':'+b.dataset.j,e.target)
 addClose()
 el('rrSave').textContent='＋ Save sentence '+(Number(selected)%2+1)
 }
 el('rrSave').onclick=e=>{
 if(selected!=null)return pinStory(selected,e.target)
 pick.innerHTML='<button>First sentence</button> <button>Second sentence</button>'
 pick.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>pinStory(String(2*p+i),b))
 addClose()
 }
 el('rrTranslate').onclick=e=>{el('rrEnglish').hidden=!el('rrEnglish').hidden;e.target.textContent=el('rrEnglish').hidden?'Show translation':'Hide translation'}
 const play=el('rrPlay'),speed=el('rrSpeed')
 const audio=new Audio('/audio/'+fn+'/0'+(p+1)+'.mp3')
 speed.onchange=()=>{audio.playbackRate=Number(speed.value)}
 const reset=()=>{if(roomTrack===audio)roomTrack=null;play.textContent='▶ Listen'}
 audio.onended=reset
 play.onclick=async()=>{
  if(roomTrack===audio){stopRoom();reset();return}
  stopRoom();stopExample()
  roomTrack=audio;speed.onchange();play.textContent='■ Stop'
  try{await audio.play()}catch{if(roomTrack===audio){reset();el('rrStatus').textContent='Recording unavailable. Try again.'}}
 }
}
