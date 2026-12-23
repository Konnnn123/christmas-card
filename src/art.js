const script=(ds,c=gold,w=3)=>ds.map(d=>line(d,c,w)).join('')
const title=at(237,214,.918,script([
'M10 0Q41 -49 79 -65Q62 -19 74 -35L120 -64C90 -13 87 12 124 -6',
'M135 -13C154 -4 168 -35 149 -25C129 -15 139 10 177 -13',
'M188 -6l12 -21 -9 17q19 -15 35 -13',
'M234 -5l12 -19 -8 14q16 -13 34 -15',
'M285 -21C304 -35 266 10 310 -18L319 -25C303 1 268 50 258 33Q254 16 383 -16',
'M36 60C40 30 -40 64 -31 101Q-25 128 32 96',
'M46 98Q71 60 87 42L51 91Q78 68 75 84Q67 104 93 90',
'M109 94l13 -18 -9 13Q128 76 145 77',
'M154 94l10 -17M172 65l2 -2',
'M203 75C192 70 180 81 190 84C209 90 168 105 177 94',
'M221 95Q229 79 251 53M213 74l43 -5',
'M267 90l14 -15 -10 13Q303 65 290 87Q309 74 310 81Q310 94 332 82',
'M362 76C349 67 330 98 352 85L363 77Q359 91 384 80',
'M404 75C395 68 383 79 392 83Q407 92 383 98',
'M441 94C420 62 442 51 447 74C469 55 484 79 441 94'
]),-10)
const forYou=at(-72,88,1,script(['M0 22C22 11 17 -31 26 -23C39 -12 0 32 4 12L10 0L29 -4','M37 -5C26 -9 20 13 32 9Q44 4 36 -4Q42 0 49 -3L43 9Q50 -4 58 -4','M73 -4Q62 16 82 2L88 -5Q69 36 62 24Q58 18 97 2','M107 -5C96 -11 86 18 101 8Q111 0 107 -5Q110 0 118 -3Q107 17 129 -1Q122 14 137 5M144 7l1 0'],brown,2),-7)
const snow=(x,y,s)=>at(x,y,s,many(6,i=>at(0,0,1,line('M0 0L1 -19M-4 -16l5 5 4 -4',blue,2.5),i*60)))
const curl=(x,y,r)=>at(x,y,1,line('M0 0C15 -39 81 -59 77 -31C74 -18 52 -22 59 -40Q68 -62 103 -64',green,2.6),r)
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
const label=(s,y,n=24)=>`<text x="450" y="${y}" text-anchor="middle" fill="${brown}" font-size="${n}" letter-spacing="3">${esc(s)}</text>`
const wish=content.wish.map((s,i)=>label(s,1008+i*39,27)).join('')

const receiver=c=>shape('M-12 -32Q-8 -38 6 -36Q12 -35 13 -29L14 -19Q14 -14 4 -12Q-1 -10 2 4Q4 14 10 13L18 10Q22 10 25 17L28 25Q29 31 17 35C-7 42 -32 -12 -12 -32Z',c,4)
const phone=at(456,838,.58,line('M-51 21Q-35 32 -16 19L0 8C-39 -18 -7 -35 0 -13C9 -37 38 -16 0 8Q28 36 51 21',pink,3)+at(-75,0,1,receiver(blue),-13)+flip(at(-75,0,1,receiver(pink),-13)),-8)
const trim=curl(265,83,-2)+curl(762,324,3)+curl(40,1100,2)+snow(614,90,.83)+snow(175,681,.84)+snow(829,719,.77)+
 [[504,49],[55,332],[817,614],[324,911]].map(([x,y],i)=>star(x,y,.68,i%2?9:-15)).join('')+rays(209,227)+rays(319,655)+rays(567,641,180)+
 heart(545,1160,.19,12)+heart(581,1140,.16,-9)+phone
const still={u:0,t:0,v:0,w:.35,k:0,m:'',send:0}
const places=scenes.map(([fn,x,y,s],i)=>group(fn(still),`translate(${x} ${y}) scale(${s})`,`id="s${i}"`)).join('')
const ivory='#fcfaf5'
function envelope(open=0,beat=0,lift=0){
 const flap=9-85*open
 const back=line('M-54 -32Q2 -35 53 -31L55 31Q-2 34 -53 30Z',gold,3,ivory)
 const fold=line(`M-54 -32Q-27 ${(-32+flap)/2} -4 ${flap}Q1 ${flap+3-6*open} 6 ${flap}Q32 ${(-32+flap)/2} 53 -31`,gold,2.7,ivory)
 const sheet=lift?at(0,-lift*36,1,line('M-45 -26L45 -27L45 48H-45Z',green,1.5,ivory)+heart(0,-11,.12),2):''
 return back+(open>.45?fold:'')+sheet+line('M-54 -31L-53 30Q-12 34 55 31L53 -31L0 10Z',gold,2.7,ivory)+line('M-52 29Q-40 16 -12 1M54 31Q38 16 12 2',gold,2.4)+(open<=.45?fold:'')+
 (open<.42?at(0,flap-4,.26+.05*beat,line(heartD,red,7,'#f5ccce'),-4):'')
}
const stamp=at(440,1152,1,envelope(),-7)
const signature=at(444,1173,.59,forYou,1)
const $=id=>document.getElementById(id)
document.body.style.backgroundColor=paper
$('art').innerHTML=defs+group(group(trim,'','id="trim"')+places+group(title,'','id="title"')+group(wish,'','id="wish"')+signature,'','id="world"')+'<g id="fx"/>'+group(stamp,'','id="post"')
