function arabicAnswer(value,model){
 const split=s=>s.normalize('NFC').replace(/[ـٰ\u061c\u200b-\u200f\ufeff]/g,'').replace(/[؟،.,!?“”؛:]/g,' ').trim().replace(/\s+/g,' ').match(/[^ً-ْ][ً-ْ]*/gu)||[]
 const input=split(value),target=split(model)
 if(!target.length||target.length!==input.length||/^[ً-ْ]/u.test(value.trim()))return false
 return target.every((part,i)=>{
   const [letter,...marks]=input[i]
   if(letter!==part[0])return false
   const vowel=part.match(/[ً-ِْ]/u)
   const supplied=marks.filter(m=>m!=='ّ')
   return new Set(marks).size===marks.length && supplied.length<=1 &&
     (!marks.includes('ّ')||part.includes('ّ')) &&
     (!vowel||!supplied.length||vowel[0]===supplied[0])
 })
}
