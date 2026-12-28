import {readFileSync} from 'node:fs'
import {createServer} from 'node:http'
import {resources,passageOnly} from './src/foundations/adapter.mjs'
import {page,api,canListen,health,hosted,lessonAudio,sendWeeklyReports} from './server.mjs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const port=Number(process.env.PORT||3417)
if(hosted){
 await health()
 const tick=()=>sendWeeklyReports().catch(()=>console.error('Weekly delivery unavailable'))
 setInterval(tick,30*60*1000).unref()
 tick()
}
const icons=new Map([['/favicon.ico','image/x-icon'],['/favicon.svg','image/svg+xml'],['/apple-touch-icon.png','image/png']])
for(const name of ['correct','wrong','complete'])icons.set('/audio/effects/'+name+'.wav','audio/wav')
for(const path of resources)if(path.endsWith('.wav'))icons.set(path,'audio/wav');else if(path.endsWith('.mp3'))icons.set(path,'audio/mpeg')
for(const path of lessonAudio)icons.set(path,'audio/mpeg')
const server=createServer(async(req,res)=>{
 try{
 res.setHeader('X-Content-Type-Options','nosniff')
 if(hosted)res.setHeader('Strict-Transport-Security','max-age=86400')
 const path=req.url.split('?')[0]
 let out
 if(icons.has(path)&&['GET','HEAD'].includes(req.method)){
  const restricted=passageOnly.has(path)
  if(restricted&&!await canListen(req.headers.cookie)){res.writeHead(403,{'Cache-Control':'no-store'});res.end();return}
  const icon=readFileSync('public'+path)
  res.writeHead(200,{'Content-Type':icons.get(path),'Cache-Control':restricted?'private, no-store':'public, max-age=86400'})
  res.end(icon);return
 }
 if(path==='/healthz'){
   await health()
   res.writeHead(200,{'Cache-Control':'no-store'});res.end('ok');return
 }
 if(['/', '/foundations','/foundations/'].includes(path)&&['GET','HEAD'].includes(req.method))out=page(path!=='/')
 else if(path==='/api'&&req.method==='POST'){
 let chunks=[],size=0
 for await(const chunk of req){if((size+=chunk.length)>2000000){res.writeHead(413);res.end();return}chunks.push(chunk)}
 out=await api(new Request('http://127.0.0.1:'+port+'/api',{method:'POST',headers:req.headers,body:Buffer.concat(chunks)}))
 }else{res.writeHead(404);res.end();return}
 res.writeHead(out.status,Object.fromEntries(out.headers));res.end(Buffer.from(await out.arrayBuffer()))
 }catch(err){console.error('Request failed',err.code);res.writeHead(503);res.end()}
})
server.listen(port,hosted?'0.0.0.0':'127.0.0.1',()=>console.log('udrusu listening on port '+port))
process.once('SIGTERM',()=>server.close(()=>process.exit(0)))
