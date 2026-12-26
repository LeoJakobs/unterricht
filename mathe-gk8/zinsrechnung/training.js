/* Training: immer neue Aufgaben fürs Heft. Jede Aufgabe = {text, tab?, tipp, schritte[], lsg}.
   Ergebnisse werden aus denselben Zahlen berechnet, die im Text stehen. */
var Training=(function(){
const zufall=a=>a[Math.floor(Math.random()*a.length)];
const r2=x=>Math.round(x*100)/100;
/* Zahl deutsch schreiben: Geld mit 2 Stellen, wenn Cent vorkommen */
const zahl=x=>r2(x).toLocaleString('de-DE',{maximumFractionDigits:2,useGrouping:Math.abs(x)>=10000}).replace(/\./g,'\u202f');
const geld=x=>{x=r2(x);return (Number.isInteger(x)?zahl(x):x.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:x>=10000}).replace(/\./g,'\u202f'))};
const eu=x=>geld(x)+'\u00a0€', pz=x=>zahl(x)+'\u00a0%';
const k=t=>`<b class="k">${t}</b>`, z=t=>`<b class="z">${t}</b>`, p=t=>`<b class="p">${t}</b>`;
const br=(a,b)=>`<span class="br"><span>${a}</span><span>${b}</span></span>`;
const NAMEN=['Mia','Can','Ella','Noah','Lina','Emre','Sina','Tom','Aylin','Ben','Zoe','Samir','Jana','Luis','Hanna','Omar'];
const DING=['einen Roller','ein Fahrrad','eine Kamera','einen Laptop','ein Sofa','eine Gitarre'];
/* Dreisatz-Tabelle; null = Lücke */
function tab(kopf,z3,op){return `<div class="ds"><div class="ops l"><i>${op[0]}</i><i>${op[1]}</i></div><table><thead><tr><th>${kopf[0]}</th><th>${kopf[1]}</th></tr></thead><tbody>${z3.map(r=>`<tr>${r.map(c=>`<td>${c==null?'<span class="luecke">?</span>':c}</td>`).join('')}</tr>`).join('')}</tbody></table><div class="ops r"><i>${op[0]}</i><i>${op[1]}</i></div></div>`}
const gg=(a,b)=>`<p><u>gegeben:</u> ${a}<br><u>gesucht:</u> ${b}</p>`;
/* die drei Grundrechnungen; n = Namen der Größen */
const ZN={K:'K',Z:'Z',ganz:'Kapital',teil:'Zinsen',satz:'Zinssatz'},PN={K:'G',Z:'W',ganz:'Grundwert',teil:'Prozentwert',satz:'Prozentsatz'};
function rechneZ(K,P,n=ZN,ant){const Z=r2(K*P/100),o=[': 100','· '+zahl(P)];return{Z,
 skel:tab(['Anteil','Euro'],[['100 %',k(geld(K))],['1 %',null],[p(pz(P)),null]],o),
 tipp:`100 % sind ${k(eu(K))}. Rechne zuerst auf 1 %: durch 100 teilen. Dann mal ${zahl(P)}.`,
 schritte:[gg(`${k(n.K+' = '+eu(K))}; ${p('p % = '+pz(P))}`,z(n.Z)),
  tab(['Anteil','Euro'],[['100 %',k(geld(K))],['1 %',geld(K/100)],[p(pz(P)),null]],o),
  tab(['Anteil','Euro'],[['100 %',k(geld(K))],['1 %',geld(K/100)],[p(pz(P)),z(geld(Z))]],o),
  `<p>Mit der Formel: ${z(n.Z)} = ${k(eu(K))} · ${br(p(zahl(P)),100)} = ${z(eu(Z))}</p>`],
 lsg:ant||`Die ${n.teil} betragen ${z(eu(Z))}.`}}
function rechneP(K,P,n=ZN,ant){const Z=r2(K*P/100),o=[': 100','· '+zahl(P)];return{Z,
 skel:tab(['Euro','Anteil'],[[k(geld(K)),'100 %'],[geld(K/100),null],[z(geld(Z)),null]],o),
 tipp:`${k(eu(K))} sind 100 %. Teile beide Seiten durch 100. Mit welcher Zahl kommst du dann auf ${z(eu(Z))}?`,
 schritte:[gg(`${k(n.K+' = '+eu(K))}; ${z(n.Z+' = '+eu(Z))}`,p('p %')),
  tab(['Euro','Anteil'],[[k(geld(K)),'100 %'],[geld(K/100),'1 %'],[z(geld(Z)),null]],o),
  tab(['Euro','Anteil'],[[k(geld(K)),'100 %'],[geld(K/100),'1 %'],[z(geld(Z)),p(pz(P))]],o),
  `<p>Mit der Formel: ${p('p %')} = ${br(z(eu(Z)),k(eu(K)))} = ${(P/100).toLocaleString('de-DE',{maximumFractionDigits:4})} = ${p(pz(P))}</p>`],
 lsg:ant||`Der ${n.satz} beträgt ${p(pz(P))}.`}}
