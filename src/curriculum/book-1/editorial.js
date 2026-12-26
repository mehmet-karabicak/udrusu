const sourceLinks={"bayhaqi:4/46":["Al-Bayhaqī · Al-Sunan al-Kubrā 4/46","https://dorar.net/h/DyCzGhlO/osoul"],"ahmad:13301":["Musnad Aḥmad 13301","https://dorar.net/h/eGEvObLL?osoul=1"],"ahmad:24394":["Musnad Aḥmad 24394","https://dorar.net/h/J6fLaULp/osoul"],"37:43–44":["Qur’an 37:43–44","https://quran.com/37/43"]}
function citationFor(ref){
 if(sourceLinks[ref])return sourceLinks[ref]
 if(!/^[a-z]/.test(ref))return ['Qur’an '+ref,'https://quran.com/'+ref.replace(':','/')]
 return [ref.replace('muslim:','Sahih Muslim ').replace('tirmidhi:','Jāmiʿ al-Tirmidhī ').replace('bukhari:','Sahih al-Bukhari '),'https://sunnah.com/'+ref]
}
for(const [n,ref,ar,en,gloss,now,later] of [
 [
  5,
  "50:3",
  "ذَلِكَ رَجْعٌ بَعِيدٌ",
  "“That is a far-fetched return.”",
  "that|a return|far-fetched",
  "The people speaking here doubt that they will be brought back to life. ذَلِكَ points back to that idea. The next word, رَجْعٌ, means “a return”. It is indefinite (nakirah), just like كِتَابٌ in ذَلِكَ كِتَابٌ.",
  "The double vowel mark on رَجْعٌ is a clue. Set 9 explains the difference between “a” and “the”. In Lesson 9 you’ll see why بَعِيدٌ, the description, has a matching ending."
 ],
 [
  6,
  "3:52",
  "مَنْ أَنْصَارِي إِلَى اللَّهِ",
  "“Who will be my helpers in the cause of Allah?”",
  "who|my helpers|towards|Allah",
  "Isa عليه السلام is asking for people to help him. That is why his question opens with مَنْ (“who?”), the same word you use in مَنْ ذَلِكَ؟",
  "The ending ي on أَنْصَارِي means “my”. We’ll practise that ending in Lesson 10. The phrase إِلَى اللَّهِ gives the sense of helping in the cause of Allah here."
 ],
 [
  8,
  "bukhari:401",
  "وَمَا ذَاكَ؟",
  "And what is that?",
  "and what|that",
  "After the prayer, the companions asked whether something had changed in the prayer. The Prophet ﷺ asked this question in reply. They answered by telling him how many units of prayer he had prayed.",
  "The وَ links his question to theirs, just as it links your two questions in this set. مَا means “what”. Here ذَاكَ means “that”, like ذَلِكَ in Set 05. It points back to the change they mentioned. You can keep using ذَلِكَ in the exercises."
 ],
 [
  9,
  "24:35",
  "فِيهَا مِصْبَاحٌۖ الْمِصْبَاحُ فِي زُجَاجَةٍ",
  "In it is a lamp. The lamp is in a glass vessel.",
  "in it|a lamp|the lamp|in|a glass vessel",
  "The first time the lamp appears, it is مِصْبَاحٌ (“a lamp”). This is the indefinite form, nakirah. The next word is الْمِصْبَاحُ (“the lamp”). The article الـ tells us it is the very same lamp. The two words sit side by side, so you can see the tanwīn disappear as the article appears.",
  "زُجَاجَةٍ (“a glass vessel”) is also indefinite. Set 13 explains the two marks beneath it. فِيهَا refers to the niche mentioned earlier in the verse. We’ll learn that form in Lesson 11."
 ],
 [
  11,
  "55:5",
  "الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ",
  "The sun and the moon follow a precise calculation.",
  "the sun|and the moon|by precise calculation",
  "The two examples that give sun and moon letters their names appear together here. In الشَّمْسُ (ash-shamsu), the ش doubles. In وَالْقَمَرُ (wal-qamaru), you hear the ل before ق. The ل is written in both words.",
  "The وَ means “and”. Set 12 explains how it connects to the article. The بِـ in بِحُسْبَانٍ means “by” here. We’ll study attached prepositions later."
 ],
 [
  12,
  "95:1",
  "وَالتِّينِ وَالزَّيْتُونِ",
  "By the fig and the olive.",
  "by the fig|and the olive",
  "Both words start with وَ followed by الـ. The short opening vowel of the article drops out as you join the sounds. Both ت and ز are sun letters, so you hear wat-tīni and waz-zaytūni when reading through.",
  "The second وَ is the “and” you learned in Set 7. The first وَ means “by” because Allah is swearing an oath. We’ll study oaths later."
 ],
 [
  13,
  "37:43–44",
  "فِي جَنَّاتِ النَّعِيمِ عَلَىٰ سُرُرٍ مُتَقَابِلِينَ",
  "In gardens of bliss, on couches facing one another.",
  "in|gardens of|bliss|on|couches|facing one another",
  "Verse 43 begins with فِي (“in”) and places the people in gardens. Verse 44 begins with عَلَىٰ (“on”) and tells us what they are sitting on. Notice the i sound at the end of جَنَّاتِ and the in sound at the end of سُرُرٍ.",
  "جَنَّاتِ and سُرُرٍ are both plural. Their shapes are different because Arabic has several ways of forming plurals. You’ll study those patterns later."
 ],
 [
  15,
  "tirmidhi:3811",
  "مِنْ أَيْنَ أَنْتَ؟ قُلْتُ مِنْ أَهْلِ الْكُوفَةِ",
  "“Where are you from?” I replied, “I’m from the people of Kufa.”",
  "from|where|you (one man)|I replied|from|the people of|Kufa",
  "Abu Hurayrah asked the question. Khaythamah, who is telling the story, introduces his own answer with قُلْتُ (“I replied”). Both the question and the reply begin with مِنْ. The reply gives his place of origin after مِنْ.",
  "The two nouns أَهْلِ الْكُوفَةِ mean “the people of Kufa”. Lesson 5 explains this link. Later you’ll learn how the ending تُ in قُلْتُ tells you who spoke."
 ],
 [
  17,
  "31:11",
  "هَذَا خَلْقُ اللَّهِ",
  "This is Allah’s creation.",
  "this|creation of|Allah",
  "خَلْقُ اللَّهِ works like كِتَابُ بِلَالٍ. The first noun names the thing, and the second tells us whose creation it is. خَلْقُ has a single ḍammah and اللَّهِ ends in kasrah.",
  "Here the first noun means “creation”. Later in the same verse, خَلَقَ means “he created”. We’ll study how related nouns and verbs are formed later."
 ],
 [
  18,
  "bayhaqi:4/46",
  "قَبْرُ مَنْ هَذَا؟ قَالُوا قَبْرُ فُلَانٍ",
  "“Whose grave is this?” They replied, “The grave of so-and-so.”",
  "grave of|whom|this|they replied|grave of|so-and-so",
  "The Prophet ﷺ asked whose grave it was. The reply keeps قَبْرُ (“grave of”) and replaces مَنْ (“whom?”) with فُلَانٍ. The report uses “so-and-so” in place of a person’s name. The final “in” sound belongs to the second part of the ownership phrase.",
  "قَالُوا means “they replied”. It introduces the answer. The short answer is simply قَبْرُ فُلَانٍ. We’ll study verb endings for groups later."
 ],
 [
  28,
  "ahmad:13301",
  "لِمَنْ هَذِهِ",
  "Who does this belong to?",
  "to whom|this (feminine)",
  "The Prophet ﷺ saw a dome made of mud bricks and asked who it belonged to. The word for the dome, قُبَّةٌ, is feminine. That explains هَذِهِ. If he were pointing to a feminine object farther away, you could ask لِمَنْ تِلْكَ؟",
  "The owner’s gender makes no difference to هَذِهِ. The word agrees with the object. Later you’ll see how pointing words change when there is more than one object."
 ],
 [
  30,
  "ahmad:24394",
  "هَذِهِ الدُّنْيَا خَضِرَةٌ حُلْوَةٌ",
  "This worldly life is green and sweet.",
  "this|worldly life|green|sweet",
  "هَذِهِ الدُّنْيَا belongs together as “this worldly life”. The next two words complete the thought by describing it as fresh and appealing. Both descriptions have the feminine ending ة.",
  "English uses “and” here even though there is no وَ between the two descriptions. We’ll look at how Arabic combines descriptions later."
 ],
 [
  31,
  "17:41",
  "فِي هَذَا الْقُرْآنِ",
  "In this Qur’an.",
  "in|this|the Qur’an",
  "Compare فِي هَذَا الْبَيْتِ with فِي هَذَا الْقُرْآنِ. In both phrases هَذَا stays the same. The kasrah that follows from فِي appears on the final letter of the noun.",
  "هَذَا has a fixed form. Other pointing words can change their endings, as you’ll see when we study how to point to two things."
 ],
 [
  36,
  "43:35",
  "وَالْآخِرَةُ عِنْدَ رَبِّكَ لِلْمُتَّقِينَ",
  "And the Hereafter with your Lord is for those mindful of Allah.",
  "and the Hereafter|with|your Lord|for those mindful of Allah",
  "عِنْدَ رَبِّكَ means “with your Lord”. The kasrah beneath the بّ in رَبِّكَ follows عِنْدَ. In لِلْمُتَّقِينَ, the prefix لِـ joins the article. The alif disappears and both lām letters remain.",
  "The كَ at the end of رَبِّكَ means “your”. You’ll practise it in the very next set. The plural ending of الْمُتَّقِينَ comes later."
 ]
]){
 extracts[n-1]=[ref,ar,en,[now,later]]
 meanings[n-1]=gloss.split('|')
}

