import {studyPalettes} from './src/palettes.mjs'
import {benefits,prices} from './src/membership.mjs'
import {askAI,validAsk} from './src/tutor.mjs'
import { DatabaseSync } from 'node:sqlite'
import { randomBytes, createHash, timingSafeEqual, scrypt } from 'node:crypto'
import { parseEnv, promisify } from 'node:util'
import {adapt,lessonAudio as foundationAudio} from './src/foundations/adapter.mjs'
import {data as foundationData} from './src/foundations/site-data.mjs'
import {renderPage} from './src/page.mjs'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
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
import {weekSummary,topics} from './src/learning/week.mjs'
import {deliver} from './mail.mjs'
import {randomInt} from 'node:crypto'
const mailEnabled=()=>Boolean(process.env.RESEND_API_KEY&&(hosted||process.env.NODE_ENV==='test'))
import {placementResult,placementDraft} from './src/placement.mjs'
const mailSchema=`
 CREATE TABLE IF NOT EXISTS account_setup(
 uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 answers TEXT NOT NULL DEFAULT '[]');
 CREATE TABLE IF NOT EXISTS placement(
 uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, placed INTEGER NOT NULL);

 CREATE TABLE IF NOT EXISTS tutor_budget(month TEXT PRIMARY KEY,spent INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS weekly_sent(uid TEXT REFERENCES users(id) ON DELETE CASCADE, week INTEGER, PRIMARY KEY(uid,week));
 CREATE TABLE IF NOT EXISTS email_codes(
  purpose TEXT NOT NULL, address TEXT NOT NULL, secret TEXT NOT NULL,
  expires BIGINT NOT NULL, tries INTEGER NOT NULL, PRIMARY KEY(purpose,address));
 CREATE TABLE IF NOT EXISTS verified_emails(
  uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE);
 CREATE INDEX IF NOT EXISTS email_expiry ON email_codes(expires);`
