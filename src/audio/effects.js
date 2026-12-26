const effects={}
let muted=false
try{muted=localStorage.getItem('udrusu.muteEffects')==='yes'}catch{}
function cue(name){
 if(muted)return
 const sound=effects[name]??=new Audio('/audio/effects/'+name+'.wav')
 sound.volume=name==='complete'?.65:.48
 sound.currentTime=0
 sound.play().catch(()=>{})
}
