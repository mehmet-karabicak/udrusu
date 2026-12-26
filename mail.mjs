const messages={
 weekly:['hello','Your weekly udrusu report','Your week in Arabic',''],
 verify:['accounts','Verify your email for udrusu','Confirm your email','Enter this code in udrusu to confirm your email address.'],
 reset:['accounts','Reset your udrusu password','Reset your password','Enter this code in udrusu to choose a new password. Never share it with anyone.'],
 welcome:['hello','Welcome to udrusu','Assalamu alaikum','Your email is verified. In your first set, you’ll learn how two words can form a complete Arabic sentence.'],
 changed:['security','Your udrusu password changed','Your password changed','Your password was changed and earlier sessions were revoked. If you didn’t make this change, use Forgot password on the sign-in screen immediately.']
}
export async function deliver(kind,to,code='',weekly=null){
 const [sender,subject,title,copy]=messages[kind]
 const body=weekly?.body||copy
 const ending=code?'This code expires in 15 minutes. If you didn’t request it, you can ignore this email.':''
 const sample=kind==='welcome'?'هَذَا قَلَمٌ':''
 const link=weekly?'https://udrusu.com/#settings':'https://udrusu.com/'
 const text=[title,body,code,ending,sample,sample?'This is a pen.':'',code?'':link].filter(Boolean).join('\n\n')
 const html=`<!doctype html><html lang="en"><body style="background:#f9f8f3;margin:0;padding:24px 12px">
 <div style="max-width:496px;margin:auto;background:#fffefa;border:1px solid #dedfd5;border-radius:22px;padding:30px;color:#143b33;font:17px/1.6 Arial,sans-serif">
 <div style="font:30px Georgia;color:#174c41">udrusu</div>
 <hr style="border:0;border-top:1px solid #dfd8c8;margin:22px 0">
 <h1 style="font:31px Georgia">${title}</h1><p>${body.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('\n','<br>')}</p>
 ${code?`<div style="background:#faedc8;border-radius:14px;padding:16px;text-align:center;font:bold 24px monospace;letter-spacing:3px">${code}</div><p style="font-size:15px">${ending}</p>`:
 `${sample?'<div style="text-align:center;background:#eef1e9;border-radius:14px;padding:18px;margin-bottom:20px"><div lang="ar" dir="rtl" style="font-size:32px">هَذَا قَلَمٌ</div>This is a pen.</div>':''}
 <a style="display:inline-block;color:white;background:#174c41;padding:12px 24px;border-radius:30px;text-decoration:none" href="${link}">${weekly?'Manage weekly emails':'Open udrusu →'}</a>`}
 </div></body></html>`
 const request=JSON.stringify({from:'udrusu <'+sender+'@udrusu.com>',to:[to],subject,html,text})
 const key=process.env.RESEND_API_KEY
 if(!key)throw Error('Email unavailable')
 const id=weekly?.key||crypto.randomUUID()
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
