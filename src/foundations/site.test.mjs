import test from 'node:test'
import assert from 'node:assert/strict'
import {data} from './site-data.mjs'
import foundations from './course.mjs'
import {existsSync} from 'node:fs'
test('the notebook keeps every Foundations answer and multiword match intact',()=>{
 const sets=foundations.parts.flatMap(p=>p.lessons.flatMap(l=>l.sets))
 assert.equal(data.course.length,sets.length)
 for(const [i,s] of sets.entries()){
  for(const [k,q] of s.questions.entries()){
   const [kind,,,text,key,,extra]=data.course[i][6][k]
   if(kind==='match')assert.deepEqual(text.split('|').map((w,j)=>[w,key[j]]),q.pairs)
   else if(kind==='build'){
    assert.equal(text,q.answer)
    assert.deepEqual([...text.split(' '),...extra],q.options)
   }else if(kind==='choice')assert.equal(text[key],q.answer)
   else assert.equal(text.split(' ')[key[0]],q.answer)
  }
  if(s.source)assert.equal(data.meanings[i].length,data.extracts[i][1].split(' ').length)
  assert.ok(data.topics.some(t=>t.includes(i+1)))
 }
})
test('vocabulary is introduced once and every linked clip exists',()=>{
 assert.equal(data.words.length,new Set(data.words.map(w=>w.ar)).size)
 for(const word of data.words)if(word.clip)assert.ok(existsSync(new URL('../../public'+word.clip,import.meta.url)))
})

test('only excerpts with an unexplained form include a later note',()=>{
 for(const excerpt of data.extracts.filter(Boolean)){
  const [now,later]=excerpt[3]
  assert.ok(now?.trim(),excerpt[0])
  if(later!==undefined)assert.ok(later.trim(),excerpt[0])
 }
})
test('first four lessons reserve later notes for Sets 02, 09, 11, 13 and 14',()=>{
 assert.deepEqual(data.extracts.slice(0,16).flatMap((e,i)=>e?.[3][1]?[i+1]:[]),[2,9,11,13,14])
})
test('matching titles and prompts distinguish pronunciation from translation',()=>{
 for(const set of data.course)for(const [kind,title,prompt,,answers] of set[6]){
  if(kind!=='match')continue
  const phonetic=answers.every(a=>/^(al|an|ash)-/.test(a))
  assert.match(title,phonetic?/pronunciations/:/meanings/)
  assert.match(prompt,phonetic?/pronounced/:/translation/)
 }
})

test('Lesson 6 has four indexed rules, vocabulary and linked verses',()=>{
 assert.deepEqual(data.extracts.slice(20,24).map(x=>x[0]),['110:1','56:89','26:85','1:4'])
 for(let i=20;i<24;i++){
  const ref=data.extracts[i][0]
  assert.equal(data.links[ref][1],'https://quran.com/'+ref.replace(':','/'))
  assert.ok(data.guides[i][4])
  assert.ok(data.words.some(w=>w.set===i&&w.unit===5))
  for(const [kind,,,options] of data.course[i][6]){
   if(kind==='choice')assert.equal(new Set(options.map(o=>o.replace(/\p{M}/gu,''))).size,options.length)
  }
 }
})

test('Foundations uses its own course name and counts with or without a demo account',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {assemble}=await import('../page.mjs')
 for(const demo of [false,true]){
  const html=assemble(process.cwd(),(path,s)=>adapt(path,s,demo))
  assert.ok(html.includes('Udrusu Arabic <em>Foundations</em>'))
  assert.ok(!/\bMadina\b/i.test(html))
  assert.ok(html.includes(data.course.length+' practice sets'))
 }
 assert.ok(assemble().includes('Madina Arabic <em>Book 1</em>'))
})

