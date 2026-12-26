/* Zeichen-Hilfen für die Zinsrechnung: Farben, Überschrift, Dreisatz-Tabelle, Formeln */
var CK='#C8202F',CZ='#1F6FB8',CP='#3B8526',CI='#2f2f33';
function rectPts(x,y,w,h){return [].concat(linePts(x,y,x+w,y),linePts(x+w,y,x+w,y+h).slice(1),linePts(x+w,y+h,x,y+h).slice(1),linePts(x,y+h,x,y).slice(1))}
function lastW(){var t=G.txt.lastChild;return t&&t.getComputedTextLength?t.getComputedTextLength():0}
async function kopf(s){await write(40,60,s,{size:42,bold:true});await stroke(linePts(38,74,44+lastW(),75),{c:CI,w:2.4,j:0.5,ms:500})}
/* Mehrfarbige Zeile: [[Text,Farbe],…] */
async function mix(x,y,parts,o){o=o||{};for(var i=0;i<parts.length;i++){var p=parts[i];if(typeof p==='string')p=[p,CI];await write(x,y,p[0],{size:o.size||28,c:p[1],bold:p[1]!==CI||o.bold});x+=lastW()+(o.gap!=null?o.gap:7)}return x}
/* gegebene Werte mit Semikolon trennen */
function semi(g){var r=[];g.forEach(function(p,i){r.push(i<g.length-1?[(p[1]?p[0]:p)+';',p[1]||CI]:p)});return r}
/* Rechnung: Texte und Brüche {n,d,nc,dc}; {sub:'t'} = Index */
async function expr(x,ly,items,o){o=o||{};var s=o.size||38;for(var i=0;i<items.length;i++){var t=items[i];
 if(typeof t==='string')t=[t,CI];
 if(Array.isArray(t)){await write(x,ly+s*0.3,t[0],{size:s,c:t[1],bold:true});x+=lastW()+s*0.24}
 else if(t.sub){await write(x-s*0.24,ly+s*0.48,t.sub,{size:s*0.6,c:t.c||CI,bold:true});x+=lastW()}
 else{var wd=Math.max(String(t.n).length,String(t.d).length)*s*0.4+s*0.3,cx=x+wd/2;
  await write(cx,ly-s*0.2,String(t.n),{size:s*0.92,c:t.nc||CI,anchor:'middle',bold:true});
  await stroke(linePts(x,ly,x+wd,ly),{c:CI,w:2.4,j:0.3,ms:260});
  await write(cx,ly+s*0.74,String(t.d),{size:s*0.92,c:t.dc||CI,anchor:'middle',bold:true});x+=wd+s*0.24}}
 return x}
/* Rechenpfeil neben der Tabelle */
async function pfeil(x,y1,y2,dir,txt){var p=[],n=16;for(var i=0;i<=n;i++){var a=-Math.PI/2+Math.PI*i/n;p.push([x+dir*30*Math.cos(a),(y1+y2)/2+(y2-y1)/2*Math.sin(a)])}
 await stroke(p,{c:CI,w:2.2,j:0.3,ms:420});
 await stroke([[x+dir*13,y2-12],[x+dir*2,y2],[x+dir*16,y2+3]],{c:CI,w:2.2,j:0.1,ms:160});
 await write(x+dir*40,(y1+y2)/2+9,txt,{size:30,anchor:dir<0?'end':'start',bold:true})}
var TB={x:150,w:150,h:58,hh:44};
function cellY(y,r){return y+TB.hh+TB.h*r+TB.h/2}
async function tafel(y,head){var H=TB.hh+3*TB.h,W=2*TB.w,x=TB.x;
 var bg=el('rect',{x:x,y:y,width:W,height:TB.hh,fill:'#DDEFF0',opacity:0});await fade(bg,1);
 await stroke(rectPts(x,y,W,H),{w:2.2,j:0.5,ms:800});
 await stroke(linePts(x+TB.w,y,x+TB.w,y+H),{w:2,j:0.4,ms:300});
 for(var r=0;r<3;r++)await stroke(linePts(x,y+TB.hh+r*TB.h,x+W,y+TB.hh+r*TB.h),{w:1.8,j:0.4,ms:220});
 await write(x+TB.w/2,y+32,head[0],{size:28,anchor:'middle',bold:true});await write(x+TB.w*1.5,y+32,head[1],{size:28,anchor:'middle',bold:true})}
