/* Kreis: animierte Erklärungen (Umfang, Fläche, zusammengesetzte Figuren, Rückwärtsrechnen) */
var RED='#b23b2a',ORG='#c05f0c',GRN='#2e7d32';
function ln(p,q,c,ms,w){return stroke(linePts(p[0],p[1],q[0],q[1]),{c:c,w:w||2.2,ms:ms||700})}
function box(pts,c,ms){var a=[];for(var i=0;i<pts.length;i++){var p=pts[i],q=pts[(i+1)%pts.length];a=a.concat(i?linePts(p[0],p[1],q[0],q[1]).slice(1):linePts(p[0],p[1],q[0],q[1]))}return stroke(a,{c:c||'#3b3b3e',w:2.2,ms:ms||1400})}

/* ---------- Teil 1: Umfang und π ---------- */
var UC=[130,330],UR=60,UU=2*Math.PI*UR;
var ufNotes=[["0. Kreis mit Mittelpunkt M:","Radius r, Durchmesser d.","(d = 2 · r)"],["1. Startpunkt markieren und","eine Linie zeichnen."],["2. Kreis einmal abrollen:","Die Strecke ist der Umfang u."],["3. Lege d auf u ab: Es passt","3-mal hinein, plus ein Rest."],["4. Rest ≈ 0,14 d, also","u ≈ 3,14 · d. Das ist π."]];
var ufSteps=[
async function(){await arcWithCompass(UC,UR,0,360);await cross(UC[0],UC[1]);await write(UC[0]+6,UC[1]+34,'M',{size:30});
await ln([UC[0]-UR,UC[1]],[UC[0]+UR,UC[1]],BLUE,900);await write(UC[0]-34,UC[1]-8,'r',{size:30,c:BLUE});await write(UC[0]+22,UC[1]-8,'r',{size:30,c:BLUE});
await write(40,262,'d = 2 · r',{size:34,c:BLUE,bold:true});await note(0)},
async function(){await ln([30,UC[1]+UR],[590,UC[1]+UR],'#3b3b3e',900);el('circle',{cx:UC[0],cy:UC[1]+UR,r:5,fill:RED});await write(UC[0]-48,UC[1]+UR+38,'Start',{size:30,c:RED,bold:true});await note(1)},
async function(){var g=el('g',{transform:'translate('+UC[0]+','+UC[1]+')'},G.ink);
el('circle',{cx:0,cy:0,r:UR,fill:'#fdfdfa','fill-opacity':0.6,stroke:'#525257','stroke-width':1.8},g);el('line',{x1:0,y1:0,x2:0,y2:UR,stroke:RED,'stroke-width':2.4},g);el('circle',{cx:0,cy:UR,r:4.5,fill:RED},g);
var seg=el('line',{x1:UC[0],y1:UC[1]+UR,x2:UC[0],y2:UC[1]+UR,stroke:BLUE,'stroke-width':5,'stroke-linecap':'round'});
await anim(4200,function(k){var x=UC[0]+UU*k;g.setAttribute('transform','translate('+x+','+UC[1]+') rotate('+(360*k)+')');seg.setAttribute('x2',x)},'s');
await write(UC[0]+UU/2-10,UC[1]+UR+44,'u',{size:40,c:BLUE,bold:true});await note(2)},
async function(){var y=462,d=2*UR,x=UC[0],cols=[ORG,GRN,ORG];
for(var i=0;i<3;i++){await ln([x+i*d+2,y],[x+(i+1)*d-2,y],cols[i],600,3);await write(x+i*d+d/2-6,y+30,'d',{size:30,c:cols[i],bold:true})}
await ln([x+3*d+2,y],[x+UU,y],RED,400,3);await write(x+3*d-8,y+62,'Rest ≈ 0,14 d',{size:26,c:RED,bold:true});await note(3)},
async function(){await write(40,570,'u ≈ 3,14 · d',{size:44,c:BLUE,bold:true});await write(330,570,'u = π · d',{size:44,c:BLUE,bold:true});await note(4);await wait(300);
await merke('Merke: u : d = π ≈ 3,14','bei jedem Kreis dieselbe Zahl.')}
];
var ufSay=["Wir zeichnen einen Kreis mit dem Mittelpunkt M. Der Radius r ist halb so lang wie der Durchmesser d.","Wir markieren einen Startpunkt am Kreis und zeichnen eine Linie.","Jetzt rollen wir den Kreis einmal ab. Die abgerollte Strecke ist genau der Umfang u.","Wir legen den Durchmesser auf der Strecke ab. Er passt dreimal hinein, und es bleibt ein kleiner Rest.","Der Rest ist etwa 0,14 d. Also ist u ungefähr 3,14 mal d. Diese Zahl heißt Pi. Der Umfang ist Pi mal d."];

