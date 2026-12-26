const isolateArabic=text=>text.replace(/[\p{Script=Arabic}\u0640-\u065f\u0670]+(?: [\p{Script=Arabic}\u0640-\u065f\u0670]+)*/gu,word=>'<bdi class=inlineAr lang=ar dir=rtl>'+word+'</bdi>')
