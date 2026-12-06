/* Vorlesen mit der Stimme des Geräts (z. B. „Anna (Premium)“ auf Mac/iPad).
   Fällt auf die aufgenommenen MP3-Dateien zurück, wenn das Gerät keine deutsche Stimme hat oder „Aufnahme“ gewählt ist. */
(function(){
var SS=window.speechSynthesis,sel=document.getElementById('stimme');if(!sel)return;
var KEY='stimme-wahl',voices=[],chosen=null;
function store(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function stored(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function score(v){var n=v.name;return (/premium|erweitert|enhanced|neural|natural|online/i.test(n)?10:0)+(/anna|petra|helena|markus|yannick|martin|katja|conrad|amala|killian/i.test(n)?3:0)+(v.localService?1:0)+(/de-DE/i.test(v.lang)?1:0)}
function load(){
 if(!SS){fill();return}
 voices=SS.getVoices().filter(function(v){return /^de(-|_|$)/i.test(v.lang)}).sort(function(a,b){return score(b)-score(a)});
 fill()}
function fill(){
 var s=stored(),opts='<option value="rec">Stimme: Aufnahme</option>'+voices.map(function(v,i){return '<option value="v'+i+'">Stimme: '+v.name.replace(/\s*\(.*?Deutsch.*?\)/i,'')+'</option>'}).join('');
 sel.innerHTML=opts;
 var pickv='rec';
 if(s&&s!=='rec'){voices.forEach(function(v,i){if(v.name===s)pickv='v'+i})}
 else if(!s&&voices.length&&score(voices[0])>=10)pickv='v0';   // sehr gute Stimme vorhanden: automatisch nehmen
 sel.value=pickv;chosen=pickv==='rec'?null:voices[+pickv.slice(1)];sel.hidden=!voices.length}
if(SS){load();if(SS.addEventListener)SS.addEventListener('voiceschanged',load);else SS.onvoiceschanged=load;setTimeout(load,600)}else sel.hidden=true;
sel.addEventListener('change',function(){if(sel.value==='rec'){chosen=null;store('rec')}else{chosen=voices[+sel.value.slice(1)];store(chosen.name)}try{SS.cancel()}catch(e){}});
/* iPad/iPhone: Sprachausgabe muss einmal direkt durch einen Tipp freigeschaltet werden */
var primed=false;function prime(){if(primed||!SS||!chosen)return;primed=true;try{var u=new SpeechSynthesisUtterance(' ');u.volume=0;SS.speak(u)}catch(e){}}
['play','next'].forEach(function(id){var b=document.getElementById(id);if(b)b.addEventListener('click',prime,true)});
function rate(){var v=+document.getElementById('spd').value;return v>2?0.85:v<1.5?1.12:1}
var recSay=window.say;
window.say=function(i){
 var key=SCN[sc].pre+i,txt=window.SPEECH&&SPEECH[key];
 if(!voice||!chosen||!SS||!txt)return recSay(i);
 try{SS.cancel()}catch(e){}
 var parts=txt.match(/[^.!?]+[.!?]*\s*/g)||[txt];
 return new Promise(function(r0){var done=false,r=function(){if(done)return;done=true;audioRes=null;r0()};audioRes=r;
  parts.forEach(function(p,k){var u=new SpeechSynthesisUtterance(p.trim());u.voice=chosen;u.lang=chosen.lang;u.rate=rate();
   if(k===parts.length-1){u.onend=r;u.onerror=r}else u.onerror=r;SS.speak(u)});
  /* Sicherheitsnetz, falls ein Browser das Ende nicht meldet */
  setTimeout(function(){var t=setInterval(function(){if(done||!SS.speaking){clearInterval(t);r()}},400)},800)})};
})();