test('Lesson 7 indexes pronouns, verses and a complete reading passage',()=>{
 assert.deepEqual(data.extracts.slice(24,28).map(x=>x[0]),['20:18','111:4','2:2','111:5'])
 for(let i=24;i<28;i++){
  assert.ok(data.words.some(w=>w.unit===6&&w.set===i))
  assert.ok(data.guides[i][4])
  assert.doesNotMatch(data.course[i][5],/###|^>/)
  assert.equal(data.extracts[i][3].length,[24,27].includes(i)?2:1)
  assert.equal(data.course[i][3].split(/(?<=[.])\s+| · /).length,data.course[i][4].split(/(?<=[.])\s+| · /).length)
 }
})

test('Lesson 8 has four complete sets and eight labelled dialogue turns',async()=>{
 const {lines}=await import('./sentences.mjs')
 assert.deepEqual(data.extracts.slice(28,32).map(e=>e[0]),['20:18','20:12','20:17','12:90'])
 for(let i=28;i<32;i++){
  assert.ok(data.words.some(w=>w.unit===7&&w.set===i))
  assert.ok(data.tutorExamples[i].length>=2&&data.guides[i][4])
  assert.doesNotMatch(data.course[i][5],/###|^>|\|/)
  assert.equal(data.extracts[i][3].length,[29,30].includes(i)?2:1)
  for(const [kind,,,opts] of data.course[i][6])if(kind==='choice'||kind==='match'){
   const labels=kind==='match'?opts.split('|'):opts
   assert.equal(new Set(labels.map(s=>s.replace(/\p{M}/gu,''))).size,labels.length)
  }
 }
 assert.equal(lines[31].length,8)
 assert.equal(data.course[31][4].match(/Bilal:|Maryam:/g).length,8)
})

test('all checkpoints use their own scene, source sets and six-question report',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {runInNewContext}=await import('node:vm')
 const ctx={course:[],shuffle:a=>a}
 runInNewContext(adapt('curriculum/book-1/practice.js',''),ctx)
 assert.deepEqual(data.checkpoints.map(c=>[c.end,c.pass,c.size]),[[16,5,6],[32,5,6],[48,5,6],[64,5,6]])
 for(const n of [1,2,3,4]){
  const tasks=ctx.exam(n)
  assert.equal(tasks.length,6)
  for(const t of tasks){
   assert.equal(Math.floor(t.set/16),n-1)
   assert.ok(ctx.sceneCard(t.set).includes(foundations.parts[n-1].assessment.example.split('\n')[0]))
  }
 }
 const {dialogueClips}=await import('./sentences.mjs')
 assert.equal(Object.keys(dialogueClips).length,13)
})

test('Lesson 9 opens Part III after checkpoint 2 and keeps the arrival reading separate',async()=>{
 const {lines}=await import('./sentences.mjs')
 const {adapt}=await import('./adapter.mjs')
 const {runInNewContext}=await import('node:vm')
 const {readFileSync}=await import('node:fs')
 assert.equal(data.divisions[2],'Following an action')
 assert.deepEqual(data.extracts.slice(32,36).map(x=>x[0]),['80:1','17:81','12:19','54:1'])
 for(let i=32;i<36;i++){
  assert.ok(data.guides[i][4]&&data.words.some(w=>w.set===i)&&data.tutorExamples[i].length>=2)
  assert.equal(data.course[i][6].length,6)
  assert.doesNotMatch(data.course[i][3],/[a-z]/i)
  for(const [kind,,,opts] of data.course[i][6])if(kind==='choice')assert.equal(new Set(opts.map(s=>s.replace(/\p{M}/gu,''))).size,opts.length)
 }
 assert.equal(lines[35].length,10)
 const ctx={course:data.course,lesson:35,acct:{limits:{audio:false}},spokenWords:a=>a,isolateArabic:a=>a}
 runInNewContext(adapt('components/notebook.js',readFileSync('src/components/notebook.js','utf8')).split('function home()')[0],ctx)
 const html=ctx.notes()
 assert.match(html,/Show translation/)
 assert.match(html,/data-play-passage/)
 assert.doesNotMatch(html,/data-clip=/)
 ctx.acct.limits.audio=true
 assert.match(ctx.notes(),/data-stop-passage disabled/)
 assert.doesNotMatch(ctx.notes(),/data-clip=|class="spokenWord"/)
 assert.match(ctx.notes(),/set-36-reading\.mp3/)
})

test('Lesson 10 pairs all examples and offers continuous reading',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {runInNewContext}=await import('node:vm')
 const {readFileSync}=await import('node:fs')
 assert.deepEqual(data.extracts.slice(36,40).map(x=>x[0]),['2:251','5:31','2:124','11:42'])
 const ctx={course:data.course,lesson:36,acct:{limits:{audio:false}},spokenWords:a=>a}
 runInNewContext(readFileSync('src/components/inline-arabic.js','utf8'),ctx)
 runInNewContext(adapt('components/notebook.js',readFileSync('src/components/notebook.js','utf8')).split('function home()')[0],ctx)
 for(let i=36;i<40;i++){
  ctx.lesson=i
  assert.ok(data.guides[i][4]&&data.words.some(w=>w.set===i)&&data.tutorExamples[i].length>=2)
  assert.equal(data.course[i][6].length,6)
  assert.doesNotMatch(ctx.notes(),/undefined/)
  assert.ok(ctx.notes().includes(data.course[i][4].split('. ')[0]))
 }
 const {resources,passageOnly}=await import('./adapter.mjs')
 const {tenWords,tenPhrases}=await import('./lesson-ten-audio.mjs')
 assert.equal(Object.keys(tenWords).length,16)
 assert.equal(Object.keys(tenPhrases).length,11)
 const rendered=[36,37,38].map(i=>{ctx.lesson=i;return ctx.notes()}).join('')
 for(const path of Object.values(tenPhrases)){
  assert.ok(rendered.includes(path),path)
  assert.ok(resources.has(path)&&!passageOnly.has(path))
 }
 ctx.lesson=39
 assert.ok(!passageOnly.has('/audio/sentences/set-40-reading.mp3'))
 assert.match(ctx.notes(),/data-play-passage/)
 assert.doesNotMatch(ctx.notes(),/data-clip=/)
 ctx.acct.limits.audio=true
 assert.match(ctx.notes(),/set-40-reading\.mp3/)
})
test('named account styles follow the study palette with the original default',async()=>{
 const {assemble}=await import('../page.mjs')
 const page=assemble()
 assert.ok(page.includes('linear-gradient(112deg,var(--study-231825,#231825)'))
 assert.ok(page.includes('--muted:var(--study-6c4a70,#6c4a70)'))
 assert.ok(page.includes('color:var(--study-261a28,#261a28)'))
})

