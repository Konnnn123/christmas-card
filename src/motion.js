const durations=[2.7,2.6,2.2,2.9,2.6,3.2,2.8,2.5]
const actors=scenes.map((_,i)=>({start:-99,catchAt:-99,next:1+i*.76,beat:-99,cache:''}))
const visited=new Set(),queue=[]
let time=0,opened=0,last=0,flight=null,phase='cover',reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const source=i=>[scenes[i][1],scenes[i][2]-[24,56,48,51,88,38,98,47][i]]
function play(i){
 if(phase!='card'||visited.size===8||time-actors[i].start<durations[i]||queue.includes(i))return
 if(!visited.has(i))lastDiscovery=time
 visited.add(i)
 actors[i].start=time
 queue.push(i)
 last=time
}
function pose(i,t,quiet=0){
 const a=actors[i],d=durations[i],age=t-a.start
 if(t>a.next){a.beat=t;a.next=t+3+Math.random()*7}
 const beat=t-a.beat,active=age>=0&&age<d
 const u=active?(reduced?.55:Math.floor(age*10)/10/d):0
 const catchAge=t-a.catchAt,receive=pulse(catchAge,0,.28,.56,1)
 let k=pulse(u,.1,.36,.71,.96),v=Math.sin(t*(1.25+i*.2)+i),w=Math.sin(t*2+i)
 let m=quiet>.5?'sleep':receive>.2?'joy':beat<.18?'sleep':''
 if(i==6)v=pulse(beat,0,.3,1,1.28)
 if(i==1||i==3)v=pulse(beat,0,.6,1,1.6)
 if(i==5)w=beat<.55?Math.sin(beat*16):.2*w
 if(i==0){v*=.4;k=pulse(u,.16,.29,.79,.96)}
 if(i==4)w=beat<1?Math.sin(beat*9):.12*w
 if(i==6&&receive>0)k=Math.max(k,receive*.7)
 if(reduced){v=w=0;t=.25;if(!active&&!receive)m=""}
 v*=1-quiet;w*=1-quiet
 if(i==7&&quiet>.5)k=1
 const state={u,k,v,w,m,l:receive>0?1:0,t:quiet>.5?.25:t}
 const key=[u,m,Math.round(v*8),Math.round(w*7),i==7||i==0?t*8|0:0,receive>0].join('/')
 const node=$('s'+i)
 if(a.cache!==key){node.innerHTML=scenes[i][0](state);a.cache=key}
 const jump=reduced?0:pulse(u,.03,.14,.15,.31)*6-(i==4?13:0)*k
 const dy=i==0?Math.sin(t*17)*1.7*(1-quiet):i==7&&u?Math.sin(u*7)*5:0
 const sx=1+.055*jump/6,sy=1-.07*jump/6
 const [,x,y,s]=scenes[i]
 node.setAttribute('transform',`translate(${x} ${y+dy+jump-7*receive}) scale(${s*sx} ${s*sy}) rotate(${receive*[6,-8,4,-3,5,-5,7,-9][i]})`)
 return (visited.has(i)?heart(x+[-63,76,83,46,89,31,-97,64][i],y+[65,85,-54,-108,-54,-68,-54,48][i],.145,13):'')+
 (quiet>.45&&[1,2,5,7].includes(i)?zzz(x+31,y-54):'')+
 (i==7&&!reduced&&beat<2?heart(x-61-beat*22,y+15-beat*17,.21*(1-beat/2)+.01,-15):'')+
 (i==0&&u>.33&&u<.46?arm(B,x+68,y+25,36,35):'')+
 (i==6&&k>.5?heart(x,y-97,.36,5):'')
}
function zzz(x,y){
 return many(3,i=>at(x+i*15,y-i*11,.7+i*.15,line('M-4 -3l9 -1 -9 10 10 -2',grey,2.4),-12))
}
function fly([x,y],[X,Y],a,bend=1,s=.35){
 const q=ease(a),h=q*(1-q)*4
 return heart(x+(X-x)*q+55*h*bend,y+(Y-y)*q-94*h,s*(.58+.65*h),22*Math.sin(q*6)*bend)
}
function relay(){
 if(!flight&&queue.length&&time-actors[queue[0]].start>(reduced?.2:1.22)){
 const i=queue.shift(),order=[2,3,4,6,5,7,0,1]
 const j=[order[i],...order].find(n=>n!==i&&!visited.has(n))??order[i]
 flight={i,j,start:time}
 
 }
 if(!flight)return ''
 const {i,j,start}=flight,a=(time-start)/(reduced?.36:1.15)
 if(a>=1){actors[j].catchAt=time;flight=null;return ''}
 return reduced?heart(...source(j),.28):fly(source(i),source(j),a,i%2?-1:1)
}
function live(){
 const quiet=reduced?0:ease((time-last-45)/3)
 let fx=relay()
 actors.forEach((a,i)=>{
 fx+=pose(i,Math.floor(time*10)/10,quiet)
 const age=time-a.catchAt
 if(age<.82)fx+=heart(...source(i),.25*(1-ease(age/.85))+.02)
 })
 $('fx').innerHTML=fx
 if(visited.size===8&&!queue.length&&!flight&&actors.every((a,i)=>time-a.start>durations[i]&&time-a.catchAt>1))startEnd()
}

