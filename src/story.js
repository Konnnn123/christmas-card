function draw(node,delay,duration,sequence=false){
 const paths=[...node.querySelectorAll('path')]
 paths.forEach((p,i)=>{
 let n=p.getTotalLength()+2,step=sequence?Math.floor(i/3)/(paths.length/3):i/paths.length*.57
 p.animate([{strokeDasharray:n+' '+n,strokeDashoffset:n,opacity:0},{opacity:1,offset:.1},{strokeDasharray:n+' '+n,strokeDashoffset:0,opacity:1}],{duration:duration*(sequence?3/paths.length:.43),delay:delay+duration*step,fill:'backwards'})
 })
}
function cover(){
 $('world').style.opacity=$('post').style.opacity=0
 $('fx').innerHTML=group(heart(0,0,1.04,-8),'translate(450 613)','id="seal"')+at(450,613,1,forYou)
 if(!reduced){
 draw($('seal'),0,1200)
 $('fx').lastChild.animate([{opacity:0},{opacity:1}],{duration:900,delay:810,fill:'backwards'})
 $('seal').firstChild.animate([{scale:1},{scale:1.13},{scale:1},{scale:1.09},{scale:1}],{duration:920,delay:1250})
 $('seal').firstChild.animate([{scale:1},{scale:1.055},{scale:1}],{duration:4000,delay:2300,iterations:Infinity})
 }
 controls()
}

function openCard(){
 if(opened!==null)return ready()
 startMusic()
 if(reduced||paused)return ready()
 opened=time
 $('world').style.opacity=$('post').style.opacity=1
 controls()
 ;['trim',...actors.map((_,i)=>'s'+i),'post'].forEach((id,i)=>draw($(id),i?620+i*140:990,1330))
 draw($('title'),2730,1860,true)
 $('wish').animate([{opacity:0},{opacity:1}],{delay:3840,duration:950,fill:'backwards'})
}
function intro(){
 const t=time-opened
 if(t>4.85)return ready()
 $('fx').innerHTML=t<.39?heart(450,613-32*ease((t-.15)/.24),1-.24*Math.sin(11*t),-8):
 many(8,i=>{const a=(t-.39)/(.41+i*.14);return a<1?fly([450,580],source(i),a,i%2?40:-40):''})
}
function ready(){
 $('art').getAnimations({subtree:true}).forEach(a=>a.cancel())
 $('world').style.opacity=$('post').style.opacity=1
 phase=CARD;resetPoses();controls()
}
let keyboardMode=false
let received=false,transition=0,longOpening=false
document.addEventListener('keydown',()=>keyboardMode=true)
document.addEventListener('pointerdown',()=>keyboardMode=false)
function unseal(){
 if(phase!==CARD)return
 phase=OPENING;transition=time;longOpening=!received
 received=true
 controls()
 if(reduced||paused)showLetter()
}
function postAt(progress,opening,beat=0,bounce=0,lift=0){
 $('post').innerHTML=at(440+10*progress,1152-503*progress+bounce,1+1.62*progress+.08*beat,envelope(opening,beat,lift),-7+7*progress)
}
function openingLetter(){
 const t=time-transition
 if(t>=(longOpening?4:.68))return showLetter()
 let hearts=''
 if(longOpening&&t<2.98){
 actors.forEach((a,i)=>{
 const rise=clamp((t-.36-i*.067)/.36)
 const send=ease(rise)
 const age=clamp((time-a.start)/durations[i])
 const residual=(1-send)*pulse(age,.06,.4,.63,.96)
 render(i,{...still,u:residual?age:0,send:residual>.5&&i===0?0:send,v:send*.36,k:residual+[0,0,.6,0,1,.6,0,1][i]*send})
 const order=[0,2,1,3,4,6,5,7][i]
 const a0=1+order*.145
 const u=(t-a0)/(.52-.018*order)
 if(u>0&&u<1){
 const y=source(i)[1]+(1151-source(i)[1])*ease(u)-268*ease(u)*(1-ease(u))
 const opacity=1-.87*pulse(y,952,980,1054,1078)
 hearts+=group(fly(source(i),[440,1151],u,[-137,130,-85,90,88,-104,90,2][i],.31),'',`opacity="${opacity}"`)
 }
 })
 const bump=pulse(t,2.33,2.58,2.66,2.96)
 postAt(0,0,bump,t<.4?6*Math.sin(2*Math.PI*t/.4):0)
 $('world').style.opacity=1-.89*ease((t-2.38)/.62)
 }else{
 const p=longOpening?clamp((t-2.98)/1.02):t/.68
 if(!longOpening)$('world').style.opacity=1-.89*ease(p*2)
 postAt(ease(p/.68),ease((p-.46)/.35),0,0,ease((p-.74)/.26))
 }
 $('fx').innerHTML=hearts
}
function showLetter(){
 if(phase!==OPENING)return
 phase=LETTER
 $('world').style.opacity=.11
 $('fx').replaceChildren()
 $('post').style.opacity=0
 controls()
 const page=$('letter')
 page.hidden=false;page.scrollTop=0;page.focus({preventScroll:true})
 if(!history.state?.reading)history.pushState({reading:true},'')
 if(!reduced&&!paused)page.firstElementChild.animate([{transform:'translateY(8%) scale(.65,.32)',opacity:.45},{transform:'none',opacity:1}],{duration:longOpening?280:115,easing:'ease-out'})
}
function closeLetter(fromHistory=false){
 if(phase!==LETTER)return
 phase=CLOSING;transition=time
 if(!fromHistory&&history.state?.reading)history.back()
 if(paused||reduced)return restore()
 $('letter').firstElementChild.animate([{transform:'none'},{transform:'scale(.7,.42)'}],{duration:240,easing:'ease-in',fill:'forwards'})
 $('letter').animate([{opacity:1},{opacity:0}],{duration:240,fill:'forwards'})
}
function closingLetter(){
 const t=(time-transition)/.7
 if(t>=1)return restore()
 $('post').style.opacity=ease(t/.3)
 postAt(1-ease((t-.32)/.68),1-ease((t-.12)/.35))
 $('world').style.opacity=.11+.89*ease((t-.3)/.68)
}
function restore(){
 $('letter').hidden=true
 $('letter').getAnimations({subtree:true}).forEach(a=>a.cancel())
 ready();if(keyboardMode)$('mail').focus({preventScroll:true})
}
window.addEventListener('popstate',e=>{
 if(phase===LETTER&&!e.state?.reading)closeLetter(true)
 else if(phase===CARD&&e.state?.reading)unseal()
})
