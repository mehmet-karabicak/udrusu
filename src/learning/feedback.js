// The key includes the intended answer since one form can be correct in another context.
const contrastNotes=new Map([
 ['فِي بَيْتٌ|فِي بَيْتٍ','You kept the noun indefinite. After فِي the two marks belong below the last letter, giving the sound “in” instead of “un”.'],
 ['فِي الْبَيْتِ|فِي بَيْتٍ','Your final kasrah fits فِي. The article الـ makes this “in the house”. For “a house”, leave off the article and use two kasrahs.'],
 ['عَلَى الْبَيْتِ|فِي الْبَيْتِ','عَلَى puts the object on the house. For something inside, the preposition is فِي.'],
 ['الْبَيْتُ|فِي الْبَيْتِ','You identified the house. To say where the key is, the phrase also needs the preposition فِي.'],
 ['الْمَسْجِدٌ|الْمَسْجِدِ','The article الـ rules out tanwīn here. After فِي the noun takes one kasrah.'],
 ['This is a pen.|This is a book.','You recognized “This is”. The noun for a pen is قَلَمٌ, while كِتَابٌ names a book.'],
 ['A book and a pen.|This is a book.','The first word هَذَا points to one object. There is no وَ joining two objects here.'],
 ['قَلَمُ|قَلَمٌ','One ḍammah gives “u”. The extra n sound requires the doubled mark.'],
 ['قَلَم|قَلَمٌ','The letters are right. Without a final mark, the written form does not show the “un” sound.']
])
function explainChoice(given,target){
 if(!given||!target||given===target)return ''
 const explicit=contrastNotes.get(given+'|'+target)
 if(explicit)return isolateArabic(explicit)
 const a=given.trim().split(/\s+/),b=target.trim().split(/\s+/)
 const i=a.findIndex((x,j)=>x!==b[j])
 const x=a[i],y=b[i]
 const quote=s=>'<bdi>'+String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</bdi>'
 if(!x||!y){
  if(a.length!==b.length&&a.slice(0,Math.min(a.length,b.length)).every((v,j)=>v===b[j])){
   return a.length>b.length?'The answer is complete before '+quote(a[b.length])+'.':'The start is right. The next word is '+quote(b[a.length])+'.'
  }
 }
 if(!x||!y||!/[ء-ي]/.test(x+y)){
  const lower=given.toLowerCase(),right=target.toLowerCase()
  for(const [one,two,reason] of [
   ['this','that','“This” points nearby. “That” points farther away.'],
   ['who','what','“Who” asks about a person. “What” asks about a thing.'],
   ['he','she','The pronoun must agree with the person or object it refers to.'],
   ['these','those','Both are plural. “These” points nearby, while “those” points farther away.'],
   ['in','on','“In” places something inside. “On” places it on a surface.'],
   ['his','her','The attached pronoun identifies the owner, regardless of the gender of the object.']
  ]){
   const has=(s,w)=>s.split(/[^a-z]+/).includes(w)
   if(has(lower,one)&&!has(right,one)&&has(right,two)||has(lower,two)&&!has(right,two)&&has(right,one))return reason
  }
  if(x&&y&&a.length===b.length&&a.filter((v,j)=>v!==b[j]).length===1)return 'The rest of the answer matches. The difference is “'+quote(x)+'” versus “'+quote(y)+'”.'
  return 'You chose “'+quote(given)+'”.'
 }
 const bare=s=>s.normalize('NFC').replace(/[ً-ْٰـ؟]/g,'')
 const same=bare(x)===bare(y)
 if(same){
  const sounds={'ٌ':'un','ٍ':'in','ً':'an','ُ':'u','َ':'a','ِ':'i','ْ':'no following vowel'}
  const left=sounds[x.at(-1)],right=sounds[y.at(-1)]
  if(left&&right&&left!==right)return 'The letters match. '+quote(x)+' ends with “'+left+'”, while '+quote(y)+' ends with “'+right+'”.'
  return 'The letters match, but the marks change the reading. Compare '+quote(x)+' with '+quote(y)+'.'
 }
 if(bare(x)==='ال'+bare(y)||bare(y)==='ال'+bare(x))return quote(x)+(bare(x).startsWith('ال')?' has the article الـ. The form here needs no article.':' has no article. Here the definite form takes الـ.')
 if(b.indexOf(x)>i&&a.includes(y))return 'You have both words. In this sentence '+quote(y)+' comes before '+quote(x)+'.'
 const meaning=words.find(w=>w.ar===x)?.en
 return 'At word '+(i+1)+', you chose '+quote(x)+(meaning?' (“'+quote(meaning)+'”)':'')+'. This sentence needs '+quote(y)+'.'
}
function notebookFeedback(kind,solution){
 if(kind==='match')return ''
 const answer=kind==='type'?el('entry').value.trim():picks.map(i=>items[i]).join(' ')
 return explainChoice(answer,solution)
}
