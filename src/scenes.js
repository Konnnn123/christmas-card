const B=blue,P=pink,G=green
const star=(x,y,s=1,r=0)=>at(x,y,s,shape('M0 -20L5 -5 21 -5 8 4 13 19 0 10 -14 20 -9 4 -21 -4 -5 -5Z',gold,3.5),r)
function cap(a=0){
 return shape('M-39 -25Q-3 -92 60 -52Q32 -55 36 -19',P)+at(55,-49,1,shape('M0 -11q10 -5 12 6q8 9 -2 14q-5 9 -14 3q-12 0 -9 -9q-6 -11 6 -12Z',P),a)+shape('M-42 -27q2 -12 14 -8q7 -8 16 -3q9 -6 20 -1q10 -4 15 2q14 -3 16 8q12 7 2 16q-4 7 -14 2q-8 2 -15 -4q-11 3 -17 -1q-11 4 -18 1q-9 6 -14 1q-15 2 -5 -13',P)
}
function hat({u,k,v,m,l}){
 return at(43,0,1,body(B)+arm(B,17,37,156,27)+at(0,5*v,1,head(B,m||(u>.39&&u<.65?'wow':u>.65?'joy':''),l||-6,5*v)))+
 at(-47,-6-14*k-5*v,1,body(P)+head(P,m||(u>.62?'joy':''),l||12,-14)+arm(P,15,31,40,71-9*k),4)+
 at(10+33*k,-13+13*k-6*v,1,cap(22*v),9+13*k)
}
function scarf({u,k,v,w,m,l}){
 const tail=shape('M-60 20q-26 26 -70 35m73 -25q-24 36 -59 48M-123 57l-13 6m18 -2l-14 9m19 -3l-12 10m16 -6l-10 10',P,2.6)
 return at(-4,0,1,tail,6*v)+group(at(0,0,1,tail,-7*w),'scale(-1 1)')+
 [B,P].map((c,i)=>at((i?1:-1)*(36-k*3),i?1:0,1,body(c)+at(0,3*(i?v:w),1,head(c,m||(k||i?'joy':''),l||(i?-6:7))+(k?line('M-22 9l6 1M15 9l6 -1',P,5):''))+
 shape('M-3 62c3 -23 -35 -15 -27 3q11 17 27 3q13 13 24 1c14 -22 -22 -26 -24 -7',c),i?7:-7)).join('')+
 shape('M-74 17C-43 35 48 38 70 14Q83 13 79 28Q91 44 54 49C20 59 -100 58 -78 29Q-82 20 -74 17',P)
}
function giant({u,k,v,t,m,l}){
 const drop=u>.18&&u<.92,peek=u>.43&&k>.86
 const step=Math.sin(t*8)*pulse(t%6,0,.4,1.6,2)
 return (k>.86?'':at(-12*k+step*2,37+22*k,1,shape(`M-18 23Q-24 48 -23 ${58-step*4}q-16 12 2 14Q-9 71 1 63Q14 63 19 ${70+step*4}q14 3 5 -12Q25 39 17 22`,B)+at(0,0,1,head(B,m||'effort',l))+arm(B,-19,34,-21,82)+arm(B,19,34,19,83),v*5))+
 heart(0,-60+96*k,2.05,-9+v*4+30*k,true)+
 (peek?at(-54,7, .86,head(B,'joy',5)+arm(B,9,28,70,33),-20):'')+
 (!k?line('M-55 28q-19 -9 -17 2q4 4 17 -2M-58 39q-19 1 -12 7z',B,2):'')
}
function gift({u,k,v,m,l}){
 let a=Math.max(k*1.8,v*.9)
 return shape('M-72 18Q0 -12 72 18L60 55H-61Z',G)+
 at(0,48-46*a,.93,shape("M-15 25l-5 11h40l-6 -11",B)+head(B,m||(k?'joy':''),l)+arm(B,-19,34,-37,56)+arm(B,19,34,37,56))+
 shape('M-72 18Q-2 23 72 18L68 85Q10 90 -67 84Z',G)+line('M-13 21l1 65M13 21l-1 65',P)+
 at(104*k,5-30*v-60*Math.sin(k*3.14)+16*k,1,shape('M-77 -12Q-1 -15 76 -12L78 14Q0 17 -78 13Z',G)+shape('M-15 -12h29v27h-29Z',P)+shape('M0 -13C-6 -63 -84 -41 -34 -19L0 -13C20 -69 74 -31 30 -19Z',P),k*58-v*7)
}
function hug({u,k,v,w,m}){
 return at(0,-12*k,1,[B,P].map((c,i)=>group(at(-33+3*k,0,1,shape('M-17 21Q-28 43 -22 55C-49 32 -59 77 -39 65Q-27 75 -11 68C-24 84 3 93 4 76Q26 66 21 22',c)+head(c,m||'joy',3),13+7*k),i?'scale(-1 1)':'')).join('')+
 arm(P,33,41,-95,63)+arm(B,-30,28,102+5*w,72)+heart(7,-60,.35,-7)+(k?heart(-30,-70,.2,-18)+heart(41,-57,.16,20):''),3*v)
}
function tree({u,k,v,w,m,l}){
 const sx=17-71*k,sy=4-87*k-8*Math.sin(k*Math.PI)
 const lean=-16-18*k,angle=lean*Math.PI/180
 // Rotate around the feet on the top rung.
 const x=82+62*Math.sin(angle)-40*k,y=-62*Math.cos(angle)-52*k-20*Math.sin(k*Math.PI)
 const handX=x+.88*(-12*Math.cos(angle)-33*Math.sin(angle))
 const handY=y+.88*(-12*Math.sin(angle)+33*Math.cos(angle))
 const reach=Math.atan2(sx-handX,handY-sy)*180/Math.PI
 const dist=Math.hypot(handX-sx,handY-sy)
 return at(22,0,1,shape('M-90 93l1 -25q-81 1 -48 -20l24 -30q-32 0 -16 -13l30 -36q-24 0 -10 -12l33 -35q17 22 39 35q15 12 -14 12l31 34q16 16 -14 15l35 36q12 15 -70 14v27',G)+
 [[-76,-41],[-95,1],[-63,25],[-106,44]].map(([x,y])=>at(x,y,1,shape('M0 -7c12 0 8 16 -1 14q-13 -6 1 -14',G))).join(''))+
 at(-11,0,1,line('M54 102l19 -102l30 103M73 2l49 -1l39 101M82 28h50M90 53h51M97 81h55',G))+
 at(-14,35-v*4,.91,body(P)+head(P,m||(k?'joy':''),l||10,-12)+arm(P,15,32,18+37*k,66-23*k),6)+
 at(x,y,.88,body(B)+head(B,m||(k?'joy':''),l||-9,-lean*.57),lean)+arm(B,handX,handY,reach,Math.min(68,dist-5))+
 star(sx,sy,.84,9*w)+(k>.94?rays(-76,-91)+rays(-51,-109,100):'')
}
function bed({k,v,w,m,l}){
 return at(-65,-27,.95,body(P)+head(P,m||(k?'joy':''),l||8),26)+
 at(51-36*k,37-31*k-3*v,1.13,bunny(k?'':'sleep',4*w),-62+42*k)+
 shape('M-116 72Q-82 59 -62 21Q-40 -12 -4 12Q32 53 84 59Q132 78 72 78L-97 81Q-135 81 -116 72',P)+
 arm(P,-74,7,109-33*k+4*w,53+k*12)
}
function run({k,u,t,m,l}){
 const f=t*8%8|0, stride=[0,1,2,1,0,-1,-2,-1][f]*(1-k)
 return at(0,-Math.abs(stride)*4,1,
 arm(P,11,39,86+stride*21-38*k+12*Math.sin(u*29)*k,45)+
 arm(P,-8,53,200+stride*21,32)+arm(P,8,53,160-stride*21,33)+
 shape('M-16 19Q-31 50 -17 63Q-6 70 14 63Q30 54 15 20',P)+
 head(P,m||(u>0&&u<.25?'wow':'laugh'),l||10*(1-k))+
 arm(P,-15,37,-116+stride*17-39*k,43)+group(at(0,-9,.8,cap(),-15+stride*5),'scale(-1 1)'),9-14*k)
}
const scenes=[
 [giant,104,144,1.08,'搬运爱心'],[hat,778,143,1.03,'戴圣诞帽'],
 [scarf,171,425,1.03,'分享围巾'],[tree,709,444,1,'递星星'],
 [hug,435,621,1.23,'拥抱'],[bed,153,849,1.03,'为兔子盖毯子'],
 [gift,714,844,1.04,'打开礼物'],[run,585,1159,1.04,'奔跑与挥手']]

