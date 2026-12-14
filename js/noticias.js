/* Sección Noticias: pinta noticias.json (lo genera scripts/noticias.mjs cada 3 días).
   Solo titular, medio, fecha y enlace a la fuente original. */
(function(){
'use strict';
var EN = window.OVERTON_LANG === 'en';
var L = EN
  ? { all:'All', official:'Official', press:'Press', today:'Today', yesterday:'Yesterday', updated:'Updated', empty:'No headlines yet. They will appear after the next automatic update.', error:'The headlines could not be loaded. Please try again later.', open:'opens the original source' }
  : { all:'Todas', official:'Oficial', press:'Prensa', today:'Hoy', yesterday:'Ayer', updated:'Actualizado', empty:'Todavía no hay titulares. Aparecerán tras la próxima actualización automática.', error:'No se han podido cargar los titulares. Vuelve a intentarlo más tarde.', open:'abre la fuente original' };
var LOC = EN ? 'en-GB' : 'es-ES';
var data = null, filter = 'all', loading = null;

function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function dayKey(d){ return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate(); }
function dayLabel(d){
  var t = new Date(), y = new Date(); y.setDate(t.getDate()-1);
  if(dayKey(d) === dayKey(t)) return L.today;
  if(dayKey(d) === dayKey(y)) return L.yesterday;
  var s = d.toLocaleDateString(LOC, { weekday:'long', day:'numeric', month:'long' });
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function host(u){ try{ return new URL(u).hostname.replace(/^www\./,''); }catch(e){ return ''; } }

function chips(){
  var box = document.getElementById('ntChips'); if(!box || !data) return;
  var present = {}; data.items.forEach(function(i){ present[i.src] = 1; });
  var srcs = (data.sources || []).filter(function(s){ return present[s.id]; });
  box.innerHTML = '<button type="button" class="nt-chip'+(filter==='all'?' on':'')+'" data-f="all" aria-pressed="'+(filter==='all')+'">'+L.all+'</button>' +
    srcs.map(function(s){ return '<button type="button" class="nt-chip'+(filter===s.id?' on':'')+'" data-f="'+esc(s.id)+'" aria-pressed="'+(filter===s.id)+'">'+esc(s.name)+'</button>'; }).join('');
}

function render(){
  var list = document.getElementById('ntList'); if(!list) return;
  if(!data){ return; }
  var src = {}; (data.sources || []).forEach(function(s){ src[s.id] = s; });
  var items = data.items.filter(function(i){ return filter === 'all' || i.src === filter; });
  var upd = document.getElementById('ntUpd');
  if(upd) upd.textContent = data.updated ? L.updated + ' · ' + new Date(data.updated).toLocaleDateString(LOC, { day:'numeric', month:'short' }) : '';
  chips();
  if(!items.length){ list.innerHTML = '<li class="nt-empty">'+(window.IDT?IDT.ico('hemeroteca','id-ico empty-simb'):'')+L.empty+'</li>'; return; }
  var out = [], last = '';
  items.forEach(function(i){
    var d = new Date(i.date), k = dayKey(d), s = src[i.src] || { name: host(i.url), tipo: 'medio' };
    if(k !== last){ out.push('<li class="nt-day"><span>'+esc(dayLabel(d))+'</span></li>'); last = k; }
    // Identidad (fase 4): lámina del tema y filete del país, solo cuando el titular los deja claros
    var T = window.NT_TEMAS, tema = i.tema || (T && T.tema(i.t)), pais = i.pais || (T && T.pais(i.t));
    out.push('<li class="nt-item'+(tema?' nt-con-lam':'')+'"><a href="'+esc(i.url)+'" target="_blank" rel="noopener" aria-label="'+esc(i.t)+' — '+esc(s.name)+' ('+L.open+')">' +
      '<span class="nt-meta"><span class="nt-src">'+(pais?'<span class="id-filete id-filete--'+esc(pais)+' nt-pais" aria-hidden="true"></span>':'')+esc(s.name)+'</span>'+(s.tipo==='oficial'?'<span class="nt-tag">'+L.official+'</span>':'')+'</span>' +
      '<span class="nt-t">'+esc(i.t)+'</span>' +
      (tema?'<svg class="nt-lam" viewBox="0 0 320 180" aria-hidden="true" focusable="false"><use href="/identidad/laminas.svg#id-'+esc(tema)+'"/></svg>':'<span class="nt-lam nt-lam--vacia" aria-hidden="true"></span>') +
      '<span class="nt-go" aria-hidden="true">↗</span></a></li>');
  });
  list.innerHTML = out.join('');
}

function load(){
  if(loading) return loading;
  loading = fetch('/noticias.json', { cache: 'no-cache' })
    .then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(function(j){ j.items = (j.items || []).filter(function(i){ return i && i.t && /^https:\/\//.test(i.url) && i.date; }); data = j; render(); })
    .catch(function(){ loading = null; var l = document.getElementById('ntList'); if(l) l.innerHTML = '<li class="nt-empty">'+L.error+'</li>'; });
  return loading;
}

document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('.nt-chip'); if(!b) return;
  filter = b.getAttribute('data-f'); render();
});

window.noticiasShow = function(){ if(data) render(); else load(); };
var v = document.getElementById('view-noticias');
if(v && !v.classList.contains('hide')) window.noticiasShow();
})();
