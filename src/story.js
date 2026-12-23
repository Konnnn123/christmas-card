const ids=['trim',...actors.map((_,i)=>'s'+i),'title','wish']
function visible(on){ids.forEach(id=>$(id).style.opacity=on?1:0)}
function draw(node,delay,duration,sequence=false){
 const paths=[...node.querySelectorAll('path')]
 paths.forEach((p,i)=>{
 let n=p.getTotalLength()+2,step=sequence?Math.floor(i/3)/(paths.length/3):i/paths.length*.57
 p.animate([{strokeDasharray:n+' '+n,strokeDashoffset:n,opacity:0},{opacity:1,offset:.1},{strokeDasharray:n+' '+n,strokeDashoffset:0,opacity:1}],{duration:duration*(sequence?3/paths.length:.43),delay:delay+duration*step,fill:'backwards'})
 })
}
function cover(){
 visible(false)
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
 if(phase==='cover')startMusic()
 if(phase=='intro'||reduced)return ready()
 phase='intro';opened=time;visible(true);controls()
 ids.slice(0,9).forEach((id,i)=>draw($(id),i?690+i*143:1090,1490))
 draw($('title'),3000,2030,true)
 $('wish').animate([{opacity:0},{opacity:1}],{delay:4240,duration:970,fill:'backwards'})
}
function intro(){
 const t=time-opened
 if(t>5.25)return ready()
 $('fx').innerHTML=t<.39?heart(450,613-32*ease((t-.15)/.24),1-.24*Math.sin(11*t),-8):
 many(8,i=>{let a=(t-.39)/(.45+i*.143);return a<1?fly([450,580],source(i),a,i%2?1:-1,.27):''})+
 (t>4.6?many(3,i=>star(576+i*48,129-i%2*25,.43*(.1+Math.sin((t-4.6)*4)),i*13)):'')
}
function ready(){
 $('art').getAnimations({subtree:true}).forEach(a=>a.cancel())
 actors.forEach((a,i)=>{a.next=time+.12+i*.32})
 visible(true);phase='card';cardSince=time;last=time;controls();live()
}
function startEnd(){
 phase='ending';opened=time;controls()
}
const spots=[[279,552],[620,488],[315,366],[532,288],[466,648],[314,671],[589,627],[419,270]]
function finale(){
 let t=reduced?6.8:time-opened
 let out='',fade=1-ease((t-1.45)/1.25)
 ids.forEach(id=>$(id).style.opacity=fade)
 $('extra').style.opacity=fade
 actors.forEach((a,i)=>{
 const [,x,y,s]=scenes[i], [X,Y]=spots[i],p=ease((t-1.55-i*.12)/(i===7?1.42:2.48))
 if(t>.12*i&&fade>0)$('s'+i).innerHTML=scenes[i][0]({...still,k:i==6?.7:0,m:'wow',l:.001})
 if(t>1.3&&t<4.9)out+=fly([x,y],[450,508],clamp((t-1.3-i*.16)/2.45),i%2?1:-1,.26)
 if(p>0){
 const xx=x+(X-x)*p,yy=y+(Y-y)*p-13*Math.abs(Math.sin(p*Math.PI*(i==7?8:4)))
 const c=[0,4,6,3].includes(i)?B:P
 const up=ease((t-4.65)/.7)
 out+=group(at(xx,yy,.84,body(c)+head(c,t>5?'joy':'',0)+arm(c,-14,39,-125+(77+i%3*10)*up,45)+arm(c,14,39,124-(71+i%4*8)*up,45),Math.sin(p*19)*8),'',`opacity="${1-fade}"`)
 if(i==5)out+=at(xx+58,yy+41-27*Math.abs(Math.sin(p*16)),.79,bunny('joy'),12)
 }
 })
 if(t>3.8)out+=heart(450,534-39*ease((t-4.8)/.85),.1+2.22*ease((t-3.8)/1.2)+.35*ease((t-5.1)/.9),-6,true)
 if(t>5.45){
 out+=group(`<text x="450" y="876" text-anchor="middle" fill="${gold}" font-family="Segoe Script,Bradley Hand,cursive" font-style="italic" font-size="47">${esc(content.ending)}</text>`+label(content.last,947,26)+curl(174,412,0)+snow(730,776,.85)+star(170,797,.76,8)+star(694,306,.7,-12),'',`opacity="${ease((t-5.45)/1.05)}"`)
 }
 $('fx').innerHTML=out
 if(t>=6.6){phase='end';controls();}
}
function back(){
 visited.clear();actors.forEach(a=>a.cache='')
 $('extra').style.opacity=1;ready()
}