test('each Foundations dashboard card stays concise across all study sets',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {runInNewContext}=await import('node:vm')
 const {readFileSync}=await import('node:fs')
 const script=adapt('components/dashboard.js',readFileSync('src/components/dashboard.js','utf8'))
 const hub={querySelector:()=>({})}
 const ctx={el:()=>hub,storyNoteCount:()=>0,acct:{active:true,display:x=>x,plan:{},resume:()=>({})},
  state:{attempts:{},journal:{}},count:()=>({v:[],g:[],m:[]}),num:n=>n+1,
  course:data.course,guides:data.guides,extracts:data.extracts,today:()=>0,
  button:()=>'',reading:()=>false,welcomeDashboard:()=>{}}
 const [prompts,pairs]=runInNewContext(script+';[dashboardPrompts,focusPairs]',ctx)
 assert.equal(prompts.length,data.course.length)
 for(const [i,c] of data.course.entries()){
  assert.ok(prompts[i].length<=75&&prompts[i]!==c[0])
  assert.ok(pairs[i][0].length<=65&&pairs[i][1].length<=65)
  ctx.path=()=>i
  ctx.sets=()=>[i]
  for(const goal of ['Speak Arabic','Study grammar']){
   ctx.acct.plan.motivation=goal
   ctx.dashboard()
   assert.ok(hub.innerHTML.includes('<p>'+prompts[i]+'</p>'))
   assert.ok(hub.innerHTML.includes(pairs[i][0]))
   if(c[4].length>65)assert.ok(!hub.innerHTML.includes(c[4]))
  }
 }
})

