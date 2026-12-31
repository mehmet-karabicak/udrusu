// Answers are drawn from the displayed text, Foundations and completed examples only.
const tutorTokens=text=>text.trim().split(/\s+/).filter(w=>/[ء-ي]/.test(w))
const tutorKey=w=>clean(w||'').replace(/[،؛ۖۚۗۙۛۘ]/g,'')
const tutorSources=(i,source)=>source?extracts[i].slice(1,3):course[i].slice(3,5)
function openTutor(b){
 const d=b.nextElementSibling
 if(!d.querySelector('form'))askView(d,d.dataset.exercise?'exercise':false)
 d.showModal()
 d.querySelector('header strong').focus({preventScroll:true})
}
function askBox(i,floating=false,exercise=null){
 if(!acct.active)return ''
 if(floating)return '<button type=button class=tutorBubble title="Ask Udrusu" aria-label="Ask Udrusu" aria-haspopup="dialog" onclick="H.openTutor(this)"><img alt="" src="/favicon.svg?v=kufic02n"><svg aria-hidden="true" viewBox="0 0 22 22"><path fill-rule="evenodd" d="M11 0a11 11 0 1 0 0 22a11 11 0 1 0 0-22 M7 6.6Q8.5 4.6 11 4.6C16 4.6 16 9 13 11Q11.8 12 11.8 13.4H9.5Q9.4 11 11.4 9.5C14 7.4 11 5.3 8.5 8.1Z M10.7 14.7a1.4 1.4 0 1 0 0 2.8a1.4 1.4 0 1 0 0-2.8"/></svg></button><dialog data-exercise="'+(exercise??'')+'" class="askBox tutorPanel" aria-label="Ask Udrusu" data-set="'+i+'"></dialog>'
 return '<details class=askBox data-set="'+i+'" ontoggle="if(this.open&&!this.querySelector(\'form\'))H.askView(this,false)"><summary>Ask Udrusu</summary></details>'
}
function askView(box,source){
 const i=Number(box.dataset.set),exercise=box.dataset.exercise
 const current=source==='exercise'
 source=source===true||source==='excerpt'
 const [text]=tutorSources(i,source)
 const question=current?course[i][6][Number(exercise)]:null
 box.dataset.current=current?'1':'0'
 const ref=extracts[i]&&citationFor(extracts[i][0])[0]
 box.dataset.source=source?'1':'0'
 const floating=box.tagName==='DIALOG'
 const head=floating?'<header><img src="/favicon.svg?v=kufic02n" width="34" height="34" alt=""><strong tabindex=-1 style="outline:none">Ask Udrusu</strong><button type=button aria-label="Close tutor" onclick="this.closest(\'dialog\').close()">×</button></header>':'<summary>Ask Udrusu</summary>'
 const options=[...(exercise?[['exercise','Current question · '+(Number(exercise)+1)]]:[]),['lesson','Lesson example'],...(ref?[['excerpt',ref]]:[])]
 const tabs=options.length===1?'<small>Set '+num(i)+' · Lesson example</small>':'<select aria-label="Choose a text" onchange="H.askView(this.closest(&quot;.askBox&quot;),this.value)">'+options.map(([v,label])=>'<option value="'+v+'" '+(v===(current?'exercise':source?'excerpt':'lesson')?'selected':'')+'>'+esc(label)+'</option>').join('')+'</select>'
 const actions=[source?'Language notes':'Grammar','Meaning','Seen before?']
 box.innerHTML=head+'<form onsubmit="event.preventDefault();H.askAnswer(this)">'+
 '<div class=askScroll>'+tabs+
 (current?'<div class=askExercise>'+isolateArabic(esc(question[2]))+'</div>':
 '<div class=askSentence lang=ar dir=rtl>'+text.trim().split(/\s+/).map(w=>/[ء-ي]/.test(w)?'<button type=button aria-pressed=false onclick="H.askWord(this)">'+esc(w)+'</button>':esc(w)).join(' ')+'</div>'+
 '<div class=askHint>Tap a word to explore it</div>'+
 '<div class=askSuggestions>'+actions.map((s,k)=>'<button type=button onclick="H.askAnswer(this.form,'+k+')">'+s+'</button>').join('')+'</div>'+
 '')+
 '<div class=askReply role=log aria-live=polite></div></div>'+
 '<div class=askBottom><div class=askCompose><input name=question aria-label="Ask about this text" autocomplete=off dir=auto maxlength=400 required placeholder="Ask about this '+(current?'question':source?'excerpt':'sentence')+'…"><button type=submit aria-label="Send question"><svg viewBox="0 0 24 24" width=22 height=22 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden=true><path d="M12 20V4M5 11l7-7 7 7"/></svg></button></div>'+
 (source?'<small>Foundations notes · Language only</small>':'<small class=askQuota>'+acct.quota()+'</small><details class=askInfo><summary>How answers work</summary><small>Word taps and shortcuts use Foundations. AI requires verified email. Typed questions, this lesson, completed set numbers and up to two recent exchanges may go to OpenAI. AI can make mistakes.</small></details>')+'</div></form>'
 box.querySelector('form').turns=[]
}
function askWord(b){
 const on=b.getAttribute('aria-pressed')!=='true'
 b.form.querySelectorAll('.askSentence button').forEach(x=>x.setAttribute('aria-pressed',String(x===b&&on)))
 if(b.form.busy)return
 askAnswer(b.form,on?3:0)
}
async function askAnswer(form,mode){
 if(form.busy||mode==null&&!form.elements.question.value.trim())return
 const box=form.closest('.askBox'),i=Number(box.dataset.set),source=box.dataset.source==='1'
 const buttons=[...form.querySelectorAll('.askSentence button')]
 const question=mode==null?form.elements.question.value.trim():''
 const mentioned=tutorTokens(question).map(tutorKey)
 if(mentioned.length){
  const index=buttons.findIndex(b=>mentioned.includes(tutorKey(b.textContent)))
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)))
 }
 const index=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true')
 const result=tutorReply(i,source,index,question,mode)
 const request=question.toLowerCase().replace(/[?.,!]/g,'').replace(/\bplease\b/g,'').trim().replace(/\s+/g,' ')
 const wantsExamples=/^((can|could|would) you )?((give|show|provide|share)( me| us)? )?((some|a few|a|an|another|more|other|different|sentence) )*examples?( (of|for|from) (this|the)( rule| set| lesson| grammar)?)?$/.test(request)
 const examples=!source&&wantsExamples&&typeof tutorExamples!=='undefined'&&tutorExamples[i]
 if(examples?.length){
  form.elements.question.value=''
  const output=form.querySelector('.askReply')
  const line=document.createElement('div')
  line.innerHTML='<p class=askMine>'+esc(question)+'</p><strong>Examples · Set '+num(i)+'</strong>'+examples.map(text=>'<p>'+isolateArabic(esc(text))+'</p>').join('')
  output.append(line)
  const scroll=form.querySelector('.askScroll')
  scroll.scrollTop=scroll.scrollHeight
  return
 }
 if(box.dataset.current==='1'&&result.title!=='Language questions only'){
  result.title='Related rule'
  result.text=course[i][5]
  result.refs=[]
 }
 const ref=citationFor(extracts[i][0])
 const output=form.querySelector('.askReply')
 const line=document.createElement('div')
 output.append(line)
 const scroll=form.querySelector('.askScroll')
 const show=()=>{scroll.scrollTop=scroll.scrollHeight}
 const prompt=question?'<p class=askMine>'+esc(question)+'</p>':''
 let status=''
 if(question&&!source&&result.title!=='Language questions only'){
  form.busy=true
  const submit=form.querySelector('[type=submit]')
  submit.disabled=true
  form.elements.question.value=''
  line.innerHTML=prompt+'<p>Thinking…</p>'
  show()
  try{
   const r=await acct.ask({set:i,...(box.dataset.current==='1'?{exercise:Number(box.dataset.exercise)}:{}),word:index,question,history:form.turns.slice(-2)})
   if(r.answer){
    form.turns.push([question,r.answer.slice(0,700)])
    line.innerHTML=prompt+'<strong>Ask Udrusu · AI</strong><p>'+isolateArabic(esc(r.answer))+'</p>'
    show()
    return
   }
   status=r.verificationRequired?(r.mailAvailable===false?'AI requires a verified email. Email verification is unavailable on this server. ':'Verify your email in Settings to use AI. '):r.monthlyLimit?'Free AI is paused until next month. ':r.limited?'Daily AI limit reached. ':r.offline?'':'AI unavailable. '
  }catch{status='AI unavailable. '}
  finally{form.busy=false;submit.disabled=false}
 }
 if(mode==null&&!form.busy&&form.elements.question.value.trim()===question)form.elements.question.value=''
 line.innerHTML=prompt+(status?'<small>'+status+'Using Foundations notes.</small><br>':question?'<small>Foundations notes</small><br>':'')+'<strong>'+esc(result.title)+'</strong><p>'+isolateArabic(esc(result.text))+'</p>'+
 (result.refs||[]).map(j=>button('Set '+num(j)+' · '+esc(course[j][0])+' ↗','note('+j+')')).join('')+
 (source?'<a href="'+esc(ref[1])+'" target=_blank rel=noopener>'+esc(ref[0])+' ↗</a>':'')
 show()
}
function tutorReply(i,source,index,question,mode){
 const [text,translation]=tutorSources(i,source),tokens=tutorTokens(text)
 const q=question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),set=i+1
 const reply=(title,text,refs=[])=>({title,text,refs:refs.filter(j=>j!==i&&saved[j]).slice(0,3)})
 const fallback=()=>reply('Try a more specific question','I couldn’t match that to a Foundations explanation. You can select a word, ask about its ending or choose one of the questions above.')
 if(/tafs[iīe]+r|fatwa|halal|haram|ruling|permissible|sinful|theolog|interpretation|تفسير|حكم|حرام|حلال/.test(q))return reply('Language questions only','I can help with Arabic vocabulary and grammar. For tafsīr or religious rulings, please consult a qualified scholar.')
 const word=tokens[index],key=tutorKey(word)
 if(mode===2||/seen|before|earlier|previous|where.*learn|already/.test(q)){
  const group=topics.find(t=>t.includes(set))
  const refs=sets().filter(j=>j!==i&&(key?tutorTokens(course[j][3]).some(w=>tutorKey(w)===key):group?.includes(j+1))).reverse()
  return reply(key?'Other examples of '+word:'Related grammar',refs.length?'From your completed sets, compare '+course[refs[0]][3]+' — '+course[refs[0]][4]:'I couldn’t find another completed lesson example '+(key?'with that spelling.':'in this grammar topic.'),refs)
 }
 if(mode===1)return reply('Sentence meaning',translation)
 const meaning=/mean|translat|english|معنى/.test(q)
 const grammar=/grammar|why|explain|ending|kasr|damm|ḍamm|fath|fatḥ|tanw|idaf|iḍāf|gender|plural|singular|dual|pronoun|verb|noun|article|case|لماذا|كسرة|تنوين/.test(q)
 if(mode==null&&tutorTokens(question).length&&!word)return reply('Word outside this example','Please select the word in the example above so I can explain it in context.')
 if(mode==null&&!meaning&&!grammar&&!/\bis\b.*(missing|go)|where.*\bis\b|copula|to be/.test(q)&&!tutorTokens(q).length)return fallback()
 if(source){
  if(meaning&& !word)return reply('Excerpt meaning',translation)
  const gloss=word?meanings[i][index]:''
  return reply(word?word+' · '+gloss:'Language notes',extracts[i][3][0])
 }
 if(meaning||mode===3||(!grammar&&tutorTokens(q).length)){
  const entry=words.find(w=>w.set<=i&&tutorKey(w.ar)===key&&(key!=='من'||w.ar[1]===word[1]))
  if(entry)return reply(word,entry.en+' — '+translation,[entry.set])
  if(meaning)return reply('Sentence meaning',translation)
 }
 if(mode===0)return reply('How it works',course[i][5])
 if(/where.*\bis\b|\bis\b.*missing|no (?:word for )?[“"‘]?is\b|missing.*\bis\b|copula|to be/.test(q)&&/\bis\b/i.test(translation)&&!/kasr|tanw|damm|ending|gender|feminine|masculine|plural|article|dual|idaf/.test(q))
  return reply('Where English adds “is”','In a present-tense sentence like هَذَا قَلَمٌ, Arabic places “this” and “a pen” together. English supplies “is” to connect them. That is why you won’t find a separate word for it here.',[0])
 if(set===24||set===28||set===67){
  if(key==='لمن'||key==='لبلال'||/kasr|belong|owner/.test(q))return reply('Asking about ownership','The لِـ in لِمَنْ means “to” and مَنْ means “whom”. In the answer لِبِلَالٍ, that same preposition puts بِلَالٍ in the genitive. You hear “-in” because the name also carries tanwīn.',[12,23])
 }
 if([17,18,19,20,90].includes(set)&&(/kasr|tanw|idaf|ending|genitive/.test(q)||mode===3)){
  const example={17:'كِتَابُ بِلَالٍ',18:'كِتَابُ الطَّالِبِ',19:'مَكْتَبِ الْمُعَلِّمِ',20:'اسْمُ الطَّالِبِ',90:'كِتَابُ أَحْمَدَ'}[set]
  const [first,last]=example.split(' ')
  return reply('How the two nouns fit together',first+' begins an iḍāfah, so it loses its tanwīn. '+last+' identifies whose it is and is genitive. '+(set===90?'أَحْمَدَ is a diptote, so the genitive ending here is a fatḥah. Compare بِلَالٍ in the first phrase.':set===17?'The two marks under the last letter of بِلَالٍ give the sound “-in”.':'The article الـ rules out tanwīn, so you see one kasrah on the final word.'),[16,17,84])
 }
 const previous=tokens[index-1]
 const prep=['في','على','إلى','من'].includes(tutorKey(previous))&&!previous?.startsWith('مَ')
 const kasrah=/kasr|genitive|كسرة/.test(q)
 const target=word||tokens.find((w,k)=>kasrah&&/[ٍِ][.؟]?$/.test(w)&&['في','على','إلى','من'].includes(tutorKey(tokens[k-1])))
 const before=word?previous:tokens[tokens.indexOf(target)-1]
 if(target&&(!word||prep)&&/[ٍِ][.؟]?$/.test(target))
  return reply('Why the ending changes',before+' is a preposition. It puts the following noun '+target+' in the genitive case (majrūr). Here you hear '+(/ٍ/.test(target)?'“-in” because the noun has kasratayn.':'“-i” because the last letter carries a kasrah.'),[12,15])
 if(set>=73&&set<=80&&set!==77&&(/tanw|idaf|ending|number|kasr|تنوين/.test(q)||mode===3))
  return reply('Counting with an iḍāfah',set===79?course[i][5]:set<78?'In ثَلَاثَةُ كُتُبٍ, the number loses the tanwīn of ثَلَاثَةٌ because it begins an iḍāfah. The plural noun كُتُبٍ is genitive.':'In ثَلَاثُ سَاعَاتٍ, the number starts an iḍāfah and loses the tanwīn of ثَلَاثٌ. The plural noun سَاعَاتٍ is genitive.',[16,72,77])
 if((word&&/ٌ[.؟،]?$/.test(word)||!word&&/ٌ/.test(text))&&/tanw|ending|damm|تنوين/.test(q))
  return reply('The double ending','The double ḍammah on '+(word||tokens.find(w=>w.includes('ٌ')))+' is tanwīn. You hear “-un” when reading on. '+(saved[8]?'Compare كِتَابٌ with الْكِتَابُ. The definite article and tanwīn do not occur together.':'Set 9 compares a book with the book.'),[0,8])
 if(mode===3||grammar)return reply('Related note · Set '+num(i),course[i][5])
 return fallback()
}
