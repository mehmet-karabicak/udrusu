const grammarGlosses={
 'waqf':'Pausing at the end of a word or sentence',
 'tāʾ of the subject':'The attached ت that means I or you on a past verb',
 'lāzim':'Intransitive — does not take a direct object',
 'mutaʿaddī':'Transitive — can take a direct object',
 'mafʿūl bihi':'The direct object of a verb',
 'manṣūb':'In the accusative case',
 'fatḥatayn':'The double vowel mark pronounced an in connected speech',
 'fāʿil':'The subject of a verb',
 'marfūʿ':'In the nominative case',
 'fatḥah':'The short a vowel above a letter',
 'sukūn':'A mark indicating that a consonant has no following vowel',
 'yāʾ':'The Arabic letter ي',
 'muḍāf ilayh':'The second noun in an iḍāfah, always in the genitive case',
 'muḍāf':'The first noun in an iḍāfah',
 'iḍāfah':'A link between nouns expressing possession or another relationship',
 'majrūr':'In the genitive case',
 'ḍammah':'The short u vowel above a letter',
 'ḍammatayn':'The double vowel mark pronounced un',
 'kasratayn':'The double vowel mark pronounced in',
 'mubtadaʾ':'The topic of the sentence',
 'khabar':'The news about the topic',
 'nakirah':'An indefinite noun',
 'maʿrifah':'A definite noun',
 'tanwīn':'A double vowel mark that adds an n sound in connected speech',
 'shaddah':'A mark that doubles a consonant',
 'kasrah':'The short i vowel below a letter',
 'manʿūt':'The noun being described',
 'naʿt':'An adjective describing a noun',
 'mudhakkar':'Masculine',
 'muʾannath':'Feminine',
 'tāʾ marbūṭah':'The final letter ة, often a feminine ending'
}
function markGrammar(root,introIndex=-1){
 const terms=new RegExp('(?<![\\p{L}])('+Object.keys(grammarGlosses).join('|')+')(?![\\p{L}])','giu')
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 const nodes=[]
 const seen=new Set()
 while(walker.nextNode()){
  const node=walker.currentNode
  if(!node.parentElement.closest('button,a,.grammarTerm,[lang=ar],#task'))nodes.push(node)
 }
 for(const node of nodes){
  const parts=document.createDocumentFragment()
  let start=0
  for(const match of node.data.matchAll(terms)){
   const key=match[0].toLowerCase()
   if(introIndex>=0&&!seen.has(key)){
    seen.add(key)
    const earlier=course.slice(0,introIndex).some(set=>[set[2],set[5]].some(text=>text.toLowerCase().includes(key)))
    if(!earlier)continue
   }

   const term=document.createElement('span')
   term.className='grammarTerm'
   term.tabIndex=0
   term.textContent=match[0]
   term.setAttribute('aria-description',grammarGlosses[key])
   parts.append(node.data.slice(start,match.index),term)
   start=match.index+match[0].length
  }
  if(start)node.replaceWith(parts,node.data.slice(start))
 }
}
const grammarTip=document.createElement('div')
grammarTip.hidden=true
grammarTip.className='grammarTip'
grammarTip.setAttribute('aria-hidden','true')
document.body.append(grammarTip)
const hideGrammarTip=()=>grammarTip.hidden=true
function showGrammarTip(e){
 const term=e.target.closest?.('.grammarTerm')
 if(!term)return
 grammarTip.textContent=term.getAttribute('aria-description')
 grammarTip.hidden=false
 const r=term.getBoundingClientRect(),w=grammarTip.offsetWidth,h=grammarTip.offsetHeight
 grammarTip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+(r.width-w)/2))+'px'
 grammarTip.style.top=(r.top>h+10?r.top-h-7:r.bottom+7)+'px'
}
document.addEventListener('pointerover',showGrammarTip)
document.addEventListener('pointerout',e=>{if(e.pointerType==='mouse'&&e.target.closest?.('.grammarTerm'))hideGrammarTip()})
document.addEventListener('focusin',showGrammarTip)
document.addEventListener('focusout',hideGrammarTip)
document.addEventListener('click',e=>{hideGrammarTip();showGrammarTip(e)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideGrammarTip()})
document.addEventListener('scroll',hideGrammarTip,true)
