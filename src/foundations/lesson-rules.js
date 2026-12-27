function wordStrip(pairs){
 return '<dl class="locationWords">'+pairs.map(([a,b])=>'<div><dt lang="ar" dir="rtl">'+spokenWords(a)+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>'
}
function comparisons(rows){
 return '<div class="sentencePairs">'+rows.map(([a,b])=>'<div>'+lineOfArabic(a)+'<div>'+b+'</div></div>').join('')+'</div>'
}
function lessonRule(i,text){
 const prose=lessonProse,words=wordStrip,rows=comparisons
 switch(i+1){
 case 1:return words([['الْقَمَرُ','the moon'],['مُنِيرٌ','bright']])+prose('In this kind of present-tense sentence, Arabic needs no separate word for “is”. You can change the second word to describe the moon differently, or the first to describe a different object.')+rows([['الْقَمَرُ مُنِيرٌ','The moon is bright.'],['الْقَمَرُ مَحْجُوبٌ','The moon is hidden.'],['النَّجْمُ مُنِيرٌ','The star is bright.']])
 case 2:return prose(text.split(' Here ')[0])+rows([['النَّجْمُ','The topic · the star'],['مَحْجُوبٌ','The news · hidden']])
 case 3:return words([['ظَاهِرٌ','visible'],['مُنِيرٌ','bright'],['مَحْجُوبٌ','hidden'],['الْمِصْبَاحُ','the lamp']])+prose('If a cloud blocks the view, the topic stays the same and the khabar changes.')+rows([['النَّجْمُ ظَاهِرٌ','The star is visible.'],['النَّجْمُ مَحْجُوبٌ','The star is hidden.'],['الْمِصْبَاحُ مُنِيرٌ','The lamp is bright.']])
 case 5:return prose(text.split(' The same pattern')[0])+words([['بَابٌ','a door'],['الْبَابُ','the door'],['قَلَمٌ','a pen'],['الْقَلَمُ','the pen']])
 case 6:return prose(text.split(' The 14')[0])+rows([['ت ث د ذ ر ز س ش ص ض ط ظ ل ن','The 14 sun letters']])+prose('All other letters are moon letters.')
 case 7:return words([['الْقَمَرُ','al-qamaru'],['وَالْقَمَرُ','wal-qamaru'],['النَّجْمُ','an-najmu'],['وَالنَّجْمُ','wan-najmu']])+prose('In وَالْقَمَرُ you still hear the l. In وَالنَّجْمُ the n is still doubled. Both spellings keep the alif.')
 case 8:return words([['مَفْتُوحٌ','open'],['مُغْلَقٌ','closed']])+prose('The article tells us the listener can identify the door. If the door is closed, the topic keeps its article and the news changes to مُغْلَقٌ.')
 case 9:return prose(text.split(' The same pattern')[0])+rows([['الْبَابُ الْمَفْتُوحُ','the open door'],['الْبَابُ الْمُغْلَقُ','the closed door']])
 case 10:return prose(text.split(' The same contrast')[0])+rows([['الْبَابُ الْمَفْتُوحُ','the open door'],['الْبَابُ مَفْتُوحٌ','The door is open.']])
 case 11:return prose(text.split(' The same pattern')[0])+rows([['قَلَمٌ جَدِيدٌ','a new pen'],['الْكِتَابُ الْجَدِيدُ','the new book']])
 case 12:return prose('In the first phrase neither word has ال. In the second both words have it. In the third example only the noun has ال, so جديد acts as the khabar. English supplies “is” in this sentence.')
 case 13:return prose('The letter ة, called tāʾ marbūṭah, often marks a feminine noun.')+words([['النَّافِذَةُ','the window'],['الْحَدِيقَةُ','the garden']])+prose('Some feminine nouns have no ة. The reverse can happen with names.')+rows([['الشَّمْسُ','the sun · feminine'],['يَدٌ','a hand · feminine'],['حَمْزَةُ','Hamzah · masculine name']])
 case 14:return prose(text.split(' Compare')[0])+rows([['نَافِذَةٌ مَفْتُوحَةٌ','an open window'],['النَّافِذَةُ الْمَفْتُوحَةُ','the open window'],['النَّافِذَةُ مَفْتُوحَةٌ','The window is open.']])+prose('In the sentence, مَفْتُوحَةٌ is the khabar. It stays feminine but has no article. The same pattern applies to وَاسِعٌ, “spacious”.')+rows([['الْفِنَاءُ وَاسِعٌ','The courtyard is spacious.'],['الْحَدِيقَةُ وَاسِعَةٌ','The garden is spacious.']])
 case 15:return prose(text.split(', as in')[0]+'.')+rows([['النَّافِذَةُ وَاسِعَةٌ وَمَفْتُوحَةٌ','The window is wide and open.']])
 case 16:return prose(text.split(' If we switch')[0])+rows([['النَّافِذَةُ الْمَفْتُوحَةُ وَاسِعَةٌ','The open window is wide.'],['النَّافِذَةُ الْوَاسِعَةُ مَفْتُوحَةٌ','The wide window is open.']])
 case 17:return words([['عَلَى','on'],['فِي','in'],['مَكْتَبٌ','a desk'],['حَقِيبَةٌ','a bag']])+prose('The khabar can describe the book or tell us where it is. Compare these sentences.')+rows([['الْكِتَابُ جَدِيدٌ','The book is new.'],['الْكِتَابُ عَلَى الْمَكْتَبِ','The book is on the desk.'],['الْكِتَابُ فِي الْحَقِيبَةِ','The book is in the bag.']])+prose('In the next set, you’ll see why الْمَكْتَبِ ends in a kasrah after عَلَى.')
 case 18:return prose(text.split(' So ')[0])+rows([['فِي بَيْتٍ','in a house'],['فِي الْبَيْتِ','in the house'],['عَلَى مَكْتَبٍ','on a desk'],['عَلَى الْمَكْتَبِ','on the desk']])+prose('The preposition changes the ending, but the noun keeps its definiteness.')
 case 19:return prose(text.split(' أَيْنَ الْكِتَابُ')[0])+rows([['أَيْنَ الْكِتَابُ؟','Where is the book?'],['أَيْنَ الْحَقِيبَةُ؟','Where is the bag?']])+prose('Notice that الْقَلَمُ keeps its ḍammah after أَيْنَ. Unlike فِي and عَلَى, أَيْنَ is not a preposition. You can answer with a complete sentence or simply give the location.')+rows([['عَلَى الْمَكْتَبِ','On the desk.']])
 case 20:return words([['غُرْفَةٌ','a room'],['قَدِيمٌ','old'],['صَغِيرٌ','small']])+lineOfArabic(lessonLines[i][2])+prose('An adjective agrees with its noun in gender, definiteness and grammatical case. Both الْكِتَابُ and الْجَدِيدُ end in ḍammah. After عَلَى, both الْمَكْتَبِ and الْكَبِيرِ end in kasrah. When the noun becomes majrūr, its adjective follows it.')+prose('Can you answer these questions without looking at the translation?')+['أَيْنَ الْكِتَابُ الْقَدِيمُ؟','أَيْنَ الْحَقِيبَةُ؟','أَيْنَ الْقَلَمُ؟'].map(lineOfArabic).join('')
 default:return prose(text)
 }
}
