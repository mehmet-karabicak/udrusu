function quran(){
 const entries=extracts.flatMap((x,i)=>x&&!/^[a-z]/.test(x[0])&&saved[i]?[i]:[])
 libraryScreen('quran','<div class=qReader><small>Udrusu Foundations</small><h1>Qur’an</h1>'+
 (entries.length?entries.map(i=>'<section><h2>Set '+num(i)+' · '+course[i][0]+'</h2>'+usage(i,true).replace('id=gmeaning','class=glossOutput')+button('Grammar note →','note('+i+')')+'</section>').join(''):'<p>Your first excerpt will appear here after Set 01.</p>'+button('Open Set 01','lesson(0)','go'))+'</div>')
 el('studio').querySelectorAll('.meaning').forEach(b=>b.onclick=b.onfocus=b.onmouseenter=()=>word(b))
}
function word(b){b.closest('article').querySelector('.glossOutput').textContent=b.dataset.gloss}
