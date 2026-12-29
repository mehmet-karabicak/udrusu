import {studyPalettes} from './palettes.mjs'

// Source colours are the original design. Keep each tone's relative luminance
// and alpha, even for one-off outlines, gradients and translucent shadows.
const rgb=hex=>hex.match(/../g).map(pair=>parseInt(pair,16))
const linear=x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4
export const luminance=channels=>channels.reduce((sum,c,i)=>sum+linear(c/255)*[.2126,.7152,.0722][i],0)

const greenSurfaces=new Set(('e9ede6 dcded6 d6d9cf dcddd4 daded7 abafa5 dedfd6 cccfc4 d3d7cd d7dbd2 dedfd5 ebeee6 dadfd6 edf1eb e8eee5 cad3c8 e3eae2 eef2ec d8ded3 e5ece4 eeefe7 d7ded5 ccd4ca f1f2e9 f0f4ec eef1e8 dedfd4 eef4ed e8eee6 e7ede6 ebf1ea d7dbd0 d8dcd2 e9eee6 edf1e6 e0e4d9 dce1d7 edf1ea dce0d5 e8eee7 edf0e9 e9eee7 e0e4d8 a1aa94 eaf0e7 b9bfaf eeefe6 eef0e7 98ac96 e4e5d8 edf1e9 d6dacf 8d957e 879884').split(' '))
function themed(hex){
 const [r,g,b]=rgb(hex)
 // Narrow hue band excludes the independent achievement and feedback colours.
 return (r>g&&b>=r&&b-r<=(r-g)*.55+2)||greenSurfaces.has(hex)
}

export function recolour(hex,base){
 const target=luminance(rgb(hex))
 const ink=rgb(base.slice(1))
 // Follow the selected hue from black to its rich midtone, then to white.
 const peak=ink.map(c=>c*128/Math.max(...ink))
 const at=t=>peak.map(c=>Math.round(t<=1?c*t:c+(255-c)*(t-1)))
 let low=0,high=2
 for(let i=0;i<16;i++){
  const mid=(low+high)/2
  if(luminance(at(mid))<target)low=mid
  else high=mid
 }
 const best=[at(low),at(high)].sort((a,b)=>Math.abs(luminance(a)-target)-Math.abs(luminance(b)-target))[0]
 return '#'+best.map(c=>c.toString(16).padStart(2,'0')).join('')
}

const cache=new Map()
export function themePage(html){
 const shades=new Set(['302033','6c4a70','3e2b40','2b1e2c','644567'])
 const replace=css=>css.replace(/#([a-f0-9]{6})([a-f0-9]{2})?\b/gi,(full,source,alpha='')=>{
  const hex=source.toLowerCase()
  if(!themed(hex))return full
  shades.add(hex+alpha)
  return 'var(--study-'+hex+alpha+','+full+')'
 })
 const page=html.replace(/(<style\b[^>]*>)([\s\S]*?)<\/style>/gi,(_,tag,css)=>tag+replace(css)+'</style>')
 const rules=Object.entries(studyPalettes).map(([key,[,ink,accent,deep]])=>{
  const vars=Array.from(shades,tone=>{
   if(key==='aubergine')return '--study-'+tone+':#'+tone
   const hex=tone.slice(0,6)
   const id=key+hex
   const y=luminance(rgb(hex))
   if(!cache.has(id))cache.set(id,recolour(hex,y<.011?deep:y<.034?ink:accent))
   return '--study-'+tone+':'+cache.get(id)+tone.slice(6)
  })
  const preview='.readingSample[data-preview-palette="'+key+'"]'
  if(key==='aubergine')return preview+'{'+vars.join(';')+'}'
  return preview+',html[data-palette="'+key+'"]{'+vars.join(';')+'}'
 })
 return page.replace('</style>',rules.join('')+'</style>')
}
