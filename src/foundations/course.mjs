// Choices store the answer itself so reordering options cannot change the key.
const pick=(prompt,answer,others,why)=>({kind:'choice',prompt,answer,options:[answer,...others.split('|')],why})
const tiles=(english,answer,extra,why)=>({kind:'tiles',prompt:'How would you write “'+english.replace(/\.$/,'')+'” in Arabic?',answer,options:(answer+' '+extra).split(' '),why})
const match=(pairs,why,target='meaning')=>({kind:'match',target,prompt:target==='pronunciation'?'How is each Arabic word pronounced?':'Which English translation matches each Arabic item?',pairs:pairs.split('|').map(p=>p.split('=')),why})
const word=(prompt,line,answer,why)=>({kind:'word',prompt,options:line.split(' '),answer,why})
const meaning=(line,answer,others,why)=>pick('What does '+line+' mean here?',answer,others,why)
const set=(id,title,intro,example,translation,rule,words,questions,source)=>({
 id,title,intro,example,translation,rule,questions,source,
 words:words.split('|').map(pair=>pair.split('='))
})
const lesson=(title,...sets)=>({title,sets})
const clearBook=['Qur’an 43:2','https://quran.com/43/2','وَالْكِتَابِ الْمُبِينِ','By the Book|clear','By the clear Book!','In الْكِتَابُ الْجَدِيدُ, “the new book”, the adjective follows the noun and shares its article. Here الْمُبِينِ, “clear”, describes الْكِتَابِ in exactly the same way. Both words carry ال.']
const one=['Qur’an 112:1','https://quran.com/112/1','اللَّهُ أَحَدٌ','Allah|One','Allah is One.','The excerpt begins partway through the verse. English supplies “is” between the name Allah and what we learn about Him.']
const light=['Sahih Muslim 223','https://sunnah.com/muslim:223','وَالصَّلَاةُ نُورٌ','and prayer|light','And prayer is light.','The attached وَ means “and”. Inside the first word, الصَّلَاةُ names prayer. The news is نُورٌ, “light”. A noun can give us news too.']
const sun=['Qur’an 55:5','https://quran.com/55/5','الشَّمْسُ وَالْقَمَرُ','the sun|and the moon','The sun and the moon','Listen for the doubled sh in ash-shamsu and the clear l in wal-qamaru. The little وَ joins the two names. The rest of the verse tells us about them.']
const life=['Qur’an 101:7','https://quran.com/101/7','فِي عِيشَةٍ رَاضِيَةٍ','in|a life|of contentment','In a life of contentment.','The description رَاضِيَةٍ follows عِيشَةٍ and agrees with it. Both have ة.']
const sky='الْقَمَرُ=the moon|النَّجْمُ=the star|مُنِيرٌ=bright|مَحْجُوبٌ=hidden'
const moon='الْقَمَرُ', star='النَّجْمُ', bright='مُنِيرٌ', hidden='مَحْجُوبٌ', visible='ظَاهِرٌ'
const first=lesson('Where is “is”?',
set('thought','Two words, one thought','How can two Arabic words express “The moon is bright”?',
'الْقَمَرُ مُنِيرٌ','The moon is bright.',
'الْقَمَرُ means “the moon” and مُنِيرٌ means “bright”. In this kind of present-tense sentence, Arabic needs no separate word for “is”. If clouds hide the moon, only the second word changes. الْقَمَرُ مَحْجُوبٌ means “The moon is hidden.” If a star is shining instead, you can change the first word. النَّجْمُ مُنِيرٌ means “The star is bright.”',sky,[
meaning('الْقَمَرُ مَحْجُوبٌ','The moon is hidden.','The star is hidden.|The moon is bright.','الْقَمَرُ names the moon and مَحْجُوبٌ tells us it is hidden.'),
word('Which word tells you what the star is like?','النَّجْمُ مُنِيرٌ',bright,'مُنِيرٌ means “bright”. The other word names the star.'),
pick('What changes from الْقَمَرُ مُنِيرٌ to النَّجْمُ مُنِيرٌ?','The object','The description|Both','Both sentences describe something bright.'),
tiles('The moon is bright.', 'الْقَمَرُ مُنِيرٌ','النَّجْمُ مَحْجُوبٌ','The moon comes first and its description follows.'),
pick('In الْقَمَرُ مُنِيرٌ, what could replace الْقَمَرُ to say “The star is bright”?',star,'مُنِيرٌ|مَحْجُوبٌ','النَّجْمُ names the star. The description stays the same.'),
meaning('النَّجْمُ مَحْجُوبٌ','The star is hidden.','The moon is hidden.|The star is bright.','النَّجْمُ names the star and مَحْجُوبٌ means “hidden”.')],one),
set('news','What counts as news?','النَّجْمُ means “the star”. What does the second word add?',
'النَّجْمُ مَحْجُوبٌ','The star is hidden.',
'Arabic grammarians call the topic مُبْتَدَأٌ, or mubtadaʾ, and the news about it خَبَرٌ, or khabar. Here النَّجْمُ is the topic. مَحْجُوبٌ gives us the news that the star is hidden.',
'مُبْتَدَأٌ=topic|خَبَرٌ=news',[
pick('Which line tells you something about the moon?','الْقَمَرُ مُنِيرٌ','الْقَمَرُ|النَّجْمُ','A name alone leaves the news open.'),
word('Which word is the mubtadaʾ?','النَّجْمُ مَحْجُوبٌ',star,'The report is about the star.'),
match('مُبْتَدَأٌ=topic|خَبَرٌ=news|مُنِيرٌ=bright','The first two are grammar terms. “Bright” can do the job of giving news.'),
word('Which word is the khabar?','الْقَمَرُ مَحْجُوبٌ',hidden,'Hidden tells us something about the moon.'),
tiles('The star is bright.','النَّجْمُ مُنِيرٌ','الْقَمَرُ','النَّجْمُ is the topic. مُنِيرٌ supplies the news.'),
pick('A friend says only الْقَمَرُ. Which part of “The moon is hidden” is still missing?','The news','The topic|A word meaning “is”','مَحْجُوبٌ completes the thought.')],light),
set('visibility','When the clouds move','A faint star can be visible without being bright. Which Arabic word makes that distinction?',
'النَّجْمُ ظَاهِرٌ','The star is visible.',
'ظَاهِرٌ means “visible”, while مُنِيرٌ means “bright”. If a cloud blocks the view, the topic stays the same and the khabar changes to مَحْجُوبٌ, “hidden”. The same contrast works with الْمِصْبَاحُ, “the lamp”. الْمِصْبَاحُ مُنِيرٌ means “The lamp is bright.”',
'ظَاهِرٌ=visible|مَحْجُوبٌ=hidden|مُنِيرٌ=bright|الْمِصْبَاحُ=the lamp',[
match('ظَاهِرٌ=visible|مَحْجُوبٌ=hidden|مُنِيرٌ=bright','Visibility and brightness tell you different things.'),
meaning('الْقَمَرُ ظَاهِرٌ','The moon is visible.','The star is visible.|The moon is hidden.','ظَاهِرٌ tells you the moon is in view.'),
word('In this line, which word would change if the moon disappeared behind clouds?','الْقَمَرُ ظَاهِرٌ',visible,'The topic stays the moon. Its visibility changes.'),
tiles('The star is hidden.','النَّجْمُ مَحْجُوبٌ','ظَاهِرٌ الْقَمَرُ','مَحْجُوبٌ reports that the star is out of view.'),
pick('Which word means “visible” without specifying brightness?',visible,'مُنِيرٌ|مَحْجُوبٌ','ظَاهِرٌ means visible.'),
tiles('The lamp is visible.','الْمِصْبَاحُ ظَاهِرٌ','مُنِيرٌ النَّجْمُ','ظَاهِرٌ tells us we can see the lamp without saying how bright it is.')]),
set('sunset','Two observations at sunset','Which of the two objects can you see at sunset?',
'الْقَمَرُ ظَاهِرٌ. النَّجْمُ مَحْجُوبٌ.','The moon is visible. The star is hidden.',
'In the first sentence, ظَاهِرٌ tells us the moon is visible. In the second, مَحْجُوبٌ tells us the star is hidden. English uses “is” twice here. Arabic expresses both thoughts without a separate verb.',sky+'|ظَاهِرٌ=visible',[
pick('What can you see according to these sentences? النَّجْمُ ظَاهِرٌ. الْقَمَرُ مَحْجُوبٌ.','The star alone','The moon alone|Both','The star has ظَاهِرٌ beside it.'),
pick('In النَّجْمُ ظَاهِرٌ. الْقَمَرُ مَحْجُوبٌ, which words tell us the moon is hidden?','الْقَمَرُ مَحْجُوبٌ','النَّجْمُ ظَاهِرٌ|الْقَمَرُ ظَاهِرٌ','The second observation gives both the topic and its news.'),
tiles('The star is visible.','النَّجْمُ ظَاهِرٌ','الْقَمَرُ مُنِيرٌ','This report says the star is in view.'),
pick('What do the two objects have in common? الْقَمَرُ مُنِيرٌ. النَّجْمُ مُنِيرٌ.','Brightness','Being hidden|The same name','The news مُنِيرٌ appears twice.'),
word('The star is now hidden. Which word must change in this earlier report?','النَّجْمُ ظَاهِرٌ',visible,'مَحْجُوبٌ replaces ظَاهِرٌ.'),
pick('Which scene fits النَّجْمُ مَحْجُوبٌ. الْقَمَرُ مُنِيرٌ?','A hidden star and a bright moon','A bright star and a hidden moon|Two hidden objects','The first description goes with the star and the second with the moon.')]))

