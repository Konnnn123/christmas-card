let audio,muted=true,nextNote=0,note=0,leaf=-10,phone=-10,call=false
const night=new Date().getHours()>=21||new Date().getHours()<5
function tone(hz){
 if(muted||document.hidden)return
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.frequency.value=hz;o.connect(g);g.connect(audio.destination)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.032,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+1.3)
 o.start();o.stop(t+1.4)
}
function sound(){
 if(!audio)audio=new AudioContext()
 muted=!muted
 if(muted)audio.suspend()
 else{audio.resume();nextNote=time}
 controls('sound')
}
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
 if(phase==='cover'||phase==='intro')hit('open',450,636,900,1273,phase=='cover'?'贈り物をひらく':'スキップ',openCard)
 if(phase==='card'){
 scenes.forEach(([,x,y,s,name],i)=>hit('scene'+i,x,y,[200,229,276,318,228,262,219,183][i],[260,200,162,225,195,172,205,176][i],name,()=>play(i)))
 hit('plant',82,1190,116,130,'葉のうしろ',()=>leaf=time)
 hit('talk',450,810,310,114,'おやすみの電話',()=>{call=true;phone=time;tone(587)})
 hit('mail',798,1184,68,68,'手紙を読む',read,envelope)
 }
 if(phase==='end'){
 hit('present',450,500,258,230,'手紙を読む',read)
 hit('again',390,1080,75,70,'もう一度',startEnd,'M-17 -8C-2 -36 31 -8 15 10Q-3 29 -18 9M-19 -20L-18 -6L-6 -8')
 hit('home',517,1080,70,70,'カードへ戻る',back,'M21 1L-20 0L-3 -16M-19 0L-4 15')
 }
 if(phase!='cover'){
 hit('sound',844,54,58,57,muted?'音をつける':'消音',sound,'M-6 12L-5 -16L13 -20L14 7Q-3 5 4 14Q13 18 14 7M-6 11Q-23 8 -18 19Q-8 23 -6 11'+(muted?'M-20 -19L21 21':''))
 hit('motion',56,54,53,55,reduced?'動かす':'動きを減らす',()=>{reduced=!reduced;if(phase==='intro')ready();controls('motion')},reduced?'M-10 -16L15 0L-10 15Z':'M-8 -13L-9 14M7 -14L6 14')
 }
 if(focus)$(focus)?.focus({preventScroll:true})
}
let previous
function read(){
 previous=document.activeElement
 $('card').inert=true;$('letter').hidden=false
 $('message').textContent=(content.recipient?content.recipient+'\n\n':'')+content.letter
 $('letter').firstElementChild.scrollTop=0;$('close').focus()
 if(!reduced)$('letter').firstElementChild.animate([{transform:'perspective(800px) rotateX(-39deg) scaleY(.22)',opacity:.28},{transform:'none',opacity:1}],{duration:690,easing:'ease-out'})
 tone(330)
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
function details(){
 const peek=pulse(time-leaf,0,.38,1.6,2.12),a=time-phone
 let out=at(80,1190,.87,(peek?at(28,27-55*peek,.73*peek,bunny('joy'),16):'')+
 shape('M0 6Q-46 1 -38 -30Q-10 -30 0 6Q1 -39 34 -39Q42 -14 0 6M1 4Q-21 -32 -6 -54Q13 -39 1 4',G)+shape('M-25 6L24 5L17 40Q-3 44 -18 39Z',gold))
 if(night)out+=label(content.night,1103,18)
 if(!call||a>7)out+=at(450,811,1,line('M-31 6Q-10 14 -2 1C7 -18 -23 -16 -2 1C14 17 21 5 32 0',G,2))
 else{
 out+=at(450,810,1,group(line(wire,grey,1.8),'','id="wire"')+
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
 if(!muted&&time>=nextNote){const tune=[392,494,587,440,370,392,330,294,392,494,659,587];tone(tune[note++%12]);nextNote=time+(note%4?1.35:3.2)}
 if(phase==='intro')intro()
 if(phase==='ending'&&frame!==Math.floor(time*12))finale()
 if(phase==='card'&&frame!==Math.floor(time*12)){live();details()}
 frame=Math.floor(time*12)
 }
 requestAnimationFrame(update)
}
document.addEventListener('visibilitychange',()=>{if(audio&&!muted)document.hidden?audio.suspend():audio.resume()})
cover();requestAnimationFrame(update)
