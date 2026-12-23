const B=blue,P=pink,G=green
const star=(x,y,s=1,r=0)=>at(x,y,s,shape('M0 -20L5 -5 21 -5 8 4 13 19 0 10 -14 20 -9 4 -21 -4 -5 -5Z',gold,3.5),r)
function cap(a=0){
 return shape('M-39 -25Q-3 -92 60 -52Q32 -55 36 -19',P)+at(55,-49,1,shape('M0 -11q10 -5 12 6q8 9 -2 14q-5 9 -14 3q-12 0 -9 -9q-6 -11 6 -12Z',P),a)+shape('M-42 -27q2 -12 14 -8q7 -8 16 -3q9 -6 20 -1q10 -4 15 2q14 -3 16 8q12 7 2 16q-4 7 -14 2q-8 2 -15 -4q-11 3 -17 -1q-11 4 -18 1q-9 6 -14 1q-15 2 -5 -13',P)
}
// Heads are 61 units high. Open cheek contours meet the shoulder on the layer below.
function head(c,m='',look=0,r=0){
 return shape('M-12 28C-28 23 -36 12 -33 -5C-30 -22 -15 -32 2 -31C22 -31 35 -16 34 2Q33 22 13 28',c)+at(look,1,.92,face(c,m),r)
}
const flip=s=>group(s,'scale(-1 1)')
const cheek=c=>line('M-23 8l4 2M18 8l4 -2',c,3)
function giant({k,v,w,u,send}){
 const step=5*w, peek=send?0:k
 const legs=shape(`M-18 23Q-27 48 -20 64Q-18 70 -29 ${78+step}C-41 ${93+step} -21 94 -12 87Q-5 84 -2 73Q12 72 20 ${71-step}C31 ${81-step} 42 ${56-step} 32 ${56-step}L21 60Q24 44 16 21`,B)
 const lift=shape('M-19 48C-36 35 -47 14 -45 -50Q-44 -65 -35 -60Q-31 -57 -33 -39Q-32 12 -14 24',B)+
 shape('M15 25Q35 9 32 -54C32 -74 45 -76 44 -55Q47 23 20 43',B)
 const walker=at(3-3*send,0,1,legs+lift+head(B,send?'joy':'effort',send?3:0,-4),-4+3*v-3*send)
 return (peek>.8?'':walker)+heart(-4+17*peek,-90+115*peek,1.75,-7+3*v+28*peek,true)+
 (peek>.8&&u>.34?at(-45,13,1,head(B,'joy',5)+shape('M-2 23Q8 7 21 12C33 18 12 31 2 32',B),-12):'')+
 (!peek?line('M-59 3C-80 -10 -81 13 -59 3M-59 15Q-76 17 -70 23Q-66 26 -59 15',B,2.6):'')
}
function hat({k,v,u,send}){
 const up=k*14+v*4
 const high=shape('M-14 22Q-25 34 -24 53L-31 65Q-43 59 -40 74C-36 86 -20 81 -15 74Q-8 86 -4 88C9 99 21 88 12 83L8 79Q26 59 16 20',P)
 const hand=shape('M12 39Q31 22 39 -12C44 -25 58 -19 53 -9Q48 32 21 53',P)
 const front=shape('M-13 23C-22 37 -27 58 -16 78C-30 89 -16 95 -2 91L3 78Q4 96 19 91Q31 90 22 80Q28 54 13 21',B)
 const wave=at(17,36,1,shape('M-4 -4Q13 -2 17 21C18 36 6 36 4 26L0 17',B),-112*send)
 return at(45,0,1,front+wave+at(-4*v,5*v,1,head(B,send?'joy':u>.3&&u<.57?'wow':k?'joy':'',send?0:-6,5*v)))+
 at(-43,-10-up,1,high+head(P,k||send?'joy':'',send?0:10,-17)+hand,5)+
 at(26+19*k,-6+9*k+4*v,.9,cap(22*v),7+15*k)
}
function scarf({k,v,w,send}){
 const fringe=shape('M-63 29Q-89 50 -109 51Q-121 51 -133 62M-72 42Q-79 63 -110 77M-128 63l-10 7M-124 67l-10 8M-119 71l-8 9M-113 74l-9 10',P,2.6)
 const sitter=(c,i)=>at(-32+3*k,i?2:0,1,shape('M-19 22C-31 41 -34 61 -18 70Q4 76 24 66Q31 55 16 23',c)+
 at(0,2*(i?v:w),1,head(c,k||send?'joy':'',5,3)+(k?cheek(P):''))+
 shape('M-19 52C-34 53 -34 79 -14 78C4 77 2 55 -10 53M0 69C6 85 32 74 22 57Q16 48 5 54',c),8+k*4)
 return at(0,0,1,fringe,4*v)+flip(at(0,0,1,fringe,-5*w))+
 sitter(B,0)+flip(sitter(P,1))+
 shape('M-71 14Q-47 28 -6 29Q48 32 69 12Q83 9 79 25C92 43 44 48 27 50Q-15 56 -64 41Q-89 34 -78 24Q-81 17 -71 14',P)+line('M-78 24q6 6 18 7M78 25q-7 7 -19 9',P,1.8)
}
function hug({k,v,w,send}){
 const squeeze=Math.max(k,send*.74)
 // The far hands disappear behind the backs. Only the curled fingertips are visible.
 const h=(c,i)=>at(-25+2*squeeze,i*7,1,shape(`M-13 21C-26 34 -26 52 -22 65Q-32 ${52-9*squeeze} -42 ${57-11*squeeze}C-57 ${66-12*squeeze} -52 82 -40 76Q-27 87 -11 79C-20 94 -1 104 5 87Q27 79 29 51Q28 31 13 19`,c)+
 at(-5,-3,1,head(c,'joy',1,-6),-12),8+4*squeeze)
 return at(0,-9*k,1,
 h(B,0)+flip(h(P,1))+
 shape('M-47 29C-59 26 -63 42 -56 45Q-51 48 -47 41',P)+
 shape('M22 54Q3 69 -21 58C-30 54 -30 45 -21 42Q-1 46 6 36',P)+
 shape(`M-29 30Q-24 27 -3 36C13 45 26 ${36-4*w} 34 ${35-5*w}C49 ${33-4*w} 52 ${49-4*w} 38 53Q7 70 -28 45`,B)+
 heart(4,-58-5*k,.34,-8),-9+3*v)
}
function tree({k,v,w,send}){
 const s=Math.max(k,send*.43)
 const pine=shape('M-89 97l2 -28C-118 69 -163 66 -136 47Q-118 31 -112 17Q-143 18 -125 1Q-105 -18 -101 -28C-128 -34 -112 -38 -99 -51L-73 -80Q-57 -53 -34 -39Q-21 -31 -47 -27L-21 0Q-3 12 -25 16L6 54Q15 69 -65 69L-64 97',G)+
 [[-75,-39],[-96,2],[-103,45]].map(([x,y])=>at(x,y,1,shape('M1 -8C13 -7 9 8 -1 8Q-14 3 -4 -7',G))).join('')
 const ladder=line('M63 112L79 4L100 112M79 6L127 5L153 112M85 32l49 -1M90 58h50M96 89l50 1',G)
 const helper=at(-21,26-4*v,.82,shape('M-12 24Q-31 51 -18 73Q-23 93 -9 91L1 91Q14 97 24 92Q29 86 20 82Q26 50 15 21',P)+head(P,s?'joy':'',send?0:9,-14)+at(16,38,1,shape('M-4 -1Q10 -17 15 -47C16 -60 31 -60 30 -45Q26 -8 5 14',P),13+s*22),8)
 const starX=17-90*s,starY=13-97*s-33*Math.sin(Math.PI*s)
 const x=44-24*s,y=-65+8*s
 const worker=at(x,y,.79,shape('M-13 24Q-30 54 -17 80C-32 94 -2 99 2 85Q6 98 22 93Q31 88 21 79Q27 45 15 23',B)+head(B,s>.7?'joy':'',send?0:-7,9),-19-24*s)
 const hx=x-1+6*s,hy=y+34
 const reach=at(hx,hy,1,shape('M-8 -4C-16 -24 -8 -43 -6 -54Q0 -65 8 -55Q6 -26 8 -4',B,3.7),Math.atan2(starX-hx,hy-starY)*180/Math.PI)
 return pine+at(-33,0,1,ladder)+helper+worker+group(reach,`translate(${hx} ${hy}) scale(${Math.min(.92,(Math.hypot(starX-hx,starY-hy)-3)/58)}) translate(${-hx} ${-hy})`)+star(starX,starY,.83,8*w)+(k>.93?rays(-98,-94)+rays(-70,-107,94):'')
}
function rabbit(lift=0,blink=false){
 return shape('M-9 17C-23 -9 -48 -15 -63 1Q-80 27 -54 36L-16 38',B)+
 at(0,-16*lift,1,at(-11,-14,1,shape('M-5 8C-58 1 -67 -25 -46 -21Q-32 -18 -18 -10C-47 -41 -28 -54 -13 -30Q-3 -18 3 2',B),36*lift)+
 shape('M-10 -17C15 -26 39 7 21 20Q33 18 34 26Q30 34 13 28Q-17 31 -29 8Q-33 1 -27 -5',B)+
 (blink?dot(3,6,B):line('M-3 5q5 7 10 0',B,2.4))+dot(23,13,B),-17*lift)
}
function bed({k,v,w,send}){
 const lift=Math.max(k,send*.84)
 const kneel=shape('M-69 -5Q-95 3 -103 36C-131 37 -125 61 -110 56Q-87 67 -68 49L-56 40Q-40 27 -34 -6',P)
 return kneel+at(-59,-27,1,head(P,k?'joy':'',send?0:7,9),13)+
 at(66-27*k,20-3*v,1,rabbit(lift,k>.3))+
 shape('M-91 61Q-67 49 -56 25C-33 -12 -1 1 15 10C32 19 23 39 59 45Q83 47 95 59C99 70 64 66 36 70Q-29 66 -77 72C-92 72 -106 67 -91 61',P)+
 line('M-69 43q6 -9 17 -8M24 29q2 6 11 10',P,2)+
 at(-54,8,1,shape(`M-5 0Q12 17 36 ${14-15*k}C53 ${16-16*k} 58 ${-3-17*k} 40 ${-3-17*k}Q26 ${-1-15*k} 14 -9`,P),-6+w*4)
}
function gift({k,v,send}){
 const rise=Math.max(k,send*.74,v*.2)
 return shape('M-79 20Q5 -5 78 18L58 58H-68Z',G)+
 at(-2,12-54*rise,1,shape('M-16 20Q-27 46 -21 72L21 71Q27 39 14 20',B)+head(B,rise>.45?'joy':'',0)+
 (rise>.28?shape('M-22 52C-39 33 -50 8 -48 -19Q-40 -35 -34 -16Q-31 16 -11 33',B)+shape('M14 35Q33 12 34 -17Q44 -32 48 -15Q46 27 22 50',B):''),-5)+
 shape('M-78 17Q-19 24 79 17L74 92Q36 97 -72 91Z',G)+line('M-16 21Q-18 49 -13 92M13 22L15 93',P)+
 at(116*Math.sin(rise*1.58),-14-32*Math.sin(rise*3.14)+47*rise,1,shape('M-82 -16Q-17 -12 80 -17L83 9Q41 14 -81 12Z',G)+shape('M-14 -13l26 -1 2 25 -29 1Z',P)+shape('M-2 -15C-12 -57 -67 -55 -48 -31Q-38 -20 -2 -15C23 -66 66 -41 40 -26Q24 -16 -2 -15',P)+line('M-3 -17q-21 0 -31 10M-1 -16q27 -1 32 12',P),-6+rise*64)+
 (k>.35?heart(0,-86,.4,-4):'')
}
function run({u,k,w,send}){
 const brake=Math.max(k,send)
 const step=w*(1-brake)
 const legs=shape(`M-14 22C-31 38 -24 47 -26 59Q${-33-9*step} ${68-17*step} ${-35-9*step} ${64-17*step}C${-51-6*step} ${59-17*step} ${-45-7*step} ${86-14*step} -30 ${83-15*step}Q-14 84 -1 73Q13 78 ${16+9*step} ${87-8*step}C${30+12*step} ${94-6*step} ${40+8*step} 69 ${25+9*step} ${68-5*step}L20 59Q24 40 14 21`,P)
 return at(0,-5*Math.abs(step),1,at(13,37,1,shape('M-3 -5Q17 -13 29 -24Q47 -30 40 -12Q27 4 1 10',P),-21*step-16*brake+12*Math.sin(u*27)*k)+legs+
 head(P,k?'joy':'laugh',9*(1-brake),-6)+at(-14,39,1,shape('M6 5Q-14 17 -38 5C-52 -1 -44 -15 -33 -11Q-15 -6 -3 -11',P),20*step-32*brake)+flip(at(0,1,.86,cap(),-9+6*step)),14-15*brake)
}
const scenes=[
 [giant,108,178,1.015,'大きなハート',200,274,-30],
 [hat,774,135,.94,'サンタの帽子',210,172,10],
 [scarf,164,407,.93,'マフラー',259,146,24],
 [tree,724,432,.865,'ツリー',273,245,0],
 [hug,445,621,1.28,'ハグ',237,218,17],
 [bed,147,859,.98,'眠るうさぎ',236,163,0],
 [gift,743,837,.88,'プレゼント',198,166,5],
 [run,662,1153,1.03,'走る子',148,171,13]
]
