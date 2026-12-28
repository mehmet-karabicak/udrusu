// Local-only entry point. Reuse the website shell and its real notebook, dashboard and libraries.
import {readFileSync} from 'node:fs'
import {createServer} from 'node:http'
import {fileURLToPath} from 'node:url'
import {renderPage} from '../page.mjs'
import {lines,recordings,manifest} from './sentences.mjs'
import {data} from './site-data.mjs'
process.chdir(fileURLToPath(new URL('../../',import.meta.url)))
import {adapt,resources,lessonAudio} from './adapter.mjs'
createServer((req,res)=>{
 const path=req.url.split('?')[0]
 if(['/Udrusu-Sentences-01-05.txt','/Udrusu-Sentences-01-06.txt','/Udrusu-Sentences-01-07.txt'].includes(path)){
  res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8','Content-Disposition':'attachment; filename="Udrusu-Sentences-01-07.txt"'})
  return res.end(manifest.replace(/[ً-ْ]+(?=\p{L})/gu,'').replace(/[ّْ]/g,''))
 }
 if(/^\/audio\/effects\/(correct|wrong|complete)\.wav$/.test(path)||resources.has(path)){
  res.setHeader('Content-Type',path.endsWith('.wav')?'audio/wav':path.endsWith('.mp3')?'audio/mpeg':path.endsWith('.svg')?'image/svg+xml':'image/png')
  return res.end(readFileSync('public'+path))
 }
 if(path!=='/'){res.writeHead(404);return res.end()}
 const page=renderPage({hosted:false,adapt:(p,s)=>adapt(p,s,true),lessonAudio})
 res.writeHead(200,Object.fromEntries(page.headers))
 page.text().then(html=>res.end(html))
}).listen(Number(process.env.FOUNDATIONS_PORT || 3488),'127.0.0.1',()=>console.log('Udrusu · http://127.0.0.1:'+(process.env.FOUNDATIONS_PORT || 3488)+'/'))
