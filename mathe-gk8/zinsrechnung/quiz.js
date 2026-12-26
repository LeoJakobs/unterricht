/* Beamer-Quiz „Was bin ich?“: Kapital, Zinsen oder Zinssatz */
var Quiz=(function(){
/* {K}{Z}{P} werden eingesetzt; die markierte Zahl ist gefragt. warum = kurze Begründung */
const S=[
 ['Mia legt {K} bei der Bank an.',400,8,2],['Can leiht sich {K} für einen Roller.',1000,50,5],
 ['Nach einem Jahr bekommt Lea {Z} dazu.',300,6,2],['Tom zahlt für seinen Kredit {Z} extra.',500,40,8],
 ['Die Bank bietet {P} im Jahr.',600,18,3],['Aylin hat {K} auf dem Sparkonto. Nach einem Jahr kommen {Z} dazu.',800,16,2],
 ['Ben leiht sich {K} und zahlt nach einem Jahr {Z} mehr zurück.',200,10,5],['Oma schenkt Zoe {K}. Zoe bringt das Geld zur Bank und bekommt {P}.',700,21,3],
 ['Familie Kaya nimmt einen Kredit über {K} auf. Sie zahlt {P} Zinsen im Jahr.',9000,540,6],['Omar bekommt {Z} Zinsen. Das sind {P} von seinem Geld.',900,36,4],
 ['Jana spart. Aus {K} werden nach einem Jahr {G}, denn es kommen {Z} dazu.',500,10,2],['Für {K} verlangt der Online-Shop nach einem Jahr {Z} zusätzlich. Das sind {P}.',250,20,8],
 ['„Bei uns bekommst du {P} Zinsen!“, wirbt die Bank.',100,3,3],['Luis zahlt {K} auf sein Konto ein. Ein Jahr später stehen dort {G}. Die {Z} sind neu.',600,12,2]];
const INFO={K:['Kapital','Das ist das Geld, das angelegt oder geliehen wird: das Kapital K.'],Z:['Zinsen','Das ist der kleine Betrag, der dazukommt oder extra bezahlt wird: die Zinsen Z.'],P:['Zinssatz','Die Zahl hat ein %-Zeichen: Das ist der Zinssatz p %.']};
const F=[['Mia legt 400 € an. Der Zinssatz beträgt 2 %.','Z'],['Can leiht sich 1000 €. Nach einem Jahr zahlt er 50 € Zinsen.','P'],['Lea bekommt 6 € Zinsen. Der Zinssatz beträgt 2 %.','K'],['Tom hat 500 € gespart. Nach einem Jahr kommen 10 € dazu.','P'],['Die Bank zahlt Zoe 21 € Zinsen. Das sind 3 %.','K'],['Familie Kaya nimmt einen Kredit über 9000 € zu 6 % auf.','Z'],['Omar bekommt 4 %. Das sind 36 € im Jahr.','K'],['Ben leiht sich 200 € und zahlt nach einem Jahr 10 € mehr zurück.','P'],['Aylin legt 800 € zu 3 % an.','Z']];
const TIPP={K:'Schau noch einmal: Wurde das Geld angelegt oder geliehen?',Z:'Schau noch einmal: Kommt das Geld dazu oder wird es extra bezahlt?',P:'Schau auf das Zeichen hinter der Zahl.'};
const FT={K:'Gesucht ist das Kapital K. Zinsen und Zinssatz stehen schon da.',Z:'Gesucht sind die Zinsen Z. Kapital und Zinssatz stehen schon da.',P:'Gesucht ist der Zinssatz p %. Kapital und Zinsen stehen schon da.'};
const n=x=>x.toLocaleString('de-DE',{useGrouping:false});
const misch=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let art=0,liste=[],i=0,gel=false;const $=x=>document.getElementById(x);
/* Runde: 10 Fragen, Begriffe gleichmäßig verteilt, nie dreimal dieselbe Antwort nacheinander */
function runde(){const alle=[];
 if(art===0)S.forEach(s=>['K','Z','P'].forEach(w=>{if(s[0].includes('{'+w+'}'))alle.push([s,w])}));else F.forEach(f=>alle.push([f[0],f[1]]));
 const nach={K:misch(alle.filter(a=>a[1]==='K')),Z:misch(alle.filter(a=>a[1]==='Z')),P:misch(alle.filter(a=>a[1]==='P'))};
 let r;do{const w=misch(['K','Z','P']);const pool={K:nach.K.slice(),Z:nach.Z.slice(),P:nach.P.slice()};r=[];const len=art===0?10:9;for(let q=0;q<len;q++)r.push(pool[w[q%3]].shift());r=misch(r)}while(r.some((x,q)=>(q>1&&x[1]===r[q-1][1]&&x[1]===r[q-2][1])||(q&&x[0]===r[q-1][0])));
 liste=r;i=0;gel=false;male()}
function satz(s,w,farbe){const v={K:n(s[1])+'\u00a0€',Z:n(s[2])+'\u00a0€',P:n(s[3])+'\u00a0%',G:n(s[1]+s[2])+'\u00a0€'};return s[0].replace(/\{(\w)\}/g,(m,x)=>x===w?`<mark class="${farbe?'an '+x:''}">${v[x]}</mark>`:v[x])}
function male(){
 const ende=i>=liste.length;$('q-knoepfe').hidden=ende;$('q-nr').textContent=ende?'Geschafft!':`${i+1} von ${liste.length}`;
 $('q-weiter').textContent=ende?'Neue Runde':'Weiter';$('q-weiter').hidden=!ende&&!gel;
 if(ende){$('q-satz').textContent='Alle Fragen gelöst.';$('q-frage').textContent='';$('q-info').textContent='';return}
 const [s,w]=liste[i];$('q-frage').textContent=art===0?'Was bin ich?':'Was fehlt?';
 $('q-satz').innerHTML=art===0?satz(s,w,gel):s;$('q-info').textContent=gel?(art===0?INFO[w][1]:FT[w]):'';
 document.querySelectorAll('#q-knoepfe button').forEach(b=>{b.disabled=gel;b.classList.remove('nein');b.classList.toggle('ja',gel&&b.dataset.w===w)})}
function tippe(b){const [,w]=liste[i];if(b.dataset.w===w){gel=true;male();$('q-weiter').focus({preventScroll:true})}else{b.classList.add('nein');b.disabled=true;$('q-info').textContent=art===0?TIPP[w]:'Dieser Wert steht schon im Text. Welcher fehlt?'}}
function weiter(){if(i>=liste.length)return runde();i++;gel=false;male()}
function gross(an){document.body.classList.toggle('q-voll',an);$('q-gross').textContent=an?'Schließen (Esc)':'Beamer-Ansicht';try{if(an){const d=document.documentElement,f=d.requestFullscreen||d.webkitRequestFullscreen;const r=f&&f.call(d);r&&r.catch&&r.catch(()=>{})}else if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
function init(){
 $('q-knoepfe').addEventListener('click',e=>{const b=e.target.closest('button');if(b)tippe(b)});$('q-weiter').addEventListener('click',weiter);
 $('q-gross').addEventListener('click',()=>gross(!document.body.classList.contains('q-voll')));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('q-voll'))gross(false)});
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('q-voll'))gross(false)})}
return{init,start(a){art=a;runde()},zu(){if(document.body.classList.contains('q-voll'))gross(false)},S,F}
})();
