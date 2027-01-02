function wordStrip(pairs,format=spokenWords){
 return '<dl class="locationWords">'+pairs.map(([a,b])=>'<div><dt lang="ar" dir="rtl">'+format(a)+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>'
}
function comparisons(rows,render=lineOfArabic){
 return '<div class="sentencePairs">'+rows.map(([a,b])=>'<div>'+render(a)+'<div>'+b+'</div></div>').join('')+'</div>'
}
function savedLessonRule(i){
 const plain=a=>a
 const line=a=>'<div class="readingLine"><div class="ar" lang="ar" dir="rtl">'+a+'</div></div>'
 return '<div class="lessonCopy">'+lessonProse(course[i][2],plain)+lessonRule(i,course[i][5],line,plain)+'</div>'
}
function lessonRule(i,text,render=lineOfArabic,format=lessonAudioText){
 const prose=t=>lessonProse(t,format),words=p=>wordStrip(p,format===lessonAudioText?spokenWords:format),rows=p=>comparisons(p,render)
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
 case 15:return prose(text.split('\n\n')[0])+rows([['النَّافِذَةُ وَاسِعَةٌ وَمَفْتُوحَةٌ','The window is wide and open.']])
 case 16:return prose(text.split(' If we switch')[0])+rows([['النَّافِذَةُ الْمَفْتُوحَةُ وَاسِعَةٌ','The open window is wide.'],['النَّافِذَةُ الْوَاسِعَةُ مَفْتُوحَةٌ','The wide window is open.']])
 case 17:return words([['عَلَى','on'],['فِي','in'],['مَكْتَبٌ','a desk'],['حَقِيبَةٌ','a bag']])+prose('The khabar can describe the book or tell us where it is. Compare these sentences.')+rows([['الْكِتَابُ جَدِيدٌ','The book is new.'],['الْكِتَابُ عَلَى الْمَكْتَبِ','The book is on the desk.'],['الْكِتَابُ فِي الْحَقِيبَةِ','The book is in the bag.']])+prose(text.split('\n\n').at(-1))
 case 18:return prose(text.split(' So ')[0])+rows([['فِي بَيْتٍ','in a house'],['فِي الْبَيْتِ','in the house'],['عَلَى مَكْتَبٍ','on a desk'],['عَلَى الْمَكْتَبِ','on the desk']])+prose('The preposition changes the ending, but the noun keeps its definiteness.')
 case 19:return prose(text.split(' أَيْنَ الْكِتَابُ')[0])+rows([['أَيْنَ الْكِتَابُ؟','Where is the book?'],['أَيْنَ الْحَقِيبَةُ؟','Where is the bag?']])+prose('Notice that الْقَلَمُ keeps its ḍammah after أَيْنَ. Unlike فِي and عَلَى, أَيْنَ is not a preposition. You can answer with a complete sentence or simply give the location.')+rows([['عَلَى الْمَكْتَبِ','On the desk.']])
 case 20:return words([['غُرْفَةٌ','a room'],['قَدِيمٌ','old'],['صَغِيرٌ','small']])+render(lessonLines[i][2])+prose('An adjective agrees with its noun in gender, definiteness and grammatical case. Both الْكِتَابُ and الْجَدِيدُ end in ḍammah. In عَلَى الْمَكْتَبِ الْكَبِيرِ, both the noun and its adjective end in kasrah. When the noun becomes majrūr, its adjective follows it.')+prose('Can you answer these questions without looking at the translation?')+['أَيْنَ الْكِتَابُ الْقَدِيمُ؟','أَيْنَ الْحَقِيبَةُ؟','أَيْنَ الْقَلَمُ؟'].map(a=>render(a,i)).join('')
 case 21:return prose(text.split(' This construction')[0])+
  rows([['إِضَافَةٌ','iḍāfah · a link between nouns'],['مُضَافٌ','muḍāf · the first noun, here the object'],['مُضَافٌ إِلَيْهِ','muḍāf ilayh · the second noun, here the owner']])+
  prose('In كِتَابُ الطَّالِبِ, كِتَابُ is the muḍāf and الطَّالِبِ is the muḍāf ilayh.')+
  rows([['قَلَمُ الطَّالِبِ','the student’s pen'],['حَقِيبَةُ الطَّالِبِ','the student’s bag']])+
  prose('An iḍāfah can also express a relationship between two things. بَابُ الْبَيْتِ means “the door of the house”.')
 case 22:return prose(text.split(' Compare')[0])+
  rows([['كِتَابُ طَالِبٍ','a student’s book · kitābu ṭālibin'],['كِتَابُ الطَّالِبِ','the student’s book · kitābu ṭ-ṭālibi']])+
  prose(text.slice(text.indexOf('With ال')))
 case 23:{
  const contrast=text.indexOf('In الْبَابُ الْجَدِيدُ')
  return prose(text.slice(0,contrast).trim())+
   rows([['الْبَابُ الْجَدِيدُ','the new door'],['بَابُ الْبَيْتِ','the door of the house']])+
   prose(text.slice(contrast))
 }
 case 24:return prose(text.split(' Look closely')[0])+rows([['فِي حَقِيبَةِ الطَّالِبِ','in the student’s bag']])+prose('The first noun ends in kasrah because it follows فِي. The second ends in kasrah because it is the muḍāf ilayh. A muḍāf can take different endings depending on its position in the sentence.')
 case 25:return prose(text.split(' الطَّالِبَةُ')[0])+
  rows([['الطَّالِبَةُ مُجْتَهِدَةٌ','The female student is hardworking.'],['هِيَ مُجْتَهِدَةٌ','She is hardworking.']])+
  prose('For objects, English uses “it” in both examples below. Arabic uses هُوَ for الْبَابُ and هِيَ for النَّافِذَةُ.')+
  rows([['هُوَ مَفْتُوحٌ','It is open · the door'],['هِيَ مَفْتُوحَةٌ','It is open · the window']])+prose(text.slice(text.indexOf('We call هُوَ')))
 case 26:return prose(text.split(' Look closely')[0])+
  prose('When a pronoun is attached to حَقِيبَةٌ, the tāʾ marbūṭah becomes a regular ت.')+
  rows([['حَقِيبَتُهُ','his bag'],['حَقِيبَتُهَا','her bag']])
 case 27:return prose(text.split(' Compare')[0])+
  rows([['مَكْتَبُهُ','his desk'],['عَلَى مَكْتَبِهِ','on his desk']])+
  prose(text.slice(text.indexOf('The preposition'),text.lastIndexOf(' Compare')))+
  rows([['عَلَى مَكْتَبِهِ','on his desk'],['عَلَى مَكْتَبِهَا','on her desk']])
 case 28:return prose(text.split(' Now compare')[0])+
  rows([['كِتَابُهَا','her book'],['حَقِيبَتُهَا','her bag']])+prose(text.slice(text.indexOf('Although')))
 case 29:return prose(text.split(' Bilal says')[0])+
  rows([['أَنَا مُجْتَهِدٌ','Bilal · I am hardworking.'],['أَنَا مُجْتَهِدَةٌ','Maryam · I am hardworking.']])+
  prose(text.slice(text.indexOf('To say that'),text.indexOf(' Compare')))+
  words([['كِتَابُهُ','his book'],['كِتَابُهَا','her book'],['كِتَابِي','my book']])+
  prose(text.slice(text.indexOf('The same rules'),text.indexOf(' You can now')))+
  rows([['كِتَابِي عَلَى الْمَكْتَبِ','My book is on the desk.']])
 case 30:return prose(text.split(' The same distinction')[0])+
  rows([['أَيْنَ كِتَابُكَ؟','To Bilal · Where is your book?'],['أَيْنَ كِتَابُكِ؟','To Maryam · Where is your book?']])+
  prose(text.slice(text.indexOf('The attached'),text.indexOf(' When Bilal')))+
  rows([['أَيْنَ قَلَمُكَ؟','Where is your pen?'],['قَلَمِي فِي حَقِيبَتِي.','My pen is in my bag.']])+
  prose(text.slice(text.indexOf('The same pen')))
 case 31:return prose(text.split(' For a nearby')[0])+
  '<table class="pointingTable"><thead><tr><th>Gender</th><th>Near · this</th><th>Far · that</th></tr></thead><tbody>'+
  [['Masculine','هَذَا','ذَلِكَ'],['Feminine','هَذِهِ','تِلْكَ']].map(([label,...pair])=>'<tr><th scope="row">'+label+'</th>'+pair.map(w=>'<td>'+render(w)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+
  prose('You can also point out who owns something.')+
  rows([['هَذَا كِتَابِي','This is my book.'],['تِلْكَ حَقِيبَتُكَ','That is your bag.']])+
  prose('How does adding ال to كِتَابٌ change the meaning?')+
  rows([['هَذَا كِتَابٌ','This is a book.'],['هَذَا الْكِتَابُ','this book']])+
  prose(text.slice(text.indexOf('In the first example')))
 case 32:return rows([['أَيْنَ حَقِيبَتُكَ؟','Maryam · Where is your bag?'],['حَقِيبَتِي عَلَى الْمَكْتَبِ الْكَبِيرِ.','Bilal · My bag is on the large desk.']])+
  ('Both are referring to the same bag. '+text.slice(text.indexOf('Maryam calls'))).split('\n\n').map(prose).join('')
 case 33:return prose(text.split('Compare ')[0])+rows([['خَالِدٌ فِي الْغُرْفَةِ','Khalid is in the room.'],['جَلَسَ خَالِدٌ','Khalid sat down.']])
 case 35:return prose(text.split('جَلَسَ الطَّالِبُ.')[0])+rows([['جَلَسَ الطَّالِبُ','The male student sat down.'],['جَلَسَتِ الطَّالِبَةُ','The female student sat down.']])+prose(text.slice(text.indexOf('Why does')))
 case 36:return words([['فَصْلٌ','a classroom'],['كُرْسِيٌّ','a chair']])+prose(text.slice(text.indexOf('After ')))
 case 37:{
  const [sit,open,examples,objects]=text.split('\n\n')
  return prose(sit)+prose(open)+rows(examples.split('\n').map(line=>line.split(/(?<=\.) /,2)))+prose(objects)
 }
 case 38:return text.split('\n\n').map((p,j)=>j===1||j===3?rows(p.split('\n').map(line=>line.split(/(?<=\.) /,2))):prose(p)).join('')
 case 39:{
  const [first,second,comparison]=text.split('\n\n')
  return prose(first)+prose(second)+prose(comparison.split('\n')[0])+rows([['سَاعَدَ الْمُعَلِّمَ الطَّالِبُ','Object first'],['سَاعَدَ الطَّالِبُ الْمُعَلِّمَ','Subject first']])
 }
 case 40:{
  const parts=text.split('\n\n')
  const breakdown=parts.pop().split('\n').map(line=>line.split(' — '))
  const sentence=parts.pop()
  return words([['ثَقِيلٌ','heavy'],['صَعْبٌ','difficult'],['نَادَى','he called'],['حَمَلَ','he carried'],['وَضَعَ','he placed'],['دَرْسٌ','a lesson']])+parts.slice(1).map(prose).join('')+render(sentence,i)+
   '<div class="sentencePairs">'+breakdown.map(([ar,en])=>'<div><div class="ar" lang="ar" dir="rtl">'+ar+'</div><div>'+en+'</div></div>').join('')+'</div>'
 }
 case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:case 58:case 59:case 60:case 61:case 62:case 63:case 64:
  return text.split('\n\n').map(part=>{
   if(i===58&&part.startsWith('### '))return '<h3>'+part.slice(4)+'</h3>'
   if(part==='For later')return (i===53||i===55?'<hr class="laterDivider">':'')+'<h3>For later</h3>'
   if(part==='A note on pronunciation')return '<h3>A note on pronunciation</h3>'
   if(!part.includes(' — '))return prose(part)
   const pairs=part.split('\n').map(line=>line.split(' — '))
   if((i===60||i===61)&&pairs[0].length>=3)return '<table class="pointingTable"><thead><tr><th>Past</th><th>Present</th><th>Imperative</th></tr></thead><tbody>'+pairs.map(([a,b,c,en])=>'<tr><td>'+render(a,i)+'</td><td>'+render(b,i)+'</td><td>'+render(c,i)+(en||'')+'</td></tr>').join('')+'</tbody></table>'
   if(i>=52&&pairs[0].length===3)return '<table class="pointingTable"><thead><tr><th>Singular</th><th>Plural</th><th>Meaning</th></tr></thead><tbody>'+
    pairs.map(([a,b,en])=>'<tr><td>'+render(a,i)+'</td><td>'+render(b,i)+'</td><td>'+en+'</td></tr>').join('')+'</tbody></table>'
   if(pairs[0].length===4)return '<table class="pointingTable"><thead><tr><th>Past</th><th>Present</th></tr></thead><tbody>'+
    pairs.map(([past,a,present,b])=>'<tr><td>'+render(past,i)+a+'</td><td>'+render(present,i)+b+'</td></tr>').join('')+'</tbody></table>'
   if(pairs[0].length===3)return '<table class="pointingTable"><thead><tr><th>Verb</th><th>Meaning</th><th>Subject</th></tr></thead><tbody>'+
    pairs.map(([verb,en,subject])=>'<tr><td>'+render(verb,i)+'</td><td>'+en+'</td><td>'+isolateArabic(subject)+'</td></tr>').join('')+'</tbody></table>'
   return '<div class="sentencePairs">'+pairs.map(([ar,en])=>'<div>'+((i===43||i===47||i===51)&&!sentenceFiles[ar.normalize().replace(/[.؟]$/,'')]?'<div class="ar" lang="ar" dir="rtl">'+ar+'</div>':render(ar,i))+'<div>'+en+'</div></div>').join('')+'</div>'
  }).join('')
 default:return prose(text)
 }
}
