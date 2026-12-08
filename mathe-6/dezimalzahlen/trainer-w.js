/* Trainer zur Wiederholung: endlos neue Aufgaben fürs Heft – mit Hilfe und Musterlösung zum Aufklappen */
(function(){
var root=document.getElementById('trainer-app');if(!root)return;
function r(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function gcd(a,b){return b?gcd(b,a%b):a}
function lcm(a,b){return a/gcd(a,b)*b}
function F(z,n){return '<span class="fr2"><span>'+z+'</span><span>'+n+'</span></span>'}
function de(x,p){var s=(Math.round(x*1e6)/1e6).toFixed(p==null?6:p);if(p==null)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')}
function ol(a){return '<ol>'+a.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ol>'}
function ul(a){return '<ul>'+a.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul>'}
function abc(i){return String.fromCharCode(97+i)+') '}
function list(items){return '<ol type="a" class="tr-list">'+items.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ol>'}
/* Bruch als gekürzter Bruch / gemischte Zahl */
function red(z,n){var g=gcd(z,n);return [z/g,n/g]}
function mixed(z,n){var q=red(z,n);z=q[0];n=q[1];if(n===1)return ''+z;if(z>n){var g=Math.floor(z/n);return g+F(z-g*n,n)}return F(z,n)}
function rndDec(p){var x;do{x=r(0,20)+r(1,Math.pow(10,p)-1)/Math.pow(10,p)}while(Math.round(x*Math.pow(10,p))%10===0);return Math.round(x*1000)/1000}

/* Zahlenstrahl (10 Teile) mit Pfeilen A, B, C */
function line(lo,step,ks){var W=520,x0=30,x1=W-40,y=52,d=(x1-x0)/10,s='<svg class="tr-fig" viewBox="0 0 '+W+' 96" role="img" aria-label="Zahlenstrahl">';
 s+='<line x1="'+(x0-14)+'" y1="'+y+'" x2="'+(x1+18)+'" y2="'+y+'" stroke="var(--ink)" stroke-width="2.5"/><path d="M'+(x1+18)+' '+(y-7)+'l11 7l-11 7z" fill="var(--ink)"/>';
 for(var i=0;i<=10;i++){var hh=(i%5===0)?13:7;s+='<line x1="'+(x0+i*d)+'" y1="'+(y-hh)+'" x2="'+(x0+i*d)+'" y2="'+(y+hh)+'" stroke="var(--ink)" stroke-width="'+(hh>7?2.5:1.6)+'"/>'}
 [0,10].forEach(function(i){s+='<text x="'+(x0+i*d)+'" y="'+(y+34)+'" text-anchor="middle" font-size="19" font-family="Nunito,system-ui,sans-serif" fill="var(--ink)">'+de(lo+i*step)+'</text>'});
 ks.forEach(function(k,j){var X=x0+k*d;s+='<path d="M'+X+' '+(y-11)+'l-8 -15h16z" fill="var(--cc)"/><text x="'+X+'" y="'+(y-31)+'" text-anchor="middle" font-size="18" font-weight="700" font-family="Nunito,system-ui,sans-serif" fill="var(--cc)">'+'ABC'[j]+'</text>'});
 return s+'</svg>'}

var NAMES=['Zehntel','Hundertstel','Tausendstel'];
var cats={
'Stellenwerttafel':[
 function(){var xs=[1,2,2,3].map(function(p){return rndDec(p)});xs[r(0,3)]=Math.round((r(100,999)+r(1,999)/1000)*1000)/1000;
  return {q:'Zeichne eine Stellenwerttafel (H, Z, E, z, h, t) ins Heft und trage ein. Schreibe die Zahlen auch in Worten.'+list(xs.map(function(x){return de(x)})),
   help:ol(['Die Einer stehen direkt <b>vor</b> dem Komma.','Nach dem Komma: 1. Stelle Zehntel (z), 2. Stelle Hundertstel (h), 3. Stelle Tausendstel (t).','In Worten sprichst du die Ziffern nach dem Komma <b>einzeln</b>: 2,45 = „zwei Komma vier fünf“.']),
   sol:list(xs.map(function(x){var s=de(x),p=s.split(',');return s+': '+p[0].split('').map(function(d,i,a){return 'HZE'[3-a.length+i]+' = '+d}).join(', ')+', '+p[1].split('').map(function(d,i){return 'zht'[i]+' = '+d}).join(', ')}))}},
 function(){var x=rndDec(3),s=de(x,3),p=s.split(','),i=r(0,2),d=p[1][i];
  var y=rndDec(3),t=de(y,3),q=t.split(',');
  return {q:'a) In welcher Stelle steht die Ziffer <b>'+d+'</b> in <b>'+s+'</b>? (Die Ziffer ist die '+(i+1)+'. nach dem Komma.)<br>b) Schreibe die Zahl: '+q[0]+' Einer, '+q[1][0]+' Zehntel, '+q[1][1]+' Hundertstel, '+q[1][2]+' Tausendstel.',
   help:ul(['1. Stelle nach dem Komma = Zehntel, 2. = Hundertstel, 3. = Tausendstel.','Bei b) schreibst du die Ziffern der Reihe nach hinter das Komma.']),
   sol:'<p>a) <b>'+NAMES[i]+'</b></p><p>b) <b>'+t+'</b></p>'}}
],
'Dezimalzahl → Bruch':[
 function(){var xs=[r(1,9)/10,r(11,99)/100,r(1,9)/100,r(101,999)/1000,r(1,9)/1000,r(1,9)+r(1,9)/10];
  return {q:'Schreibe als Bruch.'+list(xs.map(function(x){return de(x)})),
   help:ol(['Zähle die Stellen nach dem Komma.','1 Stelle → Nenner 10, 2 Stellen → 100, 3 Stellen → 1000.','Die Ziffern nach dem Komma (ohne Nullen vorne) sind der Zähler. Bei Zahlen über 1: gemischte Zahl.']),
   sol:list(xs.map(function(x){var s=de(x),p=s.split(','),n=Math.pow(10,p[1].length),z=+p[1];return s+' = '+(+p[0]?p[0]:'')+'<b>'+F(z,n)+'</b>'}))}},
 function(){var xs=[r(1,9)*10+5,r(1,19)*5,r(1,3)*25,r(1,9)*2].map(function(z){return z/100});
  return {q:'Schreibe als Bruch und <b>kürze</b> so weit wie möglich.'+list(xs.map(function(x){return de(x)})),
   help:ol(['Schreibe zuerst mit Nenner 10, 100 oder 1000.','Suche eine Zahl, durch die du Zähler und Nenner teilen kannst.','Teile so lange, bis es nicht mehr geht.']),
   sol:list(xs.map(function(x){var z=Math.round(x*100),q=red(z,100);return de(x)+' = '+F(z,100)+' = <b>'+F(q[0],q[1])+'</b>'}))}}
],
'Bruch → Dezimalzahl':[
 function(){var it=shuffle([[r(1,9),10],[r(11,99),100],[r(1,9),100],[r(101,999),1000],[r(11,99),1000],[r(1,9),1000]]);
  return {q:'Schreibe als Dezimalzahl.'+list(it.map(function(f){return F(f[0],f[1])})),
   help:ol(['Nenner 10 → 1 Stelle, 100 → 2 Stellen, 1000 → 3 Stellen nach dem Komma.','Ist der Zähler zu kurz, fülle vorne mit Nullen auf: '+F(7,100)+' = 0,07.']),
   sol:list(it.map(function(f){return F(f[0],f[1])+' = <b>'+de(f[0]/f[1])+'</b>'}))}},
 function(){var it=[[r(1,9),r(1,9),10],[r(1,9),r(1,99),100],[r(1,20),r(1,99),1000]];
  return {q:'Schreibe als Dezimalzahl.'+list(it.map(function(f){return f[0]+F(f[1],f[2])})),
   help:ul(['Die ganze Zahl steht vor dem Komma.','Den Bruch schreibst du hinter das Komma – mit so vielen Stellen, wie der Nenner Nullen hat.']),
   sol:list(it.map(function(f){return f[0]+F(f[1],f[2])+' = <b>'+de(f[0]+f[1]/f[2])+'</b>'}))}},
 function(){var xs=shuffle([r(0,9)+','+r(1,9)+'0',r(0,9)+','+r(1,9)+r(1,9)+'0',r(0,9)+',0'+r(1,9)+'0',r(0,9)+',0'+r(1,9),r(0,9)+','+r(1,9)+'00']);
  return {q:'Lass überflüssige Nullen weg. Achtung: Nicht jede Null darf weg!'+list(xs),
   help:ul(['Nullen <b>am Ende</b> (hinter dem Komma) dürfen weg: 0,50 = 0,5.','Nullen <b>zwischen</b> Ziffern bleiben: 4,05 bleibt 4,05.']),
   sol:list(xs.map(function(s){var t=s.replace(/0+$/,'');return s+(t===s?' <b>bleibt so</b>':' = <b>'+t+'</b>')}))}},
 function(){var D=shuffle([[2,5,10],[5,2,10],[4,25,100],[20,5,100],[25,4,100],[50,2,100]]).slice(0,5),it=D.map(function(d){var z;do{z=r(1,d[0]-1)}while(d[0]>5&&gcd(z,d[0])>1&&d[0]!==20);return [z,d[0],d[1],d[2]]});
  return {q:'Schreibe als Dezimalzahl. Erweitere zuerst auf den Nenner 10 oder 100.'+list(it.map(function(f){return F(f[0],f[1])})),
   help:ol(['Überlege: Mit welcher Zahl kommst du vom Nenner auf 10 oder 100? (2 · 5 = 10, 4 · 25 = 100, 20 · 5 = 100)','Erweitere: Zähler und Nenner mit derselben Zahl malnehmen.','Schreibe dann als Dezimalzahl: '+F(7,20)+' = '+F(35,100)+' = 0,35.']),
   sol:list(it.map(function(f){return F(f[0],f[1])+' = '+F(f[0]*f[2],f[1]*f[2])+' = <b>'+de(f[0]/f[1])+'</b>'}))}}
],
'Größen mit Komma':[
 function(){var it=[['m','cm',r(1,9),r(1,99),100],['m','cm',r(1,9),r(1,9),100],['m','mm',r(1,12),r(1,9),1000],['kg','g',r(1,5),r(1,999),1000],['€','ct',r(1,20),r(1,99),100]];
  return {q:'Schreibe mit Komma in der größeren Einheit.'+list(it.map(function(a){return a[2]+' '+a[0]+' '+a[3]+' '+a[1]})),
   help:ul(['1 cm = '+F(1,100)+' m und 1 ct = '+F(1,100)+' € → zwei Stellen nach dem Komma.','1 mm = '+F(1,1000)+' m und 1 g = '+F(1,1000)+' kg → drei Stellen nach dem Komma.','Fülle mit Nullen auf: 3 m 5 cm = 3,05 m.']),
   sol:list(it.map(function(a){var p=a[4]===100?2:3;return a[2]+' '+a[0]+' '+a[3]+' '+a[1]+' = <b>'+de(a[2]+a[3]/a[4],p).replace(/,?0+$/,function(m){return a[0]==='€'?m:''})+' '+a[0]+'</b>'}))}}
],
'Vergleichen und ordnen':[
 function(){var ps=[];for(var i=0;i<6;i++){var g=r(0,9),a=g+r(1,9)/10,b;var k=r(0,2);if(k===0)b=g+r(1,99)/100;else if(k===1)b=a+(Math.random()<.5?0.01:-0.01)*r(1,5);else b=Math.round((g+r(1,9)/100)*100)/100;b=Math.round(b*100)/100;if(Math.abs(a-b)<1e-9)b+=0.01;ps.push(Math.random()<.5?[a,b]:[b,a])}
  return {q:'Setze &lt;, &gt; oder = ein.'+list(ps.map(function(p){return de(p[0])+' ☐ '+de(p[1])})),
   help:ol(['Schreibe Komma unter Komma.','Fülle mit Nullen auf, bis beide gleich viele Stellen haben.','Vergleiche von <b>links</b> Stelle für Stelle. Der erste Unterschied entscheidet.']),
   sol:list(ps.map(function(p){return de(p[0])+' <b>'+(p[0]<p[1]?'&lt;':p[0]>p[1]?'&gt;':'=')+'</b> '+de(p[1])}))}},
 function(){var g=r(0,5),set=[];while(set.length<5){var p=r(1,3),x=Math.round((g+r(1,Math.pow(10,p)-1)/Math.pow(10,p))*1000)/1000;if(set.indexOf(x)<0)set.push(x)}
  var g2=r(0,3),set2=[];while(set2.length<4){var y=Math.round((g2+r(1,99)/100)*100)/100;if(set2.indexOf(y)<0)set2.push(y)}
  return {q:'Ordne der Größe nach. Beginne mit der kleinsten Zahl.<br>a) '+set.map(function(x){return de(x)}).join(' · ')+'<br>b) '+set2.map(function(x){return de(x)}).join(' · '),
   help:ol(['Schreibe alle Zahlen Komma unter Komma untereinander.','Fülle mit Nullen auf.','Vergleiche erst die Zehntel, dann die Hundertstel, dann die Tausendstel.']),
   sol:'<p>a) <b>'+set.slice().sort(function(a,b){return a-b}).map(function(x){return de(x)}).join(' &lt; ')+'</b></p><p>b) <b>'+set2.slice().sort(function(a,b){return a-b}).map(function(x){return de(x)}).join(' &lt; ')+'</b></p>'}},
 function(){var it=[];for(var i=0;i<3;i++){var d=r(0,8),g=r(0,9),p=r(1,2);it.push([g+d/Math.pow(10,p),g+(d+1)/Math.pow(10,p),p])}
  return {q:'Finde je <b>zwei</b> Zahlen, die dazwischen liegen.'+list(it.map(function(a){return de(a[0],a[2])+' und '+de(a[1],a[2])})),
   help:ul(['Hänge an beide Zahlen eine 0 an. Dann siehst du Zahlen dazwischen.','Beispiel: 0,3 und 0,4 → 0,30 und 0,40 → 0,31; 0,35; …']),
   sol:list(it.map(function(a){var e=Math.pow(10,-(a[2]+1));return 'z. B. <b>'+de(a[0]+e,a[2]+1)+'</b> und <b>'+de(a[0]+5*e,a[2]+1)+'</b>'}))+'<p class="tr-note">Es gibt viele richtige Lösungen.</p>'}}
],
'Zahlenstrahl':[
 function(){var hund=Math.random()<.5,step=hund?0.01:0.1,lo=hund?r(1,9)+r(0,9)/10:r(0,9),ks=shuffle([1,2,3,4,6,7,8,9]).slice(0,3).sort(function(a,b){return a-b});
  var ins=[r(1,9),r(1,9)].map(function(k){return lo+k*step+(hund?0.005:0.05)*(Math.random()<.5?1:0)});
  return {fig:line(lo,step,ks),q:'Lies die Zahlen bei A, B und C ab. Zeichne den Zahlenstrahl ins Heft und trage auch <b>'+ins.map(function(x){return de(x,hund?3:2).replace(/0+$/,'').replace(/,$/,'')}).join('</b> und <b>')+'</b> ein.',
   help:ol(['Rechne: Abstand von '+de(lo)+' bis '+de(lo+10*step)+' ist '+de(10*step)+'. Er ist in 10 Teile geteilt.','Ein Teilstrich ist also <b>'+de(step)+'</b>.','Zähle von '+de(lo)+' aus die Teilstriche bis zum Pfeil. Zahlen mit einer Stelle mehr liegen genau in der Mitte zwischen zwei Strichen.']),
   sol:'<p>'+ks.map(function(k,j){return 'ABC'[j]+' = <b>'+de(lo+k*step)+'</b>'}).join(' · ')+'</p><p>'+ins.map(function(x){var k=(x-lo)/step;return de(x,hund?3:2).replace(/0+$/,'').replace(/,$/,'')+' liegt '+(Math.abs(k-Math.round(k))<1e-6?'auf dem '+Math.round(k)+'. Teilstrich':'in der Mitte zwischen dem '+Math.floor(k)+'. und '+(Math.floor(k)+1)+'. Teilstrich')}).join('; ')+'.</p>'}}
],
'Runden':[
 function(){var xs=[rndDec(2),rndDec(2),rndDec(3),Math.round((r(0,9)+0.9+r(5,9)/100)*100)/100];
  return {q:'Runde auf <b>Zehntel</b> und auf <b>Einer</b>.'+list(xs.map(function(x){return de(x)})),
   help:ol(['Unterstreiche die Rundungsstelle.','Schau auf die Ziffer <b>direkt dahinter</b>: 0–4 abrunden, 5–9 aufrunden.','Achtung: 9 + 1 = 10 → es geht eine Stelle weiter nach vorne (9,96 ≈ 10,0).']),
   sol:list(xs.map(function(x){return de(x)+': Zehntel ≈ <b>'+de(Math.round(x*10+1e-9)/10,1)+'</b> · Einer ≈ <b>'+Math.round(x+1e-9)+'</b>'}))}},
 function(){var xs=[rndDec(3),rndDec(3),Math.round((r(0,9)+0.99+r(5,9)/1000)*1000)/1000];
  return {q:'Runde auf <b>Hundertstel</b>.'+list(xs.map(function(x){return de(x)})),
   help:ul(['Hundertstel = 2. Stelle nach dem Komma. Schau auf die 3. Stelle.','Beim Aufrunden einer 9 entsteht 10: dann wird auch die Stelle davor größer.']),
   sol:list(xs.map(function(x){return de(x)+' ≈ <b>'+de(Math.round(x*100+1e-9)/100,2)+'</b>'}))}},
 function(){var e=[r(10,49)/100,r(51,99)/100,r(1,4)/10+r(1,9)/100],t=[r(0,20)+r(1000,9999)/10000,r(0,9)+r(10000,99999)/100000,Math.round((r(1,9)+0.999+r(5,9)/10000)*10000)/10000];
  return {q:'a) Runde auf <b>Einer</b>: '+e.map(function(x){return de(x)}).join(' · ')+'<br>b) Runde auf <b>Tausendstel</b>: '+t.map(function(x){return de(x)}).join(' · '),
   help:ul(['Bei a) schau auf die Zehntel. Ist sie 0–4, wird auf <b>0</b> abgerundet: 0,37 ≈ 0.','Tausendstel = 3. Stelle nach dem Komma. Schau auf die 4. Stelle.','<b>=</b> heißt „genau gleich“, <b>≈</b> heißt „ungefähr gleich“ (gerundet).']),
   sol:'<p>a) '+e.map(function(x){return de(x)+' ≈ <b>'+Math.round(x+1e-9)+'</b>'}).join(' · ')+'</p><p>b) '+t.map(function(x){return de(x)+' ≈ <b>'+de(Math.round(x*1000+1e-9)/1000,3)+'</b>'}).join(' · ')+'</p>'}},
 function(){var a=r(1,9)+r(100,999)/1000,b=r(5,40)+r(1,99)/100;
  return {q:'Runde sinnvoll.<br>a) '+de(a,3)+' m auf ganze Zentimeter<br>b) '+de(b,2)+' € auf ganze Euro',
   help:ul(['1 cm ist ein Hundertstel Meter → auf Hundertstel runden.','Ganze Euro → auf Einer runden.']),
   sol:'<p>a) <b>'+de(Math.round(a*100+1e-9)/100,2)+' m</b></p><p>b) <b>'+Math.round(b+1e-9)+' €</b></p>'}}
],
'Brüche: gleicher Nenner':[
 function(){var it=[];for(var i=0;i<4;i++){var n=pick([5,6,7,8,9,10,12]),a=r(1,n-1),b=r(1,n-1),op=i%2?'−':'+';if(op==='−'&&a<b){var t=a;a=b;b=t}if(op==='−'&&a===b)a=Math.min(n-1,a+1),b=Math.max(1,b-1);it.push([a,b,n,op])}
  return {q:'Rechne. Kürze das Ergebnis, wenn es geht. Schreibe Ergebnisse über 1 als gemischte Zahl.'+list(it.map(function(f){return F(f[0],f[2])+' '+f[3]+' '+F(f[1],f[2])})),
   help:ol(['Der Nenner ist gleich: Er <b>bleibt</b>.','Rechne nur mit den Zählern.','Kürze am Ende. Ist der Zähler größer als der Nenner: gemischte Zahl.']),
   sol:list(it.map(function(f){var z=f[3]==='+'?f[0]+f[1]:f[0]-f[1];var q=red(z,f[2]);return F(f[0],f[2])+' '+f[3]+' '+F(f[1],f[2])+' = '+F(z,f[2])+(q[1]!==f[2]||z>f[2]?' = <b>'+mixed(z,f[2])+'</b>':'')+(q[1]===f[2]&&z<=f[2]?'':'')}))}}
],
'Brüche: verschiedene Nenner':[
 function(){var P=[[2,4],[2,6],[3,6],[4,8],[2,8],[3,9],[5,10],[2,10],[4,12],[3,12],[6,12]],it=[];
  for(var i=0;i<4;i++){var p=pick(P),n1=p[0],n2=p[1],a=r(1,n1-1),b=r(1,n2-1),op=i%2?'−':'+';if(Math.random()<.5){var t=n1;n1=n2;n2=t;t=a;a=b;b=t}
   if(op==='−'&&a/n1<=b/n2){var t2=n1;n1=n2;n2=t2;t2=a;a=b;b=t2}if(op==='−'&&a/n1===b/n2){op='+'}it.push([a,n1,b,n2,op])}
  return {q:'Mache die Brüche gleichnamig. Rechne dann und kürze.'+list(it.map(function(f){return F(f[0],f[1])+' '+f[4]+' '+F(f[2],f[3])})),
   help:ol(['Ein Nenner ist ein Vielfaches des anderen. Erweitere den Bruch mit dem <b>kleineren</b> Nenner.','Dann Zähler rechnen, Nenner bleibt.','Am Ende kürzen.']),
   sol:list(it.map(function(f){var N=lcm(f[1],f[3]),A=f[0]*N/f[1],B=f[2]*N/f[3],Z=f[4]==='+'?A+B:A-B;return F(f[0],f[1])+' '+f[4]+' '+F(f[2],f[3])+' = '+F(A,N)+' '+f[4]+' '+F(B,N)+' = '+F(Z,N)+(red(Z,N)[1]!==N||Z>N?' = <b>'+mixed(Z,N)+'</b>':'')}))}},
 function(){var P=[[2,3],[3,4],[2,5],[4,5],[3,5],[4,6],[6,8],[3,8],[4,10]],it=[];
  for(var i=0;i<3;i++){var p=pick(P),n1=p[0],n2=p[1],a=r(1,n1-1),b=r(1,n2-1),op=pick(['+','−']);if(op==='−'&&a/n1<=b/n2){var t=n1;n1=n2;n2=t;t=a;a=b;b=t}if(op==='−'&&a/n1===b/n2)op='+';it.push([a,n1,b,n2,op])}
  return {q:'Beide Brüche musst du erweitern. Rechne und kürze.'+list(it.map(function(f){return F(f[0],f[1])+' '+f[4]+' '+F(f[2],f[3])})),
   help:ol(['Suche den kleinsten gemeinsamen Nenner: Gehe die Vielfachen des größeren Nenners durch, bis der kleinere hineinpasst.','Erweitere beide Brüche auf diesen Nenner.','Rechne und kürze.']),
   sol:list(it.map(function(f){var N=lcm(f[1],f[3]),A=f[0]*N/f[1],B=f[2]*N/f[3],Z=f[4]==='+'?A+B:A-B;return F(f[0],f[1])+' '+f[4]+' '+F(f[2],f[3])+' = '+F(A,N)+' '+f[4]+' '+F(B,N)+' = '+F(Z,N)+(red(Z,N)[1]!==N||Z>N?' = <b>'+mixed(Z,N)+'</b>':'')}))}}
],
'Brüche: Sachaufgaben':[
 function(){var S=[
  function(){var a=pick([[1,4],[1,2],[3,8]]),b=pick([[1,8],[1,4],[3,8]]);return ['Lea trinkt '+F(a[0],a[1])+' l Saft, Ben trinkt '+F(b[0],b[1])+' l. Wie viel trinken beide zusammen?',[a,b,'+'],'l']},
  function(){var a=pick([[3,4],[5,6],[7,8]]),b=pick([[1,4],[1,3],[1,2]]);if(a[0]/a[1]<=b[0]/b[1])b=[1,8];return ['Von einer Pizza ist noch '+F(a[0],a[1])+' übrig. Tom isst '+F(b[0],b[1])+' der ganzen Pizza. Wie viel bleibt?',[a,b,'−'],'']},
  function(){var a=pick([[9,10],[4,5],[7,10]]),b=pick([[2,5],[3,10],[1,2]]);if(a[0]/a[1]<=b[0]/b[1])b=[1,10];return ['Ein Band ist '+F(a[0],a[1])+' m lang. Mia schneidet '+F(b[0],b[1])+' m ab. Wie lang ist der Rest?',[a,b,'−'],'m']},
  function(){var a=pick([[1,2],[1,3],[1,4]]),b=pick([[1,4],[1,6],[1,8]]);return ['Für einen Kuchen braucht man '+F(a[0],a[1])+' kg Mehl und '+F(b[0],b[1])+' kg Zucker. Wie viel ist das zusammen?',[a,b,'+'],'kg']}];
  var t=pick(S)(),f=t[1],N=lcm(f[0][1],f[1][1]),A=f[0][0]*N/f[0][1],B=f[1][0]*N/f[1][1],Z=f[2]==='+'?A+B:A-B;
  return {q:t[0]+' Schreibe Rechnung und Antwortsatz.',
   help:ol(['Plus oder minus? „zusammen“ → plus, „bleibt / Rest“ → minus.','Mache die Brüche gleichnamig: Nenner '+N+'.','Rechne, kürze und schreibe einen Antwortsatz mit Einheit.']),
   sol:'<p>'+F(f[0][0],f[0][1])+' '+f[2]+' '+F(f[1][0],f[1][1])+' = '+F(A,N)+' '+f[2]+' '+F(B,N)+' = '+F(Z,N)+(red(Z,N)[1]!==N||Z>N?' = '+mixed(Z,N):'')+'</p><p>Antwort: Es sind <b>'+mixed(Z,N)+(t[2]?' '+t[2]:'')+'</b>'+(t[2]?'':' der Pizza')+'.</p>'}}
]};

/* ---------- Oberfläche ---------- */
var GROUPS=[['Thema 1',['Stellenwerttafel','Dezimalzahl → Bruch','Bruch → Dezimalzahl','Größen mit Komma']],['Thema 2',['Vergleichen und ordnen','Zahlenstrahl','Runden']],['Brüche',['Brüche: gleicher Nenner','Brüche: verschiedene Nenner','Brüche: Sachaufgaben']]];
var names=Object.keys(cats),KEY='trainer-count-dz-w',cur='alle',count=0,task=null;
try{count=+localStorage.getItem(KEY)||0}catch(e){}
function gen(){var c=cur==='alle'?pick(names):cur;return {cat:c,t:pick(cats[c])()}}
function chip(n,l){return '<button type="button" data-c="'+n+'" aria-pressed="'+(cur===n)+'">'+(l||n)+'</button>'}
function render(){var t=task.t;
 var chips='<div class="tr-chips" role="group" aria-label="Aufgabenart">'+chip('alle','Gemischt')+'</div>'+GROUPS.map(function(g){return '<div class="tr-grp"><span>'+g[0]+'</span><div class="tr-chips" role="group" aria-label="'+g[0]+'">'+g[1].map(function(n){return chip(n,n.replace('Brüche: ',''))}).join('')+'</div></div>'}).join('');
 root.innerHTML=chips+'<div class="tr-card"><div class="tr-top"><span>'+task.cat+' · im Heft bearbeiten</span><span>'+(count?'Geschafft: '+count:'')+'</span></div>'
  +(t.fig||'')+'<div class="tr-q">'+t.q+'</div>'
  +'<details class="tr-det help"><summary>Hilfe</summary><div>'+t.help+'</div></details>'
  +'<details class="tr-det sol"><summary>Musterlösung</summary><div>'+t.sol+'</div></details>'
  +'<div class="tr-nav"><button type="button" class="tr-btn" id="tr-next">Geschafft – nächste Aufgabe</button><button type="button" class="tr-btn alt" id="tr-skip">Andere Aufgabe</button></div></div>';
 root.querySelectorAll('.tr-chips button').forEach(function(b){b.onclick=function(){cur=b.getAttribute('data-c');task=gen();render()}});
 root.querySelector('#tr-next').onclick=function(){count++;try{localStorage.setItem(KEY,count)}catch(e){}task=gen();render();root.scrollIntoView({block:'start',behavior:'smooth'})};
 root.querySelector('#tr-skip').onclick=function(){task=gen();render()};
}
window.__trainerCats=cats;
task=gen();render();
})();
