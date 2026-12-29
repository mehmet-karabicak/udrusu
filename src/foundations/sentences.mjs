import {twelvePhrases} from './lesson-twelve-audio.mjs'
import {elevenPhrases} from './lesson-eleven-audio.mjs'
import {tenPhrases} from './lesson-ten-audio.mjs'
import {ninePhrases} from './lesson-nine-audio.mjs'
import {eightPhrases} from './lesson-eight-audio.mjs'
import {sevenPhrases} from './lesson-seven-audio.mjs'
import {sixPhrases} from './lesson-six-audio.mjs'
import {data} from './site-data.mjs'
import {existsSync} from 'node:fs'
export const key=s=>s.normalize().trim().replace(/[.؟]$/,'')
export const lines=data.course.map((c,i)=>(i===31||i===43||i===47)?c[3].split('\n'):c[3].split(/(?<=[.؟])\s+|\s*·\s*/u))
const files=new Map()
for(const [i,c] of data.course.entries()){
 const samples=[...lines[i].flatMap(line=>line.split(/(?<=[.؟])\s+/u)),...[c[2],c[5]].flatMap(t=>t.match(/[\p{Script=Arabic}\p{M}]+(?: [\p{Script=Arabic}\p{M}]+)+/gu)||[])]
 let n=0
 for(const sample of samples){
  const k=key(sample)
  if(!k.includes(' ')||/←|  /.test(k)||files.has(k))continue
  files.set(k,'set-'+String(i+1).padStart(2,'0')+'-'+String(++n).padStart(2,'0')+'.mp3')
 }
}
export const dialogueClips={}
const counts=[0,0]
lines[31].forEach((turn,i)=>{
 for(const sentence of turn.split(/(?<=[.؟])\s+/u)){
  const path='/audio/sentences/set-32-'+(i%2?'maryam':'bilal')+'-'+String(++counts[i%2]).padStart(2,'0')+'.mp3'
  if(existsSync(new URL('../../public'+path,import.meta.url)))dialogueClips[key(sentence)]=path
 }
})
export const manifest=[...files.keys()].map(s=>s+(s.startsWith('أَيْنَ ')?'؟':'')).join('\n')
export const recordings=Object.fromEntries([...files].filter(([,f])=>existsSync(new URL('../../public/audio/sentences/'+f,import.meta.url))).map(([s,f])=>[s,'/audio/sentences/'+f]))

Object.assign(recordings,sixPhrases,sevenPhrases,eightPhrases,ninePhrases,tenPhrases,elevenPhrases,twelvePhrases)
recordings[key('فِي الْحَقِيبَةِ')]='/audio/sentences/in-bag.wav'
recordings[key('عَلَى الْحَقِيبَةِ')]='/audio/sentences/on-bag.wav'
recordings[key('عَلَى الْمَكْتَبِ الْكَبِيرِ')]='/audio/sentences/large-desk.wav'
