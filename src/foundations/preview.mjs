// Loopback only. No account service, database or production credentials.
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url))
const files=new Map(['index.html','engine.mjs','course.mjs','app.mjs','style.css','../styles/tokens.css','../styles/fonts.css','../styles/arabic-font.css','../../public/favicon.svg'].map(f=>['/'+f.split('/').pop(),f]))
files.set('/','index.html')
for(const id of ['01/word-06','03/word-27','03/word-28','01/word-02','03/word-25','03/word-34','03/word-36']){
 const path='/audio/lesson-'+id+'.mp3'
 files.set(path,'../../public'+path)
}
const mime={html:'text/html',css:'text/css',mjs:'text/javascript',svg:'image/svg+xml',mp3:'audio/mpeg'}
createServer((req,res)=>{
 const name=files.get(req.url.split('?')[0])
 if(!name){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':mime[name.split('.').pop()],'Cache-Control':'no-store'})
 res.end(read(name))
}).listen(3487,'127.0.0.1',()=>console.log('Foundations at http://127.0.0.1:3487/'))

