const script=(ds,c=gold,w=3)=>ds.map(d=>line(d,c,w)).join('')
const title=at(247,220,.88,script([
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
const trim=curl(284,72,-2)+curl(782,310,4)+curl(30,649,0)+curl(717,720,-4)+curl(33,1107,3)+
snow(624,87,.88)+snow(552,359,.9)+snow(170,685,.88)+snow(843,731,.93)+
[[535,43],[50,345],[836,609],[322,901],[827,1087]].map(([x,y],i)=>star(x,y,.69,i%2?10:-15)).join('')+rays(208,230)+rays(329,660)+rays(540,657,181)+
heart(419,1162,.27,-17)+heart(462,1174,.22,12)+heart(510,1155,.18,-9)
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
const label=(s,y,n=24)=>`<text x="450" y="${y}" text-anchor="middle" fill="${brown}" font-size="${n}" letter-spacing="3">${esc(s)}</text>`
const wish=content.wish.map((s,i)=>label(s,1008+i*39,27)).join('')
const still={u:0,t:.25,v:0,w:0,k:0,m:'',l:0}
const places=scenes.map(([fn,x,y,s,name],i)=>group(fn(still),`translate(${x} ${y}) scale(${s})`,`id="s${i}"`)).join('')
const $=id=>document.getElementById(id)
document.body.style.backgroundColor=paper
$('art').innerHTML=defs+group(trim,'','id="trim"')+places+group(title,'','id="title"')+group(wish,'','id="wish"')+'<g id="extra"/><g id="fx"/>'