/* ---------- Teil 2: Flächeninhalt ---------- */
var FC=[170,190],FR=90,SEC=[],ST=[],TG=[],OLD=[],BASE=[];
function allNodes(){var a=[];['tools','ink','txt','over'].forEach(function(k){a=a.concat([].slice.call(G[k].children))});return a}
function secPath(r){var h=22.5*Math.PI/180,sx=(r*Math.sin(h)).toFixed(2),sy=(-r*Math.cos(h)).toFixed(2);return 'M0,0 L'+(-sx)+','+sy+' A'+r+','+r+' 0 0 1 '+sx+','+sy+' Z'}
var flNotes=[["0. Kreis mit Radius r zeichnen,","Mittelpunkt markieren."],["1. In 8 gleiche Stücke","(Tortenstücke) teilen."],["2. Stücke abwechselnd nach","oben und unten legen."],["3. Fast ein Rechteck!","Breite ≈ r, Länge ≈ ½ · u","(halber Umfang = π · r)"],["4. A = Länge · Breite","A = π · r · r = π · r²"]];
var flSteps=[
async function(){BASE=allNodes();await arcWithCompass(FC,FR,0,360);await cross(FC[0],FC[1]);await ln(FC,[FC[0]+FR,FC[1]],BLUE,700);await write(FC[0]+30,FC[1]-8,'r',{size:32,c:BLUE,bold:true});await note(0)},
async function(){SEC=[];ST=[];TG=[];
for(var a=0;a<180;a+=45){var p=pol(FC,FR,a),q=pol(FC,FR,a+180);await ln(p,q,'#3b3b3e',450,1.8)}
var cols=['#cfe3f2','#fbe3a1'],x0=120,sp=Math.PI*FR/8;
for(var i=0;i<8;i++){var ai=22.5+45*i,s=ai+90,t=i%2?180:0,da=((t-s+540)%360)-180;
var g=el('g',{transform:'translate('+FC[0]+','+FC[1]+') rotate('+s+')',opacity:0},G.ink);
el('path',{d:secPath(FR),fill:cols[i%2],'fill-opacity':0.9,stroke:'#3b3b3e','stroke-width':1.8,'stroke-linejoin':'round'},g);
SEC.push(g);ST.push({x:FC[0],y:FC[1],a:s});TG.push({x:x0+i*sp,y:i%2?230:320,da:da})}
await Promise.all(SEC.map(function(g){return fade(g,1)}));OLD=allNodes().filter(function(n){return BASE.indexOf(n)<0&&SEC.indexOf(n)<0&&!(n.parentNode===G.txt&&parseFloat(n.getAttribute('x')||0)>600)});await note(1)},
async function(){var ol=OLD.filter(function(n){return n.parentNode});
await anim(500,function(k){ol.forEach(function(n){n.style.opacity=1-k})});ol.forEach(function(n){n.parentNode&&n.parentNode.removeChild(n)});
await anim(3400,function(k){SEC.forEach(function(g,i){var s=ST[i],t=TG[i];g.setAttribute('transform','translate('+(s.x+(t.x-s.x)*k)+','+(s.y+(t.y-s.y)*k)+') rotate('+(s.a+t.da*k)+')')})});await note(2)},
async function(){var x0=120,sp=Math.PI*FR/8,L=x0-36,Rr=x0+7*sp+36;
await box([[L,230],[Rr,230],[Rr,320],[L,320]],BLUE,1500);
await write(L-34,285,'r',{size:36,c:BLUE,bold:true});await write(L+30,362,'Länge ≈ ½ · u = π · r',{size:30,c:BLUE,bold:true});await note(3)},
async function(){await write(40,430,'A = π · r · r = π · r²',{size:44,c:BLUE,bold:true});await note(4);await wait(300);
await merke('Merke: A = π · r²','r mit sich selbst mal nehmen!')}
];
var flSay=["Wir zeichnen einen Kreis mit dem Radius r und markieren den Mittelpunkt.","Wir teilen den Kreis in acht gleich große Tortenstücke.","Jetzt legen wir die Stücke abwechselnd nach oben und nach unten nebeneinander.","Das sieht fast aus wie ein Rechteck. Die Breite ist ungefähr der Radius r. Die Länge ist ungefähr der halbe Umfang, also Pi mal r.","Fläche gleich Länge mal Breite. Das ist Pi mal r mal r, also Pi mal r Quadrat."];

