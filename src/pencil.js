// A second wandering pass, with dry skips over the first.
const group=(body,tr='',attrs='')=>`<g transform="${tr}" ${attrs}>${body}</g>`
const at=(x,y,s,body,r=0)=>group(body,`translate(${x} ${y}) rotate(${r}) scale(${s})`)
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function line(d,c,w=3.3,f='none'){
 let seed=d.length*71+5
 const rough=d.replace(/-?\d+(?:\.\d+)?/g,a=>(+a+((seed=seed*16807%2147483647)/2147483647-.5)*3.1).toFixed(1)+' ')
 return `<g stroke="${c}" stroke-width="${w}"><path d="${d}" fill="${f}" stroke-opacity=".7" stroke-dasharray="23 .35 7 .65 18 .25" stroke-width="${w*.83}"/><path d="${rough}" stroke-width="${w*.49}" stroke-dasharray="8 .8 3 1 16 2" opacity=".9" transform="translate(1.45 -1)"/><path d="${d}" stroke-width="${w*.36}" stroke-dasharray="2 1 9 .9 4 2" transform="translate(-1 1)" opacity=".78"/></g>`
}
const shape=(d,c,w)=>line(d,c,w,paper)
const heartD='M1 39 C-12 29 -52 5 -42 -20 C-35 -39 -11 -38 -2 -16 C7 -43 37 -48 42 -24 Q50 -2 1 39'
function heart(x,y,s,r=0,shade=false){
 let h=shape(heartD,red,3/Math.pow(s,.55))
 if(shade)h+=group(many(38,i=>line(`M${i*3-91} 42 q${15+9*Math.sin(i)} -24 ${41+5*Math.cos(i)} -45 t39 -42 l-5 10 -28 29`,red,.39+i%4*.13)), '', 'clip-path="url(#ink)" opacity=".58"')
 return at(x,y,s,h,r)
}
const defs=`<defs><clipPath id="ink"><path d="${heartD}"/></clipPath></defs>`
const dot=(x,y,c)=>line('M'+x+' '+y+'l.1 .8',c,4)
function face(c,m='',look=0){
 return at(look,1,1,(m=='sleep'?line('M-16 0q4 7 9 0 M7 0q4 6 9 -1',c):m=='joy'?line('M-17 1q4 -10 10 -3 M7 0q4 -10 10 -2',c):m=='effort'?line('M-16 -5l8 4 -8 4 M16 -6l-8 5 8 3',c):dot(-11,0,c)+dot(11,-1,c))+
 (m=='wow'||m=='effort'?shape('M-3 11c0 -7 8 -8 7 0s-7 5 -7 0',c,2):m=='laugh'?shape('M-8 7l17 -2q-6 20 -17 2',c,2):line('M-5 8q5 6 11 -1',c,2.5)))
}
const rays=(x,y,r=0)=>at(x,y,1,line('M-6 -5l-10 -8 M-10 3l-14 -1 M-7 10l-9 6',gold,2.7),r)

const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>.5-.5*Math.cos(Math.PI*clamp(x))
const pulse=(x,a,b,c,d)=>ease((x-a)/(b-a))*(1-ease((x-c)/(d-c)))


