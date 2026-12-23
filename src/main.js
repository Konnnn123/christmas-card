let leaf=-10,phone=-10,call=false,wanted=false,token=0,noticeTimer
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
music.addEventListener('playing',()=>{syncMusic();notifyMusic('')})
music.addEventListener('pause',syncMusic)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){token++;music.pause()}
 else if(wanted)startMusic()
})
const night=new Date().getHours()>=21||new Date().getHours()<5
const icon=d=>`<svg viewBox="-32 -32 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round">${line(d,brown,3)}</svg>`
function hit(id,x,y,w,h,name,fn,d){
 const b=document.createElement('button')
 b.id=id;b.setAttribute('aria-label',name);b.title=name
 b.style.cssText=`left:${x/9}%;top:${y/12.73}%;width:${w/9}%;height:${h/12.73}%`
 if(d)b.innerHTML=icon(d)
 b.onclick=()=>{last=time;fn()}
 $('hits').append(b)
}
const envelope='M-26 -15L25 -17L26 16L-25 17Z M-25 -14L0 4L24 -16M-24 15L-7 0M25 15L8 0'
function controls(focus){
 $('hits').replaceChildren()
 $('hint').hidden=true
 if(phase==='cover'||phase==='intro')hit('open',450,636,900,1273,phase=='cover'?'音楽と一緒にひらく':'スキップ',openCard)
 if(phase==='card'){
 scenes.forEach(([,x,y,s,name],i)=>hit('scene'+i,x,y,[200,229,276,318,228,262,219,183][i],[260,200,162,225,195,172,205,176][i],name,()=>play(i)))
 hit('plant',82,1190,116,130,'葉のうしろ',()=>leaf=time)
 hit('talk',450,852,296,140,'おやすみの電話',()=>{call=true;phone=time;$('hint').hidden=true})

 }
 if(phase==='end'){
 hit('present',450,500,258,230,'手紙を読む',read)
 hit('again',390,1080,75,70,'もう一度',startEnd,'M-17 -8C-2 -36 31 -8 15 10Q-3 29 -18 9M-19 -20L-18 -6L-6 -8')
 hit('home',517,1080,70,70,'カードへ戻る',back,'M21 1L-20 0L-3 -16M-19 0L-4 15')
 }
 if(phase==='card'||phase==='end'){
 hit('mail',798,1184,106,102,'手紙を読む',read,envelope)
 const tip=document.createElement('span')
 tip.id='letterTip';tip.hidden=true
 tip.innerHTML='お手紙だよ<svg viewBox="0 0 88 48" fill="none" stroke-linecap="round" stroke-linejoin="round">'+line('M5 4Q50 2 70 40M51 34L71 41L76 22',red,4)+'</svg>'
 $('mail').append(tip)
 guide()
 }
 if(phase!='cover'){
 hit('sound',844,54,58,57,'音楽を流す',sound);syncMusic()
 hit('motion',56,54,53,55,reduced?'動かす':'動きを減らす',()=>{reduced=!reduced;if(phase==='intro')ready();controls('motion')},reduced?'M-10 -16L15 0L-10 15Z':'M-8 -13L-9 14M7 -14L6 14')
 }
 if(focus)$(focus)?.focus({preventScroll:true})
}
let previous,hasRead=false,cardSince=0,lastDiscovery=-100
const placesJP=['大きなハート','サンタの帽子','マフラー','ツリー','ぎゅっと抱き合うふたり','眠るうさぎ','プレゼント','走る子']
function guide(){
 const tip=$('letterTip'),hint=$('hint')
 if(!tip)return
 const age=time-cardSince
 const count=visited.size
 const showMail=!hasRead&&(phase==='end'||(count<8&&(age>=14||count>=5)))
 if(tip.hidden===showMail)tip.hidden=!showMail
 let message=''
 if(phase==='card'){
 const missing=placesJP.filter((_,i)=>!visited.has(i))
 if(count===8)message='もうすぐ、最後のハートが届くよ。'
 else if(count>=6)message=missing.join('と')+'にタッチしてね。'
 else if(count===0)message=age%14<8?'８つの絵をひとつずつタッチしてね。':'８つの絵にタッチすると、最後にお楽しみが。'
 else if(time-lastDiscovery>5){
 const next=missing[Math.floor((time-lastDiscovery-5)/5)%missing.length]
 message='次は、'+next+'にタッチしてみてね。'
 }
 }
 if(hint.textContent!==message)hint.textContent=message
 if(hint.hidden===!!message)hint.hidden=!message
}
function read(){
 hasRead=true;guide()
 previous=document.activeElement
 $('card').inert=true;$('letter').hidden=false
 $('message').textContent=(content.recipient?content.recipient+'\n\n':'')+content.letter
 $('letter').firstElementChild.scrollTop=0;$('close').focus()
 if(!reduced)$('letter').firstElementChild.animate([{transform:'perspective(800px) rotateX(-39deg) scaleY(.22)',opacity:.28},{transform:'none',opacity:1}],{duration:690,easing:'ease-out'})
 
}
function closeLetter(){
 $('letter').hidden=true;$('card').inert=false;previous?.focus();last=time
}
$('close').innerHTML=icon('M-14 -14L13 13M-13 14L14 -13')
$('close').onclick=closeLetter
$('letter').onclick=e=>{if(e.target===$('letter'))closeLetter()}
document.addEventListener('keydown',e=>{last=time;if(e.key==='Escape'&&!$('letter').hidden)closeLetter()})
document.addEventListener('pointermove',()=>{last=time})
document.addEventListener('pointerdown',()=>last=time)
const wire='M-99 6 C-53 18 14 12 13 -10 Q12 -25 0 -12 C-17 -32 -28 11 15 8 Q65 3 99 7'
const receiver=c=>shape('M-12 -32Q-8 -38 6 -36Q12 -35 13 -29L14 -19Q14 -14 4 -12Q-1 -10 2 4Q4 14 10 13L18 10Q22 10 25 17L28 25Q29 31 17 35C-7 42 -32 -12 -12 -32Z',c,4.5)
const cord=line('M-51 21Q-35 32 -16 19L0 8C-39 -18 -7 -35 0 -13C9 -37 38 -16 0 8Q28 36 51 21',red,3.6)
function telephone(){
 const beat=(time-last)%6
 const ring=reduced||beat>1.1?0:Math.sin(beat*17)*Math.sin(beat*2.85)
 return at(450,852,1,cord+at(-75,0,1,receiver('#79afc5'),-13+ring*8)+
 group(at(-75,0,1,receiver(red),-13-ring*8),'scale(-1 1)')+
 line('M-111 -8l-12 -4M-105 -19l-9 -9M109 -7l13 -6M106 -19l8 -10',gold,3.3))
}
function details(){
 const peek=pulse(time-leaf,0,.38,1.6,2.12),a=time-phone
 let out=at(80,1190,.87,(peek?at(28,27-55*peek,.73*peek,bunny('joy'),16):'')+
 shape('M0 6Q-46 1 -38 -30Q-10 -30 0 6Q1 -39 34 -39Q42 -14 0 6M1 4Q-21 -32 -6 -54Q13 -39 1 4',G)+shape('M-25 6L24 5L17 40Q-3 44 -18 39Z',gold))
 if(night)out+=label(content.night,1103,18)
 if(!call||a>7)out+=telephone()
 else{
 out+=at(450,852,1,group(line(wire,red,3),'','id="wire"')+
 [B,P].map((c,i)=>at(i?119:-119,0,.61,shape('M-48 -34Q-62 -51 -32 -45L44 -41Q56 -40 47 -20L49 37Q60 50 32 44L-43 46Q-56 48 -47 25Z',G)+head(c,i&&a>2?'joy':'',i?-4:4)+shape(i?'M-41 -8l10 -4 7 32 -10 3Z':'M28 -10l10 3 -5 29 -11 -4Z',grey),i?9:-10)).join(''))
 }
 $('extra').innerHTML=out
 if($('wire')){
 const path=$('wire').firstChild.firstChild,q=path.getPointAtLength(path.getTotalLength()*ease(a/2))
 $('wire').insertAdjacentHTML('beforeend',heart(q.x,q.y,.16))
 }
}
let tick=0,frame=-1
function update(now){
 const dt=Math.min(.12,(now-tick)/1000);tick=now
 if(!document.hidden&&$('letter').hidden){
 time+=dt
 if(phase==='intro')intro()
 if(phase==='ending'&&frame!==Math.floor(time*12))finale()
 if(phase==='card'&&frame!==Math.floor(time*12)){live();details();guide()}
 frame=Math.floor(time*12)
 }
 requestAnimationFrame(update)
}
cover();requestAnimationFrame(update)