function rechneK(K,P,n=ZN,ant){const Z=r2(K*P/100),o=[': '+zahl(P),'· 100'];return{Z,
 skel:tab(['Anteil','Euro'],[[p(pz(P)),z(geld(Z))],['1 %',null],['100 %',null]],o),
 tipp:`${p(pz(P))} sind ${z(eu(Z))}. Rechne zuerst auf 1 %: durch ${zahl(P)} teilen. Dann mal 100.`,
 schritte:[gg(`${z(n.Z+' = '+eu(Z))}; ${p('p % = '+pz(P))}`,k(n.K)),
  tab(['Anteil','Euro'],[[p(pz(P)),z(geld(Z))],['1 %',geld(K/100)],['100 %',null]],o),
  tab(['Anteil','Euro'],[[p(pz(P)),z(geld(Z))],['1 %',geld(K/100)],['100 %',k(geld(K))]],o),
  `<p>Mit der Formel: ${k(n.K)} = ${z(eu(Z))} · ${br(100,p(zahl(P)))} = ${k(eu(K))}</p>`],
 lsg:ant||`${n===PN?'Der Grundwert':'Das Kapital'} beträgt ${k(eu(K))}.`}}
/* Zahlen: Stufe 1 ganz glatt, Stufe 2 größer, Stufe 3 auch mit ,5 */
const KAP=[[100,200,300,400,500,600,700,800,900,1000],[1100,1200,1400,1500,1600,1800,2400,2500,3200,4500],[400,600,800,1200,1600,2400,3000,3600,5000,12000]];
const SATZ=[[2,3,4,5,6],[2,3,4,5,6,7,8,9],[1.5,2,2.5,3,3.5,4,4.5,6]];
const wahl=s=>[zufall(KAP[s]),zufall(SATZ[s])];
const pack=(r,text,mitTab)=>({text,tab:mitTab?r.skel:'',tipp:r.tipp,schritte:r.schritte,lsg:r.lsg});
/* Sachtexte zur Zinsrechnung */
function sach(art,K,P){const N=zufall(NAMEN),Z=r2(K*P/100),leih=Math.random()<.5,D=zufall(DING);
 if(art==='p')return pack(rechneP(K,P,ZN),leih?`${N} leiht sich ${eu(K)} für ${D}. Nach einem Jahr zahlt ${N} ${eu(Z)} Zinsen. Wie hoch ist der Zinssatz?`:`${N} legt ${eu(K)} bei der Bank an. Nach einem Jahr kommen ${eu(Z)} Zinsen dazu. Wie hoch ist der Zinssatz?`);
 if(art==='z')return pack(rechneZ(K,P,ZN,leih?`${N} zahlt ${z(eu(Z))} Zinsen.`:`${N} bekommt ${z(eu(Z))} Zinsen.`),leih?`${N} nimmt für ${D} einen Kredit über ${eu(K)} auf. Der Zinssatz beträgt ${pz(P)}. Wie viel Zinsen zahlt ${N} nach einem Jahr?`:`${N} hat ${eu(K)} gespart und legt das Geld zu ${pz(P)} an. Wie viel Zinsen gibt es nach einem Jahr?`);
 return pack(rechneK(K,P,ZN,leih?`${N} hat sich ${k(eu(K))} geliehen.`:`${N} hat ${k(eu(K))} angelegt.`),leih?`${N} zahlt nach einem Jahr ${eu(Z)} Zinsen für einen Kredit. Der Zinssatz beträgt ${pz(P)}. Wie viel Geld hat ${N} sich geliehen?`:`${N} bekommt nach einem Jahr ${eu(Z)} Zinsen. Der Zinssatz beträgt ${pz(P)}. Wie viel Geld hat ${N} angelegt?`)}
