// Each line has a contextual gloss for every tappable word.
export const voyage=[
 ['فِي الْإِسْكَنْدَرِيَّةِ جَهَّزَ التَّاجِرُ بِضَاعَتَهُ.','In Alexandria, the merchant prepared his goods.','in|Alexandria|prepared|the merchant|his goods'],
 ['وَضَعَ التَّمْرَ فِي حَقِيبَةٍ حَمْرَاءَ.','He put the dates in a red bag.','he put|the dates|in|a bag|red'],
 ['رَكِبَ التَّاجِرُ السَّفِينَةَ.','The merchant boarded the ship.','boarded|the merchant|the ship'],
 ['خَرَجَتِ السَّفِينَةُ مِنَ الْمِينَاءِ إِلَى يَافَا.','The ship left the harbour for Jaffa.','left|the ship|from|the harbour|for|Jaffa'],
 ['فِي اللَّيْلِ جَاءَتْ عَاصِفَةٌ.','At night, a storm came.','in|the night|came|a storm'],
 ['قَالَ التَّاجِرُ: يَا رَبِّ، اِحْفَظْنَا.','The merchant said, “My Lord, keep us safe.”','said|the merchant|O|my Lord|protect us'],
 ['فِي الصَّبَاحِ هَدَأَ الْبَحْرُ.','In the morning, the sea grew calm.','in|the morning|grew calm|the sea'],
 ['وَصَلَتِ السَّفِينَةُ إِلَى مِينَاءِ يَافَا بِسَلَامٍ.','The ship reached Jaffa harbour safely.','arrived|the ship|at|the harbour of|Jaffa|safely'],
 ['خَرَجَ التَّاجِرُ مِنْ يَافَا إِلَى الْقُدْسِ.','The merchant left Jaffa for Jerusalem.','left|the merchant|from|Jaffa|for|Jerusalem'],
 ['مَشَى بَيْنَ أَشْجَارِ الزَّيْتُونِ.','He walked among the olive trees.','he walked|among|trees of|the olive'],
 ['فِي السُّوقِ فَتَحَ التَّاجِرُ حَقَائِبَهُ.','In the market, the merchant opened his bags.','in|the market|opened|the merchant|his bags'],
 ['قَالَ: أَيْنَ حَقِيبَتِي الْحَمْرَاءُ؟','He said, “Where is my red bag?”','he said|where|my bag|red'],
 ['قَالَ رَجُلٌ: وَجَدْتُ حَقِيبَتَكَ عَلَى الطَّرِيقِ.','A man said, “I found your bag on the road.”','said|a man|I found|your bag|on|the road'],
 ['أَعْطَاهُ الْحَقِيبَةَ فَشَكَرَهُ التَّاجِرُ.','He gave him the bag, and the merchant thanked him.','he gave him|the bag|so he thanked him|the merchant'],
 ['عِنْدَ الْغُرُوبِ دَخَلَ التَّاجِرُ الْمَسْجِدَ الْأَقْصَى.','At sunset, the merchant entered Al-Aqsa Mosque.','at|sunset|entered|the merchant|the mosque|Al-Aqsa'],
 ['قَالَ: الْحَمْدُ لِلَّهِ.','He said, “All praise belongs to Allah.”','he said|all praise|belongs to Allah']
]
export const voyageVocabulary={}
for(const [head,meaning,...forms] of [
 ['فِي','in'],['الْإِسْكَنْدَرِيَّةُ','Alexandria','الْإِسْكَنْدَرِيَّةِ'],['جَهَّزَ','he prepared'],['تَاجِرٌ','a merchant','التَّاجِرُ'],['بِضَاعَةٌ','goods','بِضَاعَتَهُ'],
 ['وَضَعَ','he put'],['تَمْرٌ','dates','التَّمْرَ'],['حَقِيبَةٌ','a bag','حَقِيبَةٍ','حَقِيبَتِي','حَقِيبَتَكَ','الْحَقِيبَةَ'],['حَمْرَاءُ','red (feminine)','حَمْرَاءَ','الْحَمْرَاءُ'],
 ['رَكِبَ','he boarded'],['سَفِينَةٌ','a ship','السَّفِينَةَ','السَّفِينَةُ'],['خَرَجَ','he left','خَرَجَتِ'],['مِنْ','from','مِنَ'],['مِينَاءٌ','a harbour','الْمِينَاءِ','مِينَاءِ'],['إِلَى','to'],['يَافَا','Jaffa'],
 ['لَيْلٌ','night','اللَّيْلِ'],['جَاءَ','he came','جَاءَتْ'],['عَاصِفَةٌ','a storm'],['قَالَ','he said'],['يَا','O'],['رَبٌّ','a lord','رَبِّ'],['حَفِظَ','he protected','اِحْفَظْنَا'],
 ['صَبَاحٌ','a morning','الصَّبَاحِ'],['هَدَأَ','he grew calm'],['بَحْرٌ','a sea','الْبَحْرُ'],['وَصَلَ','he arrived','وَصَلَتِ'],['سَلَامٌ','peace','بِسَلَامٍ'],
 ['الْقُدْسُ','Jerusalem','الْقُدْسِ'],['مَشَى','he walked'],['بَيْنَ','between, among'],['أَشْجَارٌ','trees','أَشْجَارِ'],['زَيْتُونٌ','olives','الزَّيْتُونِ'],
 ['سُوقٌ','a market','السُّوقِ'],['فَتَحَ','he opened'],['حَقَائِبُ','bags','حَقَائِبَهُ'],['أَيْنَ','where'],['رَجُلٌ','a man'],['وَجَدَ','he found','وَجَدْتُ'],['عَلَى','on'],['طَرِيقٌ','a road','الطَّرِيقِ'],
 ['أَعْطَى','he gave','أَعْطَاهُ'],['شَكَرَ','he thanked','فَشَكَرَهُ'],['عِنْدَ','at'],['غُرُوبٌ','sunset','الْغُرُوبِ'],['دَخَلَ','he entered'],['مَسْجِدٌ','a mosque','الْمَسْجِدَ'],['الْأَقْصَى','Al-Aqsa'],['حَمْدٌ','praise','الْحَمْدُ'],['اللَّهُ','Allah','لِلَّهِ']
])for(const form of [head,...forms])voyageVocabulary[form]=[head,meaning]
