import {sixteenClips} from './lesson-sixteen-audio.mjs'
import {fifteenWords,fifteenPhrases} from './lesson-fifteen-audio.mjs'
import {fourteenWords,fourteenPhrases} from './lesson-fourteen-audio.mjs'
import {thirteenWords,thirteenPhrases} from './lesson-thirteen-audio.mjs'
import {twelveWords,twelvePhrases} from './lesson-twelve-audio.mjs'
import {elevenWords,elevenPhrases} from './lesson-eleven-audio.mjs'
import {tenWords,tenPhrases} from './lesson-ten-audio.mjs'
import {nineWords,ninePhrases} from './lesson-nine-audio.mjs'
import {eightWords,eightPhrases} from './lesson-eight-audio.mjs'
import {sevenWords,sevenPhrases} from './lesson-seven-audio.mjs'
import {examples} from './examples.mjs'
import {sixWords,sixPhrases} from './lesson-six-audio.mjs'
import foundations from './course.mjs'
import {curriculum} from './engine.mjs'
const {sets,lessons}=curriculum(foundations,{results:{}})
const pitfalls=[
 'English adds “is” when translating this pattern. Looking for a third Arabic word can make you miss the complete thought.',
 'The topic is what we are discussing. The news can be a description or a noun.',
 'A star can be visible even if it is faint. Only مُنِيرٌ explicitly calls it bright.',
 'After the full stop the topic can change. Each description belongs to its own sentence.',
 'The article and tanwīn do not occur together on these nouns.',
 'Even when the next consonant doubles, the letter ل stays in the spelling.',
 'In وَالْقَمَرُ the opening alif stays in writing, even though you move straight from wa to l.',
 'Both people can know which door is meant even if neither has mentioned it before.',
 'In a definite label, the article belongs on the adjective too.',
 'An English translation with “is” needs the reporting pattern here.',
 'In “a new book”, the adjective is indefinite just like the noun. Both take tanwīn here.',
 'The difference between “the new book” and “The book is new” is the article on the adjective.',
 'الشَّمْسُ (the sun) is feminine even though it has no ة.',
 'A feminine adjective can give news or form part of a label. The article helps you tell which.',
 'The first letter of وَاسِعٌ belongs to the word itself.',
 'In النَّافِذَةُ الْمَفْتُوحَةُ وَاسِعَةٌ, الْمَفْتُوحَةُ is the naʿt. The khabar is وَاسِعَةٌ.'
]
pitfalls.push('فِي means “in”. عَلَى means “on”.','A preposition changes case without changing definiteness.','أَيْنَ does not make the noun majrūr.','After عَلَى, the adjective in الْمَكْتَبِ الْكَبِيرِ shares the final kasrah of the noun.')
pitfalls.push(
 "English puts the student first in “the student’s book”. Arabic puts كِتَابُ first.",
 "The muḍāf loses tanwīn, but it still has a case ending.",
 "In بَابُ الْبَيْتِ the article on الْبَيْتِ makes the whole phrase definite. Adding ال to بَابُ would break the iḍāfah.",
 "In مِفْتَاحُ بَابِ الْبَيْتِ the middle noun بَابِ is majrūr because it follows مِفْتَاحُ. It has no tanwīn because it also begins بَابِ الْبَيْتِ."
)
pitfalls.push(
 'English “it” can be هُوَ or هِيَ. The gender of the Arabic noun determines which one fits.',
 'The owner determines the ending. In حَقِيبَتُهُ the bag is feminine and its owner is male.',
 'In عَلَى مَكْتَبِهِ the kasrah changes the sound of the pronoun. It still refers to the same owner.',
 'In حَقِيبَتُهُ كَبِيرَةٌ the pronoun refers to Bilal, while the adjective describes the bag.'
)
pitfalls.push(
 'أَنَا stays the same for Bilal and Maryam. The description changes to agree with the speaker.',
 'The vowel on ـكَ or ـكِ depends on whom you address, even when the object is identical.',
 'هَذَا كِتَابٌ is a sentence. In هَذَا الْكِتَابُ جَدِيدٌ the first two words together form the topic.',
 'In تِلْكَ حَقِيبَتُهُ the demonstrative points to the bag. The ending identifies Khalid as its owner.'
)
pitfalls.push(
 'جَلَسَ means “he sat down”. To say where he is, use a nominal sentence such as هُوَ فِي الْغُرْفَةِ.',
 'In جَلَسَ الْمُعَلِّمُ the teacher is the fāʿil. In عَلَى الْمَكْتَبِ the noun follows a preposition and is majrūr.',
 'The kasrah in جَلَسَتِ الطَّالِبَةُ helps join the words. Before مَرْيَمُ the same verb is جَلَسَتْ.',
 'The تْ in دَخَلَتْ identifies a female subject. The هَا in كِتَابُهَا identifies the owner.'
)
pitfalls.push(
 'A mutaʿaddī verb can appear without its object. قَرَأَ خَالِدٌ means “Khalid read”. We can still ask what he read. A lāzim verb like جَلَسَ cannot take a direct object.',
 'Compare كِتَابًا with نَافِذَةً. Both are indefinite direct objects, but ة needs no supporting alif.',
 'In سَاعَدَ الْمُعَلِّمَ الطَّالِبُ, the student helped the teacher. The fāʿil comes last.',
 'In فَتَحَتْ مَرْيَمُ بَابَ الْفَصْلِ, بَابَ is manṣūb. The owner or identifying noun الْفَصْلِ stays majrūr.'
)
pitfalls.push('Both men and women use ـتُ for “I” and ـنَا for “we”.','Compare جَلَسَتْ with جَلَسْتَ. The sukūn moves from the ت to the س.','In فَتَحَتِ الْبَابَ the connecting kasrah does not change “she” to “you”.','Inside a quotation, ـتُ refers to whoever is speaking. The kasrah before the speaker’s yāʾ in حَقِيبَتِي does not tell you the noun’s case.')
pitfalls.push('وَ alone does not establish which action happened first.','The fatḥah on مِنَ links it to the article. The following noun is still majrūr.','The first name mentioned need not be the first to arrive.','Bilal narrates the journey. In قَبْلِي the speaker’s yāʾ means “me”.')
pitfalls.push('The middle vowel differs in يَكْتُبُ, يَفْتَحُ and يَجْلِسُ. Learn each present form with its past form.','تَكْتُبُ can refer to a male listener or to a female being discussed. Address one female with تَكْتُبِينَ.','The same present verb can describe a habit or an action in progress. Look for the time expression.','الْيَوْمَ can accompany a completed action. In the story, Ahmad has already opened the bakery.')
import {plurals} from './noun-pairs.mjs'
pitfalls.push('The sound masculine plural ends in ـُونَ as a subject and ـِينَ as a direct object.','طُلَّابٌ is the broken plural of طَالِبٌ. The plural of طَالِبَةٌ is طَالِبَاتٌ.','Both طُلَّابٌ and كُتُبٌ are broken plurals. Only the books take feminine singular agreement.','In كُتُبُ الْأَبِ كَثِيرَةٌ the description refers to the books, not their owner.')
pitfalls.push('Use مَنْ for a person and مَا or مَاذَا for a thing.','Write هَلْ separately. Attach أَ to the following word.','Negative لَا leaves the final ḍammah of أَشْرَبُ unchanged.','In أَتَشْرَبُ the hamzah asks a question. In أَشْرَبُ it marks the speaker.')
pitfalls.push('The kasrah in اِفْتَحِ الْبَابَ links the command to the article. In isolation the command is اِفْتَحْ.','A request addressed to Allah is a supplication.','The sukūn in سَاعَدْنَا marks “we helped”. The fatḥah in سَاعَدَنَا gives “he helped us”.','The pronoun in فَفَتَحَهُ refers to the door of Salim’s house.')
const commandForms={"فَتَحَ":["يَفْتَحُ","اِفْتَحْ"],"كَتَبَ":["يَكْتُبُ","اُكْتُبْ"],"جَلَسَ":["يَجْلِسُ","اِجْلِسْ"],"قَرَأَ":["يَقْرَأُ","اِقْرَأْ"],"دَخَلَ":["يَدْخُلُ","اُدْخُلْ"],"غَفَرَ":["يَغْفِرُ","اِغْفِرْ"],"رَحِمَ":["يَرْحَمُ","اِرْحَمْ"],"هَدَى":["يَهْدِي","اِهْدِ"],"حَمَلَ":["يَحْمِلُ","اِحْمِلْ"],"عَرَفَ":["يَعْرِفُ","اِعْرِفْ"],"شَكَرَ":["يَشْكُرُ","اُشْكُرْ"],"طَرَقَ":["يَطْرُقُ","اُطْرُقْ"],"قَدَّمَ":["يُقَدِّمُ","قَدِّمْ"]}
const verbPairs=Object.fromEntries(`سَكَنَ يَسْكُنُ
رَتَّبَ يُرَتِّبُ
ذَهَبَ يَذْهَبُ
جَلَسَ يَجْلِسُ
دَخَلَ يَدْخُلُ
وَصَلَ يَصِلُ
فَتَحَ يَفْتَحُ
قَرَأَ يَقْرَأُ
سَاعَدَ يُسَاعِدُ
نَادَى يُنَادِي
حَمَلَ يَحْمِلُ
وَضَعَ يَضَعُ
لَبِثَ يَلْبَثُ
نَسِيَ يَنْسَى
قَالَ يَقُولُ
خَرَجَ يَخْرُجُ
رَجَعَ يَرْجِعُ
شَرِبَ يَشْرَبُ
مَشَى يَمْشِي
مَرَّ يَمُرُّ
اِشْتَرَى يَشْتَرِي
صَلَّى يُصَلِّي
كَتَبَ يَكْتُبُ
أَكَلَ يَأْكُلُ
خَبَزَ يَخْبِزُ
أَصْلَحَ يُصْلِحُ
تَعَطَّلَ يَتَعَطَّلُ`.split('\n').map(row=>row.split(' ')))
const clips={'ذَهَبَ':'04/word-54','جَلَسَ':'08/word-99','مُعَلِّمٌ':'01/word-13','ذَهَبَتْ':'12/word-159','جَلَسَتْ':'12/word-164','فَصْلٌ':'21/word-286','كُرْسِيٌّ':'03/word-26','كِتَابُ مَنْ':'05/word-61','أَنَا':'04/word-46','أَنْتَ':'04/word-47','هَذَا':'01/word-01','ذَلِكَ':'02/word-15','هَذِهِ':'06/word-66','تِلْكَ':'07/word-76','كِتَابِي':'10/word-113','كِتَابُكَ':'10/word-114','أَخٌ':'10/word-118','أَنْتِ':'12/word-152','كِتَابُكِ':'12/word-155','مَنْ':'01/word-11','هُوَ':'04/word-42','هِيَ':'04/word-43','طَالِبَةٌ':'04/word-44','طَالِبٌ':'01/word-12','مِفْتَاحٌ':'01/word-04','بَيْتٌ':'02/word-16','فِي':'04/word-37','عَلَى':'04/word-38','مَكْتَبٌ':'04/word-39','حَقِيبَةٌ':'04/word-40','أَيْنَ':'04/word-41','يَدٌ':'06/word-71','حَمْزَةُ':'10/word-135','جَدِيدَةٌ':'09/word-101','كَبِيرٌ':'03/word-30','وَاسِعٌ':'21/word-288','قَلَمٌ':'01/word-03','جَدِيدٌ':'03/word-29','بَابٌ':'01/word-06','مَفْتُوحٌ':'03/word-27','مُغْلَقٌ':'03/word-28','كِتَابٌ':'01/word-02','الْكِتَابُ':'03/word-25','نَجْمٌ':'03/word-34','وَالشَّمْسُ':'03/word-36'}
const words=[]
for(const [set,s] of sets.entries())for(const [ar,en] of s.words){
 const existing=words.find(w=>w.ar===ar)
 if(existing){
  if(set>=56&&set<64)(existing.reviewSets??=[]).push(set)
  continue
 }
 const group=set>=60&&/^(here|there|only|how)$/.test(en)?"Phrases":set>=56&&/^(who|what|question|yes or no)/.test(en)?"Questions":set>=56&&/^(yes$|no$|also|for him|at the door)/.test(en)?"Phrases":set>=56&&/^(negative particle|with$)/.test(en)?"Grammar":set>=52&&/^(fast|beautiful|many|different|clean|organised)$/.test(en)?'Descriptions':set>=48?(/^(he |it |I |we |you )/.test(en)?'Verbs':/^(every|always|sometimes|now|today|yesterday|as usual)/.test(en)?'Time expressions':'Nouns'):set>=44?(/^(he |I |we )/.test(en)?'Verbs':/^(then|from|to or|before|after|a conjunction)/.test(en)?'Grammar':'Nouns'):set>=40?(/^(I |we |you |she |he )/.test(en)?'Verbs':/notebook|page|his bag/.test(en)?'Nouns':en==='we'?'Pronouns':/yes|together/.test(en)?'Phrases':'Grammar'):set>=36?(/^he /.test(en)?'Verbs':/heavy|difficult/.test(en)?'Descriptions':en==='a lesson'?'Nouns':/as object/.test(en)?'People':'Grammar'):set>=32?(/^(he|she) /.test(en)?'Verbs':en==='a teacher'?'People':/chair|classroom/.test(en)?'Nouns':'Grammar'):set>=28?(
  /^(I$|you )/.test(en)?'Pronouns':/^(this|that) /.test(en)?'Pointing':
  /speaker|demonstrative/.test(en)?'Grammar':en==='Khalid'?'Names':en==='a brother'?'People':/^(who|whose book)$/.test(en)?'Questions':'Phrases'
 ):set>=24?(
  en.includes('pronoun')?'Grammar':/^(Bilal|Maryam)$/.test(en)?'Names':
  en.includes('student')?'People':en.startsWith('hardworking')?'Descriptions':
  /^(he or|she or)/.test(en)?'Pronouns':'Phrases'
 ):set>=20?(/link between|iḍāfah/.test(en)?'Grammar':ar==='طَالِبٌ'?'People':ar.includes(' ')?'Phrases':'Nouns'):ar==='أَيْنَ'?'Questions':['فِي','عَلَى'].includes(ar)?'Prepositions':/genitive|preposition/.test(en)?'Grammar':/desk|bag|vessel|house|room|escape/.test(en)?'Nouns':/^وَ(?!اس)/.test(ar)?'Connectors':/^(masculine|feminine)$|topic|news|noun being described|adjective/.test(en)?'Grammar':/hand|Hamzah|lamp|\bpen\b|garden|book|moon|door|star|sun|window|courtyard/.test(en)?'Nouns':'Descriptions'
 const present=commandForms[ar]?.[0]||(ar==='مَرَّ بِـ'?'يَمُرُّ بِـ':verbPairs[ar])
 const past=Object.keys(verbPairs).find(k=>verbPairs[k]===ar)
 const singular=plurals[ar.normalize()]?ar:Object.keys(plurals).find(k=>plurals[k].normalize()===ar.normalize())
 words.push({ar,en,group,...(singular?{singular,plural:plurals[singular.normalize()]}:{}),...(present||past?{past:past||ar,present:present||ar,imperative:commandForms[past||ar]?.[1]}:{}),set,unit:s.lesson-1,clip:clips[ar]?'/audio/lesson-'+clips[ar]+'.mp3':null})
}
function exercise(q,n){
 const {kind,prompt,answer,why,options,pairs}=q
 if(kind==='tiles')return ['build','Translate into Arabic',prompt,answer,null,why,options.slice(answer.split(' ').length),null,q.alternatives]
 if(kind==='word')return ['pick','Find the word',prompt,options.join(' '),[options.indexOf(answer)],why]
 if(kind==='match')return ['match',q.target==='pronunciation'?'Match the pronunciations':'Match the meanings',prompt,pairs.map(p=>p[0]).join('|'),pairs.map(p=>p[1]),why]
 const choices=options.slice(1)
 const i=(n*7+Math.floor(n/3)+1)%options.length
 choices.splice(i,0,answer)
 return ['choice',prompt.startsWith('What does')?'Read for meaning':'Choose the best answer',prompt,choices,i,why]
}
// Keep existing review card indices stable when adding the definite form.
const added=['الْكِتَابُ','الْمِصْبَاحُ','قَلَمٌ','الْقَلَمُ','جَدِيدٌ','الْجَدِيدُ','الْحَدِيقَةُ','مَنْعُوتٌ','نَعْتٌ','يَدٌ','حَمْزَةُ','مُذَكَّرٌ','مُؤَنَّثٌ','نَافِذَةٌ','جَدِيدَةٌ','كَبِيرٌ','كَبِيرَةٌ','الْمَفْتُوحَةُ','الْمُغْلَقَةُ']
const order=c=>['وَاسِعٌ','وَاسِعَةٌ','مَفْتُوحَةٌ','مُغْلَقَةٌ','ظَاهِرَةٌ'].indexOf(c.ar)
words.sort((a,b)=>Number(a.set>=16)-Number(b.set>=16)||(a.set===13&&b.set===13&&order(a)>=0&&order(b)>=0?order(a)-order(b):added.indexOf(a.ar)-added.indexOf(b.ar)))
const firstClips={'الْمِصْبَاحُ':'lamp','مَرْيَمُ':'maryam',...{"ظَاهِرٌ":"vocab-1","الْبَابُ":"vocab-2","الشَّمْسُ":"vocab-3","وَ":"vocab-4","وَالْقَمَرُ":"vocab-5","وَالنَّجْمُ":"vocab-6","الْمُنِيرُ":"vocab-7","الْمَفْتُوحُ":"vocab-8","الْمُغْلَقُ":"vocab-9","الْفِنَاءُ":"vocab-10","النَّافِذَةُ":"vocab-11","وَاسِعَةٌ":"vocab-12","مَفْتُوحَةٌ":"vocab-13","مُغْلَقَةٌ":"vocab-14","ظَاهِرَةٌ":"vocab-15","وَمَفْتُوحٌ":"vocab-16","وَمَفْتُوحَةٌ":"vocab-17","وَمُغْلَقَةٌ":"vocab-18","الْوَاسِعُ":"vocab-19","الْوَاسِعَةُ":"vocab-20","الْقَلَمُ":"vocab-21","الْجَدِيدُ":"vocab-22","الْحَدِيقَةُ":"vocab-23","مَنْعُوتٌ":"vocab-24","نَعْتٌ":"vocab-25","مُذَكَّرٌ":"vocab-26","مُؤَنَّثٌ":"vocab-27","نَافِذَةٌ":"vocab-28","كَبِيرَةٌ":"vocab-29","الْمَفْتُوحَةُ":"vocab-30","الْمُغْلَقَةُ":"vocab-31","زُجَاجَةٌ":"vocab-32","الْبَيْتُ":"vocab-33","الْمَفَرُّ":"vocab-34","غُرْفَةٌ":"vocab-35","قَدِيمٌ":"vocab-36","صَغِيرٌ":"vocab-37","جَنَّةٌ":"vocab-38","عَالِيَةٌ":"vocab-40"},'أَحَدٌ':'ahad','مُبْتَدَأٌ':'mubtada','خَبَرٌ':'khabar','الْقَمَرُ':'moon','النَّجْمُ':'star','مُنِيرٌ':'bright','مَحْجُوبٌ':'hidden','اللَّهُ':'allah'}
// Preserve saved review indexes for the two original supplementary cards.
words.splice(words.filter(w=>w.set<20).length,0,
 {ar:'اللَّهُ',en:'Allah',set:0,unit:0,group:'Names'},
 {ar:'أَحَدٌ',en:'One',set:0,unit:0,group:'Descriptions'}
)
for(const word of words){
 if(word.ar==='حَرْفُ الْجَرِّ')word.clip='/audio/sentences/set-18-03.mp3'
 if(word.ar==='اِسْمٌ مَجْرُورٌ')word.clip='/audio/sentences/set-18-04.mp3'
}
for(const word of words)if(firstClips[word.ar])word.clip='/audio/foundations/'+firstClips[word.ar]+'.mp3'
for(const word of words){
 const key=word.ar.normalize()
 word.clip=(word.set>=60&&sixteenClips[key])||(word.set>=56&&fifteenWords[key])||(word.set>=52&&(fourteenWords[key]||fourteenPhrases[key]))||thirteenWords[key]||thirteenPhrases[key]||twelveWords[key]||twelvePhrases[key]||elevenWords[key]||elevenPhrases[key]||tenWords[key]||tenPhrases[key]||nineWords[key]||ninePhrases[key]||eightWords[key]||eightPhrases[key]||sixWords[key]||sevenWords[key]||sixPhrases[key]||sevenPhrases[key]||word.clip||fifteenWords[key]
}
const guides=sets.map((s,i)=>[lessons[s.lesson-1].title,s.title,null,null,pitfalls[i]])
const course=sets.map((s,i)=>[s.title,s.intro,s.intro,s.example,s.translation,s.rule,s.questions.map((q,k)=>exercise(q,i*6+k))])
const outlines=lessons.map(l=>[l.title,l.sets[0].intro,l.sets[0].example,l.sets[0].translation])
const topics=lessons.map(l=>[l.title,...l.sets.map(s=>s.number)])
// Only flag an unexplained form in the excerpt itself. Omit general previews.
const later={
"route":"الْأَقْصَىٰ is also majrūr here. Its final long ā prevents the kasrah from appearing visibly. You will encounter other nouns and adjectives with this feature later.","villageJourney":"مَنْ here means “whoever”. In this use, Arabic can employ a past-tense verb to describe something that applies generally. This is why تَطَهَّرَ is translated as “purifies himself” in the passage.",

 listener:"إِنَّ adds emphasis. The ending in إِنِّي is another use of the speaker’s yāʾ. We will study this construction in a later lesson.",
 pointing:"In the question to Mūsā, the preposition بِـ in بِيَمِينِكَ means “in”. The speaker uses يَا مُوسَىٰ to address Mūsā directly.",
 independent:'The ending ـايَ in عَصَايَ includes the pronoun ي meaning “my”. Lesson 8 introduces this use of ي.',
 belongings:"The location فِي جِيدِهَا appears before حَبْلٌ (“a rope”). Arabic sometimes places the khabar before the mubtadaʾ. You will learn more about this word order in a later lesson.",
 switch:'هُوَ means “it” here. English supplies “is” after it. Lesson 7 explores how this pronoun refers back to something already mentioned.',
 label:'In Set 7, وَ meant “and”. Here it introduces an oath and means “by”. It gives الْكِتَابِ a final kasrah, the short “i” vowel, and الْمُبِينِ takes the same ending. We’ll study this use of وَ when we cover oaths.',
 news:'You might recognise the letters ال in الصَّلَاةُ but hear a doubled ṣ instead of an l. Set 6 explains that sound. In Set 7, you’ll see how وَ joins this part of the hadith to what came before it.',
 gender:'In وَالشَّمْسِ, the first وَ means “by” and introduces an oath. In وَضُحَاهَا, the second وَ means “and” and joins the sun to its brightness. We’ll study oaths later. Lesson 7 will cover pronoun endings like هَا (“its”).',
 agreement:'Both words are written with two kasrahs (kasratayn). The adjective matches the noun in case. In Lesson 5, you’ll learn how فِي affects the ending of the noun that follows it.'
}
const extracts=sets.map(({source,id})=>{
 if(!source)return null
 const [name,,ar,,en,note]=source
 return [name.startsWith('Qur')?name.split(' ')[1]:source[1].split('/').at(-1),ar,en,[note,later[id]].filter(Boolean)]
})
const meanings=sets.map(s=>s.source?.[3].split('|')||[])
const links=Object.fromEntries(sets.flatMap((s,i)=>s.source?[[extracts[i][0],s.source.slice(0,2)]]:[]))
const assessment=foundations.parts[0].assessment
let end=0
const checkpoints=foundations.parts.flatMap(({lessons,assessment:a})=>{
 end+=lessons.flatMap(l=>l.sets).length
 return a?[{end,title:a.title,pass:a.pass,size:a.questions.length}]:[]
})
const divisions=foundations.parts.map(p=>p.title)
const companionCitations={
 17:{label:'Qur’an 17:4 · Excerpt',url:'https://quran.com/17/4',ar:'فِي الْكِتَابِ',body:'In the Book.'},
 30:{label:'Al-Baqarah · Qur’an 2:2 · Excerpt',url:'https://quran.com/2/2',ar:'ذَٰلِكَ الْكِتَابُ',body:'That is the Book.'},
 48:{first:true,label:'Qur’an 28:21 · Excerpt',url:'https://quran.com/28/21',ar:'فَخَرَجَ مِنْهَا',body:'So he went out of the city.'},
 61:{first:true,label:'Qur’an 1:6',url:'https://quran.com/1/6',ar:'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',body:'Guide us along the straight path.'}
}
export const data={companionCitations,tutorExamples:sets.map(s=>examples[s.id]),course,words,outlines,guides,topics,extracts,meanings,links,assessment,checkpoints,divisions}
export const id=foundations.id