const verified=async u=>!!(await sql('SELECT uid FROM verified_emails WHERE uid=?').get(u.id))
async function markVerified(u){
 return (await sql('INSERT INTO verified_emails(uid) VALUES(?) ON CONFLICT(uid) DO NOTHING').run(u.id)).changes
}
async function notify(kind,email,code,data){
 try{await deliver(kind,email,code,data)}catch{console.error('Unable to deliver',kind)}
}
async function issue(email,purpose,ip){
 const now=Date.now(),address=digest(email)
 if(!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)||email.length>254)fail('Enter a valid email address.')
 await sql('DELETE FROM attempts WHERE expires<?').run(now)
 await sql('DELETE FROM email_codes WHERE expires<?').run(now)
 for(const [key,limit] of [['mail-ip:'+ip,25],['mail-to:'+address,5]]){
  const row=await sql('INSERT INTO attempts VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n').get(digest(key),now+900000)
  if(row.n>limit)fail('Too many requests. Try again in 15 minutes.',429)
 }
 const u=await sql('SELECT id FROM users WHERE email=?').get(email)
 const code=String(randomInt(100000000)).padStart(8,'0')
 const secret=digest(purpose+address+code)
 const result=await sql('INSERT INTO email_codes VALUES(?,?,?,?,0) ON CONFLICT(purpose,address) DO UPDATE SET secret=excluded.secret,expires=excluded.expires,tries=0 WHERE email_codes.expires<=?').run(purpose,address,secret,now+900000,now+840000)
 if(!result.changes)fail('Please wait a minute before requesting another code.',429)
 if(purpose==='reset'){
  if(u)void notify('reset',email,code)
  return
 }
 try{await deliver('verify',email,code)}catch{
  await sql('DELETE FROM email_codes WHERE secret=?').run(secret)
  fail('We couldn’t send your code. Please try again shortly.',503)
 }
}
async function consume(email,purpose,code){
 const address=digest(email)
 const row=await sql('UPDATE email_codes SET tries=tries+1 WHERE purpose=? AND address=? AND expires>? AND tries<5 RETURNING secret').get(purpose,address,Date.now())
 const secret=digest(purpose+address+String(code||'').trim())
 if(!row||row.secret!==secret||!(await sql('DELETE FROM email_codes WHERE secret=? AND address=? AND purpose=?').run(secret,address,purpose)).changes)fail('Invalid or expired code. Request a new code if needed.')
}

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
 CREATE INDEX IF NOT EXISTS attempts_expiry ON attempts(expires);
 ${mailSchema}`)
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
 db.exec(`PRAGMA foreign_keys=ON; CREATE TABLE IF NOT EXISTS demo_plans(uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, info TEXT NOT NULL); PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,email TEXT UNIQUE NOT NULL,name TEXT NOT NULL,salt TEXT NOT NULL,password BLOB NOT NULL,recovery TEXT,plan TEXT NOT NULL DEFAULT 'Free' CHECK(plan IN ('Free','Premium')),settings TEXT NOT NULL DEFAULT '{}',progress TEXT NOT NULL DEFAULT '{}',revision INTEGER NOT NULL DEFAULT 0);
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid TEXT REFERENCES users(id) ON DELETE CASCADE,expires INTEGER);
 CREATE TABLE IF NOT EXISTS course_admins(uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE);
 CREATE TABLE IF NOT EXISTS attempts(bucket TEXT PRIMARY KEY,n INTEGER,expires INTEGER);
 ${mailSchema}`)
}
function sql(statement){
 if(!hosted)return db.prepare(statement)
 let index=0
 const query=statement.replaceAll('?',()=>'$'+(++index)).replace('SET n=n+1','SET n=attempts.n+1')
 return {
  all:async(...args)=>(await pool.query(query,args)).rows,
  get:async(...args)=>(await pool.query(query,args)).rows[0],
  run:async(...args)=>({changes:(await pool.query(query,args)).rowCount})
 }
}
function fail(error,status=400){throw Object.assign(new Error(error),{publicError:true,status})}
const emailOf=x=>String(x||'').trim().toLowerCase()
function prefs(x){
 let o={}
 for(let [k,min,max] of [['arabic',24,56],['english',15,24],['question',18,34],['answer',16,32],['goal',5,60]]){let n=Number(x[k]);if(!Number.isInteger(n)||n<min||n>max)fail('Check your size and goal settings.');o[k]=n}
 if(!['full','guided','hidden','adaptive'].includes(x.vowels))fail('Choose a vowel setting.')
 if(x.theme!==undefined&&!['light','dark'].includes(x.theme))fail('Choose a display theme.')
 o.weeklyEmail=x.weeklyEmail===true
 if(x.palette!==undefined&&(typeof x.palette!=='string'||!Object.hasOwn(studyPalettes,x.palette)))fail('Choose a colour palette.')
 o.palette=x.palette??'aubergine'
 o.theme=x.theme??'light'
 o.vowels=x.vowels;o.motivation=String(x.motivation||'').slice(0,50);o.language=String(x.language||'').slice(0,50)
 return o
}
function effectiveSettings(u){
 const settings=JSON.parse(u.settings)
 if(u.plan!=='Premium')settings.palette='aubergine'
 if(!benefits(u.plan).adaptive&&settings.vowels==='adaptive')settings.vowels='full'
 if(!benefits(u.plan).weekly)settings.weeklyEmail=false
 return settings
}
function checkStudy(data,me){
 const limits=benefits(me?.plan)
 if(limits.notes===null)return
 const before=JSON.parse(JSON.parse(me?.progress||'{}').halaStudy2||'{}')
 const keys=Object.keys(data.journal||{})
 if(keys.length>limits.notes&&keys.some(k=>!Object.hasOwn(before.journal||{},k)))fail('Free notebooks hold 10 entries.',403)
 for(const [k,v] of Object.entries(data.readers||{})){
  if(v&&!before.readers?.[k])fail('Premium reading.',403)
 }
}
function progress(x,me,size=20){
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
 checkStudy(data,me)
 for(const k of ['journal','days','concepts'])if(data[k]!=null&&(typeof data[k]!=='object'||Array.isArray(data[k])))fail('Invalid study record.')
 for(const [key,entry] of Object.entries(data.journal||{})){
  if(!/^(?:[0-9]|[1-8][0-9]|9[01])-(?:example|rule|source|q[0-5])$/.test(key))fail('Invalid notebook source.')
  for(const field of ['note','highlight']){
   if(typeof entry?.[field]!=='string')fail('Invalid notebook entry.')
   try{if(decodeURIComponent(entry[field]).length>1200)throw Error()}catch{fail('Invalid notebook text.')}
  }
 }
 for(const [day,r] of Object.entries(data.days||{})){
  if(!/^\d{1,6}$/.test(day)||!r||!['answers','right','sets','words'].every(k=>int(r[k],1000000))||r.right>r.answers)fail('Invalid daily totals.')
  for(const [id,counts] of Object.entries(r.topics||{}))if(!/^\d+$/.test(id)||!topics[id]||!Array.isArray(counts)||counts.length!==2||!counts.every(v=>int(v,1000000)))fail('Invalid topic totals.')
 }
 for(const [id,c] of Object.entries(data.concepts||{})){
  if(!/^\d+$/.test(id)||!topics[id]||!Array.isArray(c?.questions)||!Array.isArray(c.recent)||!c.recent.every(v=>int(v,1))||!int(c.lastSet,91)||!int(c.days,1000000)||!int(c.due,1000000))fail('Invalid concept progress.')
 }
 for(const k of ['cards','errors','tests','known','stars'])if(data[k]!==undefined&&(!data[k]||typeof data[k]!=='object'||Array.isArray(data[k])))fail('Invalid reviews.')
 if(data.attempts!==undefined){
  if(!data.attempts||typeof data.attempts!=='object'||Array.isArray(data.attempts))fail('Invalid checkpoint progress.')
  for(const [n,d] of Object.entries(data.attempts)){
   if(!/^[1-6]$/.test(n)||!Array.isArray(d?.questions)||d.questions.length!==size||!Array.isArray(d.marks)||d.marks.length>=size||d.marks.some(m=>typeof m!=='boolean'))fail('Invalid checkpoint progress.')
   for(const t of d.questions){
    if(!int(t?.set,91)||(Number(n)!==6&&Math.floor(t.set/16)!==Number(n)-1)||!['tiles','write','change','fix','select','match','vowel'].includes(t.kind)||![t.prompt,t.b,t.reason].every(v=>typeof v==='string')||t.a!=null&&typeof t.a!=='string')fail('Invalid checkpoint question.')
    if(['tiles','select'].includes(t.kind)&&(!Array.isArray(t.options)||t.options.length<2||!t.options.every(v=>typeof v==='string')))fail('Invalid checkpoint options.')
   }
  }
 }
 for(const item of Object.values(data.errors||{}))if(!int(item?.set,91)||(!item.task&&!int(item.n,5)))fail('Invalid review item.')
 for(const {report,history=[]} of Object.values(data.tests||{})){
 if(!Array.isArray(history))fail('Invalid report history.')
 for(const r of (report?[...history,report]:history))if(!r||(!Array.isArray(r.sets)||r.sets.length!==size||!r.sets.every(i=>int(i,91))||!Array.isArray(r.marks)||r.marks.length!==size||!r.marks.every(m=>typeof m==='boolean')||!int(r.date,8640000000000000)))fail('Invalid report card.')
 }
 for(const test of Object.values(data.tests||{}))if(!int(test?.best,20)||!Array.isArray(test.failed))fail('Invalid checkpoint.')
 }
 if(/"(__proto__|constructor|prototype)"\s*:/.test(JSON.stringify(data)))fail('Invalid record.')
 }
 return JSON.stringify(x)
}
// Local simulator only. Never assign a real subscription or collect payment.
function demo(u,action){
 if(hosted||!u)return null
 db.exec('BEGIN IMMEDIATE')
 try{
  const row=db.prepare('SELECT info FROM demo_plans WHERE uid=?').get(u.id)
  const info=JSON.parse(row?.info||'{"history":[]}')
  const now=Date.now()
  function renew(at){
   const d=new Date(at),day=d.getUTCDate()
   d.setUTCDate(1)
   d.setUTCMonth(d.getUTCMonth()+(info.cycle==='annual'?12:1))
   d.setUTCDate(Math.min(info.anchor||day,new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()))
   info.end=d.getTime()
   info.history.unshift({at,cycle:info.cycle,cents:prices[info.cycle]})
  }
  while(info.end&&info.end<=now){
   if(info.cancelled)info.end=null
   else renew(info.end)
  }
  if(action){
   if(Object.hasOwn(prices,action)&&!info.end&&u.plan==='Free'){
    info.cycle=action;info.cancelled=false;info.anchor=new Date(now).getUTCDate();renew(now)
   }else if(info.end&&['cancel','resume'].includes(action))info.cancelled=action==='cancel'
   else fail('This plan change is unavailable.',409)
  }
  if(info.end)u.plan='Premium'
  const json=JSON.stringify(info)
  if((row||action)&&row?.info!==json)db.prepare('INSERT OR REPLACE INTO demo_plans VALUES(?,?)').run(u.id,json)
  db.exec('COMMIT')
  return info
 }catch(e){db.exec('ROLLBACK');throw e}
}
import {readers as foundationReadings} from './src/foundations/adapter.mjs'
import {voyage,voyageVocabulary} from './src/voyage.mjs'
import {morning,morningVocabulary} from './src/damascus.mjs'
export function page(){return renderPage({hosted,lessonAudio:foundationAudio,adapt})}
function studyData(user){
 return JSON.parse(user?.progress||'{}').foundationsV1||{}
}
function saveStudy(input,user){
 const previous=JSON.parse(user?.progress||'{}')
 const checked=JSON.parse(progress(input,user&&{...user,progress:JSON.stringify(studyData(user))},6))
 return JSON.stringify({...previous,foundationsV1:checked})
}

export async function canListen(cookie=''){
 const session=cookie.match(/(?:^|; *)hala_session=([^;]+)/)?.[1]
 if(!session)return false
 await (ready??=connect())
 const user=await sql('SELECT u.plan FROM users u JOIN sessions s ON s.uid=u.id WHERE s.token=? AND s.expires>?').get(digest(session),Date.now())
 return benefits(user?.plan).audio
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
 const billing=demo(me)
 const remaining=async u=>Math.max(0,benefits(u.plan).questions-((await sql('SELECT n FROM attempts WHERE bucket=?').get(digest('tutor:'+Math.floor(now/86400000)+':learner:'+u.id)))?.n||0))
 const publicData=async u=>({setup:await sql('SELECT answers FROM account_setup WHERE uid=? AND NOT EXISTS (SELECT 1 FROM placement WHERE uid=?)').get(u.id,u.id)||null,placed:(await sql('SELECT placed FROM placement WHERE uid=?').get(u.id))?.placed||0,billing:u===me?billing:demo(u),library:benefits(u.plan).readings?{morning,morningVocabulary,voyage,voyageVocabulary,readers:foundationReadings}:null,limits:benefits(u.plan),remaining:await remaining(u),verified:await verified(u),courseAdmin:!!(await sql("SELECT 1 FROM course_admins WHERE uid=?").get(u.id)),id:u.id,name:u.name,email:u.email,plan:u.plan,settings:effectiveSettings(u),progress:studyData(u),rev:u.revision})
 if(act==='ask'){
  if(!me||me.id!==body.id)fail('Please sign in again.',401)
  if(!validAsk(body)||(!foundationData.course[body.set]))fail('Check the lesson and question.',400)
  const key=process.env.OPENAI_API_KEY||(!hosted&&existsSync('.env.local')&&parseEnv(readFileSync('.env.local','utf8')).OPENAI_API_KEY)
  if(!key)return send({offline:true})
  if(!await verified(me))return send({verificationRequired:true,mailAvailable:mailEnabled()})
  const day=Math.floor(now/86400000)
  await sql('DELETE FROM attempts WHERE expires<?').run(now)
  for(const [bucket,limit] of [['learner:'+me.id,benefits(me.plan).questions],['total',1000]]){
   const hit=await sql('INSERT INTO attempts VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n').get(digest('tutor:'+day+':'+bucket),(day+1)*86400000)
   if(hit.n>limit){
   if(bucket==='total')await sql('UPDATE attempts SET n=n-1 WHERE bucket=?').run(digest('tutor:'+day+':learner:'+me.id))
   else await sql('UPDATE attempts SET n=n-1 WHERE bucket=?').run(digest('tutor:'+day+':'+bucket))
   return send({limited:true,remaining:await remaining(me)})
  }
  }
  try{
   const saved=JSON.parse(studyData(me).halaMadinaB1L1||'{}')
   const answer=await askAI(body,saved,key,fetch,me.plan==='Premium'?null:{sql,now},foundationData.course)
   if(answer===null){
    for(const bucket of ['learner:'+me.id,'total'])await sql('UPDATE attempts SET n=n-1 WHERE bucket=?').run(digest('tutor:'+day+':'+bucket))
    return send({monthlyLimit:true})
   }
   return send({answer,remaining:await remaining(me)})
  }catch{return send({unavailable:true,remaining:await remaining(me)})}
 }
 if(act==='load')return send({mail:mailEnabled(),user:me?await publicData(me):null})
 if(['requestReset','requestVerification','verifyExisting'].includes(act)){
  if(!mailEnabled())fail('Email is currently unavailable.',503)
  if(act==='verifyExisting'){
   if(!me||me.id!==body.id)fail('Please sign in again.',401)
   await consume(me.email,'verify',body.code)
   if(await markVerified(me))await notify('welcome',me.email,'',{name:me.name})
  }else{
   if(me&&act==='requestReset')fail('Please sign out first.')
   await issue(me?.email||emailOf(body.email),act==='requestReset'?'reset':'verify',req.headers.get('x-real-ip'))
  }
  return send({ok:true})
 }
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
 if(act==='register'&&mailEnabled()){
  if(!String(body.name||'').trim())fail('Enter a display name.')
  if(!body.emailCode){
   await issue(email,'verify',req.headers.get('x-real-ip'))
   return send({pending:true})
  }
  await consume(email,'verify',body.emailCode)
 }
 if(act==='register'&&u)fail('This email is already registered. Sign in instead.')
 if(act==='reset'&&body.emailCode&&mailEnabled()){
  await consume(email,'reset',body.emailCode)
  if(!u)fail('Invalid or expired code.')
 }else if(act==='reset'&&(!u||digest(String(body.code||'').trim())!==u.recovery))fail('The recovery code or email is incorrect.')
 if(act==='password'&&!timingSafeEqual(await hash(String(body.current||''),u.salt),u.password))fail('Your current password is incorrect.')
 let salt=random(),pw=await hash(p,salt)
 recovery=mailEnabled()?null:random()
 if(act==='register'){
 const name=String(body.name||'').trim().slice(0,48)
 if(!name)fail('Enter a display name.')
 await sql('INSERT INTO users(id,email,name,salt,password,recovery,progress) VALUES(?,?,?,?,?,?,?)').run(random(),email,name,salt,pw,recovery?digest(recovery):null,saveStudy(body.progress||{},null))
 }else{
 if(act==='password'&&mailEnabled()&&!await verified(u))fail('Verify your email in My account before changing your password.')
 if(!(await sql('UPDATE users SET salt=?,password=?,recovery=? WHERE id=? AND salt=?').run(salt,pw,recovery?digest(recovery):null,u.id,u.salt)).changes)fail('Please try again.')
 await sql('DELETE FROM sessions WHERE uid=?').run(u.id)
 await sql('DELETE FROM email_codes WHERE address=?').run(digest(email))
 }
 u=(await sql('SELECT * FROM users WHERE email=?').get(email))
 if(act==='register')await sql('INSERT INTO account_setup(uid) VALUES(?)').run(u.id)
 if(mailEnabled()){
  if(act==='register'||(act==='reset'&&body.emailCode))await markVerified(u)
  if(act==='register')await notify('welcome',email,'',{name:u.name})
  else await notify('changed',email)
 }
 }else{
 const pw=await hash(p,u?.salt||random())
 if(!u||!timingSafeEqual(pw,u.password)||!(await sql('SELECT id FROM users WHERE id=? AND salt=?').get(u.id,u.salt)))fail('Incorrect email or password.',401)
 if(act==='delete'){await sql('DELETE FROM email_codes WHERE address=?').run(digest(email));(await sql('DELETE FROM users WHERE id=?').run(me.id));cookie='-';return send({ok:true})}
 }
 await sql('DELETE FROM attempts WHERE bucket=?').run(bucket)
 cookie=random()
 if(!(await sql('INSERT INTO sessions(token,uid,expires) SELECT ?,id,? FROM users WHERE id=? AND salt=?').run(digest(cookie),now+2592000000,u.id,u.salt)).changes){cookie='-';fail('Please sign in again.',401)}
 return send({user:await publicData(u),recovery})
 }
 if(!me||me.id!==body.id)fail('Your session changed. Reload and sign in.',401)
 if(act==='placement'||act==='placementAnswer'){
  const setup=await sql('SELECT answers FROM account_setup WHERE uid=?').get(me.id)
  if(!setup||!JSON.parse(me.settings).goal)fail('Complete your study plan first or refresh to continue.',403)
  const answers=placementDraft(setup.answers)
  if(act==='placementAnswer'){
   if(body.index!==answers.length||placementResult(answers)||!Number.isInteger(body.answer)||body.answer<0||body.answer>3)fail('Refresh to resume your test.',409)
   answers.push(body.answer)
   if(!(await sql('UPDATE account_setup SET answers=? WHERE uid=? AND answers=?').run(JSON.stringify({ten:answers}),me.id,setup.answers)).changes)fail('Refresh to resume your test.',409)
   return send({ok:true})
  }
  const result=body.beginner===true?{placed:0}:placementResult(answers)
  if(!result)fail('Finish the test or start from Lesson 1.')
  const row=await sql('INSERT INTO placement(uid,placed) VALUES(?,?) ON CONFLICT(uid) DO NOTHING RETURNING placed').get(me.id,result.placed)
  if(!row)fail('Placement already saved. Refresh to continue.',409)
  await sql('DELETE FROM account_setup WHERE uid=?').run(me.id)
  return send({placed:row.placed})
 }
 if(act==='billing'&&!hosted&&typeof body.change==='string'&&body.change){
  return send({billing:demo(me,body.change)})
 }
 const limits=benefits(me.plan)
 if(act==='access'){
  if(body.feature==='reading'&&Number.isInteger(body.index)&&body.index>=0&&body.index<limits.readings)return send({allowed:true})
  if(!Object.hasOwn(limits,body.feature)||limits[body.feature]!==true)fail('Premium membership required.',403)
  return send({allowed:true})
 }
 if(act==='profile'){
   if(me.plan!=='Premium'&&body.settings?.palette&&body.settings.palette!=='aubergine')fail('Premium membership required.',403)
   if((!limits.weekly&&body.settings?.weeklyEmail)||(!limits.adaptive&&body.settings?.vowels==='adaptive'))fail('Premium membership required.',403)
   if(body.settings?.weeklyEmail===true&&(!mailEnabled()||!await verified(me)))fail('Verify your email before enabling reports.')
 const name=String(body.name||'').trim().slice(0,48)
 if(!name)fail('Enter your name.')
 await sql('UPDATE users SET name=?,settings=? WHERE id=?').run(name,JSON.stringify(prefs(body.settings)),me.id)
 return send({ok:true})
 }
 if(act==='sync'){
 if(body.course!=='foundations')fail('Refresh before saving progress.',409)
 if(!(await sql('UPDATE users SET progress=?,revision=revision+1 WHERE id=? AND revision=?').run(saveStudy(body.progress,me),me.id,body.rev)).changes)fail('Another tab saved newer progress. Reload before continuing.',409)
 return send({rev:body.rev+1})
 }
 fail('Unknown operation.')
 }catch(e){return send({error:e.publicError?e.message:'The account request failed. Please try again.'},e.status||500)}
}


// Send the previous Monday–Sunday report only to verified opt-ins.
// The database claim prevents duplicate sends across overlapping server processes.
export async function sendWeeklyReports(now=new Date()){
 if(!mailEnabled()||now.getUTCDay()!==1||now.getUTCHours()<14)return
 const start=Math.floor(now.getTime()/86400000)-7
 const rows=await sql("SELECT u.id FROM users u JOIN verified_emails v ON v.uid=u.id WHERE u.settings LIKE ? AND NOT EXISTS (SELECT 1 FROM weekly_sent w WHERE w.uid=u.id AND w.week=?) LIMIT 500").all('%"weeklyEmail":true%',start)
 for(const {id} of rows){
  const u=await sql('SELECT id,plan,email,settings,progress FROM users WHERE id=?').get(id)
  if(!u)continue
  demo(u)
  if(!benefits(u.plan).weekly||JSON.parse(u.settings).weeklyEmail!==true)continue
  const data=studyData(u),study=JSON.parse(data.halaStudy2||'{}')
  const report=weekSummary(start,study.days||{},JSON.parse(data.halaTime||'{}'))
  if(!report.active)continue
  const claim=await sql('INSERT INTO weekly_sent(uid,week) VALUES(?,?) ON CONFLICT(uid,week) DO NOTHING').run(id,start)
  if(!claim.changes)continue
  try{await deliver('weekly',u.email,'',{report,key:'week-'+start+'-'+id})}
  catch{await sql('DELETE FROM weekly_sent WHERE uid=? AND week=?').run(id,start)}
 }
}
