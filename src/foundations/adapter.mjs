import {eightWords} from './lesson-eight-audio.mjs'
import foundations from './course.mjs'
import {sevenWords} from './lesson-seven-audio.mjs'
import {sixWords} from './lesson-six-audio.mjs'
import {readFileSync} from 'node:fs'
import {lines,recordings,dialogueClips,key} from './sentences.mjs'
import {data} from './site-data.mjs'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
const {assessment,checkpoints,divisions,topics,...lessonData}=data
const declare=obj=>Object.entries(obj).map(([k,v])=>'const '+k+'='+JSON.stringify(v)).join('\n')
const joinedWords={'وَهَذَا':'/audio/lesson-02/word-20.mp3','وَذَلِكَ':'/audio/lesson-02/word-21.mp3'}
export const lessonAudio=[...new Set([...data.words.map(w=>w.clip).filter(Boolean),...Object.values(sixWords),...Object.values(sevenWords),...Object.values(eightWords),...Object.values(joinedWords)])]
const paths=group=>group.flatMap(line=>line.split(/(?<=[.؟])\s+/u)).map(s=>recordings[key(s)]).filter(Boolean)
const shared=new Set(paths(lines.filter((_,i)=>i%4!==3).flat()))
const grammarText=[read('lesson-rules.js'),...data.course.flatMap(c=>[c[2],c[5]])].join('\n').normalize()
for(const [text,path] of Object.entries(recordings))if(grammarText.includes(text))shared.add(path)
export const passageOnly=new Set([...Object.values(dialogueClips),...paths(lines.filter((_,i)=>i%4===3&&i!==31).flat()).filter(p=>!shared.has(p))])
export const resources=new Set([...passageOnly,...Object.values(recordings),...lessonAudio,'/favicon.svg','/favicon.ico','/apple-touch-icon.png'])
const readers=[
 [1,'Behind a cloud','النَّجْمُ مُنِيرٌ. الْقَمَرُ مَحْجُوبٌ.','the star|bright|the moon|hidden','The star is bright. The moon is hidden.','Each sentence has its own topic and news.',['What shines?','The star','The moon','Both','مُنِيرٌ describes the star.'],['What is hidden?','The moon','The star','Both','مَحْجُوبٌ follows the moon.']],
 [16,'An open window','الْبَابُ مُغْلَقٌ. النَّافِذَةُ وَاسِعَةٌ وَمَفْتُوحَةٌ.','the door|closed|the window|wide|and open','The door is closed. The window is wide and open.','Both feminine descriptions refer to the window.',['What is open?','The window','The door','Both','مَفْتُوحَةٌ describes the window.'],['Which detail is added by وَ?','The window is open.','The window is wide.','The door is closed.','The connector introduces the final detail.']]
]
export function adapt(path,s,preview=false){
 if(path.startsWith('curriculum/book-1/')){
  switch(path.split('/').pop()){
   case 'lessons-01-03.js':return declare(lessonData)+'\nconst citationFor=ref=>links[ref]'
   case 'practice.js':return declare({assessments:foundations.parts.map(p=>p.assessment)})+'\n'+read('practice.js')
   case 'readers.js':return declare({readers})
   default:return ''
  }
 }
 switch(path){
  case 'styles/base/home.css':return s+read('lesson-layout.css')+`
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
   .roomItems [aria-pressed=true]{background:#17483e;color:white;box-shadow:0 0 0 2px #dabc74}
   .roomDesks{grid-template-columns:1.35fr 1fr}
   .roomDesks button{border-bottom:6px double #b69a60;min-height:7rem}
   .roomDesks button:last-child{grid-column:1/-1;min-height:4rem;border:2px dashed #b69a60}
   .roomDesks button>div{font-size:1rem;background:#b69a6020}
   .grammarTerm{cursor:help;text-decoration:underline dotted;text-underline-offset:.18em}
   .grammarTip{position:fixed;z-index:10000;pointer-events:none;max-width:min(17rem,90vw);padding:.55rem .85rem;background:#11332e;color:#fff9ea;border:1px solid #dabe80;border-radius:8px;font-size:1rem;line-height:1.4;text-align:center}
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
  case 'components/notebook.js':
   s=declare({lessonLines:lines,sentenceFiles:recordings,dialogueClips,privateClips:[...passageOnly]})+'\n'+read('lesson-rules.js')+'\n'+read('lesson-layout.js')+'\n'+s.slice(s.indexOf('function home()'))
   break
  case 'components/lesson-intro.js':return s.replace(" /　 Grammar"," /　 '+([19,23,27,31].includes(lesson)?'Reading':'Grammar')+'")
  case 'components/excerpts.js':
   return s.replace("const [ref,ar,en,tip]","let [ref,ar,en,tip]").replace("if(reference){",`if(index===17){
    en='In a book.<br><a target="_blank" rel="noopener" href="https://quran.com/17/4">Qur’an 17:4 ↗</a><div class=ar lang=ar dir=rtl><button class=meaning data-gloss="in">فِي</button> <button class=meaning data-gloss="the Book">الْكِتَابِ</button></div>In the Book.'
   }
   if(index===30){
    en+='<br><a target="_blank" rel="noopener" href="https://quran.com/2/2">Al-Baqarah · Qur’an 2:2 · Excerpt ↗</a><div class=ar lang=ar dir=rtl><button type="button" class=meaning data-gloss="that">ذَٰلِكَ</button> <button type="button" class=meaning data-gloss="the Book">الْكِتَابُ</button></div>That is the Book.'
    tip=[tip[0]+'<span role="separator" style="display:block;border-top:1px solid currentColor;opacity:.2;margin:1em 0"></span>In Al-Baqarah, <bdi dir="rtl">ذَٰلِكَ</bdi> points to <bdi dir="rtl">الْكِتَابُ</bdi>, a masculine noun. In the question to Mūsā, <bdi dir="rtl">تِلْكَ</bdi> points to his staff, a feminine noun.',tip[1]]
   }
   if(reference){`).replace("'91:1'","'91:1','88:10','1:4','111:5','20:17'")
  case 'learning/exercises.js':
   return read('room.js')+'\n'+read('glossary.js')+'\n'+s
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
   s=s.replace("['قلم','كتاب','هذا']","['الْقَمَرُ','النَّجْمُ','مُنِيرٌ']")
   s=s.replace("</progress><h2>'+head","</progress>'+(t.scene?sceneCard(t.set):'')+'<h2>'+head")
   break
  case 'learning/checkpoints.js':
   s=s.replaceAll('/20','/6').replaceAll('20 questions','6 questions').replace('of 20 answered','of 6 answered').replace('16 correct','5 correct').replace('Pass with 16','Pass with 5').replace('max="20"','max="6"').replace('Each submitted answer is saved to your account. You can continue on another device once it’s synced.','Read the scene and use the word lookup whenever you need it. Each answer is saved in this browser.').replace('Saved to account','Saved locally')
   break
  case 'components/reports.js':
   s=s.replaceAll('16/20','5/6').replaceAll('/20','/6').replaceAll('/ 20','/ 6').replaceAll('>=16','>=5').replaceAll('score*5','Math.round(score*100/6)').replace('right*5','Math.round(right*100/6)').replace('16-right','5-right').replace('right===15','right===4').replace("n===6?'You’ve completed Madina Book 1.'","n===1?'You’ve completed the first part of Foundations.'")
   break
  case 'components/milestones.js':
   s=s.replace(/^const divisions=.*$/m,'').replace('complete(6)','complete(2)').replace('20/20','6/6').replace('||0)),20','||0)),6').replace('Master 100 words','Master 10 words').replace('r.mastered,100','r.mastered,10').replace('Finish all sets and pass six checkpoints\',graduated()?6:Math.min(5,r.passed),6','Complete both available units and pass both checkpoints\',r.passed,2')
   s=s.slice(0,s.indexOf('function bookDate'))+'function graduation(){take(2)}\nfunction bookPDF(){take(2)}'
   break
  case 'audio/words.js':
   s=s.replace('const pronunciations=new Map()', 'const pronunciations=new Map('+JSON.stringify(Object.entries({...sixWords,...sevenWords,...joinedWords}))+')')
   s=s.replace(/^const pauseFormIds=.*$/m,"const pauseFormIds=new Set(words.flatMap((w,i)=>['/audio/foundations/vocab-11.mp3','/audio/foundations/vocab-18.mp3','/audio/foundations/vocab-36.mp3'].includes(w.clip)?[i+1]:[]))").replace("i===6?", "false?").replace(/^const wordPath=.*$/m,"const wordPath=i=>words[i]?.clip").replace(/^function recordedExample.*$/m,"function recordedExample(){return null}")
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
  case 'components/dashboard.js':s=s.replace('Your report and certificate are ready.','Your checkpoint report is ready.');break
  case 'components/quran.js':return read('library.js')
  case 'curriculum/quran-index.js':case 'curriculum/passages.js':return ''
 }
 if(!preview)s=s.replaceAll('guestStudy','foundationsGuest').replaceAll('Saved locally','Saved to account').replaceAll('Each answer is saved in this browser.','Your answers sync to your account.')
 return s.replaceAll('23 lessons',data.outlines.length+' lessons').replaceAll('Madina Arabic · Book 1','Udrusu Foundations').replaceAll('Madina · Book 1','Udrusu Foundations').replaceAll('Madina Book 1','Udrusu Foundations').replaceAll('MADINA BOOK 1','UDRUSU FOUNDATIONS').replaceAll('Madina Arabic','Udrusu Arabic').replaceAll('Book 1 complete','Units I and II complete').replaceAll('Book 1','Foundations')
}
