import {readFileSync} from 'node:fs'
import {topics} from './learning/week.mjs'

const stamp=readFileSync(new URL('../public/apple-touch-icon.png',import.meta.url)).toString('base64')
const home='https://udrusu.com/'
const pine='#102d28',gold='#e8c886',line='#ded3b8'
const serif="Newsreader,Georgia,'Times New Roman',serif"
const sans="'Source Sans 3','Segoe UI',Arial,sans-serif"
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const messages={
 verify:['accounts','Verify your email for udrusu','Email verification','Confirm your email'],
 reset:['accounts','Reset your udrusu password','Password reset','Reset your password'],
 welcome:['hello','Welcome to udrusu','Udrusu Foundations','Welcome to udrusu'],
 changed:['security','Your udrusu password changed','Account security','Your password has changed'],
 weekly:['hello','Your weekly udrusu report','Weekly report','Your week in Arabic']
}
const table=(cells,style='')=>`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:collapse;${style}"><tr>${cells}</tr></table>`
const label=(text,color='#826025')=>`<span style="font:600 12px/18px ${sans};text-transform:uppercase;letter-spacing:1.55px;color:${color}">${text}</span>`
const paragraph=text=>`<p style="font:17px/27px ${sans};margin:0 0 20px;color:#26443d">${text}</p>`
const note=text=>`<div style="font:15px/23px ${sans};color:#4d655d">${text}</div>`
const button=(title,url)=>`<a href="${url}" style="display:inline-block;font:600 16px/22px ${sans};background:${pine};color:#fffaf0;padding:14px 23px;border-radius:6px;text-decoration:none">${title} →</a>`
const panel=(html,bg='#f6edd3')=>table(`<td align="center" bgcolor="${bg}" style="padding:21px 10px;border-block:1px solid ${line};color:${pine}">${html}</td>`,'margin-bottom:22px')
function reportBody(r){
 const date=row=>row.date.toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short'})
 const range=date(r.rows[0])+' – '+date(r.rows[6])+', '+r.rows[6].date.getUTCFullYear()
 const stats=[[r.active,r.active===1?'Study day':'Study days'],[r.minutes,r.minutes===1?'Minute':'Minutes'],[r.sets,r.sets===1?'New set':'New sets'],[r.words,r.words===1?'New word or phrase':'New words & phrases']]
 const accuracy=r.answers?r.right+' of '+r.answers+' correct · '+r.accuracy+'%':'No graded answers this week.'
 const strong=r.strong.map(k=>topics[k][0]).join(', ')
 const next=r.weak.length?'Try a short review of “'+topics[r.weak[0]][0]+'” on two different days.':'Try a mixed review before your next set to bring familiar words and grammar back to mind.'
 const metric=([value,title],i)=>`<td width="50%" align="center" style="vertical-align:top;padding:14px 5px;${i?'border-left:1px solid '+line:''}"><div style="font:34px/38px ${serif};color:${pine}">${value}</div><div style="font:15px/21px ${sans};color:#39594f">${escape(title)}</div></td>`
 const grid=[0,2].map(i=>table(stats.slice(i,i+2).map(metric).join(''),'background:#f3eedf;border-bottom:1px solid '+line)).join('')
 const row=(title,value)=>`<div style="padding:14px 0;border-bottom:1px solid ${line}">${label(title)}<div style="font:18px/26px ${sans};margin-top:3px">${escape(value)}</div></div>`
 const settings=home+'#settings'
 return {
  html:note(range)+'<div style="margin:18px 0 4px">'+grid+'</div>'+row('Accuracy',accuracy)+(strong?row('Consistent practice',strong):'')+
   '<div style="margin:21px 0 5px">'+label('Next week')+'</div>'+paragraph(escape(next))+button('View weekly reports',home+'#weekly'),
  text:[range,...stats.map(([v,t])=>t+': '+v),'Accuracy: '+accuracy,strong?'Consistent practice: '+strong:'','Next week: '+next,'View weekly reports: '+home+'#weekly','Manage weekly emails: '+settings],
  footer:'<a href="'+settings+'" style="color:#365e50;text-decoration:underline">Manage weekly emails</a>'
 }
}
export function renderEmail(kind,to,code='',data={}){
 const [sender,subject,category,heading]=messages[kind]
 let title=heading,html='',text=[],footer=''
 if(kind==='verify'||kind==='reset'){
  if(!/^\d{8}$/.test(code))throw Error('Expected an eight-digit code')
  const verify=kind==='verify'
  const intro=verify?'Enter this code in udrusu to verify your email address.':'Enter this code in udrusu to choose a new password.'
  const safety=verify?'If you didn’t request this code, you can ignore this email.':'If you didn’t request a reset, you can ignore this email. Your password hasn’t changed.'
  const expires='This code expires in 15 minutes. Never share it with anyone.'
  const name=verify?'Verification code':'Reset code'
  html=paragraph(intro)+panel(label(name)+`<div dir="ltr" style="font:bold 30px/44px 'Courier New',monospace;letter-spacing:4px;color:${pine};margin:6px 0 0">${code}</div>`)+paragraph(expires)+note(safety)
  text=[intro,name,code,expires,safety]
 }else if(kind==='welcome'){
  const first=String(data.name||'').trim().split(/\s+/)[0]
  if(first&&first.length<=32&&!/[@<>:/]/.test(first))title='Welcome to udrusu, '+first
  const intro='Your email is verified. Here’s a sentence you can already read. Can you tell which word means “this”?'
  const sample='هَذَا قَلَمٌ',translation='This is a pen.'
  const lesson='هَذَا means “this” and قَلَمٌ means “a pen.” Arabic connects the two without a separate word for “is.”'
  html=paragraph(intro)+panel(`<div lang="ar" dir="rtl" style="font:42px/1.75 Amiri,'Traditional Arabic',serif">${sample}</div><div style="font:italic 22px/30px ${serif}">${translation}</div>`,'#edf1e8')+
   paragraph(lesson.replace(/[^\x00-\x7F]+/g,w=>/[ء-ي]/.test(w)?'<bdi lang="ar" dir="rtl" style="font-size:22px">'+w+'</bdi>':w))+button('Open udrusu',home)
  text=[intro,sample,translation,lesson,home]
 }else if(kind==='changed'){
  const intro='Your udrusu password was updated. We signed you out of all earlier sessions.'
  const safe='If you made this change, you’re all set.'
  const alert='Didn’t change your password?'
  const instructions='Open udrusu, select “Sign in” and then “Forgot password” to reset it immediately.'
  html=paragraph(intro)+paragraph(safe)+`<div style="padding:18px 20px;background:#f6edd3;border-left:3px solid #b28b42;margin-bottom:24px"><strong style="font:600 17px/26px ${sans}">${alert}</strong><div style="margin-top:6px;font:16px/25px ${sans}">${instructions}</div></div>`+button('Open udrusu',home)
  text=[intro,safe,alert,instructions,home]
 }else{
  const report=reportBody(data.report)
  html=report.html;text=report.text;footer=report.footer
 }
 const header=table(`<td width="46"><img width="36" height="36" style="display:block" src="cid:udrusu-stamp" alt=""></td><td style="font:32px/38px ${serif};letter-spacing:-1.5px;color:#fffaf0">udrusu</td><td align="right" class="category">${label(category,gold)}</td>`)
 const content=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${subject}</title><style>@media(max-width:520px){.pad{padding-left:20px!important;padding-right:20px!important}.category span{font-size:10px!important;letter-spacing:1px!important}.title{font-size:32px!important;line-height:36px!important}.outer{padding:10px 6px!important}}</style></head>
 <body style="margin:0;background:#eeede6;color:${pine}"><div class="outer" style="padding:28px 14px">
 <div style="max-width:560px;margin:0 auto;border:1px solid ${line};background:#fdfbf5">
 ${table(`<td class="pad" bgcolor="${pine}" style="padding:22px 34px;border-bottom:3px double ${gold}">${header}</td>`)}
 ${table(`<td class="pad" style="padding:32px 34px;color:${pine};overflow-wrap:anywhere"><h1 class="title" style="font:38px/43px ${serif};letter-spacing:-1px;margin:0 0 16px">${escape(title)}</h1>${html}</td>`)}
 ${table(`<td class="pad" style="padding:16px 34px;border-top:1px solid ${line};font:14px/22px ${sans};color:#52685e">udrusu · Learn Arabic${footer?' &nbsp; · &nbsp; '+footer:''}</td>`)}
 </div></div></body></html>`
 return {from:'udrusu <'+sender+'@udrusu.com>',to:[to],subject,html:content,text:[title,...text.filter(Boolean),'udrusu · Learn Arabic'].join('\n\n'),attachments:[{filename:'udrusu.png',content:stamp,content_id:'udrusu-stamp'}]}
}
