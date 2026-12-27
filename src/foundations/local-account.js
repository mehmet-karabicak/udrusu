// Preview identity lives entirely on this local origin. Never use the account API.
async function call(action,params={}){
 const key='udrusu-foundations-v1:website'
 const profile=JSON.parse(localStorage.getItem(key)||'null')||{
  id:'local-foundations',name:'Mehmet',email:'local@localhost',plan:'Premium',verified:true,
  courseAdmin:true,settings:{goal:15},billing:{history:[]},progress:{},rev:0
 }
 if(action==='load')return {user:profile}
 if(action==='access')return {allowed:true}
 if(action==='ask')return {offline:true}
 if(action==='sync'){
  if(params.rev!==profile.rev)throw Error('This preview changed in another tab. Reload before continuing.')
  profile.progress=params.progress
  profile.rev++
 }else if(action==='profile'){
  profile.settings=params.settings
  profile.name=params.name
 }else throw Error('Account changes are unavailable in this local course preview.')
 localStorage.setItem(key,JSON.stringify(profile))
 return {rev:profile.rev}
}