async function zelle(y,r,c,t,col,o){await write(TB.x+TB.w*(c+0.5),cellY(y,r)+11,t,{size:34,anchor:'middle',c:col||CI,bold:!!col});return G.txt.lastChild}

/* ---- Effekte: sie lenken nur den Blick, es kommt kein neuer Inhalt dazu ---- */
/* Farbfläche unter den Strichen (wie Buntstift ausgemalt) */
function farbe(d,c,o){var p=el('path',{d:d,fill:c,opacity:0},G.tools);return fade(p,o||0.55)}
/* Zelle leuchtet auf */
function leuchte(y,r,c,an){var x=TB.x+TB.w*c+4,yy=y+TB.hh+TB.h*r+4,e=el('rect',{x:x,y:yy,width:TB.w-8,height:TB.h-8,rx:8,fill:'#FFE98A',opacity:0},G.tools);return fade(e,1).then(function(){return{aus:function(){return fade(e,0).then(function(){e.remove()})},el:e}})}
/* Textmarker: wischt von links nach rechts */
async function marker(x,y,w,h){var e=el('path',{d:wob(linePts(x,y,x+w,y),1.2),fill:'none',stroke:'#FFE98A','stroke-width':h,'stroke-linecap':'butt'},G.tools),L=e.getTotalLength();e.style.strokeDasharray=L;await anim(380,function(k){e.style.strokeDashoffset=L*(1-k);if(k<1)stift(x+w*k,y,'#F2C300')})}
/* mit dem Stift einkreisen */
function kreis(cx,cy,rx,ry){var p=[],n=60;for(var i=0;i<=n;i++){var a=(-110+385*i/n)*Math.PI/180,g=1+0.05*i/n;p.push([cx+rx*g*Math.cos(a),cy+ry*g*Math.sin(a)])}return stroke(p,{c:'#F26522',w:3.4,j:0.5,ms:620})}
/* kleiner Funkenkranz in den Schulfarben, verschwindet wieder */
function funken(cx,cy,rx,ry){var F=['#F9A825','#E94F5B','#F26522','#7AC9C8','#AED693','#17607E'],s=[];if(skip)return Promise.resolve();for(var i=0;i<14;i++)s.push(el('line',{stroke:F[i%6],'stroke-width':4.5,'stroke-linecap':'round'},G.over));
 return anim(420,function(k){s.forEach(function(e,i){var a=i/14*2*Math.PI,q=1.12+0.45*k,l=0.16*(1-k)+0.02;e.setAttribute('x1',cx+rx*q*Math.cos(a));e.setAttribute('y1',cy+ry*q*1.25*Math.sin(a));e.setAttribute('x2',cx+rx*(q+l)*Math.cos(a));e.setAttribute('y2',cy+ry*(q+l)*1.25*Math.sin(a));e.setAttribute('opacity',1-k*k)})}).then(function(){s.forEach(function(e){e.remove()})})}
/* Geldschein gleitet am Pfeil entlang */
function schein(x1,x2,y,t,c){if(skip)return Promise.resolve();stiftWeg();var g=el('g',{},G.over),w=t.length*13+26;g.innerHTML='<rect x="'+(-w/2)+'" y="-21" width="'+w+'" height="42" rx="6" fill="'+c+'"/><rect x="'+(-w/2+4)+'" y="-17" width="'+(w-8)+'" height="34" rx="4" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/><text y="9" text-anchor="middle" font-family="Caveat, Arial, sans-serif" font-weight="700" font-size="28" fill="#fff">'+t+'</text>';
 return anim(750,function(k){g.setAttribute('transform','translate('+(x1+(x2-x1)*k)+' '+(y-Math.sin(k*Math.PI)*16)+')');g.setAttribute('opacity',k<0.12?k/0.12:k>0.88?(1-k)/0.12:1)}).then(function(){g.remove()})}
/* Kleine Zeichnung zur Aufgabe, oben rechts neben dem Text (Mitte 550 | 150) */
/* Fertige Freihand-Bilder von Streamline: werden mit dem Stift von links nach rechts freigelegt */
var BN=0;
async function bild(n,x,y,g){var id='wisch'+(++BN),s=el('svg',{x:x,y:y,width:g,height:g,viewBox:SYMBOL[n].v,color:'#2f2f33'}),w=+SYMBOL[n].v.split(' ')[2];
 s.innerHTML='<defs><clipPath id="'+id+'"><rect x="0" y="0" width="0" height="'+w+'"/></clipPath></defs><g clip-path="url(#'+id+')">'+SYMBOL[n].b+'</g>';var r=s.querySelector('rect');
 await anim(700,function(k){r.setAttribute('width',w*k);if(k<1)stift(x+g*k,y+g*(0.5+0.42*Math.sin(k*34)),'#2f2f33')},'lin')}