test('Lesson 11 teaches waqf and subjects and keeps Maryam’s reading continuous',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {runInNewContext}=await import('node:vm')
 const {readFileSync}=await import('node:fs')
 const ctx={course:data.course,lesson:40,acct:{limits:{audio:false}},spokenWords:a=>a}
 runInNewContext(readFileSync('src/components/inline-arabic.js','utf8'),ctx)
 runInNewContext(adapt('components/notebook.js',readFileSync('src/components/notebook.js','utf8')).split('function home()')[0],ctx)
 for(let i=40;i<44;i++){
  ctx.lesson=i
  assert.ok(data.guides[i][4]&&data.words.some(w=>w.set===i)&&data.tutorExamples[i].length>=2)
  assert.equal(data.course[i][6].length,6)
  assert.doesNotMatch(ctx.notes(),/undefined/)
 }
 assert.match(ctx.notes(40),/waqf/)
 assert.match(ctx.notes(42),/<th>Subject/)
 assert.match(ctx.notes(),/data-play-passage/)
 assert.match(ctx.notes(),/Khalid opened his bag[.].*I opened my bag[.].*fatḥah is hidden/s)
 assert.match(ctx.savedLessonRule(43),/speaker’s yāʾ requires a kasrah/)
 const sample=()=>ctx.notes().split('class="specimen lessonSample">')[1].split('<details>')[0]
 assert.equal(sample().match(/class="readingLine"/g).length,10)
 assert.doesNotMatch(sample(),/data-clip=/)
 ctx.acct.limits.audio=true
 assert.doesNotMatch(sample(),/data-clip=|class="spokenWord"/)
 assert.match(sample(),/data-play-passage="\/audio\/sentences\/set-44-reading\.mp3"/)
 const {elevenWords,elevenPhrases}=await import('./lesson-eleven-audio.mjs')
 const {resources,passageOnly}=await import('./adapter.mjs')
 assert.ok(!passageOnly.has('/audio/sentences/set-44-reading.mp3'))
 const all=[40,41,42,43].map(i=>ctx.notes(i)).join('')
 assert.equal(Object.keys(elevenWords).length,28)
 assert.equal(Object.keys(elevenPhrases).length,14)
 for(const path of Object.values(elevenWords))assert.ok(resources.has(path)&&data.words.some(w=>w.clip===path),path)
 for(const path of Object.values(elevenPhrases))assert.ok(resources.has(path)&&all.includes(path),path)
})

test('Saved rules preserve lesson structure independently of the open set',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {runInNewContext}=await import('node:vm')
 const {readFileSync}=await import('node:fs')
 const ctx={course:data.course}
 runInNewContext(readFileSync('src/components/inline-arabic.js','utf8'),ctx)
 runInNewContext(adapt('components/notebook.js',readFileSync('src/components/notebook.js','utf8')).split('function home()')[0],ctx)
 data.course.forEach((_,i)=>assert.doesNotMatch(ctx.savedLessonRule(i),/undefined|data-clip=/))
 assert.match(ctx.savedLessonRule(40),/sentencePairs.*A note on pronunciation/s)
 assert.match(ctx.savedLessonRule(42),/<th>Subject/)
})

test('English exercise prompts use English closing punctuation even after Arabic',()=>{
 const prompts=data.course.flatMap(c=>c[6].map(q=>q[2]))
 assert.equal(prompts.length,data.course.length*6)
 for(const prompt of prompts)if(/^[A-Z]/.test(prompt))assert.doesNotMatch(prompt,/؟\s*$/)
 assert.ok(prompts.some(p=>p.includes('كِتَابَكِ؟')&&p.endsWith('?')))
})

