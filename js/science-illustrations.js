// Original topic artwork, shared by the subject shelves and investigation cards.
(() => {
'use strict';
const many=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
const navy='#143e56',deep='#0f665d',ice='#d6f3fa',cyan='#43b9ce',blue='#287cab',gold='#ffbc45',red='#db543e',leaf='#68b483',white='#fff';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const path=(d,c,s='none',w=3)=>'<path fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" d="'+d+'"/>';
const move=(x,y,s,v)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+v+'</g>';
const sun=circle(82,41,28,gold);
const cloud=(x,y,s,c=white)=>move(x,y,s,circle(-25,0,19,c)+circle(0,-10,26,c)+circle(28,0,19,c)+box(-26,0,54,19,c));
const land=path('M0 97Q85 65 220 104T480 86V132H0Z',leaf)+path('M0 107Q180 151 480 83V132H0Z',deep);
const tree=(x,y,s)=>move(x,y,s,box(-4,-30,8,30,'#83553c')+path('M-29 -19L0 -93L29 -19Z',deep));
const turbine=(x,y,s)=>move(x,y,s,box(-3,0,6,88,white)+many(3,j=>'<g transform="rotate('+j*120+')">'+path('M0 0Q-11 -18 0 -46L4 -13Z',white)+'</g>')+circle(0,0,5,navy));
const scenes=[
 ()=>sun+cloud(367,26,.6)+land+path('M58 132L173 87L214 47H263L304 90L420 132Z','#67524c')+path('M214 47H263L288 75L254 62L225 116L233 63L186 75Z',red)+path('M236 56L220 85L227 56Z',gold)+cloud(241,14,.78,'#857570')+many(7,j=>circle(194+j*15,26+j%2*10,3,red)),
 ()=>box(0,0,480,132,'#466681')+many(22,j=>path('M'+(20+j*22)+' '+(58+j%3*17)+'l-8 25','none','#98dce8',3))+cloud(110,30,1.2,'#839bb3')+cloud(330,36,1.6,'#7593ad')+cloud(215,27,1.7,'#b3cbde')+path('M229 29L182 83H215L190 130L267 64H232L263 29Z','#ffde63'),
 ()=>sun+land+many(7,j=>box(290+23*j,40+j%3*13,21,65,blue)+box(294+23*j,50+j%3*13,7,8,ice))+tree(57,123,.8)+tree(119,110,.55)+many(24,j=>circle(148+j%8*16,22+Math.floor(j/8)*28+j%3*5,2+j%5,navy)),
 ()=>box(0,0,480,132,'#143f59')+sun+circle(262,218,174,cyan)+circle(262,218,152,blue)+path('M146 119Q187 62 267 70L247 97L220 98L208 132H146Z',leaf)+path('M118 53L169 74L151 74M169 74L159 60','none',gold,6)+path('M270 62L303 16L312 44M303 16L278 23M352 19L342 74L332 58M342 74L361 63','none','#ff8460',5),
 ()=>sun+cloud(390,34,.65)+land+turbine(166,50,.83)+turbine(231,72,.53)+path('M274 114L301 61H416L389 114Z',blue,navy)+path('M286 88H401M328 62L303 112M358 62L333 112M388 62L363 112','none',ice,2),
 ()=>sun+cloud(271,32,1.16)+cloud(360,31,.62)+land+path('M209 77Q339 107 216 111Q176 121 301 132H175Q116 110 221 103T209 77Z',cyan)+many(9,j=>path('M'+(226+13*j)+' '+(57+j%3*6)+'l-6 15','none',blue))+tree(403,108,.67),
 ()=>box(0,0,480,132,cyan)+path('M0 42Q51 14 122 39T269 35T480 37V132H0Z',blue)+many(10,j=>move(27+j*48,132,.45+(j%4)*.16,path('M0 10V-91M0 -48Q-27 -49 -27 -73M0 -26Q20 -26 25 -66','none',[gold,'#ff8871',ice][j%3],10)))+many(8,j=>circle(60+49*j,13+j%4*9,4,ice)),
 ()=>sun+cloud(336,34,.75)+land+many(8,j=>tree(34+j*59,111+j%3*8,.48+j%4*.18))+path('M0 118Q161 85 274 132H0Z','#75bf92'),
 ()=>box(0,0,480,132,'#ffdfd5')+path('M0 65H90L109 28L129 106L149 66H305L327 33L345 99L362 65H480','none',red,6)+path('M240 118C81 20 211 -15 240 41C279 -15 390 28 240 118Z',red)+path('M209 32Q187 30 187 53','none','#ffb19c',8),
 ()=>box(0,0,480,132,navy)+many(3,j=>move(87+j*156,49,j===1?1.15:.72,path('M-45 40L0 0L45 40','none',ice,10)+circle(0,0,31,red)+circle(-45,40,19,ice)+circle(45,40,19,ice)+circle(-10,-11,7,'#ffab99'))),
 ()=>box(0,0,480,132,navy)+path('M130 49V22H252V105H130V81','none',white,4)+box(102,41,56,42,leaf,4)+box(118,34,24,8,gold)+circle(252,59,30,gold)+path('M243 77L234 52L251 60L268 52L260 77','none',white,4)+box(237,79,30,15,ice,5)+many(4,j=>path('M'+(306+j*19)+' 66l24 -21','none',cyan,6)),
 ()=>box(0,0,480,132,navy)+circle(12,203,161,blue)+circle(18,192,141,deep)+many(18,j=>circle(21+29*j,10+(j*37)%112,2,white))+'<g transform="translate(258 62) rotate(-16)">'+box(-121,-4,242,8,white)+many(8,j=>box(-136+j*24+(j>3?84:0),-25,21,50,blue,2))+box(-28,-29,56,58,gold,5)+path('M-13 32Q0 59 25 34Z',white)+'</g>'
];
function draw(topic){
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 132" aria-hidden="true">'+box(0,0,480,132,ice)+scenes[Number(topic.slice(2))-1]()+'</svg>';
}
window.SciencePicture=topic=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(draw(topic)).replace(/'/g,'%27');
})();
