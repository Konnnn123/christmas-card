let wanted=false,token=0,noticeTimer
const music=$('music')
function notifyMusic(message){
 clearTimeout(noticeTimer)
 $('notice').textContent=message
 noticeTimer=setTimeout(()=>$('notice').textContent='',3500)
}
function syncMusic(){
 const b=$('sound')
 if(!b)return
 const on=wanted&&!music.paused
 b.setAttribute('aria-pressed',String(on))
 b.title=on?'音楽を止める':'音楽を流す'
 b.setAttribute('aria-label',b.title)
 b.innerHTML=icon('M-6 12L-5 -16L13 -20L14 7Q-3 5 4 14Q13 18 14 7M-6 11Q-23 8 -18 19Q-8 23 -6 11'+(on?'':'M-20 -19L21 21'))
}
function startMusic(){
 const n=++token
 wanted=true
 if(music.error)music.load()
 music.play().catch(()=>{
  if(token!==n||document.hidden)return
  wanted=false;syncMusic();notifyMusic('音符をタップして、もう一度再生してね')
 })
}
function sound(){
 if(wanted){token++;wanted=false;music.pause();syncMusic()}
 else startMusic()
}
music.addEventListener('playing',syncMusic)
music.addEventListener('pause',syncMusic)
document.addEventListener('visibilitychange',()=>{
 lastFrame=0; if(document.hidden){token++;music.pause()}
 else if(wanted)startMusic()
})

const icon=d=>`<svg aria-hidden="true" viewBox="-32 -32 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round">${line(d,'#908579',3.2)}</svg>`
function hit(id,x,y,w,h,label,fn){
 const b=document.createElement('button')
 b.id=id;b.setAttribute('aria-label',label)
 b.style.cssText=`left:${x/9}%;top:${y/12.73}%;width:${w/9}%;height:${h/12.73}%`
 b.onclick=fn;$('hits').append(b)
}
function syncPause(){
 const b=$('motion')
 b.setAttribute('aria-label',paused||reduced?'動かす':'動きを止める')
 b.setAttribute('aria-pressed',String(paused||reduced))
 b.innerHTML=icon(paused||reduced?'M-12 -18L16 1L-12 18Z':'M-9 -16Q-11 3 -9 17M9 -17L8 17')
}
function controls(){
 $('hits').replaceChildren()
 $('card').inert=phase===LETTER||phase===CLOSING
 $('tools').hidden=phase!==CARD&&!(phase===INTRO&&opened!==null)
 if(phase===INTRO)hit('open',450,636,900,1273,opened===null?'音楽と一緒にひらく':'スキップ',openCard)
 if(phase===CARD){
 scenes.forEach(([,x,y,,label,w,h,off],i)=>hit('scene'+i,x,y+off,w,h,label,()=>play(i)))
 hit('mail',440,1163,145,137,'手紙を読む',unseal)
 }
 if(phase===OPENING)hit('skip',450,636,900,1273,'手紙をすぐに読む',()=>{if(time-transition>.25)showLetter()})
 syncMusic();syncPause()
}
$('sound').onclick=sound
$('motion').onclick=()=>{
 if(reduced){reduced=false;paused=false}else paused=!paused
 if(phase===INTRO)ready()
 else{resetPoses();syncPause()}
}
preference.addEventListener?.('change',e=>{
 reduced=e.matches
 if(reduced&&phase===OPENING)showLetter()
 if(reduced&&phase===INTRO&&opened!==null)ready()
 if(phase===CARD)resetPoses()
 syncPause()
})
const message=[content.recipient,content.letter].filter(Boolean).join('\n\n')
for(const paragraph of message.split('\n\n')){
 const p=document.createElement('p')
 paragraph.split('\n').forEach(row=>{
 const span=document.createElement('span')
 // Keep short Japanese phrases together on narrow paper without changing the text.
 const parts=row.split(/(?<=今年、|出会えて|私にとっては、|少しでも|これからも、|あたたかく|たくさんの|一緒に|眠る前に|見つけて)/u)
 for(const part of parts){
 const unit=document.createElement('span');unit.className='phrase';unit.textContent=part;span.append(unit)
 }
 p.append(span)
 })
 $('message').append(p)
}
$('sleepy').innerHTML=`<svg viewBox="-87 -69 138 116" fill="none" stroke-linecap="round" stroke-linejoin="round">${rabbit(0)}</svg>`
$('close').onclick=()=>closeLetter()
let outside=null
$('letter').onpointerdown=e=>{outside=e.target===$('letter')?[e.clientX,e.clientY]:null}
$('letter').onpointercancel=()=>outside=null
$('letter').onclick=e=>{
 if(outside&&e.target===$('letter')&&Math.hypot(e.clientX-outside[0],e.clientY-outside[1])<7)closeLetter()
 outside=null
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeLetter()
 if(phase===OPENING&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showLetter()}
})
let lastFrame=0,frame=-1
function update(now){
 const dt=lastFrame?Math.min(.1,(now-lastFrame)/1000):0
 lastFrame=now
 if(!document.hidden&&phase!==LETTER){
 time+=dt
 const tick=Math.floor(time*12)
 if(phase===INTRO&&opened!==null)intro()
 else if(phase===OPENING)openingLetter()
 else if(phase===CLOSING)closingLetter()
 else if(phase===CARD&&tick!==frame)live()
 frame=tick
 }
 requestAnimationFrame(update)
}
cover();requestAnimationFrame(update)
