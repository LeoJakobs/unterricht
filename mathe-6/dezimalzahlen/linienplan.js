/* Linienplan: Aufgaben als Haltestellen. Bühne 1920×1080, skaliert. */
(function(){
var COL={
  gelb:{c:'#FFC20E',on:'#1D1F24',name:'Gelb',stars:1},
  orange:{c:'#F26B1D',on:'#1D1F24',name:'Orange',stars:2},
  pink:{c:'#E6007E',on:'#FFFFFF',name:'Pink',stars:3},
  lila:{c:'#7A3FC0',on:'#FFFFFF',name:'Lila',stars:0}
};
var INK='#1D1F24',INK2='#5B616E',RULE='#DDE1E7';
var W=1920,H=1080,PX=100,TOP=236;

var css=''+
'.lp-wrap{position:relative;width:100%;aspect-ratio:16/9;background:#fff;border-radius:18px;overflow:hidden;border:2px solid var(--line,#D5DAEC);box-shadow:var(--shadow,none)}'+
'.lp-stage{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;background:#fff;color:'+INK+';font-family:Overpass,system-ui,sans-serif;font-variant-numeric:tabular-nums}'+
'.lp-stage *{box-sizing:border-box;margin:0;padding:0}'+
'.lp-h1{position:absolute;left:100px;top:60px;font-size:76px;font-weight:800;letter-spacing:-1.5px;line-height:1}'+
'.lp-sub{position:absolute;left:100px;top:152px;font-size:30px;font-weight:600;color:'+INK2+'}'+
'.lp-sub b{color:'+INK+';font-weight:800}'+
'.lp-legend{position:absolute;right:100px;top:154px;display:flex;gap:38px;font-size:27px;font-weight:600;color:'+INK2+'}'+
'.lp-legend span{display:flex;align-items:center;gap:12px}'+
'.lp-legend i{display:block;width:36px;height:36px;border-radius:50%;border:6px solid '+INK+';background:#fff}'+
'.lp-legend i.s{background:#D9DDE3}.lp-legend i.p{background:conic-gradient(#FFC20E 0 120deg,#F26B1D 0 240deg,#E6007E 0)}'+
'.lp-legend i.u{width:54px;border-radius:18px}'+
'.lp-rule{position:absolute;left:100px;right:100px;top:210px;height:4px;background:'+INK+'}'+
'.lp-badge{position:absolute;width:210px;height:116px;border-radius:20px;display:flex;flex-direction:column;justify-content:center;padding:0 26px;z-index:3}'+
'.lp-badge b{font-size:44px;font-weight:800;line-height:1;letter-spacing:-.5px}'+
'.lp-badge span{white-space:nowrap;display:flex;gap:6px;margin-top:10px;height:26px;align-items:center;font-size:24px;font-weight:600}.lp-badge span u{text-decoration:none;margin-left:8px;opacity:.85}'+
'.lp-badge svg{width:26px;height:26px}'+
'.lp-st{position:absolute;border-radius:50%;background:#fff;border-style:solid;border-color:'+INK+';display:flex;align-items:center;justify-content:center;font-weight:800;letter-spacing:-1px;z-index:2}'+
'.lp-pg{position:absolute;font-size:26px;font-weight:600;color:'+INK2+';white-space:nowrap;padding-bottom:9px;border-bottom:3px solid '+RULE+'}'+
'.lp-br{position:absolute;font-size:25px;font-weight:800;white-space:nowrap;padding-top:7px;border-top:5px solid '+INK+'}'+
'.lp-end{position:absolute;z-index:3}'+
'.lp-end small{position:absolute;left:6px;bottom:calc(100% + 10px);font-size:26px;font-weight:600;color:'+INK2+';white-space:nowrap}'+
'.lp-pill{display:flex;align-items:center;gap:14px;background:#fff;border-style:solid;border-color:'+INK+';white-space:nowrap;padding:0 14px 0 26px}'+
'.lp-pill em{font-style:normal;font-weight:800;line-height:1;margin-right:4px;padding-top:4px}'+
'.lp-pill em i{display:block;font-style:normal;font-weight:600;color:'+INK2+';margin-top:2px}'+
'.lp-pill .d{border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;letter-spacing:-.5px;padding-top:3px}'+
'.lp-pill .sep{width:3px;align-self:stretch;margin:14px 4px;background:'+RULE+'}'+
'.lp-bar{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:0 0 16px}'+
'.lp-seg{display:flex;gap:8px;flex-wrap:wrap}'+
'body.lp-beamer{overflow:hidden}'+
'body.lp-beamer .lp-host{position:fixed;inset:0;z-index:40;background:#0E1014;display:flex;align-items:center;justify-content:center}'+
'body.lp-beamer .lp-host .lp-wrap{border:0;border-radius:0;box-shadow:none;width:min(100vw,177.78vh);height:auto}'+
'.lp-close{display:none}'+
'body.lp-beamer .lp-close{display:flex;position:fixed;right:18px;top:18px;z-index:41;font:600 17px Overpass,system-ui,sans-serif;background:#fff;color:'+INK+';border:0;border-radius:12px;padding:10px 18px;cursor:pointer;opacity:.85}';

var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z" fill="currentColor"/></svg>';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function el(tag,cls,html,st){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(st)Object.assign(e.style,st);return e}

/* Haltestellen einer Linie als flache Liste */
function stops(l){var out=[];
  (l.start||[]).forEach(function(g){g.nr.forEach(function(n){out.push({n:n,k:'start',pg:g.seite})})});
  (l.basis||[]).forEach(function(g){g.nr.forEach(function(n){out.push({n:n,k:'basis',pg:g.seite})})});
  (l.plus||[]).forEach(function(g){g.nr.forEach(function(n){out.push({n:n,k:'plus',pg:g.seite})})});
  return out}
function breaks(a,i){return i>0&&(a[i].pg!==a[i-1].pg||a[i].k!==a[i-1].k)}
function rowWidth(a,from,to,s){var g=s*.28,w=0;for(var i=from;i<to;i++){w+=s;if(i>from)w+=g+(breaks(a,i)?34:0)}return w}

function render(host,data){
  if(!host.offsetWidth){host._pending=data;return}host._pending=null;
  var stage=el('div','lp-stage');
  stage.appendChild(el('div','lp-h1',esc(data.titel)));
  stage.appendChild(el('div','lp-sub',data.start?'<b>Start für alle:</b> '+esc(data.start):''));
  stage.appendChild(el('div','lp-legend','<span><i class="s"></i>Start</span><span><i></i>Basis</span><span><i class="p"></i>Plus</span><span><i class="u"></i>Bonus</span>'));
  stage.appendChild(el('div','lp-rule'));
  host.innerHTML='';host.appendChild(stage);

  var X0=PX+210+62, XR=W-PX;
  /* Bonus-Pillen zuerst bauen und messen */
  var lines=data.linien.map(function(l){
    var a=stops(l),b=l.bonus,nc=COL[b.farbe],pill=el('div','lp-end');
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
  var s=92,plan;
  for(;s>=56;s-=2){
    plan=lines.map(function(L){
      var pw=sizePill(L,s),avail=XR-pw-40-X0,n=L.a.length;
      if(rowWidth(L.a,0,n,s)<=avail)return{rows:[[0,n]],pw:pw};
      var best=null;
      for(var k=1;k<n;k++){var w1=rowWidth(L.a,0,k,s),w2=rowWidth(L.a,k,n,s);
        if(w1>XR-X0-20||w2>avail)continue;
        var sc=Math.abs(w1-w2)-(L.a[k].k!==L.a[k-1].k?400:breaks(L.a,k)?120:0);if(!best||sc<best.sc)best={k:k,sc:sc}}
      return best?{rows:[[0,best.k],[best.k,n]],pw:pw}:null;
    });
    if(plan.every(Boolean)){
      var nrows=plan.reduce(function(t,p){return t+p.rows.length},0);
      var pitch=s+116, need=nrows*pitch+(lines.length-1)*24;
      if(need<=H-TOP-24)break;
    }
  }
  var g=s*.28,bw=Math.round(s*.09);
  var nrows=plan.reduce(function(t,p){return t+p.rows.length},0),pitch=s+116;
  var free=(H-TOP-24)-nrows*pitch,gapL=lines.length>1?Math.min(120,free/(lines.length-1)):0;
  var used=nrows*pitch+gapL*(lines.length-1),y=TOP+((H-TOP-24)-used)/2;

  var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('width',W);svg.setAttribute('height',H);svg.style.cssText='position:absolute;left:0;top:0;z-index:1';
  stage.appendChild(svg);

  lines.forEach(function(L,li){
    var c=COL[L.l.farbe],P=plan[li],rows=P.rows,tw=26,r=44;
    var pre=null,uni=L.a.every(function(t){var m=String(t.pg).split(' S. ')[0];if(pre===null)pre=m;return m===pre&&/ S\. /.test(t.pg)});
    var lab=function(pg){return uni?String(pg).replace(pre+' ',''):pg};
    var med=uni&&pre==='Heft'?'im Heft':'';
    var ys=rows.map(function(_,i){return y+pitch*i+50+s/2});
    /* Schild */
    var bd=el('div','lp-badge','<b>'+c.name+'</b><span>'+Array(c.stars+1).join(STAR)+(med?'<u>'+esc(med)+'</u>':'')+'</span>',{left:PX+'px',top:(ys[0]-58)+'px',background:c.c,color:c.on});
    stage.appendChild(bd);
    /* Haltestellen */
    var lastX=[];
    rows.forEach(function(rg,ri){
      var x=X0,yy=ys[ri],grpStart=null,pgStart=null,pgName=null,brStart=null,brKind=null;
      function closePg(xe){if(pgStart==null)return;var e=el('div','lp-pg',esc(lab(pgName)),{left:pgStart+'px',top:(yy-s/2-50)+'px',width:Math.max(xe-pgStart,0)+'px'});stage.appendChild(e)}
      function closeBr(xe){if(brStart==null||brKind==='basis')return;var e=el('div','lp-br',brKind==='plus'?'Plus':'Start',{left:brStart+'px',top:(yy+s/2+12)+'px',width:(xe-brStart)+'px'});stage.appendChild(e)}
      var prevEnd=x;
      for(var i=rg[0];i<rg[1];i++){
        var st=L.a[i];
        if(i>rg[0]){x+=g+(breaks(L.a,i)?34:0)}
        var newPg=(i===rg[0])||st.pg!==L.a[i-1].pg, newK=(i===rg[0])||st.k!==L.a[i-1].k;
        if(newPg){closePg(prevEnd);pgStart=x;pgName=st.pg}
        if(newK){closeBr(prevEnd);brStart=x;brKind=st.k}
        var d=el('div','lp-st',esc(st.n),{left:x+'px',top:(yy-s/2)+'px',width:s+'px',height:s+'px',borderWidth:bw+'px',fontSize:Math.round(s*(String(st.n).length>1?.42:.46))+'px',paddingTop:Math.round(s*.06)+'px'});
        if(st.k==='plus'){d.style.background=c.c;d.style.color=c.on}
        if(st.k==='start'){d.style.background='#D9DDE3'}
        stage.appendChild(d);
        x+=s;prevEnd=x;
      }
      closePg(prevEnd);closeBr(prevEnd);lastX.push(prevEnd);
    });
    /* Gleise */
    var NS='http://www.w3.org/2000/svg';
    function path(dd){var p=document.createElementNS(NS,'path');p.setAttribute('d',dd);p.setAttribute('fill','none');p.setAttribute('stroke',c.c);p.setAttribute('stroke-width',tw);p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');svg.appendChild(p)}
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
  fitStage(host);
}
function fitStage(host){var st=host.querySelector('.lp-stage');if(!st)return;var k=host.clientWidth/W;if(k)st.style.transform='scale('+k+')'}

function mount(opts){
  if(!document.getElementById('lp-css')){var s=document.createElement('style');s.id='lp-css';s.textContent=css;document.head.appendChild(s)}
  var root=document.getElementById(opts.el),themes=opts.folien,cur=0;
  root.innerHTML='';
  var bar=el('div','lp-bar');
  var seg=el('div','seg lp-seg');
  if(themes.length>1){themes.forEach(function(t,i){var b=el('button','',esc(t.kurz||t.titel));b.type='button';b.setAttribute('aria-pressed',i===0);b.onclick=function(){cur=i;seg.querySelectorAll('button').forEach(function(x,j){x.setAttribute('aria-pressed',j===i)});draw()};seg.appendChild(b)});bar.appendChild(seg)}
  var bb=el('button','pdf','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>Beamer-Ansicht');bb.type='button';
  bar.appendChild(bb);root.appendChild(bar);
  var hostWrap=el('div','lp-host'),wrap=el('div','lp-wrap');wrap.setAttribute('role','img');hostWrap.appendChild(wrap);root.appendChild(hostWrap);
  var close=el('button','lp-close','Schließen (Esc)');close.type='button';document.body.appendChild(close);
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
  return {redraw:draw,fit:function(){if(wrap._pending)draw();else fitStage(wrap)}};
}
window.Linienplan={mount:mount};
})();
