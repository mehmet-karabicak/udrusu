const outlines=[
['This is…','Name a nearby object, ask who or what it is, and confirm or correct a guess.','مَا هَذَا؟ هَذَا كِتَابٌ.','What is this? This is a book.'],
['Near and far','Distinguish “this” from “that” and attach وَ to link two ideas.','هَذَا قَلَمٌ وَذَلِكَ كِتَابٌ.','This is a pen and that is a book.'],
['The definite article','Use الـ for “the”, describe an object and read sun and moon letters in connected speech.','الْبَابُ مَفْتُوحٌ.','The door is open.'],
['Places and journeys','Ask where someone is, choose a pronoun, and follow a route. Learn why the final vowel of a noun changes after a preposition.','أَيْنَ الْكِتَابُ؟ هُوَ عَلَى الْمَكْتَبِ.','Where is the book? It is on the desk.']]
const words=[
'Pointing|هَذَا|this (masculine);Nouns|كِتَابٌ|book;Nouns|قَلَمٌ|pen;Nouns|مِفْتَاحٌ|key',
'Questions|مَا|what;Nouns|بَابٌ|door',
'Questions|أَ|yes or no question prefix;Replies|نَعَمْ|yes;Replies|لَا|no;Nouns|مَسْجِدٌ|mosque',
'Questions|مَنْ|who;People|طَالِبٌ|male student;People|مُعَلِّمٌ|male teacher;People|طَبِيبٌ|doctor',
'Pointing|ذَلِكَ|that (masculine);Nouns|بَيْتٌ|house',
'People|مُهَنْدِسٌ|engineer;Phrases|مَنْ ذَلِكَ؟|Who is that?',
'Connectors|وَ|and (attached);Phrases|وَهَذَا|and this;Phrases|وَذَلِكَ|and that',
'People|تَاجِرٌ|merchant;Phrases|وَمَنْ|and who;Phrases|وَمَا|and what',
'Articles|الـ|the;Nouns|كُرْسِيٌّ|chair',
'Descriptions|مَفْتُوحٌ|open;Descriptions|مُغْلَقٌ|closed;Descriptions|جَدِيدٌ|new;Descriptions|كَبِيرٌ|big',
'Nouns|شَمْسٌ|sun;Nouns|قَمَرٌ|moon;Nouns|دَرْسٌ|lesson;Nouns|نَجْمٌ|star',
'Phrases|وَالْبَيْتُ|and the house;Phrases|وَالشَّمْسُ|and the sun',
'Prepositions|فِي|in;Prepositions|عَلَى|on;Nouns|مَكْتَبٌ|desk;Nouns|حَقِيبَةٌ|bag',
'Questions|أَيْنَ|where;Pronouns|هُوَ|he or it (masculine);Pronouns|هِيَ|she or it (feminine);People|طَالِبَةٌ|female student;Nouns|سَاعَةٌ|watch',
'Pronouns|أَنَا|I;Pronouns|أَنْتَ|you (one male);Prepositions|مِنْ|from · مِنَ before الـ;Places|الْهِنْدُ|India;Places|الْيَابَانُ|Japan;Places|الصِّينُ|China;Phrases|مِنْ أَيْنَ أَنْتَ؟|Where are you from?',
'Prepositions|إِلَى|to;Verbs|ذَهَبَ|he went;Verbs|خَرَجَ|he went out;Places|مَدْرَسَةٌ|school;Places|سُوقٌ|market'
].flatMap((row,set)=>row.split(';').map(item=>{let [group,ar,en]=item.split('|');return {group,ar,en,set,unit:Math.floor(set/4)}}))
extracts.push(
['1:4','مَالِكِ يَوْمِ الدِّينِ','Master of the Day of Judgment.',['Read يَوْمِ الدِّينِ as “the Day of Judgment”. Arabic puts “day” first and the noun identifying it second.','The whole excerpt links three nouns. Later you’ll see how a linked phrase can itself be part of a longer one.']],
['114:1','بِرَبِّ النَّاسِ','With the Lord of mankind.',['Look at رَبِّ النَّاسِ. “Lord” comes before “mankind”. You can see the article on the second noun.','The attached بِـ explains the ending on رَبِّ. The next set shows how a preposition affects the first noun in a pair.']],
['20:6','تَحْتَ الثَّرَى','Under the soil.',['Find تَحْتَ, the same word you used for “under the desk”.','The final ى hides the case ending. Later you’ll learn why some nouns don’t show a visible change.']],
['19:12','يَا يَحْيَىٰ','O Yahya!',['Allah addresses Yahya by name. Notice يَا directly before the name.','Unlike بِلَالُ, this name ends in ى. Later we’ll study why the final vowel is not visible.']],
['12:108','هَذِهِ سَبِيلِي','This is my way.',['Recognize هَذِهِ. The word for “way” is used as feminine here, even without ة. Set 23 explores this pattern.','The final ي means “my”. You’ll learn how to attach pronouns to nouns later.']],
['101:7','فِي عِيشَةٍ رَاضِيَةٍ','In a life of contentment.',['Find ة twice. Because the first word follows فِي it ends in ـٍ. Read عِيشَةٍ as ʿīshatin when continuing.','The describing word رَاضِيَةٍ matches the noun. We’ll study this agreement later.']],
['91:1','وَالشَّمْسِ وَضُحَاهَا','By the sun and its brightness.',['Remember the sun from Set 11? الشَّمْسِ is feminine even without ة. The ending هَا in the next word refers back to the sun.','We’ll study attached pronouns and the first وَ used for an oath later. The second وَ is the familiar “and”.']],
['1:2','الْحَمْدُ لِلَّهِ','All praise belongs to Allah.',['Look for لِـ at the start of لِلَّهِ. The same relationship appears in الْكِتَابُ لِبِلَالٍ.','The name Allah has its own spelling and pronunciation rules. For now, recognize what لِـ means here.']])
meanings.push(['Master','of the Day','of Judgment'],['With the Lord','of mankind'],['Under','the soil'],['O','Yahya'],['This','my way'],['In','a life','of contentment'],['By the sun','and its brightness'],['All praise','belongs to Allah'])
outlines.push(['Possession and names'],['Feminine nouns and belonging'])
;['Nouns|دَفْتَرٌ|notebook;Phrases|كِتَابُ بِلَالٍ|Bilal’s book','Nouns|دُكَّانٌ|shop;Questions|كِتَابُ مَنْ|whose book','Location|تَحْتَ|under','Address|يَا|calling someone;Nouns|اِسْمٌ|name;People|اِبْنٌ|son','Pointing|هَذِهِ|this (feminine);Nouns|سَيَّارَةٌ|car (feminine)','People|مُعَلِّمَةٌ|female teacher;People|طَبِيبَةٌ|female doctor;People|مُهَنْدِسَةٌ|female engineer','Nouns|يَدٌ|hand (feminine);Nouns|عَيْنٌ|eye (feminine);Nouns|أُذُنٌ|ear (feminine)','Prepositions|لِـ|for · belongs to;Questions|لِمَنْ|for whom'].forEach((row,i)=>row.split(';').forEach(item=>{const [group,ar,en]=item.split('|');words.push({group,ar,en,set:i+16,unit:i<4?4:5})}))