function sachP(art){const [K,P]=[zufall([200,300,400,500,600,800,900]),zufall([5,10,12,15,20,25,30,40])],W=K*P/100;
 if(art==='W')return pack(rechneZ(K,P,PN,`Du sparst ${z(eu(W))}.`),`${zufall(['Ein Handy','Ein Fahrrad','Ein Fernseher','Eine Konsole'])} kostet ${eu(K)}. Du bekommst ${pz(P)} Rabatt. Wie viel Geld sparst du?`,true);
 if(art==='p')return pack(rechneP(K,P,PN,`Das sind ${p(pz(P))}.`),`Eine Klasse braucht ${eu(K)} für einen Ausflug. Sie hat schon ${eu(W)} gesammelt. Wie viel Prozent sind das?`,true);
 return pack(rechneK(K,P,PN,`Der ganze Preis beträgt ${k(eu(K))}.`),`${zufall(NAMEN)} zahlt ${eu(W)} an. Das sind ${pz(P)} vom ganzen Preis. Wie hoch ist der ganze Preis?`,true)}
/* Thema 1: Begriffe */
function satz3(){const [K,P]=wahl(0),Z=r2(K*P/100),N=zufall(NAMEN),v=zufall([
  [a=>`${N} legt ${a.K} an.`,a=>`Nach einem Jahr kommen ${a.Z} dazu.`,a=>`Das sind ${a.P}.`],
  [a=>`${N} leiht sich ${a.K} von der Bank.`,a=>`Nach einem Jahr zahlt ${N} ${a.Z} extra.`,a=>`Das sind ${a.P}.`],
  [a=>`${N} hat ${a.K} auf dem Sparkonto.`,a=>`Die Bank schreibt nach einem Jahr ${a.Z} gut.`,a=>`Das entspricht ${a.P}.`]]);return{K,P,Z,N,v}}
function begriffe(){const s=satz3();
 return{text:`${k('K = '+eu(s.K))}, ${z('Z = '+eu(s.Z))}, ${p('p % = '+pz(s.P))}`,frage:'Schreibe dazu eine kleine Geschichte mit allen drei Angaben.',tipp:'So kannst du anfangen: „… legt … € bei der Bank an.“ oder „… leiht sich … €.“',schritte:['<p>Eine mögliche Lösung:</p>',`<p>${s.v.map(f=>f({K:k(eu(s.K)),Z:z(eu(s.Z)),P:p(pz(s.P))})).join(' ')}</p>`],lsg:'Prüfe: Kommen alle drei Angaben vor? Ist das Kapital der große Betrag?'}}
/* Thema 5: Teile eines Jahres */
function zeit(einheit,text){const M=einheit==='m',ganz=M?12:360;let K,P,J,t,E,n=0;
 do{K=zufall(M?[600,1200,1800,2400,3000,3600]:[900,1200,1800,2700,3600,7200]);P=zufall([2,3,4,5,6,8]);J=r2(K*P/100);t=zufall(M?[2,3,4,5,6,7,8,9,10]:[20,30,40,45,50,60,80,90,100,120]);E=J*t/ganz;n++}while((Math.abs(J/ganz*100-Math.round(J/ganz*100))>1e-9||Math.abs(E*100-Math.round(E*100))>1e-9)&&n<500);
 const N=zufall(NAMEN),w=M?'Monate':'Tage',o=[': '+ganz,'· '+t],e1=J/ganz;
 const T=text?`${N} ${zufall(['leiht sich '+eu(K)+' für '+zufall(DING),'überzieht das Konto um '+eu(K)])}. Der Zinssatz beträgt ${pz(P)}. Nach ${t} ${M?'Monaten':'Tagen'} zahlt ${N} das Geld zurück. Wie viel Zinsen sind das?`:`${k('K = '+eu(K))}; ${p('p % = '+pz(P))}; Zeit: ${t} ${w}`;
 const rows=(a,b)=>[[ganz,z(geld(J))],[1,a],[t,b]];
 return{text:T,frage:text?'':`Berechne die Zinsen für ${t} ${w}.`,tab:'',tipp:`Rechne zuerst die Zinsen für 1 Jahr aus: ${geld(K)} · ${zahl(P)} : 100. Ein Bankjahr hat ${M?'12 Monate':'360 Tage'}.`,
 schritte:[`<p>Zinsen für ein ganzes Jahr: ${k(eu(K))} · ${br(p(zahl(P)),100)} = ${z(eu(J))}</p>`,'<p>Tabelle mit '+(M?'Monaten':'Tagen')+':</p>'+tab([w,'Euro'],rows(geld(e1),null),o),tab([w,'Euro'],rows(geld(e1),z(geld(E))),o),`<p>Mit dem Zeitfaktor: ${z('Z<sub>t</sub>')} = ${z(eu(J))} · ${br(t,ganz)} = ${z(eu(E))}</p>`],
 lsg:`Die Zinsen für ${t} ${w} betragen ${z(eu(E))}.`}}
