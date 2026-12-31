import {sixteenClips} from './lesson-sixteen-audio.mjs'
import {fifteenWords} from './lesson-fifteen-audio.mjs'
import {fourteenWords} from './lesson-fourteen-audio.mjs'
import {thirteenWords} from './lesson-thirteen-audio.mjs'
import {twelveWords} from './lesson-twelve-audio.mjs'
import {elevenWords} from './lesson-eleven-audio.mjs'
import {tenWords} from './lesson-ten-audio.mjs'
import {nineWords} from './lesson-nine-audio.mjs'
import {eightWords} from './lesson-eight-audio.mjs'
import foundations from './course.mjs'
import {sevenWords} from './lesson-seven-audio.mjs'
import {sixWords} from './lesson-six-audio.mjs'
import {readFileSync,existsSync} from 'node:fs'
import {lines,recordings,dialogueClips,key,fullEndingClips} from './sentences.mjs'
import {data} from './site-data.mjs'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
const {assessment,checkpoints,divisions,topics,...lessonData}=data
const declare=obj=>Object.entries(obj).map(([k,v])=>'const '+k+'='+JSON.stringify(v)).join('\n')
const joinedWords={'وَهَذَا':'/audio/lesson-02/word-20.mp3','وَذَلِكَ':'/audio/lesson-02/word-21.mp3'}
export const lessonAudio=[...new Set([...data.words.map(w=>w.clip).filter(Boolean),...Object.values(sixteenClips),...Object.values(fifteenWords),...Object.values(fourteenWords),...Object.values(thirteenWords),...Object.values(sixWords),...Object.values(sevenWords),...Object.values(eightWords),...Object.values(joinedWords)])]
const freeReading="/audio/sentences/set-04-reading.wav"
const narrativeAudio=Object.fromEntries([36,40,44,48,52,56,60,64].map(n=>{
 const path='/audio/sentences/set-'+n+'-reading.'+(n===48?'wav':'mp3')
 return [n-1,existsSync(new URL('../../public'+path,import.meta.url))?path:null]
}))
const storyAudio=(story,count)=>Array.from({length:count},(_,i)=>'/audio/'+story+'/'+String(i+1).padStart(2,'0')+'.mp3')
export const passageOnly=new Set([...storyAudio('damascus',5),...storyAudio('voyage',8)])