function B(n){return function(){return bild(n,494,92,116)}}
var BILD={handy:B('tHandy'),buecher:B('tBuecher'),preis:B('tPreis'),muenzen:B('tMuenzen'),monate:B('tMonate'),tage:B('tTage'),rad:B('tRad')};

/* Bauplan 1: Dreisatz. r = 3 Zeilen, f = Farben, op = Rechenschritte, gesucht ist immer unten rechts */
function dreisatz(c){var y=250,q;
 var st=[
 async function(){await kopf(c.kopf);for(var i=0;i<c.auf.length;i++)await write(40,114+i*33,c.auf[i],{size:28});if(c.bild)await c.bild();await mix(40,190,['gegeben:'].concat(semi(c.geg)));await mix(40,224,['gesucht:'].concat(c.ges));await note(0)},
 async function(){await tafel(y,c.head);await zelle(y,0,0,c.r[0][0],c.f[0][0]);await zelle(y,0,1,c.r[0][1],c.f[0][1]);await zelle(y,2,0,c.r[2][0],c.f[1][0]);q=await zelle(y,2,1,'?',c.f[1][1]);await note(1)},
 async function(){await rechne(0,c.op[0],-1,c.r[1][0]);await rechne(0,c.op[0],1,c.r[1][1]);await note(2)},
 /* Denkpause: beide Pfeile sind da, das Fragezeichen wartet */
 async function(){await rechne(1,c.op[1],-1);await rechne(1,c.op[1],1);stiftWeg();var l=await leuchte(y,2,1);l.el.setAttribute('class','warte');q.setAttribute('class','frage');await note(3)},
 async function(){var w=G.tools.querySelector('.warte');if(q)q.remove();await zelle(y,2,1,c.r[2][1],c.f[1][1]);if(w)w.setAttribute('class','');var cx=TB.x+TB.w*1.5,cy=cellY(y,2);await kreis(cx,cy,64,30);stiftWeg();await funken(cx,cy,70,34);await write(40,518,c.ant,{size:32,bold:true});await merke(c.merke[0],c.merke[1])}];
 /* ein Rechenschritt: obere Zelle leuchtet, Pfeil, dann das Ergebnis darunter */
 async function rechne(z,op,d,erg){var s=d<0?0:1,l=await leuchte(y,z,s),a=cellY(y,z)+(z?4:0),b=cellY(y,z+1)-(z?0:4);await pfeil(d<0?TB.x-6:TB.x+2*TB.w+6,a,b,d,op);if(erg){var m=await leuchte(y,z+1,s);await zelle(y,z+1,s,erg);await m.aus()}await l.aus()}
 if(c.fo)st.push(async function(){await write(40,590,'Mit Formel:',{size:28});await expr(175,581,c.fo,{size:33});await note(4)});
 return st}
/* Bauplan 2: Formel */
function formel(c){return [
 async function(){await kopf(c.kopf);await expr(40,140,c.wort,{size:40});await note(0)},
 async function(){await expr(40,245,c.zeichen,{size:44});await note(1)},
 async function(){await mix(40,340,['gegeben:'].concat(semi(c.geg)));await expr(40,405,c.ein,{size:42});await note(2)},
 async function(){var e=await expr(40,515,c.erg,{size:42});await marker(34,517,e-34,46);await write(40,605,c.ant,{size:32,bold:true});await note(3);await merke(c.merke[0],c.merke[1])}]}
/* Bauplan 3: Textaufgabe */
function textaufgabe(c){return [
 async function(){await kopf(c.kopf);for(var i=0;i<c.auf.length;i++)await write(40,122+i*38,c.auf[i],{size:31});if(c.bild)await c.bild();await note(0)},
 async function(){await mix(40,268,['gegeben:'].concat(semi(c.geg)),{size:32});await mix(40,310,['gesucht:'].concat(c.ges),{size:32});await note(1)},
 async function(){await write(40,372,'Rechnung:',{size:30});await expr(40,435,c.rech,{size:40});if(c.rech2)await expr(40,515,c.rech2,{size:40});await note(2)},
 async function(){var ya=c.rech2?590:540;await write(40,ya,c.ant,{size:32,bold:true});await marker(34,ya-9,lastW()+12,38);await note(3);await merke(c.merke[0],c.merke[1])}]}