test('Lesson 12 covers the route, two distinct excerpts and a single narration',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {runInNewContext}=await import('node:vm')
 const {readFileSync}=await import('node:fs')
 const ctx={...data,lesson:47,acct:{limits:{audio:false}},spokenWords:a=>a,citationFor:r=>data.links[r]}
 for(const f of ['inline-arabic','notebook','excerpts']){
  const path='components/'+f+'.js'
  runInNewContext(adapt(path,readFileSync('src/'+path,'utf8')).split('function home()')[0],ctx)
 }
 assert.deepEqual(data.extracts.slice(44,48).map(e=>e[0]),['28:24','17:1','24:58','muslim:666'])
 assert.deepEqual(data.extracts.slice(48,52).map(e=>e?.[0]),['30:48','1:5','55:29',undefined])
 assert.equal(data.words.find(w=>w.ar==='كَتَبَ').present,'يَكْتُبُ')
 assert.match(ctx.notes(48),/<th>Past<.th><th>Present/)
 for(const reference of [true,false])assert.match(ctx.usage(48,reference),/28:21.*فَخَرَجَ.*30:48.*يَخْرُجُ/)
 assert.match(ctx.usage(49,true),/Qur’an · Verse/)
 assert.equal(ctx.notes(51).split("Show translation")[0].match(/class="readingLine"/g).length,7)
 assert.match(ctx.notes(51),/Show translation/)
 assert.doesNotMatch(ctx.notes(51).split("Show translation")[0],/data-clip/)
 assert.deepEqual(data.extracts.slice(52,56).map(x=>x?.[0]),['9:71','12:67','88:13–14',undefined])
 assert.match(ctx.notes(52),/<th>Singular/)
 assert.match(ctx.usage(53),/button> +… /)
 assert.match(ctx.notes(55),/وَوَضَعَ/)
 assert.doesNotMatch(ctx.notes(55),/وَوَضَعُوا|Premium/)
 assert.equal(data.words.find(w=>w.ar==='كِتَابٌ').plural,'كُتُبٌ')
 assert.deepEqual(data.extracts.slice(56,60).map(x=>x[0]),['20:17','88:1','107:3','26:70–71'])
 assert.match(ctx.notes(59),/Show translation/)
 assert.equal(ctx.notes(59).split('class="dialogueTurn"').length,11)
 assert.match(ctx.usage(59),/قَالُوا/)
 assert.match(ctx.notes(60),/<th>Imperative/)
 assert.match(ctx.usage(61),/quran.com\/1\/6/)
 assert.match(ctx.usage(61),/23:118/)
 assert.match(ctx.notes(63),/<details><summary>Show translation/)
 assert.match(ctx.usage(63),/36:26/)
 assert.doesNotMatch(ctx.usage(63),/۝|undefined/)
 assert.doesNotMatch(ctx.notes(62),/اِهْدِنَا/)
 assert.match(ctx.usage(61),/second object/)
 for(let i=44;i<64;i++){
  assert.equal(data.course[i][6].length,6)
  assert.ok(data.guides[i][4]&&data.tutorExamples[i].length===2)
  assert.doesNotMatch(ctx.notes(i),/undefined|###/)
  assert.ok(data.words.filter(w=>w.set===i||w.reviewSets?.includes(i)).length>=(i===62?3:4))
 }
 for(const reference of [true,false]){
  assert.match(ctx.usage(44,reference),/quran[.]com\/28\/24/)
  assert.doesNotMatch(ctx.usage(44,reference),/۝/)
 }
 assert.match(ctx.usage(46),/button> +… /)
 for(const [set,count] of [[20,3],[24,1],[28,2],[32,2],[36,2],[40,6],[44,6],[48,7]]){
  const html=ctx.notes(set-1)
  assert.equal((html.match(/class="grammarTerm readingWord"/g)||[]).length,count,'Set '+set)
 }
 assert.doesNotMatch(ctx.notes(27),/aria-description="his key"/)
 const story=ctx.notes(47)
 assert.equal(story.match(/class="grammarTerm readingWord"/g).length,7)
 assert.equal(story.match(/aria-description="my friend"/g).length,1)
 assert.match(story,/aria-description="so I bought">فَاشْتَرَيْتُ/)
 assert.doesNotMatch(ctx.notes(46)+ctx.savedLessonRule(47),/readingWord/)
 assert.match(ctx.usage(47),/muslim:666/)
 assert.match(ctx.notes(),/data-play-passage/)
 assert.match(ctx.notes(),/<details><summary>Show translation/)
 ctx.acct.limits.audio=true
 assert.match(ctx.notes(),/set-48-reading\.wav/)
 const {resources,passageOnly}=await import('./adapter.mjs')
 const {twelveWords,twelvePhrases}=await import('./lesson-twelve-audio.mjs')
 const html=[44,45,46].map(i=>ctx.notes(i)).join('')
 assert.equal(Object.keys(twelveWords).length,30)
 assert.equal(Object.keys(twelvePhrases).length,17)
 for(const clip of Object.values(twelveWords))assert.ok(data.words.some(w=>w.unit===11&&w.clip===clip),clip)
 for(const clip of Object.values(twelvePhrases))assert.ok(html.includes(clip)&&resources.has(clip)&&!passageOnly.has(clip),clip)
 assert.ok(!passageOnly.has('/audio/sentences/set-48-reading.wav'))
 const sample=ctx.notes().split('class="specimen lessonSample">')[1].split('<details>')[0]
 assert.equal(sample.match(/class="readingLine"/g).length,12)
 assert.doesNotMatch(sample,/data-clip=/)
})