// Book 1 teaching notes and exercise models, indexed by permanent set and question IDs.
course[0][5]="Where did “is” and “a” go? In this kind of present-tense sentence, Arabic expresses the connection without a separate word for “is”. The double mark ـٌ is called tanwīn. It gives the noun an “un” sound when you keep reading. Here قَلَمٌ means “a pen”. The same pattern works with كِتَابٌ (a book). Both words belong to the masculine group in Arabic. We’ll meet the feminine form of “this” in Lesson 6. A key, مِفْتَاحٌ, works the same way. If someone hands you a key, only the second word changes."
course[0][6][0][2]="Which English sentence matches this Arabic sentence? <bdi dir=\"rtl\" lang=\"ar\">هَذَا كِتَابٌ</bdi>"
course[1][5]="The person asking knows which object they mean, so هَذَا appears in the question and the reply. The answer replaces the request for information with the name of the thing. If you’re looking at a pen, the reply becomes هَذَا قَلَمٌ. If it’s a key, it becomes هَذَا مِفْتَاحٌ. The question stays exactly the same. For a door, بَابٌ, you can answer هَذَا بَابٌ. The word مَا belongs in the question."
course[1][6][3]=["type","Complete the question","Type the missing word in ___ هَذَا؟ to ask “What is this?”","ما",["ما"],"مَا means “what” in this question.","هاقم","مَا"]
course[2][5]="The difference between هَذَا كِتَابٌ and أَهَذَا كِتَابٌ؟ is just that first sound. If the guess is right, نَعَمْ means “yes”. If it’s actually a pen, you could say لَا، هَذَا قَلَمٌ (“No, this is a pen”). A mosque is مَسْجِدٌ, so the same question about a mosque begins أَهَذَا مَسْجِدٌ؟ The question sound أَ is written on the front of the first word, with no space."
course[2][6][3]=["type","Turn it into a question","Type only the first Arabic word of “Is this a book?” Add the question prefix to هَذَا.","أهذا",["أهذا"],"أَ joins the pointing word to form أَهَذَا.","اهأمذ","أَهَذَا"]
course[3][6][2]=["type","Complete the dialogue","The answer is هَذَا طَالِبٌ. Type the word for “who” in ___ هَذَا؟","من",["من"],"Read it as مَنْ. The answer identifies a student.","انمه","مَنْ"]
course[4][5]="The noun doesn’t change when the distance changes. You might first say ذَلِكَ كِتَابٌ about the book across the room. Once you pick it up, هَذَا كِتَابٌ fits the new situation. Both pointing words here go with masculine nouns, including بَيْتٌ (a house) and مِفْتَاحٌ (a key). The small raised alif you may see in ذَٰلِكَ helps you read the long ā. The ordinary spelling is ذلك."
course[4][6][0][2]="Which word points to a masculine object across the room, such as a book?"
course[4][6][1][2]="Which English sentence matches this Arabic sentence? <bdi dir=\"rtl\" lang=\"ar\">ذَلِكَ مَسْجِدٌ</bdi>"
course[4][6][3]=["type","Complete the sentence","Say “That is a pen.” Fill in ___ قَلَمٌ.","ذلك",["ذلك"],"Write ذَلِكَ without an extra alif.","كلذه","ذَلِكَ"]
course[5][6][3]=["type","Check a guess","Type the first word of “Is that a student?” Include the question prefix.","أذلك",["أذلك"],"Attach أَ to ذَلِكَ to get أَذَلِكَ.","لكذأه","أَذَلِكَ"]
course[6][6][2]=["type","Join two words","Write “and this” as one Arabic word.","وهذا",["وهذا"],"Put وَ directly before هَذَا.","هاوذل","وَهَذَا"]
course[6][6][4][2]="Which English sentence matches this Arabic sentence? <bdi dir=\"rtl\" lang=\"ar\">ذَلِكَ بَابٌ وَهَذَا مِفْتَاحٌ</bdi>"
course[7][6][2]=["type","Fill the gap","Ask “And who is that?” Complete ___ ذَلِكَ؟","ومن",["ومن"],"وَ plus مَنْ gives وَمَنْ.","نامو","وَمَنْ"]
course[8][5]="There’s a change at the other end, too. In the form shown here, كِتَابٌ (kitābun) becomes الْكِتَابُ (al-kitābu). The final n sound disappears. The same happens with قَلَمٌ and الْقَلَمُ. Later in Lesson 4 you’ll see why that last short vowel can change even when the article stays. The same change turns كُرْسِيٌّ (“a chair”) into الْكُرْسِيُّ (“the chair”). The doubled y sound belongs to the noun and stays in both forms."
course[8][6][2]=["type","Add the article","Type “the house” from بَيْتٌ.","البيت",["البيت"],"الْبَيْتُ is written as one word.","لباتيم","الْبَيْتُ"]
course[8][6][5]=["type","Try a new noun","A chair is كُرْسِيٌّ. Type “the chair”.","الكرسي",["الكرسي"],"الْكُرْسِيُّ follows the same pattern.","كاسيبلر","الْكُرْسِيُّ"]
course[9][6][0][2]="Which English sentence matches this Arabic sentence? <bdi dir=\"rtl\" lang=\"ar\">الْبَابُ مُغْلَقٌ</bdi>"
course[10][5]="Before ق you can hear the l in al-qamaru. Before ش the l sound blends into the next consonant, giving ash-shamsu. The small ّ called a shaddah marks the doubled sh. The sun letters are ت ث د ذ ر ز س ش ص ض ط ظ ل ن. The others are moon letters. In a vowelled text, the shaddah often gives you the answer before you know the list by heart. Two more examples are الدَّرْسُ (ad-darsu, “the lesson”) and النَّجْمُ (an-najmu, “the star”). Both د and ن are sun letters."
course[11][6][1]=["type","Keep the alif","Write “and the book” by joining وَ and الْكِتَابُ.","والكتاب",["والكتاب"],"وَالْكِتَابُ keeps the alif in writing.","كبواتلم","وَالْكِتَابُ"]
course[12][5]="The subject الْقَلَمُ ends in u, the nominative form (مَرْفُوع). The desk follows a preposition, so الْمَكْتَبِ ends in i, the genitive form (مَجْرُور). فِي (“in”) has the same effect. We say فِي الْبَيْتِ (fil-bayti) for “in the house” and فِي بَيْتٍ for “in a house”. The latter keeps two marks, now below the letter. A bag is حَقِيبَةٌ. In فِي الْحَقِيبَةِ (“in the bag”), the final ة sounds like t before the i ending. We’ll look more closely at ة in Lesson 6."
course[13][6][2]=["type","Replace the noun","Type the Arabic pronoun for “it” when referring to كِتَابٌ, a masculine noun.","هو",["هو"],"هُوَ can mean he or it. The noun tells you which translation fits.","يهوا","هُوَ"]
course[14][5]="Any speaker can reply with أَنَا (“I”). Before الـ, مِنْ becomes مِنَ to help connect the words. Each of the three country names here takes the same i ending you learned after فِي. For example, الْيَابَانُ (Japan) becomes مِنَ الْيَابَانِ (from Japan). الْهِنْدُ is India and الصِّينُ is China. Other forms of “you” come later."
course[14][6][1]=["type","Introduce yourself","Type only the Arabic word for “I”.","أنا",["أنا"],"أَنَا works for any speaker.","انأته","أَنَا"]
course[16][5]="The first noun, called the muḍāf (مُضَاف), takes neither the article nor tanwīn in this pattern. كِتَابٌ becomes كِتَابُ. The second noun, called the muḍāf ilayhi (مُضَاف إِلَيْهِ), is genitive. That’s the case you met after فِي. Here بِلَالٌ becomes بِلَالٍ. You’ll see the same pattern with دَفْتَرٌ (notebook) in the practice."
course[17][6][1]=["type","Ask about the owner","Type the Arabic word for “whose” in the question “Whose book is this?”","من",["من"],"مَنْ stays unchanged in this position.","نهما","مَنْ"]
course[19][5]="اِسْمٌ means “name” and اِبْنٌ means “son”. Both begin with the joining sound from Set 12. The i is audible when you start with the noun. In مَا اسْمُ the words flow together as masmu, with a short a before the s. In وَابْنُ you hear wabnu. In both examples the alif remains in writing."
course[19][6][1]=["type","Address someone","Type the two-letter word that you put before Bilal’s name when calling him.","يا",["يا"],"يَا introduces the person addressed.","ايبن","يَا"]
course[20][6][1]=["type","Write the pointing word","Type the feminine form of “this”.","هذه",["هذه"],"هَذِهِ ends in ه.","ههاذا","هَذِهِ"]
course[21][5]="A male teacher is مُعَلِّمٌ and a female teacher is مُعَلِّمَةٌ. You can hear the t of ة in connected reading, where مُعَلِّمَةٌ ends in the sound atun. At a pause you usually hear ah. The same change gives طَبِيبَةٌ (female doctor) and مُهَنْدِسَةٌ (female engineer)."
course[21][6][1]=["type","Change the ending","Type the feminine form of طَالِبٌ.","طالبة",["طالبة"],"The final letter is ة with two dots.","بلطاةه","طَالِبَةٌ"]
course[23][5]="لِبِلَالٍ means “for Bilal” or “belongs to Bilal”. The attached لِـ puts the name in the genitive. Here you hear the ending in, just as in كِتَابُ بِلَالٍ. Before الـ, the article’s written alif drops. That gives لِلْمُعَلِّمِ for “for the teacher”. You can now distinguish كِتَابُ بِلَالٍ (“Bilal’s book”) from الْكِتَابُ لِبِلَالٍ (“The book belongs to Bilal”)."
course[23][6][3]=["type","Join the article","Type “for the student” using لِـ and الطَّالِبِ.","للطالب",["للطالب"],"لِلطَّالِبِ drops the alif of the article. Keep both lām letters.","لاطب","لِلطَّالِبِ"]
course[24][6][2]=["type","Change the distance","Replace هَذِهِ with the word for “that” in هَذِهِ سَاعَةٌ. Type only the replacement.","تلك",["تلك"],"تِلْكَ keeps the feminine gender and changes the distance.","كلتذ","تِلْكَ"]
course[25][6][3]=["type","Ask about identity","You point to a distant woman. Type the word for “who” in ___ تِلْكَ؟","من",["من"],"مَنْ stays the same for men and women.","نامت","مَنْ"]
course[28][6][2]=["type","Change the meaning","Change هَذَا بَيْتٌ into “this house”. Type only the second word, including the article.","البيت",["البيت"],"هَذَا الْبَيْتُ points to a particular house.","بتالي","الْبَيْتُ"]
course[31][5]="جَلَسَ means “he sat”. Here Bilal is the person who sat down. The word أَمَامَ (“in front of”) links the location to the teacher. That link puts الْمُعَلِّمِ in the genitive, just as تَحْتَ did in Set 19. If someone asks أَيْنَ جَلَسَ بِلَالٌ؟, a short answer such as خَلْفَ الطَّالِبِ (“behind the student”) gives the location. A garden, حَدِيقَةٌ, can also serve as a reference point."
course[31][6][2]=["type","Ask where","Type the first word of “Where did Bilal sit?” in Arabic.","أين",["أين"],"أَيْنَ asks for a location. جَلَسَ already places the action in the past.","نهأي","أَيْنَ"]
course[32][5]="Both words here end in the same “un” sound. The adjective also follows the gender of its noun. A new bag is حَقِيبَةٌ جَدِيدَةٌ. The ending ة belongs on both words in this example. For “an old book”, the adjective is قَدِيمٌ. The feminine form is قَدِيمَةٌ. A small change can turn that phrase into a sentence. Compare كِتَابٌ جَدِيدٌ (“a new book”) with الْكِتَابُ جَدِيدٌ (“the book is new”). The next set explains what happens when both words have the article."
course[32][6][4]=["type","Write one word","How do you write the feminine form of جَدِيدٌ (“new”)?","جديدة",["جديدة"],"The final letter is ة.","يدجةه","جَدِيدَةٌ"]
course[34][6][4]=["type","Write one word","Which Arabic word means “there”, as opposed to هُنَا (“here”)?","هناك",["هناك"],"هُنَاكَ points farther away.","انكهت","هُنَاكَ"]
course[35][6][2]=["type","Write one word","How would you write “for the headmaster” by joining لِـ to الْمُدِيرُ?","للمدير",["للمدير"],"لِلْمُدِيرِ has two lām letters and no alif.","رلدميا","لِلْمُدِيرِ"]
course[36][6][3]=["type","Write one word","How do you write “his pen” as one word?","قلمه",["قلمه"],"قَلَمُهُ ends with هُ.","هاملقي","قَلَمُهُ"]
course[37][6][1]=["type","Write one word","How do you write “my father” as one word?","أبي",["أبي"],"With “my”, أَبِي has no extra و.","بيوأخ","أَبِي"]
course[38][6][4]=["type","Write one word","How would you change لَهُ (“for him”) to “for her”?","لها",["لها"],"لَهَا ends in هَا.","هكالي","لَهَا"]
course[39][5]="مَعَ means “with” in the sense of accompanying someone. In مَعَ بِلَالٍ the name takes the genitive ending in. Compare this with عِنْدَ بِلَالٍ, “at Bilal’s place”. The هُ of مَعَهُ takes the place of Bilal’s name. الْيَوْمَ means “today”. A name like حَمْزَةُ belongs to a man but ends in ة and has no tanwīn. You may also see بِـ meaning “in” before a place, as in بِالْمَدِينَةِ (“in Madinah”). Like فِي, it gives this noun an i ending."
course[40][6][2]=["type","Write one word","How do you write “in it” when “it” refers to a book?","فيه",["فيه"],"فِي and the ending هِ are written together.","هفياب","فِيهِ"]
course[41][5]="The ending هَا tells us about the room. It stays the same whether the person inside is your brother or your mother, أُمِّي. The same idea works for objects. A bag is حَقِيبَةٌ, so “There is a pen in it” is فِيهَا قَلَمٌ. مَعَهَا means “with her”. The contrast is easier to hear with the same person in two places. For “my brother is in it”, a house gives فِيهِ أَخِي and a room gives فِيهَا أَخِي."
course[41][6][1][2]="Your mother is in the house. In “She is in it”, which Arabic noun does “it” refer to?"
course[41][6][3]=["type","Write one word","A room was just mentioned. How would you write “in it”?","فيها",["فيها"],"The final ا distinguishes فِيهَا from فِيهِ.","اهفيم","فِيهَا"]
course[42][6][4]=["type","Write one word","How do you write the single verb meaning “I love”?","أحب",["أحب"],"The full form is أُحِبُّ.","بحأت","أُحِبُّ"]
course[43][6][4]=["type","Write one word","How do you write “my sister” without the connector “and”?","أختي",["أختي"],"أُخْتٌ becomes أُخْتِي.","خأيتو","أُخْتِي"]
course[43][6][5][5]="The prefix وَ attaches to أُخْتِي, the second family member in the list."
course[45][5]="Usually هَذَا كِتَابُكِ is enough. If two people have mixed up their books, adding أَنْتِ emphasizes whose book it is. The same ending appears in كَيْفَ حَالُكِ؟ (“How are you?”). A natural reply is أَنَا بِخَيْرٍ (“I’m well”). The book determines هَذَا. The listener determines the last vowel of كِتَابُكَ or كِتَابُكِ. Without vowel marks, both spellings look like كتابك."
course[46][5]="When you name Maryam, the verb keeps its تْ. Compare ذَهَبْتُ (“I went”) with ذَهَبَتْ (“she went”). In the second form the بَ has a vowel. Before the article in connected speech, ذَهَبَتِ الْبِنْتُ (“the girl went”) has a short linking i to make the words easier to say. The word الْجَامِعَةُ means “the university”. After إِلَى it becomes الْجَامِعَةِ, just like الْمَدْرَسَةِ."
course[47][5]="The words الَّتِي عَلَى الْمَكْتَبِ tell you which watch. The last word tells you who owns it. With a person, الطَّالِبَةُ الَّتِي جَلَسَتْ هُنَا means “the female student who sat here”. The تْ in جَلَسَتْ works just like the one in ذَهَبَتْ. In لِمَرْيَمَ, the name Maryam has a special a ending after لِـ. Lessons 22 and 23 explain why the name has this ending."
course[47][6][3][2]="Which relative pronoun means “that” in “the book that is on the desk”? The word for “the book” is الْكِتَابُ."
course[47][6][4]=["type","Write one word","Write the feminine singular counterpart of الَّذِي.","التي",["التي"],"الَّتِي contains a single written ل with a shaddah.","يتالذ","الَّتِي"]
course[48][5]="In the noun phrases here, the masculine sound plural ends in ـُونَ (ūna). For the feminine plural, the round ة of مُعَلِّمَةٌ gives way to اتٌ (ātun). The description changes too. Compare مُعَلِّمٌ مُسْلِمٌ, “a Muslim teacher”, with مُعَلِّمُونَ مُسْلِمُونَ, “Muslim teachers”. A group of female Muslim teachers is مُعَلِّمَاتٌ مُسْلِمَاتٌ."
course[48][6][2]=["type","Write one word","How would you write the plural of مُسْلِمَةٌ for a group of Muslim women?","مسلمات",["مسلمات"],"مُسْلِمَاتٌ ends in ات.","تمالسوة","مُسْلِمَاتٌ"]
course[49][5]="هَؤُلَاءِ points to people nearby. أُولَئِكَ points to people farther away, and its written و is silent. Both work for men and women. Female students are طَالِبَاتٌ, so “Those are new female students” is أُولَئِكَ طَالِبَاتٌ جُدُدٌ. You may also encounter طَالِبَاتٌ جَدِيدَاتٌ. Here we use جُدُدٌ with both groups. Another common pair is رَجُلٌ and رِجَالٌ, “man” and “men”."
course[49][6][3]=["type","Write one word","How do you write the broken plural of رَجُلٌ (“man”)?","رجال",["رجال"],"The plural is رِجَالٌ.","لجاروم","رِجَالٌ"]
course[50][6][2]=["type","Write one word","Write “they went” for a group of men. Include the silent letter.","ذهبوا",["ذهبوا"],"ذَهَبُوا ends in وا.","ابوهذن","ذَهَبُوا"]
course[51][6][3]=["type","Write one word","Write “they went” for a group of women.","ذهبن",["ذهبن"],"ذَهَبْنَ ends in ن with a short vowel.","نذوهبا","ذَهَبْنَ"]
course[52][6][3]=["type","Write one word","Write “our house” as one word.","بيتنا",["بيتنا"],"The ending نَا means “our”.","انبيتك","بَيْتُنَا"]
course[53][6][1]=["type","Write one word","A group including you went somewhere. Write the single verb “we went”.","ذهبنا",["ذهبنا"],"The final alif lengthens the vowel.","هبذانت","ذَهَبْنَا"]
course[55][5]="The role of أَيّ decides its vowel. As the subject in أَيُّ طَالِبٍ خَرَجَ؟ (“Which student went out?”), it takes u. After فِي or مِنْ it takes i. A country is بَلَدٌ, so “from which country?” is مِنْ أَيِّ بَلَدٍ؟ As the object in أَيَّ لُغَةٍ تُحِبُّ؟ (“Which language do you love?”), it takes a. In these three examples the noun after أَيّ is genitive and ends in the sound in. Names need special care in replies. Many non-Arabic names, such as إِبْرَاهِيمُ and بَاكِسْتَانُ, have no tanwīn. After مِنْ you hear مِنْ بَاكِسْتَانَ. Short names like نُوحٌ and لُوطٌ keep tanwīn. We’ll explore this family of endings later."
course[56][6][3]=["type","Write one word","How do you write “you (addressing several women)” in Arabic?","أنتن",["أنتن"],"أَنْتُنَّ means “you (addressing several women)”.","بأهاتن","أَنْتُنَّ"]
course[56][6][5][5]="مَنْ asks who the listeners are. The doubled ن in أَنْتُنَّ helps you distinguish the group from one woman, أَنْتِ."
course[57][2]="When you speak to several women, “your” is expressed by attaching كُنَّ to the noun. Compare the k in كُنَّ with the t in أَنْتُنَّ. Adding كُنَّ to بَيْت gives بَيْتُكُنَّ. The house can be singular even though several people own it."
course[57][6][2]=["type","Write one word","How do you write “your house (to several women)” in Arabic?","بيتكن",["بيتكن"],"بَيْتُكُنَّ means “your house (to several women)”.","بهياكتن","بَيْتُكُنَّ"]
course[58][6][3]=["type","Write one word","How do you write “you went (several women)” in Arabic?","ذهبتن",["ذهبتن"],"ذَهَبْتُنَّ means “you went (several women)”.","بذهماتن","ذَهَبْتُنَّ"]
course[59][5]="الْأَذَانُ is the call to prayer. الصَّلَاةُ means “the prayer”. After قَبْلَ and بَعْدَ, the nouns naming the events are genitive. That explains the kasrah on الْأَذَانِ and الصَّلَاةِ. رَجَعَ means “he returned”. The same تُ you know from ذَهَبْتُ gives رَجَعْتُ, “I returned”. The وَ in وَرَجَعْتُ joins the actions."
course[59][6][2]=["type","Write one word","How do you write “I returned” in Arabic?","رجعت",["رجعت"],"رَجَعْتُ means “I returned”.","بهرجعت","رَجَعْتُ"]
course[60][6][3]=["type","Write one word","How do you write “books” in Arabic?","كتب",["كتب"],"كُتُبٌ means “books”.","بهماكت","كُتُبٌ"]
course[61][6][2]=["type","Write one word","How do you write “pens” in Arabic?","أقلام",["أقلام"],"أَقْلَامٌ means “pens”.","بألقمات","أَقْلَامٌ"]
course[61][6][3][5]="أَقْلَامٌ names several objects. The description جَدِيدَةٌ is feminine singular and has no article because it tells us something new about the pens."
course[62][5]="Compare the students in هُمْ فِي الْمَدْرَسَةِ. هُمْ refers to the male students. هِيَ can refer to a single woman, a single feminine object or a nonhuman plural. The previous sentence tells you which meaning fits. One bag is حَقِيبَةٌ and several bags are حَقَائِبُ. Both can be referred to with هِيَ. You’ll see why this plural has just one final vowel in Lesson 22."
course[62][6][3]=["type","Write one word","How do you write “bags” in Arabic?","حقائب",["حقائب"],"حَقَائِبُ means “bags”.","حبئهقات","حَقَائِبُ"]
course[63][6][2]=["type","Write one word","How do you write “dogs” in Arabic?","كلاب",["كلاب"],"كِلَابٌ means “dogs”.","بلهاكت","كِلَابٌ"]
course[63][6][3][5]="The dogs are a nonhuman plural. With الْكِلَابُ first, خَرَجَتْ has the same ending as a verb about one feminine subject."
course[64][6][0][2]="In تِلْكَ حَمِيرٌ, what happens if you use the other plural حُمْرٌ?"
course[64][6][0][3][0]="The pointing word stays the same."
course[64][6][0][3][1]="The pointing word becomes هَؤُلَاءِ."
course[64][6][0][3][2]="The pointing word becomes ذَلِكَ."
course[64][6][3]=["type","Write one word","How do you write “donkeys (the longer plural)” in Arabic?","حمير",["حمير"],"حَمِيرٌ means “donkeys (the longer plural)”.","حبيمرت","حَمِيرٌ"]
course[65][6][2]=["type","Write one word","How do you write “gardens” in Arabic?","حدائق",["حدائق"],"حَدَائِقُ means “gardens”.","حبئقادت","حَدَائِقُ"]
course[66][6][3]=["type","Write one word","How do you write “keys” in Arabic?","مفاتيح",["مفاتيح"],"مَفَاتِيحُ means “keys”.","حبهيماتف","مَفَاتِيحُ"]
course[67][2]="A passage can switch from people to objects in a few words. طُلَّابٌ means students. دَرَّاجَاتٌ means bicycles, the plural of دَرَّاجَةٌ. The two location phrases tell you who is inside and what is outside. The ending on the word for bicycles tells you who owns them."
course[67][6][1][2]="The male students have parked their bicycles outside. In دَرَّاجَاتُهُمْ أَمَامَ الْمَسْجِدِ, who does هُمْ refer to?"
course[67][6][2]=["type","Write one word","How do you write “bicycles” in Arabic?","دراجات",["دراجات"],"دَرَّاجَاتٌ means “bicycles”.","بهرجادت","دَرَّاجَاتٌ"]
course[67][6][3][5]="الطُّلَّابُ identifies the students. فِي introduces the place, so الْمَسْجِدِ ends in kasrah."
course[68][5]="A feminine noun ending in ة opens that letter into ت before انِ, so سَاعَةٌ becomes سَاعَتَانِ. The dual of أَخٌ is أَخَوَانِ. You’ll also meet a different ending for pairs after prepositions later. In عِنْدِي قَلَمَانِ (“I have two pens”), the ending replaces the tanwīn of قَلَمٌ. After a preposition the pair would end in ـَيْنِ, as in فِي كِتَابَيْنِ (“in two books”)."
course[68][6][3]=["type","Write one word","How do you write “two books” in Arabic?","كتابان",["كتابان"],"كِتَابَانِ means “two books”.","بهماكتن","كِتَابَانِ"]
course[69][6][2]=["type","Write one word","How do you write “these two (feminine)” in Arabic?","هاتان",["هاتان"],"هَاتَانِ means “these two (feminine)”.","بهماتن","هَاتَانِ"]
course[70][6][3]=["type","Write one word","How do you write “they (exactly two)” in Arabic?","هما",["هما"],"هُمَا means “they (exactly two)”.","بهماوت","هُمَا"]
course[71][6][2]=["type","Write one word","How do you write “how many” in Arabic?","كم",["كم"],"كَمْ means “how many”.","بهماكت","كَمْ"]
course[72][5]="For three through ten the number comes first. It forms an iḍāfah with a plural noun. That is why ثَلَاثَةُ has no tanwīn and كُتُبٍ ends in two marks below. To choose the number form, think of one item. كِتَابٌ is masculine, so “three” takes ة even though the word you actually say after it is plural."
course[72][6][3]=["type","Write one word","How do you write “three (counting masculine nouns)” in Arabic?","ثلاثة",["ثلاثة"],"ثَلَاثَةُ means “three (counting masculine nouns)”.","بلثةات","ثَلَاثَةُ"]
course[73][6][2]=["type","Write one word","How do you write “five (counting masculine nouns)” in Arabic?","خمسة",["خمسة"],"خَمْسَةُ means “five (counting masculine nouns)”.","بسخةمت","خَمْسَةُ"]
course[73][6][3][5]="One book is كِتَابٌ, a masculine noun. That gives أَرْبَعَةُ with ة, followed by the genitive plural كُتُبٍ."
course[74][2]="يَوْمٌ means a day and أَيَّامٌ means days. سَبْعَةُ means seven and ثَمَانِيَةُ means eight when you count days. What matters when counting is that the singular is masculine."
course[74][6][3]=["type","Write one word","How do you write “eight (counting masculine nouns)” in Arabic?","ثمانية",["ثمانية"],"ثَمَانِيَةُ means “eight (counting masculine nouns)”.","بثةيماتن","ثَمَانِيَةُ"]
course[75][6][2]=["type","Write one word","How do you write “nine (counting masculine nouns)” in Arabic?","تسعة",["تسعة"],"تِسْعَةُ means “nine (counting masculine nouns)”.","بهسةعت","تِسْعَةُ"]
course[76][6][3]=["type","Write one word","How do you write “one (feminine)” in Arabic?","واحدة",["واحدة"],"وَاحِدَةٌ means “one (feminine)”.","حبةاودت","وَاحِدَةٌ"]
course[77][2]="Three books is ثَلَاثَةُ كُتُبٍ. For three hours, the singular سَاعَةٌ is feminine. The number loses its ة and becomes ثَلَاثُ. The same change gives أَرْبَعُ for four. We’ll practise first with regular plurals such as سَاعَاتٌ, “watches” or “hours”."
course[77][6][2]=["type","Write one word","How do you write “three (counting feminine nouns)” in Arabic?","ثلاث",["ثلاث"],"ثَلَاثُ means “three (counting feminine nouns)”.","بلثهات","ثَلَاثُ"]
course[78][5]="Compare ثَمَانِيَةُ أَقْلَامٍ with ثَمَانِي سَاعَاتٍ. When counting a noun whose singular is feminine, the ي stays in the link. It gives the long ī at the end of ثَمَانِي. We’ll leave the forms used when eight stands alone for later."
course[78][6][3]=["type","Write one word","How do you write “eight (before a feminine counted noun)” in Arabic?","ثماني",["ثماني"],"ثَمَانِي means “eight (before a feminine counted noun)”.","بثيماتن","ثَمَانِي"]
course[78][6][5][5]="One car is سَيَّارَةٌ. Its gender gives سَبْعُ without ة. The plural سَيَّارَاتٍ follows in the genitive."
course[79][6][2]=["type","Write one word","How do you write “ten (counting feminine nouns)” in Arabic?","عشر",["عشر"],"عَشْرُ means “ten (counting feminine nouns)”.","بهرعشت","عَشْرُ"]
course[80][6][3]=["type","Write one word","How do you write “Asia” in Arabic?","آسيا",["آسيا"],"آسِيَا means “Asia”.","بسياآت","آسِيَا"]
course[81][5]="صَغِيرٌ means small. Both rooms are masculine in Arabic. The speaker has just introduced the spacious room, so it is the natural reading of فِيهِ. The pronoun alone cannot tell the two rooms apart. The first room’s student count is never given."
course[81][6][2]=["type","Write one word","How do you write “spacious (masculine)” in Arabic?","واسع",["واسع"],"وَاسِعٌ means “spacious (masculine)”.","بساوعت","وَاسِعٌ"]
course[81][6][4][2]="Which room does فِيهِ most naturally refer to as the passage continues? <bdi dir=\"rtl\" lang=\"ar\">هَذَا الْفَصْلُ صَغِيرٌ. ذَاكَ الْفَصْلُ وَاسِعٌ. فِيهِ سِتَّةُ طُلَّابٍ</bdi>"
course[82][6][3]=["type","Write one word","How do you write “colour” in Arabic?","لون",["لون"],"لَوْنٌ means “colour”.","بلهوتن","لَوْنٌ"]
course[83][6][2]=["type","Write one word","How do you write “we love him” in Arabic?","نحبه",["نحبه"],"نُحِبُّهُ means “we love him”.","حبهاتن","نُحِبُّهُ"]
course[84][6][3]=["type","Write one word","How do you write “Ahmad (name)” in Arabic?","أحمد",["أحمد"],"أَحْمَدُ means “Ahmad (name)”.","حبأمدت","أَحْمَدُ"]
course[85][5]="A short name such as نُوحٌ can retain tanwīn. The middle letter carries no short vowel, and the name has only three letters. In the examples here, the names are subjects, so the contrast is between a single u and the sound un."
course[85][6][2]=["type","Write one word","How do you write “Uthman (name)” in Arabic?","عثمان",["عثمان"],"عُثْمَانُ means “Uthman (name)”.","بثماعتن","عُثْمَانُ"]
course[85][6][3][5]="حَمْزَةُ is the subject of رَجَعَ. This male name ends in ة and takes a single ḍammah here."
course[86][6][3]=["type","Write one word","How do you write “thirsty (masculine)” in Arabic?","عطشان",["عطشان"],"عَطْشَانُ means “thirsty (masculine)”.","طباعشتن","عَطْشَانُ"]
course[87][5]="Two more examples are أَصْدِقَاءُ (“friends”) and زُمَلَاءُ (“classmates”). Their shapes differ, but neither takes tanwīn. Compare the ordinary plural كُتُبٌ. The ending belongs to a particular pattern, so it helps to learn each plural with its vowels."
course[87][6][2]=["type","Write one word","How do you write “mosques” in Arabic?","مساجد",["مساجد"],"مَسَاجِدُ means “mosques”.","بسمجادت","مَسَاجِدُ"]
course[87][6][3][5]="تِلْكَ points to several distant buildings. فَنَادِقُ takes one ḍammah, like مَسَاجِدُ."
course[88][5]="The final a on أَحْمَدَ is the sign of the genitive here. In إِلَى مَرْيَمَ (“to Maryam”), the same rule applies. You can now explain مِنْ بَاكِسْتَانَ from Lesson 14. The preposition is the clue to the case. Compare the sounds in مِنْ بِلَالٍ (min Bilālin) and مِنْ أَحْمَدَ (min Aḥmada). Both names answer the same question, “from whom?”"
course[88][6][3]=["type","Write one word","How do you write “Maryam (name)” in Arabic?","مريم",["مريم"],"مَرْيَمُ means “Maryam (name)”.","بهيمرت","مَرْيَمُ"]
course[88][6][5][5]="مِنْ makes the name genitive. Because أَحْمَدُ is a diptote, the genitive ending here is a single fatḥah."
course[89][6][2]=["type","Write one word","How do you write “Bilal (name)” in Arabic?","بلال",["بلال"],"بِلَالٌ means “Bilal (name)”.","بلهمات","بِلَالٌ"]
course[89][6][3][5]="The key belongs to the house, and the house belongs to Uthman. The two links give بَيْتِ a kasrah and عُثْمَانَ a fatḥah."
course[90][5]="مَدِينَةٌ means city. Here مَسَاجِدِ follows فِي and also begins “the mosques of the city”. This second job explains the kasrah. In كِتَابُ أَحْمَدَ the name only ends the link, so its fatḥah stays. A quick check is to ask what comes after مَسَاجِد. In فِي مَسَاجِدَ the phrase ends there. In فِي مَسَاجِدِ الْمَدِينَةِ the city completes the link."
course[90][6][3]=["type","Write one word","How do you write “city” in Arabic?","مدينة",["مدينة"],"مَدِينَةٌ means “city”.","بةيمدتن","مَدِينَةٌ"]
course[90][6][5][5]="فِي makes مَسَاجِدِ genitive. The link to الْمَدِينَةِ explains why the plural now takes kasrah."
course[91][6][2]=["type","Write one word","How do you write “classmate (male)” in Arabic?","زميل",["زميل"],"زَمِيلٌ means “classmate (male)”.","زبليمت","زَمِيلٌ"]
course[91][6][3][5]="مَسْجِدٌ is masculine, so three takes ة. The counted plural is genitive, and the diptote مَسَاجِدَ shows that case with fatḥah."
course[91][6][5][5]="حَقِيبَةٌ is feminine, so three loses ة. The counted plural حَقَائِبَ is a diptote and takes fatḥah in the genitive."
extracts[58][1]="قَالَ مَا خَطْبُكُنَّ إِذْ رَاوَدْتُنَّ يُوسُفَ عَنْ نَفْسِهِ"
extracts[58][2]="He asked, “What was your intention when you tried to seduce Yusuf?”"
extracts[58][3][0]="The king is speaking directly to several women. In رَاوَدْتُنَّ, the ending تُنَّ tells you who did the action. It works just like the ending in ذَهَبْتُنَّ."
extracts[58][3][1]="The earlier word خَطْبُكُنَّ means “your affair”. A noun takes كُنَّ for these listeners. The expression رَاوَدَ عَنْ نَفْسِهِ is understood as a whole. You only need to recognize the two endings here."
extracts[61][0]="2:80"
extracts[61][1]="أَيَّامًا مَعْدُودَةً"
extracts[61][2]="A limited number of days."
extracts[61][3][0]="أَيَّامًا means “days”. The description مَعْدُودَةً is feminine singular, just like جَدِيدَةٌ in الْأَقْلَامُ جَدِيدَةٌ. The ة is the clue even though the case endings differ."
extracts[61][3][1]="These words describe a length of time. Both are accusative here. Later you’ll also see feminine plural descriptions in classical Arabic, as in أَشْهُرٌ مَعْلُومَاتٌ (Qur’an 2:197)."
meanings[58]=["he said","what","your affair","when","you women tried to seduce","Yusuf","from","himself"]
meanings[61]=["days","numbered, limited"]
// Preserve word boundaries. Short vowels may be omitted, but ones entered must fit.