/* ---------- Teil 3: Zusammengesetzte Figur (Tor) ---------- */
var TC=[210,330];
var zsNotes=[["0. Tür: Rechteck mit","aufgesetztem Halbkreis."],["1. Zerlegen: in Rechteck","und Halbkreis."],["2. Rechteck: Länge mal Breite."],["3. Halbkreis: r = 4 m : 2 = 2 m","A = ½ · π · r²"],["4. Beide Flächen addieren."]];
var zsSteps=[
async function(){await ln([110,480],[310,480],'#3b3b3e',700);await ln([110,480],[110,330],'#3b3b3e',600);await ln([310,480],[310,330],'#3b3b3e',600);
await arcWithCompass(TC,100,180,360);await write(190,516,'4 m',{size:32,c:BLUE,bold:true});await write(52,415,'3 m',{size:32,c:BLUE,bold:true});await note(0)},
async function(){await ln([110,330],[310,330],BLUE,900,2.6);
var r1=el('rect',{x:110,y:330,width:200,height:150,fill:'#cfe3f2','fill-opacity':0,stroke:'none'},G.tools),r2=el('path',{d:'M110,330 A100,100 0 0 1 310,330 Z',fill:'#fbe3a1','fill-opacity':0,stroke:'none'},G.tools);
await anim(500,function(k){r1.setAttribute('fill-opacity',0.65*k);r2.setAttribute('fill-opacity',0.75*k)});
await write(196,415,'A₁',{size:38,c:BLUE,bold:true});await write(196,300,'A₂',{size:38,c:ORG,bold:true});await note(1)},
async function(){await write(345,300,'Rechteck:',{size:30,c:BLUE,bold:true});await write(345,338,'A₁ = 4 m · 3 m',{size:30});await write(345,376,'A₁ = 12 m²',{size:30,c:BLUE,bold:true});await note(2)},
async function(){await write(345,432,'Halbkreis: r = 2 m',{size:30,c:ORG,bold:true});await write(345,470,'A₂ = ½ · π · (2 m)²',{size:30});await write(345,508,'A₂ ≈ 6,28 m²',{size:30,c:ORG,bold:true});await note(3)},
async function(){await write(40,585,'A = 12 m² + 6,28 m² = 18,28 m²',{size:36,c:BLUE,bold:true});await note(4);await wait(300);
await merke('Merke: zerlegen, einzeln','berechnen, dann addieren.')}
];
var zsSay=["Die Tür besteht aus einem Rechteck mit einem aufgesetzten Halbkreis.","Wir zerlegen die Figur in ein Rechteck und einen Halbkreis.","Rechteck: vier Meter mal drei Meter sind zwölf Quadratmeter.","Der Radius ist die Hälfte von vier Metern, also zwei Meter. Der Halbkreis hat die halbe Kreisfläche, etwa 6,28 Quadratmeter.","Wir addieren beide Flächen: zwölf plus 6,28 sind 18,28 Quadratmeter."];

/* ---------- Teil 4: Platte mit Loch (abziehen) ---------- */
var LC=[250,260],LX=100,LY=170;
var loNotes=[["0. Rechteckige Platte:","20 cm · 12 cm."],["1. Rundes Loch: d = 8 cm."],["2. Fläche des Rechtecks","berechnen."],["3. r = d : 2 = 4 cm.","Kreisfläche berechnen."],["4. Subtrahieren: groß","minus klein."]];
var loSteps=[
async function(){await box([[LX,LY],[LX+300,LY],[LX+300,LY+180],[LX,LY+180]],'#3b3b3e',1800);await write(LX+110,LY+222,'20 cm',{size:32,c:BLUE,bold:true});await write(LX-84,LY+100,'12 cm',{size:32,c:BLUE,bold:true});await note(0)},
async function(){await arcWithCompass(LC,60,0,360);await ln([LC[0]-60,LC[1]],[LC[0]+60,LC[1]],BLUE,700);await write(LC[0]-38,LC[1]-10,'d = 8 cm',{size:28,c:BLUE,bold:true});
var p=el('path',{d:'M'+LX+','+LY+' h300 v180 h-300 Z M'+(LC[0]-60)+','+LC[1]+' a60,60 0 1,0 120,0 a60,60 0 1,0 -120,0','fill-rule':'evenodd',fill:'#f3dfb4','fill-opacity':0,stroke:'none'},G.tools);
await anim(600,function(k){p.setAttribute('fill-opacity',0.8*k)});await note(1)},
async function(){await write(40,470,'Rechteck: A₁ = 20 cm · 12 cm = 240 cm²',{size:30,c:BLUE,bold:true});await note(2)},
async function(){await write(40,515,'Kreis: r = 8 cm : 2 = 4 cm',{size:30,c:ORG,bold:true});await write(40,553,'A₂ = π · (4 cm)² ≈ 50,27 cm²',{size:30,c:ORG,bold:true});await note(3)},
async function(){await write(40,605,'A = 240 cm² − 50,27 cm² ≈ 189,73 cm²',{size:32,c:BLUE,bold:true});await note(4);await wait(300);
await merke('Merke: Rechteck minus Kreis','ergibt die Restplatte.')}
];
var loSay=["Wir haben eine rechteckige Platte, zwanzig mal zwölf Zentimeter.","Daraus wird ein rundes Loch mit acht Zentimetern Durchmesser ausgeschnitten.","Die Fläche des Rechtecks ist 240 Quadratzentimeter.","Der Radius ist vier Zentimeter. Die Kreisfläche beträgt etwa 50,27 Quadratzentimeter.","Wir ziehen die Kreisfläche vom Rechteck ab. Die Restplatte hat etwa 189,73 Quadratzentimeter."];