const objects='كِتَابٌ=a book|الْكِتَابُ=the book|نَجْمٌ=a star|بَابٌ=a door|الْبَابُ=the door|قَلَمٌ=a pen|الْقَلَمُ=the pen'
const skySounds='الشَّمْسُ=the sun|الْقَمَرُ=the moon|النَّجْمُ=the star|الْبَابُ=the door'
const door='الْبَابُ', open='مَفْتُوحٌ', closed='مُغْلَقٌ'
const second=lesson('One small prefix',
set('article','A book or the book?','كِتَابٌ means “a book”. How does Arabic signal that we mean a particular book?',
'كِتَابٌ ← الْكِتَابُ','a book → the book',
'The prefix ال means “the”. A noun without a specific reference is indefinite, or nakirah. Adding ال makes it definite, or maʿrifah. The ending changes too. In connected speech, tanwīn, the double vowel mark on كِتَابٌ, sounds like “un”, while الْكِتَابُ ends in “u”. The same pattern gives us بَابٌ, “a door”, and الْبَابُ, “the door”. With قَلَمٌ, “a pen”, the definite form is الْقَلَمُ, “the pen”.',objects,[
meaning('كِتَابٌ','a book','the book|a star','There is no article here.'),
pick('Which spelling means “the door”?',door,'بَابٌ|الْكِتَابُ','ال makes the door definite.'),
match('قَلَمٌ=a pen|الْقَلَمُ=the pen|كِتَابٌ=a book|الْكِتَابُ=the book','The article at the front identifies a particular object.'),
pick('Which form is indefinite?', 'بَابٌ','الْبَابُ|النَّجْمُ','بَابٌ means a door.'),
pick('When كِتَابٌ becomes الْكِتَابُ, what happens at the end here?','“un” becomes “u”','“u” becomes “un”|It stays “un”','The double mark gives way to a single vowel.'),
tiles('The book is hidden.','الْكِتَابُ مَحْجُوبٌ','كِتَابٌ النَّجْمُ','The article identifies the book we mean.')]),
set('sounds','Hearing the article','Both words begin with ال. Why do you hear the l in only one of them?',
'الْقَمَرُ   الشَّمْسُ','the moon (al-qamaru) · the sun (ash-shamsu)',
'Before a moon letter such as ق or ب, you hear the l, as in الْبَابُ (al-bābu). Before a sun letter such as ش or ن, the next consonant doubles instead, as in النَّجْمُ (an-najmu). The small mark above ن is called a shaddah. It signals that doubling. The ل remains in the spelling. The letter immediately after ال determines which sound you hear. The 14 sun letters are ت ث د ذ ر ز س ش ص ض ط ظ ل ن. All other letters are moon letters.',skySounds,[
pick('How does الشَّمْسُ sound when you begin with it?','ash-shamsu','al-shamsu|shamsun','The sh doubles after the article.'),
pick('Which word has an audible l in the article?',moon,'النَّجْمُ|الشَّمْسُ','ق is a moon letter.'),
match('الْبَابُ=al-bābu|النَّجْمُ=an-najmu|الشَّمْسُ=ash-shamsu','You hear l before ب and a doubled consonant before ن and ش.','pronunciation'),
pick('Which letter doubles in النَّجْمُ?','ن','ج|ل','The shaddah is over ن.'),
pick('Before which pair of letters do you hear the l of the article?','ب and ق','ش and ن|ش and ق','With ب and ق you hear the l.'),
pick('When you hear an-najmu, which spelling keeps the article?',star,'نَجْمٌ|نَّجْمُ','The ل stays in writing even when its sound blends into ن.')],sun),
set('join','Reading across a boundary','Arabic writes وَ, “and”, as part of the following word. When it comes before ال, the opening a of the article drops out in speech.',
'الْقَمَرُ وَالنَّجْمُ','the moon and the star',
'الْقَمَرُ (al-qamaru) becomes وَالْقَمَرُ (wal-qamaru), with the l still audible. النَّجْمُ (an-najmu) becomes وَالنَّجْمُ (wan-najmu), with the n still doubled. Both spellings keep the alif.',
'وَ=and|وَالْقَمَرُ=and the moon|وَالنَّجْمُ=and the star|وَالشَّمْسُ=and the sun',[
meaning('وَالنَّجْمُ','and the star','a star|and the moon','وَ adds “and” to the star.'),
pick('How do you read وَالْقَمَرُ in one breath?','wal-qamaru','wa-al-qamaru|wa-qamarun','You move straight from wa to l.'),
tiles('the star and the moon','النَّجْمُ وَالْقَمَرُ','الْقَمَرُ وَالنَّجْمُ','The second name carries وَ.'),
word('Which word includes the connector “and”?','الشَّمْسُ وَالْقَمَرُ','وَالْقَمَرُ','وَ belongs at the beginning of the second word.'),
pick('Which reading preserves the doubled n in وَالنَّجْمُ?','wan-najmu','wal-najmu|wa-najmun','The sun letter still doubles.'),
tiles('the moon and the sun','الْقَمَرُ وَالشَّمْسُ','الشَّمْسُ وَالْقَمَرُ','The second name begins with وَ and keeps its article.')],sun),
set('door','A door you recognise','Two people standing at the same doorway can say الْبَابُ, “the door”, even if neither has mentioned it before.',
'الْبَابُ مَفْتُوحٌ','The door is open.',
'The article tells us the listener can identify the door. مَفْتُوحٌ means “open”. If the door is closed, the topic keeps its article and the news changes to مُغْلَقٌ.',
'بَابٌ=a door|الْبَابُ=the door|مَفْتُوحٌ=open|مُغْلَقٌ=closed',[
match('بَابٌ=a door|الْبَابُ=the door|مُغْلَقٌ=closed|مَفْتُوحٌ=open','Only the first two words name an object.'),
meaning('الْبَابُ مُغْلَقٌ','The door is closed.','The door is open.|The star is hidden.','مُغْلَقٌ gives the news.'),
word('Which word means “the door”?','الْبَابُ مَفْتُوحٌ',door,'The article identifies the door.'),
tiles('The door is open.','الْبَابُ مَفْتُوحٌ','بَابٌ مُغْلَقٌ','The definite topic comes before the news.'),
pick('A sketch shows نَجْمٌ. Which word would name it again as “the star”?',star,'نَجْمٌ|الْقَمَرُ','The written article is present even with the doubled n.'),
tiles('The door is closed.','الْبَابُ مُغْلَقٌ','مَفْتُوحٌ بَابٌ','The same door has a different description.')]))
const labels='الْمُنِيرُ=the bright one|الْمَفْتُوحُ=the open one|الْمُغْلَقُ=the closed one'
const caption='الْبَابُ الْمَفْتُوحُ', report='الْبَابُ مَفْتُوحٌ'
const classify=(line,isLabel)=>pick('In the patterns we studied, how would you use '+line+'?',isLabel?'As a label':'As a complete statement',isLabel?'As a complete statement|As a list joined by “and”':'As a label|As a list joined by “and”',isLabel?'The two articles make the description part of the name here.':'The second word gives news about the first.')
const third=lesson('A phrase or a sentence?',
set('label','The new book','You have two books. How would you specify “the new book”?',
'الْكِتَابُ الْجَدِيدُ','the new book',
'In Arabic, an adjective follows the noun it describes. To identify which book you mean, the adjective takes ال just as the noun does. The same pattern gives الْبَابُ الْمَفْتُوحُ, “the open door”, and الْبَابُ الْمُغْلَقُ, “the closed door”.',labels+'|جَدِيدٌ=new|الْجَدِيدُ=the new one',[
meaning('الْكِتَابُ الْجَدِيدُ','the new book','The book is new.|the bright star','Both words carry the article.'),
word('Which word describes the door?',caption,'الْمَفْتُوحُ','The adjective follows the name.'),
tiles('the open door',caption,'مَفْتُوحٌ الْمُغْلَقُ','Both words carry ال in this label.'),
classify('النَّجْمُ الْمُنِيرُ',true),
pick('Which word completes the label “the closed door” after الْبَابُ?','الْمُغْلَقُ','مُغْلَقٌ|الْمَفْتُوحُ','The description shares the article and means closed.'),
tiles('the new pen','الْقَلَمُ الْجَدِيدُ','جَدِيدٌ الْكِتَابُ','الْجَدِيدُ follows الْقَلَمُ and shares its article.')],clearBook),
set('statement','The book is new','In الْكِتَابُ الْجَدِيدُ, “the new book”, both words have ال. What happens when only the first word keeps it?',
'الْكِتَابُ جَدِيدٌ','The book is new.',
'جَدِيدٌ now gives the news about the book. English expresses that change by adding “is”. The same contrast appears in الْبَابُ الْمَفْتُوحُ, “the open door”, and الْبَابُ مَفْتُوحٌ, “The door is open.”',
'مُنِيرٌ=bright|الْمُنِيرُ=the bright one|مَفْتُوحٌ=open',[
classify(report,false),
meaning(caption,'the open door','The door is open.|The door is closed.','The article on the adjective makes this a label.'),
tiles('The star is bright.','النَّجْمُ مُنِيرٌ','الْمُنِيرُ الْقَمَرُ','مُنِيرٌ reports brightness.'),
word('Which word gives the news in this statement?',report,open,'مَفْتُوحٌ tells us the state of the door.'),
pick('Which line answers “Is the door closed?” with a complete statement?','الْبَابُ مُغْلَقٌ','الْبَابُ الْمُغْلَقُ|الْبَابُ','مُغْلَقٌ supplies the answer.'),
tiles('The book is new.','الْكِتَابُ جَدِيدٌ','الْجَدِيدُ الْقَلَمُ','The topic keeps ال while the news is indefinite.')],light),
set('switch','A new book','A bookseller asks what you’re looking for. How would you say “a new book” without specifying which one?',
'كِتَابٌ جَدِيدٌ','a new book',
'The noun being described is called مَنْعُوتٌ, or manʿūt. Here it is كِتَابٌ. Its adjective, جَدِيدٌ, is نَعْتٌ, or naʿt. The adjective follows the noun and agrees with it in definiteness. Here both words are indefinite, so neither takes ال and both have tanwīn. To say “the new book”, both take the article instead. The same pattern gives قَلَمٌ جَدِيدٌ, “a new pen”.',
'مَنْعُوتٌ=noun being described|نَعْتٌ=adjective',[
meaning('كِتَابٌ جَدِيدٌ','a new book','the new book|The book is new.','Both words are indefinite.'),
word('Which word is the manʿūt?','قَلَمٌ جَدِيدٌ','قَلَمٌ','The pen is what we are describing.'),
word('Which word is the naʿt?','كِتَابٌ جَدِيدٌ','جَدِيدٌ','جَدِيدٌ describes the book.'),
tiles('a new pen','قَلَمٌ جَدِيدٌ','الْقَلَمُ الْجَدِيدُ','Both words take tanwīn in this phrase.'),
pick('Which form of “open” completes the phrase “an open door” after بَابٌ?',open,'الْمَفْتُوحُ|مُغْلَقٌ','مَفْتُوحٌ agrees with the indefinite noun بَابٌ.'),
tiles('a closed door','بَابٌ مُغْلَقٌ','الْبَابُ الْمُغْلَقُ','Neither word takes the article in “a closed door”.')],
['Qur’an 85:21','https://quran.com/85/21','بَلْ هُوَ قُرْآنٌ مَجِيدٌ','Rather|it|a Qur’an|glorious','Rather, it is a glorious Qur’an.','The last two words form an indefinite phrase. قُرْآنٌ is the noun being described and مَجِيدٌ is its adjective. Both carry tanwīn, just like كِتَابٌ جَدِيدٌ.']),
set('gallery','Three ways to describe a book','The same two words can name an object or tell us something about it. Even without vowel marks, the position of ال distinguishes these three readings.',
'كتاب جديد　·　الكتاب الجديد　·　الكتاب جديد','a new book · the new book · The book is new.',
'In كتاب جديد, neither word has the article. In الكتاب الجديد, both have it. In الكتاب جديد, only the noun has ال, so جديد acts as the khabar. It tells us that the book is new. In English we supply “is” for this third pattern.',
'كِتَابٌ=a book|الْكِتَابُ=the book|جَدِيدٌ=new|الْجَدِيدُ=the new one',[
match('كتاب جديد=a new book|الكتاب الجديد=the new book|الكتاب جديد=The book is new.','The two phrases have matching articles or none. The statement has one.'),
pick('Which line means “an open door”?','باب مفتوح','الباب مفتوح|الباب المفتوح','Neither word has ال.'),
tiles('the new book','الْكِتَابُ الْجَدِيدُ','كِتَابٌ جَدِيدٌ','Both words carry the article.'),
meaning('الباب مغلق','The door is closed.','a closed door|the closed door','Only الباب carries the article. مغلق gives the news.'),
tiles('a new book','كِتَابٌ جَدِيدٌ','الْكِتَابُ الْجَدِيدُ','Both words are indefinite.'),
pick('In which example does جديد act as the khabar in “The pen is new”?','القلم جديد','قلم جديد|القلم الجديد','In القلم جديد (“The pen is new”), جديد is the khabar. It completes the sentence. In قلم جديد (“a new pen”) and القلم الجديد (“the new pen”), جديد acts as a naʿt.')]))
const courtyard='الْفِنَاءُ=the courtyard|النَّافِذَةُ=the window|وَاسِعٌ=spacious|وَاسِعَةٌ=spacious (feminine)'
const pair='مَفْتُوحَةٌ=open (feminine)|مُغْلَقَةٌ=closed (feminine)|ظَاهِرَةٌ=visible (feminine)'
const sunrise=['Qur’an 91:1','https://quran.com/91/1','وَالشَّمْسِ وَضُحَاهَا','By the sun|and its brightness','By the sun and its brightness.','The ending هَا in وَضُحَاهَا means “its” here. It refers to the sun. Arabic uses the feminine form because الشَّمْسُ is feminine, even without ة.']
const fourth=lesson('Describing what you see',
set('gender','Masculine and feminine nouns','Arabic nouns belong to one of two grammatical groups. Mudhakkar means masculine and muʾannath means feminine.',
'الْفِنَاءُ　·　النَّافِذَةُ','the courtyard (masculine) · the window (feminine)',
'The letter ة, called tāʾ marbūṭah, often marks a feminine noun, as in النَّافِذَةُ and الْحَدِيقَةُ, “the garden”. Some feminine nouns have no ة. Two common examples are الشَّمْسُ, “the sun”, and يَدٌ, “a hand”. The reverse can happen with names. حَمْزَةُ (Hamzah) ends in ة but is a masculine name.',
'الْفِنَاءُ=the courtyard (masculine)|النَّافِذَةُ=the window (feminine)|الْحَدِيقَةُ=the garden (feminine)|يَدٌ=a hand (feminine)|حَمْزَةُ=Hamzah (masculine name)|مُذَكَّرٌ=masculine|مُؤَنَّثٌ=feminine',[
pick('Which noun has the common feminine ending ة?','النَّافِذَةُ','الْفِنَاءُ|الْبَابُ','النَّافِذَةُ means “the window”. Its last letter is tāʾ marbūṭah.'),
pick('Which noun is feminine even though it has no ة?','الشَّمْسُ','الْقَمَرُ|الْفِنَاءُ','الشَّمْسُ is feminine. الْقَمَرُ and الْفِنَاءُ are masculine.'),
match('مُذَكَّرٌ=masculine|مُؤَنَّثٌ=feminine|يَدٌ=a hand','يَدٌ belongs to the feminine group, مُؤَنَّثٌ.'),
pick('Which word ends in ة but is masculine?','حَمْزَةُ','النَّافِذَةُ|الْحَدِيقَةُ','Hamzah is a masculine name. The ending alone cannot determine gender.'),
pick('Which pair consists of two feminine nouns?','يَدٌ وَالشَّمْسُ','الْفِنَاءُ وَالشَّمْسُ|يَدٌ وَالْقَمَرُ','يَدٌ and الشَّمْسُ are feminine even though neither ends in ة.'),
pick('Which noun belongs to the same grammatical gender as الْفِنَاءُ?','الْبَابُ','الْحَدِيقَةُ|يَدٌ','الْفِنَاءُ and الْبَابُ are both masculine.')],sunrise),
set('agreement','Matching the description','الْبَابُ (the door) is masculine, and النَّافِذَةُ (the window) is feminine. How does the word for “open” change when you describe each one?',
'الْبَابُ مَفْتُوحٌ. النَّافِذَةُ مَفْتُوحَةٌ.','The door is open. The window is open.',
'The description agrees with the noun in gender. Here مَفْتُوحٌ becomes مَفْتُوحَةٌ. The same ة appears in جَدِيدَةٌ (new) and كَبِيرَةٌ (large). In a phrase, the naʿt also matches the noun in definiteness. Compare نَافِذَةٌ مَفْتُوحَةٌ, “an open window”, with النَّافِذَةُ الْمَفْتُوحَةُ, “the open window”. In النَّافِذَةُ مَفْتُوحَةٌ, مَفْتُوحَةٌ is the khabar. It stays feminine but has no article. The same pattern applies to وَاسِعٌ (spacious). Compare الْفِنَاءُ وَاسِعٌ (the courtyard is spacious) with الْحَدِيقَةُ وَاسِعَةٌ (the garden is spacious).',
pair+'|وَاسِعٌ=wide or spacious (masculine)|وَاسِعَةٌ=wide or spacious (feminine)|نَافِذَةٌ=a window|جَدِيدَةٌ=new (feminine)|كَبِيرٌ=large (masculine)|كَبِيرَةٌ=large (feminine)|الْمَفْتُوحَةُ=the open one (feminine)|الْمُغْلَقَةُ=the closed one (feminine)',[
pick('Which form of “new” completes “The window is new” after النَّافِذَةُ?','جَدِيدَةٌ','جَدِيدٌ|كَبِيرَةٌ','جَدِيدَةٌ agrees with the feminine noun النَّافِذَةُ.'),
tiles('an open window','نَافِذَةٌ مَفْتُوحَةٌ','مَفْتُوحٌ النَّافِذَةُ','The noun and its adjective are both feminine and indefinite.'),
tiles('the open window','النَّافِذَةُ الْمَفْتُوحَةُ','مَفْتُوحَةٌ الْمَفْتُوحُ','Both words take ال and the adjective keeps its feminine ending.'),
tiles('The window is open.','النَّافِذَةُ مَفْتُوحَةٌ','الْمَفْتُوحَةُ مَفْتُوحٌ','The khabar مَفْتُوحَةٌ agrees in gender but has no article.'),
pick('Which word completes “The sun is visible” after الشَّمْسُ?','ظَاهِرَةٌ','ظَاهِرٌ|مُغْلَقَةٌ','الشَّمْسُ is feminine even without ة, so it takes ظَاهِرَةٌ.'),
tiles('The garden is spacious.','الْحَدِيقَةُ وَاسِعَةٌ','وَاسِعٌ الْفِنَاءُ','Because الْحَدِيقَةُ (the garden) is feminine, its khabar is وَاسِعَةٌ. With the masculine noun الْفِنَاءُ (the courtyard), the khabar is وَاسِعٌ.')],life),
set('double','Two details about one thing','Both descriptions below start with و. Only one of those letters means “and”.',
'الْبَابُ وَاسِعٌ وَمَفْتُوحٌ','The door is wide and open.',
'The و in وَاسِعٌ belongs to the word “wide”. The وَ attached to مَفْتُوحٌ joins the two descriptions. When the topic is feminine, both descriptions take ة, as in النَّافِذَةُ وَاسِعَةٌ وَمَفْتُوحَةٌ, “The window is wide and open.”',
'وَمَفْتُوحٌ=and open|وَمَفْتُوحَةٌ=and open (feminine)|وَمُغْلَقَةٌ=and closed (feminine)',[
word('Which word contains the attached “and”?','الْبَابُ وَاسِعٌ وَمَفْتُوحٌ','وَمَفْتُوحٌ','وَاسِعٌ starts with its own و.'),
meaning('النَّافِذَةُ وَاسِعَةٌ وَمُغْلَقَةٌ','The window is wide and closed.','The window is wide and open.|The door is wide and closed.','The last word adds “and closed”.'),
tiles('The door is wide and open.','الْبَابُ وَاسِعٌ وَمَفْتُوحٌ','وَمَفْتُوحَةٌ','Both descriptions agree with the masculine noun الْبَابُ.'),
pick('Which word adds “and open” after النَّافِذَةُ وَاسِعَةٌ?','وَمَفْتُوحَةٌ','وَمَفْتُوحٌ|مَفْتُوحَةٌ','You need both the connector and the feminine ending.'),
tiles('The window is wide and closed.','النَّافِذَةُ وَاسِعَةٌ وَمُغْلَقَةٌ','وَمَفْتُوحَةٌ وَاسِعٌ','Both descriptions take ة.'),
pick('How many objects does الْبَابُ وَاسِعٌ وَمَفْتُوحٌ describe?','One','Two|Three','Both details tell you about one door.')]),
set('scene','The open window is wide','There are two windows in the courtyard. One is open and the other is closed. How would you say that the open one is wide?',
'النَّافِذَةُ الْمَفْتُوحَةُ وَاسِعَةٌ.','The open window is wide.',
'النَّافِذَةُ is the mubtadaʾ. The naʿt الْمَفْتُوحَةُ tells us which window we mean, so it shares the article ال with النَّافِذَةُ. The khabar وَاسِعَةٌ tells us that it is wide. Both descriptions are feminine because they refer to النَّافِذَةُ. If we switch the two descriptions, we get النَّافِذَةُ الْوَاسِعَةُ مَفْتُوحَةٌ, “The wide window is open.”',courtyard+'|'+pair+'|الْوَاسِعُ=the wide one (masculine)|الْوَاسِعَةُ=the wide one (feminine)',[
pick('What does النَّافِذَةُ الْمُغْلَقَةُ وَاسِعَةٌ mean?','The closed window is wide.','The wide window is closed.|The window is wide and closed.','الْمُغْلَقَةُ identifies the closed window. وَاسِعَةٌ is the khabar.'),
word('Which word is the naʿt?','الْبَابُ الْوَاسِعُ مَفْتُوحٌ','الْوَاسِعُ','الْبَابُ الْوَاسِعُ means “the wide door”.'),
word('Which word is the khabar?','النَّافِذَةُ الْوَاسِعَةُ مُغْلَقَةٌ','مُغْلَقَةٌ','النَّافِذَةُ الْوَاسِعَةُ means “the wide window”. مُغْلَقَةٌ tells us it is closed.'),
tiles('The open door is wide.','الْبَابُ الْمَفْتُوحُ وَاسِعٌ','مَفْتُوحٌ وَاسِعَةٌ','الْمَفْتُوحُ identifies the door. وَاسِعٌ agrees with the masculine noun الْبَابُ.'),
tiles('The wide window is open.','النَّافِذَةُ الْوَاسِعَةُ مَفْتُوحَةٌ','الْوَاسِعُ مَفْتُوحٌ','Both descriptions agree with النَّافِذَةُ. Only the naʿt shares its article.'),
pick('How would you say “The window is wide and open”?','النَّافِذَةُ وَاسِعَةٌ وَمَفْتُوحَةٌ','النَّافِذَةُ الْوَاسِعَةُ مَفْتُوحَةٌ|النَّافِذَةُ الْمَفْتُوحَةُ وَاسِعَةٌ','Here وَ joins two pieces of news about النَّافِذَةُ. Neither description has ال.')]))
const questions5=[
[
match('فِي الْحَقِيبَةِ=in the bag|عَلَى الْحَقِيبَةِ=on the bag|عَلَى الْمَكْتَبِ=on the desk','فِي places something inside the bag. عَلَى places it on a surface.'),
word('Which word tells you the pen is inside the bag?','الْقَلَمُ فِي الْحَقِيبَةِ','فِي','فِي means “in”.'),
tiles('The book is on the desk.','الْكِتَابُ عَلَى الْمَكْتَبِ','فِي','عَلَى الْمَكْتَبِ tells us where the book is.'),
pick('Which words together give the location in الْكِتَابُ فِي الْحَقِيبَةِ?','فِي الْحَقِيبَةِ','فِي|الْكِتَابُ فِي','فِي tells us “in” and الْحَقِيبَةِ tells us what the book is in.'),
meaning('الْحَقِيبَةُ عَلَى الْمَكْتَبِ','The bag is on the desk.','The desk is in the bag.|The bag is in the desk.','الْحَقِيبَةُ is the mubtadaʾ. عَلَى means “on”.'),
tiles('The pen is in the bag.','الْقَلَمُ فِي الْحَقِيبَةِ','عَلَى الْكِتَابُ','فِي الْحَقِيبَةِ gives the location of الْقَلَمُ.')
],[
word('Which noun is majrūr?','الْكِتَابُ عَلَى الْمَكْتَبِ','الْمَكْتَبِ','الْمَكْتَبِ follows عَلَى.'),
pick('Which form of بَيْتٌ means “a house” after فِي?','بَيْتٍ','بَيْتٌ|الْبَيْتِ','بَيْتٍ stays indefinite and ends in kasratayn.'),
tiles('in the house','فِي الْبَيْتِ','الْبَيْتُ بَيْتٍ','الْبَيْتِ keeps ال and ends in one kasrah.'),
match('فِي بَيْتٍ=in a house|فِي الْبَيْتِ=in the house|عَلَى مَكْتَبٍ=on a desk','The article distinguishes “a house” from “the house”.'),
pick('Which sentence has the correct endings for “The pen is on the desk”?','الْقَلَمُ عَلَى الْمَكْتَبِ','الْقَلَمِ عَلَى الْمَكْتَبُ|الْقَلَمُ عَلَى الْمَكْتَبُ','Only الْمَكْتَبِ follows عَلَى. الْقَلَمُ remains the mubtadaʾ.'),
tiles('on a desk','عَلَى مَكْتَبٍ','مَكْتَبٌ الْمَكْتَبِ','مَكْتَبٍ is indefinite and majrūr.')
],[
meaning('أَيْنَ الْحَقِيبَةُ؟','Where is the bag?','Where is the book?|The pen is in the bag.','أَيْنَ asks for a location.'),
tiles('Where is the pen?','أَيْنَ الْقَلَمُ','الْقَلَمِ فِي','أَيْنَ is a question word. الْقَلَمُ keeps its ḍammah.'),
pick('Which short answer fits أَيْنَ الْكِتَابُ؟ if the book is on the desk?','عَلَى الْمَكْتَبِ','فِي الْحَقِيبَةِ|الْكِتَابُ جَدِيدٌ','The question already identifies the book, so the location alone is enough.'),
word('In this answer, which word is majrūr?','الْقَلَمُ فِي الْحَقِيبَةِ','الْحَقِيبَةِ','فِي makes الْحَقِيبَةِ majrūr.'),
pick('Which question asks where the book is and has the correct ending?','أَيْنَ الْكِتَابُ؟','أَيْنَ الْكِتَابِ؟|أَيْنَ الْقَلَمُ؟','الْكِتَابُ keeps its ḍammah after أَيْنَ.'),
tiles('The bag is on the desk.','الْحَقِيبَةُ عَلَى الْمَكْتَبِ','أَيْنَ فِي','A complete answer names the bag before giving its location.')
],[
pick('أَيْنَ الْكِتَابُ الْقَدِيمُ؟','عَلَى الْمَكْتَبِ الصَّغِيرِ','عَلَى الْمَكْتَبِ الْكَبِيرِ|فِي الْحَقِيبَةِ','الْقَدِيمُ identifies the old book, which is on the small desk.'),
word('Which word describes the desk?','الْكِتَابُ الْجَدِيدُ عَلَى الْمَكْتَبِ الْكَبِيرِ','الْكَبِيرِ','الْكَبِيرِ agrees with الْمَكْتَبِ. الْجَدِيدُ describes الْكِتَابُ.'),
tiles('on the large desk','عَلَى الْمَكْتَبِ الْكَبِيرِ','الْكَبِيرُ الْمَكْتَبُ','Both the noun and its naʿt are majrūr.'),
pick('أَيْنَ الْحَقِيبَةُ؟','عَلَى الْمَكْتَبِ الْكَبِيرِ','فِي الْحَقِيبَةِ|عَلَى الْمَكْتَبِ الصَّغِيرِ','The bag shares the large desk with the new book.'),
tiles('in a spacious room','فِي غُرْفَةٍ وَاسِعَةٍ','وَاسِعَةٌ غُرْفَةٌ','Both indefinite words end in kasratayn after فِي.'),
pick('Which arrangement matches the passage?','Large desk: new book and bag. Small desk: old book. Pen inside bag.','Large desk: old book and bag. Small desk: new book. Pen inside bag.|Large desk: new book and pen. Small desk: old book and bag.','الْقَلَمُ فِي الْحَقِيبَةِ places the pen inside the bag on the large desk.')
]]
const fifth=lesson("Where is it?",
set("location",
"In and on",
"You already know how to say that a book is new. But what if you want to tell someone where the book is? Two little words will help you do that.",
"الْكِتَابُ عَلَى الْمَكْتَبِ.",
"The book is on the desk.",
"عَلَى means “on” and فِي means “in”. مَكْتَبٌ means “a desk” and حَقِيبَةٌ means “a bag”. If you put the book inside the bag, you can say الْكِتَابُ فِي الْحَقِيبَةِ, “The book is in the bag.” You have already seen that the khabar can describe something. It can also tell us where something is. Compare الْكِتَابُ جَدِيدٌ (“The book is new”) with الْكِتَابُ عَلَى الْمَكْتَبِ (“The book is on the desk”). Both are complete sentences. You may have noticed a change in the ending of الْمَكْتَبِ. We will discover why in the next set.",
"فِي=in|عَلَى=on|مَكْتَبٌ=a desk|حَقِيبَةٌ=a bag|زُجَاجَةٌ=a glass vessel",
questions5[0], ["Qur’an 24:35","https://quran.com/24/35","الْمِصْبَاحُ فِي زُجَاجَةٍ","the lamp|in|a glass vessel","The lamp is in a glass vessel.","الْمِصْبَاحُ means “the lamp” and زُجَاجَةٌ means “a glass vessel”. The words فِي زُجَاجَةٍ tell us where the lamp is. This is the same sentence structure as الْكِتَابُ فِي الْحَقِيبَةِ."]),
set("case",
"The vowel after a preposition",
"Compare بَيْتٌ (“a house”) and الْبَيْتُ (“the house”). What happens to their final vowels when we place فِي before them?",
"فِي بَيْتٍ · فِي الْبَيْتِ",
"In a house · in the house",
"Words such as فِي and عَلَى are called prepositions. The Arabic term for a preposition is حَرْفُ الْجَرِّ. The noun that follows it is called اِسْمٌ مَجْرُورٌ. The term majrūr means “in the genitive case”. For the nouns in these examples, ḍammah, the short “u” ending, changes to kasrah. The double “un” ending, ḍammatayn, changes to the double “in” ending, kasratayn. So الْبَيْتُ becomes فِي الْبَيْتِ, while بَيْتٌ becomes فِي بَيْتٍ. The same happens after عَلَى. Compare عَلَى مَكْتَبٍ (“on a desk”) with عَلَى الْمَكْتَبِ (“on the desk”). The preposition changes the ending, but the noun keeps its definiteness.",
"بَيْتٌ=a house|الْبَيْتُ=the house|حَرْفُ الْجَرِّ=preposition|اِسْمٌ مَجْرُورٌ=noun in the genitive case",
questions5[1], ["Qur’an 22:70","https://quran.com/22/70","فِي كِتَابٍ","in|a book","In a book.","The same noun appears after the same preposition in both excerpts. In the first, كِتَابٍ is indefinite and ends in kasratayn. In the second, الْكِتَابِ is definite and ends in a single kasrah. Both nouns are majrūr."]),
set("where",
"Where is the pen?",
"You are ready to write, but you cannot find your pen. How would you ask someone where it is?",
"أَيْنَ الْقَلَمُ؟ الْقَلَمُ فِي الْحَقِيبَةِ.",
"Where is the pen? The pen is in the bag.",
"أَيْنَ means “where”. To ask about the location of something, place أَيْنَ before its name. أَيْنَ الْكِتَابُ؟ means “Where is the book?” and أَيْنَ الْحَقِيبَةُ؟ means “Where is the bag?” Notice that الْقَلَمُ keeps its ḍammah after أَيْنَ. Unlike فِي and عَلَى, أَيْنَ is not a preposition. You can answer with a complete sentence or simply give the location. If someone asks أَيْنَ الْكِتَابُ؟, you can reply عَلَى الْمَكْتَبِ, “On the desk.”",
"أَيْنَ=where|الْمَفَرُّ=the place of escape",
questions5[2], ["Qur’an 75:10","https://quran.com/75/10","أَيْنَ الْمَفَرُّ","where|the place of escape","Where is the escape?","الْمَفَرُّ means “the place of escape”. The question follows the same pattern as أَيْنَ الْقَلَمُ؟ Notice how the noun after أَيْنَ ends in ḍammah."]),
set("room",
"A room with two desks",
"Imagine a room with two desks, one large and one small. There is a new book, an old book, a bag and a pen. Read the description below and try to picture where everything is before looking at the translation.",
"الْغُرْفَةُ وَاسِعَةٌ. النَّافِذَةُ مَفْتُوحَةٌ. الْكِتَابُ الْجَدِيدُ عَلَى الْمَكْتَبِ الْكَبِيرِ. الْكِتَابُ الْقَدِيمُ عَلَى الْمَكْتَبِ الصَّغِيرِ. الْحَقِيبَةُ عَلَى الْمَكْتَبِ الْكَبِيرِ. الْقَلَمُ فِي الْحَقِيبَةِ.",
"The room is spacious. The window is open. The new book is on the large desk. The old book is on the small desk. The bag is on the large desk. The pen is in the bag.",
"غُرْفَةٌ means “a room”, قَدِيمٌ means “old” and صَغِيرٌ means “small”. Look closely at الْكِتَابُ الْجَدِيدُ عَلَى الْمَكْتَبِ الْكَبِيرِ. You already know that an adjective agrees with its noun in gender and definiteness. It also agrees with it in grammatical case. Both الْكِتَابُ and الْجَدِيدُ end in ḍammah. After عَلَى, both الْمَكْتَبِ and الْكَبِيرِ end in kasrah. When the noun becomes majrūr, its adjective follows it. Now return to the room. Can you answer these questions without looking at the translation? - أَيْنَ الْكِتَابُ الْقَدِيمُ؟ أَيْنَ الْحَقِيبَةُ؟ أَيْنَ الْقَلَمُ؟",
"غُرْفَةٌ=a room|قَدِيمٌ=old|صَغِيرٌ=small|جَنَّةٌ=a garden|عَالِيَةٌ=elevated",
questions5[3], ["Qur’an 88:10","https://quran.com/88/10","فِي جَنَّةٍ عَالِيَةٍ","in|a garden|elevated","In an elevated Garden.","جَنَّةٍ means “a garden” and عَالِيَةٍ means “elevated”. Both words are feminine, both are indefinite and both end in kasratayn. The adjective follows its noun in all three respects.\n\nCompare فِي جَنَّةٍ عَالِيَةٍ (“in an elevated garden”) with فِي غُرْفَةٍ وَاسِعَةٍ (“in a spacious room”). The grammatical pattern is identical."]))
const sixth=lesson("Whose is it?",
set("noun-chain",
"Two nouns in a chain",
"There is a book on the desk. You know how to describe its appearance and location. But how would you tell someone that it belongs to the student?",
"كِتَابُ الطَّالِبِ",
"The student's book.",
"In Arabic, we can express possession simply by placing two nouns next to each other. The thing that belongs to someone comes first, followed by its owner. This construction is called إِضَافَةٌ, or iḍāfah, a link between nouns. The first noun is the muḍāf, مُضَافٌ, the thing being linked. The second is the muḍāf ilayh, مُضَافٌ إِلَيْهِ, the owner or the noun it is linked to. In كِتَابُ الطَّالِبِ, كِتَابُ is the muḍāf and الطَّالِبِ is the muḍāf ilayh. The same pattern gives us قَلَمُ الطَّالِبِ (“the student's pen”) and حَقِيبَةُ الطَّالِبِ (“the student's bag”). An iḍāfah can also express a relationship between two things. بَابُ الْبَيْتِ means “the door of the house”.",
"طَالِبٌ=a student|إِضَافَةٌ=link between nouns|مُضَافٌ=first noun in an iḍāfah|مُضَافٌ إِلَيْهِ=second noun in an iḍāfah|نَصْرٌ=help or victory",[
match('كِتَابُ الطَّالِبِ=the student’s book|قَلَمُ الطَّالِبِ=the student’s pen|حَقِيبَةُ الطَّالِبِ=the student’s bag','The owner is the same in all three phrases. The first noun names the object.'),
 word('Which word is the muḍāf in “the door of the house”?','بَابُ الْبَيْتِ','بَابُ','بَابُ names the part of the house we are talking about.'),
 pick('Which phrase means “the student’s pen”?','قَلَمُ الطَّالِبِ','الطَّالِبُ قَلَمٌ|كِتَابُ الطَّالِبِ','قَلَمُ names the pen and الطَّالِبِ tells us whose it is.'),
 tiles('the student’s bag','حَقِيبَةُ الطَّالِبِ','قَلَمُ الْبَيْتِ','The bag comes first, followed by its owner.'),
 word('Which word is the muḍāf ilayh in “the student’s book”?','كِتَابُ الطَّالِبِ','الطَّالِبِ','الطَّالِبِ identifies who owns the book.'),
 tiles('the door of the house','بَابُ الْبَيْتِ','كِتَابُ الطَّالِبِ','The door is part of the house, so بَابُ comes first.')
],["Qur’an 110:1", "https://quran.com/110/1", "نَصْرُ اللَّهِ", "help|of Allah", "The help of Allah.", "نَصْرٌ means “help” or “victory”. Here, نَصْرُ is the muḍāf and اللَّهِ is the muḍāf ilayh. The two nouns together form a single phrase, just like كِتَابُ الطَّالِبِ."]),
set("no-tanwin",
"How the endings change",
"On its own, كِتَابٌ ends in “-un” and طَالِبٌ also ends in “-un”. When we join them to say “a student’s book”, both endings change.",
"كِتَابٌ · طَالِبٌ · كِتَابُ طَالِبٍ",
"A book · a student · a student’s book",
"In connected speech, we read the phrase as kitābu ṭālibin. The two endings change for different reasons. The muḍāf loses its tanwīn. In كِتَابُ, the final “n” disappears but the “u” stays. The muḍāf ilayh is always majrūr. Here طَالِبٌ becomes طَالِبٍ, so “-un” changes to “-in”. The second noun still has tanwīn. The same pattern gives قَلَمُ طَالِبٍ, “a student’s pen”. Compare كِتَابُ طَالِبٍ with كِتَابُ الطَّالِبِ. With ال, the second noun is still majrūr, but it ends in a single kasrah, “-i”, instead of “-in”.",
"نَعِيمٌ=bliss",[
 pick('How does the ending of kitābun change when it becomes the first noun in “a student’s book”?','-un becomes -u','-un becomes -in|The entire ending disappears','The muḍāf loses the n of tanwīn. The u remains here.'),
 word('In “a student’s pen”, which noun keeps its tanwīn?','قَلَمُ طَالِبٍ','طَالِبٍ','قَلَمُ ends in -u. The n in ṭālibin comes from the tanwīn on the second noun.'),
 pick('Why is طَالِبٍ majrūr in قَلَمُ طَالِبٍ even though there is no preposition?','It is the muḍāf ilayh.','It describes the pen as an adjective.|Every indefinite noun is majrūr.','The second noun in an iḍāfah is majrūr even without a preposition.'),
 pick('Someone reads “a student’s pen” as qalamun ṭālibin. Which correction is needed?','Change qalamun to qalamu.','Change ṭālibin to ṭālibun.|Remove the final n from both words.','Only the first noun loses its tanwīn here. The phrase is qalamu ṭālibin.'),
 pick('How does the last word of كِتَابُ الطَّالِبِ end in connected speech?','-i','-in|-u','The second noun is majrūr and has ال, so it ends in a single kasrah.'),
 pick('Which reading gives both nouns the correct endings in “a student’s bag”?','ḥaqībatu ṭālibin','ḥaqībatun ṭālibin|ḥaqībatu ṭālibun','In حَقِيبَةُ طَالِبٍ the first noun loses tanwīn and the second takes kasratayn.')
],["Qur’an 56:89", "https://quran.com/56/89", "وَجَنَّتُ نَعِيمٍ", "and a garden|of bliss", "And a garden of bliss.", "You encountered جَنَّةٌ (“a garden”) in the previous lesson. Here it forms an iḍāfah with نَعِيمٍ (“bliss”). Notice how the first noun loses its tanwīn while the second ends in kasratayn. The وَ at the beginning means “and”."]),
set("article-position",
"Where the article belongs",
"Suppose you are describing the door of a house. Does it matter whether you are speaking about a particular house or just any house?",
"بَابُ بَيْتٍ · بَابُ الْبَيْتِ",
"A door of a house · the door of the house",
"In بَابُ بَيْتٍ, we mean a door of any house. To say “the door of the house”, we add ال to the word for “house” alone. بَيْتٍ becomes الْبَيْتِ, making the whole iḍāfah definite. In both examples, بَابُ is the muḍāf, so it takes neither ال nor tanwīn. Why, then, do we say الْبَابُ when we mean “the new door”? The difference is in what comes after the word for “door”. In الْبَابُ الْجَدِيدُ, the adjective الْجَدِيدُ describes the door. Since we mean a particular door, الْبَابُ takes ال and the adjective takes ال to match it. In بَابُ الْبَيْتِ, الْبَيْتِ names the house the door belongs to. This is an iḍāfah, so the article on الْبَيْتِ is enough to give us “the door of the house”.",
"جَنَّةُ النَّعِيمِ=the Garden of Bliss",[
 meaning('بَابُ بَيْتٍ','A door of a house','The door of the house|The new door','بَيْتٍ is indefinite, so the whole phrase is indefinite.'),
 tiles('the door of the house','بَابُ الْبَيْتِ','الْبَابُ بَيْتٍ','Only الْبَيْتِ takes the article in this iḍāfah.'),
 word('Which word makes the whole phrase definite?','حَقِيبَةُ الطَّالِبِ','الطَّالِبِ','The definite second noun identifies whose bag it is.'),
 pick('Which phrase describes the door with an adjective?','الْبَابُ الْجَدِيدُ','بَابُ الْبَيْتِ|بَابُ بَيْتٍ','الْجَدِيدُ describes the door. In the other phrases the second noun names a house.'),
 match('الْبَابُ الْجَدِيدُ=the new door|بَابُ الْبَيْتِ=the door of the house|بَابُ بَيْتٍ=a door of a house','The adjective matches the definite noun. In an iḍāfah the second noun determines definiteness.'),
 tiles('the student’s book','كِتَابُ الطَّالِبِ','الْكِتَابُ طَالِبٍ','The article belongs on الطَّالِبِ alone.')
],["Qur’an 26:85", "https://quran.com/26/85", "جَنَّةِ النَّعِيمِ", "the Garden|of Bliss", "The Garden of Bliss.", "In the previous set, you saw جَنَّةُ نَعِيمٍ (“a garden of bliss”). Here, the second noun takes الـ, making the entire phrase definite.\n\nNotice that جَنَّةِ itself has no article in either example. Its final vowel differs because of its position in the larger sentence, but it remains the muḍāf in both."]),
set("two-keys",
"The key to the house",
"You know that بَابُ الْبَيْتِ means “the door of the house”. What if you wanted to speak about the key to that door?",
"بَيْتُ الطَّالِبِ كَبِيرٌ. بَابُ الْبَيْتِ مُغْلَقٌ. بَابُ الْغُرْفَةِ مَفْتُوحٌ. مِفْتَاحُ بَابِ الْبَيْتِ عَلَى الْمَكْتَبِ. مِفْتَاحُ بَابِ الْغُرْفَةِ فِي حَقِيبَةِ الطَّالِبِ.",
"The student's house is large. The door of the house is closed. The door of the room is open. The key to the door of the house is on the desk. The key to the door of the room is in the student's bag.",
"An iḍāfah can contain more than two nouns. Start with بَابُ الْبَيْتِ and place مِفْتَاحُ before it. You now have مِفْتَاحُ بَابِ الْبَيْتِ. The middle noun بَابِ has two roles. It is the muḍāf ilayh of مِفْتَاحُ, so it becomes majrūr. It is also the muḍāf of الْبَيْتِ, so it takes neither الـ nor tanwīn. Look closely at فِي حَقِيبَةِ الطَّالِبِ. The first noun ends in kasrah because it follows فِي. The second ends in kasrah because it is the muḍāf ilayh. A muḍāf can take different endings depending on its position in the sentence.",
"مِفْتَاحٌ=a key|يَوْمٌ=a day|مَالِكٌ=master or owner",[
 pick('Which door is open in the passage?','The room door','The house door|Both doors','بَابُ الْغُرْفَةِ مَفْتُوحٌ tells us the room door is open.'),
 pick('Where is the key to the house door?','On the desk','In the student’s bag|On the bag','The sentence beginning مِفْتَاحُ بَابِ الْبَيْتِ ends with عَلَى الْمَكْتَبِ.'),
 match('بَيْتُ الطَّالِبِ=the student’s house|بَابُ الْغُرْفَةِ=the room door|مِفْتَاحُ بَابِ الْغُرْفَةِ=the key to the room door','Adding مِفْتَاحُ at the beginning changes what the phrase names from a door to a key.'),
 word('Which noun is both a muḍāf ilayh and a muḍāf?','مِفْتَاحُ بَابِ الْبَيْتِ','بَابِ','بَابِ identifies what the key opens, and الْبَيْتِ identifies which door.'),
 tiles('the key to the room door','مِفْتَاحُ بَابِ الْغُرْفَةِ','الْبَيْتِ الْمَكْتَبِ','Start with the key, then name the door and the room.'),
 pick('The room key is فِي حَقِيبَةِ الطَّالِبِ. Why are both nouns majrūr?','The bag follows فِي, and the student is the muḍāf ilayh.','Both nouns are adjectives.|Both nouns are the muḍāf ilayh of the same noun.','فِي affects حَقِيبَةِ. The link between حَقِيبَةِ and الطَّالِبِ accounts for the second kasrah.')
],["Qur’an 1:4", "https://quran.com/1/4", "مَالِكِ يَوْمِ الدِّينِ", "Master|of the Day|of Judgement", "Master of the Day of Judgement.", "You may already recite these words every day. يَوْمِ الدِّينِ means “the Day of Judgement”, and مَالِكِ means “Master”.\n\nThe middle noun يَوْمِ has two roles, just like بَابِ in مِفْتَاحُ بَابِ الْبَيْتِ. It is the muḍāf ilayh of مَالِكِ and the muḍāf of الدِّينِ. Only the final noun carries the definite article."]))
const seventh=lesson("One word stands in for another",
set("independent",
"He, she and it",
"If you and your friend already know which student you’re talking about, you can say “He is hardworking” instead of “The student is hardworking.”",
"الطَّالِبُ مُجْتَهِدٌ. هُوَ مُجْتَهِدٌ.",
"The student is hardworking. He is hardworking.",
"هُوَ (“he”) replaces الطَّالِبُ (“the student”). The description مُجْتَهِدٌ (“hardworking”) stays the same. A word that replaces a noun is called a ضَمِيرٌ, or pronoun. Its plural is ضَمَائِرُ. For a female student, we use هِيَ (“she”). الطَّالِبَةُ مُجْتَهِدَةٌ. هِيَ مُجْتَهِدَةٌ means “She is hardworking.” For objects, Arabic uses هُوَ for الْبَابُ and هِيَ for النَّافِذَةُ. Both هُوَ مَفْتُوحٌ and هِيَ مَفْتُوحَةٌ mean “It is open.” We call هُوَ and هِيَ independent pronouns because each is written as a separate word. The Arabic term for an independent pronoun is ضَمِيرٌ مُنْفَصِلٌ. In هُوَ مُجْتَهِدٌ, هُوَ is the mubtadaʾ and مُجْتَهِدٌ is the khabar.",
"هُوَ=he or it (masculine)|هِيَ=she or it (feminine)|طَالِبَةٌ=a female student|مُجْتَهِدٌ=hardworking (masculine)|مُجْتَهِدَةٌ=hardworking (feminine)|ضَمِيرٌ=pronoun|ضَمِيرٌ مُنْفَصِلٌ=independent pronoun",[
match('هُوَ فِي الْغُرْفَةِ=He is in the room.|هِيَ فِي الْغُرْفَةِ=She is in the room.|هِيَ مُجْتَهِدَةٌ=She is hardworking.','With students, هُوَ means “he” and هِيَ means “she”.'),
 pick('Which sentence says that a female student is hardworking without repeating her name?','هِيَ مُجْتَهِدَةٌ','هُوَ مُجْتَهِدٌ|هِيَ فِي الْغُرْفَةِ','هِيَ stands for الطَّالِبَةُ and مُجْتَهِدَةٌ describes her.'),
 word('Which word is the mubtadaʾ in “He is in the room”?','هُوَ فِي الْغُرْفَةِ','هُوَ','The independent pronoun هُوَ is the topic. فِي الْغُرْفَةِ tells us where he is.'),
 tiles('It is open (referring to the door)','هُوَ مَفْتُوحٌ','هِيَ مَفْتُوحَةٌ','الْبَابُ is masculine, so we use هُوَ and مَفْتُوحٌ.'),
 pick('Someone asks about النَّافِذَةُ. Which reply means “It is open”?','هِيَ مَفْتُوحَةٌ','هُوَ مَفْتُوحٌ|هِيَ مُغْلَقَةٌ','النَّافِذَةُ is feminine, so هِيَ means “it” here.'),
 tiles('She is in the room','هِيَ فِي الْغُرْفَةِ','هُوَ عَلَى','هِيَ stands for the female student. فِي introduces the location.')
],["Qur’an 20:18", "https://quran.com/20/18", "هِيَ عَصَايَ", "it|my staff", "It is my staff.", "In the preceding verse, Allah asks Mūsā what he is holding in his right hand. In his reply, هِيَ refers to the staff. The Arabic word عَصًا (“a staff”) is feminine, so هِيَ means “it” here. هِيَ is the mubtadaʾ and عَصَايَ is the khabar."]),
set("attached",
"His book and her bag",
"You have learned that كِتَابُ الطَّالِبِ means “the student's book”. Once it is clear which student we are talking about, how can we shorten this to “his book”?",
"كِتَابُهُ · كِتَابُهَا",
"His book · her book",
"The ending ـهُ means “his” and ـهَا means “her”. A pronoun that joins another word is called a ضَمِيرٌ مُتَّصِلٌ, an attached pronoun. In كِتَابُهُ, the pronoun ـهُ takes the place of الطَّالِبِ in كِتَابُ الطَّالِبِ. It occupies the position of the muḍāf ilayh. The word كِتَابُ remains a muḍāf, so it takes neither the definite article nor tanwīn. The choice between ـهُ and ـهَا depends on the owner. A book is masculine, but a female student's book is كِتَابُهَا. A bag is feminine, but a male student's bag is حَقِيبَتُهُ. Look closely at حَقِيبَةٌ. When a pronoun is attached to a word ending in tāʾ marbūṭah, the ة becomes a regular ت. This gives us حَقِيبَتُهُ (“his bag”) and حَقِيبَتُهَا (“her bag”).",
"ضَمِيرٌ مُتَّصِلٌ=attached pronoun|كِتَابُهُ=his book|كِتَابُهَا=her book|حَقِيبَتُهُ=his bag|حَقِيبَتُهَا=her bag",[
 word('Which word does ـهُ replace when we shorten this phrase to كِتَابُهُ?','كِتَابُ الطَّالِبِ','الطَّالِبِ','The attached pronoun replaces the owner, the muḍāf ilayh.'),
 match('كِتَابُهَا=her book|حَقِيبَتُهُ=his bag|حَقِيبَتُهَا=her bag','The noun names the object. The ending identifies the owner.'),
 pick('A female student owns a book. How do you say “her book”?','كِتَابُهَا','كِتَابُهُ|حَقِيبَتُهَا','The owner is female, so the ending is ـهَا even though كِتَابٌ is masculine.'),
 pick('What happens to the final ة of حَقِيبَةٌ when we add ـهُ?','It becomes ت.','It stays ة.|It disappears.','The ت appears before the pronoun in حَقِيبَتُهُ.'),
 pick('Why does كِتَابُهُ have no tanwīn?','كِتَابُ is the muḍāf.','كِتَابُ is a preposition.|The owner is male.','The pronoun fills the place of the muḍāf ilayh, so كِتَابُ still follows the iḍāfah rule.'),
 tiles('His bag is open','حَقِيبَتُهُ مَفْتُوحَةٌ','حَقِيبَتُهَا مَفْتُوحٌ','The owner is male, so we use ـهُ. The description مَفْتُوحَةٌ agrees with حَقِيبَةٌ.')
],["Qur’an 111:4", "https://quran.com/111/4", "وَامْرَأَتُهُ", "and his wife", "And his wife.", "اِمْرَأَةٌ means “a woman” and can mean “a wife”. When ـهُ is attached, the ة becomes ت and the tanwīn disappears. The pronoun refers to Abū Lahab, who is mentioned earlier in the sūrah.\n\nAlthough اِمْرَأَةٌ is feminine, the attached pronoun is masculine because it refers to a man."]),
set("referent",
"Which noun does it refer to?",
"The house is large and its door is open. In English, the word “its” refers back to the house. How does Arabic express this relationship?",
"الْبَيْتُ كَبِيرٌ وَبَابُهُ مَفْتُوحٌ. الْغُرْفَةُ وَاسِعَةٌ وَنَافِذَتُهَا مَفْتُوحَةٌ.",
"The house is large and its door is open. The room is spacious and its window is open.",
"In بَابُهُ, the ending ـهُ refers back to الْبَيْتُ, a masculine noun. In نَافِذَتُهَا, the ending ـهَا refers back to الْغُرْفَةُ, a feminine noun. Both endings can therefore mean “its”. Sometimes the vowel of the masculine pronoun changes. Compare مَكْتَبُهُ (“his desk”) with عَلَى مَكْتَبِهِ (“on his desk”). The preposition عَلَى causes مَكْتَبِ to end in kasrah. After this kasrah, ـهُ becomes ـهِ. The same change occurs after a yāʾ with no following vowel, marked with a sukūn. You can hear it in عَلَيْهِ (“on him” or “on it”). The feminine ending ـهَا remains unchanged. Compare عَلَى مَكْتَبِهِ (“on his desk”) with عَلَى مَكْتَبِهَا (“on her desk”).",
"عَلَيْهِ=on him or on it|فِيهِ=in it (masculine)|فِيهَا=in it (feminine)",[
 word('Which noun does ـهُ in وَبَابُهُ refer back to?','الْبَيْتُ كَبِيرٌ وَبَابُهُ مَفْتُوحٌ','الْبَيْتُ','The door belongs to the house. Here ـهُ means “its”.'),
 meaning('وَنَافِذَتُهَا مَفْتُوحَةٌ when describing a room','And its window is open.','And its door is open.|And its window is closed.','The feminine ending ـهَا refers to الْغُرْفَةُ.'),
 match('مَكْتَبُهُ=his desk|عَلَى مَكْتَبِهِ=on his desk|عَلَى مَكْتَبِهَا=on her desk','After عَلَى, the desk noun ends in kasrah. The masculine pronoun changes to ـهِ.'),
 pick('Why do you hear “hi” at the end of عَلَى مَكْتَبِهِ?','The pronoun follows a kasrah.','The owner is female.|The desk is feminine.','عَلَى makes مَكْتَبِ majrūr. Its kasrah is immediately before the pronoun.'),
 pick('In عَلَيْهِ, what comes immediately before the pronoun and explains the “hi” sound?','A yāʾ with sukūn','A tāʾ marbūṭah|A ḍammah','After يْ the masculine pronoun is pronounced hi.'),
 tiles('on her desk','عَلَى مَكْتَبِهَا','فِي مَكْتَبِهِ','The feminine pronoun ـهَا keeps its vowel after the kasrah.')
],["Qur’an 2:2", "https://quran.com/2/2", "لَا رَيْبَ فِيهِ", "no|doubt|in it", "There is no doubt in it.", "The pronoun in فِيهِ refers to الْكِتَابُ (“the Book”), mentioned earlier in the verse. Because الْكِتَابُ is masculine, the masculine pronoun is used. Here it follows the long ī sound of فِي, so it takes a kasrah.\n\nCompare فِيهِ (“in it”, masculine) with فِيهَا (“in it”, feminine)."]),
set("belongings",
"Whose belongings are these?",
"Bilal and Maryam are students. Each has a book, a bag and a key. Their belongings are in the same room, but in different places.",
"بِلَالٌ طَالِبٌ. هُوَ مُجْتَهِدٌ. حَقِيبَتُهُ كَبِيرَةٌ وَمَفْتُوحَةٌ. كِتَابُهُ عَلَى الْمَكْتَبِ الْكَبِيرِ. مِفْتَاحُهُ فِي حَقِيبَتِهِ. مَرْيَمُ طَالِبَةٌ. هِيَ مُجْتَهِدَةٌ. حَقِيبَتُهَا صَغِيرَةٌ وَمُغْلَقَةٌ. كِتَابُهَا فِي حَقِيبَتِهَا. مِفْتَاحُهَا عَلَى الْمَكْتَبِ الصَّغِيرِ.",
"Bilal is a student. He is hardworking. His bag is large and open. His book is on the large desk. His key is in his bag. Maryam is a student. She is hardworking. Her bag is small and closed. Her book is in her bag. Her key is on the small desk.",
"Look closely at حَقِيبَتُهُ كَبِيرَةٌ. The masculine pronoun ـهُ tells us that the bag belongs to Bilal. The feminine adjective كَبِيرَةٌ tells us something about the bag itself. Now compare كِتَابُهَا and حَقِيبَتُهَا. Although كِتَابٌ is masculine and حَقِيبَةٌ is feminine, both words in the two examples above end in ـهَا because Maryam owns both the book and the bag. In مِفْتَاحُهُ فِي حَقِيبَتِهِ, the two attached pronouns refer to the same person. The first is ـهُ and the second is ـهِ because of the kasrah immediately before it.",
"بِلَالٌ=Bilal|مَرْيَمُ=Maryam|مِفْتَاحُهُ=his key|مِفْتَاحُهَا=her key",[
 pick('Which description fits Bilal’s bag in the passage?','Large and open','Small and closed|Large and closed','حَقِيبَتُهُ كَبِيرَةٌ وَمَفْتُوحَةٌ describes Bilal’s bag.'),
 word('Which word describes the size of the bag rather than identifying its owner?','حَقِيبَتُهُ كَبِيرَةٌ وَمَفْتُوحَةٌ','كَبِيرَةٌ','كَبِيرَةٌ agrees with the feminine noun حَقِيبَةٌ.'),
 match('كِتَابُهُ=his book|مِفْتَاحُهُ=his key|مِفْتَاحُهَا=her key','In this passage ـهُ refers to Bilal and ـهَا refers to Maryam.'),
 pick('Which object is inside Maryam’s bag?','Her book','Her key|Bilal’s book','كِتَابُهَا فِي حَقِيبَتِهَا places her book inside her bag.'),
 pick('In مِفْتَاحُهُ فِي حَقِيبَتِهِ, whose key and whose bag are mentioned?','Both belong to Bilal.','Both belong to Maryam.|The key belongs to Bilal and the bag to Maryam.','Both pronouns refer to Bilal. The second sounds like hi because it follows a kasrah.'),
 tiles('Her key is on the small desk','مِفْتَاحُهَا عَلَى الْمَكْتَبِ الصَّغِيرِ','مِفْتَاحُهُ الْكَبِيرِ','ـهَا refers to Maryam. الصَّغِيرِ describes the desk.')
],["Qur’an 111:5", "https://quran.com/111/5", "فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ", "around|her neck|a rope|of|twisted palm fibre", "Around her neck is a rope of twisted palm fibre.", "In Set 26, you encountered وَامْرَأَتُهُ (“and his wife”). Here, the word جِيدٌ means “neck”. In جِيدِهَا (“her neck”), the ending ـهَا means “her” and refers to Abū Lahab’s wife. The preposition فِي changes the final vowel of the noun from ḍammah to kasrah, so جِيدُهَا becomes جِيدِهَا. The ending ـهَا stays the same."]))
const eighth=lesson("From the speaker’s perspective",
set("speaker",
"I and my",
"Bilal describes himself as a student. Maryam does the same. Which word changes when the speaker changes?",
"أَنَا طَالِبٌ. أَنَا طَالِبَةٌ.",
"I am a male student. I am a female student.",
"أَنَا means “I”. Unlike هُوَ and هِيَ, the pronoun أَنَا remains the same whether the speaker is male or female. The description, however, agrees with the speaker. Bilal says أَنَا مُجْتَهِدٌ (“I am hardworking”), while Maryam says أَنَا مُجْتَهِدَةٌ. To say that something belongs to the speaker, we attach ـِي to the noun. This ending is called يَاءُ الْمُتَكَلِّمِ, the speaker’s yāʾ. Compare كِتَابُهُ (“his book”), كِتَابُهَا (“her book”) and كِتَابِي (“my book”). The same rules of iḍāfah still apply. The noun takes neither the definite article nor tanwīn, and a final ة becomes ت. This gives us حَقِيبَتِي (“my bag”) and غُرْفَتِي (“my room”). You can now describe your own belongings. كِتَابِي عَلَى الْمَكْتَبِ means “My book is on the desk.”",
"أَنَا=I|يَاءُ الْمُتَكَلِّمِ=the speaker’s yāʾ|كِتَابِي=my book|حَقِيبَتِي=my bag|غُرْفَتِي=my room",[
pick('Bilal says أَنَا طَالِبٌ. Which word changes when Maryam says she is a student?','طَالِبٌ becomes طَالِبَةٌ.','أَنَا becomes هِيَ.|Both words change.','أَنَا means “I” for both speakers. Maryam uses the feminine طَالِبَةٌ.'),
 tiles('I am hardworking (Maryam speaking)','أَنَا مُجْتَهِدَةٌ','هِيَ مُجْتَهِدٌ','Maryam is speaking about herself, so she uses أَنَا with the feminine description.'),
 match('كِتَابِي=my book|كِتَابُهُ=his book|كِتَابُهَا=her book','The ending identifies the owner. The final ي in كِتَابِي points to the speaker.'),
 pick('Which word means “my bag”?','حَقِيبَتِي','حَقِيبَتُهَا|غُرْفَتِي','The ة of حَقِيبَةٌ becomes ت before the speaker’s yāʾ.'),
 word('Which word contains the ending that means “my”?','كِتَابِي عَلَى الْمَكْتَبِ','كِتَابِي','The ي is attached to the noun, so the book belongs to the speaker.'),
 tiles('My book is on the desk','كِتَابِي عَلَى الْمَكْتَبِ','كِتَابُهُ فِي','كِتَابِي identifies the book as mine. عَلَى means “on”.')
],["Qur’an 20:18", "https://quran.com/20/18", "هِيَ عَصَايَ", "it|my staff", "It is my staff.", "Mūsā (عَلَيْهِ السَّلَامُ) is describing his staff. The independent pronoun هِيَ refers to the staff, while the attached pronoun in عَصَايَ refers to Mūsā himself.\n\nعَصًا means “a staff”. Because the noun already ends in a long ā sound, the speaker’s yāʾ takes a fatḥah, the short “a” vowel, here, giving us عَصَايَ (“my staff”)."]),
set("listener",
"You and your",
"Suppose you want to tell Bilal that he is hardworking. Then you turn to Maryam and say the same thing. In Arabic, even the word for “you” changes.",
"أَنْتَ مُجْتَهِدٌ. أَنْتِ مُجْتَهِدَةٌ.",
"To Bilal — You are hardworking. To Maryam — You are hardworking.",
"أَنْتَ means “you” when addressing a male, while أَنْتِ means “you” when addressing a female. A single vowel distinguishes the two pronouns. The same distinction appears when we speak about someone's belongings. When asking Bilal about his book, we say أَيْنَ كِتَابُكَ؟ When asking Maryam about her book, we say أَيْنَ كِتَابُكِ؟ Both questions mean “Where is your book?” The attached pronouns ـكَ and ـكِ both mean “your”. The choice depends on the person being addressed. Even with a feminine noun, we say حَقِيبَتُكَ (“your bag”) to Bilal and حَقِيبَتُكِ (“your bag”) to Maryam. When Bilal answers أَيْنَ قَلَمُكَ؟ (“Where is your pen?”), he says قَلَمِي فِي حَقِيبَتِي (“My pen is in my bag”). The same pen is قَلَمُكَ (“your pen”) to the person asking and قَلَمِي (“my pen”) to Bilal.",
"أَنْتَ=you (addressing a male)|أَنْتِ=you (addressing a female)|كِتَابُكَ=your book (to a male)|كِتَابُكِ=your book (to a female)|قَلَمِي=my pen",[
 pick('How do you pronounce “you” when speaking to Maryam?','anti','anta|anā','أَنْتِ ends in a short i when you address a female.'),
 pick('Which ending means “your” when asking Bilal about his bag?','-ka','-ki|-hā','The ending refers to Bilal. The gender of حَقِيبَةٌ does not determine it.'),
 word('Which word tells us that the speaker is asking about the listener’s pen?','أَيْنَ قَلَمُكَ','قَلَمُكَ','The attached pronoun ـكَ means “your”.'),
 match('كِتَابُكَ=your book|كِتَابِي=my book|كِتَابُهُ=his book','The owner can be the listener, the speaker or another person.'),
 tiles('Where is your pen? (asking Bilal)','أَيْنَ قَلَمُكَ','قَلَمِي حَقِيبَتُكَ','أَيْنَ asks where. قَلَمُكَ means “your pen” when addressing Bilal.'),
 tiles('My pen is in my bag','قَلَمِي فِي حَقِيبَتِي','قَلَمُكَ عَلَى','The speaker owns both objects, so both nouns end in the speaker’s yāʾ.')
],["Qur’an 20:12", "https://quran.com/20/12", "إِنِّي أَنَا رَبُّكَ", "indeed I|I|your Lord", "Indeed, I am your Lord.", "Allah is addressing Mūsā (عَلَيْهِ السَّلَامُ). أَنَا refers to the speaker, while the attached ـكَ in رَبُّكَ refers to the person being addressed.\n\nCompare رَبِّي (“my Lord”) with رَبُّكَ (“your Lord”). The noun remains the same, but the attached pronoun changes the relationship."]),
set("pointing",
"This and that",
"A book lies on the desk in front of you. Another lies across the room. How would you distinguish between them simply by pointing?",
"هَذَا كِتَابٌ. ذَلِكَ كِتَابٌ. هَذِهِ حَقِيبَةٌ. تِلْكَ حَقِيبَةٌ.",
"This is a book. That is a book. This is a bag. That is a bag.",
"A word used to point something out is called an اِسْمُ إِشَارَةٍ, or demonstrative. Arabic takes two things into account when choosing a demonstrative. How far away is the thing being pointed to, and what is its grammatical gender? For a nearby book we use هَذَا and for a distant book ذَلِكَ. With a bag, the corresponding words are هَذِهِ and تِلْكَ. You can also point out who owns something. هَذَا كِتَابِي means “This is my book”, and تِلْكَ حَقِيبَتُكَ means “That is your bag”. Compare هَذَا كِتَابٌ (“This is a book”) with هَذَا الْكِتَابُ (“this book”). In the first example, كِتَابٌ is the khabar and completes the sentence. In the second, هَذَا الْكِتَابُ forms a single phrase. We can complete the thought by saying هَذَا الْكِتَابُ جَدِيدٌ, “This book is new.”",
"هَذَا=this (masculine)|ذَلِكَ=that (masculine)|هَذِهِ=this (feminine)|تِلْكَ=that (feminine)|اِسْمُ إِشَارَةٍ=demonstrative",[
 match('هَذَا كِتَابٌ=This is a book.|ذَلِكَ كِتَابٌ=That is a book.|تِلْكَ حَقِيبَةٌ=That is a bag.','هَذَا and ذَلِكَ differ in distance. تِلْكَ points to a distant feminine noun.'),
 pick('Which word points to a bag beside you?','هَذِهِ','تِلْكَ|هَذَا','حَقِيبَةٌ is feminine and the bag is near.'),
 tiles('That is a book','ذَلِكَ كِتَابٌ','هَذَا تِلْكَ','ذَلِكَ points to a distant masculine noun.'),
 meaning('هَذَا الْكِتَابُ','this book','This is a book.|that book','With ال on الْكِتَابُ, the two words form one phrase here.'),
 word('Which word is the khabar that tells us something about this book?','هَذَا الْكِتَابُ جَدِيدٌ','جَدِيدٌ','هَذَا الْكِتَابُ names the book. جَدِيدٌ tells us it is new.'),
 tiles('This is my book','هَذَا كِتَابِي','ذَلِكَ كِتَابٌ','هَذَا points to the nearby book. The final ي identifies its owner.')
],["Qur’an 20:17", "https://quran.com/20/17", "وَمَا تِلْكَ بِيَمِينِكَ يَا مُوسَىٰ", "and what|that|in your right hand|O|Mūsā", "And what is that in your right hand, O Mūsā?", "Allah is asking Mūsā (عَلَيْهِ السَّلَامُ) about his staff. The demonstrative تِلْكَ is feminine because عَصًا is a feminine noun. The ending ـكَ in بِيَمِينِكَ (“in your right hand”) is masculine because Mūsā is being addressed.\n\nYou have already encountered his answer in Set 29.\n\nهِيَ عَصَايَ — “It is my staff.”\n\nThe two verses bring together a demonstrative, an independent pronoun and two different attached pronouns."]),
set("dialogue",
"Mine, yours and his",
"Bilal and Maryam are gathering their belongings after class. Their classmate Khalid has left a few things behind. There is a large desk nearby and a small desk across the room. Maryam asks كِتَابُ مَنْ هُوَ؟ (“Whose book is it?”). Here مَنْ means “whose” after كِتَابُ.",
"هَذَا كِتَابُكِ، وَهَذَا كِتَابِي.\nوَذَلِكَ الْكِتَابُ الْجَدِيدُ؟ كِتَابُ مَنْ هُوَ؟\nهُوَ كِتَابُ خَالِدٍ. وَتِلْكَ حَقِيبَتُهُ.\nأَيْنَ حَقِيبَتُكَ؟\nحَقِيبَتِي عَلَى الْمَكْتَبِ الْكَبِيرِ. وَأَيْنَ حَقِيبَتُكِ؟\nهَذِهِ حَقِيبَتِي. وَهَذَا مِفْتَاحِي.\nأَيْنَ مِفْتَاحُ خَالِدٍ؟\nمِفْتَاحُهُ فِي حَقِيبَتِهِ. وَحَقِيبَتُهُ عَلَى الْمَكْتَبِ الصَّغِيرِ.",
"Bilal: This is your book, and this is my book. Maryam: And that new book? Whose book is it? Bilal: It is Khalid’s book. And that is his bag. Maryam: Where is your bag? Bilal: My bag is on the large desk. And where is your bag? Maryam: This is my bag. And this is my key. Bilal: Where is Khalid’s key? Maryam: His key is in his bag. And his bag is on the small desk.",
"When Maryam asks أَيْنَ حَقِيبَتُكَ؟ and Bilal answers حَقِيبَتِي عَلَى الْمَكْتَبِ الْكَبِيرِ, both are referring to the same bag. Maryam calls it حَقِيبَتُكَ (“your bag”) because she is speaking to Bilal. Bilal calls it حَقِيبَتِي (“my bag”) because he is speaking about his own belongings. Now look at تِلْكَ حَقِيبَتُهُ. The feminine demonstrative تِلْكَ points to the bag, while the masculine pronoun ـهُ refers to Khalid. Each follows the gender of a different noun. The same distinction appears in هَذَا كِتَابُكِ. The book is masculine, but Bilal is addressing Maryam.",
"خَالِدٌ=Khalid|مَنْ=who|كِتَابُ مَنْ=whose book|مِفْتَاحِي=my key|أَخٌ=a brother",[
 pick('In Bilal’s first line, whose book does كِتَابُكِ refer to?','Maryam’s','Bilal’s|Khalid’s','Bilal is speaking to Maryam. He calls her book كِتَابُكِ and his own كِتَابِي.'),
 pick('Who owns the new book across the room?','Khalid','Maryam|Bilal','Bilal answers هُوَ كِتَابُ خَالِدٍ.'),
 pick('Why does Bilal use تِلْكَ in وَتِلْكَ حَقِيبَتُهُ?','The bag is feminine and far away.','Khalid is male.|Maryam is female.','تِلْكَ points to the bag. The ending ـهُ refers to Khalid.'),
 tiles('My bag is on the large desk','حَقِيبَتِي عَلَى الْمَكْتَبِ الْكَبِيرِ','حَقِيبَتُهُ الصَّغِيرِ','Bilal is speaking about his own bag, so he calls it حَقِيبَتِي.'),
 pick('Who says وَهَذَا مِفْتَاحِي, and whose key is it?','Maryam is pointing to her own key.','Bilal is pointing to his own key.|Maryam is pointing to Khalid’s key.','Maryam is speaking. The ي in مِفْتَاحِي means “my”.'),
 pick('Where should Bilal look for Khalid’s key?','Inside the bag on the small desk','Inside the bag on the large desk|Directly on the small desk','Maryam says the key is inside Khalid’s bag and his bag is on the small desk.')
],["Qur’an 12:90", "https://quran.com/12/90", "أَنَا يُوسُفُ وَهَذَا أَخِي", "I|Yūsuf|and this|my brother", "I am Yūsuf, and this is my brother.", "Yūsuf (عَلَيْهِ السَّلَامُ) identifies himself and then points out his brother. أَنَا refers to the speaker, هَذَا points to another person, and the attached pronoun in أَخِي (“my brother”) tells us how that person is related to the speaker.\n\nCompare هَذَا أَخِي (“This is my brother”) with هَذَا كِتَابِي (“This is my book”). Both sentences follow the same pattern."]))
const ninth=lesson('What happened?',
set("pastAction",
 "A completed action",
 "الطَّالِبُ فِي الْغُرْفَةِ tells us that the student is in the room. But how would we describe what he did?",
 "ذَهَبَ · جَلَسَ · دَخَلَ · وَصَلَ",
 "He went · He sat down · He entered · He arrived",
 "A فِعْلٌ, or verb, expresses an action or occurrence in time. Each of the four verbs above describes an action that has already taken place. This form is called الْفِعْلُ الْمَاضِي (the past-tense verb).\n\nجَلَسَ means “he sat down”. The verb is in the third-person masculine singular form. It already expresses “he”, so there is no need to add هُوَ.\n\nUntil now, most of the sentences you have encountered have begun with a noun or pronoun. A sentence beginning with a noun or pronoun is called a جُمْلَةٌ اِسْمِيَّةٌ (nominal sentence). A sentence beginning with a verb is called a جُمْلَةٌ فِعْلِيَّةٌ (verbal sentence).\n\nCompare خَالِدٌ فِي الْغُرْفَةِ (“Khalid is in the room”) with جَلَسَ خَالِدٌ (“Khalid sat down”).",
 "ذَهَبَ=he went|جَلَسَ=he sat down|دَخَلَ=he entered|وَصَلَ=he arrived|فِعْلٌ=a verb|الْفِعْلُ الْمَاضِي=the past-tense verb|جُمْلَةٌ اِسْمِيَّةٌ=a nominal sentence|جُمْلَةٌ فِعْلِيَّةٌ=a verbal sentence", [
 match('ذَهَبَ=he went|جَلَسَ=he sat down|دَخَلَ=he entered|وَصَلَ=he arrived','وَصَلَ describes reaching a place. دَخَلَ describes going inside.'),
 pick('Khalid reached the school gate but stayed outside. Which verb says he arrived?','وَصَلَ','دَخَلَ|جَلَسَ','وَصَلَ tells us he arrived without saying he went inside.'),
 word('Select the verb in this sentence.','جَلَسَ خَالِدٌ','جَلَسَ','جَلَسَ describes the action. خَالِدٌ names the person.'),
 pick('Which is a nominal sentence?','الطَّالِبُ فِي الْغُرْفَةِ','دَخَلَ الطَّالِبُ|جَلَسَ خَالِدٌ','الطَّالِبُ is a noun. The other two sentences begin with verbs.'),
 pick('You are still talking about Khalid. Which single word means “He went”?','ذَهَبَ','جَلَسَ|وَصَلَ','ذَهَبَ already includes the meaning “he”.'),
 pick('Which sentence begins with an action?','جَلَسَ خَالِدٌ','خَالِدٌ فِي الْغُرْفَةِ|الْبَابُ مَفْتُوحٌ','جَلَسَ is a past-tense verb, so this is a verbal sentence.')
 ],["Qur’an 80:1", "https://quran.com/80/1", "عَبَسَ وَتَوَلَّىٰ", "he frowned|and turned away", "He frowned and turned away.", "عَبَسَ means “he frowned” and تَوَلَّىٰ means “he turned away”. Both are past-tense verbs, joined by وَ (“and”). Neither needs a separate word for “he”.\n\nNotice also that the two verbs differ in length. A past-tense verb does not always consist of three letters."]),
set("verbSubject",
 "Who did it?",
 "وَصَلَ means “he arrived”. Suppose you want to tell someone exactly who arrived. Where would you place the person's name?",
 "وَصَلَ الطَّالِبُ. جَلَسَ الْمُعَلِّمُ. دَخَلَ خَالِدٌ.",
 "The student arrived. The teacher sat down. Khalid entered.",
 "In each sentence, the verb comes first, followed by the noun that tells us who performed the action. This noun is the فَاعِلٌ (fāʿil), the subject of the verb.\n\nIn وَصَلَ الطَّالِبُ, the verb وَصَلَ tells us what happened, and the subject الطَّالِبُ tells us who arrived. We can change the person without changing the action. وَصَلَ الْمُعَلِّمُ means “The teacher arrived.”\n\nThe fāʿil is مَرْفُوعٌ (marfūʿ), in the nominative case. In these examples, you can recognise this by the ḍammah in الطَّالِبُ and the ḍammatayn in خَالِدٌ.",
 "مُعَلِّمٌ=a teacher|فَاعِلٌ=subject of a verb|مَرْفُوعٌ=in the nominative case", [
 word('Select the fāʿil in this sentence.','وَصَلَ الطَّالِبُ','الطَّالِبُ','الطَّالِبُ names the person who arrived.'),
 tiles('The teacher entered.','دَخَلَ الْمُعَلِّمُ','وَصَلَ الطَّالِبُ','Begin with دَخَلَ and follow it with the person who entered.'),
 pick('Which ending does خَالِد take as the fāʿil in “Khalid arrived”?','Ḍammatayn (ـٌ)','Kasratayn (ـٍ)|A single kasrah (ـِ)','The fāʿil is marfūʿ. Here خَالِدٌ ends in ḍammatayn.'),
 match('جَلَسَ الطَّالِبُ=The student sat down.|جَلَسَ الْمُعَلِّمُ=The teacher sat down.|وَصَلَ الْمُعَلِّمُ=The teacher arrived.','The first word gives the action and the second names the person.'),
 pick('Replace the student with the teacher in وَصَلَ الطَّالِبُ. Which sentence keeps the same action?','وَصَلَ الْمُعَلِّمُ','جَلَسَ الْمُعَلِّمُ|دَخَلَ الْمُعَلِّمُ','Keep وَصَلَ and change the fāʿil.'),
 tiles('Khalid sat down.','جَلَسَ خَالِدٌ','الطَّالِبُ ذَهَبَ','خَالِدٌ is the subject of جَلَسَ.')
 ],["Qur’an 17:81", "https://quran.com/17/81", "جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ", "came|the truth|and vanished|falsehood", "The truth has come and falsehood has vanished.", "جَاءَ means “came” and زَهَقَ means “vanished”. What came? الْحَقُّ (“the truth”). What vanished? الْبَاطِلُ (“falsehood”).\n\nEach verb is followed by its own fāʿil, and both subjects end in ḍammah. The subject of a verb can be something other than a person."]),
set("femininePast",
 "When Maryam arrives",
 "Khalid and Maryam both arrive. What changes in the verb when we replace Khalid's name with Maryam's?",
 "وَصَلَ خَالِدٌ. وَصَلَتْ مَرْيَمُ.",
 "Khalid arrived. Maryam arrived.",
 "When the subject is a female person, we add تْ to the end of the past-tense verbs we have learned. This ending is called تَاءُ التَّأْنِيثِ السَّاكِنَةُ (the feminine tāʾ carrying sukūn).\n\nوَصَلَ becomes وَصَلَتْ, دَخَلَ becomes دَخَلَتْ, and جَلَسَ becomes جَلَسَتْ.\n\nجَلَسَ الطَّالِبُ.\nجَلَسَتِ الطَّالِبَةُ.\nThe male student sat down.\nThe female student sat down.\n\nWhy does the ت in جَلَسَتِ carry a kasrah here? The initial alif of the definite article is a هَمْزَةُ الْوَصْلِ (connecting hamzah). It is pronounced when we begin with the word but drops out of pronunciation when we join it to the preceding word.\n\nTo avoid two consecutive consonants carrying sukūn, the تْ temporarily takes a kasrah. Compare جَلَسَتْ مَرْيَمُ with جَلَسَتِ الطَّالِبَةُ. The feminine ending is the same in both sentences.",
 "وَصَلَتْ=she arrived|دَخَلَتْ=she entered|جَلَسَتْ=she sat down|ذَهَبَتْ=she went|تَاءُ التَّأْنِيثِ السَّاكِنَةُ=feminine tāʾ with sukūn|هَمْزَةُ الْوَصْلِ=connecting hamzah", [
 match('وَصَلَتْ=she arrived|دَخَلَتْ=she entered|جَلَسَتْ=she sat down','The final تْ marks a feminine subject in all three verbs.'),
 tiles('Maryam entered.','دَخَلَتْ مَرْيَمُ','دَخَلَ خَالِدٌ','The feminine ending keeps its sukūn before مَرْيَمُ.'),
 pick('Which vowel do you hear on the final ت of جَلَسَتْ when you join it to الطَّالِبَةُ?','Kasrah','Fatḥah|Ḍammah','The connecting kasrah on ت lets you join the verb to the article.'),
 pick('Why does وَصَلَتْ keep its sukūn in وَصَلَتْ مَرْيَمُ?','The م in مَرْيَمُ has a vowel.','Maryam is a proper name.|The verb means “arrived”.','The following مَ already has a fatḥah. No connecting vowel is needed.'),
 tiles('The female student arrived.','وَصَلَتِ الطَّالِبَةُ','وَصَلَ الطَّالِبُ','Read وَصَلَتِ with a connecting kasrah before الطَّالِبَةُ.'),
 pick('Change the subject of جَلَسَتْ مَرْيَمُ to Khalid. Which sentence results?','جَلَسَ خَالِدٌ','جَلَسَتْ خَالِدٌ|وَصَلَ خَالِدٌ','The action stays the same. With Khalid the verb is جَلَسَ.')
 ],["Qur’an 12:19", "https://quran.com/12/19", "وَجَاءَتْ سَيَّارَةٌ", "and arrived|a caravan", "And a caravan arrived.", "You encountered جَاءَ (“he came”) in the previous set. Here it becomes جَاءَتْ because سَيَّارَةٌ (“a caravan”) is grammatically feminine.\n\nThe feminine ending retains its sukūn because سَيَّارَةٌ begins with a pronounced consonant carrying a vowel. Notice also that the fāʿil ends in ḍammatayn."]),
set("arrival",
 "An arrival",
 "Read the passage and follow who enters, where each person sits and where their belongings are.",
 "بَابُ الْفَصْلِ مَفْتُوحٌ. وَصَلَ خَالِدٌ. دَخَلَ وَجَلَسَ عَلَى الْكُرْسِيِّ الْكَبِيرِ. حَقِيبَتُهُ عَلَى الْمَكْتَبِ. وَصَلَتْ مَرْيَمُ. دَخَلَتْ وَجَلَسَتْ عَلَى الْكُرْسِيِّ الصَّغِيرِ. كِتَابُهَا فِي حَقِيبَتِهَا. دَخَلَ الْمُعَلِّمُ. جَلَسَ عَلَى كُرْسِيِّهِ. كِتَابُهُ مَفْتُوحٌ.",
 "The classroom door is open. Khalid arrived. He entered and sat down on the large chair. His bag is on the desk. Maryam arrived. She entered and sat down on the small chair. Her book is in her bag. The teacher entered. He sat down on his chair. His book is open.",
 "فَصْلٌ means “a classroom” and كُرْسِيٌّ means “a chair”.\n\nAfter وَصَلَ خَالِدٌ, the verbs دَخَلَ and جَلَسَ continue to describe Khalid's actions without repeating his name. When Maryam arrives, the same verbs become دَخَلَتْ and جَلَسَتْ.\n\nLook closely at كِتَابُهَا فِي حَقِيبَتِهَا. Both attached pronouns refer to Maryam, even though كِتَابٌ is masculine and حَقِيبَةٌ is feminine. The feminine ending on a verb tells us who performed the action, while the attached pronoun on a noun can tell us who owns something.\n\nThe passage moves between verbal sentences that describe actions and nominal sentences that describe the classroom and its contents.",
 "فَصْلٌ=a classroom|كُرْسِيٌّ=a chair", [
 pick('Who arrived before Maryam?','Khalid','The teacher|The passage does not say.','وَصَلَ خَالِدٌ comes before وَصَلَتْ مَرْيَمُ in the account.'),
 pick('Who sat on the small chair?','Maryam','Khalid|The teacher','وَجَلَسَتْ عَلَى الْكُرْسِيِّ الصَّغِيرِ continues the account of Maryam’s arrival.'),
 pick('Whose bag is on the desk?','Khalid’s','Maryam’s|The teacher’s','حَقِيبَتُهُ refers back to Khalid, the person just mentioned.'),
 tiles('Her book is in her bag.','كِتَابُهَا فِي حَقِيبَتِهَا','كِتَابُهُ عَلَى','Both endings refer to Maryam.'),
 pick('In دَخَلَتْ وَجَلَسَتْ, who performs the second action?','Maryam','Khalid|The teacher','Both verbs carry the feminine ending and continue the account of Maryam.'),
 pick('Which two things are described as open?','The classroom door and the teacher’s book','The classroom door and Maryam’s bag|Khalid’s bag and the teacher’s book','The opening sentence describes the door. The last sentence describes the teacher’s book.')
 ],["Qur’an 54:1", "https://quran.com/54/1", "اِقْتَرَبَتِ السَّاعَةُ وَانْشَقَّ الْقَمَرُ", "has drawn near|the Hour|and has split|the moon", "The Hour has drawn near and the moon has split.", "اِقْتَرَبَ means “drew near” and اِنْشَقَّ means “split”.\n\nالسَّاعَةُ (“the Hour”) is feminine, so اِقْتَرَبَ becomes اِقْتَرَبَتْ. When joined to السَّاعَةُ, the final ت takes a connecting kasrah, giving us اِقْتَرَبَتِ السَّاعَةُ.\n\nYou already know that الْقَمَرُ (“the moon”) is masculine. Its verb اِنْشَقَّ therefore has no feminine ending.\n\nBoth subjects are marfūʿ, and both follow their respective verbs."]))