narrativeAudio[3]=freeReading
export const resources=new Set([...Object.values(narrativeAudio).filter(Boolean),...Object.values(dialogueClips),...passageOnly,...Object.values(fullEndingClips),...Object.values(recordings),...lessonAudio,'/favicon.svg','/favicon.ico','/apple-touch-icon.png'])
export const readers=[
 [1,'Behind a cloud','النَّجْمُ مُنِيرٌ. الْقَمَرُ مَحْجُوبٌ.','the star|bright|the moon|hidden','The star is bright. The moon is hidden.','Each sentence has its own topic and news.',['What shines?','The star','The moon','Both','مُنِيرٌ describes the star.'],['What is hidden?','The moon','The star','Both','مَحْجُوبٌ follows the moon.']],
 [16,'An open window','الْبَابُ مُغْلَقٌ. النَّافِذَةُ وَاسِعَةٌ وَمَفْتُوحَةٌ.','the door|closed|the window|wide|and open','The door is closed. The window is wide and open.','Both feminine descriptions refer to the window.',['What is open?','The window','The door','Both','مَفْتُوحَةٌ describes the window.'],['Which detail is added by وَ?','The window is open.','The window is wide.','The door is closed.','The connector introduces the final detail.']]
]
export function adapt(path,s,preview=false){
 if(path.startsWith('curriculum/book-1/')){
  switch(path.split('/').pop()){
   case 'lessons-01-03.js':return declare(lessonData)+'\nconst citationFor=ref=>links[ref]'
   case 'practice.js':return declare({assessments:foundations.parts.map(p=>p.assessment).filter(Boolean)})+'\n'+read('practice.js')
   case 'readers.js':return declare({readerTitles:readers.map(r=>r.slice(0,2))})
   default:return ''
  }
 }
 switch(path){
  case 'styles/base/home.css':return s+read('lesson-layout.css')+read('graduation.css')+`
   #chapter #syllabus details.coursePart{display:block;width:100%}
   #chapter #syllabus .coursePart>summary.mapLabel{display:flex;align-items:center;justify-content:space-between;gap:1rem;cursor:pointer;white-space:normal;text-transform:none;letter-spacing:normal;text-align:left}
   #syllabus .coursePart>summary::after{content:'';flex:none;width:.5rem;height:.5rem;border:solid currentColor;border-width:0 1px 1px 0;transform:rotate(45deg)}
   #syllabus .coursePart[open]>summary::after{transform:rotate(225deg)}
   .sceneLookup{container-type:inline-size;margin-top:.75rem}
   .sceneLookup summary{cursor:pointer;text-align:center}
   .sceneLookup dl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:.75rem 0 0}
   .sceneLookup dl>div{padding:.6rem .25rem;text-align:center;border-top:1px solid color-mix(in srgb,currentColor 18%,transparent)}
   .sceneLookup dt[lang]{font-size:1.55rem;line-height:1.65}
   .sceneLookup dd{margin:0;font-size:.94rem;line-height:1.35;overflow-wrap:anywhere}
   @container(max-width:41rem){.sceneLookup dl{grid-template-columns:repeat(3,minmax(0,1fr))}}
   @container(max-width:30rem){.sceneLookup dl{grid-template-columns:repeat(2,minmax(0,1fr))}}
   .roomItems,.roomDesks{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-block:1rem}
   .roomItems button,.roomDesks button{color:inherit;border:1px solid #b69a60;padding:.6rem;min-width:0;background:transparent;border-radius:8px;font-size:1.25rem}
   .roomItems [aria-pressed=true]{background:#49334c;color:white;box-shadow:0 0 0 2px #dabc74}
   .roomDesks{grid-template-columns:1.35fr 1fr}
   .roomDesks button{border-bottom:6px double #b69a60;min-height:7rem}
   .roomDesks button:last-child{grid-column:1/-1;min-height:4rem;border:2px dashed #b69a60}
   .roomDesks button>div{font-size:1rem;background:#b69a6020}
   .grammarTerm{cursor:help;text-decoration:underline dotted;text-underline-offset:.18em}
   .grammarTip{position:fixed;z-index:10000;pointer-events:none;max-width:min(17rem,90vw);padding:.55rem .85rem;background:#302033;color:#fff9ea;border:1px solid #dabe80;border-radius:8px;font-size:1rem;line-height:1.4;text-align:center}
  `

  case 'components/landing.js':
   s=s.replace(/const chapters=[\s\S]*?const faqs=/, 'const chapters='+JSON.stringify(data.outlines.map(([title,intro,ar,en])=>[title,ar,intro,en]))+'\nconst faqs=')
    .replace('Study Arabic through the Madina books','Study Arabic with Udrusu Foundations')
    .replace('udrusu follows the grammar sequence of Madina Book 1 with original exercises.', 'Udrusu Foundations teaches Arabic grammar through short readings and exercises.')
    .replace(/\[\['01–08'.*?\]\]\.map/,JSON.stringify(divisions.map((title,i)=>[
     String(i+1).padStart(2,'0'),title,topics.filter(t=>checkpoints.filter(c=>c.end<t[1]).length===i).map(t=>t[0]).join(' · ')
    ]))+'.map')
    .replace('92 practice sets · 552 exercises',data.course.length+' practice sets · '+data.course.reduce((n,c)=>n+c[6].length,0)+' exercises')
    .replace('Six checkpoints bring familiar words together in new ways, with a final review after Lesson 23.', 'Each checkpoint reviews four lessons through a short reading.')
   break
  case 'components/journal.js':
   return s.replace('ar=a;body=en','ar=markedExcerpt(set,a);body=en')
  case 'components/notebook.js':
   s=declare({excerptBreaks:{46:[4,"…"],53:[3,"…"],54:[3,"۝"],59:[2,"۝"]},sixteenClips,freeReading,narrativeAudio,lessonLines:lines,sentenceFiles:recordings,fullEndingClips,dialogueClips,privateClips:[...passageOnly]})+'\n'+read('lesson-rules.js')+'\n'+read('lesson-layout.js')+'\n'+s.slice(s.indexOf('function home()'))
   break
  case 'components/completion.js':
   s=s.replace('function celebrateSet(){',`function celebrateSet(){
 if(lesson===63){
  const footer=el('desk').querySelector('section footer')
  footer?.insertAdjacentHTML('beforebegin','<div class="specimen" style="text-align:center"><small>The first sentence</small><div class="ar" lang="ar" dir="rtl">الْقَمَرُ مُنِيرٌ.</div><p>The moon is bright.</p><p>In Set 1, you read this sentence. Today, you read the whole story that began with it.</p><strong>One final checkpoint remains.</strong></div>')
 }`).replace("next===-7?'Book 1 complete'","next===-7?'All available sets complete'")
   break
  case 'components/lesson-intro.js':return s.replace("'Save excerpt'","companionCitations[lesson]?'Save both passages':'Save excerpt'").replace(" /　 Grammar"," /　 '+([19,23,27,31,35,39,43,47,51,55,59,63].includes(lesson)?'Reading':'Grammar')+'")
  case 'components/excerpts.js':
   return s.replace("function usage(index=lesson,reference=false){",`function usage(index=lesson,reference=false){
    const html=renderExcerpt(index,reference)
    if(index===61)return html.replace(/^(<article[^>]*>)/,"$1"+'<a target="_blank" rel="noopener" href="https://quran.com/1/6">Qur’an 1:6 ↗</a><div class="ar" lang="ar" dir="rtl"><button class="meaning" data-gloss="guide us">اهْدِنَا</button> <button class="meaning" data-gloss="the path">الصِّرَاطَ</button> <button class="meaning" data-gloss="straight">الْمُسْتَقِيمَ</button></div><div class="rendering">Guide us along the straight path.</div><hr class="laterDivider">')
    if(index!==48)return html
    const past='<a target="_blank" rel="noopener" href="https://quran.com/28/21">Qur’an 28:21 · Excerpt ↗</a><div lang="ar" dir="rtl"><button type="button" class="meaning" data-gloss="so he went out">فَخَرَجَ</button> <button type="button" class="meaning" data-gloss="from it">مِنْهَا</button></div><div class="rendering">So he went out of the city.</div><hr style="border:0;border-top:1px solid currentColor;opacity:.25;margin:1.2em 0">'
    return html.replace(/^(<article[^>]*>)/,"$1"+past)
   }
   function renderExcerpt(index,reference){`).replace("const [ref,ar,en,tip]","let [ref,ar,en,tip]").replace("if(reference){",`if(index===61)tip=['In اِهْدِنَا the first object is ـنَا, “us”. The second object is الصِّرَاطَ, the path we ask Allah to guide us to. It is manṣūb, so it ends in a fatḥah. Its adjective الْمُسْتَقِيمَ matches it in case and takes the same ending.<hr class="laterDivider">'+tip[0]]
   if(index===17){
    en='In a book.<br><a target="_blank" rel="noopener" href="https://quran.com/17/4">Qur’an 17:4 ↗</a><div class=ar lang=ar dir=rtl><button class=meaning data-gloss="in">فِي</button> <button class=meaning data-gloss="the Book">الْكِتَابِ</button></div>In the Book.'
   }
   if(index===30){
    en+='<br><a target="_blank" rel="noopener" href="https://quran.com/2/2">Al-Baqarah · Qur’an 2:2 · Excerpt ↗</a><div class=ar lang=ar dir=rtl><button type="button" class=meaning data-gloss="that">ذَٰلِكَ</button> <button type="button" class=meaning data-gloss="the Book">الْكِتَابُ</button></div>That is the Book.'
    tip=[tip[0]+'<span role="separator" style="display:block;border-top:1px solid currentColor;opacity:.2;margin:1em 0"></span>Here we’re comparing the gender of the pointing words. Distance alone doesn’t tell us whether to use “is” in English. In Al-Baqarah, <bdi dir="rtl">ذَٰلِكَ</bdi> points to <bdi dir="rtl">الْكِتَابُ</bdi>, a masculine noun. In the question to Mūsā, <bdi dir="rtl">تِلْكَ</bdi> points to his staff, a feminine noun.',tip[1]]
   }
   if(reference){`).replaceAll(".map((word,j)=>'<button",".map((word,j)=>excerptDivider(index,j)+'<button").replaceAll(".map((word,i)=>'<button",".map((word,i)=>excerptDivider(index,i)+'<button").replace("'91:1'","'91:1','88:10','1:4','111:5','20:17','80:1','54:1','1:5','88:1','107:3','96:1','23:118'").replace("h?'Hadith · Excerpt':","h?'Hadith · Excerpt':ref==='88:13–14'?'Qur’an · Verses':ref==='26:70–71'||ref==='24:58'?'Qur’an · Excerpts':")
  case 'learning/exercises.js':
   s=s.replace('sentenceFiles[items[i].normalize()]','sentenceClip(items[i].normalize(),lesson)')
   return read('room.js')+'\n'+read('glossary.js')+'\n'+s
    .replace('Choose tiles in Arabic reading order.',"Choose '+text.split(' ').length+' tiles in Arabic reading order.")
    .replace(/^draw\(\)$/m,'draw()\nroomPractice()').replace('if(exercise)exerciseTools()', "markGrammar(el('desk').querySelector('section'),exercise?-1:lesson)\nif(exercise)exerciseTools()")
    .replace(/el\('response'\).innerHTML=.*/,line=>line+"\nmarkGrammar(el('response'))")
  case 'account/session.js':
   if(!preview)s=s.replace('...params,action,id:',"...params,action,course:'foundations',id:").replace('/20 best','/6 best')
   if(preview)s=s.replace(/async function call[\s\S]*?function changed/,read('local-account.js')+'\nfunction changed')
    .replace('/20 best','/6 best')
   break
  case 'learning/gates.js':s=s.replace(/const checkpoints=[\s\S]*?const roman/,declare({checkpoints,divisions})+'\nconst roman');break
  case 'learning/review.js':s=s.replace("production(i,Math.random()<.5?0:1)","production(i,0)").replace("if(k==='write')list=sets().map(i=>production(i,0))","if(k==='write')list=sets().map(i=>production(i,0)).filter(t=>t.kind==='write')");break
  case 'learning/week.mjs':s=s.slice(0,s.indexOf('export const topics'))+declare({topics});break
  case 'learning/concepts.js':s=s.replace(/function questionTopic[\s\S]*?state.concepts/,'const questionTopic=topicOf\nstate.concepts');break
  case 'learning/reading.js':s=s.split('function reading()')[0];break
  case 'learning/exam.js':
   s=s.slice(s.indexOf('let placed'),s.indexOf('function exam(n)')).replace('t.options.length-1',"t.b.split(' ').length").replace('run[pos].options.length-1',"run[pos].b.split(' ').length")
   break
  case 'learning/grading.js':
   s=s.replace('Choose the tiles in order, leaving one unused.',"Choose '+t.b.split(' ').length+' tiles in Arabic reading order.")
    .replace('else hints.forEach(hint=>hint.remove())',"else if(k!=='tiles')hints.forEach(hint=>hint.remove())")
    .replace('return grade(given===t.b,explainChoice(given,t.b))','const accepted=checkpointTileCorrect(t,given);return grade(accepted,accepted?"":explainChoice(given,t.b))')
   s=s.replaceAll('test===6','test===checkpoints.length')
   s=s.replace("['قلم','كتاب','هذا']","['الْقَمَرُ','النَّجْمُ','مُنِيرٌ']")
   s=s.replace("</progress><h2>'+head","</progress>'+(t.scene?sceneCard(t.set):'')+'<h2>'+head")
   break
  case 'learning/checkpoints.js':
   s=s.replace("+previousResults(n)",`+(passed(n)&&course[checkpoints[n-1].end]?'<div class="cpActions"><button type="button" onclick="H.done();grammar.begin('+checkpoints[n-1].end+')">'+(saved[checkpoints[n-1].end]?'Review':'Start')+' Lesson '+(1+checkpoints[n-1].end/4)+' →</button></div>':'')+previousResults(n)`)
   s=s.replaceAll('/20','/6').replaceAll('20 questions','6 questions').replace('of 20 answered','of 6 answered').replace('16 correct','5 correct').replace('Pass with 16','Pass with 5').replace('max="20"','max="6"').replace('Each submitted answer is saved to your account. You can continue on another device once it’s synced.','Read the scene and use the word lookup whenever you need it. Each answer is saved in this browser.').replace('Saved to account','Saved locally')
   break
  case 'components/reports.js':
   s=s.replace('n===6&&graduated()', 'n===checkpoints.length&&graduated()').replace('Book 1 record','View completion record')
   s=s.replaceAll('16/20','5/6').replaceAll('/20','/6').replaceAll('/ 20','/ 6').replaceAll('>=16','>=5').replaceAll('score*5','Math.round(score*100/6)').replace('right*5','Math.round(right*100/6)').replace('16-right','5-right').replace('right===15','right===4').replace("n===6?'You’ve completed Madina Book 1.'","checkpoints[n-1].end===course.length?'You’ve completed Part '+roman[n]+'.':n===1?'You’ve completed the first part of Foundations.'")
   break
  case 'components/milestones.js':
   s=s.replace(/^const divisions=.*$/m,'').replace('complete(6)','complete(checkpoints.length)').replace('20/20','6/6').replace('||0)),20','||0)),6').replace('Master 100 words','Master 10 words').replace('r.mastered,100','r.mastered,10').replace('Finish all sets and pass six checkpoints\',graduated()?6:Math.min(5,r.passed),6','Complete all 64 sets and pass four checkpoints\',graduated()?4:Math.min(3,r.passed),4')
   s=s.replace('||state.seals?.[i]===true','||(i!==6&&state.seals?.[i]===true)')
    .replace('length>=16','length>=5').replace('dates.length===6','dates.length===checkpoints.length')
    .replace('Book 1 report & certificate','View completion record')
    .replace('Book 1 · Completion','Foundations · Completion').replace('Madina Arabic · Book 1','Udrusu').replace('Book 1 complete','Foundations complete')
    .replace('23 lessons · 92 sets · 552 exercises','16 lessons · 64 sets · 384 exercises · 4 checkpoints')
    .replaceAll(' / 20',' / 6').replace('Prepare for Book 2','Keep practising').replace('Book 2 is not available yet. ','')
    .replace('MADINA ARABIC   /   BOOK 1','UDRUSU   /   FOUNDATIONS').replace('23 lessons and 92 practice sets','16 lessons and 64 practice sets')
    .replace('six assessments in Madina Arabic Book 1','four checkpoints in Udrusu Foundations')
    .replace('Madina Book 1 · Academic record','Foundations · Academic record').replace('23 lessons   ·   92 sets   ·   552 exercises','16 lessons   ·   64 sets   ·   384 exercises')
    .replace('Udrusu-Book-1-','Udrusu-Foundations-').replace('#102d28','#302033')
    .replace(/function graduation\([\s\S]*?(?=async function bookPDF)/,()=>read('graduation.js'))
   break
  case 'audio/words.js':
   s=s.replaceAll('w.set===lesson','(w.set===lesson||w.reviewSets?.includes(lesson))')
   s=s.replace('const pronunciations=new Map()', 'const pronunciations=new Map('+JSON.stringify(Object.entries({...sixWords,...sevenWords,...eightWords,...nineWords,...tenWords,...elevenWords,...twelveWords,...fourteenWords,...thirteenWords,...joinedWords,...fifteenWords}))+')')
   s=s.replace(/^const pauseFormIds=.*$/m,"const pauseFormIds=new Set(words.flatMap((w,i)=>['/audio/foundations/vocab-11.mp3','/audio/foundations/vocab-18.mp3','/audio/foundations/vocab-36.mp3','/audio/lesson-03/word-28.mp3','/audio/sentences/lesson07-08.mp3'].includes(w.clip)?[i+1]:[]))").replace("i===6?", "false?").replace(/^const wordPath=.*$/m,"const wordPath=i=>words[i]?.clip").replace(/^function recordedExample.*$/m,"function recordedExample(){return null}")
   break
  case 'learning/skills.js':
   s=s.replace(/const transformations=[\s\S]*?function transformTasks/,`const transformations=[
    [3,'The moon is now visible.','الْقَمَرُ مَحْجُوبٌ','الْقَمَرُ ظَاهِرٌ','Only the news changes.','النَّجْمُ مُنِيرٌ'],
    [10,'Turn the caption into “The door is open.”','الْبَابُ الْمَفْتُوحُ','الْبَابُ مَفْتُوحٌ','The news loses its article.','الْقَمَرُ مُغْلَقٌ'],
    [14,'Describe the open window instead.','الْبَابُ مَفْتُوحٌ','النَّافِذَةُ مَفْتُوحَةٌ','Both words change together.']]
   function transformTasks`).replace('&&![6,18,24,73].includes(i)','').replace(/ if\(saved\[8\][\s\S]*? for\(const i of shuffle\(phrases/,' for(const i of shuffle(phrases')
   break
  case 'learning/tutor.js':
   s=s.replace('const ref=citationFor(extracts[i][0])','const ref=source&&citationFor(extracts[i][0])')
   s=s.slice(0,s.indexOf(' if(meaning||mode===3'))+` const entry=words.find(w=>w.set<=i&&tutorKey(w.ar)===key)
 if(entry&&meaning)return reply(word,entry.en+' · '+translation,[entry.set])
 return meaning?reply('Meaning',translation):reply('Grammar · Set '+num(i),course[i][5])
}`
   break
  case 'components/vocabulary.js':
   s=s.replace('هَذَا قَلَمٌ','الْقَمَرُ مُنِيرٌ').replace('This is a pen.','The moon is bright.').replace('hear each word, ','')
   break
  case 'components/grammar.js':s=s.replace('an explanation of هَذَا and how','an explanation of how');break
  case 'components/dashboard.js':{
   const prompts=[
    'Describe the moon in two Arabic words.',
    'Which word tells us something about the star?',
    'Describe what you can see when the clouds clear.',
    'Which object is visible at sunset?',
    'How does the ending change when you add the article?',
    'Why can you hear the l in al-qamar but not in ash-shams?',
    'Join “the moon” and “the star” without pausing.',
    'How do two people know which door they mean?',
    'Where does the article go when you describe a particular book?',
    'Turn a description into a complete sentence.',
    'How do you describe a book without specifying which one?',
    'Compare three ways to use the same noun and adjective.',
    'How can you recognise a feminine noun?',
    'Describe an open door and an open window.',
    'Join two descriptions of the same door.',
    'Which word identifies the window, and which describes its size?',
    'Say where the book is using “in” or “on”.',
    'Compare “in a house” with “in the house”.',
    'Ask about the pen’s location and give a short reply.',
    'Find the books, the bag and the pen in a room with two desks.',
    'How do you say who owns the book?',
    'What happens to tanwīn when two nouns form an iḍāfah?',
    'Compare the door of a house with the door of a particular house.',
    'Follow the connection between the key, the door and the house.',
    'Replace a repeated noun with a pronoun.',
    'How do you show who owns a book or a bag?',
    'Trace the ending that means “its” back to the owner.',
    'Work out which belongings are Bilal’s and which are Maryam’s.',
    'Introduce yourself and name something you own.',
    'How does “you” change when you address Bilal or Maryam?',
    'Point out a book and a bag, near and far.',
    'Follow the conversation to find out who owns each item.',
    'How much can a single past-tense verb tell you?',
    'Identify the person who performed each action.',
    'Compare how you describe Khalid’s arrival and Maryam’s.',
    'Where do Khalid and Maryam sit when they arrive?',
    'Compare sitting down with opening a door.',
    'How does the ending of a direct object change?',
    'Who helped whom? Compare the endings on both nouns.',
    'Who helps the teacher, and whom does he help in turn?',
    'How do you say “I opened” and “we opened”?',
    'How does “you opened” change when you address Maryam?',
    'Where is the subject in a past-tense verb?',
    'Maryam arrives in class without her book.',
    'Did he go out immediately or some time later?',
    'Trace a journey from the house to the mosque.',
    'Who arrived first, Bilal or Saʿīd?',
    'Follow Bilal through the village to the mosque.',
    'Compare “he wrote” with “he writes”.',
    'Who is writing the letter?',
    'Is Ahmad reading now or every day?',
    'What happened at Ahmad’s bakery yesterday?',
    'How do you describe a group of engineers?', 'Compare one gate with several gates.', 'Why do books take a feminine singular description?', 'Who put the stories on the shelves?',
    'Are you asking who opened the door or what was opened?', 'How do you ask whether the shop is open?', 'How do you say you don’t drink coffee?', 'Who is the extra cup for?',
    'How do you ask someone to open the door?', 'How do you ask for guidance?', 'Did we help or did he help us?', 'What does Salim bring his guest?'
   ]
   // Keep the two sides of a focus example together, even in dialogue sets.
   const focusPairs=data.course.map((c,index)=>{
    if(index===63)return ['الْقَمَرُ مُنِيرٌ، وَالطَّرِيقُ طَوِيلٌ.','The moon is bright, and the road is long.']
    if(index===59)return ['مَاذَا يَشْرَبُ؟','What does he drink?']
    if(index===55)return ['الْأَبُ مُهَنْدِسٌ وَالْأُمُّ مُعَلِّمَةٌ.','The father is an engineer and the mother is a teacher.']
    if(index===5)return ['الْقَمَرُ','the moon']
    if(index===29)return ['أَنْتَ مُجْتَهِدٌ','You are hardworking (to Bilal).']
    if(index===31)return ['هَذَا كِتَابُكِ، وَهَذَا كِتَابِي.','This is your book, and this is my book.']
    if(index===4)return ['الْكِتَابُ','the book']
    if(index===21)return ['كِتَابُ طَالِبٍ','a student’s book']
    return [c[3],c[4]].map(t=>t.split(/(?<=[.؟?])\s+|\s*·\s*/u)[0])
   })
   s=declare({dashboardPrompts:prompts,focusPairs})+'\n'+s
    .replace("'Example · '+course[i][4]", "dashboardPrompts[i]||'Continue this set.'")
    .replaceAll('course[j][3]','focusPairs[j][0]').replaceAll('course[j][4]','focusPairs[j][1]')
    .replace("'<p>'+course[j][2]+'</p>'","'<p>'+guides[j][4]+'</p>'")
    .replace("' · Set '+num(i)", "' · Set&nbsp;'+num(i)")
    .replace('View academic record','View completion record').replace('Book 1 complete','Foundations complete').replace('Your report and certificate are ready.','Your certificate and checkpoint scores are ready.');break
  }
  case 'components/quran.js':return read('library.js')
  case 'curriculum/quran-index.js':case 'curriculum/passages.js':return ''
 }
 if(!preview)s=s.replaceAll('guestStudy','foundationsGuest').replaceAll('Saved locally','Saved to account').replaceAll('Each answer is saved in this browser.','Your answers sync to your account.')
 return s.replaceAll('23 lessons',data.outlines.length+' lessons').replaceAll('Madina Arabic · Book 1','Udrusu Foundations').replaceAll('Madina · Book 1','Udrusu Foundations').replaceAll('Madina Book 1','Udrusu Foundations').replaceAll('MADINA BOOK 1','UDRUSU FOUNDATIONS').replaceAll('Madina Arabic','Udrusu Arabic').replaceAll('Book 1 complete','Foundations complete').replaceAll('Book 1','Foundations')
}