test('All Foundations readings are free while Damascus stays Premium',async()=>{
 const {adapt,resources,passageOnly}=await import('./adapter.mjs')
 const {runInNewContext}=await import('node:vm')
 const {readFileSync}=await import('node:fs')
 const ctx={...data,lesson:3,acct:{limits:{audio:false}},spokenWords:a=>a}
 runInNewContext(readFileSync('src/components/inline-arabic.js','utf8'),ctx)
 runInNewContext(adapt('components/notebook.js',readFileSync('src/components/notebook.js','utf8')).split('function home()')[0],ctx)
 const path='/audio/sentences/set-04-reading.wav'
 assert.ok(resources.has(path)&&!passageOnly.has(path))
 assert.ok(ctx.notes().includes('data-play-passage="'+path+'"'))
 assert.doesNotMatch(ctx.notes(),/Premium/)
 assert.equal(data.course.flatMap(c=>c[6]).length,384)
 assert.match(ctx.notes(63),/data-play-passage=/)
 assert.ok(!passageOnly.has('/audio/sentences/set-64-reading.mp3'))
 assert.equal(data.words.find(w=>w.ar==='فَتَحَ').imperative,'اِفْتَحْ')
 for(let i=7;i<64;i+=4){
  ctx.lesson=i
  assert.doesNotMatch(ctx.notes(),/Premium/)
  if(i===59)assert.match(ctx.notes(),/Passage audio coming soon|data-play-passage=/)
  else if(i>=35)assert.match(ctx.notes(),/data-play-passage=/)
  assert.ok(passageOnly.has('/audio/damascus/01.mp3'))
  for(let i=1;i<=8;i++){
   const path='/audio/voyage/0'+i+'.mp3'
   assert.ok(resources.has(path)&&passageOnly.has(path),path)
   assert.ok(readFileSync('public'+path).length>0)
  }
 }
})



