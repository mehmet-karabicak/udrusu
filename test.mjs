import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
process.env.HALA_DATA=mkdtempSync(join(tmpdir(),'udrusu-'))
delete process.env.RAILWAY_PROJECT_ID
delete process.env.UDRUSU_HOSTED
const {api}=await import('./server.mjs')
test('origin, registration, sync conflict, profile, logout and login',async()=>{
 const origin='http://localhost:3417'
 let cookie=''
 async function call(action,data={},status=200,source=origin){
  const r=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin:source,cookie,'content-type':'application/json'},body:JSON.stringify({action,...data})}))
  assert.equal(r.status,status)
  cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie
  return r.json()
 }
 await call('load',{},403,'https://example.org')
 const credentials={email:'test@example.org',password:crypto.randomUUID()}
 const {user}=await call('register',{...credentials,name:'Test'})
 assert.equal(user.courseAdmin,false)
 const id=user.id
 const data={id,rev:0,progress:{halaMadinaB1L1:'{"0":{"best":6}}'}}
 await call('sync',data)
 await call('sync',data,409)
 await call('profile',{id,name:'Student',settings:{english:18,arabic:32,question:22,answer:18,goal:10,vowels:'full'}})
 const settings=(await call('load')).user.settings
 assert.equal(settings.theme,'light')
 await call('profile',{id,name:'Student',settings:{...settings,theme:'unknown'}},400)
 await call('profile',{id,name:'Student',settings:{...settings,theme:'dark'}})
 await call('logout')
 assert.equal((await call('load')).user,null)
 const login=await call('login',credentials)
 assert.equal(login.user.name,'Student')
 assert.equal(login.user.settings.theme,'dark')
 assert.deepEqual(login.user.progress,data.progress)
 await call('delete',credentials)
})

test('email verification, welcome, reset, revocation and security notices',async t=>{
 process.env.NODE_ENV='test'
 process.env.RESEND_API_KEY='mock'
 const mails=[]
 t.mock.method(globalThis,'fetch',async(url,req)=>{
  assert.equal(url,'https://api.resend.com/emails')
  mails.push(JSON.parse(req.body))
  return Response.json({id:'test'})
 })
 const origin='http://localhost:3417'
 let cookie=''
 const credentials={name:'Demo',email:'demo@example.org',password:crypto.randomUUID()}
 async function call(action,data={},status=200,session=cookie){
  const r=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin,cookie:session,'content-type':'application/json'},body:JSON.stringify({action,...data})}))
  const result=await r.json()
  assert.equal(r.status,status,action+' '+result.error)
  cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie
  return result
 }
 const pin=()=>mails.at(-1).text.match(/\b\d{8}\b/)[0]
 assert.equal((await call('register',credentials)).pending,true)
 assert.equal((await call('load')).user,null)
 const emailCode=pin()
 await call('register',{...credentials,emailCode:'incorrect'},400)
 await call('requestVerification',{email:credentials.email},429)
 const result=await call('register',{...credentials,emailCode})
 assert.equal(result.user.verified,true)
 assert.equal(result.recovery,null)
 assert.match(mails[1].from,/hello@udrusu.com/)
 const old=cookie
 cookie=''
 await call('register',{...credentials,emailCode},400)
 await call('requestReset',{email:credentials.email})
 const code=pin()
 const reset={email:credentials.email,emailCode:code,password:crypto.randomUUID()}
 await call('reset',reset)
 assert.match(mails.at(-1).from,/security@udrusu.com/)
 assert.equal((await call('load',{},200,old)).user,null)
 await call('reset',reset,400,'')
 await call('password',{current:reset.password,password:crypto.randomUUID()})
 assert.equal(mails.length,5)
 await call('requestReset',{email:'unknown@example.org'},200,'')
 assert.equal(mails.length,5)
 delete process.env.RESEND_API_KEY
})

test('checkpoint order and marks persist across sessions, stale updates and invalid attempts are rejected',async()=>{
 const origin='http://localhost:3417'
 async function request(action,data,cookie='',status=200){
  const response=await api(new Request(origin+'/api',{method:'POST',headers:{host:'localhost:3417',origin,cookie,'content-type':'application/json'},body:JSON.stringify({action,...data})}))
  assert.equal(response.status,status)
  return {user:(await response.json()).user,cookie:response.headers.get('set-cookie')?.split(';')[0]}
 }
 const credentials={email:'checkpoint@example.org',password:crypto.randomUUID()}
 const first=await request('register',{...credentials,name:'Learner'})
 const id=first.user.id
 const questions=Array.from({length:20},(_,i)=>({kind:'tiles',prompt:'Build a sentence',set:i%16,b:'هذا قلم',reason:'Two words',options:['قلم','هذا','ذلك']}))
 const attempt={questions,marks:[true,false,true]}
 const progress=d=>({halaStudy2:JSON.stringify({attempts:{1:d}})})
 await request('sync',{id,rev:0,progress:progress(attempt)},first.cookie)
 const second=await request('login',credentials)
 assert.deepEqual(JSON.parse(second.user.progress.halaStudy2).attempts[1],attempt)
 await request('sync',{id,rev:second.user.rev,progress:progress({...attempt,marks:[1]})},second.cookie,400)
 await request('sync',{id,rev:second.user.rev,progress:progress({...attempt,marks:[]})},second.cookie)
 await request('sync',{id,rev:second.user.rev,progress:progress(attempt)},first.cookie,409)
})
