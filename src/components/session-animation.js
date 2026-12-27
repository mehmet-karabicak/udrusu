function stampFlight(){
 const layer=document.createElement('div')
 layer.className='stampFlight'
 layer.setAttribute('aria-hidden','true')
 const w=innerWidth,h=innerHeight,small=w<650,size=Math.min(w*.18,h*.14,116)
 const star='/favicon.svg?v=kufic02k'
 const paths=[
 'M-10 68 C20 70 19 5 50 49 S85 103 111 36',
 'M106 18 C69 4 85 96 50 49 S12 31 -9 57',
 'M22 -8 C9 27 87 30 50 49 S-7 84 39 111',
 'M82 110 C101 73 14 74 50 49 S111 26 64 -10'
 ]
 const words=['عِلْمٌ','قَلَمٌ','كِتَابٌ','نُورٌ','حِكْمَةٌ','لُغَةٌ']
 const positions=small?[[26,20],[75,79],[74,29],[25,70]]:[[19,31],[81,70],[70,19],[30,82],[14,63],[86,37]]
 const scale=2200/1700
 layer.style.setProperty("--flight-scale",scale)
 layer.innerHTML='<svg width="100%" height="100%" viewBox="0 0 '+w+' '+h+'">'+paths.map((d,i)=>{
  let n=0
  const path=d.replace(/-?\d+/g,x=>Number(x)*(n++%2?h:w)/100)
  return '<path d="'+path+'" fill="none" stroke="#f7d386" stroke-width="'+(i<2?1.8:1)+'" pathLength="100" stroke-linecap="round" stroke-dasharray="24 100" stroke-dashoffset="24"/><g><image href="'+star+'" x="-24" y="-24" width="48" height="48"/></g>'
 }).join('')+'</svg><div class="flightSeal"></div>'+positions.map(([x,y],i)=>'<span lang="ar" dir="rtl" style="left:'+x+'%;top:'+y+'%">'+words[i]+'</span>').join('')
 document.body.append(layer)
 const seal=layer.querySelector('.flightSeal')
 seal.style.width=size+'px'
 layer.querySelector('svg').style.maskImage='radial-gradient(circle at 50% 49%,transparent '+size*.72+'px,black '+size*.96+'px)'
 const play=(node,frames,duration,delay=0)=>node.animate(frames,{duration:duration*scale,delay:delay*scale,fill:'both'})
 const fade=play(layer,[{opacity:0},{opacity:1,offset:180/2200},{opacity:1,offset:.72},{opacity:0}],1700)
 fade.onfinish=()=>layer.remove()
 const curves=[...layer.querySelectorAll('path')].map((path,i)=>{
  const stamp=path.nextElementSibling
  const delay=i*66
  for(const node of [path,stamp])play(node,[{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.78},{opacity:0}],1190,delay)
  return {path,stamp,delay,length:path.getTotalLength()}
 })
 layer.querySelectorAll('span').forEach((node,i)=>play(node,[
  {opacity:0,transform:'translate(-50%,-20%) scale(.76)'},
  {opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.32},
  {opacity:1,offset:.62},
  {opacity:0,transform:'translate(-50%,-85%) scale(1.08)'}
 ],870,70+i*83))
 play(seal,[{opacity:0,transform:'scale(.15) rotate(-90deg)'},{opacity:1,transform:'scale(1.14) rotate(6deg)',offset:.42},{opacity:1,transform:'scale(1) rotate(0deg)',offset:.7},{opacity:0,transform:'scale(.7)'}],1000,470)
 function tick(){
  if(!layer.isConnected)return
  const elapsed=fade.currentTime/scale
  curves.forEach(({path,stamp,delay,length},i)=>{
   const t=Math.max(0,Math.min(1,(elapsed-delay)/1190))
   const p=path.getPointAtLength(length*t)
   path.setAttribute('stroke-dashoffset',24-100*t)
   stamp.setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+((i%2?-1:1)*t*280)+') scale('+((small ? .72 : 1)*(i<2?1:.68))+')')
  })
  if(elapsed<1450)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
let greeted=false
function welcomeDashboard(hub){
 if(greeted)return
 const key='udrusu.dashboardFlight'
 try{if(sessionStorage.getItem(key)){greeted=true;return}}catch{}
 hub.closest("#front").classList.add("pendingFlight")
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting)||getComputedStyle(hub).visibility==='hidden')return
  observer.disconnect()
  hub.closest("#front").classList.remove("pendingFlight")
  if(greeted)return
  greeted=true
  try{sessionStorage.setItem(key,'1')}catch{}
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){hub.animate([{opacity:0},{opacity:1}],180);return}
  stampFlight()
 })
 observer.observe(hub.closest("#front"))
}
