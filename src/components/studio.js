let run=[],pos=0,fail=[],mode='',test=0,locked=false,assisted=false,filter='',category='',unit='',search='',visible=[],activeVerse=0
let practiceTest=0
const dlg=()=>el('studio')
let bankObserver
function panel(title,html,full=false,playing=false,practice=0){
if(currentShelf){
 if(!currentShelf.includes('/'))shelfPositions.set(currentShelf,dlg().scrollTop)
 libraryReturn=currentShelf
 leaveLibrary()
}
stopRoom();bankObserver?.disconnect()
stopGlide();let d=dlg()
d.classList.remove('practiceSession');delete d.dataset.kind
d.classList.toggle('cpPage',full)
d.oncancel=full?e=>{e.preventDefault();practice?lastReport(practice):playing?leaveTest():done()}:null
d.setAttribute('aria-label',title);d.innerHTML='<div class="row cap"><small><a class=brandHome href="#" aria-label="Udrusu home">{{udrusuWordmark}}</a> '+title+'</small>'+(practice?button('Back to report','lastReport('+practice+')'):full?'<span id=cpSave role=status></span>'+button(playing?'Save &amp; exit':'Dashboard',playing?'leaveTest()':'done()'):button('Close ×','close()'))+'</div>'+html+'<div role=status id=afNotice>'+(warning?'Browser storage unavailable. Changes are temporary.':'')+'</div>'
d.querySelector('.brandHome').onclick=e=>{
 e.preventDefault()
 if(playing)return leaveTest()
 done()
}
d.onclose=()=>{stopExample();stopRoom()}
if(!d.open)d.showModal()
if(full){const titleNode=d.querySelector('h1,h2');if(titleNode){titleNode.tabIndex=-1;titleNode.focus({preventScroll:true})}}
d.scrollTop=0
}
function close(){if(currentShelf)return leaveLibrary();stopExample();bankObserver?.disconnect();stopGlide();dlg().close()}
const tag=t=>'<span class=pill>'+t+'</span>'
