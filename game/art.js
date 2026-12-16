// All the conservatory's illustrations are drawn here, in 760 × 600 picture space.
export const W=760,H=600;
const ink='#38584b', brass='#ba8c48';
let c;
function path(points,fill,stroke=ink,width=2){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function line(x,y,xx,yy,col=ink,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function oval(x,y,rx,ry,col,stroke=null,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,Math.PI*2);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.6;c.stroke()}}
function rect(x,y,w,h,col,stroke=null,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}}
function text(s,x,y,size=12,col=ink){c.fillStyle=col;c.font=`${size}px Georgia`;c.textAlign='center';c.fillText(s,x,y)}
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function leaf(x,y,size,angle,col='#6f9470'){c.save();c.translate(x,y);c.rotate(angle);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-size*.8,-size*.7,-size*.35,-size*1.5,0,-size*1.9);c.bezierCurveTo(size*.6,-size*1.1,size*.65,-size*.5,0,0);c.fillStyle=col;c.fill();c.strokeStyle='#436b54';c.lineWidth=1;c.stroke();line(0,0,0,-size*1.55,'#b1be83',.9);c.restore()}
function fern(x,y,s=1,flip=1){c.save();c.translate(x,y);c.scale(s*flip,s);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-12,-65,7,-114);c.strokeStyle='#527e5b';c.lineWidth=3;c.stroke();for(let i=0;i<9;i++){const yy=-10-i*11,xx=(i/8)**2*10-5;leaf(xx,yy,19-i*1.2,-1.1,'#527d5b');leaf(xx,yy,18-i*1.2,1,'#73935e')}c.restore()}
function pot(x,y,s,col='#c37a58'){c.save();c.translate(x,y);c.scale(s,s);oval(0,4,34,9,'#244c3b28');path([[-29,-40],[28,-40],[22,0],[-21,0]],col);rect(-32,-48,64,12,'#e3a479',ink,3);line(-17,-30,-14,-5,'#eeb38a',2);line(14,-32,12,-9,'#965c45',1.3);oval(0,-44,26,4,'#6a5840');c.restore()}
function flower(x,y,s=1,col='#e4a264',petals=7){c.save();c.translate(x,y);c.scale(s,s);line(0,0,0,50,'#557b53',3);leaf(0,35,14,-1.1);leaf(0,23,12,1.1);for(let i=0;i<petals;i++){let a=i*Math.PI*2/petals;oval(Math.cos(a)*12,Math.sin(a)*12,8,15,col,'#b27450',a-Math.PI/2)}oval(0,0,9,9,'#e9c46b','#927548');for(let i=0;i<7;i++)oval(Math.cos(i*2.4)*5,Math.sin(i*2.4)*5,1,1,'#79684b');c.restore()}
function gear(x,y,r=25,col=brass){c.save();c.translate(x,y);c.beginPath();for(let i=0;i<64;i++){let a=i*Math.PI/32,rr=i%4<2?r:r*.81;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#775f3e';c.lineWidth=2;c.stroke();oval(0,0,r*.59,r*.59,'#ddbc73','#806b44');for(let i=0;i<5;i++){const a=i*Math.PI*2/5;line(Math.cos(a)*r*.16,Math.sin(a)*r*.16,Math.cos(a)*r*.51,Math.sin(a)*r*.51,'#96743e',3)}oval(0,0,4,4,'#66583c');c.restore()}
function beetle(x,y,s=1,alt=false){c.save();c.translate(x,y);c.scale(s,s);oval(0,7,25,7,'#314b3824');for(let i=0;i<3;i++){let yy=-8+i*9;line(-12,yy,-25,yy-8,brass,3);line(-25,yy-8,-30,yy-1,ink,2);line(12,yy,25,yy-8,brass,3);line(25,yy-8,30,yy-1,ink,2)}oval(0,-2,18,23,alt?'#7d9d82':'#c4a258','#755d3f');oval(-7,-6,6,13,alt?'#b5c9a3':'#e2c57a',null,-.2);line(0,-23,0,19,'#786947',2);oval(0,-26,11,9,'#b48e47',ink);oval(-5,-28,3,3,'#253f36');oval(5,-28,3,3,'#253f36');line(-6,-33,-11,-42,ink,1.5);line(6,-33,11,-42,ink,1.5);oval(-11,-42,2,2,'#edcb77');oval(11,-42,2,2,'#edcb77');for(let i=0;i<3;i++){oval(-9+i*9,7,2,2,'#795f38')}c.restore()}
function butterfly(x,y,alt=false){c.save();c.translate(x,y);c.rotate(-.2);oval(-12,-8,14,21,alt?'#e6c56a':'#d89179',ink,-.4);oval(12,-8,14,21,alt?'#e6c56a':'#d89179',ink,.4);oval(-11,11,10,12,alt?'#f1dca4':'#e8b196',ink,.5);oval(11,11,10,12,alt?'#f1dca4':'#e8b196',ink,-.5);oval(-14,-11,5,8,'#f5dfae');oval(14,-11,5,8,'#f5dfae');line(0,-19,0,21,ink,4);line(0,-15,-8,-29,ink,1);line(0,-15,8,-29,ink,1);c.restore()}
function bird(x,y,alt=false){c.save();c.translate(x,y);oval(0,2,23,15,alt?'#d7a35f':'#769da0',ink,-.15);oval(-6,3,13,8,alt?'#e8c889':'#a7c2b2',null,-.4);oval(18,-11,12,12,alt?'#c88d50':'#73959b',ink);oval(21,-14,2.5,2.5,ink);path([[28,-12],[39,-7],[28,-4]],'#d7a55a');path([[-18,0],[-39,-9],[-30,10]],alt?'#b7824f':'#557b7c');line(3,16,2,25,brass);line(12,15,13,24,brass);c.restore()}
function lantern(x,y,alt=false){line(x,y-45,x,y-30,brass,3);c.beginPath();c.arc(x,y-30,9,Math.PI,0);c.strokeStyle=ink;c.stroke();rect(x-15,y-20,30,42,'#eed798',ink,5);if(!alt){oval(x,y+1,8,17,'#ffeba9');line(x,y-16,x,y+16,brass,2)}else{path([[x,y-13],[x+9,y],[x,y+13],[x-9,y]],'#b67963')}path([[x-21,y-18],[x,y-32],[x+21,y-18]],'#9c8a51');rect(x-19,y+20,38,5,'#8e8152',ink,2)}
function watering(x,y,alt=false){c.save();c.translate(x,y);c.beginPath();c.ellipse(26,-13,18,26,.2,0,Math.PI*2);c.strokeStyle=ink;c.lineWidth=8;c.stroke();c.strokeStyle='#b5bfa0';c.lineWidth=4;c.stroke();path([[-24,-22],[24,-22],[25,22],[-25,22]],alt?'#c88c60':'#83a393');oval(0,-22,24,6,'#b9c9a6',ink);path([[-24,0],[-54,-24],[-57,-17],[-28,17]],alt?'#c88c60':'#83a393');oval(-58,-24,11,5,'#b6bea0',ink,-.7);line(-17,13,15,13,'#d1d6b3',2);text('✿',0,6,24,'#dbe0bc');c.restore()}
function mushroom(x,y,alt=false){rect(x-4,y-14,9,32,'#eddfb4',ink,3);c.beginPath();c.ellipse(x,y-11,25,23,0,Math.PI,Math.PI*2);c.closePath();c.fillStyle=alt?'#d9ad61':'#bd755e';c.fill();c.strokeStyle=ink;c.stroke();if(!alt){oval(x-10,y-23,4,3,'#f3dfb4');oval(x+6,y-29,4,3,'#f3dfb4');oval(x+15,y-18,3,3,'#f3dfb4')}oval(x,y-10,24,4,'#edd8ab',ink)}
function clock(x,y,alt=false){gear(x,y,37,'#c5a365');oval(x,y,28,28,'#f1e5bc',ink);for(let i=0;i<12;i++){let a=i*Math.PI/6;line(x+Math.sin(a)*22,y-Math.cos(a)*22,x+Math.sin(a)*25,y-Math.cos(a)*25,'#7b7753',1.5)}line(x,y,x-12,y-13,ink,3);line(x,y,x+(alt?16:0),y+(alt?6:-20),ink,2);oval(x,y,3,3,brass)}
function hanging(x,y,alt=false){line(x-25,y-5,x,y-82,'#977d4e',1.6);line(x+25,y-5,x,y-82,'#977d4e',1.6);line(x,y-12,x,y-82,'#977d4e',1);pot(x,y+22,.8,alt?'#8ca7a1':'#c58d62');for(let i=0;i<5;i++){let xx=x-25+i*12;leaf(xx,y-15,21,((i-2)*.4),'#6b936b')}for(let i=0;i<4;i++){let yy=y+10+i*13;line(x+20,yy-10,x+24,yy,'#5b8059');leaf(x+24,yy,10,i%2?1:-1)}if(!alt){flower(x-10,y-40,.45,'#e8c779',6)}}
function sign(x,y,alt=false){line(x,y-10,x,y+45,brass,5);rect(x-40,y-23,80,40,'#e6d5a3',ink,4);rect(x-34,y-18,68,30,'#ece1bd','#bca776',2);text(alt?'MOON DEW':'SUN DEW',x,y-1,10);oval(x-31,y-4,2,2,brass);oval(x+31,y-4,2,2,brass)}
function stool(x,y,alt=false){line(x-18,y-3,x-25,y+37,'#8b734d',6);line(x+18,y-3,x+25,y+37,'#8b734d',6);line(x-20,y+20,x+20,y+20,'#af955f',4);oval(x,y-5,34,10,'#bc9b62',ink);oval(x,y-9,34,10,'#d5bb83',ink);if(alt){rect(x-20,y-29,40,18,'#8eaaa1',ink,2);line(x-15,y-22,x+14,y-22,'#e7e1b6',1);line(x-15,y-17,x+14,y-17,'#e7e1b6',1)}else{oval(x,y-19,23,6,'#9d8960');oval(x,y-23,16,11,'#c8b077',ink);rect(x-15,y-22,30,4,'#758874')}}
function keeper(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);oval(0,8,47,10,'#324a3823');line(-15,-17,-18,3,'#655e44',11);line(17,-17,21,3,'#655e44',11);oval(-23,4,14,6,'#4b5444');oval(25,4,14,6,'#4b5444');path([[-27,-100],[25,-100],[37,-25],[-38,-25]],'#d7b06b');path([[-14,-91],[15,-91],[26,-32],[-27,-32]],'#7e9d8b');rect(-15,-62,30,18,'#b8c3a0',ink,4);text('✿',0,-48,14,'#4b7560');line(-29,-90,-48,-50,'#d5a261',15);line(-48,-50,-67,-62,'#d5a261',13);oval(-69,-65,8,10,'#eac3a0',ink);line(29,-90,48,-69,'#d5a261',15);line(48,-69,61,-91,'#d5a261',12);oval(62,-95,7,9,'#eac3a0',ink);oval(0,-123,28,30,'#7b5940',ink);oval(1,-119,23,26,'#edc6a2',ink);oval(-22,-113,6,8,'#edc6a2',ink);oval(23,-112,6,8,'#edc6a2',ink);oval(-9,-118,2,3,'#344d3e');oval(10,-118,2,3,'#344d3e');oval(-13,-110,5,3,'#dc9b83');oval(15,-110,5,3,'#dc9b83');c.beginPath();c.arc(1,-111,8,.2,Math.PI-.2);c.strokeStyle='#8e5c46';c.lineWidth=1.7;c.stroke();oval(0,-146,42,10,'#b8a16a',ink);oval(0,-153,25,16,'#d4bb7f',ink);rect(-23,-151,46,7,'#6b8c6d');leaf(23,-148,11,.9,'#77956d');flower(27,-149,.3,'#dfa176');c.restore()}
export const rooms=[
 {name:'The Sunwheel Atrium',kicker:'01 / WHERE THE MORNING BEGINS',subtitle:'Warm panes, turning petals, and a particularly mischievous beetle.',time:180, count:7,seed:941,palette:['#f2cd9f','#f5dfb2','#7c9f8c'],anchors:[[155,150],[380,101],[625,147],[493,220],[137,325],[627,423],[414,529],[277,476],[73,529],[552,309],[351,329],[62,230]]},
 {name:'The Orchid Engine',kicker:'02 / A LITTLE WILD IN THE WORKSHOP',subtitle:'The orchids are in bloom. The irrigation engine has other ideas.',time:190,count:8,seed:1582,palette:['#e5bea5','#f1d9ae','#6f9290'],anchors:[[165,123],[383,91],[632,147],[485,218],[108,322],[630,436],[417,533],[276,471],[74,528],[550,304],[350,324],[62,218]]},
 {name:'The Moonflower Gallery',kicker:'03 / ONE LAST ROUND BEFORE TEA',subtitle:'Night-blooming treasures catch the first golden light of day.',time:200,count:9,seed:2601,palette:['#b8c9cc','#eeddb9','#6b9292'],anchors:[[154,146],[380,98],[627,149],[488,219],[125,325],[635,422],[414,533],[277,475],[74,529],[550,307],[350,323],[61,222]]}
];
export const differenceNames=['butterfly wings','clock hands','hanging flower basket','little songbird','prize bloom','watering can','brass beetle','keeper’s stool','spotted mushroom','botanical label','sunwheel gear','glass lantern'];
function background(room){const rand=rng(room.seed),p=room.palette;
 const sky=c.createLinearGradient(0,0,0,470);sky.addColorStop(0,p[0]);sky.addColorStop(.6,p[1]);sky.addColorStop(1,'#e1dfb4');c.fillStyle=sky;c.fillRect(0,0,W,H);
 oval(478,161,62,62,'#fff2c5');oval(478,161,84,84,'#fff3ca25');
 // Distant hills, visible through translucent panes.
 path([[0,285],[75,223],[143,251],[216,213],[290,257],[370,227],[455,269],[550,224],[638,244],[760,211],[760,440],[0,440]],'#a8b7a027',null);
 path([[0,326],[81,276],[177,310],[260,281],[345,326],[425,285],[525,321],[642,272],[760,297],[760,460],[0,460]],'#769a832d',null);
 for(let i=0;i<15;i++){const x=i*57+rand()*25;for(let k=0;k<4;k++)leaf(x,370-k*17,15,(k%2?1:-1)*.8,'#8ca78636')}
 // Dawn rays: softly painted, not animated so the two images stay identical.
 for(let i=0;i<4;i++)path([[475,110],[510+i*45,200],[750-i*65,600],[450-i*54,600]],'#fff3ca24',null);
 rect(0,392,760,208,'#d7d3aa');path([[0,415],[760,415],[760,600],[0,600]],'#d5cfaa',null);
 for(let y=430;y<630;y+=47)line(0,y,760,y,'#b3b795',1.3);for(let x=-600;x<1400;x+=110)line(380+(x-380)*.2,392,x,600,'#b8bc98',1.2);
 // Main dome ribs.
 c.save();c.strokeStyle='#456f64';c.lineWidth=13;c.beginPath();c.moveTo(20,409);c.lineTo(20,210);c.bezierCurveTo(20,-42,740,-42,740,210);c.lineTo(740,409);c.stroke();c.strokeStyle='#b0b89a';c.lineWidth=4;c.stroke();
 for(const x of [130,255,380,505,630]){c.beginPath();c.moveTo(x,407);c.lineTo(x,160);c.quadraticCurveTo(x,45,380,-10);c.strokeStyle='#527c6b';c.lineWidth=6;c.stroke();c.strokeStyle='#a7b694';c.lineWidth=1.5;c.stroke()}
 c.beginPath();c.moveTo(22,193);c.quadraticCurveTo(380,64,738,193);c.strokeStyle='#547b66';c.lineWidth=6;c.stroke();line(21,275,739,275,'#5c826d',6);line(21,278,739,278,'#b9bf98',1);line(21,396,739,396,'#5b7a60',8);c.restore();
 // Reflections and metal rivets.
 for(let i=0;i<10;i++){let x=45+i*73;line(x,74+(i%3)*19,x-16,205+(i%2)*24,'#fffae259',3)}for(let i=0;i<9;i++)oval(28+i*88,275,3,3,'#cfbf83',ink);
 // Misting pipes: curved joints and tiny suspended drops.
 line(0,49,760,49,'#aa925e',9);line(0,46,760,46,'#e2c788',2);for(let x of [87,294,558,704]){rect(x-7,43,14,15,'#b8a476',ink,3);line(x,59,x,75,'#9b8756',5);oval(x,76,9,4,'#9c9567',ink);for(let j=0;j<3;j++){oval(x-10+j*10,94+j*7,1.8,3,'#ecf1d289')}}
 // Lush framing foliage.
 for(let i=0;i<12;i++){const y=235+i*24;leaf(6,y,28+i%3*5,.7,'#547e64');leaf(754,y,31,-.8,'#648568')}
 for(let i=0;i<8;i++){leaf(24+i*27,596,32,(i-3)*.22,'#577f59');leaf(570+i*26,605,36,(i-3)*.21,'#6b8c61')}
 // Texture: flecks of paper and pollen, all deterministic.
 for(let i=0;i<390;i++){const x=rand()*W,y=rand()*H;c.fillStyle=i%2?'#fff8d820':'#3755400b';c.fillRect(x,y,1+rand()*2,1)}
}
function bed(x,y,w,col='#b29d68'){oval(x+w/2,y+12,w*.57,19,'#405b3c19');rect(x,y-27,w,45,col,ink,5);rect(x-9,y-34,w+18,13,'#d1bb85',ink,3);for(let i=0;i<w;i+=37){line(x+i,y-16,x+i+10,y+7,'#8e8758',1)}gear(x+25,y+29,18);gear(x+w-25,y+29,18)}
function shelf(x,y,w){rect(x,y,w,13,'#9d8658',ink,3);line(x+12,y+13,x+22,y+75,'#66806b',5);line(x+w-12,y+13,x+w-22,y+75,'#66806b',5);line(x+14,y+16,x+49,y+39,'#6a7d5d',3)}
function books(x,y){for(let i=0;i<4;i++){rect(x+i*14,y-42-i%2*7,12,42+i%2*7,['#99a58b','#b88c66','#b8b07e','#698b7c'][i],ink,2);line(x+i*14+3,y-34,x+i*14+9,y-34,'#ddd1a2',2)}}
function sceneFurnishings(index){
 if(index===0){
 bed(58,432,170);for(let i=0;i<5;i++){fern(83+i*30,399,.65+i%2*.18,i%2?1:-1)}for(let i=0;i<4;i++)flower(91+i*32,352-(i%2)*34,.62,['#e8b65e','#d4957c','#e4c879','#dbaf70'][i]);
 shelf(470,369,231);pot(515,366,.69);fern(515,332,.68);pot(673,366,.65);flower(674,284,.75,'#edc884');books(571,367);
 rect(469,450,238,16,'#af9361',ink,3);line(482,466,475,533,'#6e7350',7);line(693,466,704,533,'#6e7350',7);rect(506,472,92,26,'#b4aa77',ink,3);oval(553,482,4,3,'#725f3d');
 keeper(283,410,.89);gear(341,433,24);gear(377,425,16);line(339,409,343,379,'#94834e',4);
 pot(694,548,1);fern(696,501,1.1);fern(694,504,.9,-1);
 }else if(index===1){
 // A towering copper irrigation engine, with its own orchid workbench.
 rect(267,210,145,210,'#8e9d81',ink,15);rect(280,228,119,157,'#c5bd91',ink,10);rect(292,242,96,87,'#e0d7aa',ink,5);for(let i=0;i<5;i++){line(300,255+i*15,376,255+i*15,'#9da781',3)}
 line(303,208,303,170,'#aa8655',14);line(303,170,235,170,'#aa8655',14);line(303,170,235,170,'#d1b777',4);rect(217,160,25,34,'#be9a61',ink,5);gear(286,349,18);gear(386,369,22);oval(361,350,8,8,'#809c90',ink);
 bed(57,429,150);for(let i=0;i<4;i++){fern(74+i*35,394,.7);flower(83+i*30,338-i%2*31,.75,'#c5919b',5)}
 shelf(471,366,233);for(let i=0;i<3;i++){pot(509+i*73,365,.65,'#9aaa8f');fern(509+i*73,333,.6);flower(509+i*73,287-i%2*30,.7,['#e8b5ae','#cda1ac','#e8d5aa'][i],5)}
 bed(480,493,209,'#9ca889');keeper(220,399,.77);books(586,458);pot(699,542,.9);fern(696,500,1,-1);
 }else{
 // Moonflower arbor, an inset lily pond, and a cabinet of seed jars.
 c.beginPath();c.arc(377,288,126,Math.PI,0);c.strokeStyle='#8d9d7c';c.lineWidth=12;c.stroke();line(251,290,251,421,'#8d9d7c',10);line(503,290,503,421,'#8d9d7c',10);for(let i=0;i<9;i++){const a=Math.PI+i*Math.PI/8;const x=377+Math.cos(a)*126,y=288+Math.sin(a)*126;leaf(x,y,15,a);if(i%2===0)flower(x,y,.38,'#efe4bd',5)}
 oval(365,416,132,42,'#9aa98d',ink);oval(365,408,118,30,'#8bb2a4',ink);oval(365,406,101,24,'#a7c4ae');for(let i=0;i<4;i++){oval(303+i*35,406+(i%2)*10,16,7,'#759b74',ink);flower(304+i*35,399+(i%2)*10,.3,'#f2dec0',5)}
 bed(57,436,145,'#a5ae8b');for(let i=0;i<4;i++){fern(74+i*33,401,.7);flower(85+i*30,350-i%2*30,.7,'#eee5c6',5)}
 rect(481,347,220,116,'#9aa88b',ink,5);shelf(474,346,234);shelf(481,405,220);for(let i=0;i<5;i++){let x=502+i*42;rect(x,361,25,39,'#c8d8b68c',ink,5);rect(x-1,356,27,8,'#ba9e65',ink,2);oval(x+12,386,7,8,['#ad9672','#c3a478','#8d9d72'][i%3]);line(x+4,366,x+4,384,'#f4ecc4',2)}for(let i=0;i<3;i++){pot(513+i*78,341,.58,'#a5b29b');flower(513+i*78,272,.6,'#f2dfb6',5)}
 keeper(222,395,.77);pot(699,547,.94,'#a5b098');fern(700,505,1.05,-1);
 }
 // Small things that make this a lived-in place.
 rect(168,514,44,23,'#b6a879',ink,3);text('SEEDS',190,529,9);line(181,514,177,497,'#b0925d',3);line(177,498,185,487,'#8b9a77',6);line(721,340,715,440,'#987c50',4);path([[705,437],[724,439],[731,461],[702,460]],'#899c7e');
 for(let i=0;i<5;i++)oval(310+i*23,562-i%2*4,2,2,'#a89b6d');beetle(205,567,.42);beetle(568,554,.4);bird(718,308,false);
}
const drawers=[butterfly,clock,hanging,bird,(x,y,a)=>{pot(x,y+60,.7);flower(x,y,.95,a?'#ad9fb5':'#eab86b',a?5:7)},watering,beetle,stool,mushroom,sign,(x,y,a)=>{gear(x,y,32,a?'#82a199':'#c39a50');gear(x+30,y+26,15)},lantern];
export function paintScene(ctx,index,changedIds=[]){c=ctx;c.save();c.lineCap='round';c.lineJoin='round';background(rooms[index]);sceneFurnishings(index);rooms[index].anchors.forEach(([x,y],i)=>{if(i===6)beetle(x,y,.87,changedIds.includes(i));else drawers[i](x,y,changedIds.includes(i))});
 // Foreground glazing frame, with tiny etched ornament.
 line(4,0,4,600,'#4c715c',8);line(756,0,756,600,'#4c715c',8);line(0,594,760,594,'#7d8e64',12);line(0,590,760,590,'#b7ba8a',2);for(let x=16;x<760;x+=45){path([[x,594],[x+6,590],[x+12,594]],null,'#d4c99a',1)}c.restore();
}
