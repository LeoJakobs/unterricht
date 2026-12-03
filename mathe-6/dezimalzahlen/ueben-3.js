/* Üben – Thema 3: Brüche in Dezimal- und Prozentzahlen umwandeln */
(function(){
function r(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function F(z,n){return '<span class="fr2"><span>'+z+'</span><span>'+n+'</span></span>'}
function gcd(a,b){return b?gcd(b,a%b):a}
function fmt(x){var s=(Math.round(x*100000)/100000).toFixed(5).replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')}
function num(s){return Number(String(s).replace(',','.'))}
function eq(s,x){return s!=null&&s!==''&&!/,$/.test(s)&&Math.abs(num(s)-x)<1e-9}
function fExact(f,z,n){return f&&+f.z===z&&+f.n===n}
function fEq(f,z,n){return f&&+f.n>0&&Math.abs(+f.z/+f.n-z/n)<1e-12}
/* Hunderterfeld mit k gefärbten Kästchen */
function hf(k){var s='<svg viewBox="0 0 202 202" width="200" role="img" aria-label="Hunderterfeld, '+k+' von 100 Kästchen gefärbt">';
 for(var i=0;i<100;i++)s+='<rect x="'+(1+(i%10)*20)+'" y="'+(1+Math.floor(i/10)*20)+'" width="20" height="20" fill="'+(i<k?'#9CC0EE':'#fff')+'" stroke="#16192B" stroke-width="1.5"/>';return s+'</svg>'}
/* Brüche, die sich auf 10 bzw. 100 erweitern lassen: [z, n, Faktor, neuer Nenner] */
function erw(maxN){var ns=[2,5,4,20,25,50].filter(function(n){return n<=maxN}),n=pick(ns),z;do{z=r(1,n-1)}while(gcd(z,n)!==1);var N=n<=10&&10%n===0?10:100;return[z,n,N/n,N]}

/* ---------- GELB ---------- */
var gelb=[
function(){var z=r(1,4),n=5;return{q:'Erweitere auf den Nenner <b>10</b>.',form:['<span class="big">'+F(z,n)+'</span>','=',{f:'a'}],check:function(v){return fExact(v.a,2*z,10)},
 tips:['Mit welcher Zahl musst du 5 malnehmen, damit 10 herauskommt?','5 · 2 = 10. Nimm auch den Zähler mal 2.',F(z,5)+' = <b>'+F(2*z,10)+'</b>']}},
function(){var z=r(1,9);return{q:'Schreibe als Dezimalzahl.',form:['<span class="big">'+F(z,10)+'</span>','=',{n:'a'}],check:function(v){return eq(v.a,z/10)},
 tips:['Nenner 10 heißt Zehntel: eine Stelle nach dem Komma.','Vor das Komma kommt 0, dahinter '+z+'.',F(z,10)+' = <b>0,'+z+'</b>']}},
function(){var c=pick([[1,2],[1,5],[2,5],[3,5],[4,5]]),N=10,f=N/c[1],d=c[0]*f/10;return{q:'Schreibe als Dezimalzahl.',form:['<span class="big">'+F(c[0],c[1])+'</span>','=',{n:'a'}],check:function(v){return eq(v.a,d)},
 tips:['Erweitere zuerst auf den Nenner 10: mal '+f+'.',F(c[0],c[1])+' = '+F(c[0]*f,10)+'.',F(c[0]*f,10)+' = <b>'+fmt(d)+'</b>']}},
function(){var k=pick([10,20,30,40,50,60,70,80,90,25,75,15,45]);return{q:'Wie viel Prozent sind gefärbt?',pic:hf(k),form:[{n:'a'},'%'],check:function(v){return eq(v.a,k)},
 tips:['Das Feld hat 100 Kästchen. Prozent heißt „von hundert“.','Zähle die gefärbten Kästchen. Eine Reihe hat 10.',k+' von 100 = <b>'+k+'</b> %']}},
function(){var p=pick([10,20,30,40,50,60,70,80,90,25,75,5]);return{q:'Schreibe als Bruch mit Nenner 100.',form:['<span class="big">'+p+' %</span>','=',{f:'a'}],check:function(v){return fExact(v.a,p,100)},
 tips:['Prozent heißt Hundertstel.',p+' % sind '+p+' Hundertstel.',p+' % = <b>'+F(p,100)+'</b>']}},
function(){var z=r(1,9),m=2;return{q:'Kürze auf den Nenner <b>10</b>.',form:['<span class="big">'+F(z*m,20)+'</span>','=',{f:'a'}],check:function(v){return fExact(v.a,z,10)},
 tips:['Durch welche Zahl musst du 20 teilen, damit 10 herauskommt?','20 : 2 = 10. Teile auch den Zähler durch 2.',F(z*m,20)+' = <b>'+F(z,10)+'</b>']}}
];

/* ---------- ORANGE ---------- */
var orange=[
function(){var e=erw(50),d=e[0]*e[2]/e[3];return{q:'Erweitere auf 10 oder 100 und schreibe als Dezimalzahl.',form:['<span class="big">'+F(e[0],e[1])+'</span>','=',{n:'a'}],check:function(v){return eq(v.a,d)},
 tips:['Welcher Nenner passt: 10 oder 100? '+e[1]+' · '+e[2]+' = '+e[3]+'.','Nimm auch den Zähler mal '+e[2]+': '+F(e[0],e[1])+' = '+F(e[0]*e[2],e[3])+'.',F(e[0]*e[2],e[3])+' = <b>'+fmt(d)+'</b>']}},
function(){var m=pick([2,3,4,5]),N=pick([10,100]),z=r(1,N-1);if(z%10===0)z++;return{q:'Kürze auf 10 oder 100 und schreibe als Dezimalzahl.',form:['<span class="big">'+F(z*m,N*m)+'</span>','=',{n:'a'}],check:function(v){return eq(v.a,z/N)},
 tips:['Teile den Nenner so, dass 10 oder 100 herauskommt: '+(N*m)+' : '+m+' = '+N+'.','Teile auch den Zähler durch '+m+': '+F(z,N)+'.',F(z,N)+' = <b>'+fmt(z/N)+'</b>']}},
function(){var z=pick([1,3,5,7]);return{q:'Rechne <b>Zähler : Nenner</b>. Schreibe als Dezimalzahl.',form:['<span class="big">'+F(z,8)+'</span>','=',{n:'a'}],check:function(v){return eq(v.a,z/8)},
 tips:[''+F(z,8)+' = '+z+' : 8. Schreibe '+z+' als '+z+',000.','Teile schriftlich: '+z+',000 : 8.',z+' : 8 = <b>'+fmt(z/8)+'</b>']}},
function(){var p=pick([1,2]),k=p===1?r(1,9)*10:r(1,99);if(k%10===0&&p===2)k++;var d=k/100;return{q:'Schreibe als Prozent.',form:['<span class="big">'+fmt(d)+'</span>','=',{n:'a'},'%'],check:function(v){return eq(v.a,k)},
 tips:['Prozent heißt Hundertstel. Schreibe die Zahl mit zwei Stellen nach dem Komma.',fmt(d)+' = '+F(k,100)+'.',fmt(d)+' = <b>'+k+'</b> %']}},
function(){var k=pick([5,8,12,25,30,40,45,60,75,90,3,50]);return{q:'Schreibe als Dezimalzahl.',form:['<span class="big">'+k+' %</span>','=',{n:'a'}],check:function(v){return eq(v.a,k/100)},
 tips:['Prozent heißt Hundertstel: '+k+' % = '+F(k,100)+'.','Hundertstel: zwei Stellen nach dem Komma.',k+' % = <b>'+fmt(k/100)+'</b>']}},
function(){var c=pick([[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,2],[1,20],[7,20],[9,20],[3,25],[12,25],[1,10],[7,10]]),f=100/c[1],p=c[0]*f;
 return{q:'Wie viel Prozent sind das?',form:['<span class="big">'+F(c[0],c[1])+'</span>','=',{n:'a'},'%'],check:function(v){return eq(v.a,p)},
 tips:['Erweitere auf den Nenner 100: mal '+f+'.',F(c[0],c[1])+' = '+F(p,100)+'.',F(p,100)+' = <b>'+p+'</b> %']}}
];

/* ---------- PINK ---------- */
var KE=[[18,24,3,4],[6,8,3,4],[12,15,4,5],[9,12,3,4],[14,35,2,5],[21,28,3,4],[6,15,2,5],[15,40,3,8],[10,16,5,8],[9,30,3,10],[12,30,2,5],[3,12,1,4]];
var pink=[
function(){var k=pick(KE),d=k[2]/k[3];return{q:'Kürze erst, dann erweitere. Schreibe als Dezimalzahl.',form:['<span class="big">'+F(k[0],k[1])+'</span>','=',{n:'a'}],check:function(v){return eq(v.a,d)},
 tips:['Kürze so weit wie möglich: '+F(k[0],k[1])+' = '+F(k[2],k[3])+'.',k[3]===8?'Nenner 8: Rechne '+k[2]+' : 8 (oder erweitere auf 1000: mal 125).':'Erweitere '+F(k[2],k[3])+' auf den Nenner 10 oder 100.',F(k[2],k[3])+' = <b>'+fmt(d)+'</b>']}},
function(){var n=pick([125,250,40,200,500]),z;do{z=r(1,Math.min(n-1,n===40?39:n-1))}while(gcd(z,n)!==1);var f=1000/n;return{q:'Schreibe als Dezimalzahl.',form:['<span class="big">'+F(z,n)+'</span>','=',{n:'a'}],check:function(v){return eq(v.a,z/n)},
 tips:['Erweitere auf den Nenner 1000: '+n+' · '+f+' = 1000.','Zähler auch mal '+f+': '+F(z*f,1000)+'.',F(z*f,1000)+' = <b>'+fmt(z/n)+'</b>']}},
function(){var z=pick([1,3,5,7]),p=z*12.5;return{q:'Wie viel Prozent sind das?',form:['<span class="big">'+F(z,8)+'</span>','=',{n:'a'},'%'],check:function(v){return eq(v.a,p)},
 tips:['Rechne zuerst als Dezimalzahl: '+z+' : 8 = '+fmt(z/8)+'.','Dezimalzahl mal 100 ergibt Prozent: Komma zwei Stellen nach rechts.',fmt(z/8)+' = <b>'+fmt(p)+'</b> %']}},
function(){var p=pick([35,45,15,24,36,12,8,4,65,75,60,85]),g=gcd(p,100);return{q:'Schreibe als Bruch und <b>kürze so weit wie möglich</b>.',form:['<span class="big">'+p+' %</span>','=',{f:'a'}],check:function(v){return fExact(v.a,p/g,100/g)},
 tips:[p+' % = '+F(p,100)+'.','Die größte Zahl, durch die du '+p+' und 100 teilen kannst, ist '+g+'.',F(p,100)+' = <b>'+F(p/g,100/g)+'</b>']}},
function(){var n=pick([20,25,50,10,4,5]),z=r(1,n-1),p=z*100/n,who=pick(['Kindern haben ein Haustier','Elfmetern waren Tore','Würfen waren Treffer','Losen waren Gewinne']);
 return{q:z+' von '+n+' '+who+'. Wie viel Prozent sind das?',form:[{n:'a'},'%'],check:function(v){return eq(v.a,p)},
 tips:['Schreibe als Bruch: '+F(z,n)+'.','Erweitere auf den Nenner 100: mal '+(100/n)+'.',F(z,n)+' = '+F(p,100)+' = <b>'+p+'</b> %']}},
function(){var o=shuffle([[F(3,4),0.75],['0,7',0.7],['72 %',0.72],[F(2,5),0.4],['0,07',0.07],['45 %',0.45],[F(5,8),0.625],['60 %',0.6],['0,55',0.55]]).slice(0,4);
 var big=Math.random()<.5,vals=o.map(function(x){return x[1]}),t=big?Math.max.apply(null,vals):Math.min.apply(null,vals),i=vals.indexOf(t);
 return{q:'Welche Zahl ist die <b>'+(big?'größte':'kleinste')+'</b>?',mc:{opts:o.map(function(x){return x[0]}),ok:i},
 tips:['Schreibe alle Zahlen als Dezimalzahl.',o.map(function(x){return x[0]+' = '+fmt(x[1])}).join(' · '),'Die '+(big?'größte':'kleinste')+' Zahl ist <b>'+o[i][0]+'</b>.']}}
];

/* ---------- Aufgaben fürs Heft ---------- */
var heft={
gelb:[
 {title:'Erweitere auf den Nenner 10. Schreibe als Dezimalzahl.',items:[F(1,2),F(3,5),F(4,5),F(1,5)],tip:'2 · 5 = 10. Bei Nenner 5: mal 2. Bei Nenner 2: mal 5.',
  sol:[F(1,2)+' = '+F(5,10)+' = <b>0,5</b>',F(3,5)+' = '+F(6,10)+' = <b>0,6</b>',F(4,5)+' = '+F(8,10)+' = <b>0,8</b>',F(1,5)+' = '+F(2,10)+' = <b>0,2</b>']},
 {title:'Kürze auf den Nenner 10. Schreibe als Dezimalzahl.',items:[F(4,20),F(14,20),F(30,100)],tip:'20 : 2 = 10 und 100 : 10 = 10.',
  sol:[F(4,20)+' = '+F(2,10)+' = <b>0,2</b>',F(14,20)+' = '+F(7,10)+' = <b>0,7</b>',F(30,100)+' = '+F(3,10)+' = <b>0,3</b>']},
 {title:'Schreibe als Prozent.',items:[F(30,100),F(7,100),'0,45','0,9'],tip:'Prozent heißt Hundertstel.',
  sol:['<b>30 %</b>','<b>7 %</b>','0,45 = '+F(45,100)+' = <b>45 %</b>','0,9 = 0,90 = <b>90 %</b>']},
 {title:'Male in ein Hunderterfeld (10 · 10 Kästchen) an.',items:['25 %','50 %','10 %'],
  sol:['25 Kästchen (2 Reihen und 5 Kästchen)','50 Kästchen (5 Reihen)','10 Kästchen (1 Reihe)']},
 {title:'Schreibe als Bruch mit Nenner 100.',items:['20 %','75 %','8 %'],sol:['<b>'+F(20,100)+'</b>','<b>'+F(75,100)+'</b>','<b>'+F(8,100)+'</b>']}
],
orange:[
 {title:'Erweitere auf 10 oder 100. Schreibe als Dezimalzahl.',items:[F(1,4),F(9,20),F(7,25),F(7,50)],tip:'4 · 25 = 100, 20 · 5 = 100, 25 · 4 = 100, 50 · 2 = 100.',
  sol:[F(25,100)+' = <b>0,25</b>',F(45,100)+' = <b>0,45</b>',F(28,100)+' = <b>0,28</b>',F(14,100)+' = <b>0,14</b>']},
 {title:'Kürze auf 10 oder 100. Schreibe als Dezimalzahl.',items:[F(16,20),F(36,200),F(21,300)],
  sol:['(: 2) '+F(8,10)+' = <b>0,8</b>','(: 2) '+F(18,100)+' = <b>0,18</b>','(: 3) '+F(7,100)+' = <b>0,07</b>']},
 {title:'Rechne schriftlich.',items:[F(1,8),F(5,8),F(7,8)],tip:'Schreibe den Zähler mit Komma und Nullen: 1 = 1,000.',
  sol:['1,000 : 8 = <b>0,125</b>','5,000 : 8 = <b>0,625</b>','7,000 : 8 = <b>0,875</b>']},
 {title:'Schreibe als Dezimalzahl und als Prozent.',items:[F(1,2),F(1,4),F(4,5),F(11,20)],
  sol:['<b>0,5 = 50 %</b>','<b>0,25 = 25 %</b>',F(8,10)+' = <b>0,8 = 80 %</b>',F(55,100)+' = <b>0,55 = 55 %</b>']},
 {title:'Schreibe als Dezimalzahl und als Bruch.',items:['30 %','7 %','45 %'],
  sol:['<b>0,3</b> = '+F(30,100)+' = '+F(3,10),'<b>0,07</b> = '+F(7,100),'<b>0,45</b> = '+F(45,100)+' = '+F(9,20)]}
],
pink:[
 {title:'Schreibe als Dezimalzahl.',items:[F(21,28),F(9,300),F(7,125),F(13,250)],tip:'Kürze zuerst, wenn es geht. Dann erweitere auf 10, 100 oder 1000.',
  sol:[F(3,4)+' = '+F(75,100)+' = <b>0,75</b>',F(3,100)+' = <b>0,03</b>',F(56,1000)+' = <b>0,056</b>',F(52,1000)+' = <b>0,052</b>']},
 {title:'Rechne schriftlich.',items:[F(11,8),F(9,40),F(15,8)],
  sol:['11,000 : 8 = <b>1,375</b>','9,000 : 40 = <b>0,225</b>','15,000 : 8 = <b>1,875</b>']},
 {title:'Schreibe als Prozent.',items:[F(3,8),'1,2','0,045',F(7,20)],tip:'Dezimalzahl · 100 = Prozent.',
  sol:['0,375 = <b>37,5 %</b>','<b>120 %</b>','<b>4,5 %</b>','0,35 = <b>35 %</b>']},
 {title:'Wer trifft besser?',items:['Ben: 13 von 20 Körben','Mia: 16 von 25 Körben'],
  sol:[F(13,20)+' = '+F(65,100)+' = 65 % → <b>Ben</b> trifft besser.',F(16,25)+' = '+F(64,100)+' = 64 %']},
 {title:'Ordne. Beginne mit der kleinsten Zahl.',items:['0,6 · '+F(5,8)+' · 58 % · 0,06 · '+F(1,2)],
  sol:['0,6 · 0,625 · 0,58 · 0,06 · 0,5 → <b>0,06 &lt; '+F(1,2)+' &lt; 58 % &lt; 0,6 &lt; '+F(5,8)+'</b>']}
]};
window.UEBEN={topic:3,gens:{gelb:gelb,orange:orange,pink:pink},heft:heft};
})();
