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
 await call('logout')
 assert.equal((await call('load')).user,null)
 const login=await call('login',credentials)
 assert.equal(login.user.name,'Student')
 assert.deepEqual(login.user.progress,data.progress)
 await call('delete',credentials)
})
