const INTRO='INTRO',CARD='CARD',OPENING='OPENING_LETTER',LETTER='LETTER',CLOSING='CLOSING_LETTER'
let phase=INTRO, time=0, opened=null, paused=false
const preference=matchMedia('(prefers-reduced-motion: reduce)')
let reduced=preference.matches
const durations=[2.35,2.1,1.9,2.4,2.2,2.45,2.35,1.85]
const actors=scenes.map((_,i)=>({
 start:-100,beat:-100,next:2+i*1.53,cache:'',
 resetPose(){this.start=this.beat=-100;this.cache='';render(i,still)}
}))
const source=i=>[[189,174],[774,86],[165,361],[714,349],[515,540],[163,809],[707,751],[713,1109]][i]
function render(i,state){
 const actor=actors[i],key=JSON.stringify(state)
 if(key===actor.cache)return
 actor.cache=key
 $('s'+i).innerHTML=scenes[i][0](state)
}
function play(i){
 if(phase!==CARD||time-actors[i].start<durations[i])return
 actors[i].start=time
}
function resetPoses(){
 actors.forEach((a,i)=>{a.resetPose();a.next=time+2+i*1.53})
 $('post').innerHTML=stamp
 $('fx').replaceChildren()
}
function live(){
 let fx=''
 const quiet=paused||reduced
 actors.forEach((a,i)=>{
 const u=(time-a.start)/durations[i]
 if(!quiet&&time>a.next){a.beat=time;a.next=time+11+Math.random()*6}
 if(u>=0&&u<1){
 const k=quiet?.85:pulse(u,.06,.4,.63,.96)
 render(i,{...still,w:0,u:quiet?.5:u,k})
 const progress=clamp((u-.31)/.68)
 if(progress>0){
 const [x,y]=source(i)
 const opacity=quiet?.85:pulse(progress,0,.18,.53,1)
 fx+=group(heart(x+(quiet?0:9*Math.sin(progress*4)),y-(quiet?12:43*progress),.23,i%2?15:-12),'',`opacity="${opacity}"`)
 }
 }else{
 const age=time-a.beat
 if(quiet||age>1.8)render(i,still)
 else{
 const v=pulse(age,0,.7,.95,1.8)
 render(i,{...still,v,w:.35+v*.65*Math.sin(age*9)})
 }
 }
 })
 const tick=quiet?0:pulse(time%10,8,8.4,8.48,9.1)
 if(tick||lastPulse)$('post').innerHTML=at(440,1152,1,envelope(.07*tick,tick),-7)
 lastPulse=tick
 $('fx').innerHTML=fx
}
let lastPulse=0
function fly([x,y],[X,Y],u,bend,s=.26){
 const t=ease(u),h=4*t*(1-t)
 return heart(x+(X-x)*t+bend*h,y+(Y-y)*t-67*h,s*(.62+.62*h),17*Math.sin(t*6))
}
