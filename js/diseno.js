/* El Despacho de Overton — comportamiento del diseño editorial (2026-12). Sin dependencias. */
/* ═══════════ REDISEÑO (prueba) — comportamiento añadido, sin dependencias ═══════════ */
(function(){
  var root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var expo='cubic-bezier(0.16,1,0.3,1)';

  /* ── texto ajustado al ancho (cabecera del medio y pie) ── */
  function fit(el,cap){
    var parent=el.parentElement;
    function go(){ el.style.fontSize='100px'; var w=el.getBoundingClientRect().width; if(!w) return; el.style.fontSize=Math.max(12,Math.min(cap*innerHeight,100*parent.clientWidth/w))+'px'; }
    go(); if(window.ResizeObserver) new ResizeObserver(go).observe(parent); if(document.fonts) document.fonts.ready.then(go);
  }
  var mast=$('#rdMast'); if(mast) fit(mast,0.30);

  /* pie: el nombre del medio, ajustado y subiendo con el scroll */
  var foot=$('.foot-bottom-bar');
  if(foot){
    var fn=document.createElement('div'); fn.className='rd-footname'; fn.setAttribute('aria-hidden','true');
    fn.innerHTML='<span class="rd-mask"><span class="rd-fit">El Despacho <em>de Overton</em></span></span>';
    foot.parentNode.insertBefore(fn,foot);
    fit($('.rd-fit',fn),0.28);
  }

  /* ── láminas de la portada: las cinco fotos en abanico; la activa delante ── */
  var plates=$('.rd-plates'), slides=$$('#heroSlides .hero-slide');
  var caps=['Parlamento Europeo · Estrasburgo','Comisión Europea · Berlaymont','Tribunal de Justicia · Luxemburgo','Consejo de la UE · Justus Lipsius, Bruselas','27 Estados Miembros · Unión Europea'];
  var px=0,py=0,tx=0,ty=0;
  function layout(){
    var n=slides.length, a=slides.findIndex(function(s){return s.classList.contains('active')}); if(a<0) a=0;
    slides.forEach(function(s,i){
      var k=(i-a+n)%n; // 0 = delante
      var side=k===0?0:(k%2?1:-1)*Math.ceil(k/2);
      var rot=side*7, x=side*21, y=k*5, sc=1-k*.06;
      var lift=k===0?1:0;
      s.style.zIndex=String(10-k);
      s.style.transform='translateX('+(x+tx*(1+k*.4))+'%) translateY('+(y-lift*ty*1.2)+'px) rotate('+(rot+tx*.6)+'deg) scale('+sc+')';
      s.style.filter=k===0?'none':'saturate(.55) brightness('+(1-k*.06)+')';
    });
  }
  if(plates && slides.length){
    var mo=new MutationObserver(layout); slides.forEach(function(s){mo.observe(s,{attributes:true,attributeFilter:['class']})});
    slides.forEach(function(s,i){
      s.setAttribute('role','button'); s.setAttribute('tabindex','0'); s.setAttribute('aria-label',caps[i]);
      var pick=function(){ slides.forEach(function(o){o.classList.remove('active')}); s.classList.add('active'); if(typeof heroBg==='function') heroBg(s); var c=$('#heroCaption'); if(c) c.textContent=caps[i]; };
      s.addEventListener('click',pick); s.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();pick();} });
    });
    if(!reduced){
      plates.addEventListener('pointermove',function(e){ var r=plates.getBoundingClientRect(); px=((e.clientX-r.left)/r.width-.5); py=((e.clientY-r.top)/r.height-.5); });
      plates.addEventListener('pointerleave',function(){px=0;py=0});
    }
    // precarga suave del resto de fotos para el abanico
    setTimeout(function(){ slides.forEach(function(s){ if(typeof heroBg==='function') heroBg(s); }); },1200);
    layout();
  }

  /* ── la frase de la casa, palabra a palabra ── */
  var st=$('#rdStatement'), stage=$('#rdStage'), words=[];
  if(st){
    // en inglés la frase llega en dos trozos (texto + cursiva) que el diccionario no reconoce: se traduce entera
    var full=st.textContent.replace(/\s+/g,' ').trim();
    if(window.OVERTON_T){ var tt=window.OVERTON_T(full); if(tt&&tt!==full){ var ix=tt.lastIndexOf(' '); if(tt.length-ix<7) ix=tt.lastIndexOf(' ',ix-1); st.textContent=''; st.appendChild(document.createTextNode(tt.slice(0,ix+1))); var em=document.createElement('em'); em.textContent=tt.slice(ix+1); st.appendChild(em); } }
    (function split(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(c){
        if(c.nodeType===3){ var f=document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(function(t){ if(!t) return; if(/^\s+$/.test(t)) f.appendChild(document.createTextNode(t)); else { var sp=document.createElement('span'); sp.className='w'; sp.textContent=t; f.appendChild(sp); words.push(sp);} }); node.replaceChild(f,c); }
        else if(c.nodeType===1) split(c);
      });
    })(st);
    st.setAttribute('aria-hidden','true');
  }

  /* ── revelados: títulos por líneas, textos con un leve ascenso ── */
  function lines(el){
    if(el.dataset.rdSplit) return; el.dataset.rdSplit='1';
    var html=el.innerHTML; el.innerHTML='<span class="rd-line"><span>'+html+'</span></span>';
  }
  var io=('IntersectionObserver' in window)&&!reduced?new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ var t=e.target; setTimeout(function(){t.classList.remove('rd-pre')},+(t.dataset.rdDelay||0)); io.unobserve(t);} }); },{rootMargin:'0px 0px -8% 0px'}):null;
  function reveal(){
    if(!io) return;
    $$('.sec-title,.contrib-title,.nl-landing h2,.debate-q,.dq-question,.about-h2').forEach(function(el){ if(el.dataset.rdSeen) return; el.dataset.rdSeen='1'; lines(el); el.classList.add('rd-pre'); io.observe(el); });
    $$('.eu-map-layout,.contrib-sub,.nl-landing-sub,.debate-ctx,.metodo-item,.props-in').forEach(function(el,i){ if(el.dataset.rdSeen) return; el.dataset.rdSeen='1'; el.classList.add('rd-fade','rd-pre'); io.observe(el); });
  }
  // el contenido del debate llega después de cargar: se vuelve a envolver si cambia
  ['debateQuestion','comDebateQ','dqQuestionText'].forEach(function(id){ var el=document.getElementById(id); if(!el) return; new MutationObserver(function(){ if(el.querySelector('.rd-line')) return; delete el.dataset.rdSplit; lines(el); }).observe(el,{childList:true}); });

  /* ── índice de análisis: número, flecha, lámina generada con sus datos y etiqueta que sigue al cursor ── */
  var tag=document.createElement('div'); tag.className='rd-tag'; tag.setAttribute('aria-hidden','true'); document.body.appendChild(tag);
  var mx=-999,my=0,gx=-999,gy=0,tagOn=false;
  function plateHTML(a){
    var ref=(a.ref||'').split('·')[0].trim(), m=ref.match(/([A-Z]-)?\d+\/\d+/), num=m?m[0]:(a.date||'').split(' ').pop();
    var lab=m?ref.replace(m[0],'').trim():'';
    var tl={sentencia:'Sentencia',directiva:'Legislación',medioambiente:'Medio Ambiente',opinion:'Opinión',otro:'Análisis',ia:'IA y Trabajo'}[a.type]||'Análisis';
    var e=function(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
    var short=String(a.title||'').split(':')[0];
    return '<div class="rd-plate" data-t="'+e(a.type)+'"><div class="pc"><span>'+e(tl)+'</span><span>'+e(a.date)+'</span></div><div class="pn"><small>'+e(lab||'Asunto')+'</small>'+e(num)+'</div><div class="pt">'+e(short)+'</div></div>';
  }
  function decorate(){
    var grid=$('#grid'); if(!grid) return;
    var cards=$$('.card',grid); if(!cards.length) return;
    var arts=[]; try{ arts=(typeof getArts==='function'?getArts():[]); }catch(e){}
    cards.forEach(function(c,i){
      if(c.dataset.rd) return; c.dataset.rd='1';
      var id=+((c.getAttribute('onclick')||'').match(/\d+/)||[0])[0], a=arts.find(function(x){return String(x.id)===String(id)})||{};
      c.setAttribute('role','link'); c.setAttribute('tabindex','0');
      c.addEventListener('keydown',function(e){ if(e.key==='Enter') c.click(); });
      var no=document.createElement('span'); no.className='rd-no'; no.textContent=String(cards.length-i).padStart(2,'0'); c.insertBefore(no,c.firstChild);
      c.insertAdjacentHTML('beforeend','<svg class="rd-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10"/></svg>');
      c._plate=plateHTML(a);
      if(i===0 && !$('#srchInput').value){ c.classList.add('rd-lead'); c.insertAdjacentHTML('afterbegin',c._plate); }
      c.addEventListener('mouseenter',function(){ grid.classList.add('rd-hov'); if(!c.classList.contains('rd-lead')&&!reduced&&matchMedia('(hover:hover)').matches){ tag.innerHTML=c._plate; tagOn=true; tag.style.opacity=1; } });
      c.addEventListener('mouseleave',function(){ grid.classList.remove('rd-hov'); tagOn=false; tag.style.opacity=0; });
    });
  }
  if(typeof window.renderGrid==='function'){
    var _rg=window.renderGrid; window.renderGrid=function(){ var r=_rg.apply(this,arguments); try{decorate()}catch(e){console.warn(e)} return r; };
  }
  var gridEl=$('#grid'); if(gridEl) new MutationObserver(function(){ try{decorate()}catch(e){} }).observe(gridEl,{childList:true});
  addEventListener('pointermove',function(e){ mx=e.clientX; my=e.clientY; });

  /* ── portada: de papel a noche azul al llegar al debate ── */
  var DAY=[[0xEC,0xE7,0xDC],[0x0D,0x14,0x24],[0x5E,0x64,0x70],[0x14,0x28,0x6B],[0x2A,0x43,0xA0]], NIGHT=[[0x0B,0x18,0x38],[0xEC,0xE7,0xDC],[0x9A,0xA3,0xB8],[0xFF,0xFF,0xFF],[0xEC,0xE7,0xDC]], TV=['--rd-bg','--rd-fg','--rd-muted','--rd-acc','--rd-acc2'], lastT=-1;
  function theme(t){
    if(Math.abs(t-lastT)<.002) return; lastT=t;
    if(t<=0){ TV.forEach(function(k){root.style.removeProperty(k)}); return; }
    TV.forEach(function(k,i){ root.style.setProperty(k,'rgb('+DAY[i].map(function(v,j){return Math.round(v+(NIGHT[i][j]-v)*t)}).join(',')+')'); });
  }
  var ss=function(a,b,x){ var t=Math.min(1,Math.max(0,(x-a)/(b-a))); return t*t*(3-2*t); };

  /* ── bucle ── */
  var last=performance.now();
  function frame(now){
    var dt=Math.min(.1,(now-last)/1000); last=now;
    var home=!($('#view-home')||{}).classList||!$('#view-home').classList.contains('hide');
    var vh=innerHeight;
    root.classList.toggle('rd-home',home);
    root.classList.toggle('rd-scrolled',scrollY>.3*vh);
    // abanico
    if(plates&&slides.length&&!reduced){ var f=1-Math.exp(-6*dt); tx+=(px*8-tx)*f; ty+=((px||py?1:0)*14-ty)*f; layout(); }
    // frase
    if(stage&&words.length&&home){
      var r=stage.getBoundingClientRect(), p=Math.min(1,Math.max(0,(-r.top+vh*.15)/Math.max(1,r.height-vh*.7)));
      var on=reduced?words.length:Math.round(p*words.length*1.08);
      words.forEach(function(w,i){ w.classList.toggle('on',i<on); });
    }
    // noche
    var dark=root.getAttribute('data-theme')==='dark';
    if(!dark&&home&&!reduced){ var ds=$('#debateSection'); if(ds){ var t=ds.getBoundingClientRect().top; theme(ss(.85*vh,.35*vh,t)); } } else theme(0);
    // pie
    var fnm=$('.rd-footname .rd-fit'); if(fnm&&!reduced){ var fr=fnm.parentElement.parentElement.getBoundingClientRect(); var q=Math.min(1,Math.max(0,(vh-fr.top)/Math.max(1,fr.height+120))); fnm.style.setProperty('--rd-rise',(70*(1-q))+'%'); } else if(fnm) fnm.style.setProperty('--rd-rise','0%');
    // etiqueta
    gx+=(mx+18-gx)*.25; gy+=(my+20-gy)*.25; tag.style.transform='translate('+gx+'px,'+gy+'px)';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ── entrada: la cabecera sube por su máscara ── */
  if(mast&&!reduced){ mast.style.transform='translateY(112%)'; mast.style.transition='transform 1.3s cubic-bezier(.23,1,.32,1)'; requestAnimationFrame(function(){ requestAnimationFrame(function(){ mast.style.transform='none'; }); }); }

  reveal(); setTimeout(reveal,1500); addEventListener('load',reveal);
  // las vistas se muestran y ocultan con goView: al cambiar, revelar lo nuevo
  if(typeof window.goView==='function'){ var _gv=window.goView; window.goView=function(){ var r=_gv.apply(this,arguments); setTimeout(reveal,60); return r; }; }
  decorate();
})();
