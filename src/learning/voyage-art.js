function voyageArt(p,cover=false){
 const storm=p===2,sea=p<4
 const [sky,haze]=[['88b5c0','ffe2a4'],['497fa2','ffe2ac'],['172439','718995'],['68adb9','fff0b5'],['79a8a1','ffe0a0'],['cb8860','ffe1ab'],['b96650','ffcb82'],['643e65','ffb95e']][p]
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const town=(x,y,n)=>`<g transform="translate(${x} ${y})">${repeat(n,i=>{
 const h=25+(i*23)%53
 return `<g transform="translate(${i*39} ${-h})"><path fill="#${['e6ba7b','e7cd99','bd7951'][i%3]}" d="M0 0h40v${h}H0z"/><path fill="#764143" opacity=".46" d="M30 0h10v${h}H30z"/>${i%3?'':'<path fill="#397171" d="M0 0a16 16 0 0 1 32 0z"/>'}<path fill="#49363b" d="M6 18V9q4-8 8 0v9zm13 0V9q4-8 8 0v9z"/></g>`
 })}</g>`
 const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path fill="#513c32" d="M-11 0Q6-30-30-64L0-42 27-75 8-34 6 0Z"/>${repeat(21,i=>`<ellipse cx="${Math.sin(i*7)*43}" cy="${-73+Math.cos(i*5)*21}" rx="24" ry="16" fill="#${['244a44','456550','78824b','a5a454'][i%4]}"/>`)}</g>`
 const ship=`<g transform="translate(${[245,415,412,332][p]} 144) rotate(${storm?-13:0}) scale(${p===0?.65:1})"><path fill="#492d32" d="M-100-11Q-20 0 102-18L68 13H-71Z M-6-9V-130H-2V-9Z"/><path fill="#ffe6ae" d="M-10-126Q-30-60-94-21L-10-14Z M3-110Q80-76 77-26L3-18Z"/><path fill="#d3a369" d="M-10-126Q-20-39-94-21Q-32-59-10-126M3-110Q80-76 77-26Q50-90 3-110"/><path stroke="#e0a34e" fill="none" stroke-width="3" d="M-88-4Q0 5 89-10"/></g>`
 const bag=`<g transform="translate(${p===0?490:400} 167)"><ellipse rx="63" ry="8" fill="#361e2c" opacity=".5"/><rect x="-19" y="-65" width="38" height="30" rx="13" fill="none" stroke="#542e28" stroke-width="6"/><rect x="-44" y="-50" width="88" height="52" rx="9" fill="#941f28"/><path fill="#c63d30" stroke="#f3b450" stroke-width="2" d="M-42-47H42V-31L0-15-42-31Z"/><path fill="#ffcf75" d="M0-35l10 10-10 10-10-10z"/></g>`
 const bazaar=side=>`<g transform="translate(${side?800:0} 0) scale(${side?-1:1} 1)"><path fill="#774037" d="M0 0H240V169L0 200Z"/>${repeat(8,i=>`<path fill="${i%2?'#f8cf89':'#ae4731'}" d="M${i*34} 28h34l14 48q-17 25-34 0Z"/>`)}<path fill="#392e38" d="M40 161V119a31 31 0 0 1 62 0v42zm108 0V122a26 26 0 0 1 52 0v39z"/><path fill="#52342d" d="M0 145H255V200H0Z"/></g>`
 return `<svg class="voyageScene" viewBox="0 0 800 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${['Goods on the quay in Alexandria','A sailing ship bound for Jaffa','A ship in a storm','Jaffa harbour at sunrise','Olive trees beside the road to Jerusalem','Market stalls and an empty space','The red bag in the market','Al-Aqsa Mosque at sunset'][p]}">
 <defs><linearGradient id="vSky" x2="0" y2="1"><stop stop-color="#${sky}"/><stop offset=".72" stop-color="#${haze}"/></linearGradient></defs>
 <path fill="url(#vSky)" d="M0 0H800V200H0Z"/>
 ${storm?'<path fill="#fff6cd" d="M540 0l-38 51h18l-36 53 57-65h-21l38-39z"/>':'<circle cx="553" cy="74" r="39" fill="#fff1ad"/>'}
 <path fill="#736270" opacity=".55" d="M0 92Q120 30 294 103T590 91T800 64V200H0Z"/>
 ${sea?`${storm?'':town(p===3?460:-65,131,p===1?6:11)}
 <path fill="${storm?'#243350':'#266677'}" d="M0 129H800V200H0Z"/>${ship}
 ${repeat(5,i=>`<path fill="#${['3f8590','25566b','194458','33757a','153c50'][i]}" d="M-80 ${156+i*10} ${repeat(10,()=>`q25 ${storm?-36:-8} 50 0t50 0`)}v70H0Z"/>`)}
 ${repeat(60,i=>`<path stroke="#fff4bc" opacity=".5" d="M${i*117%800} ${159+i*17%41}h${8+i%25}"/>`)}
 ${storm?repeat(120,i=>`<path stroke="#efffff" opacity=".32" d="M${i*83%820} ${i*31%200}l-11 18"/>`):''}
 ${p===0?'<path fill="#844938" d="M315 200L429 145H800V200Z"/><path fill="#c78b4a" d="M556 168V96H659V168Z"/><path fill="#542b25" d="M567 96H576V168H567ZM636 96H645V168H636Z"/>'+bag:''}`:`
 ${town(0,150,21)}
 <path fill="#b68a50" d="M0 144H800V200H0Z"/><path fill="#ebbb78" d="M395 142L230 200H650L425 142Z"/>
 ${p===4?repeat(6,i=>tree(338-i*66,148+i*10,.4+i*.25)+tree(477+i*66,148+i*10,.4+i*.25)):
 p===7?`<path fill="#f1c888" d="M249 154V89H551V154Z"/><path fill="#374453" d="M344 89a56 51 0 0 1 112 0Z"/><path fill="#efbf70" d="M398 41V24H402V41Z"/>${repeat(9,i=>`<path fill="#49353f" d="M${258+i*33} 154v-32q12-29 24 0v32Z"/>`)}${tree(188,168,1.4)}${tree(606,169,1.4)}`:
 bazaar(false)+bazaar(true)+(p===6?bag:'<path fill="#573830" d="M308 172l-13-44h63l-5 44zm147 0-7-36h58l-9 36z"/><ellipse cx="326" cy="128" rx="32" ry="7" fill="#271d22"/><ellipse cx="477" cy="136" rx="29" ry="6" fill="#271d22"/>')}`}
 </svg>`
}