test('Checkpoint IV awards Foundations once, after all sets and four passes',async()=>{
 const {adapt}=await import('./adapter.mjs')
 const {runInNewContext}=await import('node:vm')
 const {readFileSync}=await import('node:fs')
 const load=file=>adapt(file,readFileSync('src/'+file,'utf8'))
 let award='',sounds=0,results=0
 const ctx={...data,location:{hash:''},state:{tests:{1:{passed:true,best:5},2:{passed:true,best:6},3:{passed:true,best:5}},attempts:{},concepts:{}},
  saved:Array(64).fill({best:6}),test:4,run:[50,54,56,58,60,62].map(set=>({set})),acct:{learnerName:'Reader',limits:{}},
  priorities:()=>[],esc:x=>x,button:x=>x,panel:(_,html)=>award=html,cue:()=>sounds++,checkpointSync:()=>{},lastReport:()=>results++,reports:()=>[]}
 const grading=load('learning/grading.js')
 runInNewContext(load('learning/gates.js')+'\n'+load('components/milestones.js')+'\n'+grading.slice(grading.indexOf('let bookCelebration')),ctx)
 const attempt=score=>{
  ctx.fail=ctx.run.slice(score)
  ctx.state.attempts[4]={marks:ctx.run.map((_,i)=>i<score)}
  ctx.finishCheckpoint()
  ctx.results()
 }
 attempt(4)
 assert.equal(ctx.graduated(),false)
 assert.equal(sounds,0)
 attempt(5)
 assert.match(award,/Foundations complete/)
 assert.match(award,/celebrateBook/)
 assert.match(award,/Download certificate/)
 assert.doesNotMatch(award,/Madina|Book 1|Book 2|undefined/)
 attempt(6)
 assert.equal(results,2)
 assert.equal(sounds,1)
 ctx.graduation()
 assert.doesNotMatch(award,/celebrateBook/)
 assert.equal(ctx.state.tests[4].best,6)
 delete ctx.saved[63]
 assert.equal(ctx.graduated(),false)
})

test('prerequisites precede the exercises that depend on them',async()=>{
 const rule=n=>data.course[n-1][5]
 assert.match(rule(5),/definite article ال/)
 assert.deepEqual(data.tutorExamples[7],['الْبَابُ مَفْتُوحٌ — The door is open.','الْبَابُ مُغْلَقٌ — The door is closed.'])
 assert.match(rule(32),/name already identifies the owner/)
 assert.match(rule(38),/خَالِدٌ becomes خَالِدًا/)
 assert.match(rule(49),/middle root letter.*ج ل س.*middle letter is ل/)
 assert.match(rule(64),/لِـ before a noun/)
 assert.match(rule(64),/ـكَ means “you”/)
 assert.ok(!rule(64).includes('لِأُخْتِي'))
 const {readFileSync}=await import('node:fs')
 const {runInNewContext}=await import('node:vm')
 const layout=readFileSync(new URL('lesson-layout.js',import.meta.url),'utf8')
 const ctx={text:data.course[51][3]}
 const reading=runInNewContext(layout.slice(layout.indexOf('const readingGlosses'),layout.indexOf('function notes('))+'\nglossReading(text,52)',ctx)
 assert.equal(reading.split('aria-description="his brother"').length,2)
 assert.match(reading,/aria-description="his brother">أَخُوهُ<\/span>/)
})

test('early full endings remain separate from later pause recordings',async()=>{
 const {recordings,fullEndingClips,key,dialogueClips}=await import('./sentences.mjs')
 const {resources}=await import('./adapter.mjs')
 const {readFileSync}=await import('node:fs')
 const {runInNewContext}=await import('node:vm')
 const layout=readFileSync(new URL('lesson-layout.js',import.meta.url),'utf8')
 const ctx={fullEndingClips,sentenceFiles:recordings}
 runInNewContext(layout.slice(layout.indexOf('function sentenceClip'),layout.indexOf('function lessonAudioText')),ctx)
 for(const [text,early,late] of [['الْبَابُ مَفْتُوحٌ','set-08-01','lesson14-11'],['الْكِتَابُ جَدِيدٌ','set-10-01','lesson14-06'],['جَلَسَتْ مَرْيَمُ','lesson09-17','lesson11-07']]){
  for(const [i,name] of [[39,early],[40,late]]){
   const file=ctx.sentenceClip(key(text),i)
   assert.equal(file,'/audio/sentences/'+name+'.mp3')
   assert.ok(resources.has(file))
  }
 }
 assert.match(dialogueClips[key('أَيْنَ مِفْتَاحُ خَالِدٍ؟')],/khalid-key/)
 assert.match(recordings[key('هُوَ مَفْتُوحٌ')],/huwa-open/)
 for(const ar of ['مَرْيَمُ','الْمِصْبَاحُ'])assert.ok(resources.has(data.words.find(w=>w.ar===ar).clip))
})
