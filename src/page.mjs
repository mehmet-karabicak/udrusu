import {readers} from './book-readings.mjs'
import {themePage} from './palette-style.mjs'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'

// Include paths come exclusively from the checked-in shell, never from a request.
export function assemble(root = process.cwd(), adapt = (_, source) => source) {
  const read = path => readFileSync(join(root, path), 'utf8').replaceAll('\r\n', '\n')
  const html = read('Hala.app.html').replace(/<!-- include ([a-z0-9/-]+\.(?:mjs|js|css|html)) -->/g,
    (_, path) => adapt(path, read('src/' + path)).replace(/^export (?=function |const )/gm,'').replace(/\n$/, ''))
  return themePage(html).replaceAll('{{udrusuWordmark}}', read('src/components/wordmark.html').trim())
}

// Production assets are immutable for the lifetime of a deployment.
const templates=new Map()
export function renderPage({hosted, lessonAudio, adapt}){
 if(hosted&&!templates.has(adapt))templates.set(adapt,assemble(process.cwd(),adapt))
 let html=hosted?templates.get(adapt):assemble(process.cwd(),adapt)
 if(adapt===undefined||hosted){
  const notice=adapt?'Udrusu Foundations · 16 lessons and 4 checkpoints. Progress is saved separately. <a href="/">Return to Book 1</a>':'<a href="/foundations">Try Udrusu Foundations →</a> · 16 lessons · 4 checkpoints'
  html=html.replace('<dialog id="studio"', '<div id="courseNotice" style="text-align:center;background:#f6ebce;color:var(--ui-pine);padding:10px;font-size:16px">'+notice.replace('<a ','<a style="color:inherit;font-weight:600" ')+'</div><dialog id="studio"')
 }
 html=html.replace('/*readerTitles*/[]',JSON.stringify(readers.map(r=>r.slice(0,2))))
 html=html.replace('/*lessonAudio*/[]',JSON.stringify([...lessonAudio]))
 if(hosted)html=html.replace('Local accounts don’t send email','We don’t send recovery emails').replace('Local accounts','Accounts')
 .replace('Your progress and study preferences stay on this computer.', 'Your account saves your progress and study preferences across devices.')
 .replace('Sign in to continue studying on this computer.', 'Sign in to continue studying.')
 .replace('Saved in the local udrusu database on this computer.', 'Your progress is saved to your udrusu account.')
 .replace('from the local database','from udrusu')
 .replace('This edition runs on your computer. Your local account saves progress here,','Your udrusu account saves your progress online,')
 .replace('Check that the local server is running, then refresh.', 'Check your connection and refresh.')
 return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"}})
}
