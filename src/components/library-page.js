// Reference pages share the study typography, but use an ordinary page instead of a modal.
const studioDialog=dlg()
const shelves={vocabulary:'Vocabulary',grammar:'Grammar',notebook:'Notebook',quran:'Qur’an',weekly:'Weekly report'}
const shelfPositions=new Map()
let currentShelf='',libraryReturn=''
function leaveLibrary(){
 if(!currentShelf)return
 bankObserver?.disconnect()
 stopExample()
 dlg().releaseReader?.()
 dlg().replaceWith(studioDialog)
 currentShelf=''
 if(Object.hasOwn(shelves,location.hash.slice(1).split('/')[0]))history.replaceState(null,'',location.pathname+location.search)
}
function libraryScreen(path,html){
 const section=path.split('/')[0],detailPage=path.includes('/')
 const old=currentShelf
 if(old&&!old.includes('/'))shelfPositions.set(old,dlg().scrollTop)
 if(!old){
  if(studioDialog.open)close()
  leavePractice()
  studioDialog.replaceChildren()
  const root=document.createElement('div')
  root.id='studio'
  root.className='libraryScreen'
  studioDialog.replaceWith(root)
 }
 bankObserver?.disconnect()
 stopExample()
 const root=dlg()
 root.releaseReader?.();root.releaseReader=null
 root.onscroll=root.onwheel=root.ontouchstart=root.onpointerdown=root.onkeydown=null
 currentShelf=path
 libraryReturn=''
 if(location.hash!=='#'+path){
  const backToList=old.startsWith(path+'/')
  history[backToList?'replaceState':'pushState'](null,'','#'+path)
 }
 const studying=document.body.classList.contains('studying')
 root.style.paddingBottom=''
 root.dataset.shelf=section
 root.classList.toggle('itemView',detailPage)
 root.innerHTML='<nav class="row cap"><a class=brandHome href="#" aria-label="Udrusu home" onclick="event.preventDefault();H.done()">{{udrusuWordmark}}</a>'+button(studying?'← Return to lesson':'Dashboard',studying?'close()':'done()')+'</nav>'+
 '<div class=shelfBody role=main>'+(section==='weekly'?'':'<nav class=shelfTabs aria-label="Study library">'+Object.entries(shelves).filter(([key])=>key!=='weekly').map(([key,name])=>'<a href="#'+key+'" '+(key===section?'aria-current=page':'')+'>'+name+'</a>').join('')+'</nav>')+html+'<div role=status id=afNotice></div></div>'
 root.scrollTop=0
 const previous=old.split('/')[0]
 if(previous&&previous!==section&&previous!=='weekly'&&section!=='weekly'&&!detailPage&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(const child of root.querySelectorAll('.shelfTabs ~ :not(#afNotice)')){
   child.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:200,easing:'cubic-bezier(.2,.7,.3,1)'})
  }
 }
 const heading=root.querySelector('h1,h2')
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
 if(!detailPage&&old.startsWith(section+'/'))queueMicrotask(()=>{
  if(currentShelf!==section)return
  const y=shelfPositions.get(section)||0
  if(root.scrollHeight-root.clientHeight<y)root.style.paddingBottom=(y-root.scrollHeight+root.clientHeight+60)+'px'
  root.scrollTop=y
 })
}
function libraryRoute(){
 const path=location.hash.slice(1)
 const [section,id]=path.split('/')
 if(!acct.active||!Object.hasOwn(shelves,section)){leaveLibrary();return}
 const index=/^\d+$/.test(id)?Number(id):-1
 if(section==='vocabulary'){
  if(ids().includes(index))detail(index)
  else bank(false)
 }else if(section==='grammar'){
  if(index>=0&&index<course.length&&saved[index])note(index)
  else library(false)
 }else if(section==='quran')quran()
 else if(section==='weekly')weekly()
 else journal(notebookLesson)
}
window.addEventListener('hashchange',libraryRoute)
if(acct.active&&Object.hasOwn(shelves,location.hash.slice(1).split('/')[0]))queueMicrotask(libraryRoute)
function backToLibrary(){
 const path=libraryReturn
 if(!path)return review()
 close()
 history.replaceState(null,'','#'+path)
 if(path==='weekly')return weekly(weekOffset)
 libraryRoute()
 if(!path.includes('/'))dlg().scrollTop=shelfPositions.get(path)||0
}
function shelfHeading(title,caption){
 return '<div class=shelfHeading><h1>'+title+'</h1><span>'+caption+'</span></div>'
}
const pageNumbers={vocabulary:0,grammar:0,notebook:0}
function paginateShelf(key,target,reset=false){
 const [selector,size]={
  vocabulary:['#afList .afword',16],grammar:['#glist .afrow',12],notebook:['.journalGrid .journalEntry:not(.filteredOut)',6]
 }[key]
 const items=[...dlg().querySelectorAll(selector)]
 const pages=Math.ceil(items.length/size)
 const index=items.indexOf(target)
 const page=pageNumbers[key]=Math.max(0,Math.min(pages-1,index>=0?Math.floor(index/size):reset?0:pageNumbers[key]))
 items.forEach((item,i)=>item.hidden=Math.floor(i/size)!==page)
 if(key==='vocabulary'){
  let heading
  for(const node of el('afList').children){
   if(node.tagName==='H3'){heading=node;heading.hidden=true}
   else if(heading&&!node.hidden)heading.hidden=false
  }
 }
 dlg().querySelectorAll('.shelfPaging').forEach(p=>p.remove())
 if(pages<2)return
 const pager=document.createElement('div')
 pager.className='shelfPaging'
 pager.innerHTML='<button '+(!page?'disabled':'')+'>← Previous</button><span>Page '+(page+1)+' of '+pages+'</span><button '+(page===pages-1?'disabled':'')+'>Next →</button>'
 const list=items[0].parentElement
 list.after(pager)
 list.before(pager.cloneNode(true))
 for(const bar of dlg().querySelectorAll('.shelfPaging')){
  bar.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
   pageNumbers[key]+=i?1:-1
   paginateShelf(key)
   firstPager()
  })
 }
 function firstPager(){
  const top=dlg().querySelector('.shelfPaging')
  top.scrollIntoView({block:'start'})
  top.querySelector('button:enabled').focus({preventScroll:true})
 }
}
