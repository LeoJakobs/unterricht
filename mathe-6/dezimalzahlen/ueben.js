/* Üben – wiederverwendbar für alle Themen.
   Ein Thema legt fest: window.UEBEN = {topic, gens:{gelb:[...],orange:[...],pink:[...]}, heft:{gelb:[...],...}}
   Ein Generator liefert eine Aufgabe:
   {q:'Frage (HTML)', pic:'Bild (HTML, optional)', form:['Text', {n:'a'}, {f:'b'}, ...] oder mc:{opts:[...], ok:Index},
    check:function(v){...} -> true/false  (v.a = Text, v.b = {z:'..', n:'..'}), tips:['Tipp 1','Tipp 2','Lösungsweg']} */
(function(){
var U=window.UEBEN;if(!U)return;
var LV={gelb:{name:'Gelb',c:'#D9AD00'},orange:{name:'Orange',c:'#E07B1F'},pink:{name:'Pink',c:'#C2306F'}};
var N=10,lvl=null,mode='screen',tasks=[],idx=0,res=[],cur=null,lastIn=null;
var root=document.getElementById('ueben');
function $(s,el){return (el||root).querySelector(s)}
function h(t,a,html){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(html!=null)e.innerHTML=html;return e}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
var KEY='uebenBest-'+U.topic+'-';
/* Kopf: Niveau + Art */
var lvBar=$('.lv'),mdBar=$('.md'),stage=$('#u-stage');
lvBar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;lvl=b.dataset.l;
 lvBar.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});mdBar.hidden=false;go()});
mdBar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;mode=b.dataset.m;
 mdBar.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});go()});
function go(){if(!lvl)return;stage.style.setProperty('--lc',LV[lvl].c);if(mode==='screen')startRound();else heft()}
/* ---------- Am Bildschirm ---------- */
function startRound(){var g=U.gens[lvl],order=[];while(order.length<N)order=order.concat(shuffle(g.slice()));
 tasks=order.slice(0,N).map(function(f){return f()});idx=0;res=[];show()}
function dots(){return tasks.map(function(_,i){var c=res[i]||'';return '<i class="'+c+(i===idx?' now':'')+'"></i>'}).join('')}
function show(){cur={t:tasks[idx],tries:0,tip:0,done:false,sel:null};var t=cur.t;
 stage.innerHTML='';var card=h('div',{class:'u-card'});stage.appendChild(card);
 card.appendChild(h('div',{class:'u-top'},'<span>Aufgabe '+(idx+1)+' von '+N+' · '+LV[lvl].name+'</span><span class="u-dots" aria-hidden="true">'+dots()+'</span>'));
 var grid=h('div',{class:'u-grid'});card.appendChild(grid);
 var left=h('div');grid.appendChild(left);
 left.appendChild(h('div',{class:'u-q'},t.q));
 if(t.pic)left.appendChild(h('div',{class:'u-pic'},t.pic));
 var ans=h('div',{class:'u-ans'});left.appendChild(ans);
 if(t.mc){var mc=h('div',{class:'u-mc'});ans.appendChild(mc);t.mc.opts.forEach(function(o,i){var b=h('button',{type:'button'},o);b.onclick=function(){if(cur.done)return;cur.sel=i;mc.querySelectorAll('button').forEach(function(x){x.classList.toggle('sel',x===b);x.classList.remove('bad')})};mc.appendChild(b)})}
 else t.form.forEach(function(p){if(typeof p==='string'){ans.appendChild(h('span',null,p));return}
  if(p.n){ans.appendChild(inp(p.n,p.w))}
  else if(p.f){var f=h('span',{class:'u-fr'});f.appendChild(inp(p.f+'.z'));f.appendChild(h('span',{class:'bar'}));f.appendChild(inp(p.f+'.n'));ans.appendChild(f)}});
 left.appendChild(h('div',{class:'u-msg',role:'status','aria-live':'polite'}));
 var row=h('div',{class:'u-row'});left.appendChild(row);
 var bCheck=h('button',{type:'button',class:'u-btn pri'},'Prüfen');bCheck.onclick=check;
 var bHelp=h('button',{type:'button',class:'u-btn help'},'Hilfe');bHelp.onclick=tip;
 var bNext=h('button',{type:'button',class:'u-btn',hidden:''},idx<N-1?'Nächste Aufgabe →':'Ergebnis ansehen');bNext.onclick=next;
 row.appendChild(bCheck);row.appendChild(bHelp);row.appendChild(bNext);
 left.appendChild(h('div',{class:'u-hl'}));
 var right=h('div');grid.appendChild(right);
 if(!t.mc)right.appendChild(keys());
 var first=card.querySelector('.u-in');if(first){lastIn=first;if(!('ontouchstart' in window))first.focus()}}
