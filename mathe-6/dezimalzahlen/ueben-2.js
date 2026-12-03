/* Üben – Thema 2: Dezimalzahlen vergleichen und runden */
(function(){
function r(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function F(z,n){return '<span class="fr2"><span>'+z+'</span><span>'+n+'</span></span>'}
/* Zahl als Text mit Komma, p Nachkommastellen (Nullen am Ende bleiben, wenn keep) */
function fmt(x,p,keep){var s=x.toFixed(p);if(!keep&&s.indexOf('.')>0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')}
function num(s){return Number(String(s).replace(',','.'))}
function eq(s,x){return s!=null&&s!==''&&!/,$/.test(s)&&Math.abs(num(s)-x)<1e-9}
function rnd(x,p){var f=Math.pow(10,p);return Math.round(x*f+1e-9)/f}
var SIGN=['&lt;','=','&gt;'];
function cmpTask(a,b,as,bs,tips){var c=a<b-1e-12?0:Math.abs(a-b)<1e-12?1:2;
 return{q:'Setze das richtige Zeichen ein.',form:null,pic:null,mcq:'<span class="big">'+as+' &nbsp;?&nbsp; '+bs+'</span>',mc:{opts:SIGN,ok:c},tips:tips.concat([as+' <b>'+SIGN[c]+'</b> '+bs])}}
function fix(t){if(t.mcq){t.q=t.q+'<br>'+t.mcq;delete t.mcq}return t}
/* Zahlenstrahl mit 10 Teilen; Pfeil an Position k (0..10) */
function line(lo,hi,k,lbl){var W=520,x0=30,x1=W-40,y=52,d=(x1-x0)/10,s='<svg viewBox="0 0 '+W+' 92" width="'+W+'" role="img" aria-label="Zahlenstrahl von '+lo+' bis '+hi+' mit Pfeil">';
 s+='<line x1="'+(x0-14)+'" y1="'+y+'" x2="'+(x1+18)+'" y2="'+y+'" stroke="#16192B" stroke-width="2.5"/><path d="M'+(x1+18)+' '+(y-7)+'l11 7l-11 7z" fill="#16192B"/>';
 for(var i=0;i<=10;i++){var hh=(i===0||i===10||i===5)?13:7;s+='<line x1="'+(x0+i*d)+'" y1="'+(y-hh)+'" x2="'+(x0+i*d)+'" y2="'+(y+hh)+'" stroke="#16192B" stroke-width="'+(hh>7?2.5:1.6)+'"/>'}
 (lbl||[[0,lo],[10,hi]]).forEach(function(l){s+='<text x="'+(x0+l[0]*d)+'" y="'+(y+34)+'" text-anchor="middle" font-size="19" font-family="system-ui,sans-serif" fill="#16192B">'+l[1]+'</text>'});
 var X=x0+k*d;s+='<path d="M'+X+' '+(y-11)+'l-8 -15h16z" fill="#6D3FE8"/><text x="'+X+'" y="'+(y-31)+'" text-anchor="middle" font-size="18" font-weight="700" font-family="system-ui,sans-serif" fill="#6D3FE8">?</text>';
 return s+'</svg>'}

/* ---------- GELB ---------- */
var gelb=[
function(){var a=r(0,9),b=r(0,9);while(b===a)b=r(0,9);var g=r(0,5);var A=g+a/10,B=g+b/10;
 return fix(cmpTask(A,B,fmt(A,1,1),fmt(B,1,1),['Die Zahlen vor dem Komma sind gleich. Schau auf die Ziffer nach dem Komma.','Vergleiche '+a+' und '+b+'.']))},
function(){var a=r(1,9),b=r(1,9);while(b===a)b=r(1,9);var A=r(0,4)+a/10,B=A+(b-a)/10;if(B<0)B=-B;var o=shuffle([fmt(A,1,1),fmt(B,1,1)]),big=A>B?fmt(A,1,1):fmt(B,1,1);
 return{q:'Welche Zahl ist <b>größer</b>?',mc:{opts:o,ok:o.indexOf(big)},tips:['Vergleiche zuerst die Zahlen vor dem Komma.','Sind sie gleich, vergleiche die Ziffer nach dem Komma.','<b>'+big+'</b> ist größer.']}},
function(){var k=r(1,9);return{q:'Welche Zahl zeigt der Pfeil?',pic:line('0','1',k),form:[{n:'a'}],check:function(v){return eq(v.a,k/10)},
 tips:['Zwischen 0 und 1 sind 10 gleich große Teile. Ein Teil ist 0,1.','Zähle die Teile von 0 bis zum Pfeil.','Der Pfeil zeigt auf <b>0,'+k+'</b>.']}},
function(){var g=r(0,19),d=r(1,9),x=g+d/10,res=d>=5?g+1:g;return{q:'Runde auf <b>Ganze</b>.',form:['<span class="big">'+fmt(x,1)+'</span>','≈',{n:'a'}],check:function(v){return eq(v.a,res)},
 tips:['Schau auf die Ziffer <b>nach</b> dem Komma: '+d+'.','0, 1, 2, 3, 4: abrunden. 5, 6, 7, 8, 9: aufrunden.',fmt(x,1)+' ≈ <b>'+res+'</b>']}},
function(){var g=r(0,5),ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3),o=ds.map(function(d){return fmt(g+d/10,1,1)}),m=Math.min.apply(null,ds);
 return{q:'Welche Zahl ist die <b>kleinste</b>?',mc:{opts:o,ok:ds.indexOf(m)},tips:['Vor dem Komma steht überall '+g+'.','Vergleiche die Ziffern nach dem Komma.','Die kleinste Zahl ist <b>'+fmt(g+m/10,1,1)+'</b>.']}},
function(){var g=r(0,9),d=r(1,9),x=g+d/10,b=Math.random()<.5;var A=fmt(x,1,1),B=b?A+'0':fmt(g+(d===9?8:d+1)/10,1,1);
 return fix(cmpTask(x,num(B),A,B,['Hänge eine Null an, damit beide gleich viele Stellen haben.','Eine Null am Ende ändert den Wert nicht.']))}
];

/* ---------- ORANGE ---------- */
var orange=[
function(){var g=r(0,9),a=r(1,9),b=r(0,9),c=r(1,9),A=g+a/10,B=g+(a*10+(Math.random()<.5?c:-c))/100;if(B<=g)B=g+c/100;
 var as=fmt(A,1,1),bs=fmt(B,2,1);if(Math.random()<.5){var t=A;A=B;B=t;t=as;as=bs;bs=t}
 return fix(cmpTask(A,B,as,bs,['Schreibe Komma unter Komma. Fülle die kürzere Zahl mit einer 0 auf.','Vergleiche von links Stelle für Stelle. Der erste Unterschied entscheidet.']))},
function(){var g=r(0,9),a=r(0,9),b=r(1,9);var A=g+a/100,B=g+b/10;var as=fmt(A,2,1),bs=fmt(B,1,1);if(Math.random()<.5){var t=A;A=B;B=t;t=as;as=bs;bs=t}
 return fix(cmpTask(A,B,as,bs,['Achtung: Mehr Ziffern heißt nicht größer!','Vergleiche zuerst die Zehntel (erste Stelle nach dem Komma).']))},
function(){var g=r(0,5),xs=[];while(xs.length<4){var p=r(1,3),x=g+r(1,Math.pow(10,p)-1)/Math.pow(10,p);x=Math.round(x*1000)/1000;if(xs.indexOf(x)<0)xs.push(x)}
 var big=Math.random()<.5,t=big?Math.max.apply(null,xs):Math.min.apply(null,xs),o=xs.map(function(x){return fmt(x,3)});
 return{q:'Welche Zahl ist die <b>'+(big?'größte':'kleinste')+'</b>?',mc:{opts:o,ok:xs.indexOf(t)},tips:['Schreibe die Zahlen Komma unter Komma.','Vergleiche zuerst die Zehntel, dann die Hundertstel, dann die Tausendstel.','Die '+(big?'größte':'kleinste')+' Zahl ist <b>'+fmt(t,3)+'</b>.']}},
function(){var g=r(0,9),d=r(0,8),lo=g+d/10,hi=g+(d+1)/10;return{q:'Finde eine Zahl, die <b>dazwischen</b> liegt.',form:['<span class="big">'+fmt(lo,1,1)+' &lt;</span>',{n:'a'},'<span class="big">&lt; '+fmt(hi,1,1)+'</span>'],
 check:function(v){var x=num(v.a);return !/,$/.test(v.a)&&x>lo+1e-9&&x<hi-1e-9},
 tips:['Hänge an beide Zahlen eine 0 an: '+fmt(lo,2,1)+' und '+fmt(hi,2,1)+'.','Jetzt siehst du Zahlen dazwischen: '+fmt(lo,2,1).slice(0,-1)+'1, '+fmt(lo,2,1).slice(0,-1)+'2, …','Zum Beispiel <b>'+fmt(lo+0.05,2,1)+'</b> (es gibt viele Lösungen).']}},
function(){var g=r(1,8),k=r(1,9);if(k===5)k=4;return{q:'Welche Zahl zeigt der Pfeil?',pic:line(String(g),String(g+1),k,[[0,g],[5,fmt(g+0.5,1,1)],[10,g+1]]),form:[{n:'a'}],check:function(v){return eq(v.a,g+k/10)},
 tips:['Zwischen '+g+' und '+(g+1)+' sind 10 Teile. Ein Teil ist 0,1.','Zähle von '+g+' aus die Teile bis zum Pfeil: '+k+'.','Der Pfeil zeigt auf <b>'+fmt(g+k/10,1,1)+'</b>.']}},
function(){var x=r(1,999)/100+r(0,12);x=Math.round(x*100)/100;if(Math.round(x*100)%10===0)x+=0.01;var res=rnd(x,1),s=fmt(x,2,1),d=s.slice(-1);
 return{q:'Runde auf <b>Zehntel</b>.',form:['<span class="big">'+s+'</span>','≈',{n:'a'}],check:function(v){return eq(v.a,res)&&v.a.split(',')[1]&&v.a.split(',')[1].length===1},
 tips:['Die Rundungsstelle ist die erste Stelle nach dem Komma. Schau auf die Ziffer dahinter: '+d+'.',+d>=5?d+' heißt aufrunden: Die Zehntel-Ziffer wird um 1 größer.':d+' heißt abrunden: Die Zehntel-Ziffer bleibt.',s+' ≈ <b>'+fmt(res,1,1)+'</b>']}},
function(){var g=r(0,30),p=r(1,2),x=g+r(1,Math.pow(10,p)-1)/Math.pow(10,p);x=Math.round(x*100)/100;var res=Math.round(x),s=fmt(x,p,1);
 return{q:'Runde auf <b>Einer</b> (ganze Zahl).',form:['<span class="big">'+s+'</span>','≈',{n:'a'}],check:function(v){return eq(v.a,res)},
 tips:['Schau auf die erste Ziffer <b>nach</b> dem Komma.','0–4: abrunden. 5–9: aufrunden.',s+' ≈ <b>'+res+'</b>']}}
];

/* ---------- PINK ---------- */
var FR=[[1,2,'0,5'],[1,4,'0,25'],[3,4,'0,75'],[1,5,'0,2'],[2,5,'0,4'],[3,5,'0,6'],[4,5,'0,8'],[3,10,'0,3'],[7,10,'0,7'],[1,20,'0,05'],[1,8,'0,125']];
var pink=[
function(){var f=pick(FR),v=f[0]/f[1],d=Math.round((v+pick([-0.1,-0.05,0.05,0.1,0,-0.01,0.01]))*100)/100;if(d<=0)d=0.05;var ds=fmt(d,2); var left=Math.random()<.5;var A=left?d:v,B=left?v:d,as=left?ds:F(f[0],f[1]),bs=left?F(f[0],f[1]):ds;
 return fix(cmpTask(A,B,as,bs,['Schreibe den Bruch als Dezimalzahl: '+F(f[0],f[1])+' = '+f[2]+'.','Vergleiche jetzt '+f[2]+' mit '+ds+' Stelle für Stelle.']))},
function(){var g=r(1,9),z=r(0,9),k=r(1,9);if(k===5)k=6;var lo=g+z/10;return{q:'Welche Zahl zeigt der Pfeil?',pic:line(fmt(lo,1,1),fmt(lo+0.1,1,1),k),form:[{n:'a'}],check:function(v){return eq(v.a,lo+k/100)},
 tips:['Der Abstand von '+fmt(lo,1,1)+' bis '+fmt(lo+0.1,1,1)+' ist 0,1. Er ist in 10 Teile geteilt.','Ein Teil ist also 0,01 (ein Hundertstel).','Der Pfeil zeigt auf <b>'+fmt(lo+k/100,2,1)+'</b>.']}},
function(){var c=Math.random()<.5;var x;if(c){x=r(0,9)+r(0,9)/10+0.09+r(5,9)/1000}else{x=r(0,20)+r(1,999)/1000}x=Math.round(x*1000)/1000;if(Math.round(x*1000)%10===0)x+=0.001;
 var res=rnd(x,2),s=fmt(x,3,1),d=s.slice(-1);return{q:'Runde auf <b>Hundertstel</b>.',form:['<span class="big">'+s+'</span>','≈',{n:'a'}],check:function(v){return eq(v.a,res)},
 tips:['Die Hundertstel-Stelle ist die zweite Stelle nach dem Komma. Schau auf die Ziffer dahinter: '+d+'.',+d>=5?'Aufrunden! Steht an der Rundungsstelle eine 9, wird daraus 10 – dann geht es eine Stelle weiter nach vorne.':'Abrunden: Die Ziffern dahinter fallen weg.',s+' ≈ <b>'+fmt(res,2,1)+'</b>']}},
function(){var g=r(1,9),a=r(1,8),b=r(0,9);var bigger=Math.random()<.5;var other=g+a/10+b/100;
 /* g,■c  vs  g,ab : kleinste bzw. größte passende Ziffer */
 var c=r(0,9),ok=[];for(var d=0;d<=9;d++){var x=g+d/10+c/100;if(bigger?x>other+1e-9:x<other-1e-9)ok.push(d)}if(!ok.length)return pink[3]();
 var ans=bigger?ok[0]:ok[ok.length-1];
 return{q:'Welche Ziffer passt? Gib die '+(bigger?'<b>kleinste</b>':'<b>größte</b>')+' passende Ziffer an.<br><span class="big">'+g+',■'+c+' '+(bigger?'&gt;':'&lt;')+' '+fmt(other,2,1)+'</span>',form:['■ =',{n:'a'}],check:function(v){return v.a===String(ans)},
 tips:['Vor dem Komma steht beide Male '+g+'. Vergleiche die Zehntel: ■ und '+a+'.','Probiere Ziffern aus und vergleiche dann auch die Hundertstel: '+c+' und '+b+'.','Passend sind: '+ok.join(', ')+'. Die '+(bigger?'kleinste':'größte')+' ist <b>'+ans+'</b>.']}},
function(){var x=Math.round((r(1,9)+r(0,99)/100+r(1,9)/1000)*1000)/1000,p=pick([1,2]),right=rnd(x,p),wrong=Math.random()<.5,shown=wrong?(p===1?Math.trunc(x*10)/10:Math.trunc(x*100)/100):right;
 if(wrong&&Math.abs(shown-right)<1e-9)shown=right+(p===1?0.1:0.01);var ok=Math.abs(shown-right)<1e-9?0:1;
 return{q:'Nina rundet auf <b>'+(p===1?'Zehntel':'Hundertstel')+'</b>:<br><span class="big">'+fmt(x,3,1)+' ≈ '+fmt(shown,p,1)+'</span><br>Hat sie richtig gerundet?',mc:{opts:['richtig','falsch'],ok:ok},
 tips:['Finde die Rundungsstelle: die '+(p===1?'erste':'zweite')+' Stelle nach dem Komma.','Schau auf die Ziffer dahinter: '+fmt(x,3,1).charAt(fmt(x,3,1).indexOf(',')+p+1)+'. 0–4 abrunden, 5–9 aufrunden.','Richtig ist '+fmt(x,3,1)+' ≈ <b>'+fmt(right,p,1)+'</b>. Nina hat '+(ok?'<b>falsch</b>':'<b>richtig</b>')+' gerundet.']}},
function(){var ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4),big=Math.random()<.5,s=ds.slice().sort(function(a,b){return big?b-a:a-b}),res=s[0]+','+s.slice(1).join('');
 return{q:'Bilde aus den Kärtchen <b>'+ds.join('</b>, <b>')+'</b> und einem Komma die <b>'+(big?'größte':'kleinste')+'</b> Zahl. Vor dem Komma steht eine Ziffer.',form:[{n:'a'}],check:function(v){return v.a===res},
 tips:['Vor das Komma kommt die '+(big?'größte':'kleinste')+' Ziffer.','Danach folgen die anderen Ziffern '+(big?'absteigend':'aufsteigend')+'.','<b>'+res+'</b>']}}
];

/* ---------- Aufgaben fürs Heft ---------- */
var heft={
gelb:[
 {title:'Setze &lt; oder &gt; ein.',items:['0,3 ☐ 0,7','2,8 ☐ 2,5','1,9 ☐ 2,1','0,6 ☐ 0,4'],tip:'Erst die Zahl vor dem Komma vergleichen, dann die Ziffer nach dem Komma.',
  sol:['0,3 <b>&lt;</b> 0,7','2,8 <b>&gt;</b> 2,5','1,9 <b>&lt;</b> 2,1 (1 &lt; 2 vor dem Komma)','0,6 <b>&gt;</b> 0,4']},
 {title:'Ordne. Beginne mit der kleinsten Zahl.',items:['0,8 · 0,2 · 0,5 · 0,1','1,4 · 0,9 · 1,1 · 0,6'],
  sol:['<b>0,1 &lt; 0,2 &lt; 0,5 &lt; 0,8</b>','<b>0,6 &lt; 0,9 &lt; 1,1 &lt; 1,4</b>']},
 {title:'Zeichne einen Zahlenstrahl von 0 bis 1 (10 cm, jedes cm ein Zehntel). Trage ein.',items:['0,3','0,7','0,5','0,9'],tip:'1 cm = 0,1. Also liegt 0,3 bei 3 cm.',
  sol:['bei 3 cm','bei 7 cm','bei 5 cm (in der Mitte)','bei 9 cm']},
 {title:'Runde auf Ganze.',items:['3,2','5,8','7,5','0,4','12,6'],tip:'Ziffer nach dem Komma 0–4: abrunden, 5–9: aufrunden.',
  sol:['2 → abrunden: <b>3</b>','8 → aufrunden: <b>6</b>','5 → aufrunden: <b>8</b>','4 → abrunden: <b>0</b>','6 → aufrunden: <b>13</b>']},
 {title:'Runde die Preise auf ganze Euro.',items:['2,40 €','6,90 €','9,50 €'],sol:['<b>2 €</b>','<b>7 €</b>','<b>10 €</b>']}
],
orange:[
 {title:'Setze &lt;, &gt; oder = ein.',items:['3,4 ☐ 3,41','6,07 ☐ 6,7','0,8 ☐ 0,80','9,29 ☐ 9,3','15,03 ☐ 15,003'],tip:'Komma unter Komma schreiben und mit Nullen auffüllen.',
  sol:['3,40 <b>&lt;</b> 3,41','6,07 <b>&lt;</b> 6,70','0,8 <b>=</b> 0,80','9,29 <b>&lt;</b> 9,30','15,030 <b>&gt;</b> 15,003']},
 {title:'Ordne. Beginne mit der kleinsten Zahl.',items:['0,6 · 0,45 · 0,9 · 0,06','3,5 · 3,05 · 3,55 · 3,505'],
  sol:['<b>0,06 &lt; 0,45 &lt; 0,6 &lt; 0,9</b>','<b>3,05 &lt; 3,5 &lt; 3,505 &lt; 3,55</b>']},
 {title:'Finde je zwei Zahlen, die dazwischen liegen.',items:['0,6 und 0,7','2,3 und 2,4','4,7 und 4,71'],tip:'Hänge Nullen an: 0,60 und 0,70.',
  sol:['z. B. <b>0,62</b> und <b>0,65</b>','z. B. <b>2,31</b> und <b>2,35</b>','z. B. <b>4,701</b> und <b>4,705</b>']},
 {title:'Zeichne einen Zahlenstrahl von 2 bis 3 (10 cm). Trage ein.',items:['2,4','2,75','2,1','2,95'],tip:'1 cm = 0,1. Ein halbes cm = 0,05.',
  sol:['bei 4 cm','bei 7,5 cm','bei 1 cm','bei 9,5 cm']},
 {title:'Runde auf Zehntel und auf Einer.',items:['5,63','2,96','14,451','0,47'],tip:'Rundungsstelle unterstreichen, dann auf die Ziffer dahinter schauen.',
  sol:['Zehntel: <b>5,6</b> · Einer: <b>6</b>','Zehntel: <b>3,0</b> (9 + 1 = 10) · Einer: <b>3</b>','Zehntel: <b>14,5</b> · Einer: <b>14</b>','Zehntel: <b>0,5</b> · Einer: <b>0</b>']}
],
pink:[
 {title:'Setze &lt;, &gt; oder = ein.',items:['0,7 ☐ '+F(3,4),'0,2 ☐ '+F(1,5),F(1,10)+' ☐ 0,01','0,808 ☐ 0,88'],tip:'Brüche zuerst als Dezimalzahl schreiben.',
  sol:[F(3,4)+' = 0,75 → 0,7 <b>&lt;</b> 0,75',F(1,5)+' = 0,2 → <b>=</b>',F(1,10)+' = 0,1 → 0,1 <b>&gt;</b> 0,01','0,808 <b>&lt;</b> 0,880']},
 {title:'Ordne. Beginne mit der kleinsten Zahl.',items:['2,3 · 2,03 · 2,303 · 2,33 · 2,033','0,6 · '+F(1,4)+' · 0,65 · '+F(3,4)+' · 0,06'],
  sol:['<b>2,03 &lt; 2,033 &lt; 2,3 &lt; 2,303 &lt; 2,33</b>',F(1,4)+' = 0,25, '+F(3,4)+' = 0,75 → <b>0,06 &lt; '+F(1,4)+' &lt; 0,6 &lt; 0,65 &lt; '+F(3,4)+'</b>']},
 {title:'Welche Ziffern passen? Finde alle.',items:['4,■5 &gt; 4,76','0,7■ &lt; 0,73','2,■8 &lt; 2,21'],
  sol:['4,85 und 4,95 → <b>8, 9</b>','0,70, 0,71 und 0,72 → <b>0, 1, 2</b>','2,08 und 2,18 → <b>0, 1</b>']},
 {title:'Runde auf Hundertstel.',items:['3,456','0,723','5,996','9,995'],tip:'Aus 9 + 1 wird 10: dann geht es eine Stelle weiter nach vorne.',
  sol:['<b>3,46</b>','<b>0,72</b>','<b>6,00</b> (99 + 1 = 100)','<b>10,00</b>']},
 {title:'Runde sinnvoll und erkläre.',items:['2,368 m auf ganze cm','14,95 € auf ganze Euro','Eine Zahl wurde auf Zehntel gerundet: 4,3. Wie heißt die kleinste und die größte Zahl mit zwei Nachkommastellen?'],
  sol:['2,368 m ≈ <b>2,37 m</b> (cm = Hundertstel Meter)','<b>15 €</b>','kleinste: <b>4,25</b> · größte: <b>4,34</b>']}
]};
window.UEBEN={topic:2,gens:{gelb:gelb,orange:orange,pink:pink},heft:heft};
})();
