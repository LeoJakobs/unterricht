/* Bedienung der Tafel-Erklärung: Teile je Thema, Schritte, Ton */
SCN=ALLE;
var ORDER=[];
var steps=function(){return SCN[sc].steps};
var folgt=function(){return ORDER[ORDER.indexOf(sc)+1]};
function base(){var t=el('text',{x:645,y:66,'font-family':'Caveat, Arial, sans-serif','font-size':38,'font-weight':700,fill:'#2f2f33'},G.txt);t.textContent="So geht's:";
el('path',{d:wob(linePts(643,76,790,78),0.8),fill:'none',stroke:'#2f2f33','stroke-width':2,'stroke-linecap':'round',opacity:0.8})}
function upd(){var ende=step>=steps().length&&!folgt();$('prog').textContent=SCN[sc].label;$('next').textContent=ende?'Von vorn':'Weiter';$('fertig').disabled=step>=steps().length}
var want=false;
function skipNow(){skip=true;if(cur)cur.pause();if(audioRes)audioRes()}
function reset(){if(cur){cur.pause();cur=null}run++;busy=false;skip=false;want=false;seed=7;step=0;for(var k in G)G[k].innerHTML='';base();upd()}
function pick(k){sc=k;$('sv').setAttribute('aria-label','Animierte Erklärung: '+SCN[k].aria);document.querySelectorAll('#scnbtns button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});reset()}
async function next(){if(busy){want=true;skipNow();return}busy=true;var my0=run;await FONTS;if(run!==my0)return;want=false;if(step>=steps().length){busy=false;if(folgt()){pick(folgt());next()}else pick(ORDER[0]);return}upd();var my=run;try{var s=say(step);await steps()[step]();await s;if(run!==my)throw 0;step++}catch(e){if(e!==0&&e!=='abort')console.error(e)}if(run===my){stiftWeg();busy=false;skip=false;upd();if(want){want=false;if(step<steps().length)next()}}}
/* Fertiges Tafelbild: alle Schritte sofort, ohne Ton */
async function fertig(){reset();busy=true;var my=run;await FONTS;if(run!==my)return;skip=true;try{while(step<steps().length){await steps()[step]();if(run!==my)return;step++}}catch(e){if(e!==0&&e!=='abort')console.error(e)}if(run===my){stiftWeg();busy=false;skip=false;want=false;upd()}}
/* Thema wechseln: Knöpfe für die Teile neu aufbauen */
function animThema(i){ORDER=Object.keys(ALLE).filter(function(k){return k.indexOf('t'+i)===0});
 $('scnbtns').innerHTML=ORDER.map(function(k,j){return '<button type="button" data-k="'+k+'" title="'+SCN[k].label+'" aria-label="Teil '+(j+1)+': '+SCN[k].label+'">'+'<i></i></button>'}).join('');pick(ORDER[0])}
(function(){
$('scnbtns').addEventListener('click',function(e){var b=e.target.closest('button');if(b)pick(b.dataset.k)});
$('next').addEventListener('click',next);$('fertig').addEventListener('click',fertig);
$('voice').addEventListener('click',function(e){voice=!voice;if(!voice&&cur){cur.pause();if(audioRes)audioRes()}e.currentTarget.setAttribute('aria-pressed',voice);e.currentTarget.textContent='Ton '+(voice?'an':'aus')});
document.addEventListener('keydown',function(e){var tg=e.target.tagName;if(e.target.isContentEditable||(e.key===' '&&(tg==='BUTTON'||tg==='A')))return;if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){if(!$('anim').offsetParent)return;var r=$('anim').getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;e.preventDefault();next()}});
})();
