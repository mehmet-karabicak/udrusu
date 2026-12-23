import {createServer} from 'node:http'
import {page,api,health,hosted} from './server.mjs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const port=Number(process.env.PORT||3417)
if(hosted) await health()
const server=createServer(async(req,res)=>{
 try{
 res.setHeader('X-Content-Type-Options','nosniff')
 if(hosted)res.setHeader('Strict-Transport-Security','max-age=86400')
 const path=req.url.split('?')[0]
 let out
 if(path==='/healthz'){
   await health()
   res.writeHead(200,{'Cache-Control':'no-store'});res.end('ok');return
 }
 if(path==='/'&&['GET','HEAD'].includes(req.method))out=page()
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