const tenth=lesson('Who did what to whom?',
set("moreThanOneNoun",
"Does the verb need an object?",
"“The student sat down” is a complete thought. If someone tells you “The student opened…”, you expect to hear what he opened.",
"جَلَسَ الطَّالِبُ. فَتَحَ الطَّالِبُ الْبَابَ.",
"The student sat down. The student opened the door.",
"In both sentences, الطَّالِبُ is the fāʿil. The verb جَلَسَ, “he sat down”, is lāzim, or intransitive. It does not take a direct object.\n\nThe verb فَتَحَ, “he opened”, is mutaʿaddī, or transitive. It can take a direct object. Here, الْبَابَ tells us what the student opened.\n\nقَرَأَ خَالِدٌ الْكِتَابَ. Khalid read the book.\nسَاعَدَ الْمُعَلِّمُ الطَّالِبَ. The teacher helped the student.\n\nBoth قَرَأَ and سَاعَدَ are mutaʿaddī. The object can be a thing, like الْكِتَابَ, or a person, like الطَّالِبَ. In Set 38, you’ll learn why these direct objects end in a fatḥah.",
"فَتَحَ=he opened|قَرَأَ=he read|سَاعَدَ=he helped|الْفِعْلُ اللَّازِمُ=intransitive verb|الْفِعْلُ الْمُتَعَدِّي=transitive verb",[
match('فَتَحَ=he opened|قَرَأَ=he read|سَاعَدَ=he helped','Each verb describes a different action.'),
word('Select the fāʿil.','فَتَحَ الطَّالِبُ الْبَابَ','الطَّالِبُ','The student opened the door.'),
pick('Who received help in سَاعَدَ الْمُعَلِّمُ الطَّالِبَ?','The student','The teacher|Khalid','الْمُعَلِّمُ is the person giving help.'),
tiles('Khalid read the book.','قَرَأَ خَالِدٌ الْكِتَابَ','فَتَحَ الْبَابَ','قَرَأَ means “he read”.'),
pick('Which ending marks the fāʿil in فَتَحَ خَالِدٌ الْبَابَ?','Ḍammatayn','Fatḥah|Kasrah','خَالِدٌ ends in the double mark ـٌ.'),
pick('Which sentence uses a lāzim verb?','جَلَسَ الطَّالِبُ','فَتَحَ الطَّالِبُ الْبَابَ|سَاعَدَ الْمُعَلِّمُ الطَّالِبَ','جَلَسَ is lāzim. فَتَحَ and سَاعَدَ are mutaʿaddī, with الْبَابَ and الطَّالِبَ as their direct objects here.')
],["Qur’an 2:251","https://quran.com/2/251","وَقَتَلَ دَاوُودُ جَالُوتَ","and killed|Dāwūd|Jālūt","And Dāwūd killed Jālūt.","قَتَلَ means “he killed”. Who performed the action? دَاوُودُ is the fāʿil. Whom did he kill? جَالُوتَ is the direct object. Notice the ḍammah on دَاوُودُ and the fatḥah on جَالُوتَ."]),
set("directObject",
"The direct object",
"When Khalid opens a door, Khalid performs the action and the door is the thing being opened. How does Arabic distinguish between the two?",
"فَتَحَ خَالِدٌ الْبَابَ.",
"Khalid opened the door.",
"خَالِدٌ is the fāʿil. The door is what Khalid opened. The Arabic term for the direct object is مَفْعُولٌ بِهِ, pronounced mafʿūl bihi. It is manṣūb, in the accusative case.\n\nقَرَأَ الطَّالِبُ الْكِتَابَ. The student read the book.\nقَرَأَ الطَّالِبُ كِتَابًا. The student read a book.\n\nThe definite form الْكِتَابَ ends in a fatḥah. The indefinite form كِتَابًا ends in fatḥatayn, the double mark pronounced “an” in connected speech. We write a supporting alif in كِتَابًا and قَلَمًا. A word ending in ة needs no extra alif.\n\nفَتَحَ خَالِدٌ بَابًا. Khalid opened a door.\nفَتَحَ خَالِدٌ نَافِذَةً. Khalid opened a window.\n\nIn سَاعَدَ خَالِدٌ مَرْيَمَ, “Khalid helped Maryam”, مَرْيَمَ is the direct object. This name takes a single fatḥah because it does not take tanwīn.",
"مَفْعُولٌ بِهِ=direct object|مَنْصُوبٌ=in the accusative case|فَتْحَتَانِ=double fatḥah",[
word('Select the direct object.','قَرَأَ خَالِدٌ الْكِتَابَ','الْكِتَابَ','الْكِتَابَ is what Khalid read.'),
pick('Which form completes قَرَأَ الطَّالِبُ to mean “The student read a book”?','كِتَابًا','الْكِتَابَ|كِتَابٌ','The indefinite direct object takes fatḥatayn here.'),
tiles('Khalid opened the door.','فَتَحَ خَالِدٌ الْبَابَ','بَابًا قَرَأَ','The definite object الْبَابَ ends in a single fatḥah.'),
pick('Which word needs no supporting alif when you add fatḥatayn?','نَافِذَةٌ','بَابٌ|قَلَمٌ','Write نَافِذَةً with fatḥatayn on ة.'),
word('Select the mafʿūl bihi.','سَاعَدَ خَالِدٌ مَرْيَمَ','مَرْيَمَ','Maryam received the help.'),
pick('Why does مَرْيَمَ end in a single fatḥah in سَاعَدَ خَالِدٌ مَرْيَمَ?','It is a direct object and this name takes no tanwīn.','All names take fatḥah in every position.|It is the subject of the verb.','Compare مَرْيَمُ as the subject with مَرْيَمَ as the object.')
],["Qur’an 5:31","https://quran.com/5/31","فَبَعَثَ اللَّهُ غُرَابًا","so sent|Allah|a crow","So Allah sent a crow.","بَعَثَ means “sent” and غُرَابٌ means “a crow”. The name اللَّهُ is the fāʿil and ends in ḍammah.\n\nWhat was sent? A crow. غُرَابٌ becomes غُرَابًا because it is the direct object. Notice the fatḥatayn and the supporting alif, just as in كِتَابًا."]),
set("caseOrder",
"When the endings change the meaning",
"The words appear in the same order. Who helped whom in each sentence?",
"سَاعَدَ الْمُعَلِّمُ الطَّالِبَ. سَاعَدَ الْمُعَلِّمَ الطَّالِبُ.",
"The teacher helped the student. The student helped the teacher.",
"In the first sentence, the ḍammah on الْمُعَلِّمُ marks the teacher as the fāʿil. The fatḥah on الطَّالِبَ marks the student as the direct object.\n\nIn the second sentence the endings switch. الطَّالِبُ is now the fāʿil, even though it comes last. The direct object can come before the subject when the meaning is clear.\n\nBoth orders below mean “The student helped the teacher.”\nسَاعَدَ الْمُعَلِّمَ الطَّالِبُ.\nسَاعَدَ الطَّالِبُ الْمُعَلِّمَ.",
"الْمُعَلِّمَ=the teacher as object|الطَّالِبَ=the student as object",[
meaning('سَاعَدَ الْمُعَلِّمَ الطَّالِبُ','The student helped the teacher.','The teacher helped the student.|The student called the teacher.','The ḍammah on الطَّالِبُ identifies the student as the doer.'),
word('Select the fāʿil.','سَاعَدَ خَالِدًا الْمُعَلِّمُ','الْمُعَلِّمُ','خَالِدًا is the object, even though it comes first.'),
pick('Which sentence has the same meaning as سَاعَدَ الطَّالِبُ خَالِدًا?','سَاعَدَ خَالِدًا الطَّالِبُ','سَاعَدَ خَالِدٌ الطَّالِبَ|قَرَأَ الطَّالِبُ الْكِتَابَ','Changing the order while keeping the endings preserves the roles.'),
word('Select the direct object.','سَاعَدَ الطَّالِبَ خَالِدٌ','الطَّالِبَ','The fatḥah on الطَّالِبَ identifies the person receiving help.'),
pick('Keep the word order in سَاعَدَ الْمُعَلِّمُ الطَّالِبَ. How do you reverse who helped whom?','Give الْمُعَلِّم a fatḥah and الطَّالِب a ḍammah.','Give both nouns a fatḥah.|Change only the vowel on the verb.','The two nouns exchange roles and case endings.'),
pick('In سَاعَدَ مَرْيَمَ الطَّالِبُ, why is the verb masculine?','The student is the subject.','Maryam is the subject.|The first noun determines the verb ending.','مَرْيَمَ is the object. The masculine subject الطَّالِبُ follows it.')
],["Qur’an 2:124","https://quran.com/2/124","ابْتَلَىٰ إِبْرَاهِيمَ رَبُّهُ","tested|Ibrāhīm|his Lord","His Lord tested Ibrāhīm.","ابْتَلَىٰ means “tested”. The first noun after the verb is إِبْرَاهِيمَ. Its fatḥah tells us that Ibrāhīm was the one being tested.\n\nرَبُّهُ means “his Lord”. The ḍammah on the بّ tells us that رَبُّهُ is the fāʿil. The attached pronoun ـهُ refers to Ibrāhīm.\n\nHere, the direct object comes before the subject, just as in سَاعَدَ الْمُعَلِّمَ الطَّالِبُ."]),
set("helpingHand",
"A helping hand",
"The teacher arrives with a heavy bag. Who helps him, and whom does he help in turn?",
"وَصَلَ الْمُعَلِّمُ. حَقِيبَتُهُ كَبِيرَةٌ وَثَقِيلَةٌ. نَادَى الْمُعَلِّمُ خَالِدًا. سَاعَدَ خَالِدٌ الْمُعَلِّمَ وَحَمَلَ حَقِيبَتَهُ. فَتَحَتْ مَرْيَمُ بَابَ الْفَصْلِ. دَخَلَ الْمُعَلِّمُ وَجَلَسَ عَلَى كُرْسِيِّهِ. وَضَعَ خَالِدٌ حَقِيبَةَ الْمُعَلِّمِ عَلَى الْمَكْتَبِ. فَتَحَتْ مَرْيَمُ كِتَابَهَا. الدَّرْسُ صَعْبٌ. سَاعَدَ الْمُعَلِّمُ مَرْيَمَ. قَرَأَتْ مَرْيَمُ الدَّرْسَ.",
"The teacher arrived. His bag was large and heavy. The teacher called Khalid. Khalid helped the teacher and carried his bag. Maryam opened the classroom door. The teacher entered and sat down on his chair. Khalid placed the teacher's bag on the desk. Maryam opened her book. The lesson was difficult. The teacher helped Maryam. Maryam read the lesson.",
"ثَقِيلٌ means “heavy” and صَعْبٌ means “difficult”. نَادَى means “he called”, حَمَلَ means “he carried” and وَضَعَ means “he placed”. دَرْسٌ means “a lesson”.\n\nIn نَادَى الْمُعَلِّمُ خَالِدًا, the teacher performs the action. In سَاعَدَ خَالِدٌ الْمُعَلِّمَ, he receives the help.\n\nIn فَتَحَتْ مَرْيَمُ بَابَ الْفَصْلِ, what did Maryam open? The two words بَابَ الْفَصْلِ together mean “the classroom door”. This iḍāfah is the direct object.\n\nThe first noun, بَابَ, is the muḍāf. It changes from بَابُ to بَابَ because the phrase is manṣūb. The second noun, الْفَصْلِ, is the muḍāf ilayh and stays majrūr.\n\nوَضَعَ خَالِدٌ حَقِيبَةَ الْمُعَلِّمِ عَلَى الْمَكْتَبِ.\n\nحَقِيبَةَ الْمُعَلِّمِ — The teacher’s bag is the direct object.\nالْمُعَلِّمِ — The muḍāf ilayh identifies the owner.\nعَلَى الْمَكْتَبِ — “On the desk” tells us where Khalid put the bag.",
"ثَقِيلٌ=heavy|صَعْبٌ=difficult|نَادَى=he called|حَمَلَ=he carried|وَضَعَ=he placed|دَرْسٌ=a lesson",[
pick('Whom did the teacher call?','Khalid','Maryam|A student whose name is not given','خَالِدًا is the object of نَادَى.'),
pick('Whose bag did Khalid carry?','The teacher’s','His own|Maryam’s','The passage later names it حَقِيبَةَ الْمُعَلِّمِ.'),
word('Which word names the thing Maryam opened?','فَتَحَتْ مَرْيَمُ بَابَ الْفَصْلِ','بَابَ','Maryam opened the door. The word بَابَ means “door” and is the muḍāf. It takes a fatḥah because the iḍāfah بَابَ الْفَصْلِ is the direct object.'),
pick('Where did Khalid put the bag?','On the desk','On the chair|Inside the classroom doorway','عَلَى الْمَكْتَبِ gives the location.'),
pick('Who first received help and then helped someone else?','The teacher','Khalid|Maryam','Khalid helped the teacher. The teacher later helped Maryam.'),
tiles('Maryam read the lesson.','قَرَأَتْ مَرْيَمُ الدَّرْسَ','فَتَحَتْ كِتَابَهَا','قَرَأَتْ describes Maryam’s last action.')
],["Qur’an 11:42","https://quran.com/11/42","وَنَادَىٰ نُوحٌ ابْنَهُ","and called|Nūḥ|his son","And Nūḥ called his son.","You encountered نَادَى in the opening sentences of the passage. Here, نُوحٌ is the fāʿil and ابْنَهُ is the direct object.\n\nابْنٌ means “a son”. Compare ابْنُهُ (“his son”) with ابْنَهُ in the verse. The vowel on the ن changes from ḍammah to fatḥah because the son is the person being called. The attached pronoun ـهُ continues to express possession."]))
const eleventh=lesson('Who is speaking?',
set("firstPersonPast",
"I did and we did",
"Khalid opened the door. How would he describe the action himself? What would he say if Maryam helped him open it?",
"فَتَحْتُ الْبَابَ. فَتَحْنَا الْبَابَ.",
"I opened the door. We opened the door.",
"In فَتَحْتُ the ending ـتُ means “I”. This ت is called تَاءُ الْفَاعِلِ, the tāʾ of the subject. In فَتَحْنَا the ending ـنَا means “we”. It is called نَا الْفَاعِلِينَ, the nā of the doers.\n\nBefore either ending, the last consonant of فَتَحَ takes a sukūn. Look at the ح in فَتَحْتُ and فَتَحْنَا. The same change occurs on the س in جَلَسْتُ and جَلَسْنَا.\n\nجَلَسْتُ — I sat down.\nجَلَسْنَا — We sat down.\n\nNeither ending changes with the speaker’s gender. Both Khalid and Maryam can say the following sentence.\n\nفَتَحْتُ دَفْتَرِي — I opened my notebook.\n\nA note on pronunciation\n\nWhen speakers pause at the end of a sentence, they usually leave the last short vowel unspoken. This is called waqf, or pausing. In فَتَحْتُ الْبَابَ you still hear the ـتُ on the verb. The final word sounds like الْبَابْ.\n\nAt a pause, fatḥatayn usually becomes a long ā sound. You hear كِتَابَا for كِتَابًا. A word ending in tāʾ marbūṭah ends in a quiet h sound instead. You hear نَافِذَهْ for نَافِذَةً.\n\nFrom now on, sentence recordings use natural pauses. You’ll still see the grammatical endings in writing and hear them when the ending itself is being taught.",
"فَتَحْتُ=I opened|فَتَحْنَا=we opened|جَلَسْتُ=I sat down|جَلَسْنَا=we sat down|دَفْتَرٌ=a notebook|تَاءُ الْفَاعِلِ=the tāʾ of the subject|نَا الْفَاعِلِينَ=the nā of the doers|الْوَقْفُ=pausing",[
match('فَتَحْتُ=I opened|فَتَحْنَا=we opened|جَلَسْنَا=we sat down','The ending ـتُ identifies the speaker alone. The ending ـنَا includes others.'),
tiles('I opened my notebook.','فَتَحْتُ دَفْتَرِي','فَتَحْنَا الْبَابَ','The ـتُ means “I” and the final ي means “my”.'),
pick('Maryam describes sitting down with Khalid. Which form means “we sat down”?','جَلَسْنَا','جَلَسْتُ|جَلَسَتْ','Maryam includes Khalid by using ـنَا.'),
pick('Which letter takes a sukūn when you add ـتُ to فَتَحَ?','ح','ف|ت','In فَتَحْتُ the last consonant of the original verb is ح.'),
tiles('We opened the door.','فَتَحْنَا الْبَابَ','فَتَحْتُ دَفْتَرِي','The ending ـنَا includes the speaker and at least one other person.'),
pick('Where does waqf affect the pronunciation of فَتَحْتُ الْبَابَ when you pause at the end?','On the final ب of الْبَابَ','On the ت of فَتَحْتُ|On both words','The final fatḥah falls silent. You still hear ـتُ because the sentence continues after the verb.')
],["Qur’an 72:1","https://quran.com/72/1","سَمِعْنَا قُرْآنًا عَجَبًا","we heard|a recitation|wondrous","We heard a wondrous recitation.","سَمِعَ means “he heard”. When the speakers describe what they themselves heard, سَمِعَ becomes سَمِعْنَا. Notice the sukūn on the ع immediately before نَا.\n\nYou can also recognise the direct object قُرْآنًا and its description عَجَبًا. Both carry fatḥatayn."]),
set("addressedPast",
"You did",
"How would you tell Khalid “You opened the book”? What changes when you say the same thing to Maryam?",
"أَنْتَ فَتَحْتَ الْكِتَابَ. أَنْتِ فَتَحْتِ الْكِتَابَ.",
"You opened the book (to Khalid). You opened the book (to Maryam).",
"The final vowel on the tāʾ of the subject distinguishes “I” from “you”. A fatḥah addresses a male and a kasrah addresses a female. A ḍammah refers to the speaker.\n\nفَتَحْتُ — I opened\nفَتَحْتَ — You opened · to Khalid\nفَتَحْتِ — You opened · to Maryam\n\nThe same endings appear on قَرَأَ.\n\nقَرَأْتُ — I read\nقَرَأْتَ — You read · to Khalid\nقَرَأْتِ — You read · to Maryam\nقَرَأْتِ صَفْحَةً — You read a page · to Maryam\n\nCompare the position of the sukūn in these two verbs.\n\nجَلَسَتْ مَرْيَمُ — Maryam sat down.\nجَلَسْتَ عَلَى الْكُرْسِيِّ — You sat down on the chair · to Khalid.\n\nIn جَلَسَتْ the تْ marks a feminine subject. In جَلَسْتَ the sukūn is on the س and the ending ـتَ means “you”.",
"فَتَحْتَ=you opened (masculine)|فَتَحْتِ=you opened (feminine)|قَرَأْتُ=I read|قَرَأْتَ=you read (masculine)|قَرَأْتِ=you read (feminine)|صَفْحَةٌ=a page|جَلَسْتَ=you sat down (masculine)|لَبِثَ=he remained",[
match('قَرَأْتُ=I read|قَرَأْتَ=you read (to Khalid)|قَرَأْتِ=you read (to Maryam)','The vowel on ت changes with the person.'),
tiles('You opened the book. (To Maryam)','فَتَحْتِ الْكِتَابَ','فَتَحْتَ فَتَحْتُ','Use ـتِ when speaking to Maryam.'),
pick('Who is being addressed in قَرَأْتَ صَفْحَةً?','A male listener','A female listener|A group','The fatḥah on ت marks a single male listener.'),
meaning('جَلَسَتْ مَرْيَمُ','Maryam sat down.','I sat down.|You sat down.','The sukūn is on ت. Maryam is the subject.'),
tiles('You read a page. (To Khalid)','قَرَأْتَ صَفْحَةً','قَرَأْتِ صَفْحَةٌ','Use ـتَ for Khalid and fatḥatayn for the indefinite direct object.'),
pick('In جَلَسْتَ, which letter carries the sukūn?','س','ت|ل','Compare جَلَسَتْ for “she sat down”. There the sukūn is on ت.')
],["Qur’an 2:259","https://quran.com/2/259","كَمْ لَبِثْتَ قَالَ لَبِثْتُ يَوْمًا أَوْ بَعْضَ يَوْمٍ","how long|you remained|he said|I remained|a day|or|part of|a day","“How long did you remain?” He said, “I remained a day or part of a day.”","لَبِثَ means “he remained”. In the question, لَبِثْتَ means “you remained”. In the answer, لَبِثْتُ means “I remained”.\n\nThe same person is being discussed throughout the exchange. He is first addressed by someone else and then speaks for himself. A single vowel on the ت marks this change in perspective."]),
set("verbSubjects",
"The subject inside the verb",
"In فَتَحَ خَالِدٌ الْبَابَ the fāʿil is خَالِدٌ. Where is the subject in each of these sentences?",
"فَتَحَ الْبَابَ. فَتَحَتِ الْبَابَ. فَتَحْتُ الْبَابَ.",
"He opened the door. She opened the door. I opened the door.",
"In فَتَحَ الْبَابَ the subject هُوَ is understood. Arabic calls this a ضَمِيرٌ مُسْتَتِرٌ, an implied pronoun.\n\nIn فَتَحَتِ الْبَابَ the implied subject is هِيَ. The تْ in فَتَحَتْ marks the subject as feminine. It takes a connecting kasrah before الْبَابَ, just as in جَلَسَتِ الطَّالِبَةُ.\n\nIn فَتَحْتُ the ending ـتُ is itself the fāʿil. It is an attached pronoun. Compare the subjects in these six forms.\n\nفَتَحَ — He opened — Implied هُوَ\nفَتَحَتْ — She opened — Implied هِيَ\nفَتَحْتُ — I opened — ـتُ\nفَتَحْتَ — You opened · masculine — ـتَ\nفَتَحْتِ — You opened · feminine — ـتِ\nفَتَحْنَا — We opened — ـنَا\n\nAn independent pronoun can emphasise who performed an action or contrast two people.\n\nأَنَا فَتَحْتُ الْبَابَ وَأَنْتَ فَتَحْتَ النَّافِذَةَ — I opened the door, and you opened the window.\n\nIn the next example, نَحْنُ emphasises “we”. You can leave it out because the ending ـنَا already identifies the speakers.\n\nنَحْنُ جَلَسْنَا مَعًا — We sat down together.",
"فَتَحَتْ=she opened|ضَمِيرٌ مُسْتَتِرٌ=implied pronoun|نَحْنُ=we|مَعًا=together",[
pick('Which pronoun is implied in فَتَحَ الْبَابَ?','هُوَ','هِيَ|نَحْنُ','The masculine singular verb has no stated subject here.'),
pick('What does the final تْ do in فَتَحَتْ?','It marks a feminine subject.','It means “I”.|It means “you”.','The implied subject is هِيَ. The تْ marks its gender.'),
pick('Which part of فَتَحْتُ is the fāʿil?','ـتُ','فَتَحْ|An implied هُوَ','The attached ـتُ is the subject.'),
tiles('We sat down together.','جَلَسْنَا مَعًا','جَلَسْتُ دَفْتَرِي','The ending ـنَا already means “we”.'),
pick('Why does فَتَحَتِ الْبَابَ have a kasrah on ت?','It connects the feminine ending to the article.','The speaker is addressing Maryam.|The verb means “I opened”.','The ح still has a fatḥah. Compare فَتَحْتِ, where the ح carries sukūn.'),
pick('In أَنَا فَتَحْتُ الْبَابَ وَأَنْتَ فَتَحْتَ النَّافِذَةَ, why include both independent pronouns?','To contrast who opened each thing.','To make both verbs plural.|To show that the actions are happening now.','The endings already identify each person. The pronouns emphasise the contrast.')
],["Qur’an 27:18","https://quran.com/27/18","قَالَتْ نَمْلَةٌ","said|an ant","An ant said.","قَالَ means “he said” and نَمْلَةٌ means “an ant”. The subject is explicitly mentioned here. It is نَمْلَةٌ, which ends in ḍammatayn.\n\nThe تْ in قَالَتْ marks the grammatical gender of the subject. It does not serve as the subject itself. This is why an explicitly mentioned fāʿil can follow it, just as in جَلَسَتْ مَرْيَمُ."]),
set("forgottenBook",
"A forgotten book",
"Maryam tells the story. Follow who is speaking each time the word “I” appears.",
"وَصَلْتُ وَدَخَلْتُ الْفَصْلَ.\nجَلَسْتُ عَلَى كُرْسِيِّي وَفَتَحْتُ حَقِيبَتِي.\nأَيْنَ كِتَابِي؟ كِتَابِي فِي الْبَيْتِ!\nدَخَلَ خَالِدٌ وَجَلَسَ عَلَى كُرْسِيِّهِ.\nقَالَ خَالِدٌ: «هَلْ نَسِيتِ كِتَابَكِ؟»\nقُلْتُ: «نَعَمْ، نَسِيتُ كِتَابِي. هَلْ قَرَأْتَ الدَّرْسَ؟»\nقَالَ خَالِدٌ: «نَعَمْ، قَرَأْتُ صَفْحَةً.»\nفَتَحَ خَالِدٌ كِتَابَهُ.\nجَلَسْنَا مَعًا وَقَرَأْنَا الدَّرْسَ.\nدَخَلَ الْمُعَلِّمُ وَفَتَحَ دَفْتَرَهُ.",
"I arrived and entered the classroom. I sat down on my chair and opened my bag. Where was my book? My book was at home! Khalid entered and sat down on his chair. Khalid said, “Did you forget your book?” I said, “Yes, I forgot my book. Did you read the lesson?” Khalid said, “Yes, I read a page.” Khalid opened his book. We sat down together and read the lesson. The teacher entered and opened his notebook.",
"نَسِيَ means “he forgot”. When Khalid asks Maryam about her book, he says نَسِيتِ. When Maryam replies, she says نَسِيتُ.\n\nهَلْ نَسِيتِ كِتَابَكِ؟ — Did you forget your book?\nنَسِيتُ كِتَابِي — I forgot my book.\n\nBoth endings in Khalid’s question refer to Maryam. The ـتِ on the verb identifies who forgot. The ـكِ on the noun identifies whose book it was.\n\nهَلْ قَرَأْتَ الدَّرْسَ؟ — Did you read the lesson?\nقَرَأْتُ صَفْحَةً — I read a page.\n\nMaryam addresses Khalid with ـتَ. He answers with ـتُ. When Maryam says جَلَسْنَا مَعًا وَقَرَأْنَا الدَّرْسَ the ending ـنَا includes them both.\n\nWhy does حَقِيبَتِي end in ـتِي even when it is the direct object?\n\nفَتَحَ خَالِدٌ حَقِيبَتَهُ. — Khalid opened his bag.\nفَتَحْتُ حَقِيبَتِي. — I opened my bag.\n\nIn both sentences, the bag is the direct object, so the noun is manṣūb. In حَقِيبَتَهُ you can see the fatḥah on the ت.\n\nIn حَقِيبَتِي the speaker’s yāʾ requires a kasrah on the ت. The fatḥah is hidden, but the noun is still manṣūb.\n\nهَلْ introduces a yes-or-no question. نَعَمْ means “yes”. Learn قَالَ, “he said”, and قُلْتُ, “I said”, as a pair for now.",
"نَسِيَ=he forgot|نَسِيتُ=I forgot|نَسِيتِ=you forgot (feminine)|قَالَ=he said|قُلْتُ=I said|هَلْ=yes-or-no question marker|نَعَمْ=yes|حَقِيبَتَهُ=his bag (direct object)",[
pick('Where was Maryam’s book?','At home','In her bag|On Khalid’s desk','Maryam says كِتَابِي فِي الْبَيْتِ.'),
pick('In Khalid’s question هَلْ نَسِيتِ كِتَابَكِ؟ whose book does ـكِ identify?','Maryam’s','Khalid’s|The teacher’s','Khalid is speaking directly to Maryam.'),
pick('Which words does Maryam use to answer Khalid?','نَسِيتُ كِتَابِي','نَسِيتِ كِتَابَكِ|فَتَحْتُ دَفْتَرِي','Maryam speaks about herself with ـتُ.'),
pick('Who says قَرَأْتُ صَفْحَةً in the conversation?','Khalid','Maryam|The teacher','The ending means “I”. Khalid is speaking in this reply.'),
pick('Who is included in قَرَأْنَا الدَّرْسَ?','Maryam and Khalid','Khalid and the teacher|Maryam and the teacher','Maryam and Khalid read together before the teacher enters.'),
tiles('The teacher opened his notebook.','فَتَحَ الْمُعَلِّمُ دَفْتَرَهُ','كِتَابَهُ فَتَحْتُ','The teacher opens his notebook. Khalid opened his book earlier.')
],["Qur’an 18:63","https://quran.com/18/63","نَسِيتُ الْحُوتَ","I forgot|the fish","I forgot the fish.","The young companion of Mūsā (عَلَيْهِ السَّلَامُ) is describing something he forgot. الْحُوتُ means “the fish”.\n\nCompare نَسِيتُ الْحُوتَ (“I forgot the fish”) with Maryam's words نَسِيتُ كِتَابِي (“I forgot my book”). Both sentences begin with the same verb and the same attached subject. Only the direct object changes."]))
const twelfth=lesson('What happened next?',
set("sequence",
"And, then, and afterwards",
"A man opened the door and went outside. He returned some time later. Arabic has several ways of connecting these actions, depending on how much we want to say about their order.",
"فَتَحَ الْبَابَ وَخَرَجَ. فَتَحَ الْبَابَ فَخَرَجَ. خَرَجَ ثُمَّ رَجَعَ.",
"He opened the door and went out. He opened the door and immediately went out. He went out and returned some time later.",
"Words that join actions are called conjunctions. The Arabic term for a conjunction is حَرْفُ الْعَطْفِ.\n\nYou have already encountered وَ (“and”). It joins two actions without necessarily telling us which happened first. Here we do not know which he opened first.\n\nفَتَحَ الْبَابَ وَالنَّافِذَةَ — He opened the door and the window.\n\nفَـ tells us that the second action followed the first without a significant delay. Like وَ, it attaches directly to the following word. ثُمَّ also establishes an order, but allows for an interval between the two actions.\n\nCompare how فَـ and ثُمَّ change the timing of the same two actions.\n\nدَخَلَ السُّوقَ فَدَخَلَ دُكَّانًا — He entered the market and immediately went into a shop.\nدَخَلَ السُّوقَ ثُمَّ دَخَلَ دُكَّانًا — He entered the market and later went into a shop.",
"خَرَجَ=he went out|رَجَعَ=he returned|سُوقٌ=a market|دُكَّانٌ=a shop|فَـ=then immediately|ثُمَّ=then, after an interval|حَرْفُ الْعَطْفِ=a conjunction",[
match('وَ=and|فَـ=then immediately|ثُمَّ=then, after a while','Only فَـ explicitly conveys immediate succession.'),
pick('In فَتَحَ الْبَابَ وَالنَّافِذَةَ which did he open first?','The sentence does not say.','The door.|The window.','وَ joins the two objects without specifying their order.'),
pick('He went out and came back hours later. Which connector makes the delay explicit?','ثُمَّ','فَـ|وَ','ثُمَّ leaves an interval between the actions.'),
word('Which word includes the conjunction that signals an immediate next action?','فَتَحَ الْبَابَ فَخَرَجَ','فَخَرَجَ','The first ف in فَتَحَ belongs to the verb. The فَـ in فَخَرَجَ joins the actions.'),
meaning('دَخَلَ السُّوقَ فَدَخَلَ دُكَّانًا','He entered the market and immediately entered a shop.','He entered a shop before the market.|He left the market and returned later.','فَدَخَلَ places the second action immediately after the first.'),
tiles('He went out and returned some time later.','خَرَجَ ثُمَّ رَجَعَ','فَرَجَعَ','ثُمَّ shows that time passed before he returned.')
],["Qur’an 28:24 · Excerpt","https://quran.com/28/24","فَسَقَىٰ لَهُمَا ثُمَّ تَوَلَّىٰ إِلَى الظِّلِّ فَقَالَ","so he watered|for the two women|then|he withdrew|to|the shade|then he said","So he watered their flock for them, then withdrew to the shade and said…","Mūsā عليه السلام watered the animals for the two women. The conjunction ثُمَّ tells us that he withdrew to the shade afterwards, allowing for an interval between the two actions. In فَقَالَ (“then he said”), the conjunction فَـ links his withdrawal to the words he spoke next."]),
set("route",
"From and to",
"A man leaves his house and walks to the mosque. His house is where the journey begins, and the mosque is where it ends.",
"ذَهَبَ الرَّجُلُ مِنَ الْبَيْتِ إِلَى الْمَسْجِدِ.",
"The man went from the house to the mosque.",
"The preposition مِنْ means “from”, while إِلَى means “to” or “towards”.\n\nLike فِي and عَلَى, both are prepositions, so the noun following each becomes majrūr. Notice the kasrah at the end of both الْبَيْتِ and الْمَسْجِدِ.\n\nYou may have noticed that مِنْ becomes مِنَ before الْبَيْتِ. When joining مِنْ to a word beginning with the definite article, we give the ن a fatḥah to avoid two consecutive consonants carrying sukūn. \n\nمِنْ بَيْتٍ — from a house\nمِنَ الْبَيْتِ — from the house\n\nWe can combine the new prepositions with the iḍāfah you learned in Lesson 6.\n\nخَرَجَ الرَّجُلُ مِنَ الْقَرْيَةِ. — The man left the village.\nذَهَبَ إِلَى سُوقِ الْقَرْيَةِ. — He went to the village market.\nطَرِيقُ الْمَسْجِدِ وَاسِعٌ. — The road to the mosque is wide.",
"رَجُلٌ=a man|مَسْجِدٌ=a mosque|قَرْيَةٌ=a village|طَرِيقٌ=a road|مِنْ=from|إِلَى=to or towards",[
match('مِنَ الْبَيْتِ=from the house|إِلَى الْمَسْجِدِ=to the mosque|مِنَ الْقَرْيَةِ=from the village','مِنْ introduces the starting point. إِلَى introduces the destination.'),
pick('Where did the journey begin in ذَهَبَ الرَّجُلُ مِنَ السُّوقِ إِلَى الْبَيْتِ?','At the market','At the house|At the mosque','مِنَ السُّوقِ means “from the market”.'),
pick('Which phrase means “from a house” in connected speech?','مِنْ بَيْتٍ','مِنَ الْبَيْتِ|إِلَى بَيْتٍ','There is no definite article before بَيْتٍ so the ن keeps its sukūn.'),
word('Which noun follows the preposition that introduces the destination?','ذَهَبَ الرَّجُلُ مِنَ الْبَيْتِ إِلَى السُّوقِ','السُّوقِ','إِلَى introduces the destination and makes السُّوقِ majrūr.'),
pick('Which form of “market” completes إِلَى … الْقَرْيَةِ?','سُوقِ','سُوقُ|سُوقٍ','The preposition requires a kasrah. As the muḍāf, سُوقِ takes no tanwīn.'),
tiles('He went from the village to the mosque.','ذَهَبَ مِنَ الْقَرْيَةِ إِلَى الْمَسْجِدِ','فِي','The village is the starting point and the mosque is the destination.')
],["Qur’an 17:1 · Excerpt","https://quran.com/17/1","مِنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَىٰ","from|the Mosque|Sacred|to|the Mosque|Al-Aqṣā","From the Sacred Mosque to Al-Aqṣā Mosque.","This passage describes the Night Journey of the Prophet\u00a0\u2067ﷺ\u2069. \u2067مِنَ\u2069 introduces the starting point and إِلَى introduces the destination.\n\nThe word الْمَسْجِدِ appears twice, each time following a preposition. Notice also how الْحَرَامِ shares the kasrah of the noun it describes, just as an adjective should."]),
set("beforeAfter",
"Which happened first?",
"Two people arrive at the mosque at different times. The same order of events can be described in two different ways.",
"وَصَلَ بِلَالٌ قَبْلَ سَعِيدٍ. وَصَلَ سَعِيدٌ بَعْدَ بِلَالٍ.",
"Bilal arrived before Saʿīd. Saʿīd arrived after Bilal.",
"Bilal arrived first in both examples. The second sentence mentions Saʿīd first, but بَعْدَ tells us he arrived later.\n\nIn Arabic, قَبْلَ and بَعْدَ are nouns. In these examples, each forms an iḍāfah with the noun that follows. In قَبْلَ سَعِيدٍ the name سَعِيدٍ is the muḍāf ilayh, so it is majrūr.\n\nThe same pattern applies to times of day and events.\n\nخَرَجْتُ قَبْلَ الْفَجْرِ. — I went out before dawn.\nرَجَعْتُ بَعْدَ الصَّلَاةِ. — I returned after the prayer.\nشَرِبْتُ الْمَاءَ بَعْدَ الطَّعَامِ. — I drank water after the meal.\n\nIn the last example, the speaker mentions drinking first. The phrase بَعْدَ الطَّعَامِ tells us the meal came first.",
"قَبْلَ=before|بَعْدَ=after|فَجْرٌ=dawn|صَلَاةٌ=prayer|طَعَامٌ=food or a meal|مَاءٌ=water|شَرِبَ=he drank",[
match('قَبْلَ الْفَجْرِ=before dawn|بَعْدَ الصَّلَاةِ=after the prayer|قَبْلَ الطَّعَامِ=before the meal','The noun after قَبْلَ or بَعْدَ is the muḍāf ilayh.'),
pick('Who arrived first in وَصَلَ سَعِيدٌ بَعْدَ بِلَالٍ?','Bilal','Saʿīd|They arrived together.','Saʿīd arrived after Bilal.'),
pick('Which sentence means the same as وَصَلَ سَعِيدٌ قَبْلَ بِلَالٍ?','وَصَلَ بِلَالٌ بَعْدَ سَعِيدٍ','وَصَلَ بِلَالٌ قَبْلَ سَعِيدٍ|وَصَلَ سَعِيدٌ بَعْدَ بِلَالٍ','Saʿīd came first, so Bilal arrived after him.'),
word('Which word is the muḍāf ilayh in the time expression?','شَرِبْتُ الْمَاءَ بَعْدَ الطَّعَامِ','الطَّعَامِ','بَعْدَ is the muḍāf and الطَّعَامِ is majrūr.'),
pick('Which event happened first in رَجَعْتُ بَعْدَ الصَّلَاةِ?','The prayer','My return|The sentence gives no order.','بَعْدَ places my return after the prayer.'),
tiles('I went out before dawn.','خَرَجْتُ قَبْلَ الْفَجْرِ','بَعْدَ','قَبْلَ places the action earlier than dawn.')
],["Qur’an 24:58 · Two excerpts","https://quran.com/24/58","مِنْ قَبْلِ صَلَاةِ الْفَجْرِ وَمِنْ بَعْدِ صَلَاةِ الْعِشَاءِ","from|before|the prayer|of dawn|and from|after|the prayer|of night","Before the dawn prayer … and after the night prayer.","صَلَاةُ الْفَجْرِ means “the dawn prayer” and صَلَاةُ الْعِشَاءِ means “the night prayer”. Each is an iḍāfah.\n\nNotice how قَبْلَ and بَعْدَ become قَبْلِ and بَعْدِ after the preposition مِنْ. The same rule you learned in Set 46 applies here.\n\nIn مِنْ قَبْلِ صَلَاةِ الْفَجْرِ, all three nouns carry a kasrah. قَبْلِ follows a preposition, صَلَاةِ is the muḍāf ilayh of قَبْلِ, and الْفَجْرِ is the muḍāf ilayh of صَلَاةِ."]),
set("villageJourney",
"A journey to the mosque",
"Bilal recalls an afternoon in his village. His friend Saʿīd also went to the mosque that day, but the two friends arrived at different times.",
"أَنَا بِلَالٌ، وَسَعِيدٌ صَدِيقِي.\nبَيْتِي فِي قَرْيَةٍ صَغِيرَةٍ.\nخَرَجْتُ مِنْ بَيْتِي قَبْلَ صَلَاةِ الْعَصْرِ.\nمَشَيْتُ فِي الطَّرِيقِ وَمَرَرْتُ بِالسُّوقِ.\nدَخَلْتُ دُكَّانًا فَاشْتَرَيْتُ خُبْزًا.\nوَضَعْتُ الْخُبْزَ فِي حَقِيبَتِي ثُمَّ ذَهَبْتُ إِلَى الْمَسْجِدِ.\nوَصَلَ سَعِيدٌ قَبْلِي.\nهُوَ فِي الْمَسْجِدِ وَكِتَابُهُ مَفْتُوحٌ.\nدَخَلْتُ الْمَسْجِدَ فَجَلَسْتُ مَعَ صَدِيقِي.\nصَلَّيْنَا الْعَصْرَ مَعًا.\nبَعْدَ الصَّلَاةِ خَرَجْنَا مِنَ الْمَسْجِدِ.\nرَجَعْتُ إِلَى بَيْتِي وَرَجَعَ سَعِيدٌ إِلَى بَيْتِهِ.",
"I am Bilal, and Saʿīd is my friend. My house is in a small village. I left my house before the afternoon prayer. I walked along the road and passed through the market. I entered a shop and bought some bread. I put the bread in my bag and later went to the mosque. Saʿīd arrived before me. He was in the mosque, and his book was open. I entered the mosque and sat down with my friend. We prayed the afternoon prayer together. After the prayer, we left the mosque. I returned to my house, and Saʿīd returned to his.",
"Bilal uses ـتُ for his own actions and ـنَا for actions he and Saʿīd perform together. Learn these three forms as whole words for now.\n\nمَشَى ← مَشَيْتُ — he walked → I walked\nاِشْتَرَى ← اِشْتَرَيْتُ — he bought → I bought\nصَلَّى ← صَلَّيْنَا — he prayed → we prayed\n\nIn وَصَلَ سَعِيدٌ قَبْلِي the speaker’s yāʾ turns قَبْلَ into قَبْلِي (“before me”). Bilal is speaking, so Saʿīd reached the mosque first.\n\nIn the final sentence, Bilal uses وَ to connect his return home with Saʿīd's return. We know that both returned home, but the sentence leaves open who arrived home first.",
"صَدِيقٌ=a friend|خُبْزٌ=bread|مَشَى=he walked|مَرَّ بِـ=he passed by|اِشْتَرَى=he bought|صَلَّى=he prayed|الْعَصْرُ=the afternoon (ʿAṣr)|مَشَيْتُ=I walked|اِشْتَرَيْتُ=I bought|صَلَّيْنَا=we prayed",[
pick('When did Bilal leave home?','Before the afternoon prayer','After the afternoon prayer|Before dawn','قَبْلَ صَلَاةِ الْعَصْرِ places his departure before the afternoon prayer.'),
pick('What did Bilal do immediately after entering the shop?','He bought bread.','He sat down.|He went home.','فَاشْتَرَيْتُ connects the purchase directly to entering the shop.'),
pick('Who reached the mosque first?','Saʿīd','Bilal|They arrived together.','Bilal says قَبْلِي meaning “before me”.'),
pick('Which sequence follows Bilal’s journey?','Shop → mosque → home','Mosque → shop → home|Shop → home → mosque','He bought bread before going to the mosque and returned home after prayer.'),
word('Which verb tells us that both friends left together?','بَعْدَ الصَّلَاةِ خَرَجْنَا مِنَ الْمَسْجِدِ','خَرَجْنَا','The ending ـنَا includes Bilal and Saʿīd.'),
pick('Who arrived home first?','Bilal does not say.','Bilal|Saʿīd','The final وَ connects their returns without indicating who reached home first.')
],["Sahih Muslim 666 · Excerpt","https://sunnah.com/muslim:666","مَنْ تَطَهَّرَ فِي بَيْتِهِ ثُمَّ مَشَى إِلَى بَيْتٍ مِنْ بُيُوتِ اللَّهِ","whoever|purifies himself|in|his house|then|walks|to|a house|among|the houses|of Allah","Whoever purifies himself at home and then walks to one of the houses of Allah…","تَطَهَّرَ means “he purified himself” and مَشَى means “he walked”. The word ثُمَّ establishes the order of the two actions.\n\nNotice the familiar expression فِي بَيْتِهِ (“in his house”). The preposition إِلَى introduces the destination, while بَيْتٍ مِنْ بُيُوتِ اللَّهِ means “one of the houses of Allah”, referring to a mosque."]))
const assessment={
 id:'evening',title:'An evening visit',pass:5,
 example:'الْفِنَاءُ وَاسِعٌ. الْبَابُ مَفْتُوحٌ. النَّافِذَةُ وَاسِعَةٌ وَمُغْلَقَةٌ. النَّجْمُ ظَاهِرٌ.',
 words:(courtyard+'|'+pair+'|الْبَابُ=the door|النَّجْمُ=the star|مَفْتُوحٌ=open|ظَاهِرٌ=visible|وَ=and').split('|').map(p=>p.split('=')),
 questions:[
 pick('Which two things are described as wide or spacious?','The courtyard and window','The door and courtyard|The door and window','وَاسِعٌ and وَاسِعَةٌ give the same detail for two different nouns.'),
 word('Which word gives the news about the door?',report,open,'The door is open.'),
 tiles('the open door',caption,'مَفْتُوحٌ الْمُغْلَقُ','The label needs a second article.'),
 pick('Which detail does وَ add to the report about the window?','It is closed.','It is wide.|It is open.','وَ introduces مُغْلَقَةٌ.'),
 tiles('The window is closed.','النَّافِذَةُ مُغْلَقَةٌ','مُغْلَقٌ الْمُغْلَقَةُ','The news agrees with the window.'),
 pick('What does the last observation tell us for certain?','The star can be seen.','The moon is bright.|The star is hidden.','ظَاهِرٌ tells us the star is in view.')]
}
const desks={
 id:'two-bags',title:'Whose key is it?',pass:5,
 example:'بِلَالٌ: هَذِهِ حَقِيبَتِي. كِتَابِي فِيهَا. أَيْنَ مِفْتَاحُكِ؟\nمَرْيَمُ: مِفْتَاحِي فِي حَقِيبَةِ خَالِدٍ. حَقِيبَتُهُ عَلَى الْمَكْتَبِ الصَّغِيرِ.',
 words:'حَقِيبَةٌ=a bag|كِتَابٌ=a book|مِفْتَاحٌ=a key|أَيْنَ=where|فِي=in|عَلَى=on|الْمَكْتَبُ=the desk|الصَّغِيرُ=small'.split('|').map(p=>p.split('=')),
 questions:[
 pick('What is inside Bilal’s bag?','His book','Maryam’s key|Khalid’s book','Bilal says كِتَابِي فِيهَا. The ending ـِي in كِتَابِي means “my”.'),
 pick('Which word does ـهَا in فِيهَا refer to?','حَقِيبَتِي','كِتَابِي|مِفْتَاحُكِ','The feminine pronoun refers to the bag Bilal just pointed out.'),
 pick('How would Bilal ask Khalid the same question he asks Maryam?','أَيْنَ مِفْتَاحُكَ؟','أَيْنَ مِفْتَاحُكِ؟|أَيْنَ مِفْتَاحُهُ؟','Bilal is speaking directly to Khalid, so “your” ends in ـكَ.'),
 tiles('Khalid’s bag','حَقِيبَةُ خَالِدٍ','الْحَقِيبَةُ خَالِدٌ','The first noun in this iḍāfah has neither ال nor tanwīn. The second noun is genitive.'),
 tiles('on the small desk','عَلَى الْمَكْتَبِ الصَّغِيرِ','فِي الْمَكْتَبُ الصَّغِيرُ','After عَلَى, both the noun and its adjective end in kasrah.'),
 pick('Maryam needs her key. Where should she look?','Inside Khalid’s bag on the small desk','Inside Bilal’s bag|On the desk beside Khalid’s bag','Maryam says her key is in Khalid’s bag. The next sentence tells us where his bag is.')]
}
const market={
 id:'market-morning',title:'A morning at the market',pass:5,
 example:'قَالَ بِلَالٌ: «خَرَجْتُ مِنَ الْبَيْتِ بَعْدَ صَلَاةِ الْفَجْرِ.\nوَصَلَ سَعِيدٌ إِلَى السُّوقِ قَبْلِي. فَتَحَ سَعِيدٌ بَابَ الدُّكَّانِ.\nدَخَلْتُ الدُّكَّانَ فَاشْتَرَيْتُ خُبْزًا. حَمَلَ سَعِيدٌ الْخُبْزَ وَحَمَلْتُ الْمَاءَ.\nثُمَّ رَجَعْنَا إِلَى الْقَرْيَةِ مَعًا.»',
 words:'الْفَجْرُ=dawn|السُّوقُ=the market|دُكَّانٌ=a shop|خُبْزٌ=bread|مَاءٌ=water|قَرْيَةٌ=a village|حَمَلَ=he carried|اِشْتَرَى=he bought|رَجَعَ=he returned|مَعًا=together'.split('|').map(p=>p.split('=')),
 questions:[
 pick('Who reached the market first?','Saʿīd','Bilal|They arrived together.','Bilal is speaking. He says قَبْلِي (“before me”), so Saʿīd arrived first.'),
 pick('Which word is the fāʿil in فَتَحَ سَعِيدٌ بَابَ الدُّكَّانِ?','سَعِيدٌ','بَابَ|الدُّكَّانِ','Saʿīd performed the action. His name carries ḍammatayn.'),
 tiles('Saʿīd opened the door of the shop.','فَتَحَ سَعِيدٌ بَابَ الدُّكَّانِ','بَابُ الدُّكَّانَ','The door is what Saʿīd opened. The muḍāf takes a fatḥah and the muḍāf ilayh stays majrūr.'),
 pick('Which action followed immediately after Bilal entered the shop?','He bought bread.','He opened the shop door.|He returned to the village.','The فَـ in فَاشْتَرَيْتُ links the purchase directly to entering the shop.'),
 pick('Who carried the water, and how can you tell?','Bilal, because حَمَلْتُ means “I carried”.','Saʿīd, because he is named before the two actions.|Both friends, because they returned together.','The ـتُ identifies the speaker, Bilal. Saʿīd carried the bread.'),
 tiles('Then we returned to the village.','ثُمَّ رَجَعْنَا إِلَى الْقَرْيَةِ','رَجَعْتُ مِنَ','The ending ـنَا includes both friends. إِلَى introduces the destination.')]
}
export default {id:'udrusu-foundations-v1',title:'Udrusu Foundations',parts:[
 {title:'Finding a complete thought',lessons:[first,second,third,fourth],assessment}, {title:'Places and connections',lessons:[fifth,sixth,seventh,eighth],assessment:desks}, {title:'Following an action',lessons:[ninth,tenth,eleventh,twelfth],assessment:market}
]}


