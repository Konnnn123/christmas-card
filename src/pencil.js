// A second wandering pass, with dry skips over the first.
const group=(body,tr='',attrs='')=>`<g transform="${tr}" ${attrs}>${body}</g>`
const at=(x,y,s,body,r=0)=>group(body,`translate(${x} ${y}) rotate(${r}) scale(${s})`)
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function line(d,c,w=3.3,f='none'){
 let seed=d.length*71+5
 const rough=d.replace(/-?\d+(?:\.\d+)?/g,a=>(+a+((seed=seed*16807%2147483647)/2147483647-.5)*3.4).toFixed(1)+' ')
 return `<g stroke="${c}" stroke-width="${w}"><path d="${d}" fill="${f}" stroke-opacity=".77" stroke-width="${w*.9}"/><path d="${rough}" stroke-width="${w*.49}" stroke-dasharray="8 .8 3 1 16 2" opacity=".9" transform="translate(1.45 -1)"/><path d="${d}" stroke-width="${w*.36}" stroke-dasharray="2 1 9 .9 4 2" transform="translate(-1 1)" opacity=".78"/></g>`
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
function head(c,m,l,r=0){
 return at(0,0,1,shape('M-14 31C-57 19 -36 -38 3 -35C47 -33 51 22 13 31',c)+face(c,m,l),r)
}
function arm(c,x,y,a,len=41){
 return at(x,y,1,shape(`M-6 7 Q-10 -9 -7 ${9-len} C-6 ${-len-6} 8 ${-len-4} 8 ${9-len} Q10 -5 7 6`,c),a)
}
const body=c=>shape('M-15 21Q-26 42 -22 60C-36 74 -14 77 -3 70L1 62Q0 78 20 72Q29 70 21 62Q26 43 13 21',c)
function bunny(m='sleep',e=0){
 return shape('M-22 -10C-28 -41 2 -70 9 -58C17 -49 2 -31 -1 -22Q44 -59 41 -35Q37 -23 17 -12',blue)+at(0,0,1,shape('M-17 -17C-53 4 -13 36 16 18C37 6 20 -17 10 -17',blue)+at(3,2,.82,face(blue,m)),e)
}
const rays=(x,y,r=0)=>at(x,y,1,line('M-6 -5l-10 -8 M-10 3l-14 -1 M-7 10l-9 6',gold,2.7),r)

const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>.5-.5*Math.cos(Math.PI*clamp(x))
const pulse=(x,a,b,c,d)=>ease((x-a)/(b-a))*(1-ease((x-c)/(d-c)))
