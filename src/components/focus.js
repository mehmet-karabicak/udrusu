function dashboardNotes(i,tips){
 // Set and lesson numbers are independent. Only link to notes the learner has earned.
 const refs=new Map()
 for(const match of tips.join(' ').matchAll(/\b(Set|Lesson)\s+(\d+)\b/gi)){
  const lesson=match[1].toLowerCase()==='lesson',n=Number(match[2])
  const first=lesson?(n-1)*4:n-1
  if(first<0||first>=course.length||(!lesson&&first===i))continue
  const indices=Array.from({length:lesson?4:1},(_,k)=>first+k)
  const done=indices.filter(k=>saved[k])
  const label=lesson?'Lesson '+n:'Set '+num(first)
  const title=lesson?outlines[n-1][0]:course[first][0]
  const text=label+' · '+title
  const underway=done.length>0||indices.some(k=>started[k])
  const status=underway?'In progress'+(lesson?' · '+done.length+'/4':''):'Ahead'
  refs.set(label,done.length===indices.length?button('Review '+text+' →','note('+first+')','relatedNote'):'<div class=relatedNote>'+status+' · '+text+'</div>')
 }
 const explanation=i===4?'The double vowel mark on <bdi lang=ar>رَجْعٌ</bdi> helps you recognise “a return”. The adjective <bdi lang=ar>بَعِيدٌ</bdi> (“far-fetched”) has the same ending because it describes that return.':tips[1]
 const timeless=text=>text.split(/(?<=[.!?])\s+/).filter(line=>!/(?:you’ll|we’ll|you will|we will|later|next (?:set|lesson)|(?:set|lesson)\s+\d+)/i.test(line)).join(' ')
 const notes=[timeless(tips[0]),timeless(explanation||'')].filter(Boolean)
 return notes.map(note=>'<p>'+note+'</p>').join('')+([...refs.values()].join('')|| (saved[i]?button('Review Set '+num(i)+' →','note('+i+')','relatedNote'):''))
}
function highlight(i){
let [ref,ar,en,tips]=extracts[i],had=/^[a-z]/.test(ref)
const [src,url]=citationFor(ref)
return '<div class="afreading '+(had?'sea':'gold')+'"><div class=row><small>From Set '+num(i)+'</small><a target="_blank" rel="noopener" href="'+url+'">'+src+' ↗</a></div><div class="arab '+(had?'hadith':'')+'" dir=rtl lang=ar>'+ar.split(' ').map((w,j)=>'<button class="meaning" data-gloss="'+meanings[i][j]+'">'+w+'</button>').join(' ')+'</div><details><summary>Translation</summary><div class=translated>'+en+'</div></details><details><summary>Grammar notes</summary>'+dashboardNotes(i,tips)+'</details></div>'
}
Object.assign(roots,{
'صلاة':['ص ل و','Feminine','صَلَوَات',''],
'طبيب':['ط ب ب','Masculine','أَطِبَّاء','طِبّ · medicine'],
'مهندس':['ه ن د س','Masculine','مُهَنْدِسُونَ','هَنْدَسَة · engineering'],
'تاجر':['ت ج ر','Masculine','تُجَّار','تِجَارَة · trade'],
'شمس':['ش م س','Feminine','شُمُوس',''],
'قمر':['ق م ر','Masculine','أَقْمَار',''],
'درس':['د ر س','Masculine','دُرُوس','مَدْرَسَة · school'],
'نجم':['ن ج م','Masculine','نُجُوم',''],
'ساعة':['س و ع','Feminine','سَاعَات',''],
'طالبة':['ط ل ب','Feminine','طَالِبَات','طَالِب · male student'],
'سيارة':['س ي ر','Feminine','سَيَّارَات','سَارَ · he travelled'],
'معلمة':['ع ل م','Feminine','مُعَلِّمَات','مُعَلِّم · male teacher'],
'طبيبة':['ط ب ب','Feminine','طَبِيبَات','طَبِيب · male doctor'],
'مهندسة':['ه ن د س','Feminine','مُهَنْدِسَات',''],
'ممرضة':['م ر ض','Feminine','مُمَرِّضَات','مَرِيض · ill'],
'حديقة':['ح د ق','Feminine','حَدَائِق',''],
'عين':['ع ي ن','Feminine','عُيُون',''],
'أذن':['أ ذ ن','Feminine','آذَان',''],
'كبير':['ك ب ر','Masculine','كِبَار','كَبِيرَة · big (feminine)'],
'جميل':['ج م ل','Masculine','جِمَال','جَمَال · beauty'],
'وردة':['و ر د','Feminine','وَرْدَات',''],
'بيضة':['ب ي ض','Feminine','بَيْضَات',''],
'دراجة':['د ر ج','Feminine','دَرَّاجَات',''],
'دفتر':['د ف ت ر','Masculine','دَفَاتِر','']
})
