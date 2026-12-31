function path(){
let i=course.findIndex((_,j)=>!(j<acct.placed)&&!saved[j])
for(let n=1;n<=checkpoints.length;n++)if(eligible(n)&&!passed(n)&&!(checkpoints[n-1].end<=acct.placed))return -n
if(i<0){
 const outstanding=checkpoints.findIndex((_,j)=>!passed(j+1))
 if(outstanding>=0)return -(outstanding+1)
 i=course.findIndex((_,j)=>!saved[j])
}
if(i<0)return -7
return i
}
function resume(){let i=path();const a=acct.resume();if(a.i===i&&i>=0&&a.queue?.length&&allowed(i)){beginLesson(i);queue=[...a.queue];attempts=a.attempts;score=a.score;show();return}if(i===-7)graduation();else if(i<0)take(-i);else beginLesson(i)}
function reading(){
let max=sets().length
if(!max)return ''
let passages=[
[0,'هَذَا كِتَابٌ. هَذَا قَلَمٌ.','Which item comes second?','A pen|A book',0,'The second sentence ends in قَلَمٌ.'],
[4,'هَذَا مِفْتَاحٌ. ذَلِكَ بَيْتٌ.','Which item is nearby?','A key|A house',0,'هَذَا points to the nearby key.'],
[9,'الْبَابُ مُغْلَقٌ وَالْكِتَابُ مَفْتُوحٌ.','Which item is open?','The door|The book',1,'مَفْتُوحٌ describes the book.'],
[13,'أَيْنَ الْحَقِيبَةُ؟ هِيَ عَلَى الْكُرْسِيِّ.','Where is the bag?','On the chair|On the desk',0,'هِيَ refers to the bag. عَلَى means on.'],
[18,'الْقَلَمُ تَحْتَ كِتَابِ الطَّبِيبِ.','Whose book is above the pen?','The student’s|The doctor’s',1,'The pen is under the book. The final noun names the owner.'],
[23,'هَذِهِ سَاعَةٌ. السَّاعَةُ لِبِلَالٍ.','Who owns the watch?','Bilal|The speaker',0,'The attached لِـ marks ownership.'],
[26,'هَذِهِ دَجَاجَةٌ وَتِلْكَ بَطَّةٌ.','Which animal is closer?','The duck|The hen',1,'هَذِهِ introduces the hen.'],
[31,'جَلَسَ بِلَالٌ أَمَامَ الطَّالِبِ. الْكِتَابُ خَلْفَ بِلَالٍ.','Where is the student relative to Bilal?','Behind him|In front of him',0,'Bilal sat in front of the student, so the student is behind him.']
,[35,'الْكِتَابُ الْجَدِيدُ عِنْدَ الْمُدِيرِ. الْكِتَابُ الْقَدِيمُ عَلَى الْمَكْتَبِ.','Which book is on the desk?','The new one|The old one',1,'الْقَدِيمُ describes the second book.'],
[39,'أَذَهَبْتَ مَعَ أَبِيكَ؟ نَعَمْ، ذَهَبْتُ مَعَهُ.','The speaker is asked about أَبِيكَ (your father). Who accompanied the speaker?','His father|His teacher',0,'The ending هُ refers to the father in the question.']
,[43,'أَيْنَ أُخْتِي؟ هِيَ فِي الْغُرْفَةِ. فِيهَا أُمِّي أَيْضًا.','Who else is in the room with the sister? أَيْضًا means “also”.','The mother|The brother',0,'فِيهَا refers to the room, and أُمِّي means my mother.'],
[47,'ذَهَبَتْ مَرْيَمُ إِلَى الْجَامِعَةِ. الْحَقِيبَةُ الَّتِي عَلَى الْمَكْتَبِ لِمَرْيَمَ.','What belongs to Maryam?','The desk|The bag',1,'الَّتِي introduces a description of the bag.']
,[51,'هَؤُلَاءِ طَالِبَاتٌ جُدُدٌ. ذَهَبْنَ إِلَى الْجَامِعَةِ.','Who went to the university?','New female students|New male teachers',0,'طَالِبَاتٌ and the ending نَ point to the same group.'],
[55,'أَيْنَ ذَهَبْتُمْ؟ ذَهَبْنَا إِلَى بَيْتِنَا الْجَدِيدِ.','Whose new house did the speakers visit?','Their teacher’s|Their own',1,'The نَا on بَيْتِنَا means “our”.']
,
[59,'ذَهَبْنَا قَبْلَ الْأَذَانِ وَرَجَعْنَا بَعْدَ الصَّلَاةِ.','When did the speakers return?','Before the call|After prayer',1,'رَجَعْنَا means we returned. بَعْدَ means after.'],
[63,'الْأَقْلَامُ عَلَى الْمَكْتَبِ. هِيَ جَدِيدَةٌ.','What is new?','The pens|The desk',0,'هِيَ refers to the plural of pen.'],
[67,'دَرَّاجَاتُ الطُّلَّابِ خَلْفَ الْمَسْجِدِ. هِيَ جَمِيلَةٌ.','What is behind the mosque?','The students|Their bicycles',1,'The students own the bicycles.'],
[71,'عِنْدِي كِتَابَانِ وَقَلَمٌ.','How many books do I have?','Two|One',0,'كِتَابَانِ is dual.'],
[75,'ثَمَنُ الْكِتَابِ سَبْعَةُ رِيَالَاتٍ وَثَمَنُ الْقَلَمِ أَرْبَعَةُ رِيَالَاتٍ.','Which costs more?','The book|The pen',0,'Seven riyals is more than four.'],
[79,'أَمَامَ الْبَيْتِ ثَلَاثُ سَيَّارَاتٍ وَخَلْفَهُ سَبْعُ دَرَّاجَاتٍ.','What is behind the house?','Three cars|Seven bicycles',1,'خَلْفَهُ introduces the bicycles.'],
[83,'هَذَا قَلَمُ أَخِي. قَلَمِي أَسْوَدُ وَقَلَمُهُ أَحْمَرُ.','What colour is my brother’s pen?','Black|Red',1,'قَلَمُهُ refers to his pen.'],
[87,'هَذِهِ مَفَاتِيحُ وَتِلْكَ مَنَادِيلُ.','Which objects are farther away?','The handkerchiefs|The keys',0,'تِلْكَ points farther away.'],
[91,'فِي الْمَدِينَةِ خَمْسَةُ فَنَادِقَ وَسِتَّةُ مَسَاجِدَ.','Which are more numerous?','Hotels|Mosques',1,'There are five hotels and six mosques.']
].filter(x=>saved[x[0]])
if(!passages.length)return ''
let [j,a,p,options,b,r]=passages[today()%passages.length]
return {set:j,a,prompt:p,kind:'select',options:options.split('|'),b:options.split('|')[b],reason:r,key:'daily'+j}
}
function readToday(){const t=reading();if(t)start([t],'Daily reading')}