/* ---------- Teil 5: Rückwärts rechnen ---------- */
var RC=[160,190];
var rwNotes=[["0. Gegeben: A = 616 cm².","Gesucht: Radius r."],["1. Formel aufschreiben."],["2. Durch π teilen:","das ergibt r²."],["3. Wurzel ziehen:","das ergibt r."],["4. d gesucht? Dann r mal 2."]];
var rwSteps=[
async function(){await arcWithCompass(RC,80,0,360);await cross(RC[0],RC[1]);await ln(RC,[RC[0]+80,RC[1]],BLUE,600);await write(RC[0]+28,RC[1]-8,'r',{size:32,c:BLUE,bold:true});
await write(300,170,'A = 616 cm²',{size:38,c:BLUE,bold:true});await write(300,220,'r = ?',{size:42,c:RED,bold:true});await note(0)},
async function(){await write(40,350,'A = π · r²',{size:42,bold:true});await note(1)},
async function(){await write(40,410,'r² = 616 cm² : π ≈ 196,08 cm²',{size:32});await write(500,410,'| : π',{size:32,c:ORG,bold:true});await note(2)},
async function(){await write(40,470,'r = √196,08 cm² ≈ 14,0 cm',{size:32});await write(500,470,'| √',{size:32,c:ORG,bold:true});await note(3)},
async function(){await write(40,540,'d = 2 · r ≈ 28,0 cm',{size:42,c:BLUE,bold:true});await note(4);await wait(300);
await merke('Merke: durch π teilen,','dann die Wurzel ziehen!')}
];
var rwSay=["Gegeben ist die Fläche 616 Quadratzentimeter. Gesucht ist der Radius.","Wir schreiben die Formel auf: A gleich Pi mal r Quadrat.","Wir teilen durch Pi und erhalten r Quadrat, etwa 196,08.","Jetzt ziehen wir die Wurzel. Der Radius ist etwa 14 Zentimeter.","Ist der Durchmesser gesucht, rechnen wir r mal zwei: etwa 28 Zentimeter."];

SCN={
uf:{pre:'uf',title:'Die Kreiszahl π und der Umfang',label:'Teil 1 · π und Umfang',notes:ufNotes,ys:ysOf(ufNotes),steps:ufSteps,say:ufSay,red:false,nextLabel:'Weiter: Fläche',after:'fl',aria:'Animation: Ein Kreis wird abgerollt, der Umfang ist etwa dreimal der Durchmesser plus ein Rest'},
fl:{pre:'fl',title:'Der Flächeninhalt eines Kreises',label:'Teil 2 · Fläche',notes:flNotes,ys:ysOf(flNotes),steps:flSteps,say:flSay,red:false,nextLabel:'Weiter: zusammengesetzte Figur',after:'zs',aria:'Animation: Ein Kreis wird in Tortenstücke zerlegt, die sich zu einem Rechteck anordnen'},
zs:{pre:'zs',title:'Zusammengesetzte Figur: addieren',label:'Teil 3 · Rechteck + Halbkreis',notes:zsNotes,ys:ysOf(zsNotes),steps:zsSteps,say:zsSay,red:false,nextLabel:'Weiter: Platte mit Loch',after:'lo',aria:'Animation: Flächeninhalt einer Tür aus Rechteck und Halbkreis'},
lo:{pre:'lo',title:'Zusammengesetzte Figur: abziehen',label:'Teil 4 · Platte mit Loch',notes:loNotes,ys:ysOf(loNotes),steps:loSteps,say:loSay,red:false,nextLabel:'Weiter: Rückwärts rechnen',after:'rw',aria:'Animation: Flächeninhalt einer Platte mit rundem Loch'},
rw:{pre:'rw',title:'Rückwärts rechnen: r aus A',label:'Teil 5 · Rückwärts rechnen',notes:rwNotes,ys:ysOf(rwNotes),steps:rwSteps,say:rwSay,red:false,nextLabel:'Von vorn',after:null,aria:'Animation: Radius aus dem Flächeninhalt berechnen'}
};
var SCN_ORDER=['uf','fl','zs','lo','rw'];
