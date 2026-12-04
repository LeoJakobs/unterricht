/* Trainer: endlos neue Aufgaben fürs Heft – mit Hilfe und Musterlösung zum Aufklappen */
(function(){
var root=document.getElementById('trainer-app');if(!root)return;
var N=+root.getAttribute('data-n');
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function rad(d){return d*Math.PI/180}
function deg(r){return r*180/Math.PI}
function de(x){return String(Math.round(x*10)/10).replace('.',',')}
function cm(x){return de(x)+' cm'}
function half(a,b){return rnd(a*2,b*2)/2}
function hyp(p,q){return Math.hypot(q[0]-p[0],q[1]-p[1])}
function angAt(P,Q,R){var a=Math.atan2(Q[1]-P[1],Q[0]-P[0]),b=Math.atan2(R[1]-P[1],R[0]-P[0]);var d=Math.abs(deg(a-b))%360;return d>180?360-d:d}
function polc(o,d,l){return [o[0]+l*Math.cos(rad(d)),o[1]+l*Math.sin(rad(d))]}
function ol(items){return '<ol>'+items.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ol>'}
function ul(items){return '<ul>'+items.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul>'}

var RED='#C62828';
function Fig(w,h){this.w=w||340;this.h=h||230;this.p=[]}
Fig.prototype={
 line:function(a,b,c,w,dash){this.p.push('<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+'" y2="'+b[1].toFixed(1)+'" stroke="'+(c||'var(--ink)')+'" stroke-width="'+(w||2.4)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>');return this},
 text:function(x,y,t,c,s,extra){this.p.push('<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" fill="'+(c||'var(--ink)')+'" font-size="'+(s||15)+'" text-anchor="middle" dominant-baseline="middle" font-family="Nunito,system-ui,sans-serif" '+(extra||'')+'>'+t+'</text>');return this},
 arc:function(c,r,a0,a1,col,w,dash){var n=Math.max(6,Math.ceil(Math.abs(a1-a0)/5)),s='';
  for(var i=0;i<=n;i++){var a=rad(a0+(a1-a0)*i/n);s+=(i?'L':'M')+(c[0]+r*Math.cos(a)).toFixed(1)+' '+(c[1]-r*Math.sin(a)).toFixed(1)}
  this.p.push('<path d="'+s+'" fill="none" stroke="'+(col||'var(--cc)')+'" stroke-width="'+(w||2)+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>');return this},
 dot:function(p,c,r){this.p.push('<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(r||3.5)+'" fill="'+(c||'var(--ink)')+'"/>');return this},
 circle:function(p,r,c,w){this.p.push('<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+r.toFixed(1)+'" fill="none" stroke="'+(c||'var(--cc)')+'" stroke-width="'+(w||2)+'"/>');return this},
 svg:function(){return '<svg viewBox="0 0 '+this.w+' '+this.h+'" class="tr-fig" role="img" aria-label="Zeichnung">'+this.p.join('')+'</svg>'}
};
function Map(pts,W,H,pad){var xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]});
 var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
 var s=Math.min((W-2*pad)/(x1-x0||1),(H-2*pad)/(y1-y0||1),42);var ox=pad+((W-2*pad)-(x1-x0)*s)/2,oy=H-pad-((H-2*pad)-(y1-y0)*s)/2;
 var m=function(p){return [ox+(p[0]-x0)*s,oy-(p[1]-y0)*s]};m.s=s;return m}
function dirScreen(P,Q){return deg(Math.atan2(-(Q[1]-P[1]),Q[0]-P[0]))}
function angMark(f,P,Q,R,lab,col,r){var a1=dirScreen(P,Q),a2=dirScreen(P,R),d=((a2-a1)%360+360)%360;if(d>180){var t=a1;a1=a2;a2=t;d=360-d}
 r=r||20;f.arc(P,r,a1,a1+d,col||RED,2.2);if(lab){var m=rad(a1+d/2),rr=r+15+(lab.length>3?11:0);f.text(P[0]+rr*Math.cos(m),P[1]-rr*Math.sin(m),lab,col||RED,13,'font-weight="700"')}}
function triFig(T,o){o=o||{};var V=[T.A,T.B,T.C],H=o.h||240,ext=V.slice();(o.rays||[]).forEach(function(r){ext.push(polc(r[0],r[1],r[2]))});
 var f=new Fig(340,H),M=Map(ext,340,H,40),P=V.map(M),names=['A','B','C'];
 (o.rays||[]).forEach(function(r){f.line(M(r[0]),M(polc(r[0],r[1],r[2])),'var(--mut)',1.4,'6 4')});
 (o.arcs||[]).forEach(function(a){var c=M(a[0]),tgt=M(a[2]),d=dirScreen(c,tgt);f.arc(c,a[1]*M.s,d-14,d+14,'var(--mut)',1.6)});
 var sides={c:[0,1],a:[1,2],b:[2,0]},giv=o.given||[];
 ['a','b','c'].forEach(function(k){var i=sides[k],red=giv.indexOf(k)>=0;f.line(P[i[0]],P[i[1]],red?RED:'var(--ink)',red?3.2:2.4)});
 var cx=(P[0][0]+P[1][0]+P[2][0])/3,cy=(P[0][1]+P[1][1]+P[2][1])/3;
 for(var i=0;i<3;i++){var dx=P[i][0]-cx,dy=P[i][1]-cy,L=Math.hypot(dx,dy)||1;f.text(P[i][0]+dx/L*15,P[i][1]+dy/L*15,names[i],'var(--ink)',15,'font-style="italic"')}
 ['a','b','c'].forEach(function(k){var i=sides[k],m=[(P[i[0]][0]+P[i[1]][0])/2,(P[i[0]][1]+P[i[1]][1])/2],dx=m[0]-cx,dy=m[1]-cy,L=Math.hypot(dx,dy)||1,red=giv.indexOf(k)>=0;
  var lab=red&&o.vals&&o.vals[k]?k+' = '+o.vals[k]:k;f.text(m[0]+dx/L*(red?26:13),m[1]+dy/L*(red?20:13),lab,red?RED:'var(--mut)',13,'font-style="italic"'+(red?' font-weight="700"':''))});
 var angs={'α':0,'β':1,'γ':2};['α','β','γ'].forEach(function(k){if(giv.indexOf(k)>=0){var i=angs[k];angMark(f,P[i],P[(i+1)%3],P[(i+2)%3],o.vals&&o.vals[k]?k+' = '+o.vals[k]:k)}});
 return f.svg()}
function kontrolle(T,keys){var v={a:hyp(T.B,T.C),b:hyp(T.C,T.A),c:hyp(T.A,T.B),'α':angAt(T.A,T.B,T.C),'β':angAt(T.B,T.C,T.A),'γ':angAt(T.C,T.A,T.B)};
 return '<p class="tr-ko"><b>Kontrolle – miss in deiner Zeichnung nach:</b> '+keys.map(function(k){return /[abc]/.test(k)?k+' ≈ '+cm(v[k]):k+' ≈ '+Math.round(v[k])+'°'}).join(' · ')+'<br><span>Kleine Abweichungen (1–2 mm, 1–2°) sind in Ordnung.</span></p>'}
var PLAN='Zeichne zuerst eine <b>Planfigur</b> (Skizze) und markiere das Gegebene rot.';
var KLEIN='<p class="tr-note">Die Zeichnung hier ist verkleinert. Deine Zeichnung im Heft hat die echten Maße.</p>';

var G={};
/* Thema 1 */
function winkelFig(a,lab){var f=new Fig(340,190),O=[a>90?200:80,160];f.line(O,[O[0]+125,O[1]]).line(O,[O[0]+125*Math.cos(rad(a)),O[1]-125*Math.sin(rad(a))]);f.dot(O);
 f.text(O[0]-4,O[1]+18,'S','var(--ink)',15,'font-style="italic"');f.arc(O,30,0,a,RED,2.4);var m=rad(a/2);f.text(O[0]+60*Math.cos(m)+(a<40?16:0),O[1]-60*Math.sin(m),lab+' = '+a+'°',RED,14,'font-weight="700"');return f.svg()}
function art(a){return a<90?'spitz':a===90?'recht':a<180?'stumpf':'gestreckt'}
var HILFE_GEO=ol(['Zeichne einen Schenkel (eine gerade Linie) und markiere den Scheitelpunkt S.','Lege die Mitte (den Nullpunkt) des Geodreiecks genau auf S.','Die 0 der Skala muss genau auf dem Schenkel liegen.','Lies auf der Skala ab, die auf dem Schenkel bei 0 beginnt. Mache bei der Zahl einen Punkt.','Verbinde S mit dem Punkt. Zeichne den Winkelbogen ein.']);
G[1]={cats:{'Winkel zeichnen':[
 function(){var a=rnd(2,35)*5;if(Math.random()<.15)a=90;var L=pick(['α','β','γ','δ']);
  return {q:'Zeichne im Heft den Winkel <b>'+L+' = '+a+'°</b>. Schreibe die Winkelart dazu.',help:HILFE_GEO+'<p>Winkelarten: <b>spitz</b> unter 90°, <b>recht</b> genau 90°, <b>stumpf</b> zwischen 90° und 180°.</p>',
   sol:winkelFig(a,L)+'<p>'+L+' = '+a+'° ist <b>'+art(a)+'</b>'+(a<90?' (kleiner als 90°).':a===90?' (genau 90°).':' (zwischen 90° und 180°).')+'</p>'+KLEIN}},
 function(){var c=half(4,7),al=rnd(6,14)*5,be=rnd(6,14)*5;if(al+be>150)be=140-al;
  var A=[0,0],B=[c,0],t=c*Math.sin(rad(be))/Math.sin(rad(al+be)),T={A:A,B:B,C:polc(A,al,t)};
  return {q:'Zeichne eine Strecke <b>AB = '+cm(c)+'</b>. Trage an A den Winkel <b>α = '+al+'°</b> und an B den Winkel <b>β = '+be+'°</b> nach oben ab. Wo sich die Schenkel treffen, liegt C.',
   help:ol(['Zeichne zuerst AB = '+cm(c)+'.','Bei A: Mitte des Geodreiecks auf A, die 0 auf der Strecke AB. Markiere '+al+'°.','Bei B genauso: Mitte auf B, die 0 auf AB. Achtung: Hier liest du die <b>andere Skala</b> ab.','Zeichne beide Schenkel lang genug, bis sie sich schneiden.']),
   sol:triFig(T,{given:['c','α','β'],vals:{c:cm(c),'α':al+'°','β':be+'°'}})+kontrolle(T,['γ','a','b'])+KLEIN}}],
 'Winkelarten':[
 function(){var ex={spitz:pick([30,45,60,75]),recht:90,stumpf:pick([110,125,140,160])};
  return {q:'Zeichne drei Winkel: einen <b>spitzen</b>, einen <b>rechten</b> und einen <b>stumpfen</b> Winkel. Miss jeden Winkel und schreibe die Größe dazu.',help:ul(['spitz: kleiner als 90°','recht: genau 90° (wie eine Heftecke)','stumpf: größer als 90°, aber kleiner als 180°'])+HILFE_GEO,
   sol:'<p>Zum Beispiel:</p>'+['spitz','recht','stumpf'].map(function(k,i){return winkelFig(ex[k],['α','β','γ'][i])+'<p><b>'+k+'</b>: '+ex[k]+'°</p>'}).join('')+'<p>Deine Winkel dürfen andere Größen haben – Hauptsache, die Winkelart stimmt.</p>'}}]
}};
/* Thema 2 */
function kreuzFig(a,vals,showAll){var f=new Fig(340,220),O=[170,112],len=135,ca=Math.cos(rad(a)),sa=Math.sin(rad(a));f.line([O[0]-len,O[1]],[O[0]+len,O[1]]).line([O[0]-len*.75*ca,O[1]+len*.75*sa],[O[0]+len*.75*ca,O[1]-len*.75*sa]);
 var Q=[[0,a],[a,180],[180,180+a],[180+a,360]],n=['α','β','γ','δ'];
 for(var i=0;i<4;i++){var show=i===0||showAll,m=rad((Q[i][0]+Q[i][1])/2);if(show)f.arc(O,i%2?24:20,Q[i][0],Q[i][1],i===0?RED:'var(--cc)',2.2);
  f.text(O[0]+48*Math.cos(m),O[1]-48*Math.sin(m),show?n[i]+' = '+vals[i]+'°':n[i],i===0?RED:show?'var(--cc)':'var(--mut)',13,show?'font-weight="700"':'font-style="italic"')}
 return f.svg()}
function parFig(a,given,showAll){var f=new Fig(340,270),d=66,O1=[170+d/Math.tan(rad(a)),135-d],O2=[170-d/Math.tan(rad(a)),135+d],ca=Math.cos(rad(a)),sa=Math.sin(rad(a));
 f.line([16,O1[1]],[318,O1[1]]).line([16,O2[1]],[318,O2[1]]).line([O2[0]-55*ca,O2[1]+55*sa],[O1[0]+55*ca,O1[1]-55*sa]);
 f.text(330,O1[1],'g','var(--ink)',14,'font-style="italic"').text(330,O2[1],'h','var(--ink)',14,'font-style="italic"');
 var Q=[[0,a],[a,180],[180,180+a],[180+a,360]],n=['α','β','γ','δ'],v=[a,180-a,a,180-a];
 [[O1,'₁'],[O2,'₂']].forEach(function(x){for(var i=0;i<4;i++){var nm=n[i]+x[1],isG=nm===given,show=isG||showAll,m=rad((Q[i][0]+Q[i][1])/2);if(show)f.arc(x[0],15,Q[i][0],Q[i][1],isG?RED:'var(--cc)',2);
  f.text(x[0][0]+(show?44:28)*Math.cos(m),x[0][1]-(show?32:27)*Math.sin(m),show?nm+'='+v[i]+'°':nm,isG?RED:show?'var(--cc)':'var(--mut)',show?11:12,show?'font-weight="700"':'font-style="italic"')}});
 return f.svg()}
G[2]={cats:{'Geradenkreuzung':[
 function(){var a=rnd(5,16)*5+(Math.random()<.4?rnd(1,4):0),v=[a,180-a,a,180-a];
  return {fig:kreuzFig(a,v,false),q:'Zwei Geraden schneiden sich. <b>α = '+a+'°</b>. Berechne β, γ und δ im Heft. Schreibe zu jedem Winkel die Begründung (Scheitelwinkel oder Nebenwinkel).',
   help:ul(['<b>Scheitelwinkel</b> liegen sich genau gegenüber. Sie sind <b>gleich groß</b>.','<b>Nebenwinkel</b> liegen nebeneinander an einer Geraden. Zusammen sind sie <b>180°</b>.','Welcher Winkel liegt gegenüber von α? Welche liegen daneben?']),
   sol:kreuzFig(a,v,true)+ul(['β = 180° − '+a+'° = <b>'+(180-a)+'°</b> (Nebenwinkel von α)','γ = <b>'+a+'°</b> (Scheitelwinkel von α)','δ = 180° − '+a+'° = <b>'+(180-a)+'°</b> (Nebenwinkel von α)'])}}],
 'Parallelen':[
 function(){var a=rnd(8,15)*5,gi=rnd(0,3),n=['α','β','γ','δ'],g=n[gi]+'₁',v=[a,180-a,a,180-a];
  return {fig:parFig(a,g,false),q:'g und h sind parallel. <b>'+g+' = '+v[gi]+'°</b>. Berechne alle anderen sieben Winkel. Schreibe jeweils die Begründung dazu.',
   help:ul(['<b>Stufenwinkel</b> (gleiche Lage an beiden Kreuzungen) sind gleich groß: α₁ = α₂, β₁ = β₂ …','<b>Scheitelwinkel</b> sind gleich groß, <b>Nebenwinkel</b> ergeben zusammen 180°.','Tipp: Berechne erst alle vier Winkel an der oberen Kreuzung. Unten ist es dann genauso.']),
   sol:parFig(a,g,true)+ul(['Oben: α₁ = γ₁ = <b>'+a+'°</b> und β₁ = δ₁ = <b>'+(180-a)+'°</b> (Scheitel- und Nebenwinkel)','Unten genauso: α₂ = γ₂ = <b>'+a+'°</b>, β₂ = δ₂ = <b>'+(180-a)+'°</b> (Stufenwinkel)','γ₁ und α₂ sind <b>Wechselwinkel</b> – auch sie sind gleich groß.'])}}]
}};
/* Thema 3 */
function triAngFig(al,be,showG){var t=Math.sin(rad(be))/Math.sin(rad(al+be)),V=[[0,0],[1,0],polc([0,0],al,t)];var f=new Fig(340,220),M=Map(V,340,220,38),P=V.map(M);
 f.line(P[0],P[1]).line(P[1],P[2]).line(P[2],P[0]);var cx=(P[0][0]+P[1][0]+P[2][0])/3,cy=(P[0][1]+P[1][1]+P[2][1])/3;
 ['A','B','C'].forEach(function(n,i){var dx=P[i][0]-cx,dy=P[i][1]-cy,L=Math.hypot(dx,dy);f.text(P[i][0]+dx/L*15,P[i][1]+dy/L*15,n,'var(--ink)',15,'font-style="italic"')});
 angMark(f,P[0],P[1],P[2],al+'°');angMark(f,P[1],P[2],P[0],be+'°');angMark(f,P[2],P[0],P[1],showG?'γ = '+(180-al-be)+'°':'γ','var(--cc)');return f.svg()}
G[3]={cats:{'Dreieck':[
 function(){var al=rnd(6,16)*5+(Math.random()<.4?rnd(1,4):0),be=rnd(6,Math.max(6,Math.floor((165-al)/5)))*5,ga=180-al-be;
  return {fig:triAngFig(al,be,false),q:'Berechne den Winkel <b>γ</b>. Schreibe die Rechnung ins Heft.',help:'<p>Im Dreieck sind alle drei Winkel zusammen <b>180°</b>.</p><p>Rechne: γ = 180° − α − β.</p>',
   sol:triAngFig(al,be,true)+'<p>γ = 180° − '+al+'° − '+be+'° = <b>'+ga+'°</b></p><p>Probe: '+al+'° + '+be+'° + '+ga+'° = 180° ✓</p>'}},
 function(){var g=rnd(2,28)*10,b;g=Math.min(g,160);b=(180-g)/2;var basis=Math.random()<.5;
  return basis?{q:'Ein gleichschenkliges Dreieck hat zwei gleich große Basiswinkel: <b>α = β = '+b+'°</b>. Wie groß ist γ?',help:'<p>Alle Winkel zusammen: 180°. Rechne 180° − α − β.</p>',sol:'<p>γ = 180° − '+b+'° − '+b+'° = <b>'+g+'°</b></p>'}
   :{q:'Ein gleichschenkliges Dreieck hat die Basiswinkel α und β (gleich groß). Der dritte Winkel ist <b>γ = '+g+'°</b>. Wie groß sind α und β?',help:ol(['Rechne zuerst, wie viel für α und β zusammen übrig bleibt: 180° − γ.','α und β sind gleich groß. Teile also durch 2.']),
    sol:'<p>180° − '+g+'° = '+(180-g)+'°</p><p>'+(180-g)+'° : 2 = <b>'+b+'°</b></p><p>α = β = <b>'+b+'°</b></p>'}},
 function(){var al=rnd(6,22)*5,be=rnd(6,22)*5,s=al+be;
  return {q:'Gibt es ein Dreieck mit <b>α = '+al+'°</b> und <b>β = '+be+'°</b>? Begründe im Heft.',help:'<p>Addiere α und β. Für γ muss noch etwas übrig bleiben – die Summe muss kleiner als 180° sein.</p>',
   sol:'<p>'+al+'° + '+be+'° = '+s+'°.</p><p>'+(s<180?'Das ist kleiner als 180°. <b>Ja</b>, es gibt das Dreieck. γ = 180° − '+s+'° = '+(180-s)+'°.':'Das ist '+(s===180?'schon genau':'mehr als')+' 180°. Für γ bleibt nichts übrig. <b>Nein</b>, das Dreieck gibt es nicht.')+'</p>'}}],
 'Viereck':[
 function(){var a,b,c,d;do{a=rnd(13,23)*5;b=rnd(13,23)*5;c=rnd(13,23)*5;d=360-a-b-c}while(d<50||d>150);
  function fig(show){var f=new Fig(340,220),P=[[60,180],[285,186],[268,52],[84,40]],w=[a,b,c,d];P.forEach(function(p,i){f.line(p,P[(i+1)%4])});
   ['A','B','C','D'].forEach(function(n,i){var dx=P[i][0]-175,dy=P[i][1]-115,L=Math.hypot(dx,dy);f.text(P[i][0]+dx/L*15,P[i][1]+dy/L*15,n,'var(--ink)',15,'font-style="italic"')});
   for(var i=0;i<4;i++)angMark(f,P[i],P[(i+1)%4],P[(i+3)%4],i<3?w[i]+'°':(show?'δ = '+d+'°':'δ'),i<3?RED:'var(--cc)');return f.svg()}
  return {fig:fig(false),q:'Berechne den Winkel <b>δ</b> im Viereck. (Die Zeichnung ist nicht maßstabsgetreu.)',help:'<p>Im Viereck sind alle vier Winkel zusammen <b>360°</b>.</p><p>Rechne: δ = 360° − α − β − γ.</p>',
   sol:fig(true)+'<p>δ = 360° − '+a+'° − '+b+'° − '+c+'° = <b>'+d+'°</b></p>'}}]
}};
/* Thema 4 */
var LAT={5:[[1,2],[2,1]],10:[[1,3],[3,1]],13:[[2,3],[3,2]],20:[[2,4],[4,2]],25:[[3,4],[4,3]]};
function latVecs(R2){var out=[];LAT[R2].forEach(function(v){[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(s){out.push([v[0]*s[0],v[1]*s[1]])})});if(R2===25)out.push([0,5],[0,-5],[5,0],[-5,0]);return out}
function gridFig(draw){var xmax=10,ymax=8,u=30,W=xmax*u+40,H=ymax*u+40,f=new Fig(W,H),X=function(p){return [28+p[0]*u,H-24-p[1]*u]};
 for(var x=0;x<=xmax;x++)f.line(X([x,0]),X([x,ymax]),'var(--line)',1);for(var y=0;y<=ymax;y++)f.line(X([0,y]),X([xmax,y]),'var(--line)',1);
 f.line(X([0,0]),X([xmax+.4,0]),'var(--mut)',1.6).line(X([0,0]),X([0,ymax+.4]),'var(--mut)',1.6);
 for(x=1;x<=xmax;x++)f.text(X([x,0])[0],X([x,0])[1]+12,String(x),'var(--mut)',10);for(y=1;y<=ymax;y++)f.text(X([0,y])[0]-10,X([0,y])[1],String(y),'var(--mut)',10);
 draw(f,X,u);return f.svg()}
function pname(n,p){return n+'('+p[0]+'|'+p[1]+')'}
function perp(f,X,P,Q,len,col,w,dash){var p=X([(P[0]+Q[0])/2,(P[1]+Q[1])/2]),a=X(P),b=X(Q),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;f.line([p[0]-nx*len,p[1]-ny*len],[p[0]+nx*len,p[1]+ny*len],col,w,dash)}
G[4]={cats:{'Mittelsenkrechte':[
 function(){var A,B;do{A=[rnd(1,4),rnd(1,6)];B=[rnd(5,9),rnd(1,7)]}while((A[0]+B[0])%2||(A[1]+B[1])%2||hyp(A,B)<4);var M=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  return {q:'Zeichne ein Koordinatensystem (1 Einheit = 1 cm, x bis 10, y bis 8). Zeichne die Strecke von '+pname('A',A)+' nach '+pname('B',B)+'. Konstruiere die <b>Mittelsenkrechte</b> mit dem Zirkel.',
   help:ol(['Öffne den Zirkel weiter als die halbe Strecke AB.','Zeichne um A einen Bogen oberhalb und unterhalb von AB.','Zeichne mit <b>derselben</b> Zirkelöffnung um B zwei Bögen.','Verbinde die beiden Schnittpunkte der Bögen – das ist die Mittelsenkrechte.']),
   sol:gridFig(function(f,X){var a=X(A),b=X(B),m=X(M);f.line(a,b,'var(--ink)',2.6).dot(a).dot(b);f.text(a[0]-12,a[1]-10,'A','var(--ink)',14,'font-style="italic"').text(b[0]+12,b[1]-10,'B','var(--ink)',14,'font-style="italic"');
    perp(f,X,A,B,150,'var(--cc)',2.4);f.dot(m,RED,4.5)})+'<p>Die Mittelsenkrechte steht <b>senkrecht</b> auf AB und geht durch die Mitte <b>('+M[0]+'|'+M[1]+')</b>.</p><p><b>Kontrolle:</b> Jeder Punkt auf der Mittelsenkrechten ist von A und B gleich weit entfernt. Miss es an einem Punkt nach!</p>'}}],
 'Umkreis':[
 function(){var R2,M,P,ok,tries=0;
  do{R2=pick([5,10,13,20,25]);var vs=latVecs(R2);M=[rnd(3,7),rnd(3,5)];P=[];for(var k=0;k<3;k++){var v=vs.splice(rnd(0,vs.length-1),1)[0];P.push([M[0]+v[0],M[1]+v[1]])}
   var area=Math.abs((P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[2][0]-P[0][0])*(P[1][1]-P[0][1]));
   ok=P.every(function(p){return p[0]>=1&&p[0]<=9&&p[1]>=1&&p[1]<=7})&&area>=6&&Math.min(hyp(P[0],P[1]),hyp(P[1],P[2]),hyp(P[2],P[0]))>=2.2&&M[1]+Math.sqrt(R2)<=8.3&&M[1]-Math.sqrt(R2)>=-0.3;tries++}while(!ok&&tries<300);
  P.sort(function(p,q){return p[1]-q[1]||p[0]-q[0]});var A=P[0],B=P[1],C=P[2];if(B[0]<A[0]){var t=A;A=B;B=t}var r=Math.sqrt(R2);
  var mx=Math.max(angAt(A,B,C),angAt(B,C,A),angAt(C,A,B)),lage=mx>90.5?'<b>außerhalb</b> des Dreiecks – das Dreieck ist stumpfwinklig':mx>89.5?'<b>auf der längsten Seite</b> – das Dreieck ist rechtwinklig':'<b>im</b> Dreieck – das Dreieck ist spitzwinklig';
  return {q:'Zeichne ein Koordinatensystem (1 Einheit = 1 cm, x bis 10, y bis 8). Zeichne das Dreieck '+pname('A',A)+', '+pname('B',B)+', '+pname('C',C)+'. Konstruiere den <b>Umkreis</b>.',
   help:ol(['Konstruiere die Mittelsenkrechte von <b>zwei</b> Seiten (z. B. AB und BC).','Der Schnittpunkt der Mittelsenkrechten ist der Mittelpunkt <b>M</b>.','Stich mit dem Zirkel in M ein und öffne ihn bis A.','Zeichne den Kreis. Er muss genau durch A, B und C gehen.']),
   sol:gridFig(function(f,X,u){[[A,B],[B,C],[C,A]].forEach(function(e){perp(f,X,e[0],e[1],400,'var(--mut)',1.2,'5 4')});var a=X(A),b=X(B),c=X(C),m=X(M);
    f.circle(m,r*u,'var(--cc)',2.4);f.line(a,b,'var(--ink)',2.6).line(b,c,'var(--ink)',2.6).line(c,a,'var(--ink)',2.6);[a,b,c].forEach(function(p){f.dot(p)});f.dot(m,RED,4.5);
    f.text(a[0]-12,a[1]+12,'A','var(--ink)',14,'font-style="italic"').text(b[0]+12,b[1]+12,'B','var(--ink)',14,'font-style="italic"').text(c[0],c[1]-14,'C','var(--ink)',14,'font-style="italic"').text(m[0]+14,m[1]-10,'M',RED,14,'font-weight="700"')})
    +'<p><b>Kontrolle:</b> M('+M[0]+'|'+M[1]+'), Radius r ≈ '+cm(r)+'.</p><p>M liegt '+lage+'.</p>'}}]
}};
/* Thema 5 */
function SSS(){var a,b,c;do{c=half(4,8);a=half(3,7.5);b=half(3,7.5)}while(!(a+b>c+0.6&&a+c>b+0.6&&b+c>a+0.6));return tri3(a,b,c)}
function tri3(a,b,c){var x=(b*b-a*a+c*c)/(2*c);return {a:a,b:b,c:c,T:{A:[0,0],B:[c,0],C:[x,Math.sqrt(Math.max(0,b*b-x*x))]}}}
function sssSol(d){return triFig(d.T,{given:['a','b','c'],vals:{a:cm(d.a),b:cm(d.b),c:cm(d.c)},arcs:[[d.T.A,d.b,d.T.C],[d.T.B,d.a,d.T.C]]})
 +ol(['Planfigur skizzieren.','Zeichne c = '+cm(d.c)+'. Beschrifte A und B.','Kreisbogen um <b>A</b> mit Radius <b>b = '+cm(d.b)+'</b>.','Kreisbogen um <b>B</b> mit Radius <b>a = '+cm(d.a)+'</b>.','Der Schnittpunkt ist C. Verbinde C mit A und B.'])+kontrolle(d.T,['α','β','γ'])+KLEIN}
G[5]={cats:{'SSS konstruieren':[
 function(){var d=SSS();
  return {q:'Konstruiere das Dreieck mit <b>a = '+cm(d.a)+', b = '+cm(d.b)+', c = '+cm(d.c)+'</b>.',
   help:'<p>'+PLAN+'</p>'+ol(['Welche Seite zeichnest du zuerst? Am einfachsten die Grundseite <b>c</b>.','Den Punkt C findest du mit <b>zwei Kreisbögen</b>.','Überlege: Wie weit ist C von A entfernt? Wie weit von B?']),sol:sssSol(d)}}],
 'Geht das?':[
 function(){var geht=Math.random()<.4,s;if(geht){var d=SSS();s=[d.a,d.b,d.c]}else{s=[half(2,5),half(2,5),0];s[2]=s[0]+s[1]+pick([0,0.5,1,2])}
  var t=s.slice().sort(function(x,y){return x-y});
  return {q:'Kann man ein Dreieck mit <b>a = '+cm(s[0])+', b = '+cm(s[1])+', c = '+cm(s[2])+'</b> konstruieren? Begründe – und konstruiere es, wenn es geht.',
   help:'<p>Die zwei <b>kürzeren</b> Seiten müssen zusammen <b>länger</b> sein als die längste Seite. Sonst treffen sich die Kreisbögen nicht.</p>',
   sol:'<p>'+cm(t[0])+' + '+cm(t[1])+' = '+cm(t[0]+t[1])+'.</p><p>'+(geht?'Das ist länger als '+cm(t[2])+'. <b>Es geht.</b></p>'+sssSol(tri3(s[0],s[1],s[2])):'Das ist '+(t[0]+t[1]===t[2]?'genauso lang wie':'kürzer als')+' '+cm(t[2])+'. <b>Es geht nicht</b> – die Kreisbögen treffen sich nicht.</p>')}}]
}};
/* Thema 6 */
function SWS(){var v=pick([0,1,2]),c=half(4,7.5),al=rnd(5,16)*5,s=half(3,6.5),T,giv,vals,steps,ko,q;
 if(v===0){T={A:[0,0],B:[c,0],C:polc([0,0],al,s)};giv=['c','α','b'];vals={c:cm(c),'α':al+'°',b:cm(s)};q='c = '+cm(c)+', α = '+al+'°, b = '+cm(s);
  steps=['Zeichne c = '+cm(c)+'. Beschrifte A und B.','Trage bei <b>A</b> den Winkel α = '+al+'° ab. Zeichne den Schenkel lang.','Miss auf dem Schenkel von A aus <b>b = '+cm(s)+'</b> ab. Das ist C.','Verbinde C mit B.'];ko=['a','β','γ']}
 else if(v===1){T={A:[0,0],B:[c,0],C:polc([c,0],180-al,s)};giv=['c','β','a'];vals={c:cm(c),'β':al+'°',a:cm(s)};q='c = '+cm(c)+', β = '+al+'°, a = '+cm(s);
  steps=['Zeichne c = '+cm(c)+'. Beschrifte A und B.','Trage bei <b>B</b> den Winkel β = '+al+'° ab (andere Skala!). Zeichne den Schenkel lang.','Miss auf dem Schenkel von B aus <b>a = '+cm(s)+'</b> ab. Das ist C.','Verbinde C mit A.'];ko=['b','α','γ']}
 else{T={A:[0,0],B:polc([0,0],al,s),C:[c,0]};giv=['b','α','c'];vals={b:cm(c),'α':al+'°',c:cm(s)};q='b = '+cm(c)+', α = '+al+'°, c = '+cm(s);
  steps=['Zeichne b = '+cm(c)+'. Beschrifte A und C.','Trage bei <b>A</b> den Winkel α = '+al+'° ab.','Miss auf dem Schenkel von A aus <b>c = '+cm(s)+'</b> ab. Das ist B.','Verbinde B mit C.'];ko=['a','β','γ']}
 return {q:'<b>SWS:</b> Konstruiere das Dreieck mit <b>'+q+'</b>.',help:'<p>'+PLAN+'</p>'+ol(['Der Winkel liegt <b>zwischen</b> den beiden Seiten. Beginne mit einer Seite, die am Winkel liegt.','Trage dann den Winkel an.','Die zweite Seite misst du auf dem Schenkel ab.']),
  sol:triFig(T,{given:giv,vals:vals})+ol(['Planfigur skizzieren.'].concat(steps))+kontrolle(T,ko)+KLEIN}}
function WSW(rechnen){var c=half(4,7.5),al=rnd(6,14)*5,be=rnd(6,14)*5;if(al+be>150)be=145-al;var ga=180-al-be,t=c*Math.sin(rad(be))/Math.sin(rad(al+be)),T={A:[0,0],B:[c,0],C:polc([0,0],al,t)};
 var pre=rechnen?['Berechne zuerst β: β = 180° − '+al+'° − '+ga+'° = <b>'+be+'°</b>.']:[];
 return {q:'<b>WSW:</b> Konstruiere das Dreieck mit <b>c = '+cm(c)+', α = '+al+'°, '+(rechnen?'γ = '+ga+'°':'β = '+be+'°')+'</b>.',
  help:'<p>'+PLAN+'</p>'+ol((rechnen?['Für die Konstruktion brauchst du die beiden Winkel <b>an der Seite c</b>: α und β. Berechne β mit der Winkelsumme 180°.']:[]).concat(['Zeichne die Seite c.','Trage an <b>beiden Enden</b> den passenden Winkel ab.','Wo sich die Schenkel treffen, liegt C.'])),
  sol:triFig(T,{given:['c','α','β'],vals:{c:cm(c),'α':al+'°','β':be+'°'},rays:[[T.A,al,t*1.15],[T.B,180-be,hyp(T.B,T.C)*1.15]]})+ol(pre.concat(['Planfigur skizzieren.','Zeichne c = '+cm(c)+'. Beschrifte A und B.','Trage bei A den Winkel α = '+al+'° ab.','Trage bei B den Winkel β = '+be+'° ab (andere Skala!).','Der Schnittpunkt der Schenkel ist C.']))+kontrolle(T,['a','b'].concat(rechnen?[]:['γ']))+KLEIN}}
G[6]={cats:{'SWS':[SWS],'WSW':[function(){return WSW(false)}],'Bonus: WSW mit Rechnen':[function(){return WSW(true)}]}};
/* Thema 7 */
function SsW(){var v=pick([0,1]),base=half(3.5,6),al=rnd(6,15)*5,opp=base+half(0.5,2);
 var sn=Math.sin(rad(al)),t=base*Math.cos(rad(al))+Math.sqrt(opp*opp-base*base*sn*sn),T,giv,vals,q,steps,ko;
 if(v===0){T={A:[0,0],B:[base,0],C:polc([0,0],al,t)};giv=['c','α','a'];vals={c:cm(base),'α':al+'°',a:cm(opp)};q='c = '+cm(base)+', α = '+al+'°, a = '+cm(opp);
  steps=['Zeichne c = '+cm(base)+'. Beschrifte A und B.','Trage bei A den Winkel α = '+al+'° ab. Zeichne den Schenkel lang.','Kreisbogen um <b>B</b> mit Radius <b>a = '+cm(opp)+'</b>.','Wo der Bogen den Schenkel schneidet, liegt C. Verbinde C mit B.'];ko=['b','β','γ']}
 else{T={A:[0,0],B:polc([0,0],al,t),C:[base,0]};giv=['b','α','a'];vals={b:cm(base),'α':al+'°',a:cm(opp)};q='b = '+cm(base)+', α = '+al+'°, a = '+cm(opp);
  steps=['Zeichne b = '+cm(base)+'. Beschrifte A und C.','Trage bei A den Winkel α = '+al+'° ab. Zeichne den Schenkel lang.','Kreisbogen um <b>C</b> mit Radius <b>a = '+cm(opp)+'</b>.','Wo der Bogen den Schenkel schneidet, liegt B. Verbinde B mit C.'];ko=['c','β','γ']}
 var other=v===0?'B':'C';
 return {q:'<b>SsW:</b> Konstruiere das Dreieck mit <b>'+q+'</b>.',help:'<p>'+PLAN+'</p>'+ol(['Prüfe: Der Winkel α liegt <b>gegenüber</b> von a, und a ist die <b>längere</b> Seite. Dann gibt es genau ein Dreieck.','Beginne mit der Seite, die am Winkel α liegt, und trage α an.','Den letzten Punkt findest du mit einem <b>Kreisbogen</b> um '+other+' (Radius a).']),
  sol:triFig(T,{given:giv,vals:vals,rays:[[T.A,al,t*1.2]],arcs:[[v===0?T.B:T.C,opp,v===0?T.C:T.B]]})+ol(['Planfigur skizzieren.'].concat(steps))+kontrolle(T,ko)+KLEIN}}
G[7]={cats:{'SsW':[SsW],'WWW':[
 function(){var al=rnd(6,14)*5,be=rnd(6,14)*5,ga=180-al-be+pick([0,0,0,10,-10]),s=al+be+ga,ok=s===180;
  function T(c){var t=c*Math.sin(rad(be))/Math.sin(rad(al+be));return [[0,0],[c,0],polc([0,0],al,t)]}
  var fig='';if(ok){var f=new Fig(340,230),T2=T(6),T1=T(4),M=Map(T2,340,230,30);[[T2,'var(--cc)'],[T1,RED]].forEach(function(x){var P=x[0].map(M);f.line(P[0],P[1],x[1],2.4).line(P[1],P[2],x[1],2.4).line(P[2],P[0],x[1],2.4)});
   f.text(M([2,0])[0],M([2,0])[1]+14,'c = 4 cm',RED,12).text(M([5,0])[0],M([5,0])[1]+14,'c = 6 cm','var(--cc)',12);fig=f.svg()}
  return {q:'<b>WWW:</b> Gegeben sind <b>α = '+al+'°, β = '+be+'°, γ = '+ga+'°</b>. Prüfe zuerst, ob es das Dreieck gibt. Wenn ja: Zeichne zwei verschieden große Dreiecke mit diesen Winkeln (c = 4 cm und c = 6 cm).',
   help:ol(['Addiere die drei Winkel. Es müssen genau 180° sein.','Wenn ja: Zeichne c = 4 cm und trage α und β an (wie bei WSW). Dann das Gleiche mit c = 6 cm.','Vergleiche die beiden Dreiecke.']),
   sol:'<p>'+al+'° + '+be+'° + '+ga+'° = <b>'+s+'°</b>.</p>'+(ok?'<p>Das passt. Es gibt das Dreieck – aber <b>nicht eindeutig</b>: Mit den gleichen Winkeln gibt es viele verschieden große Dreiecke.</p>'+fig+KLEIN:'<p>Das sind nicht 180°. <b>So ein Dreieck gibt es nicht.</b></p>')}}],
 'Welcher Fall?':[
 function(){var S={SSS:[['a','b','c']],SWS:[['b','α','c'],['a','β','c'],['a','γ','b']],WSW:[['α','c','β'],['β','a','γ'],['α','b','γ']],SsW:[['a','b','α'],['b','c','β'],['c','a','γ']],WWW:[['α','β','γ']]},c=pick(Object.keys(S));
  var g=pick(S[c]),v={};g.forEach(function(k){v[k]=/[abc]/.test(k)?cm(half(3,8)):rnd(5,14)*5+'°'});
  var expl={SSS:'drei Seiten',SWS:'zwei Seiten und der Winkel <b>dazwischen</b>',WSW:'eine Seite und die <b>zwei Winkel an dieser Seite</b>',SsW:'zwei Seiten und ein Winkel, der <b>nicht</b> dazwischen liegt',WWW:'nur drei Winkel'};
  return {q:'Gegeben: <b>'+g.map(function(k){return k+' = '+v[k]}).join(', ')+'</b>. Skizziere eine Planfigur und markiere das Gegebene rot. Welcher Fall ist das: SSS, SWS, WSW, SsW oder WWW?',
   help:ul(['SSS: drei Seiten','SWS: zwei Seiten und der Winkel <b>zwischen</b> ihnen','WSW: eine Seite und die beiden Winkel <b>an</b> dieser Seite','SsW: zwei Seiten und ein Winkel, der einer Seite <b>gegenüber</b> liegt','WWW: drei Winkel']),
   sol:triFig({A:[0,0],B:[5,0],C:[2,3.4]},{given:g,vals:v})+'<p>Das ist <b>'+c+'</b>: '+expl[c]+'.</p>'+(c==='WWW'?'<p>Mit WWW ist das Dreieck nicht eindeutig.</p>':'')}}]
}};

/* ---------- Oberfläche ---------- */
var KEY='trainer-count-'+N,cats=G[N].cats,names=Object.keys(cats),cur='alle',count=0,task=null;
try{count=+localStorage.getItem(KEY)||0}catch(e){}
function gen(){var list=cur==='alle'?names.filter(function(n){return n.indexOf('Bonus')!==0}):[cur];var c=pick(list);return {cat:c,t:pick(cats[c])()}}
function render(){var t=task.t;
 var chips='<div class="tr-chips" role="group" aria-label="Aufgabenart"><button type="button" data-c="alle" aria-pressed="'+(cur==='alle')+'">Gemischt</button>'+names.map(function(n){return '<button type="button" data-c="'+n+'" aria-pressed="'+(cur===n)+'"'+(n.indexOf('Bonus')===0?' class="bonus"':'')+'>'+n+'</button>'}).join('')+'</div>';
 root.innerHTML=chips+'<div class="tr-card"><div class="tr-top"><span>'+task.cat+' · im Heft bearbeiten</span><span>'+(count?'Geschafft: '+count:'')+'</span></div>'
  +(t.fig||'')+'<p class="tr-q">'+t.q+'</p>'
  +'<details class="tr-det help"><summary>Hilfe</summary><div>'+t.help+'</div></details>'
  +'<details class="tr-det sol"><summary>Musterlösung</summary><div>'+t.sol+'</div></details>'
  +'<div class="tr-nav"><button type="button" class="tr-btn" id="tr-next">Geschafft – nächste Aufgabe</button><button type="button" class="tr-btn alt" id="tr-skip">Andere Aufgabe</button></div></div>';
 root.querySelectorAll('.tr-chips button').forEach(function(b){b.onclick=function(){cur=b.getAttribute('data-c');task=gen();render()}});
 root.querySelector('#tr-next').onclick=function(){count++;try{localStorage.setItem(KEY,count)}catch(e){}task=gen();render();root.scrollIntoView({block:'start',behavior:'smooth'})};
 root.querySelector('#tr-skip').onclick=function(){task=gen();render()};
}
task=gen();render();
})();
