/* Trainer: kurze Übungsrunden je Thema (10 Aufgaben), fürs Handy gemacht */
(function(){
var root=document.getElementById('trainer-app');if(!root)return;
var N=+root.getAttribute('data-n');
var NS='http://www.w3.org/2000/svg';
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function rad(d){return d*Math.PI/180}
function deg(r){return r*180/Math.PI}
function de(x){return String(Math.round(x*10)/10).replace('.',',')}

/* ---------- SVG-Baukasten (viewBox 340 x 230, y nach unten) ---------- */
function Fig(h){this.h=h||230;this.p=[]}
Fig.prototype={
 line:function(a,b,c,w,dash){this.p.push('<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+'" y2="'+b[1].toFixed(1)+'" stroke="'+(c||'var(--ink)')+'" stroke-width="'+(w||2.4)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>');return this},
 text:function(x,y,t,c,s,extra){this.p.push('<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" fill="'+(c||'var(--ink)')+'" font-size="'+(s||15)+'" text-anchor="middle" dominant-baseline="middle" font-family="Nunito,system-ui,sans-serif" '+(extra||'')+'>'+t+'</text>');return this},
 arc:function(c,r,a0,a1,col,w,fill){ // Grad, mathematisch (gegen Uhrzeiger)
  var n=Math.max(6,Math.ceil(Math.abs(a1-a0)/5)),s='';
  for(var i=0;i<=n;i++){var a=rad(a0+(a1-a0)*i/n);s+=(i?'L':'M')+(c[0]+r*Math.cos(a)).toFixed(1)+' '+(c[1]-r*Math.sin(a)).toFixed(1)}
  if(fill)s+='L'+c[0]+' '+c[1]+'Z';
  this.p.push('<path d="'+s+'" fill="'+(fill||'none')+'" stroke="'+(col||'var(--cc)')+'" stroke-width="'+(w||2)+'"/>');return this},
 dot:function(p,c,r){this.p.push('<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(r||3.5)+'" fill="'+(c||'var(--ink)')+'"/>');return this},
 circle:function(p,r,c,w,dash){this.p.push('<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+r.toFixed(1)+'" fill="none" stroke="'+(c||'var(--cc)')+'" stroke-width="'+(w||2)+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>');return this},
 raw:function(s){this.p.push(s);return this},
 svg:function(){return '<svg viewBox="0 0 340 '+this.h+'" class="tr-fig" role="img" aria-label="Figur zur Aufgabe">'+this.p.join('')+'</svg>'}
};
function pol(o,d,l){return [o[0]+l*Math.cos(rad(d)),o[1]-l*Math.sin(rad(d))]}
function angAt(P,Q,R){var a=Math.atan2(-(Q[1]-P[1]),Q[0]-P[0]),b=Math.atan2(-(R[1]-P[1]),R[0]-P[0]);var d=Math.abs(deg(a-b))%360;return d>180?360-d:d}
function dirTo(P,Q){return deg(Math.atan2(-(Q[1]-P[1]),Q[0]-P[0]))}
/* Winkelbogen an P zwischen Q und R mit Beschriftung */
function mark(f,P,Q,R,lab,col,r){var a1=dirTo(P,Q),a2=dirTo(P,R),d=((a2-a1)%360+360)%360;if(d>180){var t=a1;a1=a2;a2=t;d=360-d}
 r=r||22;f.arc(P,r,a1,a1+d,col||'var(--cc)',2.2);if(lab){var m=rad(a1+d/2),rr=r+16+(lab.length>3?6:0);f.text(P[0]+rr*Math.cos(m),P[1]-rr*Math.sin(m)+1,lab,col||'var(--cc)',14,'font-weight="700"')}}
/* Dreieck in die Fläche einpassen */
function fit(pts,W,H,pad){W=W||340;H=H||230;pad=pad||30;var xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]});
 var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
 var s=Math.min((W-2*pad)/(x1-x0||1),(H-2*pad)/(y1-y0||1));
 return pts.map(function(p){return [pad+(p[0]-x0)*s+((W-2*pad)-(x1-x0)*s)/2, H-pad-(p[1]-y0)*s-((H-2*pad)-(y1-y0)*s)/2]})}
function triPts(al,be,rot){ // Dreieck mit Winkeln al (bei A) und be (bei B), Grundseite 1
 var c=1,b=Math.sin(rad(be))/Math.sin(rad(al+be));var A=[0,0],B=[c,0],C=[b*Math.cos(rad(al)),b*Math.sin(rad(al))];return [A,B,C]}
function labelTri(f,P,names){var cx=(P[0][0]+P[1][0]+P[2][0])/3,cy=(P[0][1]+P[1][1]+P[2][1])/3;
 for(var i=0;i<3;i++){var dx=P[i][0]-cx,dy=P[i][1]-cy,L=Math.hypot(dx,dy)||1;f.text(P[i][0]+dx/L*15,P[i][1]+dy/L*15,names[i],'var(--ink)',15,'font-style="italic"')}}
function drawTri(f,P,names){f.line(P[0],P[1]).line(P[1],P[2]).line(P[2],P[0]);labelTri(f,P,names||['A','B','C'])}

/* ---------- Aufgaben je Thema ---------- */
var G={};
/* Thema 1: Winkel messen und zeichnen */
G[1]=[
 function(){ // am Winkelmesser ablesen
  var a=rnd(2,34)*5,left=Math.random()<.5,O=[170,190],R=140,f=new Fig(220);
  f.arc(O,R,0,180,'var(--mut)',1.5,'color-mix(in srgb,var(--cc) 7%,transparent)');f.line([O[0]-R,O[1]],[O[0]+R,O[1]],'var(--mut)',1.5);
  for(var t=0;t<=180;t+=5){var L=t%10?6:(t%30?10:14),p1=pol(O,t,R),p2=pol(O,t,R-L);f.line(p1,p2,'var(--mut)',t%10?.8:1.2)}
  for(t=0;t<=180;t+=10){var q=pol(O,t,R-23),q2=pol(O,t,R-41);f.text(q[0],q[1],String(180-t),'var(--mut)',10.5);f.text(q2[0],q2[1],String(t),'var(--cc)',10.5,'font-weight="700"')}
  var d0=left?180:0,d1=left?180-a:a;f.line(O,pol(O,d0,R+8),'var(--ink)',3).line(O,pol(O,d1,R+8),'var(--ink)',3);f.dot(O,'var(--ink)',4);
  f.arc(O,30,Math.min(d0,d1),Math.max(d0,d1),'var(--cc)',2.5);
  return {fig:f.svg(),q:'Lies den Winkel ab. Wie groß ist er?',type:'num',ans:a,tol:0,unit:'°',
   why:'Ein Schenkel liegt '+(left?'links':'rechts')+' auf der 0. Also zählst du auf der Skala, die dort bei 0 beginnt: '+(left?'die äußere (graue) Skala':'die innere (farbige) Skala')+'. Der Winkel ist '+a+'°.'}},
 function(){ // Winkelart
  var a=pick([rnd(2,17)*5,90,rnd(19,35)*5,180]),f=new Fig(200),O=[170,165],r0=rnd(0,40)*(Math.random()<.5?1:-1);
  if(a===180)r0=rnd(-10,10);f.line(O,pol(O,r0,120)).line(O,pol(O,r0+a,120));f.dot(O);
  if(a===90){var u=pol(O,r0,16),v=pol(O,r0+90,16),w=pol(u,r0+90,16);f.raw('<path d="M'+u+' L'+w+' L'+v+'" fill="none" stroke="var(--cc)" stroke-width="2"/>');f.dot(pol(O,r0+45,9),'var(--cc)',2.2)}else f.arc(O,26,r0,r0+a,'var(--cc)',2.4);
  var art=a<90?'spitz':a===90?'recht':a<180?'stumpf':'gestreckt';
  return {fig:f.svg(),q:'Welche Winkelart ist das?',type:'choice',opts:['spitz','recht','stumpf','gestreckt'],ans:art,
   why:'spitz: kleiner als 90° · recht: genau 90° · stumpf: zwischen 90° und 180° · gestreckt: genau 180°. Dieser Winkel ist '+a+'° groß, also '+art+'.'}},
 function(){ // schätzen
  var a=rnd(3,34)*5,f=new Fig(200),O=[110,170],r0=rnd(-15,25);f.line(O,pol(O,r0,130)).line(O,pol(O,r0+a,130));f.dot(O);f.arc(O,26,r0,r0+a,'var(--cc)',2.4);
  var opts=[a];while(opts.length<4){var x=rnd(2,34)*5;if(opts.every(function(o){return Math.abs(o-x)>=25}))opts.push(x)}
  return {fig:f.svg(),q:'Schätze: Wie groß ist der Winkel ungefähr?',type:'choice',opts:shuffle(opts).map(function(o){return o+'°'}),ans:a+'°',
   why:'Vergleiche mit dem rechten Winkel (90°): '+(a<90?'Der Winkel ist kleiner als 90°.':'Der Winkel ist größer als 90°.')+' Richtig ist '+a+'°.'}}
];
/* Thema 2: Winkel an Geradenkreuzungen */
var GR=['α','β','γ','δ'];
function kreuz(f,O,a,len,lab,show,idx){ // Quadranten: α rechts oben, β links oben, γ links unten, δ rechts unten
 f.line(pol(O,180,len),pol(O,0,len)).line(pol(O,a+180,len*.95),pol(O,a,len*.95));
 var Q=[[0,a],[a,180],[180,180+a],[180+a,360]];
 for(var i=0;i<4;i++){var m=rad((Q[i][0]+Q[i][1])/2),hl=show[i];if(hl)f.arc(O,i%2?24:20,Q[i][0],Q[i][1],hl,2.4);
  f.text(O[0]+(hl?44:36)*Math.cos(m),O[1]-(hl?44:36)*Math.sin(m),lab[i],hl||'var(--mut)',hl?14:13,hl?'font-weight="700"':'font-style="italic"')}}
G[2]=[
 function(){ // Scheitel- und Nebenwinkel
  var a=rnd(5,16)*5+(Math.random()<.4?rnd(1,4):0),k=rnd(1,3),f=new Fig(220),O=[170,112];
  var vals=[a,180-a,a,180-a],lab=GR.map(function(n,i){return i===0?'α = '+a+'°':i===k?n+' = ?':n}),show=[ 'var(--cc)',0,0,0];show[k]='#C62828';
  kreuz(f,O,a,150,lab,show);
  var rel=k===2?'Scheitelwinkel':'Nebenwinkel';
  return {fig:f.svg(),q:'Wie groß ist '+GR[k]+'?',type:'num',ans:vals[k],unit:'°',
   why:GR[k]+' ist '+(k===2?'der Scheitelwinkel':'ein Nebenwinkel')+' von α. '+(k===2?'Scheitelwinkel sind gleich groß: '+GR[k]+' = '+a+'°.':'Nebenwinkel ergeben zusammen 180°: 180° − '+a+'° = '+(180-a)+'°.')}},
 function(){ // Parallelen: Winkel berechnen
  var a=rnd(8,15)*5,f=new Fig(230),d=48,O1=[170+d/Math.tan(rad(a)),115-d],O2=[170-d/Math.tan(rad(a)),115+d];
  f.line([20,O1[1]],[320,O1[1]]).line([20,O2[1]],[320,O2[1]]).line(pol(O2,a+180,40),pol(O1,a,40));
  f.text(330,O1[1],'g','var(--ink)',14,'font-style="italic"').text(330,O2[1],'h','var(--ink)',14,'font-style="italic"');
  var Q=[[0,a],[a,180],[180,180+a],[180+a,360]],val=[a,180-a,a,180-a];
  var gi=rnd(0,3),ti=pick([gi,(gi+2)%4,(gi+1)%4]); // Stufen-, Wechsel-(bzw. Scheitel), Nebenwinkel unten
  function lab(O,i,txt,col){var m=rad((Q[i][0]+Q[i][1])/2);f.arc(O,18,Q[i][0],Q[i][1],col,2.4);f.text(O[0]+40*Math.cos(m),O[1]-40*Math.sin(m),txt,col,13,'font-weight="700"')}
  lab(O1,gi,GR[gi]+'₁ = '+val[gi]+'°','var(--cc)');lab(O2,ti,GR[ti]+'₂ = ?','#C62828');
  var why;if(ti===gi)why=GR[ti]+'₂ ist der Stufenwinkel zu '+GR[gi]+'₁. Stufenwinkel an Parallelen sind gleich groß: '+val[ti]+'°.';
  else if(ti===(gi+2)%4)why=GR[ti]+'₂ liegt gegenüber von '+GR[gi]+'₁ (Wechselwinkel bzw. Scheitelwinkel des Stufenwinkels). Beide sind gleich groß: '+val[ti]+'°.';
  else why=GR[ti]+'₂ ist ein Nebenwinkel des Stufenwinkels '+GR[gi]+'₂ = '+val[gi]+'°. Also 180° − '+val[gi]+'° = '+val[ti]+'°.';
  return {fig:f.svg(),q:'g und h sind parallel. Wie groß ist '+GR[ti]+'₂?',type:'num',ans:val[ti],unit:'°',why:why}},
 function(){ // Winkelpaar benennen
  var a=rnd(9,14)*5,f=new Fig(230),d=48,O1=[170+d/Math.tan(rad(a)),115-d],O2=[170-d/Math.tan(rad(a)),115+d];
  f.line([20,O1[1]],[320,O1[1]]).line([20,O2[1]],[320,O2[1]]).line(pol(O2,a+180,40),pol(O1,a,40));
  var Q=[[0,a],[a,180],[180,180+a],[180+a,360]];
  var kind=pick(['Stufenwinkel','Wechselwinkel','Scheitelwinkel','Nebenwinkel']),i1,i2,o2=O2;
  if(kind==='Stufenwinkel'){i1=rnd(0,3);i2=i1}
  else if(kind==='Wechselwinkel'){i1=pick([2,3]);i2=i1===2?0:1}
  else if(kind==='Scheitelwinkel'){i1=rnd(0,3);i2=(i1+2)%4;o2=O1}
  else {i1=rnd(0,3);i2=(i1+1)%4;o2=O1}
  function hl(O,i,col){var m=rad((Q[i][0]+Q[i][1])/2);f.arc(O,20,Q[i][0],Q[i][1],col,3,'color-mix(in srgb,'+col+' 25%,transparent)')}
  hl(O1,i1,'var(--cc)');hl(o2,i2,'#C62828');
  var expl={Stufenwinkel:'Sie liegen an beiden Kreuzungen an der gleichen Stelle („gleiche Stufe“). Sie sind gleich groß.',Wechselwinkel:'Sie liegen zwischen den Parallelen auf verschiedenen Seiten der Geraden f („Z-Form“). Sie sind gleich groß.',Scheitelwinkel:'Sie liegen an derselben Kreuzung genau gegenüber. Sie sind gleich groß.',Nebenwinkel:'Sie liegen an derselben Kreuzung nebeneinander. Zusammen sind sie 180°.'};
  return {fig:f.svg(),q:'Wie heißen die beiden markierten Winkel?',type:'choice',opts:['Stufenwinkel','Wechselwinkel','Scheitelwinkel','Nebenwinkel'],ans:kind,why:kind+': '+expl[kind]}}
];
/* Thema 3: Summe der Innenwinkel */
G[3]=[
 function(){var al=rnd(6,16)*5,be=rnd(6,Math.min(16,(170-al)/5))*5;if(Math.random()<.4){al+=rnd(1,4)}var ga=180-al-be,f=new Fig(230);
  var P=fit(triPts(al,be),340,230,34);drawTri(f,P);mark(f,P[0],P[1],P[2],al+'°');mark(f,P[1],P[2],P[0],be+'°');mark(f,P[2],P[0],P[1],'γ','#C62828');
  return {fig:f.svg(),q:'Berechne den Winkel γ.',type:'num',ans:ga,unit:'°',why:'Im Dreieck sind alle Winkel zusammen 180°: γ = 180° − '+al+'° − '+be+'° = '+ga+'°.'}},
 function(){var a=rnd(14,22)*5,b=rnd(14,22)*5,c=rnd(14,22)*5,d=360-a-b-c;if(d<50||d>150)return G[3][1]();var f=new Fig(230);
  // Viereck aus Winkeln grob zeichnen: Punkte auf Kreis passend verteilt
  var P=[[60,185],[285,190],[270,55],[85,45]];var w=[a,b,c,d];P.forEach(function(p,i){f.line(p,P[(i+1)%4])});
  ['A','B','C','D'].forEach(function(n,i){var cx=175,cy=118,dx=P[i][0]-cx,dy=P[i][1]-cy,L=Math.hypot(dx,dy);f.text(P[i][0]+dx/L*15,P[i][1]+dy/L*15,n,'var(--ink)',15,'font-style="italic"')});
  for(var i=0;i<4;i++)mark(f,P[i],P[(i+1)%4],P[(i+3)%4],i<3?w[i]+'°':'δ',i<3?'var(--cc)':'#C62828');
  return {fig:f.svg(),q:'Berechne den Winkel δ im Viereck. (Die Zeichnung ist nicht maßstabsgetreu.)',type:'num',ans:d,unit:'°',why:'Im Viereck sind alle Winkel zusammen 360°: δ = 360° − '+a+'° − '+b+'° − '+c+'° = '+d+'°.'}},
 function(){var al=rnd(4,20)*5,be=rnd(4,20)*5,ok=al+be<180,ga=ok?180-al-be:rnd(4,12)*5;var s=al+be+(ok?ga:0);
  var gamma=ok&&Math.random()<.5;var q='Gibt es ein Dreieck mit α = '+al+'° und β = '+be+'°'+(gamma?' und γ = '+(ga+(Math.random()<.5?0:10))+'°':'')+'?';
  var g2=gamma?+q.match(/γ = (\d+)/)[1]:null,res=gamma?(al+be+g2===180):ok;
  return {fig:'',q:q,type:'choice',opts:['ja','nein'],ans:res?'ja':'nein',
   why:gamma?(al+'° + '+be+'° + '+g2+'° = '+(al+be+g2)+'°. '+(res?'Das sind genau 180°, also ja.':'Das sind nicht 180°, also nein.')):(al+'° + '+be+'° = '+(al+be)+'°. '+(ok?'Das ist kleiner als 180°. Für γ bleiben '+(180-al-be)+'°, also ja.':'Das ist schon 180° oder mehr. Für γ bleibt nichts übrig, also nein.'))}}
];
/* Thema 4: Mittelsenkrechte und Umkreis */
function circum(A,B,C){var d=2*(A[0]*(B[1]-C[1])+B[0]*(C[1]-A[1])+C[0]*(A[1]-B[1]));
 var ux=((A[0]*A[0]+A[1]*A[1])*(B[1]-C[1])+(B[0]*B[0]+B[1]*B[1])*(C[1]-A[1])+(C[0]*C[0]+C[1]*C[1])*(A[1]-B[1]))/d,
     uy=((A[0]*A[0]+A[1]*A[1])*(C[0]-B[0])+(B[0]*B[0]+B[1]*B[1])*(A[0]-C[0])+(C[0]*C[0]+C[1]*C[1])*(B[0]-A[0]))/d;return [ux,uy]}
G[4]=[
 function(){ // M mit dem Finger verschieben
  var al=rnd(45,75),be=rnd(45,80);if(180-al-be<35)be=120-al;var T=triPts(al,be),M0=circum(T[0],T[1],T[2]),R=Math.hypot(M0[0],M0[1]);
  var P=fit(T.concat([[M0[0]-R,M0[1]-R],[M0[0]+R,M0[1]+R]]),340,250,28).slice(0,3);var M=circum(P[0],P[1],P[2]);
  var f=new Fig(250);drawTri(f,P);
  return {fig:f.svg(),q:'Ziehe den Punkt M dorthin, wo der Mittelpunkt des Umkreises liegt.',type:'drag',ans:M,P:P,start:[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2-12],tol:13,
   why:'M ist der Schnittpunkt der Mittelsenkrechten. Er ist von A, B und C gleich weit entfernt – darum geht der Kreis durch alle drei Ecken.'}},
 function(){ // Wo liegt M?
  var kind=pick(['spitz','recht','stumpf']),al,be;if(kind==='spitz'){al=rnd(50,70);be=rnd(50,70)}else if(kind==='recht'){al=rnd(30,60);be=90-al;var t=be;be=90;al=180-90-rnd(30,60)}else{al=rnd(20,35);be=rnd(20,35)}
  var T=kind==='recht'?(function(){var c=1,a=rnd(55,85)/100;return [[0,0],[c,0],[0,a]]})():triPts(al,be);
  var f=new Fig(230),P=fit(T,340,230,40);drawTri(f,P);if(kind==='recht')f.raw('<path d="M'+(P[0][0]+14)+' '+P[0][1]+' L'+(P[0][0]+14)+' '+(P[0][1]-14)+' L'+P[0][0]+' '+(P[0][1]-14)+'" fill="none" stroke="var(--cc)" stroke-width="2"/>');
  var ans={spitz:'im Dreieck',recht:'auf der längsten Seite',stumpf:'außerhalb des Dreiecks'}[kind];
  return {fig:f.svg(),q:'Wo liegt der Mittelpunkt M des Umkreises?',type:'choice',opts:['im Dreieck','auf der längsten Seite','außerhalb des Dreiecks'],ans:ans,
   why:'Das Dreieck ist '+(kind==='spitz'?'spitzwinklig':kind==='recht'?'rechtwinklig':'stumpfwinklig')+'. Bei spitzwinkligen Dreiecken liegt M innen, bei rechtwinkligen in der Mitte der längsten Seite, bei stumpfwinkligen außen.'}},
 function(){ // Abstand auf der Mittelsenkrechten
  var pa=rnd(25,55)/10,f=new Fig(220),A=[90,170],B=[250,170],M=[170,170],Pp=[170,40];
  f.line(A,B).dot(A).dot(B).text(A[0]-14,A[1]+4,'A','var(--ink)',15,'font-style="italic"').text(B[0]+14,B[1]+4,'B','var(--ink)',15,'font-style="italic"');
  f.line([170,205],[170,20],'var(--cc)',2,'6 4').text(185,25,'m','var(--cc)',15,'font-style="italic"');
  f.raw('<path d="M178 170 L178 162 L170 162" fill="none" stroke="var(--cc)" stroke-width="1.6"/>');
  f.line(Pp,A,'var(--mut)',1.6).line(Pp,B,'var(--mut)',1.6).dot(Pp,'#C62828',4).text(158,34,'P','#C62828',15,'font-style="italic"');
  f.text(112,98,de(pa)+' cm','var(--ink)',13).text(232,98,'?','#C62828',16,'font-weight="700"');
  return {fig:f.svg(),q:'P liegt auf der Mittelsenkrechten m von AB. Wie lang ist die Strecke PB?',type:'num',ans:pa,unit:'cm',tol:0.001,
   why:'Jeder Punkt auf der Mittelsenkrechten ist von A und B gleich weit entfernt. Also ist PB = PA = '+de(pa)+' cm.'}}
];
/* Thema 5: SSS */
G[5]=[
 function(){var a=rnd(2,9),b=rnd(2,9),c=rnd(3,12);var ok=a+b>c&&a+c>b&&b+c>a;var s=[a,b,c].sort(function(x,y){return x-y});
  return {fig:'',q:'Kann man ein Dreieck mit a = '+a+' cm, b = '+b+' cm und c = '+c+' cm konstruieren?',type:'choice',opts:['ja','nein'],ans:ok?'ja':'nein',
   why:'Die zwei kürzeren Seiten müssen zusammen länger sein als die längste: '+s[0]+' cm + '+s[1]+' cm = '+(s[0]+s[1])+' cm. '+(ok?'Das ist länger als '+s[2]+' cm – es geht.':'Das ist nicht länger als '+s[2]+' cm – es geht nicht.')}},
 function(){ // welcher Radius?
  var base=pick(['c','a','b']),names={c:['A','B','C'],a:['B','C','A'],b:['C','A','B']}[base],ctr=pick([0,1]);
  var sideFrom={A:{B:'c',C:'b'},B:{A:'c',C:'a'},C:{A:'b',B:'a'}};var P0=names[ctr],third=names[2],ans=sideFrom[P0][third];
  var f=new Fig(220),X=[70,180],Y=[270,180],Z=[150,60];f.line(X,Y);f.dot(X).dot(Y);
  f.text(X[0]-14,X[1]+6,names[0],'var(--ink)',15,'font-style="italic"').text(Y[0]+14,Y[1]+6,names[1],'var(--ink)',15,'font-style="italic"').text(170,198,base,'var(--ink)',14,'font-style="italic"');
  var Cn=ctr?Y:X,r=Math.hypot(Z[0]-Cn[0],Z[1]-Cn[1]),a0=dirTo(Cn,Z);f.arc(Cn,r,a0-18,a0+18,'#C62828',2.6);f.line(Cn,Z,'#C62828',1.4,'5 4');
  f.text(Z[0],Z[1]-16,third+' ?','var(--mut)',14,'font-style="italic"');
  return {fig:f.svg(),q:'Der rote Kreisbogen um '+P0+' soll den Punkt '+third+' finden. Welche Seitenlänge stellst du am Zirkel ein?',type:'choice',opts:['a','b','c'],ans:ans,
   why:'Der Bogen um '+P0+' muss so groß sein wie die Strecke von '+P0+' bis '+third+'. Diese Seite heißt '+ans+' (sie liegt gegenüber der dritten Ecke).'}},
 function(){ // Reihenfolge
  var steps=['Planfigur skizzieren','Seite c zeichnen, A und B beschriften','Kreisbogen um A mit Radius b','Kreisbogen um B mit Radius a','Schnittpunkt C mit A und B verbinden'];
  return {fig:'',q:'Bringe die Schritte der SSS-Konstruktion in die richtige Reihenfolge. Tippe sie nacheinander an.',type:'order',items:steps,
   why:'Erst die Planfigur, dann die Grundseite, dann die zwei Kreisbögen, zuletzt den Schnittpunkt C verbinden. (Die zwei Bögen darfst du auch tauschen.)',swap:[2,3]}}
];
/* Thema 6/7: Fälle erkennen */
function caseQ(cases){
 var c=pick(cases),giv,why;
 var S={SSS:[['a','b','c']],SWS:[['b','α','c'],['a','β','c'],['a','γ','b']],WSW:[['α','c','β'],['β','a','γ'],['α','b','γ']],SsW:[['a','b','α'],['b','c','β'],['c','a','γ']],WWW:[['α','β','γ']]};
 var g=pick(S[c]),vals={};
 g.forEach(function(k){vals[k]=/[abc]/.test(k)?rnd(3,8)+(Math.random()<.3?0.5:0):rnd(5,14)*5});
 if(c==='SsW'){var s=g.filter(function(k){return /[abc]/.test(k)});vals[s[0]]=Math.max(vals[s[0]],vals[s[1]]+1)}
 if(c==='WWW'){vals['α']=rnd(6,14)*5;vals['β']=rnd(6,14)*5;vals['γ']=180-vals['α']-vals['β']}
 var txt=shuffle(g).map(function(k){return k+' = '+(/[abc]/.test(k)?de(vals[k])+' cm':vals[k]+'°')}).join(', ');
 // Planfigur mit Markierungen
 var f=new Fig(190),P=[[70,160],[270,160],[150,40]];drawTri(f,P);
 var sidePos={a:[P[1],P[2]],b:[P[2],P[0]],c:[P[0],P[1]]},angP={'α':0,'β':1,'γ':2};
 ['a','b','c'].forEach(function(k){var q=sidePos[k],m=[(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2];if(g.indexOf(k)>=0)f.line(q[0],q[1],'#C62828',4);f.text(m[0]+(k==='c'?0:k==='a'?14:-14),m[1]+(k==='c'?16:-4),k,g.indexOf(k)>=0?'#C62828':'var(--mut)',14,'font-style="italic"')});
 ['α','β','γ'].forEach(function(k){if(g.indexOf(k)>=0){var i=angP[k];mark(f,P[i],P[(i+1)%3],P[(i+2)%3],k,'#C62828',20)}});
 var expl={SSS:'Alle drei Seiten sind gegeben.',SWS:'Zwei Seiten und der Winkel dazwischen (eingeschlossen) sind gegeben.',WSW:'Eine Seite und die beiden Winkel an dieser Seite sind gegeben.',SsW:'Zwei Seiten und ein Winkel, der nicht dazwischen liegt – er liegt gegenüber der längeren Seite.',WWW:'Nur die drei Winkel sind gegeben. Das reicht nicht für ein eindeutiges Dreieck.'};
 return {fig:f.svg(),q:'Gegeben: '+txt+'. Welcher Fall ist das?',type:'choice',opts:cases,ans:c,why:c+': '+expl[c]}}
G[6]=[
 function(){return caseQ(['SSS','SWS','WSW'])},
 function(){var al=rnd(5,14)*5,ga=rnd(5,14)*5,be=180-al-ga;
  return {fig:'',q:'WSW: Gegeben sind c, α = '+al+'° und γ = '+ga+'°. Für die Konstruktion brauchst du β. Wie groß ist β?',type:'num',ans:be,unit:'°',why:'β = 180° − α − γ = 180° − '+al+'° − '+ga+'° = '+be+'°. Jetzt kennst du beide Winkel an der Seite c.'}},
 function(){var sws=Math.random()<.5;var steps=sws?['Planfigur skizzieren','Seite c zeichnen, A und B beschriften','Winkel α bei A antragen','Auf dem Schenkel b abmessen: Punkt C','B mit C verbinden']:['Planfigur skizzieren','Seite c zeichnen, A und B beschriften','Winkel α bei A antragen','Winkel β bei B antragen','Schnittpunkt der Schenkel ist C'];
  return {fig:'',q:'Bringe die Schritte der '+(sws?'SWS':'WSW')+'-Konstruktion in die richtige Reihenfolge.',type:'order',items:steps,why:'So gehst du bei '+(sws?'SWS':'WSW')+' vor: Planfigur, Grundseite, '+(sws?'Winkel, dann die zweite Seite auf dem Schenkel abmessen, zuletzt verbinden.':'beide Winkel an die Grundseite, der Schnittpunkt ist C.'),swap:sws?null:[2,3]}}
];
G[7]=[
 function(){return caseQ(['SSS','SWS','WSW','SsW','WWW'])},
 function(){var a=rnd(3,8),b=rnd(3,8);if(a===b)b++;var w=pick(['α','β']),opp=w==='α'?'a':'b',ok=(w==='α'?a>b:b>a);
  return {fig:'',q:'Gegeben: a = '+a+' cm, b = '+b+' cm, '+w+' = '+rnd(6,12)*5+'°. Liegt der Winkel gegenüber der längeren Seite?',type:'choice',opts:['ja','nein'],ans:ok?'ja':'nein',
   why:w+' liegt gegenüber von '+opp+' = '+(w==='α'?a:b)+' cm. Die andere Seite ist '+(w==='α'?b:a)+' cm. '+(ok?'Also ja – dann gibt es genau ein Dreieck (SsW).':'Also nein – dann kann es zwei oder gar kein Dreieck geben.')}},
 function(){var al=rnd(6,14)*5,be=rnd(6,14)*5,ga=180-al-be+pick([0,0,10,-10]);var s=al+be+ga;
  return {fig:'',q:'α = '+al+'°, β = '+be+'°, γ = '+ga+'°. Gibt es ein solches Dreieck?',type:'choice',opts:['ja, genau eins','ja, viele verschieden große','nein'],ans:s===180?'ja, viele verschieden große':'nein',
   why:al+'° + '+be+'° + '+ga+'° = '+s+'°. '+(s===180?'Das passt. Aber nur mit Winkeln ist die Größe nicht festgelegt – es gibt viele verschieden große Dreiecke.':'Das sind nicht 180° – so ein Dreieck gibt es nicht.')}}
];

/* ---------- Ablauf ---------- */
var ROUND=10,qs=[],i=0,score=0,state=null,KEY='trainer-best-'+location.pathname+'-'+N;
function best(){try{return +localStorage.getItem(KEY)||0}catch(e){return 0}}
function setBest(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function make(){var gens=G[N],list=[];for(var k=0;k<ROUND;k++)list.push(gens[k%gens.length]);return shuffle(list).map(function(g){return g()})}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild}
function start(){qs=make();i=0;score=0;show()}
function intro(){var b=best();root.innerHTML='<div class="tr-card tr-start"><h3>Trainer</h3><p>10 kurze Aufgaben. Du bekommst sofort eine Rückmeldung und eine Erklärung.</p>'+(b?'<p class="tr-best">Dein bestes Ergebnis auf diesem Gerät: <b>'+b+' von 10</b></p>':'')+'<button type="button" class="tr-btn" id="tr-go">Los geht’s</button></div>';
 root.querySelector('#tr-go').onclick=start}
function show(){
 var q=qs[i];state={q:q,done:false,order:[]};
 var dots='';for(var k=0;k<ROUND;k++)dots+='<span class="'+(k<i?(qs[k].ok?'ok':'no'):k===i?'cur':'')+'"></span>';
 var h='<div class="tr-card"><div class="tr-top"><span>Aufgabe '+(i+1)+' von '+ROUND+'</span><span class="tr-dots" aria-hidden="true">'+dots+'</span></div>'+(q.fig||'')+'<p class="tr-q">'+q.q+'</p><div class="tr-ans"></div><div class="tr-fb" role="status" aria-live="polite"></div><div class="tr-nav"></div></div>';
 root.innerHTML=h;var A=root.querySelector('.tr-ans'),nav=root.querySelector('.tr-nav');
 if(q.type==='num'){A.innerHTML='<label class="tr-num"><input type="text" inputmode="decimal" autocomplete="off" aria-label="Deine Antwort"><span>'+(q.unit||'')+'</span></label>';
  nav.innerHTML='<button type="button" class="tr-btn" id="tr-check">Prüfen</button>';var inp=A.querySelector('input');
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();check()}});setTimeout(function(){try{inp.focus({preventScroll:true})}catch(e){}},50);
  nav.querySelector('#tr-check').onclick=check}
 else if(q.type==='choice'){A.innerHTML='<div class="tr-opts">'+q.opts.map(function(o){return '<button type="button" class="tr-opt">'+o+'</button>'}).join('')+'</div>';
  A.querySelectorAll('.tr-opt').forEach(function(b){b.onclick=function(){if(state.done)return;state.pick=b;check()}})}
 else if(q.type==='order'){var mixed=shuffle(q.items.map(function(t,k){return k}));A.innerHTML='<ol class="tr-ordered"></ol><div class="tr-opts tr-col">'+mixed.map(function(k){return '<button type="button" class="tr-opt" data-k="'+k+'">'+q.items[k]+'</button>'}).join('')+'</div>';
  var ol=A.querySelector('.tr-ordered');A.querySelectorAll('.tr-opt').forEach(function(b){b.onclick=function(){if(state.done||b.disabled)return;b.disabled=true;state.order.push(+b.dataset.k);ol.insertAdjacentHTML('beforeend','<li>'+b.textContent+'</li>');if(state.order.length===q.items.length)check()}});
  nav.innerHTML='<button type="button" class="tr-btn alt" id="tr-reset">Neu anordnen</button>';nav.querySelector('#tr-reset').onclick=function(){if(!state.done)show()}}
 else if(q.type==='drag'){var svg=root.querySelector('.tr-fig');var M=q.start.slice();
  var g=document.createElementNS(NS,'g');g.innerHTML='<circle r="22" fill="transparent"/><circle r="7" fill="#C62828" stroke="#fff" stroke-width="2"/><text y="-14" text-anchor="middle" font-size="15" font-weight="700" fill="#C62828" font-family="Nunito,sans-serif">M</text>';svg.appendChild(g);g.style.cursor='grab';g.style.touchAction='none';svg.style.touchAction='none';
  function place(){g.setAttribute('transform','translate('+M[0].toFixed(1)+' '+M[1].toFixed(1)+')')}place();state.M=M;
  function pt(e){var r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return [(e.clientX-r.left)/r.width*vb.width,(e.clientY-r.top)/r.height*vb.height]}
  var drag=false;svg.addEventListener('pointerdown',function(e){if(state.done)return;drag=true;svg.setPointerCapture(e.pointerId);M=pt(e);state.M=M;place()});
  svg.addEventListener('pointermove',function(e){if(!drag)return;M=pt(e);state.M=M;place()});svg.addEventListener('pointerup',function(){drag=false});
  A.innerHTML='<p class="tr-hint">Tippe oder ziehe im Bild.</p>';nav.innerHTML='<button type="button" class="tr-btn" id="tr-check">Prüfen</button>';nav.querySelector('#tr-check').onclick=check}
}
function norm(s){return String(s).trim().replace(',','.').replace(/[°cm\s]/g,'')}
function check(){
 var q=state.q;if(state.done)return;var ok=false,fb=root.querySelector('.tr-fb'),ans=q.ans;
 if(q.type==='num'){var v=parseFloat(norm(root.querySelector('.tr-num input').value));if(isNaN(v)){fb.className='tr-fb warn';fb.textContent='Bitte gib eine Zahl ein.';return}
  ok=Math.abs(v-ans)<=(q.tol||0)+1e-9;root.querySelector('.tr-num input').readOnly=true}
 else if(q.type==='choice'){ok=state.pick.textContent===ans;root.querySelectorAll('.tr-opt').forEach(function(b){b.disabled=true;if(b.textContent===ans)b.classList.add('right');else if(b===state.pick)b.classList.add('wrong')})}
 else if(q.type==='order'){var o=state.order.slice();if(q.swap){var a=o.indexOf(q.swap[0]),b=o.indexOf(q.swap[1]);if(a>b){o[a]=q.swap[1];o[b]=q.swap[0]}}ok=o.every(function(k,j){return k===j})}
 else if(q.type==='drag'){var d=Math.hypot(state.M[0]-ans[0],state.M[1]-ans[1]);ok=d<=q.tol;var svg=root.querySelector('.tr-fig'),P=q.P,s='';
  function mp(a,b){return [(a[0]+b[0])/2,(a[1]+b[1])/2]}
  [[P[0],P[1]],[P[1],P[2]],[P[2],P[0]]].forEach(function(e){var m=mp(e[0],e[1]),dx=ans[0]-m[0],dy=ans[1]-m[1],L=Math.hypot(dx,dy)||1,ux=-(e[1][1]-e[0][1]),uy=e[1][0]-e[0][0],UL=Math.hypot(ux,uy);ux/=UL;uy/=UL;
   s+='<line x1="'+(m[0]-ux*200)+'" y1="'+(m[1]-uy*200)+'" x2="'+(m[0]+ux*200)+'" y2="'+(m[1]+uy*200)+'" stroke="var(--mut)" stroke-width="1.2" stroke-dasharray="5 4"/>'});
  var R=Math.hypot(P[0][0]-ans[0],P[0][1]-ans[1]);s+='<circle cx="'+ans[0]+'" cy="'+ans[1]+'" r="'+R+'" fill="none" stroke="var(--cc)" stroke-width="2"/><circle cx="'+ans[0]+'" cy="'+ans[1]+'" r="4" fill="var(--cc)"/>';
  svg.insertAdjacentHTML('afterbegin',s)}
 state.done=true;q.ok=ok;if(ok)score++;
 var sol=q.type==='num'?' Richtig ist: '+String(ans).replace('.',',')+(q.unit?(q.unit==='°'?'°':' '+q.unit):'')+'.':q.type==='order'?'':q.type==='drag'?'':' Richtig ist: '+ans+'.';
 fb.className='tr-fb '+(ok?'good':'bad');fb.innerHTML='<b>'+(ok?pick(['Richtig!','Super!','Genau!','Stark!']):'Noch nicht.'+sol)+'</b><br>'+q.why;
 if(q.type==='order'&&!ok)fb.innerHTML+='<ol class="tr-sol">'+q.items.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ol>';
 var nav=root.querySelector('.tr-nav');nav.innerHTML='<button type="button" class="tr-btn" id="tr-next">'+(i<ROUND-1?'Weiter':'Ergebnis')+'</button>';var nb=nav.querySelector('#tr-next');nb.onclick=next;try{nb.focus({preventScroll:true})}catch(e){}
}
function next(){i++;if(i<ROUND){show();root.scrollIntoView({block:'start',behavior:'smooth'})}else end()}
function end(){var b=best();if(score>b)setBest(score);var msg=score>=9?'Hervorragend!':score>=7?'Gut gemacht!':score>=5?'Schon ordentlich – übe noch eine Runde.':'Schau dir die Erklärung noch einmal an und versuche es dann erneut.';
 root.innerHTML='<div class="tr-card tr-start"><h3>'+score+' von '+ROUND+' richtig</h3><p>'+msg+'</p>'+(score>b&&b?'<p class="tr-best">Neuer Rekord auf diesem Gerät!</p>':'')+'<div class="tr-nav"><button type="button" class="tr-btn" id="tr-again">Neue Runde</button><a class="tr-btn alt" href="#erklaerung">Zur Erklärung</a></div></div>';
 root.querySelector('#tr-again').onclick=start}
intro();
})();
