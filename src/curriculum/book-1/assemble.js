extension.forEach(({course:set,words:list,extract,gloss},offset)=>{
const index=32+offset
course.push(set)
extracts.push(extract)
meanings.push(gloss)
list.split(';').forEach(item=>{
const [group,ar,en]=item.split('|')
if(!words.some(w=>w.ar.normalize()===ar.normalize()))words.push({group,ar,en,set:index,unit:Math.floor(index/4)})
})
})
