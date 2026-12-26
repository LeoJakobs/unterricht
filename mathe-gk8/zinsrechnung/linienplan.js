/* Linienplan: Aufgaben als Haltestellen. Bühne 1920×1080, skaliert. */
(function(){
var COL={
  gelb:{c:'#FFC20E',bg:'#FFF6D6',on:'#1D1F24',name:'Gelb',stars:1},
  orange:{c:'#F26B1D',bg:'#FEEADD',on:'#FFFFFF',name:'Orange',stars:2},
  pink:{c:'#E6007E',bg:'#FDE3F0',on:'#FFFFFF',name:'Pink',stars:3},
  lila:{c:'#7A3FC0',bg:'#EFE6F8',on:'#FFFFFF',name:'Lila',stars:0}
};
var INK='#123746',INK2='#5A6F7A',RULE='#E3ECEF',PET='#17607E';
var W=1920,H=1080,PX=70,TOP=196,FB=196;

var css=''+
'.lp-wrap{position:relative;width:100%;aspect-ratio:16/9;background:#fff;border-radius:18px;overflow:hidden;border:2px solid var(--line,#D5DAEC);box-shadow:var(--shadow,none)}'+
'.lp-stage{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;background:#fff;color:'+INK+';font-family:Overpass,system-ui,sans-serif;font-variant-numeric:tabular-nums}'+
'.lp-stage *{box-sizing:border-box;margin:0;padding:0}'+
'.lp-h1{position:absolute;left:70px;top:34px;font-size:78px;font-weight:800;letter-spacing:-1.5px;line-height:1;color:#fff;z-index:1}'+
'.lp-sub{position:absolute;left:70px;top:116px;font-size:33px;font-weight:600;color:#fff;z-index:1}'+
'.lp-sub b{color:#F7D651;font-weight:800}'+
'.lp-legend{position:absolute;right:366px;top:50px;display:flex;gap:30px;font-size:29px;font-weight:700;color:#fff;z-index:1}'+
'.lp-legend span{display:flex;align-items:center;gap:12px}'+
'.lp-legend i{display:block;width:40px;height:40px;border-radius:50%;border:6px solid '+INK+';background:#fff;box-shadow:0 0 0 3px #fff}'+
'.lp-legend i.s{background:#D9DDE3}.lp-legend i.p{background:conic-gradient(#FFC20E 0 120deg,#F26B1D 0 240deg,#E6007E 0)}'+
'.lp-legend i.u{width:54px;border-radius:18px}'+
'.lp-rule{position:absolute;left:0;right:0;top:0;height:174px;background:'+PET+'}.lp-spur{position:absolute;border-radius:34px;z-index:0}'+'.lp-deco{position:absolute;right:0;top:0;width:250px;height:150px;pointer-events:none}'+
'.lp-badge{position:absolute;width:210px;height:116px;border-radius:26px;box-shadow:0 6px 0 rgba(18,55,70,.12);display:flex;flex-direction:column;justify-content:center;padding:0 26px;z-index:3}'+
'.lp-badge b{font-size:44px;font-weight:800;line-height:1;letter-spacing:-.5px}'+
'.lp-badge span{white-space:nowrap;display:flex;gap:6px;margin-top:10px;height:26px;align-items:center;font-size:24px;font-weight:600}.lp-badge span u{text-decoration:none;margin-left:8px;opacity:.85}'+
'.lp-badge svg{width:26px;height:26px}'+
'.lp-st{position:absolute;border-radius:50%;background:#fff;border-style:solid;border-color:'+INK+';display:flex;align-items:center;justify-content:center;font-weight:800;letter-spacing:-1px;z-index:2;box-shadow:0 5px 0 rgba(18,55,70,.12)}'+
'.lp-pg{position:absolute;font-size:31px;font-weight:800;color:'+INK+';white-space:nowrap;line-height:1;min-width:96px}'+
'.lp-br{position:absolute;font-size:29px;line-height:1;font-weight:800;white-space:nowrap;padding-top:7px;border-top:6px solid '+INK+';border-radius:3px}'+
'.lp-end{position:absolute;z-index:3}'+
'.lp-end small{position:absolute;left:6px;bottom:calc(100% + 10px);font-size:26px;font-weight:600;color:'+INK+';white-space:nowrap}'+
'.lp-pill{display:flex;align-items:center;gap:14px;background:#fff;box-shadow:0 5px 0 rgba(18,55,70,.12);border-style:solid;border-color:'+INK+';white-space:nowrap;padding:0 14px 0 26px}'+
'.lp-pill em{font-style:normal;font-weight:800;line-height:1;margin-right:4px;padding-top:4px}'+
'.lp-pill em i{display:block;font-style:normal;font-weight:600;color:'+INK2+';margin-top:2px}'+
'.lp-pill .d{border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;letter-spacing:-.5px;padding-top:3px}'+
'.lp-pill .sep{width:3px;align-self:stretch;margin:14px 4px;background:'+RULE+'}'+
'.lp-card{min-width:0;border-bottom:3px solid #A9C9CF;display:flex;align-items:flex-end;justify-content:center;font-size:26px;padding-bottom:2px;font-weight:800;color:'+INK+';outline:none;white-space:nowrap;overflow:hidden;padding:0 6px}.lp-card:focus{border-bottom-color:'+INK+'}'+
'.lp-bar{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:0 0 16px}'+
'.lp-seg{display:flex;gap:8px;flex-wrap:wrap}'+
'body.lp-beamer{overflow:hidden}'+
'body.lp-beamer .lp-host{position:fixed;inset:0;z-index:40;background:#0E1014;display:flex;align-items:center;justify-content:center}'+
'body.lp-beamer .lp-host .lp-wrap{border:0;border-radius:0;box-shadow:none;width:min(100vw,177.78vh);height:auto}'+
'.lp-close{display:none}'+
'body.lp-beamer .lp-close{display:flex;position:fixed;left:14px;bottom:14px;z-index:41;font:600 17px Overpass,system-ui,sans-serif;background:#fff;color:'+INK+';border:0;border-radius:12px;width:48px;height:48px;align-items:center;justify-content:center;box-shadow:0 0 0 2px #D8E4E8;cursor:pointer;opacity:.8}';

var STAR=symbol('stern');
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function el(tag,cls,html,st){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(st)Object.assign(e.style,st);return e}

/* Haltestellen einer Linie als flache Liste */
function stops(l){var out=[];
  (l.start||[]).forEach(function(g){g.nr.forEach(function(n){out.push({n:n,k:'start',pg:g.seite})})});
  (l.basis||[]).forEach(function(g){g.nr.forEach(function(n){out.push({n:n,k:'basis',pg:g.seite})})});
  (l.plus||[]).forEach(function(g){g.nr.forEach(function(n){out.push({n:n,k:'plus',pg:g.seite})})});
  if(l.nachSeiten){
    out.forEach(function(t,i){if(t.k==='start')t.k='basis';t.i=i});
    var num=function(pg){var m=String(pg).match(/(\d+)/);return m?+m[1]:0};
    var bk=function(pg){return /Heft/.test(pg)?0:1};
    out.sort(function(a,b){return bk(a.pg)-bk(b.pg)||num(a.pg)-num(b.pg)||(+a.n)-(+b.n)||a.i-b.i});
    out.forEach(function(t){t.mix=true});
    /* eine Haltestelle pro Heftseite, Nummern zusammengefasst: 4–6, 8–9, 11 */
    var r=[];
    out.forEach(function(t){var q=r[r.length-1];if(q&&q.pg===t.pg)q.nrs.push(+t.n);else r.push({pg:t.pg,nrs:[+t.n],k:'basis',mix:true})});
    r.forEach(function(q){var parts=[],lo=null,hi=null;q.nrs.sort(function(x,y){return x-y}).forEach(function(n){if(lo===null){lo=hi=n}else if(n===hi+1){hi=n}else{parts.push(lo===hi?lo:lo+'–'+hi);lo=hi=n}});parts.push(lo===hi?lo:lo+'–'+hi);q.n=parts.join(', ');q.range=String(q.n).length>2});
    out=r;
  }
  return out}
function breaks(a,i){return i>0&&(a[i].pg!==a[i-1].pg||(!a[i].mix&&a[i].k!==a[i-1].k))}
function sw(t,s){var L=String(t.n).length;return t.range?Math.round(s*.62+L*s*.27):s}
function lblW(pg){return String(pg).length*15+10}
function xgap(a,i,s,lab){if(!breaks(a,i))return 0;if(a[i].pg===a[i-1].pg)return 34;
  var g=s*.28,w=0,j=i-1;while(j>=0&&a[j].pg===a[i-1].pg){w+=sw(a[j],s)+(j<i-1?g:0);j--}
  return Math.max(34,lblW(lab?lab(a[i-1].pg):a[i-1].pg)-w-g+24)}
function rowWidth(a,from,to,s,lab){var g=s*.28,w=0;for(var i=from;i<to;i++){w+=sw(a[i],s);if(i>from)w+=g+xgap(a,i,s,lab)}return w}
function mkLab(a){var pre=null,uni=a.every(function(t){var m=String(t.pg).split(' S. ')[0];if(pre===null)pre=m;return m===pre&&/ S\. /.test(t.pg)});return uni?function(pg){return String(pg).replace(pre+' ','')}:function(pg){return pg}}

function render(host,data){
  if(!host.offsetWidth){host._pending=data;return}host._pending=null;
  var stage=el('div','lp-stage');
  stage.appendChild(el('div','lp-h1',esc(data.titel)));
  stage.appendChild(el('div','lp-sub',data.start?'<b>Start für alle:</b> '+esc(data.start):''));
  var hasStart=data.linien.some(function(l){return !l.nachSeiten&&l.start&&l.start.length});
  stage.appendChild(el('div','lp-legend',(hasStart?'<span><i class="s"></i>Start</span>':'')+'<span><i></i>Basis</span>'+(data.linien.some(function(l){return !l.nachSeiten&&l.plus&&l.plus.length})?'<span><i class="p"></i>Plus</span>':'')));
  stage.appendChild(el('div','lp-rule'));
  stage.appendChild(el('div','','<img src="logo.jpg" alt="" style="height:92px;width:auto;display:block">',{position:'absolute',right:'0',top:'0',height:'174px',padding:'0 44px',background:'#fff',display:'flex',alignItems:'center',borderRadius:'60px 0 0 0',zIndex:1}));
  host.innerHTML='';host.appendChild(stage);
  if(!data.linien.length){stage.appendChild(el('div','',esc(data.leer||'Folgt.'),{position:'absolute',left:PX+'px',right:PX+'px',top:'420px',fontSize:'44px',fontWeight:'600',color:INK2,textAlign:'center'}));fitStage(host);return}

  var X0=PX+28+210+70, XR=W-PX-28;
  /* Bonus-Pillen zuerst bauen und messen */
  var lines=data.linien.map(function(l){
    var a=stops(l),b=l.bonus,nc=COL[b.farbe],pill=el('div','lp-end');
    if(b.ende){var pe=el('div','lp-pill');pe.innerHTML='<em>Endstation<i>'+esc(b.text||'Bonus geschafft!')+'</i></em>';pe.style.paddingRight='26px';pill.appendChild(pe);stage.appendChild(pill);return {l:l,a:a,pill:pill,p:pe}}
    var same=b.farbe===l.farbe, hasLine=data.linien.some(function(x){return x.farbe===b.farbe});
    pill.innerHTML='<small>'+(same?'Bonus':'Bonus: umsteigen')+'</small>';
    var p=el('div','lp-pill');
    var h='';
    if(!same&&hasLine){h='<span class="d" style="background:'+nc.c+'"></span><em>'+esc(nc.name)+'<i>Linie wechseln</i></em>';p.innerHTML=h;p.style.paddingLeft='10px';pill.appendChild(p);stage.appendChild(pill);return {l:l,a:a,pill:pill,p:p}}
    b.gruppen.forEach(function(g,gi){
      if(gi)h+='<span class="sep"></span>';
      h+='<em>'+(gi===0&&!same?esc(nc.name):'')+'<i>'+esc(g.seite)+'</i></em>';
      g.nr.forEach(function(n){h+='<span class="d" style="background:'+nc.c+';color:'+nc.on+'">'+esc(n)+'</span>'});
    });
    p.innerHTML=h;pill.appendChild(p);stage.appendChild(pill);
    return {l:l,a:a,pill:pill,p:p};
  });

  function sizePill(L,s){var p=L.p;p.style.height=s+'px';p.style.borderRadius=(s/2)+'px';p.style.borderWidth=Math.round(s*.09)+'px';
    p.querySelectorAll('.d').forEach(function(d){var z=Math.round(s*.64);d.style.width=d.style.height=z+'px';d.style.fontSize=Math.round(z*.5)+'px'});
    p.querySelectorAll('em').forEach(function(e){e.style.fontSize=Math.round(Math.min(32,s*.38))+'px';var i=e.querySelector('i');if(i)i.style.fontSize=Math.round(Math.min(24,s*.29))+'px'});
    return L.pill.offsetWidth}

  /* Größe bestimmen */
  var s,plan,wrapOK=false;
  for(var pass=0;pass<2;pass++){wrapOK=pass===1;
  for(s=110;s>=(wrapOK?56:66);s-=2){
    plan=lines.map(function(L){
      var pw=sizePill(L,s),avail=XR-pw-40-X0,n=L.a.length;
      if(rowWidth(L.a,0,n,s,mkLab(L.a))<=avail)return{rows:[[0,n]],pw:pw};
      if(!wrapOK)return null;
      var best=null;
      for(var k=1;k<n;k++){var w1=rowWidth(L.a,0,k,s,mkLab(L.a)),w2=rowWidth(L.a,k,n,s,mkLab(L.a));
        if(w1>XR-X0-20||w2>avail)continue;
        var sc=Math.abs(w1-w2)-(!L.a[k].mix&&L.a[k].k!==L.a[k-1].k?400:L.a[k].pg!==L.a[k-1].pg?(L.a[k].mix?400:120):0);if(!best||sc<best.sc)best={k:k,sc:sc}}
      return best?{rows:[[0,best.k],[best.k,n]],pw:pw}:null;
    });
    if(plan.every(Boolean)){
      var nrows=plan.reduce(function(t,p){return t+p.rows.length},0);
      var pitch=s+112, need=nrows*pitch+(lines.length-1)*14;
      if(need<=H-TOP-FB)break;
    }
  }
  if(s>=(wrapOK?56:66))break;}
  var g=s*.28,bw=Math.round(s*.09);
  var nrows=plan.reduce(function(t,p){return t+p.rows.length},0),pitch=s+112;
  var free=(H-TOP-FB)-nrows*pitch,gapL=lines.length>1?Math.min(26,free/(lines.length-1)):0;
  var used=nrows*pitch+gapL*(lines.length-1),y=TOP+((H-TOP-FB)-used)/2;

  var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('width',W);svg.setAttribute('height',H);svg.style.cssText='position:absolute;left:0;top:0;z-index:1;pointer-events:none';
  stage.appendChild(svg);

  lines.forEach(function(L,li){
    var c=COL[L.l.farbe],P=plan[li],rows=P.rows,tw=30,r=44;
    var pre=null,uni=L.a.every(function(t){var m=String(t.pg).split(' S. ')[0];if(pre===null)pre=m;return m===pre&&/ S\. /.test(t.pg)});
    var lab=function(pg){return uni?String(pg).replace(pre+' ',''):pg};
    var med=uni&&pre==='Heft'?'im Heft':'';
    var ys=rows.map(function(_,i){return y+pitch*i+58+s/2});
    stage.appendChild(el('div','lp-spur','',{left:PX+'px',width:(W-2*PX)+'px',top:y+'px',height:(pitch*rows.length)+'px',background:c.bg}));
    var n0=rows[0][1]-rows[0][0],frei=(XR-P.pw-50-X0)-rowWidth(L.a,rows[0][0],rows[0][1],s,lab),luft=rows.length>1||n0<2?0:Math.max(0,Math.min(n0<5?110:80,frei/n0));
    /* Schild */
    var bd=el('div','lp-badge','<b>'+c.name+'</b><span>'+Array(c.stars+1).join(STAR)+(med?'<u>'+esc(med)+'</u>':'')+'</span>',{left:(PX+28)+'px',top:(ys[0]-58)+'px',background:c.c,color:c.on});
    stage.appendChild(bd);
    if(L.l.sonderzug){var sz=el('div','','Sonderzug',{position:'absolute',left:(PX+34)+'px',top:(ys[0]-58-36)+'px',fontSize:'29px',lineHeight:1,fontWeight:'800',color:c.c,letterSpacing:'.3px'});stage.appendChild(sz)}
    /* Haltestellen */
    var lastX=[];
    rows.forEach(function(rg,ri){
      var x=X0,yy=ys[ri],grpStart=null,pgStart=null,pgName=null,brStart=null,brKind=null;
      function closePg(xe){if(pgStart==null)return;var e=el('div','lp-pg',esc(lab(pgName)),{left:pgStart+'px',top:(yy-s/2-43)+'px',width:Math.max(xe-pgStart,0)+'px'});stage.appendChild(e)}
      function closeBr(xe){if(brStart==null||brKind==='basis'||L.a[0].mix)return;var e=el('div','lp-br',brKind==='plus'?'Plus':'Start',{left:brStart+'px',top:(yy+s/2+12)+'px',width:(xe-brStart)+'px',borderTopColor:c.c,color:INK});stage.appendChild(e)}
      var prevEnd=x;
      for(var i=rg[0];i<rg[1];i++){
        var st=L.a[i];
        if(i>rg[0]){x+=g+xgap(L.a,i,s,lab)+luft}
        var newPg=(i===rg[0])||st.pg!==L.a[i-1].pg, newK=!st.mix&&((i===rg[0])||st.k!==L.a[i-1].k);
        if(newPg){closePg(prevEnd);pgStart=x;pgName=st.pg}
        if(newK){closeBr(prevEnd);brStart=x;brKind=st.k}
        var W_=sw(st,s);var d=el('div','lp-st',esc(st.n),{left:x+'px',top:(yy-s/2)+'px',width:W_+'px',height:s+'px',borderRadius:(s/2)+'px',borderWidth:bw+'px',fontSize:Math.round(s*(String(st.n).length>1?.42:.46))+'px',paddingTop:Math.round(s*.06)+'px'});
        if(st.k==='plus'){d.style.background=c.c;d.style.color=c.on}
        if(st.k==='start'){d.style.background='#D9DDE3'}
        if(L.l.sonderzug)d.style.boxShadow='0 0 0 14px '+c.bg;
        stage.appendChild(d);
        x+=W_;prevEnd=x;
      }
      closePg(prevEnd);closeBr(prevEnd);lastX.push(prevEnd);
    });
    /* Gleise */
    var NS='http://www.w3.org/2000/svg';
    function path(dd){var p=document.createElementNS(NS,'path');p.setAttribute('d',dd);p.setAttribute('fill','none');p.setAttribute('stroke',c.c);p.setAttribute('stroke-width',tw);p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');if(L.l.sonderzug){p.setAttribute('stroke-dasharray','34 22');p.setAttribute('stroke-linecap','butt')}svg.appendChild(p)}
    var endX=XR-P.pw+30, lastY=ys[ys.length-1];
    if(rows.length===1){path('M'+(PX+150)+' '+ys[0]+'H'+endX)}
    else{
      path('M'+(PX+150)+' '+ys[0]+'H'+(lastX[0]+30));
      var sx=X0-34;
      path('M'+sx+' '+ys[0]+'V'+(lastY-r)+'Q'+sx+' '+lastY+' '+(sx+r)+' '+lastY+'H'+endX);
    }
    /* Bonus-Pille */
    L.pill.style.left=(XR-P.pw)+'px';L.pill.style.top=(lastY-s/2)+'px';
    y+=pitch*rows.length+gapL;
  });
  /* Power-Feld für Namen */
  var fy=H-FB+18,fh=FB-18-26,fw=W-2*PX;
  var face='<span aria-hidden="true" style="font-size:84px;line-height:1;font-family:\'Apple Color Emoji\',\'Segoe UI Emoji\',\'Noto Color Emoji\',sans-serif">\u{1F929}</span>';
  var cards='';for(var ci=0;ci<24;ci++)cards+='<div class="lp-card" contenteditable="true" spellcheck="false" aria-label="Name '+(ci+1)+'"></div>';
  var b=el('div','','<div style="display:flex;align-items:center;gap:22px;height:100%">'+face+'<div style="display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(3,1fr);column-gap:28px;row-gap:4px;flex:1;height:'+(fh-30)+'px">'+cards+'</div></div>',{position:'absolute',left:PX+'px',top:fy+'px',width:fw+'px',height:fh+'px',border:'4px dashed #7AC9C8',borderRadius:'28px',padding:'0 24px',boxSizing:'border-box',background:'#F3FAFA'});
  b.setAttribute('aria-label','Power-Feld für Namen');
  stage.appendChild(b);
  fitStage(host);
}
function fitStage(host){var st=host.querySelector('.lp-stage');if(!st)return;var k=host.clientWidth/W;if(k)st.style.transform='scale('+k+')'}

function mount(opts){
  if(!document.getElementById('lp-css')){var s=document.createElement('style');s.id='lp-css';s.textContent=css;document.head.appendChild(s)}
  var root=document.getElementById(opts.el),themes=opts.folien,cur=opts.start||0;
  root.innerHTML='';
  var bar=el('div','lp-bar');
  var seg=el('div','seg lp-seg');
  if(themes.length>1&&!opts.noTabs){themes.forEach(function(t,i){var b=el('button','',esc(t.kurz||t.titel));b.type='button';b.setAttribute('aria-pressed',i===cur);b.onclick=function(){cur=i;seg.querySelectorAll('button').forEach(function(x,j){x.setAttribute('aria-pressed',j===i)});draw()};seg.appendChild(b)});bar.appendChild(seg)}
  var bb=el('button','pdf knopf knopf-haupt',symbol('schirm','','width="24" height="24"')+'Beamer-Ansicht');bb.type='button';
  bar.appendChild(bb);root.appendChild(bar);
  var hostWrap=el('div','lp-host'),wrap=el('div','lp-wrap');wrap.setAttribute('role','img');hostWrap.appendChild(wrap);root.appendChild(hostWrap);
  var close=el('button','lp-close','✕');close.type='button';close.title='Beamer-Ansicht schließen (Esc)';close.setAttribute('aria-label','Beamer-Ansicht schließen');document.body.appendChild(close);
  function draw(){render(wrap,themes[cur]);var t=themes[cur];wrap.setAttribute('aria-label','Linienplan '+t.titel)}
  function on(){document.body.classList.add('lp-beamer');var d=document.documentElement;try{var f=d.requestFullscreen||d.webkitRequestFullscreen;f&&f.call(d).catch&&f.call(d).catch(function(){})}catch(e){}setTimeout(function(){fitStage(wrap)},50)}
  function off(){document.body.classList.remove('lp-beamer');try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}setTimeout(function(){fitStage(wrap)},50)}
  bb.onclick=on;close.onclick=off;
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('lp-beamer'))off()});
  document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&document.body.classList.contains('lp-beamer'))off()});
  addEventListener('resize',function(){fitStage(wrap)});
  if(window.ResizeObserver)new ResizeObserver(function(){fitStage(wrap)}).observe(wrap);
  var go=function(){draw()};
  if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load('800 40px Overpass'),document.fonts.load('600 27px Overpass')]).then(go,go)}else go();
  return {redraw:draw,show:function(i){cur=i;draw()},fit:function(){if(wrap._pending)draw();else fitStage(wrap)}};
}
window.Linienplan={mount:mount};
})();
