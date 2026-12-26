const task=(set,kind,prompt,a,b,reason)=>({set,kind,prompt,a,b,reason})
const pairs=[
['This is a key.','هذا مفتاح','This is a pen.','هذا قلم','This identifies an object. Start with هَذَا.'],
['What is this?','ما هذا','This is a door.','هذا باب','Use مَا to ask about a thing and هَذَا to point to it.'],
['Is this a key?','أهذا مفتاح','Is this a door?','أهذا باب','Attach أَ directly to هَذَا.'],
['This is a doctor.','هذا طبيب','This is a male teacher.','هذا معلم','Use هَذَا and the noun without the article.'],
['That is a pen.','ذلك قلم','That is a door.','ذلك باب','ذَلِكَ points to a distant masculine noun.'],
['Is that a key?','أذلك مفتاح','Is that a doctor?','أذلك طبيب','Attach أَ to the distant pointing word.'],
['A key and a pen.','مفتاح وقلم','A door and a key.','باب ومفتاح','Attach وَ to the following word.'],
['This is a doctor and that is a student.','هذا طبيب وذلك طالب','This is a merchant and that is a teacher.','هذا تاجر وذلك معلم','Switch to ذَلِكَ and attach وَ.'],
['The key','المفتاح','The mosque','المسجد','Attach the definite article to the noun.'],
['The house is new.','البيت جديد','The book is open.','الكتاب مفتوح','Identify the subject with الـ and leave the description indefinite.'],
['Type the sun-letter word from الْبَابُ، النَّجْمُ.','النجم','Type the moon-letter word from الشَّمْسُ، الْقَلَمُ.','القلم','A sun letter doubles after the article. A moon letter leaves the l sound audible.'],
['And the moon','والقمر','And the pen','والقلم','Keep the alif in writing when وَ joins the article.'],
['The pen is in the house.','القلم في البيت','The book is on the chair.','الكتاب على الكرسي','Use فِي for in and عَلَى for on.'],
['Where is the pen?','أين القلم','Where is the key?','أين المفتاح','Start with أَيْنَ. Keep الـ on the specific object.'],
['I am from Japan.','أنا من اليابان','I am from China.','أنا من الصين','Use أَنَا and مِنْ before the country name.'],
['He went to the market.','ذهب إلى السوق','He went out of the school.','خرج من المدرسة','ذَهَبَ and خَرَجَ already include the meaning “he”.'],
['Bilal’s key','مفتاح بلال','Bilal’s desk','مكتب بلال','The item precedes the name and takes no article.'],
['Whose notebook is this?','دفتر من هذا','Whose pen is this?','قلم من هذا','Put the item before مَنْ and finish with هَذَا.'],
['Under the student’s chair','تحت كرسي الطالب','Under the teacher’s desk','تحت مكتب المعلم','The middle noun is linked to its owner and takes no article.'],
['Bilal, where is the pen?','يا بلال أين القلم','Bilal, where is the teacher?','يا بلال أين المعلم','Begin with يَا and the name.'],
['Is this a watch?','أهذه ساعة','This is a car.','هذه سيارة','Use هَذِهِ for nearby feminine items.'],
['This is a female doctor.','هذه طبيبة','This is a female student.','هذه طالبة','Change the pointing word and add ة to the role.'],
['This is an ear.','هذه أذن','This is an eye.','هذه عين','These nouns are feminine even without ة.'],
['The pen belongs to Bilal.','القلم لبلال','The book belongs to the student.','الكتاب للطالب','Attach لِـ to the owner. Drop the article’s alif after لِـ.'],
['That is a bag.','تلك حقيبة','That is a watch.','تلك ساعة','Use تِلْكَ for a distant feminine object.'],
['Is that a female teacher?','أتلك معلمة','That is a female merchant.','تلك تاجرة','For a distant woman use تِلْكَ. Prefix أَ for a yes-or-no question.'],
['That is a hen.','تلك دجاجة','This is a rooster.','هذا ديك','Check the distance and the noun’s gender.'],
['That is the teacher’s car.','تلك سيارة المعلم','That is the doctor’s watch.','تلك ساعة الطبيب','The item determines the pointing word. Put the owner last.'],
['This mosque (phrase)','هذا المسجد','That car (phrase)','تلك السيارة','Use the article after a pointing word to form one phrase here.'],
['This door is closed.','هذا الباب مغلق','That house is big.','ذلك البيت كبير','Use الـ on the noun and leave the description indefinite.'],
['In that house','في ذلك البيت','On that desk','على ذلك المكتب','Keep the article on the noun after the pointing word.'],
['He sat behind the teacher.','جلس خلف المعلم','He sat in front of the doctor.','جلس أمام الطبيب','Start with جَلَسَ, then the location and the person.']
]
pairs.push(...extension.map(x=>x.pair))
const special=[
[0,'vowel','Add the ending for “a pen” in a full sentence.','هَذَا قَلَم','ٌ','The indefinite noun here takes double ḍammah.'],
[2,'fix','Correct the question “Is this a book?”','هذا كتاب','أهذا كتاب','Attach the question prefix to the first word.'],
[4,'change','Move the pen farther away. Rewrite the whole sentence.','هذا قلم','ذلك قلم','Use the distant pointing word.'],
[6,'fix','Join the connector to the correct word.','بيت و كتاب','بيت وكتاب','Write وَ with the following noun.'],
[8,'vowel','Finish the subject meaning “the key”.','الْمِفْتَاح','ُ','The article rules out tanwīn. The subject takes a single u here.'],
[9,'match','Match each expression to its job.','الْقَلَمُ|هَذَا قَلَمٌ|وَالْقَلَمُ','The pen|This is a pen|And the pen','The article identifies a particular pen. وَ adds “and”.'],
[12,'vowel','Complete “on the chair”.','عَلَى الْكُرْسِيّ','ِ','The preposition requires a genitive ending.'],
[13,'change','Change “he” to “she”. Keep the location.','هو في البيت','هي في البيت','Only the pronoun changes.'],
[14,'fix','Correct “I am from Japan.”','أنت من اليابان','أنا من اليابان','أَنْتَ means you. أَنَا means I.'],
[15,'match','Match the relationship to the Arabic phrase.','مِنَ الْبَيْتِ|إِلَى الْبَيْتِ|فِي الْبَيْتِ','Starting point|Destination|Location','مِنْ marks origin, إِلَى destination and فِي location.'],
[16,'vowel','Finish “the pen of Bilal”.','قَلَمُ بِلَال','ٍ','Bilal is the owner, so use the double i ending.'],
[17,'fix','Correct “the student’s house”.','البيت الطالب','بيت الطالب','Remove الـ from the first part of the ownership link.'],
[18,'match','Match each structure to its example.','مَكْتَبُ الطَّبِيبِ|عَلَى الْمَكْتَبِ|الْمَكْتَبُ جَدِيدٌ','Ownership|Prepositional phrase|Complete statement','An owner follows the item. عَلَى introduces a location. جَدِيدٌ describes the desk.'],
[19,'vowel','Call Bilal directly.','يَا بِلَال','ُ','A single name like this takes one ḍammah after يَا.'],
[21,'change','Change the male doctor into a female doctor.','هذا طبيب','هذه طبيبة','Change both the noun and the pointing word.'],
[22,'fix','Correct the pointing word for an eye.','هذا عين','هذه عين','عَيْنٌ is feminine.'],
[24,'change','Point to the same car far away.','هذه سيارة','تلك سيارة','Keep feminine gender and change distance.'],
[27,'fix','Correct “That is Bilal’s watch.”','ذلك ساعة بلال','تلك ساعة بلال','The watch determines gender.'],
[29,'match','Match the meanings.','هَذَا بَيْتٌ|هَذَا الْبَيْتُ|هَذَا الْبَيْتُ كَبِيرٌ','This is a house|This house|This house is big','The article joins the noun to the pointing word. The last example adds a predicate.'],
[30,'vowel','Complete “in this mosque”.','فِي هَذَا الْمَسْجِد','ِ','The noun after فِي هَذَا still takes the genitive ending.']
].map(x=>task(...x))
special.push(
 task(32,'match','Match each Arabic description to its meaning.','كِتَابٌ قَدِيمٌ|حَقِيبَةٌ جَدِيدَةٌ|كِتَابٌ جَدِيدٌ','an old book|a new bag|a new book','The noun comes before its description.'),
 task(33,'vowel','Which vowel belongs on the final letter of the adjective in “in the new house”?','فِي الْبَيْتِ الْجَدِيد','ِ','The adjective follows الْبَيْتِ in case.'),
 task(34,'change','Replace “here” with “there”. Keep the rest of the phrase.','الرَّجُلُ الَّذِي جَلَسَ هُنَا','الرَّجُلُ الَّذِي جَلَسَ هُنَاكَ','هُنَاكَ points farther away.'),
 task(35,'fix','Correct the spelling of “The pen belongs to the headmaster.”','الْقَلَمُ لِالْمُدِيرِ','الْقَلَمُ لِلْمُدِيرِ','The alif of the article drops after لِـ.'),
 task(36,'change','Change “his book” to “her book”.','كِتَابُهُ','كِتَابُهَا','The whole ending هَا refers to her.'),
 task(37,'change','Introduce your own father instead of his father.','هَذَا أَبُوهُ','هَذَا أَبِي','أَبِي means my father.'),
 task(38,'change','Make this statement negative with مَا.','عِنْدِي قَلَمٌ','مَا عِنْدِي قَلَمٌ','مَا goes before عِنْدِي.'),
 task(39,'vowel','How should the last letter sound if the speaker means “I went”?','ذَهَبْت','ُ','The final tu means the speaker went.')
)
special.push(
 task(40,'change','Use a pronoun for the house. Begin with the location.','فِي الْبَيْتِ أَبِي','فِيهِ أَبِي','The masculine house becomes هِ after فِي.'),
 task(41,'change','Replace the room with a pronoun. Keep the place first.','فِي الْغُرْفَةِ أَخِي','فِيهَا أَخِي','غُرْفَةٌ is feminine.'),
 task(42,'vowel','Which final vowel marks “the book” as the object of “I love”?','أُحِبُّ الْكِتَاب','َ','The definite object ends in fatḥah.'),
 task(43,'match','Match each question to its meaning.','مَنْ تُحِبُّ؟|مَاذَا تُحِبُّ؟|مِنْ أَيْنَ أَنْتَ؟','Whom do you love?|What do you love?|Where are you from?','مَنْ asks about a person and مَاذَا asks about a thing.'),
 task(44,'vowel','Which final vowel addresses Maryam directly?','أَنْت','ِ','أَنْتِ addresses one woman.'),
 task(45,'vowel','Which ending means “your book” when speaking to one woman?','كِتَابُك','ِ','The listener determines the ending كِ.'),
 task(46,'change','Replace Bilal with Maryam and change the verb to match. Start with the verb.','ذَهَبَ بِلَالٌ إِلَى الْبَيْتِ','ذَهَبَتْ مَرْيَمُ إِلَى الْبَيْتِ','Maryam is the subject, so the verb ends in تْ.'),
 task(47,'fix','Correct the relative pronoun so it agrees with the bag.','الْحَقِيبَةُ الَّذِي عَلَى الْمَكْتَبِ','الْحَقِيبَةُ الَّتِي عَلَى الْمَكْتَبِ','The bag is feminine, so الَّتِي fits.')
)
special.push(
 task(48,'match','Match each teacher to the right description.','مُعَلِّمٌ|مُعَلِّمَاتٌ|مُعَلِّمُونَ','one male teacher|female teachers|male teachers','The endings distinguish the two plural forms.'),
 task(49,'change','Change “these” to “those”. Keep the rest of the sentence.','هَؤُلَاءِ طُلَّابٌ جُدُدٌ','أُولَئِكَ طُلَّابٌ جُدُدٌ','Only the distance changes.'),
 task(50,'fix','Restore the missing silent letter in the verb for a group of men.','ذَهَبُو إِلَى الْبَيْتِ','ذَهَبُوا إِلَى الْبَيْتِ','The silent alif follows the plural wāw.'),
 task(51,'change','Say “their house” instead of “her house”. All the owners are women.','بَيْتُهَا','بَيْتُهُنَّ','The ending هُنَّ refers to a group of women.'),
 task(52,'match','Match each pronoun to the group it refers to.','هُمْ|أَنْتُمْ|نَحْنُ','they (men)|you (men)|we','نَحْنُ includes the speaker.'),
 task(53,'change','Change “they went” (women) to “we went”. Keep the destination.','ذَهَبْنَ إِلَى الْمَسْجِدِ','ذَهَبْنَا إِلَى الْمَسْجِدِ','The alif makes the final vowel long.'),
 task(54,'vowel','The house is new. Which final vowel makes the adjective describe the house in “the imam’s new house”?','بَيْتُ الْإِمَامِ الْجَدِيد','ُ','The adjective agrees with بَيْتُ.'),
 task(55,'vowel','Which vowel goes on أَيّ after مِنْ in “from which country”?','مِنْ أَيّ','ِ','The preposition requires kasrah.')
)
special.push(...[
 {
  "set": 56,
  "kind": "match",
  "prompt": "Match each pronoun to its role.",
  "a": "أَنْتُنَّ|هُنَّ|نَحْنُ",
  "b": "you (women)|they (women)|we",
  "reason": "The same group can be addressed, discussed or speaking for itself."
 },
 {
  "set": 57,
  "kind": "change",
  "prompt": "Change the question to address a group of women instead of men.",
  "a": "أَيْنَ بَيْتُكُمْ",
  "b": "أَيْنَ بَيْتُكُنَّ",
  "reason": "The ending كُنَّ addresses several women."
 },
 {
  "set": 58,
  "kind": "change",
  "prompt": "Ask several women instead of one woman.",
  "a": "أَيْنَ ذَهَبْتِ",
  "b": "أَيْنَ ذَهَبْتُنَّ",
  "reason": "The group ending is تُنَّ."
 },
 {
  "set": 59,
  "kind": "vowel",
  "prompt": "Which ending does “the prayer” take after “before”?",
  "a": "قَبْلَ الصَّلَاة",
  "b": "ِ",
  "reason": "The event completes an iḍāfah."
 },
 {
  "set": 60,
  "kind": "change",
  "prompt": "Point to several books nearby instead of one.",
  "a": "هَذَا كِتَابٌ",
  "b": "هَذِهِ كُتُبٌ",
  "reason": "These objects take feminine singular agreement."
 },
 {
  "set": 61,
  "kind": "change",
  "prompt": "Keep “new” and make the pen plural.",
  "a": "الْقَلَمُ جَدِيدٌ",
  "b": "الْأَقْلَامُ جَدِيدَةٌ",
  "reason": "The description is feminine singular."
 },
 {
  "set": 62,
  "kind": "change",
  "prompt": "Replace the books with the appropriate pronoun.",
  "a": "الْكُتُبُ فِي الْبَيْتِ",
  "b": "هِيَ فِي الْبَيْتِ",
  "reason": "هِيَ refers back to the books."
 },
 {
  "set": 63,
  "kind": "change",
  "prompt": "Replace the male students with the dogs. Keep the noun first.",
  "a": "الطُّلَّابُ خَرَجُوا",
  "b": "الْكِلَابُ خَرَجَتْ",
  "reason": "The dogs take feminine singular agreement."
 },
 {
  "set": 64,
  "kind": "match",
  "prompt": "Match each animal word.",
  "a": "حِمَارٌ|حَمِيرٌ|كِلَابٌ",
  "b": "one donkey|donkeys|dogs",
  "reason": "حَمِيرٌ and حُمْرٌ are both plurals of donkey."
 },
 {
  "set": 65,
  "kind": "change",
  "prompt": "Change “the gardens are beautiful” to the phrase “the beautiful gardens”.",
  "a": "الْحَدَائِقُ جَمِيلَةٌ",
  "b": "الْحَدَائِقُ الْجَمِيلَةُ",
  "reason": "The adjective in this definite phrase has the article."
 },
 {
  "set": 66,
  "kind": "change",
  "prompt": "Ask about several keys instead of one.",
  "a": "لِمَنْ هَذَا الْمِفْتَاحُ",
  "b": "لِمَنْ هَذِهِ الْمَفَاتِيحُ",
  "reason": "هَذِهِ points to a group of keys."
 },
 {
  "set": 67,
  "kind": "change",
  "prompt": "Change the owners to a group of women. Keep the bicycles plural.",
  "a": "دَرَّاجَاتُهُمْ",
  "b": "دَرَّاجَاتُهُنَّ",
  "reason": "هُنَّ identifies the owners."
 },
 {
  "set": 68,
  "kind": "match",
  "prompt": "Match the quantities.",
  "a": "قَلَمٌ|قَلَمَانِ|أَقْلَامٌ",
  "b": "one pen|two pens|three or more pens",
  "reason": "انِ marks exactly two in this position."
 },
 {
  "set": 69,
  "kind": "change",
  "prompt": "Change the number of bags to exactly two.",
  "a": "هَذِهِ حَقِيبَةٌ",
  "b": "هَاتَانِ حَقِيبَتَانِ",
  "reason": "Both words express the pair."
 },
 {
  "set": 70,
  "kind": "change",
  "prompt": "Change this introduction to two female students.",
  "a": "هِيَ طَالِبَةٌ",
  "b": "هُمَا طَالِبَتَانِ",
  "reason": "The dual pronoun works for both genders."
 },
 {
  "set": 71,
  "kind": "vowel",
  "prompt": "Which tanwīn belongs on the noun in “how many watches”?",
  "a": "كَمْ سَاعَة",
  "b": "ً",
  "reason": "The noun is singular accusative."
 },
 {
  "set": 72,
  "kind": "change",
  "prompt": "Change “one book” to “three books”.",
  "a": "كِتَابٌ وَاحِدٌ",
  "b": "ثَلَاثَةُ كُتُبٍ",
  "reason": "The number now comes first."
 },
 {
  "set": 73,
  "kind": "match",
  "prompt": "Match these quantities of books.",
  "a": "سِتَّةُ كُتُبٍ|أَرْبَعَةُ كُتُبٍ|خَمْسَةُ كُتُبٍ",
  "b": "six|four|five",
  "reason": "The number has ة because كِتَابٌ is masculine."
 },
 {
  "set": 74,
  "kind": "vowel",
  "prompt": "Which ending goes on the counted noun in “seven days”?",
  "a": "سَبْعَةُ أَيَّام",
  "b": "ٍ",
  "reason": "The ordinary plural takes kasrah with tanwīn."
 },
 {
  "set": 75,
  "kind": "change",
  "prompt": "Raise the price by one riyal. Write the new amount in words.",
  "a": "تِسْعَةُ رِيَالَاتٍ",
  "b": "عَشَرَةُ رِيَالَاتٍ",
  "reason": "Nine plus one makes ten."
 },
 {
  "set": 76,
  "kind": "change",
  "prompt": "Replace the brother with a sister and keep the number.",
  "a": "أَخٌ وَاحِدٌ",
  "b": "أُخْتٌ وَاحِدَةٌ",
  "reason": "One agrees with the noun."
 },
 {
  "set": 77,
  "kind": "change",
  "prompt": "Keep the quantity but change the students to women.",
  "a": "خَمْسَةُ طُلَّابٍ",
  "b": "خَمْسُ طَالِبَاتٍ",
  "reason": "The singular طَالِبَةٌ is feminine."
 },
 {
  "set": 78,
  "kind": "change",
  "prompt": "Replace pens with cars and keep the same quantity.",
  "a": "ثَمَانِيَةُ أَقْلَامٍ",
  "b": "ثَمَانِي سَيَّارَاتٍ",
  "reason": "The number keeps ي and loses ة."
 },
 {
  "set": 79,
  "kind": "change",
  "prompt": "Change days to hours. Keep the quantity.",
  "a": "عَشَرَةُ أَيَّامٍ",
  "b": "عَشْرُ سَاعَاتٍ",
  "reason": "The singular سَاعَةٌ is feminine."
 },
 {
  "set": 80,
  "kind": "match",
  "prompt": "Match each expression to its meaning.",
  "a": "مِنْ آسِيَا|بَعْضُهُمْ|فِي الْفَصْلِ",
  "b": "from Asia|some of them|in the classroom",
  "reason": "مِنْ gives the origin. فِي gives the location."
 },
 {
  "set": 81,
  "kind": "change",
  "prompt": "Point to the nearer classroom instead.",
  "a": "ذَاكَ الْفَصْلُ وَاسِعٌ",
  "b": "هَذَا الْفَصْلُ وَاسِعٌ",
  "reason": "هَذَا points to the near classroom."
 },
 {
  "set": 82,
  "kind": "change",
  "prompt": "Make the listener’s pen red. Keep the same owner.",
  "a": "قَلَمُكَ أَسْوَدُ",
  "b": "قَلَمُكَ أَحْمَرُ",
  "reason": "The possessive ending stays the same."
 },
 {
  "set": 83,
  "kind": "change",
  "prompt": "Replace “the teacher” with an attached pronoun meaning “him”.",
  "a": "نُحِبُّ الْمُعَلِّمَ",
  "b": "نُحِبُّهُ",
  "reason": "The pronoun attaches directly to the verb."
 },
 {
  "set": 84,
  "kind": "vowel",
  "prompt": "Which ending belongs on Ahmad’s name in this introduction?",
  "a": "هَذَا أَحْمَد",
  "b": "ُ",
  "reason": "The name takes one ḍammah."
 },
 {
  "set": 85,
  "kind": "vowel",
  "prompt": "Which ending belongs on Nuh as subject of “returned”?",
  "a": "رَجَعَ نُوح",
  "b": "ٌ",
  "reason": "This short name takes tanwīn."
 },
 {
  "set": 86,
  "kind": "vowel",
  "prompt": "Complete “The pen is red.”",
  "a": "الْقَلَمُ أَحْمَر",
  "b": "ُ",
  "reason": "The colour adjective has no tanwīn."
 },
 {
  "set": 87,
  "kind": "vowel",
  "prompt": "Complete “These are keys.”",
  "a": "هَذِهِ مَفَاتِيح",
  "b": "ُ",
  "reason": "This plural pattern has no tanwīn."
 },
 {
  "set": 88,
  "kind": "vowel",
  "prompt": "Which vowel ends the name after إِلَى?",
  "a": "إِلَى إِبْرَاهِيم",
  "b": "َ",
  "reason": "The genitive diptote takes fatḥah."
 },
 {
  "set": 89,
  "kind": "vowel",
  "prompt": "Complete “Ahmad’s pen”.",
  "a": "قَلَمُ أَحْمَد",
  "b": "َ",
  "reason": "The owner is genitive. This name takes fatḥah."
 },
 {
  "set": 90,
  "kind": "vowel",
  "prompt": "Which vowel completes “in the mosques”?",
  "a": "فِي الْمَسَاجِد",
  "b": "ِ",
  "reason": "The article restores kasrah."
 },
 {
  "set": 91,
  "kind": "vowel",
  "prompt": "Which ending completes “four hotels”?",
  "a": "أَرْبَعَةُ فَنَادِق",
  "b": "َ",
  "reason": "The counted plural is a diptote without the article."
 }
])
const gapPractice=[{"set":56,"kind":"select","prompt":"Which word fills the gap? “We are female teachers.” Begin with the pronoun.","a":"___ مُعَلِّمَاتٌ","options":["هُنَّ","أَنْتُنَّ","نَحْنُ"],"b":"نَحْنُ","reason":"The speakers include themselves, so they say نَحْنُ."},{"set":57,"kind":"select","prompt":"Which word fills the gap? “Our house is near the mosque.” Begin with “our house”.","a":"___ قَرِيبٌ مِنَ الْمَسْجِدِ","options":["بَيْتُنَا","بَيْتُكُنَّ","بَيْتُهُنَّ"],"b":"بَيْتُنَا","reason":"The people replying call it their own house, بَيْتُنَا."},{"set":58,"kind":"select","prompt":"Which word fills the gap? “We went to the university.” Start with the verb.","a":"___ إِلَى الْجَامِعَةِ","options":["ذَهَبْنَ","ذَهَبْنَا","ذَهَبْتُنَّ"],"b":"ذَهَبْنَا","reason":"The final alif in نَا marks the long ā of “we”."},{"set":59,"kind":"select","prompt":"Which word fills the gap? “I returned after the prayer.” Start with the verb.","a":"رَجَعْتُ ___ الصَّلَاةِ","options":["قَبْلَ","تَحْتَ","بَعْدَ"],"b":"بَعْدَ","reason":"بَعْدَ places the return later than the prayer."},{"set":60,"kind":"select","prompt":"Which word fills the gap? “These are students.” Use the masculine plural for people.","a":"___ طُلَّابٌ","options":["هَؤُلَاءِ","هَذِهِ","أُولَئِكَ"],"b":"هَؤُلَاءِ","reason":"طُلَّابٌ refers to people nearby, so هَؤُلَاءِ fits."},{"set":61,"kind":"select","prompt":"Which word fills the gap? “The students are new.” Use الطُّلَّابُ first.","a":"الطُّلَّابُ ___","options":["جَدِيدَةٌ","جُدُدٌ","الْجُدُدُ"],"b":"جُدُدٌ","reason":"The students are people. جُدُدٌ is the plural description that completes the sentence."},{"set":62,"kind":"select","prompt":"Which word fills the gap? “They are in the room.” The pronoun refers to pens.","a":"___ فِي الْغُرْفَةِ","options":["هُمْ","هُنَّ","هِيَ"],"b":"هِيَ","reason":"The pronoun follows the things mentioned earlier, regardless of the room’s gender."},{"set":63,"kind":"select","prompt":"Which word fills the gap? “The male students went out.” Begin with the students.","a":"الطُّلَّابُ ___","options":["خَرَجُوا","خَرَجَتْ","خَرَجْتُ"],"b":"خَرَجُوا","reason":"The male students come first, so the verb here has the plural ending وا."},{"set":64,"kind":"select","prompt":"Which word fills the gap? “They are in the garden.” Refer to the donkeys with a pronoun.","a":"___ فِي الْحَدِيقَةِ","options":["هُمْ","هِيَ","هُنَّ"],"b":"هِيَ","reason":"The pronoun points back to animals."},{"set":65,"kind":"select","prompt":"Which word fills the gap? “The gardens are beautiful.” Begin with the gardens.","a":"الْحَدَائِقُ ___","options":["الْجَمِيلَةُ","جَمِيلٌ","جَمِيلَةٌ"],"b":"جَمِيلَةٌ","reason":"The description gives new information, so it has no article."},{"set":66,"kind":"select","prompt":"Which word fills the gap? “They belong to Bilal.” Refer to the keys with a pronoun.","a":"___ لِبِلَالٍ","options":["هِيَ","هُوَ","هُمْ"],"b":"هِيَ","reason":"هِيَ replaces the keys, while لِبِلَالٍ identifies the owner."},{"set":67,"kind":"select","prompt":"Which word fills the gap? “Their bicycles are in front of the mosque.” Begin with the bicycles of the male students.","a":"___ أَمَامَ الْمَسْجِدِ","options":["دَرَّاجَاتُهُنَّ","دَرَّاجَاتُهُمْ","دَرَّاجَتُهُمْ"],"b":"دَرَّاجَاتُهُمْ","reason":"The long ات identifies several bicycles. The owners are the male students."},{"set":68,"kind":"select","prompt":"Which word fills the gap? “I have two brothers.” Use لِي for family.","a":"لِي ___","options":["أَخٌ","أَخَوَاتٌ","أَخَوَانِ"],"b":"أَخَوَانِ","reason":"The additional و is part of the dual of أَخٌ."},{"set":69,"kind":"select","prompt":"Which word fills the gap? “These are two books.”","a":"___ كِتَابَانِ","options":["هَذَانِ","هَؤُلَاءِ","هَذَا"],"b":"هَذَانِ","reason":"كِتَابٌ is masculine, so its pair takes هَذَانِ."},{"set":70,"kind":"select","prompt":"Which word fills the gap? “Both of them are in the room.” Use a pronoun.","a":"___ فِي الْغُرْفَةِ","options":["هُمْ","هُمَا","هُنَّ"],"b":"هُمَا","reason":"هُمَا tells us there are exactly two."},{"set":71,"kind":"select","prompt":"Which word fills the gap? “How many watches do you have?” Ask one man.","a":"كَمْ ___ عِنْدَكَ","options":["سَاعَاتٍ","سَاعَتَانِ","سَاعَةً"],"b":"سَاعَةً","reason":"The double fatḥah sits directly on ة, with no extra alif."},{"set":72,"kind":"select","prompt":"Which word fills the gap? “Three books.”","a":"ثَلَاثَةُ ___","options":["كُتُبٍ","كِتَابًا","كِتَابَانِ"],"b":"كُتُبٍ","reason":"With three the plural comes after the number in the genitive."},{"set":73,"kind":"select","prompt":"Which word fills the gap? “Six pens.”","a":"___ أَقْلَامٍ","options":["خَمْسَةُ","سِتَّةُ","أَرْبَعَةُ"],"b":"سِتَّةُ","reason":"سِتَّةُ means six. The shaddah tells you to double the t sound."},{"set":74,"kind":"select","prompt":"Which word fills the gap? “Eight days.”","a":"___ أَيَّامٍ","options":["سَبْعَةُ","سِتَّةُ","ثَمَانِيَةُ"],"b":"ثَمَانِيَةُ","reason":"Eight takes ثَمَانِيَةُ before the plural of a masculine noun."},{"set":75,"kind":"select","prompt":"Which word fills the gap? “Nine riyals.”","a":"___ رِيَالَاتٍ","options":["تِسْعَةُ","عَشَرَةُ","ثَمَانِيَةُ"],"b":"تِسْعَةُ","reason":"تِسْعَةُ is nine, one less than عَشَرَةُ."},{"set":76,"kind":"select","prompt":"Which word fills the gap? “One watch.” Include the number.","a":"سَاعَةٌ ___","options":["وَاحِدٌ","وَاحِدَةٌ","اثْنَتَانِ"],"b":"وَاحِدَةٌ","reason":"سَاعَةٌ is feminine singular, so وَاحِدَةٌ agrees with it."},{"set":77,"kind":"select","prompt":"Which word fills the gap? “Six female students.”","a":"___ طَالِبَاتٍ","options":["سِتَّةُ","خَمْسُ","سِتُّ"],"b":"سِتُّ","reason":"سِتُّ has a doubled ت but no extra ة."},{"set":78,"kind":"select","prompt":"Which word fills the gap? “Eight watches.”","a":"___ سَاعَاتٍ","options":["ثَمَانِي","ثَمَانِيَةُ","سَبْعُ"],"b":"ثَمَانِي","reason":"The singular سَاعَةٌ explains the form ثَمَانِي."},{"set":79,"kind":"select","prompt":"Which word fills the gap? “Ten days.”","a":"___ أَيَّامٍ","options":["عَشْرُ","عَشَرَةُ","تِسْعَةُ"],"b":"عَشَرَةُ","reason":"The singular يَوْمٌ calls for the form with ة."},{"set":80,"kind":"select","prompt":"Which word fills the gap? “Three male students.”","a":"___ طُلَّابٍ","options":["ثَلَاثُ","أَرْبَعَةُ","ثَلَاثَةُ"],"b":"ثَلَاثَةُ","reason":"The singular طَالِبٌ is masculine."},{"set":81,"kind":"select","prompt":"Which word fills the gap? “That classroom is spacious.” Use the shorter pointing word ذَاكَ.","a":"___ الْفَصْلُ وَاسِعٌ","options":["ذَاكَ","هَذَا","هَذِهِ"],"b":"ذَاكَ","reason":"ذَاكَ identifies the farther classroom."},{"set":82,"kind":"select","prompt":"Which word fills the gap? “Your pen is black.” Speak to one man and begin with the pen.","a":"قَلَمُكَ ___","options":["أَحْمَرُ","أَسْوَدُ","صَغِيرٌ"],"b":"أَسْوَدُ","reason":"أَسْوَدُ means black."},{"set":83,"kind":"select","prompt":"Which word fills the gap? “He returned after prayer.” Start with the verb.","a":"رَجَعَ ___ الصَّلَاةِ","options":["قَبْلَ","تَحْتَ","بَعْدَ"],"b":"بَعْدَ","reason":"بَعْدَ places the return after prayer."},{"set":84,"kind":"select","prompt":"Which word fills the gap? “This is Zaynab.”","a":"هَذِهِ ___","options":["زَيْنَبُ","زَيْنَبٌ","مَرْيَمُ"],"b":"زَيْنَبُ","reason":"The name زَيْنَبُ takes a single ḍammah here."},{"set":85,"kind":"select","prompt":"Which word fills the gap? “Uthman sat down.” Begin with the verb.","a":"جَلَسَ ___","options":["عُثْمَانٌ","عُثْمَانُ","عُثْمَانٍ"],"b":"عُثْمَانُ","reason":"This name has a single ḍammah as the subject."},{"set":86,"kind":"select","prompt":"Which word fills the gap? “The pen is black.” Begin with the pen.","a":"الْقَلَمُ ___","options":["أَسْوَدٌ","أَحْمَرُ","أَسْوَدُ"],"b":"أَسْوَدُ","reason":"The masculine colour أَسْوَدُ takes a single ending."},{"set":87,"kind":"select","prompt":"Which word fills the gap? “These are mosques.”","a":"هَذِهِ ___","options":["مَسَاجِدُ","مَسَاجِدٌ","مَسْجِدٌ"],"b":"مَسَاجِدُ","reason":"مَسَاجِدُ has the plural pattern with a single final vowel."},{"set":88,"kind":"select","prompt":"Which word fills the gap? “To Maryam.”","a":"إِلَى ___","options":["مَرْيَمِ","مَرْيَمَ","مَرْيَمٍ"],"b":"مَرْيَمَ","reason":"The name is genitive after إِلَى even though its visible ending is a fatḥah."},{"set":89,"kind":"select","prompt":"Which word fills the gap? “Ahmad’s book.” Start with the book.","a":"كِتَابُ ___","options":["أَحْمَدٍ","أَحْمَدُ","أَحْمَدَ"],"b":"أَحْمَدَ","reason":"The genitive ending for Ahmad is a single fatḥah here."},{"set":90,"kind":"select","prompt":"Which word fills the gap? “In hotels.” Keep the hotels indefinite.","a":"فِي ___","options":["فَنَادِقَ","فَنَادِقِ","الْفَنَادِقِ"],"b":"فَنَادِقَ","reason":"Without the article or a following owner, this genitive diptote takes fatḥah."},{"set":91,"kind":"select","prompt":"Which word fills the gap? “Three bags.”","a":"___ حَقَائِبَ","options":["ثَلَاثَةُ","ثَلَاثُ","أَرْبَعُ"],"b":"ثَلَاثُ","reason":"The singular حَقِيبَةٌ is feminine. The number therefore has no ة."}]
// Practice models use the same optional vowel grading as the lesson.
pairs[0][0]="“This is a key.”"
pairs[0][1]="هَذَا مِفْتَاحٌ"
pairs[0][2]="“This is a pen.”"
pairs[0][3]="هَذَا قَلَمٌ"
pairs[1][0]="“What is this?”"
pairs[1][1]="مَا هَذَا"
pairs[1][2]="“This is a door.”"
pairs[1][3]="هَذَا بَابٌ"
pairs[1][4]="مَا هَذَا asks about the object. The reply starts with هَذَا and names the object."
pairs[2][0]="“Is this a key?” Attach the question prefix to “this”."
pairs[2][1]="أَهَذَا مِفْتَاحٌ"
pairs[2][2]="“Is this a door?” Attach the question prefix to “this”."
pairs[2][3]="أَهَذَا بَابٌ"
pairs[3][0]="“This is a doctor.” Use the masculine form."
pairs[3][1]="هَذَا طَبِيبٌ"
pairs[3][2]="“This is a male teacher.” Use the masculine form."
pairs[3][3]="هَذَا مُعَلِّمٌ"
pairs[4][0]="“That is a pen.”"
pairs[4][1]="ذَلِكَ قَلَمٌ"
pairs[4][2]="“That is a door.”"
pairs[4][3]="ذَلِكَ بَابٌ"
pairs[5][0]="“Is that a key?” Attach the question prefix to “that”."
pairs[5][1]="أَذَلِكَ مِفْتَاحٌ"
pairs[5][2]="“Is that a doctor?” Ask about a man using the question prefix."
pairs[5][3]="أَذَلِكَ طَبِيبٌ"
pairs[6][0]="“A key and a pen.” Keep that order."
pairs[6][1]="مِفْتَاحٌ وَقَلَمٌ"
pairs[6][2]="“A door and a key.” Keep that order."
pairs[6][3]="بَابٌ وَمِفْتَاحٌ"
pairs[7][0]="“This is a doctor and that is a student.” Both people are men. Keep that order."
pairs[7][1]="هَذَا طَبِيبٌ وَذَلِكَ طَالِبٌ"
pairs[7][2]="“This is a merchant and that is a teacher.” Both people are men. Keep that order."
pairs[7][3]="هَذَا تَاجِرٌ وَذَلِكَ مُعَلِّمٌ"
pairs[7][4]="The first person is nearby. The second is farther away, so وَ joins directly to ذَلِكَ."
pairs[8][0]="“The key”"
pairs[8][1]="الْمِفْتَاحُ"
pairs[8][2]="“The mosque”"
pairs[8][3]="الْمَسْجِدُ"
pairs[9][0]="“The house is new.” Begin with the object."
pairs[9][1]="الْبَيْتُ جَدِيدٌ"
pairs[9][2]="“The book is open.” Begin with the object."
pairs[9][3]="الْكِتَابُ مَفْتُوحٌ"
pairs[10][1]="النَّجْمُ"
pairs[10][3]="الْقَلَمُ"
pairs[11][0]="“And the moon”"
pairs[11][1]="وَالْقَمَرُ"
pairs[11][2]="“And the pen”"
pairs[11][3]="وَالْقَلَمُ"
pairs[12][0]="“The pen is in the house.” Begin with the pen."
pairs[12][1]="الْقَلَمُ فِي الْبَيْتِ"
pairs[12][2]="“The book is on the chair.” Begin with the book."
pairs[12][3]="الْكِتَابُ عَلَى الْكُرْسِيِّ"
pairs[13][0]="“Where is the pen?”"
pairs[13][1]="أَيْنَ الْقَلَمُ"
pairs[13][2]="“Where is the key?”"
pairs[13][3]="أَيْنَ الْمِفْتَاحُ"
pairs[14][0]="“I am from Japan.” Begin with “I”."
pairs[14][1]="أَنَا مِنَ الْيَابَانِ"
pairs[14][2]="“I am from China.” Begin with “I”."
pairs[14][3]="أَنَا مِنَ الصِّينِ"
pairs[15][0]="“He went to the market.” Begin with the verb."
pairs[15][1]="ذَهَبَ إِلَى السُّوقِ"
pairs[15][2]="“He went out of the school.” Begin with the verb."
pairs[15][3]="خَرَجَ مِنَ الْمَدْرَسَةِ"
pairs[16][0]="“Bilal’s key”"
pairs[16][1]="مِفْتَاحُ بِلَالٍ"
pairs[16][2]="“Bilal’s desk”"
pairs[16][3]="مَكْتَبُ بِلَالٍ"
pairs[17][0]="“Whose notebook is this?” Begin with the item."
pairs[17][1]="دَفْتَرُ مَنْ هَذَا"
pairs[17][2]="“Whose pen is this?” Begin with the item."
pairs[17][3]="قَلَمُ مَنْ هَذَا"
pairs[18][0]="“Under the student’s chair” The student is male."
pairs[18][1]="تَحْتَ كُرْسِيِّ الطَّالِبِ"
pairs[18][2]="“Under the teacher’s desk” The teacher is male."
pairs[18][3]="تَحْتَ مَكْتَبِ الْمُعَلِّمِ"
pairs[18][4]="تَحْتَ puts the next noun in the genitive. That noun names a possession, so the owner follows it."
pairs[19][0]="“Bilal, where is the pen?” Call Bilal by name first."
pairs[19][1]="يَا بِلَالُ أَيْنَ الْقَلَمُ"
pairs[19][2]="“Bilal, where is the teacher?” Call Bilal by name first. The teacher is male."
pairs[19][3]="يَا بِلَالُ أَيْنَ الْمُعَلِّمُ"
pairs[20][0]="“Is this a watch?” Use the question prefix."
pairs[20][1]="أَهَذِهِ سَاعَةٌ"
pairs[20][2]="“This is a car.”"
pairs[20][3]="هَذِهِ سَيَّارَةٌ"
pairs[21][0]="“This is a female doctor.”"
pairs[21][1]="هَذِهِ طَبِيبَةٌ"
pairs[21][2]="“This is a female student.”"
pairs[21][3]="هَذِهِ طَالِبَةٌ"
pairs[21][4]="هَذِهِ points to a woman here. Both professions and student roles in these examples have feminine forms ending in ة."
pairs[22][0]="“This is an ear.”"
pairs[22][1]="هَذِهِ أُذُنٌ"
pairs[22][2]="“This is an eye.”"
pairs[22][3]="هَذِهِ عَيْنٌ"
pairs[23][0]="“The pen belongs to Bilal.” Begin with the pen."
pairs[23][1]="الْقَلَمُ لِبِلَالٍ"
pairs[23][2]="“The book belongs to the student.” Begin with the book. The student is male."
pairs[23][3]="الْكِتَابُ لِلطَّالِبِ"
pairs[24][0]="“That is a bag.”"
pairs[24][1]="تِلْكَ حَقِيبَةٌ"
pairs[24][2]="“That is a watch.”"
pairs[24][3]="تِلْكَ سَاعَةٌ"
pairs[25][0]="“Is that a female teacher?” Use the question prefix."
pairs[25][1]="أَتِلْكَ مُعَلِّمَةٌ"
pairs[25][2]="“That is a female merchant.”"
pairs[25][3]="تِلْكَ تَاجِرَةٌ"
pairs[26][0]="“That is a hen.”"
pairs[26][1]="تِلْكَ دَجَاجَةٌ"
pairs[26][2]="“This is a rooster.”"
pairs[26][3]="هَذَا دِيكٌ"
pairs[27][0]="“That is the teacher’s car.” The teacher is male."
pairs[27][1]="تِلْكَ سَيَّارَةُ الْمُعَلِّمِ"
pairs[27][2]="“That is the doctor’s watch.” The doctor is male."
pairs[27][3]="تِلْكَ سَاعَةُ الطَّبِيبِ"
pairs[28][0]="“This mosque (phrase)”"
pairs[28][1]="هَذَا الْمَسْجِدُ"
pairs[28][2]="“That car (phrase)”"
pairs[28][3]="تِلْكَ السَّيَّارَةُ"
pairs[29][0]="“This door is closed.”"
pairs[29][1]="هَذَا الْبَابُ مُغْلَقٌ"
pairs[29][2]="“That house is big.”"
pairs[29][3]="ذَلِكَ الْبَيْتُ كَبِيرٌ"
pairs[30][0]="“In that house”"
pairs[30][1]="فِي ذَلِكَ الْبَيْتِ"
pairs[30][2]="“On that desk”"
pairs[30][3]="عَلَى ذَلِكَ الْمَكْتَبِ"
pairs[31][0]="“He sat behind the teacher.” Begin with the verb. The teacher is male."
pairs[31][1]="جَلَسَ خَلْفَ الْمُعَلِّمِ"
pairs[31][2]="“He sat in front of the doctor.” Begin with the verb. The doctor is male."
pairs[31][3]="جَلَسَ أَمَامَ الطَّبِيبِ"
special[1].prompt="The line below is a statement. How would you turn it into “Is this a book?” using the question prefix?"
special[1].b="أَهَذَا كِتَابٌ"
special[2].b="ذَلِكَ قَلَمٌ"
special[3].b="بَيْتٌ وَكِتَابٌ"
special[7].b="هِيَ فِي الْبَيْتِ"
special[8].b="أَنَا مِنَ الْيَابَانِ"
special[11].prompt="The house belongs to one male student. How would you correct the phrase to mean “the student’s house”?"
special[11].b="بَيْتُ الطَّالِبِ"
special[14].b="هَذِهِ طَبِيبَةٌ"
special[15].b="هَذِهِ عَيْنٌ"
special[16].b="تِلْكَ سَيَّارَةٌ"
special[17].b="تِلْكَ سَاعَةُ بِلَالٍ"
gapPractice[35].reason="حَقِيبَةٌ is feminine, so three loses ة. The counted plural حَقَائِبَ is a diptote and takes fatḥah in the genitive."
