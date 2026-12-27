import {data} from './site-data.mjs'
import {existsSync} from 'node:fs'
export const key=s=>s.normalize().trim().replace(/[.؟]$/,'')
export const lines=data.course.map(c=>c[3].split(/(?<=[.؟])\s+|\s*·\s*/u))
const files=new Map()
for(const [i,c] of data.course.entries()){
 const samples=[...lines[i],...[c[2],c[5]].flatMap(t=>t.match(/[\p{Script=Arabic}\p{M}]+(?: [\p{Script=Arabic}\p{M}]+)+/gu)||[])]
 let n=0
 for(const sample of samples){
  const k=key(sample)
  if(!k.includes(' ')||/←|  /.test(k)||files.has(k))continue
  files.set(k,'set-'+String(i+1).padStart(2,'0')+'-'+String(++n).padStart(2,'0')+'.mp3')
 }
}
export const manifest=[...files].map(([s,f])=>f+'   '+s+(s.startsWith('أَيْنَ ')?'؟':'')).join('\n')
export const recordings=Object.fromEntries([...files].filter(([,f])=>existsSync(new URL('../../public/audio/sentences/'+f,import.meta.url))).map(([s,f])=>[s,'/audio/sentences/'+f]))
