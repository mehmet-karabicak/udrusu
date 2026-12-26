import {renderEmail} from './src/emails.mjs'
export async function deliver(kind,to,code='',data={}){
 const request=JSON.stringify(renderEmail(kind,to,code,data))
 const key=process.env.RESEND_API_KEY
 if(!key)throw Error('Email unavailable')
 const id=data.key||crypto.randomUUID()
 for(let attempt=0;attempt<3;attempt++){
  try{
   const res=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','Idempotency-Key':id},body:request,signal:AbortSignal.timeout(5000)})
   if(res.ok)return
   if(res.status<500&&res.status!==429){console.error('Resend rejected',kind,res.status);break}
  }catch{}
  if(attempt<2)await new Promise(resolve=>setTimeout(resolve,1000*(attempt+1)))
 }
 throw Error('Delivery failed')
}
