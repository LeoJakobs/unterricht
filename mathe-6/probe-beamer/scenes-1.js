/* Thema 1: Dezimalzahlen kennenlernen */
/* Einstieg: Wo kennst du schon Kommazahlen? */
var IX=30,IY=205,IW=135,IG=145;
function ix(i){return IX+i*IG}
async function cap(i,t){await write(ix(i)+IW/2,IY+182,t,{size:24,c:BLUE,anchor:'middle',bold:true})}
async function fillEl(t,a){var e=el(t,Object.assign({opacity:0},a),G.tools);await anim(350,function(k){e.setAttribute('opacity',k)})}
var xN=[["1. Wo hast du schon","Kommazahlen gesehen?"],["2. Beim Einkaufen."],["3. Beim Messen."],["4. Beim Sport."],["5. Beim Fieber messen."],["6. 1,5 liegt zwischen","1 und 2."]];
var xS=[
async function(){await write(40,95,'Dezimalzahlen',{size:62,bold:true});await write(380,95,'(Kommazahlen)',{size:36,c:'#666666'});await under(40,360,110,BLUE);
await write(40,165,'Wo hast du schon Zahlen mit Komma gesehen?',{size:34,c:BLUE,bold:true});await note(0)},
async function(){var x=ix(0),y=IY;var P=[[x+8,y+45],[x+105,y+45],[x+130,y+85],[x+105,y+125],[x+8,y+125],[x+8,y+45]];for(var q=0;q<5;q++)await stroke(linePts(P[q][0],P[q][1],P[q+1][0],P[q+1][1]),{w:2.4,j:0.2,ms:150});
await stroke(arcPts(x+114,y+85,5,0,360),{w:2,j:0.1,ms:200});await write(x+56,y+97,'2,49 €',{size:32,anchor:'middle',bold:true});await cap(0,'Einkaufen');await note(1)},
async function(){var x=ix(1),y=IY,s=5.5,x0=x+12;await stroke(rectPts(x+4,y+95,127,40),{w:2.2,j:0.3,ms:500});
for(var i=0;i<=20;i++){var L=i%10===0?14:(i%5===0?10:6);await stroke(linePts(x0+i*s,y+95,x0+i*s,y+95+L),{w:1.4,j:0.1,ms:30})}
await write(x0,y+130,'0',{size:18,anchor:'middle'});await write(x0+10*s,y+130,'1',{size:18,anchor:'middle'});await write(x0+20*s,y+130,'2 mm',{size:18,anchor:'middle'});
var bx=x0+15.8*s/2;await ell(bx,y+70,15.8*s/2,14,'#3b3b3e');await fillEl('circle',{cx:x0+12,cy:y+66,r:2.5,fill:'#3b3b3e'});
await stroke(linePts(x0+4,y+60,x0-4,y+38),{w:1.6,j:0.3,ms:150});await stroke(linePts(x0+10,y+58,x0+14,y+36),{w:1.6,j:0.3,ms:150});
await stroke(linePts(x0,y+88,x0,y+94),{c:GR,w:2,j:0,ms:80});await stroke(linePts(x0+15.8*s,y+86,x0+15.8*s,y+94),{c:GR,w:2,j:0,ms:80});
await write(x+IW/2,y+28,'1,58 mm',{size:28,anchor:'middle',bold:true});await stroke(arcPts(x+120,y+52,9,0,360),{c:BLUE,w:2,j:0.1,ms:200});await stroke(linePts(x+126,y+59,x+133,y+67),{c:BLUE,w:3,j:0.1,ms:100});await cap(1,'Wasserfloh');await write(x+IW/2,y+206,'(vergrößert)',{size:21,c:'#555555',anchor:'middle'});await note(2)},
async function(){var x=ix(2),y=IY,cx=x+67,cy=y+92;await stroke(rectPts(cx-8,y+18,16,12),{w:2,j:0.1,ms:200});await stroke(arcPts(cx,cy,56,0,360),{w:2.6,j:0.4,ms:700});
await stroke(rectPts(cx-44,cy-20,88,40),{w:2,j:0.2,ms:400});await write(cx,cy+11,'12,35',{size:30,anchor:'middle',bold:true});await write(cx,cy+42,'s',{size:22,anchor:'middle'});await cap(2,'Stoppuhr');await note(3)},
async function(){var x=ix(3),y=IY,tx=x+35;await fillEl('rect',{x:tx-5,y:y+60,width:10,height:85,fill:'#e57373'});await fillEl('circle',{cx:tx,cy:y+150,r:13,fill:'#e57373'});
await stroke(rectPts(tx-9,y+15,18,125),{w:2,j:0.2,ms:500});await stroke(arcPts(tx,y+150,15,-60,240),{w:2,j:0.2,ms:300});
for(var i=0;i<6;i++)await stroke(linePts(tx+10,y+30+i*18,tx+18,y+30+i*18),{w:1.4,j:0.1,ms:40});
await write(x+95,y+90,'37,5',{size:32,anchor:'middle',bold:true});await write(x+95,y+122,'°C',{size:26,anchor:'middle'});await cap(3,'Fieber');await note(4)},
async function(){await numline(60,480,480,10,[[0,'1'],[5,'1,5'],[10,'2']],{mid:5});await dot(60+240,480,GOLD);
await write(60,600,'mehr als 1, aber weniger als 2',{size:32,c:BLUE,bold:true});await note(5);await wait(300);await merke('Kommazahlen zeigen die Teile','zwischen den Ganzen.')}
];
var TX=40,TW=[100,100,100,100,100],TY=100,TH=[78,62];
function tcx(i){var x=TX;for(var k=0;k<i;k++)x+=TW[k];return x+TW[i]/2}
var aN=[["1. Die Stellenwerttafel:","Ganze und Teile."],["2. 12,835 eintragen."],["3. Nach dem Komma:","Zehntel, Hundertstel,","Tausendstel."],["4. Lesen: Die Ziffern nach","dem Komma einzeln."]];
var aS=[
async function(){await head('Die Stellenwerttafel');await grid(TX,TY,TW,TH,{thick:1});
await write(tcx(0),TY+50,'Z',{size:36,anchor:'middle',bold:true});await write(tcx(1),TY+50,'E,',{size:36,anchor:'middle',bold:true});
var hd=[['z',10],['h',100],['t',1000]];for(var i=0;i<3;i++){await write(tcx(i+2),TY+30,hd[i][0],{size:32,c:BLUE,anchor:'middle',bold:true});await frac(tcx(i+2),TY+52,1,hd[i][1],{size:20,c:BLUE})}
await note(0)},
async function(){var y=TY+TH[0]+45,d=['1','2,','8','3','5'];for(var i=0;i<5;i++)await write(tcx(i),y,d[i],{size:44,anchor:'middle',ms:200});await note(1)},
async function(){var y=TY+TH[0]+TH[1]+20;await stroke(linePts(TX+200+8,y,TX+500-8,y),{c:GN,w:3,j:0.3,ms:500});
await write(TX+350,y+34,'Nachkommastellen',{size:30,c:GN,anchor:'middle',bold:true});await write(TX+100,y+34,'Ganze',{size:30,c:BLUE,anchor:'middle',bold:true});await note(2)},
async function(){await write(60,395,'12,835',{size:52,bold:true});await write(60,450,'„zwölf Komma acht drei fünf“',{size:34,c:BLUE});
await write(60,525,'0,05',{size:52,bold:true});await write(60,580,'„null Komma null fünf“',{size:34,c:BLUE});await note(3);await wait(300);await merke('Nach dem Komma: Ziffern','einzeln sprechen.')}
];
var bN=[["1. 7 von 10 Teilen","sind gefärbt."],["2. Eine Stelle nach dem","Komma: Nenner 10."],["3. Zwei Stellen:","Nenner 100."],["4. Drei Stellen:","Nenner 1000."]];
var bS=[
async function(){await head('Dezimalzahl → Bruch');await bar(40,95,440,52,10,7);await write(510,133,'0,7',{size:40,bold:true});await note(0)},
async function(){await expr(60,235,['0,7','=',[7,10]],{boldLast:true});await label(300,235,'1 Stelle → 10');await note(1)},
async function(){await expr(60,340,['0,13','=',[13,100]],{boldLast:true});await label(300,340,'2 Stellen → 100');await note(2)},
async function(){await expr(60,445,['0,017','=',[17,1000]],{boldLast:true});await label(330,445,'3 Stellen → 1000');
await expr(60,555,['19,526','=',{g:19,z:526,n:1000}],{boldLast:true});await note(3);await wait(300);await merke('Stellen nach dem Komma','= Nullen im Nenner.')}
];
var cN=[["1. Nenner 10:","eine Stelle."],["2. Nenner 100:","zwei Stellen."],["3. Lücke? Mit 0 füllen!"],["4. Nullen am Ende darf","man weglassen."]];
var cS=[
async function(){await head('Bruch → Dezimalzahl');await expr(60,130,[[9,10],'=','0,9'],{boldLast:true});await note(0)},
async function(){await expr(60,240,[[23,100],'=','0,23'],{boldLast:true});await expr(330,240,[{g:1,z:23,n:100},'=','1,23'],{boldLast:true});await note(1)},
async function(){await expr(60,355,[[7,100],'=','0,07'],{boldLast:true});var b=lastChar(2);if(b)await ell(b.x+b.w/2,b.y+b.h*0.55,b.w*0.75,b.h*0.48,GN);await write(300,367,'nicht 0,7!',{size:32,c:GR,bold:true});await note(2)},
async function(){await write(60,495,'0,40',{size:44,bold:true});await strike(3);await write(170,495,'= 0,4',{size:44,bold:true});
await expr(320,483,['denn',[40,100],'=',[4,10]],{size:34,c:BLUE});await note(3);await wait(300);await merke('Nullen im Nenner =','Stellen nach dem Komma.')}
];
SCN={
ein:{pre:'x',label:'Einstieg',notes:xN,ys:ysOf(xN),steps:xS,nextLabel:'Weiter: Stellenwerttafel',after:'st',aria:'Animierte Erklärung: Wo begegnen uns Kommazahlen – Preis, Wasserfloh, Stoppuhr, Fieberthermometer'},
st:{pre:'a',label:'Teil 1 · Stellenwerttafel',notes:aN,ys:ysOf(aN),steps:aS,nextLabel:'Weiter: Dezimalzahl → Bruch',after:'db',aria:'Animierte Erklärung: zwölf Komma acht drei fünf in der Stellenwerttafel'},
db:{pre:'b',label:'Teil 2 · Dezimalzahl → Bruch',notes:bN,ys:ysOf(bN),steps:bS,nextLabel:'Weiter: Bruch → Dezimalzahl',after:'bd',aria:'Animierte Erklärung: Dezimalzahlen als Brüche mit Nenner 10, 100 und 1000'},
bd:{pre:'c',label:'Teil 3 · Bruch → Dezimalzahl',notes:cN,ys:ysOf(cN),steps:cS,nextLabel:'Von vorn',after:null,aria:'Animierte Erklärung: Brüche mit Nenner 10 und 100 als Dezimalzahlen'}
};
var SCN_ORDER=['ein','st','db','bd'];
