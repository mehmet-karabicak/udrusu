course.push(
["In or on?","Describe a location and notice the noun ending.","Arabic can show the job of a noun through its last vowel. In الْمَكْتَبُ جَدِيدٌ (“The desk is new”), the desk is the subject. In the example below it tells us where the pen is. The word عَلَى (“on”) introduces that location.","الْقَلَمُ عَلَى الْمَكْتَبِ","The pen is on the desk.","The subject الْقَلَمُ ends in u, the nominative form (مَرْفُوع). The desk follows a preposition, so الْمَكْتَبِ ends in i, the genitive form (مَجْرُور). فِي (“in”) has the same effect. We say فِي الْبَيْتِ (fil-bayti) for “in the house” and فِي بَيْتٍ for “in a house”. The latter keeps two marks, now below the letter.",[
choose('Choose the location','The key is inside the house. Which phrase means “in the house”?','عَلَى الْبَيْتِ|فِي الْبَيْتِ|الْبَيْتُ',1,'فِي tells us the key is inside.'),
['pick','Find the preposition','Select the word meaning “on” in “The book is on the desk.”','الْكِتَابُ عَلَى الْمَكْتَبِ',[1],'عَلَى links the book to its location.'],
choose('Choose the final vowel','Which form of الْمَسْجِدُ belongs directly after فِي?','الْمَسْجِدُ|الْمَسْجِدٌ|الْمَسْجِدِ',2,'After فِي, the final vowel moves below د.'),
choose('Keep the double ending','Which phrase means “in a house” without the definite article?','فِي بَيْتٍ|فِي بَيْتٌ|فِي الْبَيْتِ',0,'بَيْتٌ changes to بَيْتٍ after فِي. The two marks stay together.'),
build('“The key is on the desk.”','الْمِفْتَاحُ عَلَى الْمَكْتَبِ','فِي','The key is the subject. The desk follows عَلَى.'),
build('<span class="context">A bag is حَقِيبَةٌ.</span>“The book is in the bag.”','الْكِتَابُ فِي الْحَقِيبَةِ','الْحَقِيبَةُ','After فِي choose الْحَقِيبَةِ with a final i sound.')
]],
["Where is it?","Ask where someone or something is and reply with a pronoun.","أَيْنَ means “where?” Once you’ve asked about a particular bag, there’s no need to repeat its name in the reply. English uses “it”. Arabic gives you two choices, depending on the gender of the noun.","أَيْنَ الْحَقِيبَةُ؟　 هِيَ عَلَى الْمَكْتَبِ.","Where is the bag? It is on the desk.","We use هُوَ for a male student or a masculine noun like كِتَابٌ (book). We use هِيَ for a female student (طَالِبَةٌ) or a feminine noun like حَقِيبَةٌ (bag) or سَاعَةٌ (watch). These short words are called pronouns. The ة at the end is often a clue to feminine gender. Lesson 6 will introduce some exceptions.",[
choose('Ask for a location','Which question asks “Where is the book?”','مَا هَذَا؟|أَيْنَ الْكِتَابُ؟|مَنْ هَذَا؟',1,'Use أَيْنَ when you want a location.'),
choose('Refer to a person','A female student is in the house. Which reply means “She is in the house”?','هُوَ فِي الْبَيْتِ|هِيَ عَلَى الْمَكْتَبِ|هِيَ فِي الْبَيْتِ',2,'هِيَ refers to the female student.'),
write('Replace the noun','Type the Arabic pronoun for “it” when referring to كِتَابٌ, a masculine noun.','هو','يهوا','هُوَ can mean he or it. The noun tells you which translation fits.'),
build('<span class="context">Someone asks where the bag is. Use a pronoun.</span>“It is on the desk.”','هِيَ عَلَى الْمَكْتَبِ','هُوَ','حَقِيبَةٌ is feminine, so use هِيَ.'),
choose('Follow the conversation','أَيْنَ الطَّالِبُ؟ هُوَ فِي الْمَسْجِدِ. Where is the male student?','In the mosque|In the house|On the desk',0,'هُوَ refers to the student and فِي الْمَسْجِدِ gives his location.'),
build('<span class="context">A watch is سَاعَةٌ, a feminine noun. Use a pronoun for the watch.</span>“It is in the bag.”','هِيَ فِي الْحَقِيبَةِ','هُوَ','The watch is feminine. The word for the bag takes ـِ after فِي.')
]],
["Where are you from?","Introduce yourself and ask someone about their origin.","When someone asks where you’re from, Arabic puts the words for “from where” together at the start. مِنْ means “from”, أَيْنَ means “where”, and أَنْتَ means “you” when speaking to one male listener.","مِنْ أَيْنَ أَنْتَ؟　 أَنَا مِنَ الْهِنْدِ.","Where are you from? I am from India.","Any speaker can reply with أَنَا (“I”). Before الـ, مِنْ becomes مِنَ to help connect the words. The country name takes the same i ending you learned after فِي. For example, الْيَابَانُ (Japan) becomes مِنَ الْيَابَانِ (from Japan). الْهِنْدُ is India and الصِّينُ is China. Other forms of “you” come later.",[
choose('Notice the vowel','Which word means “from” when read on its own?','مَنْ|مِنْ|مَا',1,'The short i below م distinguishes مِنْ from مَنْ.'),
write('Introduce yourself','Type only the Arabic word for “I”.','أنا','انأته','أَنَا works for any speaker.'),
build('<span class="context">You are speaking to one male student.</span>“Where are you from?”','مِنْ أَيْنَ أَنْتَ','أَنَا','Arabic asks “from where” first. أَنْتَ identifies the listener.'),
choose('Connect two words','Which spelling shows the connecting vowel in “from Japan”?','مِنْ الْيَابَانِ|مَنْ الْيَابَانِ|مِنَ الْيَابَانِ',2,'Use مِنَ before the article and ـِ at the end of the country name.'),
build('“I am from India.”','أَنَا مِنَ الْهِنْدِ','أَنْتَ','أَنَا identifies the speaker. Arabic leaves “am” unspoken.'),
build('<span class="context">China is الصِّينُ. Speak to one male friend.</span>“You are from China.”','أَنْتَ مِنَ الصِّينِ','الصِّينُ','The final vowel changes after مِنَ. ص is a sun letter, so pronounce it doubled.')
]],
["From here to there","Describe a journey with “from”, “to” and two past actions.","You already know how to give a location. To describe a journey, you can give the starting point with مِنْ (from) and the destination with إِلَى (to). Both affect the noun ending in the same way as فِي.","ذَهَبَ بِلَالٌ مِنَ الْبَيْتِ إِلَى الْمَسْجِدِ.","Bilal went from the house to the mosque.","ذَهَبَ means “he went”. When a name follows, that name tells us who went, so English says “Bilal went”. خَرَجَ means “he went out”, as in خَرَجَ مِنَ الْمَدْرَسَةِ (“He went out of the school”). The market is السُّوقُ. When reading إِلَى الْمَسْجِدِ continuously, the long ā shortens. We’ll explore other verb forms later.",[
choose('Identify the action','Which Arabic verb means “he went out”?','خَرَجَ|ذَهَبَ|إِلَى',0,'خَرَجَ describes leaving a place.'),
['pick','Find the destination','Select the place Bilal went to.','ذَهَبَ بِلَالٌ مِنَ الْبَيْتِ إِلَى الْمَسْجِدِ',[5],'The place after إِلَى is the destination.'],
build('“He went out of the mosque.” Begin with the verb.','خَرَجَ مِنَ الْمَسْجِدِ','إِلَى','خَرَجَ already tells us “he”. مِنَ introduces the place he left.'),
choose('Name the traveler','What does ذَهَبَ بِلَالٌ إِلَى الْبَيْتِ mean?','He went from the house.|Bilal went to the house.|Bilal is in the house.',1,'Bilal follows the verb and tells us who went.'),
build('<span class="context">A school is مَدْرَسَةٌ. Start with the verb.</span>“Bilal went to the school.”','ذَهَبَ بِلَالٌ إِلَى الْمَدْرَسَةِ','الْمَدْرَسَةُ','After إِلَى the final vowel is ـِ.'),
build('<span class="context">The market is السُّوقُ. Start with the verb and give the starting point first.</span>“He went from the market to the house.”','ذَهَبَ مِنَ السُّوقِ إِلَى الْبَيْتِ','الْبَيْتُ','Both places end in ـِ. مِنَ marks the start and إِلَى marks the destination.')
]])
extracts.push(
['2:10','فِي قُلُوبِهِمْ مَرَضٌ','In their hearts is a disease.',['Find فِي. As in فِي الْبَيْتِ, the next noun names a location. Here the location is within their hearts.','The ending هِمْ means “their”. Later you’ll learn to spot ownership endings attached to nouns.']],
['112:1','قُلْ هُوَ اللَّهُ أَحَدٌ','Say, “He is Allah, One.”',['Find هُوَ. In this translation it means “He”. Here it refers to Allah.','قُلْ means “say”. Later you’ll study how Arabic asks someone to do something.']],
['12:90','أَنَا يُوسُفُ','I am Yusuf.',['Yusuf identifies himself with أَنَا. As in أَنَا مِنَ الْهِنْدِ, English adds “am”.','The name يُوسُفُ ends differently from بِلَالٌ. You’ll learn later why some names do not take tanwīn.']],
['17:1','مِنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى','From the Sacred Mosque to the Farthest Mosque.',['Trace the journey. مِنَ marks the starting point and إِلَى marks the destination. Notice the ending ـِ on الْمَسْجِدِ both times.','الْحَرَامِ and الْأَقْصَى describe the two mosques. We’ll learn later how descriptions follow nouns.']])
meanings.push(['In','their hearts','a disease'],['Say','He','Allah','One'],['I','Yusuf'],['From','the Mosque','Sacred','to','the Mosque','Farthest'])


