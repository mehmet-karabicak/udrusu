import { DatabaseSync } from 'node:sqlite'
import { randomBytes, createHash, timingSafeEqual, scrypt } from 'node:crypto'
import { promisify } from 'node:util'
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
const random=()=>randomBytes(32).toString('base64url')
const digest=x=>createHash('sha256').update(x).digest('hex')
const derive=async(p,s)=>promisify(scrypt)(p,s,64,{N:131072,r:8,p:1,maxmem:192*1024*1024})
let hashing=0
async function hash(p,s){
 if(hashing>=2)fail('Please try again in a few seconds.',429)
 hashing++
 try{return await derive(p,s)}finally{hashing--}
}
export const hosted=Boolean(process.env.RAILWAY_PROJECT_ID||process.env.UDRUSU_HOSTED)
let db,pool,ready
async function connect(){
 if(!hosted){init();return}
 if(!process.env.DATABASE_URL)throw Error('Missing DATABASE_URL')
 const {Pool}=await import('pg')
 pool=new Pool({connectionString:process.env.DATABASE_URL,max:8,connectionTimeoutMillis:5000})
 pool.on('error',err=>console.error('Database connection error',err.code))
 await pool.query(`
 CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,email TEXT UNIQUE NOT NULL,name TEXT NOT NULL,salt TEXT NOT NULL,password BYTEA NOT NULL,recovery TEXT,plan TEXT NOT NULL DEFAULT 'Free' CHECK(plan IN ('Free','Premium')),settings TEXT NOT NULL DEFAULT '{}',progress TEXT NOT NULL DEFAULT '{}',revision INTEGER NOT NULL DEFAULT 0);
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid TEXT REFERENCES users(id) ON DELETE CASCADE,expires BIGINT);
 CREATE TABLE IF NOT EXISTS course_admins(uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE);
 CREATE TABLE IF NOT EXISTS attempts(bucket TEXT PRIMARY KEY,n INTEGER,expires BIGINT);
 CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires);
 CREATE INDEX IF NOT EXISTS sessions_user ON sessions(uid);
 CREATE INDEX IF NOT EXISTS attempts_expiry ON attempts(expires);`)
}
export async function health(){
 await (ready??=connect())
 if(hosted)await pool.query('SELECT 1')
}
let cleanup=0
function init(){
 if(db)return
 const dir=process.env.HALA_DATA||join(process.cwd(),'.private')
 mkdirSync(dir,{recursive:true,mode:0o700})
 db=new DatabaseSync(join(dir,'hala.sqlite'))
 db.exec(`PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,email TEXT UNIQUE NOT NULL,name TEXT NOT NULL,salt TEXT NOT NULL,password BLOB NOT NULL,recovery TEXT,plan TEXT NOT NULL DEFAULT 'Free' CHECK(plan IN ('Free','Premium')),settings TEXT NOT NULL DEFAULT '{}',progress TEXT NOT NULL DEFAULT '{}',revision INTEGER NOT NULL DEFAULT 0);
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid TEXT REFERENCES users(id) ON DELETE CASCADE,expires INTEGER);
 CREATE TABLE IF NOT EXISTS course_admins(uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE);
 CREATE TABLE IF NOT EXISTS attempts(bucket TEXT PRIMARY KEY,n INTEGER,expires INTEGER);`)
}
function sql(statement){
 if(!hosted)return db.prepare(statement)
 let index=0
 const query=statement.replaceAll('?',()=>String.fromCharCode(36)+(++index)).replace('SET n=n+1','SET n=attempts.n+1')
 return {
  get:async(...args)=>(await pool.query(query,args)).rows[0],
  run:async(...args)=>({changes:(await pool.query(query,args)).rowCount})
 }
}
function fail(error,status=400){throw Object.assign(new Error(error),{publicError:true,status})}
const emailOf=x=>String(x||'').trim().toLowerCase()
function prefs(x){
 let o={}
 for(let [k,min,max] of [['arabic',24,56],['english',15,24],['question',18,34],['answer',16,32],['goal',5,60]]){let n=Number(x[k]);if(!Number.isInteger(n)||n<min||n>max)fail('Check your size and goal settings.');o[k]=n}
 if(!['full','guided','hidden'].includes(x.vowels))fail('Choose a vowel setting.')
 o.vowels=x.vowels;o.motivation=String(x.motivation||'').slice(0,50);o.language=String(x.language||'').slice(0,50)
 return o
}
function progress(x){
 if(!x||typeof x!=='object'||Array.isArray(x))fail('Invalid progress.')
 for(const [key,value] of Object.entries(x)){
 if(!['halaMeaning','halaStudy2','halaMadinaB1L1','halaMadinaB1L1Started','halaResume','halaTime'].includes(key)||typeof value!=='string')fail('Unknown progress field.')
 let data;try{data=JSON.parse(value)}catch{fail('Invalid progress data.')}
 const check=(v,d=0)=>{
 if(d>14)fail('Invalid record.')
 if(typeof v==='string'&&v.replaceAll('<span class="context">','').replaceAll('</span>','').replaceAll('<bdi>','').replaceAll('</bdi>','').includes('<'))fail('Invalid progress markup.')
 if(v&&typeof v==='object')for(const [k,item] of Object.entries(v)){if(k.includes('<'))fail('Invalid field.');check(item,d+1)}
}
check(data)
if(!data||typeof data!=='object'||Array.isArray(data))fail('Invalid record.')
 const int=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max
 if(key==='halaMeaning'&&(!int(data.done,6)||data.finished&&(!Array.isArray(data.finished)||!data.finished.every(i=>int(i,5)))))fail('Invalid extra lesson progress.')
 if(key==='halaResume'&&(!(data.i===-1||int(data.i,91))||!Array.isArray(data.queue)||!data.queue.every(n=>int(n,5))||!int(data.score,6)||!int(data.attempts,1000000)))fail('Invalid resume data.')
 if(key.startsWith('halaMadina'))for(const [i,val] of Object.entries(data))if(!int(+i,91)||(key.endsWith('Started')?val!==true:!int(val?.best,6)))fail('Invalid lesson record.')
 if(key==='halaStudy2'){
 for(const k of ['cards','errors','tests','known','stars'])if(data[k]!==undefined&&(!data[k]||typeof data[k]!=='object'||Array.isArray(data[k])))fail('Invalid reviews.')
 for(const item of Object.values(data.errors||{}))if(!int(item?.set,91)||(!item.task&&!int(item.n,5)))fail('Invalid review item.')
 for(const test of Object.values(data.tests||{}))if(!int(test?.best,20)||!Array.isArray(test.failed))fail('Invalid checkpoint.')
 }
 if(/"(__proto__|constructor|prototype)"\s*:/.test(JSON.stringify(data)))fail('Invalid record.')
 }
 return JSON.stringify(x)
}
export function page(){
 let html=readFileSync(join(process.cwd(),'Hala.app.html'),'utf8')
 if(hosted)html=html.replace('Local accounts don’t send email','We don’t send recovery emails').replace('Local accounts','Accounts')
 .replace('Your progress and study preferences stay on this computer.', 'Your account saves your progress and study preferences across devices.')
 .replace('Sign in to continue studying on this computer.', 'Sign in to continue studying.')
 .replace('Saved in the local udrusu database on this computer.', 'Your progress is saved to your udrusu account.')
 .replace('from the local database','from udrusu')
 .replace('This edition runs on your computer. Your local account saves progress here,','Your udrusu account saves your progress online,')
 .replace('Check that the local server is running, then refresh.', 'Check your connection and refresh.')
 return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"}})
}
export async function api(req){
 let headers={'Cache-Control':'no-store'},cookie=''
 function send(x,status=200){if(cookie)headers['Set-Cookie']='hala_session='+cookie+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+(cookie==='-'?0:2592000)+(hosted||new URL(req.url).protocol==='https:'?'; Secure':'');return Response.json(x,{status,headers})}
 try{
 const host=req.headers.get('host')
 const validHost=hosted?['udrusu.com',process.env.RAILWAY_PUBLIC_DOMAIN,process.env.APP_HOST].filter(Boolean).includes(host):/^(127\.0\.0\.1|localhost):\d+$/.test(host||'')
 if(!validHost||req.headers.get('origin')!==(hosted?'https://':'http://')+host||!req.headers.get('content-type')?.startsWith('application/json'))fail('Invalid request origin.',403)
 if(Number(req.headers.get('content-length'))>2000000)fail('Progress file too large.')
 await (ready??=connect())
 const now=Date.now(),body=await req.json(),act=body.action
 const token=digest((req.headers.get('cookie')||'').match(/(?:^|; *)hala_session=([^;]+)/)?.[1]||'')
 if(now>cleanup){cleanup=now+60000;(await sql('DELETE FROM sessions WHERE expires<?').run(now))}
 const me=(await sql('SELECT u.* FROM users u JOIN sessions s ON s.uid=u.id WHERE s.token=? AND s.expires>?').get(token,now))
 const publicData=async u=>({courseAdmin:!!(await sql("SELECT 1 FROM course_admins WHERE uid=?").get(u.id)),id:u.id,name:u.name,email:u.email,plan:u.plan,settings:JSON.parse(u.settings),progress:JSON.parse(u.progress),rev:u.revision})
 if(act==='load')return send({user:me?await publicData(me):null})
 if(act==='logout'){(await sql('DELETE FROM sessions WHERE token=?').run(token));cookie='-';return send({ok:true})}
 if(['register','login','reset','password','delete'].includes(act)){
 const email=me?.email||emailOf(body.email)
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)fail('Enter a valid email address.')
 let p=String(body.password||'')
 if(!p||p.length>256)fail('Enter your password.')
 await sql('DELETE FROM attempts WHERE expires<?').run(now)
 if(hosted){
 const ipBucket=digest('ip:'+req.headers.get('x-real-ip'))
 const hits=await sql('INSERT INTO attempts VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n').get(ipBucket,now+300000)
 if(hits.n>50)fail('Too many attempts. Try again later.',429)
 }
 const bucket=digest(email)
 await sql('INSERT INTO attempts VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1').run(bucket,now+300000)
 if(((await sql('SELECT n FROM attempts WHERE bucket=?').get(bucket))?.n||0)>12)fail('Too many attempts. Try again in five minutes.',429)
 let u=(await sql('SELECT * FROM users WHERE email=?').get(email))
 if(['password','delete'].includes(act)&&!me)fail('Sign in again.',401)
 if(me&&['login','register','reset'].includes(act))fail('Sign out first.')
 let recovery
 if(act==='register'||act==='reset'||act==='password'){
 if(p.length<12)fail('Use at least 12 characters for your new password.')
 if(act==='register'&&u)fail('This email is already registered. Sign in instead.')
 if(act==='reset'&&(!u||digest(String(body.code||'').trim())!==u.recovery))fail('The recovery code or email is incorrect.')
 if(act==='password'&&!timingSafeEqual(await hash(String(body.current||''),u.salt),u.password))fail('Your current password is incorrect.')
 let salt=random(),pw=await hash(p,salt)
 recovery=random()
 if(act==='register'){
 const name=String(body.name||'').trim().slice(0,48)
 if(!name)fail('Enter a display name.')
 await sql('INSERT INTO users(id,email,name,salt,password,recovery,progress) VALUES(?,?,?,?,?,?,?)').run(random(),email,name,salt,pw,digest(recovery),progress(body.progress||{}))
 }else{
 if(!(await sql('UPDATE users SET salt=?,password=?,recovery=? WHERE id=? AND salt=?').run(salt,pw,digest(recovery),u.id,u.salt)).changes)fail('Please try again.')
 await sql('DELETE FROM sessions WHERE uid=?').run(u.id)
 }
 u=(await sql('SELECT * FROM users WHERE email=?').get(email))
 }else{
 const pw=await hash(p,u?.salt||random())
 if(!u||!timingSafeEqual(pw,u.password)||!(await sql('SELECT id FROM users WHERE id=? AND salt=?').get(u.id,u.salt)))fail('Incorrect email or password.',401)
 if(act==='delete'){(await sql('DELETE FROM users WHERE id=?').run(me.id));cookie='-';return send({ok:true})}
 }
 await sql('DELETE FROM attempts WHERE bucket=?').run(bucket)
 cookie=random();(await sql('INSERT INTO sessions VALUES(?,?,?)').run(digest(cookie),u.id,now+2592000000))
 return send({user:await publicData(u),recovery})
 }
 if(!me||me.id!==body.id)fail('Your session changed. Reload and sign in.',401)
 if(act==='profile'){
 const name=String(body.name||'').trim().slice(0,48)
 if(!name)fail('Enter your name.')
 await sql('UPDATE users SET name=?,settings=? WHERE id=?').run(name,JSON.stringify(prefs(body.settings)),me.id)
 return send({ok:true})
 }
 if(act==='sync'){
 if(!(await sql('UPDATE users SET progress=?,revision=revision+1 WHERE id=? AND revision=?').run(progress(body.progress),me.id,body.rev)).changes)fail('Another tab saved newer progress. Reload before continuing.',409)
 return send({rev:body.rev+1})
 }
 fail('Unknown operation.')
 }catch(e){return send({error:e.publicError?e.message:'The account request failed. Please try again.'},e.status||500)}
}

