/* Üben – Thema 1: Dezimalzahlen kennenlernen */
(function(){
function r(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function F(z,n){return '<span class="fr2"><span>'+z+'</span><span>'+n+'</span></span>'}
function M(g,z,n){return g+F(z,n)}
/* ganze Zahl n mit p Nachkommastellen als Text: dec(17,3) = "0,017" */
function dec(n,p){var s=String(n);if(!p)return s;while(s.length<=p)s='0'+s;return s.slice(0,-p)+','+s.slice(-p)}
function num(s){return Number(String(s).replace(',','.'))}
function eq(s,x){return s!=null&&s!==''&&!/,$/.test(s)&&Math.abs(num(s)-x)<1e-9}
function fEq(f,z,n){return f&&+f.n>0&&Math.abs(+f.z/+f.n-z/n)<1e-12}
function fExact(f,z,n){return f&&+f.z===z&&+f.n===n}
var P10=[1,10,100,1000];
var NAME=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf'];
function words(s){var p=s.split(',');return NAME[+p[0]]+' Komma '+Array.from(p[1]).map(function(d){return NAME[+d]}).join(' ')}
function strip(k,n){n=n||10;var w=420,h=54,d=w/n,s='<svg viewBox="0 0 '+(w+4)+' '+(h+4)+'" width="'+(w+4)+'" role="img" aria-label="Streifen mit '+n+' Teilen, '+k+' davon gefärbt">';
 for(var i=0;i<n;i++)s+='<rect x="'+(2+i*d)+'" y="2" width="'+d+'" height="'+h+'" fill="'+(i<k?'#9CC0EE':'#fff')+'" stroke="#16192B" stroke-width="2"/>';return s+'</svg>'}
var HEAD={H:'H',Z:'Z',E:'E',z:'z',h:'h',t:'t'};
function table(cols,vals){return '<table class="u-tab"><tr>'+cols.map(function(c){return '<th'+(/[zht]/.test(c)?' class="n"':'')+'>'+c+(c==='E'?',':'')+'</th>'}).join('')+'</tr><tr>'+vals.map(function(v,i){return '<td>'+v+(cols[i]==='E'?',':'')+'</td>'}).join('')+'</tr></table>'}
var PLACE={1:'Zehntel',2:'Hundertstel',3:'Tausendstel'};

/* ---------- GELB ---------- */
var gelb=[
function(){var k=r(1,9);return{q:'Wie viel ist gefärbt? Schreibe als <b>Bruch</b> und als <b>Dezimalzahl</b>.',pic:strip(k),form:[{f:'a'},'=',{n:'b'}],
 check:function(v){return fExact(v.a,k,10)&&eq(v.b,k/10)},
 tips:['Der Streifen hat 10 gleich große Teile. Zähle die gefärbten Teile.','Ein Teil ist ein Zehntel. '+k+' Teile sind '+k+' Zehntel: '+F(k,10)+'. Ein Zehntel schreibt man 0,1.',F(k,10)+' = <b>0,'+k+'</b>']}},
function(){var e=r(0,9),z=r(1,9);return{q:'Lies die Zahl aus der Stellenwerttafel ab.',pic:table(['E','z'],[e,z]),form:[{n:'a'}],
 check:function(v){return eq(v.a,e+z/10)},
 tips:['Die Einer (E) stehen vor dem Komma, die Zehntel (z) dahinter.','Einer: '+e+', Zehntel: '+z+'.','<b>'+e+','+z+'</b>']}},
function(){var k=r(1,9);return{q:'Schreibe als Dezimalzahl.',form:['<span class="big">'+F(k,10)+'</span>','=',{n:'a'}],
 check:function(v){return eq(v.a,k/10)},
 tips:['Nenner 10 heißt: Zehntel. Es gibt eine Stelle nach dem Komma.','Vor das Komma kommt eine 0, dahinter die '+k+'.',F(k,10)+' = <b>0,'+k+'</b>']}},
function(){var k=r(1,9);return{q:'Schreibe als Bruch.',form:['<span class="big">0,'+k+'</span>','=',{f:'a'}],
 check:function(v){return fExact(v.a,k,10)||fEq(v.a,k,10)},
 tips:['Eine Stelle nach dem Komma heißt: Zehntel. Der Nenner ist 10.','Die Ziffer nach dem Komma kommt in den Zähler.','0,'+k+' = <b>'+F(k,10)+'</b>']}},
function(){var a=r(0,3),b=r(1,9);var s=a+','+b,o=shuffle([s,b+','+a,a+',0'+b,String(a*10+b)]);o=o.filter(function(x,i){return o.indexOf(x)===i});
 return{q:'Welche Zahl ist „<b>'+words(s)+'</b>“?',mc:{opts:o,ok:o.indexOf(s)},
 tips:['Erst kommt die Zahl vor dem Komma: '+NAME[a]+'.','Dann das Komma, danach die Ziffer '+NAME[b]+'.','„'+words(s)+'“ ist <b>'+s+'</b>']}},
function(){var k=r(11,99);if(k%10===0)k++;return{q:'Schreibe als Dezimalzahl.',form:['<span class="big">'+F(k,100)+'</span>','=',{n:'a'}],
 check:function(v){return eq(v.a,k/100)},
 tips:['Nenner 100 heißt: Hundertstel. 100 hat zwei Nullen.','Zwei Nullen im Nenner → zwei Stellen nach dem Komma.',F(k,100)+' = <b>'+dec(k,2)+'</b>']}}
];

/* ---------- ORANGE ---------- */
var orange=[
function(){var Z=pick([0,0,1,2,3]),E=r(0,9),z=r(0,9),hh=r(0,9),t=r(1,9);if(Z===0&&E===0)E=r(1,9);var n=Z*10000+E*1000+z*100+hh*10+t;var s=dec(n,3);
 var cols=Z?['Z','E','z','h','t']:['E','z','h','t'],vals=Z?[Z,E,z,hh,t]:[E,z,hh,t];
 return{q:'Lies die Zahl aus der Stellenwerttafel ab.',pic:table(cols,vals),form:[{n:'a'}],check:function(v){return eq(v.a,n/1000)},
 tips:['Vor das Komma kommen die Ganzen (Z und E), dahinter z, h und t.','Eine 0 in der Tafel musst du mitschreiben.','<b>'+s+'</b>']}},
function(){var p=r(1,3),n=r(1,P10[p]-1);if(n%10===0)n+=1;var s=dec(n,p);
 return{q:'Schreibe als Bruch.',form:['<span class="big">'+s+'</span>','=',{f:'a'}],check:function(v){return fEq(v.a,n,P10[p])},
 tips:['Zähle die Stellen nach dem Komma.',p+' Stelle'+(p>1?'n':'')+' nach dem Komma → Nenner '+P10[p]+'.',s+' = <b>'+F(n,P10[p])+'</b>']}},
function(){var p=r(2,3),n=r(1,P10[p-1]-1+ (Math.random()<.5?0:P10[p]-P10[p-1]));if(n%10===0)n+=1;var s=dec(n,p);
 return{q:'Schreibe als Dezimalzahl.',form:['<span class="big">'+F(n,P10[p])+'</span>','=',{n:'a'}],check:function(v){return eq(v.a,n/P10[p])},
 tips:['Nenner '+P10[p]+' hat '+p+' Nullen → '+p+' Stellen nach dem Komma.',String(n).length<p?'Der Zähler hat zu wenig Ziffern. Fülle die Lücke nach dem Komma mit 0.':'Schreibe den Zähler so, dass seine letzte Ziffer an der '+PLACE[p]+'-Stelle steht.',F(n,P10[p])+' = <b>'+s+'</b>']}},
function(){var g=r(0,12),p=r(2,3),n=r(1,P10[p]-1);if(n%10===0)n+=1;var s=g+','+dec(n,p).split(',')[1];
 return{q:'Schreibe mit Ziffern: „<b>'+words(s)+'</b>“',form:[{n:'a'}],check:function(v){return eq(v.a,num(s))&&v.a.split(',')[1]&&v.a.split(',')[1].length===p},
 tips:['Vor dem Komma steht '+NAME[g]+'.','Nach dem Komma kommt jede Ziffer einzeln, auch die Nullen.','<b>'+s+'</b>']}},
function(){var g=r(0,9),d=r(1,9),z=r(1,2);var s=g+','+d,shown=s+'0'.repeat(z);if(Math.random()<.4){var e=r(1,9);s=g+',0'+e;shown=s+'0'.repeat(z)}
 return{q:'Lass die überflüssigen Nullen weg.',form:['<span class="big">'+shown+'</span>','=',{n:'a'}],check:function(v){return v.a===s},
 tips:['Nullen <b>am Ende</b> nach dem Komma darf man weglassen. Die Zahl bleibt gleich.','Aber: Nullen <b>zwischen</b> Komma und Ziffer bleiben stehen!',shown+' = <b>'+s+'</b>']}},
function(){var g=r(1,12),p=r(1,2),n=r(1,P10[p]-1);if(n%10===0)n+=1;var s=g+','+dec(n,p).split(',')[1];
 return{q:'Schreibe als Dezimalzahl.',form:['<span class="big">'+M(g,n,P10[p])+'</span>','=',{n:'a'}],check:function(v){return eq(v.a,g+n/P10[p])},
 tips:['Die ganze Zahl '+g+' steht vor dem Komma.','Nenner '+P10[p]+' → '+p+' Stelle'+(p>1?'n':'')+' nach dem Komma.',M(g,n,P10[p])+' = <b>'+s+'</b>']}}
];

/* ---------- PINK ---------- */
var KZ=[['0,5',5,10,1,2],['0,25',25,100,1,4],['0,75',75,100,3,4],['0,2',2,10,1,5],['0,4',4,10,2,5],['0,6',6,10,3,5],['0,8',8,10,4,5],['0,05',5,100,1,20],['0,15',15,100,3,20],['0,35',35,100,7,20],['0,125',125,1000,1,8],['0,04',4,100,1,25],['0,12',12,100,3,25],['0,45',45,100,9,20]];
function gcd(a,b){return b?gcd(b,a%b):a}
var pink=[
function(){var k=pick(KZ),g=gcd(k[1],k[2]);return{q:'Schreibe als Bruch und <b>kürze so weit wie möglich</b>.',form:['<span class="big">'+k[0]+'</span>','=',{f:'a'}],check:function(v){return fExact(v.a,k[3],k[4])},
 tips:['Schreibe zuerst als Bruch mit Nenner 10, 100 oder 1000: '+k[0]+' = '+F(k[1],k[2])+'.','Welche Zahl passt in '+k[1]+' und in '+k[2]+'? Teile oben und unten durch dieselbe Zahl.',k[0]+' = '+F(k[1],k[2])+' = <b>'+F(k[3],k[4])+'</b> (gekürzt durch '+g+')']}},
function(){var g=r(1,20),n=r(1,999);if(n%10===0)n+=1;var s=g+','+dec(n,3).split(',')[1];
 return{q:'Schreibe als Dezimalzahl.',form:['<span class="big">'+M(g,n,1000)+'</span>','=',{n:'a'}],check:function(v){return eq(v.a,g+n/1000)},
 tips:['Nenner 1000 → drei Stellen nach dem Komma.',n<100?'Der Zähler hat weniger als drei Ziffern. Fülle vorne mit 0 auf.':'Die '+g+' Ganzen stehen vor dem Komma.',M(g,n,1000)+' = <b>'+s+'</b>']}},
function(){var ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4),s=ds[0]+','+ds[1]+ds[2]+ds[3],pos=r(0,3),d=ds[pos],opts=['Einer','Zehntel','Hundertstel','Tausendstel'];
 return{q:'Welchen Stellenwert hat die <b>'+d+'</b> in der Zahl <span class="big">'+s+'</span>?',mc:{opts:opts,ok:pos},
 tips:['Vor dem Komma stehen die Einer. Nach dem Komma: Zehntel, Hundertstel, Tausendstel.','Zähle, die wievielte Stelle nach dem Komma die '+d+' ist.','Die '+d+' steht an der <b>'+opts[pos]+'</b>-Stelle.']}},
function(){var p=r(1,3),n=r(1,9),s=dec(n,p),wp=p===1?2:p-1;
 return{q:'Tim schreibt: <b>'+s+' = '+F(n,P10[wp])+'</b>. Das ist falsch. Schreibe richtig.',form:['<span class="big">'+s+'</span>','=',{f:'a'}],check:function(v){return fEq(v.a,n,P10[p])},
 tips:['Zähle die Stellen nach dem Komma von '+s+'.',p+' Stelle'+(p>1?'n':'')+' → Nenner '+P10[p]+', nicht '+P10[wp]+'.',s+' = <b>'+F(n,P10[p])+'</b>']}},
function(){var m=r(1,9);if(Math.random()<.6){var c=r(1,99);var s=m+','+dec(c,2).split(',')[1];
  return{q:'Schreibe in Metern: <span class="big">'+m+' m '+c+' cm</span>',form:[{n:'a'},'m'],check:function(v){return eq(v.a,m+c/100)},
  tips:['100 cm sind 1 m. 1 cm ist ein Hundertstel Meter.',c+' cm = '+F(c,100)+' m → zwei Stellen nach dem Komma.',m+' m '+c+' cm = <b>'+s+' m</b>']}}
 var mm=r(1,999);if(mm%10===0)mm+=1;var s2=m+','+dec(mm,3).split(',')[1];
 return{q:'Schreibe in Metern: <span class="big">'+m+' m '+mm+' mm</span>',form:[{n:'a'},'m'],check:function(v){return eq(v.a,m+mm/1000)},
  tips:['1000 mm sind 1 m. 1 mm ist ein Tausendstel Meter.',mm+' mm = '+F(mm,1000)+' m → drei Stellen nach dem Komma.',m+' m '+mm+' mm = <b>'+s2+' m</b>']}},
function(){var g=r(0,12),n=r(1,9),p=3,s=g+','+dec(n,p).split(',')[1];if(Math.random()<.5){n=r(11,99);if(n%10===0)n++;s=g+','+dec(n,3).split(',')[1]}
 return{q:'Schreibe mit Ziffern: „<b>'+words(s)+'</b>“',form:[{n:'a'}],check:function(v){return v.a===s},
 tips:['Vor dem Komma: '+NAME[g]+'.','Nach dem Komma jede Ziffer einzeln – auch die Nullen!','<b>'+s+'</b>']}}
];

/* ---------- Aufgaben fürs Heft ---------- */
var heft={
gelb:[
 {title:'Schreibe als Dezimalzahl.',items:[F(3,10),F(7,10),F(9,10),F(1,10)],tip:'Nenner 10 → eine Stelle nach dem Komma.',
  sol:[F(3,10)+' sind 3 Zehntel = <b>0,3</b>',F(7,10)+' = <b>0,7</b>',F(9,10)+' = <b>0,9</b>',F(1,10)+' = <b>0,1</b>']},
 {title:'Schreibe als Bruch.',items:['0,4','0,8','0,2','0,6'],tip:'Eine Stelle nach dem Komma → Nenner 10.',
  sol:['0,4 = <b>'+F(4,10)+'</b>','0,8 = <b>'+F(8,10)+'</b>','0,2 = <b>'+F(2,10)+'</b>','0,6 = <b>'+F(6,10)+'</b>']},
 {title:'Zeichne eine Stellenwerttafel (E, z) und trage ein.',items:['2,5','0,7','1,3'],tip:'Die Einer stehen vor dem Komma, die Zehntel dahinter.',
  sol:['E = 2, z = 5','E = 0, z = 7','E = 1, z = 3']},
 {title:'Schreibe mit Ziffern.',items:['null Komma fünf','zwei Komma eins','null Komma neun'],
  sol:['<b>0,5</b>','<b>2,1</b>','<b>0,9</b>']},
 {title:'Zeichne einen Streifen mit 10 Kästchen. Male an.',items:['0,6','0,3'],tip:'0,6 sind 6 Zehntel: 6 von 10 Kästchen.',
  sol:['6 von 10 Kästchen anmalen','3 von 10 Kästchen anmalen']},
 {title:'Schreibe als Dezimalzahl.',items:[F(25,100),F(7,100)],tip:'Nenner 100 → zwei Stellen nach dem Komma. Fehlt eine Ziffer, schreibe eine 0.',
  sol:[F(25,100)+' = <b>0,25</b>',F(7,100)+' = <b>0,07</b> (Lücke mit 0 füllen)']}
],
orange:[
 {title:'Schreibe als Bruch.',items:['0,9','0,47','0,031','2,5'],tip:'Stellen nach dem Komma zählen: 1 → 10, 2 → 100, 3 → 1000.',
  sol:['1 Stelle → <b>'+F(9,10)+'</b>','2 Stellen → <b>'+F(47,100)+'</b>','3 Stellen → <b>'+F(31,1000)+'</b>','2 Ganze, 1 Stelle → <b>'+M(2,5,10)+'</b>']},
 {title:'Schreibe als Dezimalzahl.',items:[F(3,10),F(58,100),F(6,100),F(125,1000),F(9,1000)],tip:'So viele Nullen im Nenner, so viele Stellen nach dem Komma.',
  sol:['<b>0,3</b>','<b>0,58</b>','<b>0,06</b> (Lücke mit 0)','<b>0,125</b>','<b>0,009</b> (zwei Nullen auffüllen)']},
 {title:'Schreibe in Worten.',items:['0,56','3,08','12,005'],
  sol:['null Komma fünf sechs','drei Komma null acht','zwölf Komma null null fünf']},
 {title:'Schreibe mit Ziffern.',items:['null Komma null vier','sieben Komma eins null drei'],sol:['<b>0,04</b>','<b>7,103</b>']},
 {title:'Lass die überflüssigen Nullen weg.',items:['0,50','3,400','0,050','10,10'],tip:'Nur Nullen <b>am Ende</b> nach dem Komma fallen weg.',
  sol:['<b>0,5</b>','<b>3,4</b>','<b>0,05</b> – die 0 vor der 5 bleibt','<b>10,1</b> – die 0 in 10 bleibt']},
 {title:'Schreibe als Dezimalzahl.',items:[M(2,3,10),M(5,12,100),M(1,4,1000)],
  sol:['<b>2,3</b>','<b>5,12</b>','<b>1,004</b> (drei Stellen: 0, 0, 4)']}
],
pink:[
 {title:'Schreibe als Bruch und kürze so weit wie möglich.',items:['0,5','0,25','0,6','0,125','0,04'],tip:'Erst als Bruch mit Nenner 10, 100 oder 1000, dann kürzen.',
  sol:[F(5,10)+' = <b>'+F(1,2)+'</b> (: 5)',F(25,100)+' = <b>'+F(1,4)+'</b> (: 25)',F(6,10)+' = <b>'+F(3,5)+'</b> (: 2)',F(125,1000)+' = <b>'+F(1,8)+'</b> (: 125)',F(4,100)+' = <b>'+F(1,25)+'</b> (: 4)']},
 {title:'Welchen Stellenwert hat die 7?',items:['3,7','0,071','7,5','1,207'],
  sol:['<b>Zehntel</b>','<b>Hundertstel</b>','<b>Einer</b>','<b>Tausendstel</b>']},
 {title:'Finde den Fehler und schreibe richtig.',items:['0,3 = '+F(3,100),'0,08 = '+F(8,10),'0,50 = '+F(50,1000),'4,02 = '+M(4,2,10)],tip:'Zähle immer die Stellen nach dem Komma.',
  sol:['1 Stelle → 0,3 = <b>'+F(3,10)+'</b>','2 Stellen → 0,08 = <b>'+F(8,100)+'</b>','2 Stellen → 0,50 = <b>'+F(50,100)+'</b> = '+F(5,10),'2 Stellen → 4,02 = <b>'+M(4,2,100)+'</b>']},
 {title:'Schreibe in Metern.',items:['3 m 45 cm','2 m 5 cm','7 cm','12 m 3 mm'],tip:'1 cm = '+F(1,100)+' m, 1 mm = '+F(1,1000)+' m.',
  sol:['<b>3,45 m</b>','5 cm = '+F(5,100)+' m → <b>2,05 m</b>','<b>0,07 m</b>','3 mm = '+F(3,1000)+' m → <b>12,003 m</b>']},
 {title:'Schreibe als Dezimalzahl.',items:[F(47,10),F(305,100),F(2017,1000)],tip:'Ist der Zähler größer als der Nenner, gibt es Ganze vor dem Komma.',
  sol:[F(47,10)+' = 4 Ganze und 7 Zehntel = <b>4,7</b>',F(305,100)+' = <b>3,05</b>',F(2017,1000)+' = <b>2,017</b>']}
]};
window.UEBEN={topic:1,gens:{gelb:gelb,orange:orange,pink:pink},heft:heft};
})();