function inp(key,w){var i=h('input',{class:'u-in'+(w?' w2':''),inputmode:'none',autocomplete:'off','aria-label':'Antwort','data-k':key});
 i.addEventListener('focus',function(){lastIn=i});
 i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();if(cur.done)next();else check()}});
 i.addEventListener('input',function(){i.value=i.value.replace(/\./g,',').replace(/[^0-9,]/g,'');i.classList.remove('bad')});return i}
function keys(){var k=h('div',{class:'u-keys','aria-label':'Tastatur'});
 ['7','8','9','⌫','4','5','6',',','1','2','3','→','0','ok'].forEach(function(c){var b=h('button',{type:'button',class:'u-k'+(c==='⌫'?' del':c==='→'?' nx':c==='ok'?' go':'')},c==='ok'?'Prüfen':c==='→'?'nächstes<br>Feld':c);
  if(c==='⌫')b.setAttribute('aria-label','Löschen');
  b.addEventListener('pointerdown',function(e){e.preventDefault()});
  b.onclick=function(){if(cur.done){if(c==='ok')next();return}var all=[].slice.call(stage.querySelectorAll('.u-in'));if(!lastIn)lastIn=all[0];if(!lastIn)return;
   if(c==='ok'){check();return}
   if(c==='→'){var j=all.indexOf(lastIn);lastIn=all[(j+1)%all.length];lastIn.focus();return}
   if(c==='⌫')lastIn.value=lastIn.value.slice(0,-1);else lastIn.value+=c;lastIn.classList.remove('bad')};k.appendChild(b)});return k}
function vals(){var v={},empty=false;stage.querySelectorAll('.u-in').forEach(function(i){var k=i.dataset.k,s=i.value.trim();if(!s)empty=true;
 if(k.indexOf('.')>0){var p=k.split('.');v[p[0]]=v[p[0]]||{};v[p[0]][p[1]]=s}else v[k]=s});return empty?null:v}
function msg(t,c){var m=$('.u-msg',stage);m.textContent=t;m.className='u-msg '+(c||'')}
function check(){if(cur.done)return;var t=cur.t,ok;
 if(t.mc){if(cur.sel==null){msg('Tippe eine Antwort an.');return}ok=cur.sel===t.mc.ok}
 else{var v=vals();if(!v){msg('Fülle alle Kästchen aus.');return}ok=!!t.check(v)}
 if(ok){finish(cur.tries===0&&cur.tip===0?'ok':'half');msg(cur.tries===0&&cur.tip===0?'Richtig! Super!':'Richtig!','good');return}
 cur.tries++;
 if(t.mc){var bs=stage.querySelectorAll('.u-mc button');bs[cur.sel].classList.add('bad');bs[cur.sel].classList.remove('sel');cur.sel=null}
 else stage.querySelectorAll('.u-in').forEach(function(i){i.classList.add('bad')});
 if(cur.tries>=3){msg('Schau dir den Lösungsweg an.','bad');while(cur.tip<3)tip(true);finish('no',true);return}
 msg(cur.tries===1?'Noch nicht. Schau noch einmal genau hin.':'Leider noch falsch. Hier ist ein Tipp.','bad');if(cur.tries===2&&cur.tip<1)tip()}
