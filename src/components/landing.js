function guest(){
$('front').classList.add('visitor')
$('front').querySelector('nav>div').innerHTML='<a href="#curriculum">Curriculum</a><a href="#pricing">Pricing</a><a href="#questions">FAQ</a>'+btn('Sign in',"auth('login')")+ '<a class="go beginLink" href="#plan">Get started</a>'
$('welcome').hidden=true;$('hub').hidden=true
if(!$('brand').querySelector('.signature'))$('brand').insertAdjacentHTML('beforeend','<span class=signature lang=ar dir=rtl>اُدْرُسُوا</span>')
const chapters=[
['This is…','هَذَا قَلَمٌ','Name nearby objects, introduce people and ask simple questions.','This is a pen.'],
['Near and far','ذَلِكَ بَيْتٌ','Point to things farther away and join ideas with وَ.','That is a house.'],
['The definite article','الْبَابُ مَفْتُوحٌ','Describe something specific and learn when to pronounce the l in al-.','The door is open.'],
['Places and journeys','أَيْنَ الْكِتَابُ؟','Ask where something is and see how prepositions change noun endings.','Where is the book?'],
['Possession and names','كِتَابُ الطَّالِبِ','Link two nouns to express ownership using iḍāfah.','The student’s book'],
['Feminine nouns','هَذِهِ حَقِيبَةٌ','Recognize feminine nouns, including those without a typical ending.','This is a bag.'],
['Pointing at a distance','تِلْكَ سَاعَةٌ','Choose a pointing word that fits both gender and distance.','That is a watch.'],
['Phrases and sentences','هَذَا الْكِتَابُ جَدِيدٌ','Build complete sentences from phrases and describe where things are.','This book is new.'],['Describing a noun','الْكِتَابُ الْجَدِيدُ','Learn how one article changes a sentence into a description.','The new book.'],['Possession and conversation','هَذَا أَخِي','Talk about family and belongings, then ask someone where they went.','This is my brother.'],['In it, and what I love','فِيهَا أَخِي','Refer back to a place and ask what someone loves.','My brother is in it.'],['Speaking to and about women','أَيْنَ كِتَابُكِ؟','Address one woman and describe what she did.','Where is your book?'],['These, those and they','هَؤُلَاءِ طُلَّابٌ جُدُدٌ','Recognize plural nouns, describe groups and say where they went.','These are new students.'],['You, we and which one?','أَيْنَ ذَهَبْتُمْ؟','Address a group, describe what you share and ask which one.','Where did you go?'],["Speaking to a group of women","مَنْ أَنْتُنَّ؟ نَحْنُ طَالِبَاتٌ","Ask where a group went and say when they returned.","Who are you? We are female students."],["When a plural takes هي","هَذَا كِتَابٌ. هَذِهِ كُتُبٌ","Connect things and animals to feminine singular words.","This is a book. These are books."],["Reading about people and things","تِلْكَ حَمِيرٌ. هِيَ فِي الْحَدِيقَةِ","Follow clues across descriptions, places and actions.","Those are donkeys. They are in the garden."],["Exactly two · المُثَنَّى","عِنْدِي كِتَابَانِ وَقَلَمَانِ","Introduce a pair, describe it and ask how many.","I have two books and two pens."],["Counting books and days","كِتَابٌ وَاحِدٌ. كِتَابَانِ. ثَلَاثَةُ كُتُبٍ","Build number phrases from one to ten with masculine nouns.","One book. Two books. Three books."],["Counting hours and nights","لِي أُخْتَانِ اثْنَتَانِ","Choose number forms from the gender of the singular noun.","I have two sisters."],["Reading checkpoint","فِي الْفَصْلِ ثَلَاثَةُ طُلَّابٍ. هُمْ مِنْ آسِيَا. بَعْضُهُمْ مِنْ بَاكِسْتَانَ","Read short accounts and check details against the Arabic.","Three students are in the classroom. They are from Asia. Some of them are from Pakistan."],["Words without tanwīn","هَذَا بِلَالٌ. هَذَا أَحْمَدُ","Recognize names, adjectives and plurals with special endings.","This is Bilal. This is Ahmad."],["The genitive and diptotes","مِنْ بِلَالٍ. مِنْ أَحْمَدَ","Read case endings after prepositions, in ownership phrases and after numbers.","From Bilal. From Ahmad."]]
const faqs=[
['Do I need to know the Arabic alphabet?','Yes. udrusu assumes you can read Arabic letters and basic vowel marks. You can start without knowing any grammar. The explanations are in English.'],
['Which Arabic will I learn?','udrusu follows the grammar sequence of Madina Book 1 with original exercises. You’ll work with written Arabic and see familiar patterns in Qur’an and hadith excerpts. The notes focus on language. For tafsir, consult a qualified teacher.'],
['What can I try without signing up?','The first set includes an explanation and six exercises. If you create an account in this tab afterwards, your completed set comes with you. All 23 lessons in Book 1 are free.'],
['Where is my progress saved?','This edition runs on your computer. Your local account saves progress here, and you can export a backup from your profile. If you used the earlier offline file, export your progress there and choose Import progress in your new account.'],
['Can I hide the vowel marks?','Yes. You can choose full harakat, shaddah only or no marks for reading. Exercises keep the vowel clues needed to answer. Arabic, English, questions and answer buttons each have their own size control.']]

const finished=!!JSON.parse(data.halaMadinaB1L1||'{}')[0]
$('course').innerHTML=`

<div role=main id=reader>
<section class=entrance>
<div><h1>You can read the Qur’an. Now learn to understand it.</h1>
<p>Study Arabic through the Madina books, with guided practice and examples from the Qur’an and hadith.</p>
${btn(finished?'Save my progress →':'Begin learning →',finished?'auth()':'trial()','go')}
<a href="#sample">Try a short example ↓</a></div>
<div class=portal>
<svg viewBox="0 0 460 476" aria-hidden="true" fill="none" stroke="currentColor">
<defs>
<g id="bloom"><path transform="rotate(0)" d="M0 -46 10 -24 0 -14 -10 -24Z M0 -14 6 -6 0 0 -6 -6Z M0 -46 17 -41 33 -33 10 -24"/><path transform="rotate(45)" d="M0 -46 10 -24 0 -14 -10 -24Z M0 -14 6 -6 0 0 -6 -6Z M0 -46 17 -41 33 -33 10 -24"/><path transform="rotate(90)" d="M0 -46 10 -24 0 -14 -10 -24Z M0 -14 6 -6 0 0 -6 -6Z M0 -46 17 -41 33 -33 10 -24"/><path transform="rotate(135)" d="M0 -46 10 -24 0 -14 -10 -24Z M0 -14 6 -6 0 0 -6 -6Z M0 -46 17 -41 33 -33 10 -24"/><path transform="rotate(180)" d="M0 -46 10 -24 0 -14 -10 -24Z M0 -14 6 -6 0 0 -6 -6Z M0 -46 17 -41 33 -33 10 -24"/><path transform="rotate(225)" d="M0 -46 10 -24 0 -14 -10 -24Z M0 -14 6 -6 0 0 -6 -6Z M0 -46 17 -41 33 -33 10 -24"/><path transform="rotate(270)" d="M0 -46 10 -24 0 -14 -10 -24Z M0 -14 6 -6 0 0 -6 -6Z M0 -46 17 -41 33 -33 10 -24"/><path transform="rotate(315)" d="M0 -46 10 -24 0 -14 -10 -24Z M0 -14 6 -6 0 0 -6 -6Z M0 -46 17 -41 33 -33 10 -24"/></g>
<pattern id="inlay" width="76" height="76" patternUnits="userSpaceOnUse">
<use href="#bloom" transform="translate(38 38) scale(.82)"/>
<path d="M0 0 19 8 8 19Z M76 0 57 8 68 19Z M0 76 19 68 8 57Z M76 76 57 68 68 57Z"/>
</pattern>
<path id="vault" d="M22 476V253Q22 132 158 74Q211 51 230 23Q249 51 302 74Q438 132 438 253V476"/>
</defs>
<path fill="url(#inlay)" opacity=".48" stroke="none" d="M2 476V2H458V476H438V253Q438 132 302 74Q249 51 230 23Q211 51 158 74Q22 132 22 253V476Z"/>
<path opacity=".65" d="M2 476V2H458V476M9 476V9H451V476"/>
<use href="#vault" stroke-width="2"/>
<use href="#vault" transform="translate(8 9) scale(.965 1)"/>
<use href="#vault" transform="translate(12 15) scale(.948 1)" opacity=".55"/>
<use href="#bloom" transform="translate(230 129) scale(.65)"/>
<path d="M230 51V95M230 163V175M100 377H212M248 377H360M230 367 240 377 230 387 220 377Z"/>
<path d="M230 372 235 377 230 382 225 377Z" fill="currentColor"/>
</svg>
<span lang=ar dir=rtl>اُدْرُسُوا</span></div>
</section>
<section class=opening id=sample>
<div><h2>Two letters change the meaning.</h2><p>Arabic can express a whole sentence in two words. See how adding the word for “the” changes what you’re saying.</p></div>
<div id=discovery aria-live=polite></div>
</section>
<section class=verse><div><h2>In the Qur’an</h2><p>Choose any Arabic word to see what it means and how it fits into the verse.</p>
<a target=_blank rel=noopener href="https://quran.com/21/50">Qur’an 21:50 · excerpt ↗</a></div><div>
<div dir=rtl lang=ar>${['وَهَذَا','ذِكْرٌ','مُبَارَكٌ'].map((w,i)=>btn(w,'glossDemo('+i+')')).join(' ')}</div>
<div class=translation>“And this is a blessed reminder.”</div>
<div id=verseNote aria-live=polite aria-atomic=true></div></div>
</section>
<section class=journey>
<header><h2>Madina Arabic</h2><p>Book 1 &nbsp; / &nbsp; 23 lessons</p></header><div class=contents>
${[['01–08','Build a sentence','Start with “this” and “that”. Learn how two letters turn a sentence into a phrase.'],['09–16','Follow a conversation','See how endings change when you speak to a friend, a sister or a group.'],['17–23','Read a passage','Work out who did what, count objects and follow a story across several sentences.']].map(([n,t,p])=>'<div><small>'+n+'</small><h3>'+t+'</h3><p>'+p+'</p></div>').join('')}
<a href="#curriculum">Explore all 23 lessons →</a></div></section>
<section id=plan><div><h2>What brings you to Arabic?</h2><p>Choose a focus for your study plan. You can change it as you learn.</p></div><div>
<div>${goals.map((g,i)=>btn(g,'pickGoal('+i+')')).join('')}</div>
<p id=goalNote aria-live=polite></p>
${btn(finished?'Save my progress →':'Create a free account →','auth()','go')}</div>
</section>
<div id=questions class=split><div><h2>Common questions</h2></div><div>${faqs.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')}</div></div>

</div>
<div id=library hidden><a href="#">← Back to the introduction</a><div id=bookMap class=split><div><small>Madina · Book 1</small><h2>All 23 lessons</h2><p>92 practice sets · 552 exercises</p><p>Each lesson builds on the last. Six checkpoints bring familiar words together in new ways, with a final review after Lesson 23.</p>${btn(finished?'Repeat the first set':'Start Lesson 1','trial()','outlineBtn')}</div>
<div>${chapters.map(([name,ar,p,en],i)=>'<details name="courseMap"><summary><span>'+String(i+1).padStart(2,'0')+'</span>'+name+'</summary><p>'+p+'</p><div class=miniExample><bdi lang=ar>'+ar+'</bdi>'+en+'</div></details>').join('')}</div></div>
</div>
${publicPricing()}
<footer><strong>udrusu</strong><span>Arabic for Muslim learners</span><a href="#pricing">Pricing</a><a href="#brand">Back to top ↑</a></footer>`
discover(0)
glossDemo(0)
showPage()
}
function showPage(){
if(user||!$('library'))return
const book=location.hash==='#curriculum'
const pricing=location.hash==='#pricing'
$('pricing').hidden=!pricing
$('reader').hidden=book||pricing
$('library').hidden=!book
if(book||pricing||!location.hash)window.scrollTo(0,0)
else if(['#questions','#plan','#brand','#sample'].includes(location.hash))document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
window.addEventListener('hashchange',showPage)
function discover(n){
const words=['هَذَا كِتَابٌ','هَذَا <span>الْ</span>كِتَابُ','هَذَا الْكِتَابُ <span>جَدِيدٌ</span>']
$('discovery').innerHTML='<div class=ink dir=rtl lang=ar>'+words[n]+'</div><div class=translation>'+['This is a book.','This book…','This book is new.'][n]+'</div>'+[
'<p>What happens if we add <bdi lang=ar>الـ</bdi> (“the”) to the word for “book”?</p>'+btn('Add <bdi lang=ar>الـ</bdi>','discover(1)','go'),
'<p>Now we know which book, but the thought is unfinished. Which word would make it say “This book is new”?</p>'+btn('كَبِيرٌ · big','hintDemo(0)','guess')+btn('جَدِيدٌ · new','discover(2)','guess')+btn('قَدِيمٌ · old','hintDemo(1)','guess')+'<div id=tryNote></div>',
'<p>Exactly. Adding <bdi lang=ar>الـ</bdi> gave us “this book”. The last word tells us something about it. You’ve just used your first grammar rule.</p>'+btn('Continue learning →','trial()','go')
][n]+(n?btn('Start over','discover(0)','again'):'')
if(n)$('discovery').querySelector('button').focus({preventScroll:true})
}
function hintDemo(i){$('tryNote').textContent='That would mean “This book is '+(i?'old':'big')+'.” Which word means “new”?'}
function glossDemo(i){
document.querySelectorAll('.verse button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
const [parts,note]=[
 [[['وَ','and'],['هَذَا','this']],'In Arabic, “and” attaches to the next word. Here the two parts mean “and this”.'],
 [[['ذِكْرٌ','a reminder']],'The verse calls the Qur’an a reminder. The next word tells us what kind of reminder it is.'],
 [[['مُبَارَكٌ','blessed']],'In Arabic, “blessed” comes after “reminder”. In English, we say “a blessed reminder”.']
][i]
$('verseNote').innerHTML='<div class=glossParts dir=rtl>'+parts.map(([ar,en])=>'<span dir=ltr><bdi lang=ar dir=rtl>'+ar+'</bdi>'+en+'</span>').join('')+'</div><p>'+note+'</p>'
}
const goals=['Understand the Qur’an','Understand my Salah','Read hadith','Study grammar','Speak Arabic']
function pickGoal(i){
sessionStorage.setItem('introGoal',goals[i])
document.querySelectorAll('#plan div button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
$('goalNote').textContent=['Look for the gold Qur’an passages in each lesson.','Start by noticing familiar words in the verses you recite.','Look for turquoise hadith excerpts as you study.','Your grammar library grows with every set you finish.','Try reading both sides of each dialogue aloud.'][i]+' We’ll carry this goal into setup.'
}
