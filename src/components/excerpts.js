function usage(index=lesson,reference=false){
if(!extracts[index])return ''
const [ref,ar,en,tip]=extracts[index],h=/^[a-z]/.test(ref),[src,url]=citationFor(ref)
if(reference){

 const tokens=ar.split(' ').map((word,j)=>'<button type=button class=meaning data-gloss="'+meanings[index][j]+'" aria-label="'+word+' — '+meanings[index][j]+'">'+word+'</button>').join(' ')
 const section=(label,copy)=>'<details><summary>'+label+'</summary><p>'+copy+'</p></details>'
 return '<article class="usage citation '+(h?'hadith':'verse')+'"><div class=sourceLine><small>'+(h?'Hadith · Excerpt':['43:2','85:21','91:1'].includes(ref)?'Qur’an · Verse':'Qur’an · Excerpt')+'</small><a target="_blank" rel="noopener" href="'+url+'">'+src+' ↗</a></div><div lang=ar dir=rtl>'+tokens+'</div><div id=gmeaning aria-live=polite>Choose a word for its meaning</div><div class=rendering>'+en+'</div>'+section('Grammar notes',tip[0])+(tip[1]?.trim()?section('For later',tip[1]):'')+'</article>'
}
return '<article class="usage '+(h?'hadith':'verse')+'"><a target="_blank" rel="noopener" href="'+url+'">'+src+' ↗</a><div lang=ar dir=rtl>'+ar.split(' ').map((word,i)=>'<button type="button" class="meaning" data-gloss="'+meanings[index][i]+'" aria-label="'+word+' — '+meanings[index][i]+'">'+word+'</button>').join(' ')+'</div><div>'+en+'</div><details><summary>Explore the grammar</summary><div class=guidance><strong>What to notice</strong>'+tip[0]+(tip[1]?.trim()?'<strong>For later</strong>'+tip[1]:'')+'</div></details></article>'
}