function tip(silent){var t=cur.t;if(cur.tip>=3)return;var n=cur.tip++;
 var box=h('div',{class:'u-help'},'<h4>'+(n===2?'LÖSUNGSWEG':'TIPP '+(n+1))+'</h4>'+t.tips[n]);$('.u-hl',stage).appendChild(box);
 var b=$('.u-btn.help',stage);if(cur.tip>=3)b.disabled=true;else b.textContent=cur.tip===2?'Lösungsweg zeigen':'Noch ein Tipp';
 if(n===2&&!silent&&!cur.done){msg('Versuche es jetzt selbst einzutippen.')}}
function finish(r,shown){cur.done=true;res[idx]=r;
 if(!cur.t.mc)stage.querySelectorAll('.u-in').forEach(function(i){i.classList.remove('bad');if(r!=='no')i.classList.add('ok');i.readOnly=true});
 else{var bs=stage.querySelectorAll('.u-mc button');bs[cur.t.mc.ok].classList.add('ok')}
 $('.u-btn.pri',stage).hidden=true;var nb=$('.u-btn:not(.pri):not(.help)',stage);nb.hidden=false;nb.focus();
 $('.u-dots',stage).innerHTML=dots()}
function next(){if(idx<N-1){idx++;show()}else result()}
function result(){var p=res.reduce(function(s,r){return s+(r==='ok'?1:r==='half'?0.5:0)},0),st=p>=9?3:p>=7?2:p>=4?1:0;
 var best=+(store(KEY+lvl)||0);if(st>best)store(KEY+lvl,String(st));best=Math.max(best,st);
 var txt=['Übe noch ein bisschen – schau dir die Erklärungen an.','Ein guter Anfang!','Gut gemacht!','Hervorragend!'][st];
 stage.innerHTML='<div class="u-card u-res"><div class="st" aria-label="'+st+' von 3 Sternen">'+[0,1,2].map(function(i){return i<st?'<b>★</b>':'★'}).join('')+'</div>'+
  '<p>'+txt+'</p><p class="u-best">'+res.filter(function(r){return r==='ok'}).length+' von '+N+' Aufgaben gleich richtig · bisher bestes Ergebnis: '+best+' von 3 Sternen</p>'+
  '<div class="u-row" style="justify-content:center"><button type="button" class="u-btn pri" id="u-again">Neue Runde</button><button type="button" class="u-btn" id="u-heft">Aufgaben fürs Heft</button></div></div>';
 $('#u-again').onclick=startRound;$('#u-heft').onclick=function(){mdBar.querySelector('[data-m=heft]').click()}}
/* ---------- Ins Heft ---------- */
function heft(){var L=U.heft[lvl];stage.innerHTML='<p class="h-intro">Rechne die Aufgaben in deinem Heft. Erst danach klappst du die Lösung auf und vergleichst.</p>';
 var list=h('div',{class:'h-list'});stage.appendChild(list);
 L.forEach(function(t,i){var d=h('div',{class:'h-task'});
  d.innerHTML='<h3><span class="nr">'+(i+1)+'</span>'+t.title+'</h3><div class="h-sub">'+t.items.map(function(x,j){return '<span><b>'+String.fromCharCode(97+j)+')</b> '+x+'</span>'}).join('')+'</div>'+
   (t.tip?'<details class="tip"><summary>Tipp anzeigen</summary><div class="h-body">'+t.tip+'</div></details>':'')+
   '<details><summary>Lösung mit Rechenweg</summary><div class="h-body"><ul>'+t.sol.map(function(x,j){return '<li><b>'+String.fromCharCode(97+j)+')</b> '+x+'</li>'}).join('')+'</ul></div></details>';
  list.appendChild(d)})}
/* Platzhalter, bis ein Niveau gewählt ist */
stage.innerHTML='<div class="u-card" style="--lc:var(--line)"><p class="u-q" style="margin:0">Wähle oben deine Farbe: <b>Gelb</b>, <b>Orange</b> oder <b>Pink</b>.</p></div>';
})();