const stufen=(art)=>[
 {name:'★ Mit Tabelle',neu:()=>{const [K,P]=wahl(0),r={z:rechneZ,p:rechneP,k:rechneK}[art](K,P);return Object.assign(pack(r,GEG[art](K,P),true),{frage:'Übertrage die Tabelle ins Heft und fülle sie aus.'})}},
 {name:'★★ Nur Zahlen',neu:()=>{const [K,P]=wahl(1),r={z:rechneZ,p:rechneP,k:rechneK}[art](K,P);return Object.assign(pack(r,GEG[art](K,P)),{frage:'Rechne mit dem Dreisatz oder mit der Formel.'})}},
 {name:'★★★ Textaufgabe',neu:()=>Object.assign(sach(art,...wahl(2)),{frage:'Schreibe gegeben, gesucht, Rechnung und Antwortsatz auf.'})}];
const GEG={z:(K,P)=>`${k('K = '+eu(K))}; ${p('p % = '+pz(P))}. Berechne die Zinsen ${z('Z')}.`,p:(K,P)=>`${k('K = '+eu(K))}; ${z('Z = '+eu(K*P/100))}. Berechne den Zinssatz ${p('p %')}.`,k:(K,P)=>`${z('Z = '+eu(K*P/100))}; ${p('p % = '+pz(P))}. Berechne das Kapital ${k('K')}.`};
const PLAN=[
 [{name:'Prozentwert',neu:()=>sachP('W')},{name:'Prozentsatz',neu:()=>sachP('p')},{name:'Grundwert',neu:()=>sachP('G')},{name:'Gemischt',neu:()=>Object.assign(sachP(zufall(['W','p','G'])),{tab:'',frage:'Überlege zuerst: Was ist gegeben, was ist gesucht?'})}],
 [{name:'★ Was bin ich?',quiz:0},{name:'★★ Was fehlt?',quiz:1},{name:'★★★ Selbst schreiben',neu:()=>begriffe()}],
 stufen('p'),stufen('z'),
 stufen('k').concat([{name:'Alles gemischt',neu:()=>Object.assign(sach(zufall(['p','z','k']),...wahl(2)),{frage:'Überlege zuerst: Was ist gegeben, was ist gesucht?'})}]),
 [{name:'★ Monate',neu:()=>zeit('m')},{name:'★★ Tage',neu:()=>zeit('t')},{name:'★★★ Textaufgabe',neu:()=>zeit(zufall(['m','t']),true)}]];

let th=0,st=0,auf=null,offen=0;
const $=i=>document.getElementById(i);
/* Lösung: erst Tipp, dann die Schritte; die Antwort kommt mit dem letzten Schritt */
function neu(){const S=PLAN[th][st],q=S.quiz!=null;$('tr-karte').hidden=q;$('quiz').hidden=!q;stufen_();
 if(q){auf={quiz:1};Quiz.start(S.quiz);return}
 let v=auf&&auf.text,n=0;do{auf=S.neu()}while(auf.text===v&&n++<20);offen=0;male()}
function stufen_(){$('tr-stufen').innerHTML=PLAN[th].map((s,i)=>`<button type="button" data-s="${i}" aria-pressed="${i===st}">${s.name}</button>`).join('')}
function male(){const n=auf.schritte.length+1,fertig=offen>=n,z=auf.schritte.slice(0,Math.max(0,offen-1));
 $('tr-auf').innerHTML=`<p class="tr-text">${auf.text}</p>${auf.tab||''}${auf.frage?`<p class="tr-frage">${auf.frage}</p>`:''}`;
 $('tr-lsg').hidden=!offen;
 /* eine halb ausgefüllte Tabelle verschwindet, sobald die volle da ist */
 const sicht=z.filter((s,i)=>!(s.includes('class="ds"')&&z[i+1]&&z[i+1].includes('class="ds"')));
 $('tr-lsg').innerHTML=(offen?`<div class="tr-schritt tipp"><div><b>Tipp:</b> ${auf.tipp}</div></div>`:'')+sicht.map((s,i)=>`<div class="tr-schritt"><span>${i+1}</span><div>${s}</div></div>`).join('')+(fertig?`<p class="tr-ant">${auf.lsg}</p>`:'');
 $('tr-zeig').hidden=fertig;$('tr-zeig').textContent=offen?'Weiter':'Lösung'}
function init(){
 $('tr-stufen').addEventListener('click',e=>{const b=e.target.closest('button');if(b){st=+b.dataset.s;auf=null;neu()}});
 $('tr-neu').addEventListener('click',()=>{neu();$('training').scrollIntoView({block:'nearest'})});
 $('tr-zeig').addEventListener('click',()=>{offen++;male()})}
return{init,thema(i){if(i===th&&auf)return;th=i;st=0;auf=null;neu()},PLAN}
})();
