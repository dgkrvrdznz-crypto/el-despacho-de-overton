/* ════════════════════════════════════════════════════════════════
   Sección «Entrevistas» (/entrevistas/) y su bloque en la portada.
   Tablas (supabase_ia_entrevistas.sql): entrevistas, profesores, profesor_lecturas.
   - Lista de entrevistas publicadas; la última, destacada.
   - Cada entrevista en /entrevistas/?e=<id>-<titular>: ficha, entradilla y pregunta-respuesta.
   - «Lecturas del Despacho»: profesores visibles y los artículos suyos que hemos leído.
   - Sin entrevistas publicadas: «Próximamente». Los invitados no se nombran hasta que aceptan
     (un profesor solo sale si en el panel se marca como visible).
════════════════════════════════════════════════════════════════ */
(function(){
'use strict';

var ENT=null, PROF=null, ABIERTA=null;
var MESES_L=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var FORMATO={escrita:'Entrevista por escrito',videollamada:'Entrevista por videollamada',presencial:'Entrevista en persona'};
function e(s){ return (window.esc||String)(s==null?'':s); }
function hayDB(){ return typeof db!=='undefined' && db; }
function logged(){ try{ return !!loggedIn; }catch(_){ return false; } }
function fechaL(iso){ if(!iso) return ''; var p=String(iso).slice(0,10).split('-'); return (+p[2])+' de '+MESES_L[+p[1]-1]+' de '+p[0]; }
function slug(t){ return String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/,''); }
function entPath(x){ var s=slug(x.titulo); return '/entrevistas/?e='+x.id+(s?'-'+s:''); }
function iniciales(n){ return String(n||'?').replace(/^(dr|dra|prof)\.?\s+/i,'').split(/\s+/).filter(function(w){return w && /^[A-ZÁÉÍÓÚÑ]/.test(w);}).slice(0,2).map(function(w){return w[0];}).join('') || '?'; }
function retrato(p, foto, cls){
  var src = foto || (p&&p.foto);
  if(src) return '<span class="'+cls+'"><img src="'+e(src)+'" alt="'+e(p?p.nombre:'')+'" loading="lazy"/></span>';
  return '<span class="'+cls+' ent-ini" aria-hidden="true"><span>'+e(iniciales(p&&p.nombre))+'</span></span>';
}
function quien(p){ return p ? [p.cargo,p.universidad].filter(Boolean).join(' · ') : ''; }

async function cargar(){
  if(!hayDB()){ ENT=[]; PROF=[]; return; }
  try{
    var r1=await db.from('entrevistas').select('*, profesores(*)').order('fecha',{ascending:false,nullsFirst:false}).order('id',{ascending:false});
    var now=Date.now();
    ENT = r1.error ? [] : (r1.data||[]).filter(function(x){
      return logged() || (x.status==='published' && (!x.publish_at || new Date(x.publish_at).getTime()<=now));
    });
  }catch(_){ ENT=[]; }
  try{
    var r2=await db.from('profesores').select('*, profesor_lecturas(*)').order('orden',{ascending:true}).order('nombre',{ascending:true});
    PROF = r2.error ? [] : (r2.data||[]).filter(function(p){ return p.visible || logged(); });
  }catch(_){ PROF=[]; }
}

/* ── Lista ── */
function tarjeta(x, grande){
  var p=x.profesores;
  return '<a class="ent-card'+(grande?' ent-card--grande':'')+'" href="'+entPath(x)+'" data-ent="'+x.id+'">'
    + retrato(p, x.foto, 'ent-foto')
    + '<span class="ent-card-body">'
    + '<span class="ent-card-k">'+e(FORMATO[x.formato]||'Entrevista')+(x.fecha?' · '+fechaL(x.fecha):'')+(x.status!=='published'?' · <b>Borrador</b>':'')+'</span>'
    + '<span class="ent-card-t">'+e(x.titulo)+'</span>'
    + (p?'<span class="ent-card-who"><b>'+e(p.nombre)+'</b>'+(quien(p)?' · '+e(quien(p)):'')+'</span>':'')
    + (grande&&x.entradilla?'<span class="ent-card-s">'+e(x.entradilla)+'</span>':'')
    + '<span class="ent-card-go">Leer la entrevista →</span>'
    + '</span></a>';
}
function proximamente(){
  return '<div class="ent-prox">'
    + '<svg class="ent-prox-simb" aria-hidden="true"><use href="/identidad/simbolos.svg#id-tipo-entrevista"/></svg>'
    + '<span class="ent-prox-k">Próximamente</span>'
    + '<p class="ent-prox-t">Estamos preparando las primeras conversaciones. Se publicarán aquí, completas, en cuanto estén listas.</p>'
    + '</div>';
}
function lecturas(lista, conNombre){
  return lista.map(function(l){
    return '<li class="ent-lec">'
      + (l.url?'<a href="'+e(l.url)+'" target="_blank" rel="noopener" class="ent-lec-t">'+e(l.titulo)+' <span aria-hidden="true">↗</span></a>':'<span class="ent-lec-t">'+e(l.titulo)+'</span>')
      + '<span class="ent-lec-m">'+[conNombre?l._autor:'', l.publicacion, l.anio].filter(Boolean).map(e).join(' · ')+'</span>'
      + (l.nota?'<span class="ent-lec-n">'+e(l.nota)+'</span>':'')
      + '</li>';
  }).join('');
}
function renderLista(){
  var box=document.getElementById('entList'), lec=document.getElementById('entLecturas'), det=document.getElementById('entDetalle'), cab=document.getElementById('entHead');
  if(!box) return;
  if(det){ det.classList.add('hide'); det.innerHTML=''; }
  if(cab) cab.classList.remove('hide');
  box.classList.remove('hide');
  if(ENT===null){ box.innerHTML='<p class="ent-empty">Cargando…</p>'; return; }
  box.innerHTML = ENT.length
    ? tarjeta(ENT[0], true) + (ENT.length>1?'<div class="ent-grid">'+ENT.slice(1).map(function(x){return tarjeta(x,false);}).join('')+'</div>':'')
    : proximamente();
  if(lec){
    var profs=(PROF||[]).filter(function(p){ return (p.profesor_lecturas||[]).some(function(l){return l.visible||logged();}); });
    lec.classList.toggle('hide', !profs.length);
    if(profs.length){
      document.getElementById('entLecList').innerHTML = profs.map(function(p){
        var ls=(p.profesor_lecturas||[]).filter(function(l){return l.visible||logged();}).sort(function(a,b){return (b.anio||0)-(a.anio||0);});
        return '<article class="ent-prof">'
          + retrato(p, null, 'ent-prof-foto')
          + '<div class="ent-prof-body"><h4 class="ent-prof-n">'+e(p.nombre)+(p.visible?'':' <small>(oculto)</small>')+'</h4>'
          + '<p class="ent-prof-c">'+e(quien(p))+'</p>'
          + (p.bio?'<p class="ent-prof-b">'+e(p.bio)+'</p>':'')
          + (p.web?'<a class="ent-prof-w" href="'+e(p.web)+'" target="_blank" rel="noopener">Página en la universidad ↗</a>':'')
          + '<ul class="ent-lecs">'+lecturas(ls,false)+'</ul></div></article>';
      }).join('');
    }
  }
}

/* ── Una entrevista ── */
function renderDetalle(x){
  var det=document.getElementById('entDetalle'), box=document.getElementById('entList'), lec=document.getElementById('entLecturas'), cab=document.getElementById('entHead');
  if(!det) return;
  ABIERTA=x;
  var p=x.profesores, qs=Array.isArray(x.preguntas)?x.preguntas:[];
  var nombreCorto = p ? (p.nombre||'').replace(/^(dr|dra|prof)\.?\s+/i,'').split(/\s+/).slice(-1)[0] : 'Entrevistado';
  var ls = p ? (p.profesor_lecturas || ((PROF||[]).filter(function(q){return q.id===p.id;})[0]||{}).profesor_lecturas || []).filter(function(l){return l.visible||logged();}) : [];
  box.classList.add('hide'); if(lec) lec.classList.add('hide'); if(cab) cab.classList.add('hide');
  det.classList.remove('hide');
  det.innerHTML = '<a class="ent-back" href="/entrevistas/" data-ent-back>← Todas las entrevistas</a>'
    + '<div class="ent-d-head">'
    + retrato(p, x.foto, 'ent-d-foto')
    + '<div class="ent-d-tit"><span class="ent-d-k">'+e(FORMATO[x.formato]||'Entrevista')+(x.fecha?' · '+fechaL(x.fecha):'')+'</span>'
    + '<h2 class="ent-d-t">'+e(x.titulo)+'</h2>'
    + (p?'<p class="ent-d-who"><b>'+e(p.nombre)+'</b><br>'+e(quien(p))+'</p>':'')
    + ((x.foto_credito||(p&&p.foto_credito))?'<p class="ent-d-cred">'+e(x.foto_credito||p.foto_credito)+'</p>':'')
    + '</div></div>'
    + (x.entradilla?'<p class="ent-d-lede">'+e(x.entradilla)+'</p>':'')
    + '<div class="ent-qa">'+qs.map(function(q){
        return '<div class="ent-q"><span class="ent-q-who">El Despacho</span><p>'+e(q.p)+'</p></div>'
          + '<div class="ent-a"><span class="ent-q-who">'+e(nombreCorto)+'</span><div>'+String(q.r||'').split(/\n{2,}/).map(function(par){return '<p>'+e(par).replace(/\n/g,'<br>')+'</p>';}).join('')+'</div></div>';
      }).join('')+'</div>'
    + (ls.length?'<section class="ent-d-lec"><h3 class="ent-h3">Para leer a '+e(p.nombre)+'</h3><ul class="ent-lecs">'+lecturas(ls,false)+'</ul></section>':'')
    + '<p class="ent-d-note">Las respuestas son del entrevistado y se publican con su conformidad. Las preguntas, de El Despacho de Overton.</p>';
  document.title = x.titulo+' — Entrevistas | El Despacho de Overton';
  window.scrollTo({top:0});
}

function idDeURL(){ var m=/[?&]e=(\d+)/.exec(location.search); return m?+m[1]:null; }
function pintar(){
  var id=idDeURL();
  if(id && ENT){ var x=ENT.filter(function(y){return y.id===id;})[0]; if(x) return renderDetalle(x); }
  ABIERTA=null; renderLista();
}

/* Enlaces internos sin recargar la página */
document.addEventListener('click', function(ev){
  var a=ev.target.closest && ev.target.closest('a[data-ent],a[data-ent-back],a[data-ent-home]');
  if(!a || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
  ev.preventDefault();
  var url=a.getAttribute('href');
  if(typeof goView==='function' && (typeof CURRENT_VIEW==='undefined' || CURRENT_VIEW!=='entrevistas')) goView('entrevistas');
  history.pushState({view:'entrevistas'},'',url);
  pintar();
  if(a.hasAttribute('data-ent-back')) window.scrollTo({top:0});
});
window.addEventListener('popstate', function(){
  if(location.pathname.replace(/\/+$/,'')==='/entrevistas') pintar();
});

/* ── Portada ── */
function renderPortada(){
  var box=document.getElementById('homeEnt'); if(!box) return;
  if(ENT===null) return;
  var pub=ENT.filter(function(x){return x.status==='published';});
  box.innerHTML = pub.length ? tarjeta(pub[0], true) : proximamente();
}

window.entShow=async function(){
  if(ENT===null){ renderLista(); await cargar(); renderPortada(); }
  pintar();
};
window.entReload=async function(){ ENT=null; PROF=null; await cargar(); renderPortada(); var v=document.getElementById('view-entrevistas'); if(v&&!v.classList.contains('hide')) pintar(); };
window.entRefresh=function(){};

(async function(){
  await cargar();
  renderPortada();
  var v=document.getElementById('view-entrevistas');
  if(v && !v.classList.contains('hide')) pintar();
})();
})();