course.push(
["Bilal’s book","Put the thing before its owner.","English often names the owner first, as in “Bilal’s book”. Arabic begins with the thing you’re talking about and then tells you whose it is. The order resembles “the book of Bilal”. This link between two nouns is called iḍāfah.","هَذَا كِتَابُ بِلَالٍ.","This is Bilal’s book.","The first noun, called the muḍāf (مُضَاف), loses its double ending. كِتَابٌ becomes كِتَابُ. The second noun, called the muḍāf ilayhi (مُضَاف إِلَيْهِ), is genitive. That’s the case you met after فِي. Here بِلَالٌ becomes بِلَالٍ. You’ll see the same pattern with دَفْتَرٌ (notebook) in the practice.",[
choose('Find the owner','Whose pen is قَلَمُ بِلَالٍ?','A teacher’s|Bilal’s|A student’s',1,'The second word names the owner.'),
['pick','Find the item','Tap the word for the thing Bilal owns in “Bilal’s key”.','مِفْتَاحُ بِلَالٍ',[0],'The key comes first.'],
choose('Remove the extra ending','Which phrase correctly says “Bilal’s book”?','كِتَابٌ بِلَالٍ|الْكِتَابُ بِلَالٍ|كِتَابُ بِلَالٍ',2,'The linked first noun takes neither tanwīn nor الـ.'),
build('“Bilal’s house”','بَيْتُ بِلَالٍ','بِلَالٌ','The owner takes ـٍ here.'),
build('“This is Bilal’s pen.”','هَذَا قَلَمُ بِلَالٍ','قَلَمٌ','Keep هَذَا and use the linked form قَلَمُ.'),
build('<span class="context">A notebook is دَفْتَرٌ.</span>“This is Bilal’s notebook.”','هَذَا دَفْتَرُ بِلَالٍ','الدَّفْتَرُ','The whole phrase identifies the notebook. Leave الـ off the first noun.')
]],
["Whose is it?","Ask about ownership with مَنْ.","If you know you’re holding a book but don’t know the owner, you can leave the owner’s place open for a question. In كِتَابُ بِلَالٍ, the name occupies the second position. Putting مَنْ there gives كِتَابُ مَنْ, literally “book of whom?”","كِتَابُ مَنْ هَذَا؟　 هَذَا كِتَابُ الطَّالِبِ.","Whose book is this? This is the student’s book.","مَنْ keeps the same sound here. The answer could name a student rather than Bilal. الطَّالِبِ keeps its article and has a single i ending, while بِلَالٍ had a double ending. For another example, دُكَّانٌ means “a shop”, and دُكَّانُ التَّاجِرِ means “the merchant’s shop”.",[
choose('Choose the question','Which question asks who owns this pen?','قَلَمُ مَنْ هَذَا؟|مَنْ هَذَا؟|مَا هَذَا؟',0,'قَلَمُ before مَنْ specifies what you are asking about.'),
write('Ask about the owner','Type the Arabic word for “whose” in the question “Whose book is this?”','من','نهما','مَنْ stays unchanged in this position.'),
build('“Whose key is this?”','مِفْتَاحُ مَنْ هَذَا','مَا','Start with the item, then مَنْ, then هَذَا.'),
choose('Choose the ending','Which form of “the teacher” completes “the teacher’s book” after كِتَابُ?','الْمُعَلِّمُ|الْمُعَلِّمِ|مُعَلِّمٌ',1,'The teacher is the owner, so use the genitive ending.'),
build('“This is the doctor’s house.”','هَذَا بَيْتُ الطَّبِيبِ','الْبَيْتُ','The first noun loses the article. The owner keeps it.'),
build('<span class="context">A shop is دُكَّانٌ.</span>“The merchant’s shop”','دُكَّانُ التَّاجِرِ','دُكَّانٌ','The merchant comes second. The shop loses tanwīn.')
]],
["Under the desk","Combine location and possession.","If the book is under a desk, تَحْتَ الْمَكْتَبِ tells us where it is. تَحْتَ means “under” and links to the next noun much like the first part of an iḍāfah. What if you also want to tell us whose desk it is?","الْكِتَابُ تَحْتَ مَكْتَبِ الْمُعَلِّمِ.","The book is under the teacher’s desk.","There are two links in تَحْتَ مَكْتَبِ الْمُعَلِّمِ. The desk follows تَحْتَ, which explains the i in مَكْتَبِ. The teacher owns the desk, which explains the i in الْمُعَلِّمِ. The same two endings occur in عَلَى مَكْتَبِ الْمُعَلِّمِ (“on the teacher’s desk”).",[
choose('Locate the book','What does تَحْتَ الْكُرْسِيِّ mean?','On the chair|Under the chair|In the bag',1,'تَحْتَ places something below the chair.'),
build('“Under the desk”','تَحْتَ الْمَكْتَبِ','الْمَكْتَبُ','Use the genitive ending after تَحْتَ.'),
choose('Check both endings','Which phrase means “on the student’s desk” with both endings correct?','عَلَى مَكْتَبُ الطَّالِبِ|عَلَى مَكْتَبِ الطَّالِبُ|عَلَى مَكْتَبِ الطَّالِبِ',2,'عَلَى affects the desk. Ownership affects the student.'),
['pick','Identify the owner','Select the owner of the desk in this phrase.','تَحْتَ مَكْتَبِ الطَّبِيبِ',[2],'The final word identifies the doctor.'],
build('“The pen is under the book.” Start with the pen.','الْقَلَمُ تَحْتَ الْكِتَابِ','عَلَى','تَحْتَ means under. عَلَى means on.'),
build('“In the teacher’s bag”','فِي حَقِيبَةِ الْمُعَلِّمِ','حَقِيبَةُ','The bag follows فِي and the teacher owns the bag. Both end in ـِ.')
]],
["Names and direct address","Call someone by name and connect اِسْم and اِبْن.","You might remember بِلَالٌ as the person who went to the mosque. If you’re speaking directly to him, يَا before his name gets his attention. In this kind of direct address his name ends in a single u, يَا بِلَالُ.","يَا بِلَالُ، مَا اسْمُ الطَّالِبِ؟","Bilal, what is the student’s name?","اِسْمٌ means “name” and اِبْنٌ means “son”. Both begin with the joining sound from Set 12. The i is audible when you start with the noun. In مَا اسْمُ the words flow together as mā smu. In وَابْنُ you hear wabnu. In both examples the alif remains in writing.",[
choose('Call Bilal','Which form addresses Bilal directly?','يَا بِلَالُ|يَا بِلَالٍ|يَا بِلَالٌ',0,'Use one ḍammah for this single name.'),
write('Address someone','Type the two-letter word that you put before Bilal’s name when calling him.','يا','ايبن','يَا introduces the person addressed.'),
build('“The doctor’s son”','اِبْنُ الطَّبِيبِ','اِسْمُ','اِبْنُ means son. The doctor follows.'),
choose('Join the sounds','How do you read وَابْنُ without pausing?','wa ibnu|wabnu|wasmu',1,'The initial i drops when joined to وَ.'),
build('“What is the teacher’s name?”','مَا اسْمُ الْمُعَلِّمِ','ابْنُ','مَا asks what. اسْمُ specifies the name.'),
build('“Bilal, where is the student’s book?” Start by calling Bilal.','يَا بِلَالُ أَيْنَ كِتَابُ الطَّالِبِ','بِلَالٍ','Bilal is being addressed. The student is the owner.')
]],
["This is a bag","Point to a feminine noun with هَذِهِ.","When you point to a nearby book, هَذَا is the form you know. If you point to a bag instead, Arabic also takes account of the noun’s gender. حَقِيبَةٌ is feminine, so the word for “this” becomes هَذِهِ (hādhihi).","مَا هَذِهِ؟　 هَذِهِ حَقِيبَةٌ.","What is this? This is a bag.","The question word مَا stays the same. If you think the object is a watch, you can still check your guess with أَ. أَهَذِهِ سَاعَةٌ؟ means “Is this a watch?” Another feminine word is سَيَّارَةٌ (car), so “This is a car” begins with the same هَذِهِ.",[
choose('Point to a watch','Which sentence means “This is a watch”?','هَذَا سَاعَةٌ|هَذِهِ سَاعَةٌ|هَذِهِ حَقِيبَةٌ',1,'سَاعَةٌ is feminine.'),
write('Write the pointing word','Type the feminine form of “this” without vowel marks.','هذه','ههاذا','هَذِهِ ends in ه.'),
build('<span class="context">You are pointing to a bag.</span>“What is this?”','مَا هَذِهِ','هَذَا','Use مَا for a thing and هَذِهِ for the feminine noun.'),
choose('Point or refer back?','Which word means “it” in a reply about the bag’s location?','هَذَا|هَذِهِ|هِيَ',2,'هِيَ refers back to the bag. هَذِهِ means this.'),
build('“Is this a bag?”','أَهَذِهِ حَقِيبَةٌ','هَذِهِ','Attach أَ to ask for confirmation.'),
build('<span class="context">A car is سَيَّارَةٌ, a feminine noun.</span>“This is a car.”','هَذِهِ سَيَّارَةٌ','هَذَا','Use the feminine pointing word for the car.')
]],
["The ending ة","Form common feminine words for people.","The words طَالِبٌ and طَالِبَةٌ describe students. The second is specifically a female student. Many names for roles follow this pattern, with a short a sound before the final ة. The name of this letter is tāʾ marbūṭah.","هَذِهِ مُعَلِّمَةٌ.","This is a female teacher.","A male teacher is مُعَلِّمٌ and a female teacher is مُعَلِّمَةٌ. You can hear the t of ة in connected reading, where the second word ends in atun. At a pause you usually hear ah. The same change gives طَبِيبَةٌ (female doctor) and مُهَنْدِسَةٌ (female engineer).",[
choose('Identify the role','Which word means female doctor?','طَبِيبَةٌ|طَبِيبٌ|طَالِبَةٌ',0,'طَبِيبَةٌ adds ة to the word for doctor.'),
write('Change the ending','Type the feminine form of طَالِبٌ without vowel marks.','طالبة','بلطاةه','The final letter is ة with two dots.'),
build('“This is a female teacher.”','هَذِهِ مُعَلِّمَةٌ','مُعَلِّمٌ','Both words point to a woman.'),
choose('Read without pausing','How do you pronounce the whole word طَالِبَةٌ when you continue reading without a pause?','ṭālibun|ṭālibatun|ṭālibatin',1,'In connected reading, ة sounds like “t” and the tanwīn adds “un”. With the preceding “a”, you hear “atun” at the end of ṭālibatun.'),
build('<span class="context">You are pointing to a woman.</span>“Who is this?”','مَنْ هَذِهِ','مَا','Keep مَنْ for a person.'),
build('“This is a female engineer.” Use the pattern you learned for مُهَنْدِسٌ.','هَذِهِ مُهَنْدِسَةٌ','مُهَنْدِسٌ','مُهَنْدِسَةٌ uses the same feminine ending.')
]],
["Gender beyond ة","Recognize feminine nouns without a visible ة.","How can you tell the gender of a word when there’s no ة? Sometimes the words around it give you the answer. Seeing هَذِهِ يَدٌ tells you that يَدٌ (hand) is feminine, even though it ends in د.","هَذِهِ يَدٌ وَهَذِهِ عَيْنٌ.","This is a hand and this is an eye.","عَيْنٌ (eye) and أُذُنٌ (ear) are feminine too. A useful way to remember each noun is to learn it with its pointing word. Another familiar pair is هَذِهِ شَمْسٌ (this is a sun) and هَذَا قَمَرٌ (this is a moon). The nouns have different genders.",[
choose('Recall the exception','Which word is feminine even though it has no ة?','قَمَرٌ|قَلَمٌ|شَمْسٌ',2,'شَمْسٌ is feminine. Remember it with هِيَ.'),
build('“This is a hand.”','هَذِهِ يَدٌ','هَذَا','يَدٌ is feminine.'),
choose('Refer to the moon','Which pronoun refers to الْقَمَرُ?','هُوَ|هِيَ|هَذِهِ',0,'قَمَرٌ is masculine.'),
build('“This is an eye.”','هَذِهِ عَيْنٌ','هَذَا','The noun عَيْنٌ is feminine.'),
choose('Separate two rules','Why do we use هَذِهِ with عَيْنٌ?','Because ع is a moon letter.|Because the noun is feminine.|Because it ends with ة.',1,'The first letter tells you how to pronounce the article, while gender determines the pointing word.'),
build('<span class="context">An ear is أُذُنٌ, a feminine noun.</span>“This is an ear.”','هَذِهِ أُذُنٌ','هَذَا','Learn أُذُنٌ together with هَذِهِ.')
]],
["Who does it belong to?","Use لِـ for “for” or “belongs to”.","When the item is already clear, you can ask who it belongs to without naming it again. لِـ means “for” and attaches directly to the following word. With مَنْ (“who”) it becomes لِمَنْ (“for whom?”).","لِمَنْ هَذِهِ؟　 هَذِهِ لِبِلَالٍ.","Who does this belong to? This belongs to Bilal.","لِبِلَالٍ means “for Bilal” or “belongs to Bilal”. The final i sound comes from the attached preposition. Before الـ, the article’s written alif drops. That gives لِلْمُعَلِّمِ for “for the teacher”. You can now distinguish كِتَابُ بِلَالٍ (“Bilal’s book”) from الْكِتَابُ لِبِلَالٍ (“The book belongs to Bilal”).",[
choose('Ask about ownership','Which word means “for whom”?','مِنْ|لِمَنْ|أَيْنَ',1,'Attach لِـ to مَنْ.'),
build('<span class="context">You are pointing to a watch.</span>“Who does this belong to?”','لِمَنْ هَذِهِ','هَذَا','The watch is feminine.'),
choose('Choose the correct ending','Which form means “for Bilal”?','لِبِلَالٌ|لِبِلَالُ|لِبِلَالٍ',2,'The attached preposition gives Bilal a genitive ending.'),
write('Join the article','Type “for the student” using لِـ and الطَّالِبِ without vowel marks.','للطالب','لاطب','لِلطَّالِبِ drops the alif of the article. Keep both lām letters.'),
build('“The bag belongs to the teacher.” Use a male teacher.','الْحَقِيبَةُ لِلْمُعَلِّمِ','الْمُعَلِّمِ','The attached لِـ expresses belonging.'),
build('<span class="context">Point first to a book, then a bag. The teacher is male.</span>“This belongs to Bilal and this belongs to the teacher.”','هَذَا لِبِلَالٍ وَهَذِهِ لِلْمُعَلِّمِ','وَهَذَا','The pointing word changes with the object. The second owner takes the attached article.')
]])
