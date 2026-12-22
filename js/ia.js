/* ════════════════════════════════════════════════════════════════
   Sección «IA y Trabajo» (/ia/) y su bloque en la portada.
   - Análisis: artículos de tipo «ia» y los que tratan del Reglamento de IA.
   - Calendario del Reglamento (UE) 2024/1689 tras el Ómnibus (UE) 2026/1744.
   - Reflexiones personales: vídeos (tabla ia_reflexiones, se suben desde el panel).
   - Glosario: términos de la categoría «IA y Trabajo».
   Usa db, esc, getArts, openArt, artPath, GLOSSARY y loadGlossary de index.html.
════════════════════════════════════════════════════════════════ */
(function(){
'use strict';

/* Fechas comprobadas el 22-12-2026 en el Reglamento (UE) 2024/1689 y el Reglamento (UE) 2026/1744
   (DO de 24-07-2026). Si cambia el calendario, se edita solo esta lista. */
var HITOS = [
  { f:'2024-08-01', t:'Entra en vigor el Reglamento de IA', d:'El Reglamento (UE) 2024/1689 se publica en el Diario Oficial y empieza a contar su calendario.', ref:'Art. 113' },
  { f:'2025-02-02', t:'Primeras prohibiciones y alfabetización', d:'Prohibido usar IA para detectar emociones en el trabajo, salvo por motivos médicos o de seguridad. Las empresas que usan IA deben formar a su plantilla.', ref:'Arts. 4 y 5.1.f', trabajo:true },
  { f:'2025-08-02', t:'Modelos de uso general y sanciones', d:'Obligaciones para los grandes modelos (como los que hay detrás de los chatbots), autoridades nacionales y régimen de multas.', ref:'Arts. 51-56 y 99' },
  { f:'2026-07-27', t:'Entra en vigor el Ómnibus digital sobre IA', d:'El Reglamento (UE) 2026/1744 aplaza las obligaciones de alto riesgo y suaviza la de alfabetización.', ref:'Reglamento (UE) 2026/1744' },
  { f:'2026-08-02', t:'Transparencia', d:'Hay que avisar cuando una persona habla con una IA y marcar los contenidos generados, como las ultrafalsificaciones.', ref:'Art. 50' },
  { f:'2026-12-02', t:'Nuevas prohibiciones y trabajo en plataformas', d:'Prohibidas las IA que crean desnudos falsos o material de abuso infantil. Termina el plazo para trasladar la Directiva de trabajo en plataformas, que regula la gestión algorítmica.', ref:'Art. 5.1 · Directiva (UE) 2024/2831', trabajo:true },
  { f:'2027-08-02', t:'Espacios controlados de pruebas', d:'Cada Estado debe tener al menos un espacio controlado de pruebas para IA.', ref:'Art. 57' },
  { f:'2027-12-02', t:'Alto riesgo en el empleo', d:'Obligaciones para la IA que selecciona personal, asigna tareas, evalúa el rendimiento o propone despidos: gestión de riesgos, supervisión humana e información a los representantes de los trabajadores.', ref:'Art. 6.2, art. 26.7 y anexo III.4', trabajo:true, clave:true },
  { f:'2028-08-02', t:'Alto riesgo en productos', d:'Obligaciones para la IA integrada en productos regulados (máquinas, juguetes, productos sanitarios…).', ref:'Art. 6.1 y anexo I' }
];
window.IA_HITOS = HITOS;

var MESES = ['ene','feb','mar','abr','may','jun','jul','ago','sept','oct','nov','dic'];
var MESES_L = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function fecha(iso, larga){
  var p = iso.split('-'), d = +p[2], m = +p[1]-1, y = p[0];
  return larga ? d+' de '+MESES_L[m]+' de '+y : d+' '+MESES[m]+' '+y;
}
function hoyISO(){ var d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function dias(iso){ return Math.round((new Date(iso+'T00:00:00') - new Date(hoyISO()+'T00:00:00'))/864e5); }
function proximo(){ var h=hoyISO(); for(var i=0;i<HITOS.length;i++) if(HITOS[i].f>h) return HITOS[i]; return null; }
function sim(id, cls){ return '<svg class="'+cls+'" aria-hidden="true"><use href="/identidad/simbolos.svg#id-'+id+'"/></svg>'; }
function logged(){ try{ return !!loggedIn; }catch(_){ return false; } }
function cargado(){ try{ return !!ARTS_LOADED; }catch(_){ return true; } }
function glos(){ try{ return GLOSSARY||[]; }catch(_){ return []; } }
function hayDB(){ return typeof db!=='undefined' && db; }
function e(s){ return (window.esc||String)(s==null?'':s); }

/* ── Análisis de la sección ── */
var RE_IA = /inteligencia artificial|\bley de ia\b|\(ue\) 2024\/1689|2026\/1744|\balgoritm/i;
function esDeIA(a){ return a.type==='ia' || a.cat==='IA y Trabajo' || RE_IA.test((a.title||'')+' '+(a.ref||'')); }
function publicados(){
  if(typeof getArts!=='function') return [];
  var now=Date.now();
  return getArts().filter(function(a){
    if((a.status||'published')!=='published' && !logged()) return false;
    if(a.publish_at && new Date(a.publish_at).getTime()>now && !logged()) return false;
    return esDeIA(a);
  });
}
function filaArt(a, i){
  return '<li><a class="ia-art" href="'+artPath(a)+'" onclick="openArt('+a.id+');return false;">'
    + '<span class="ia-art-n">'+String(i+1).padStart(2,'0')+'</span>'
    + '<span class="ia-art-body"><span class="ia-art-ref">'+e(a.ref||a.cat||'')+'</span>'
    + '<span class="ia-art-t">'+e(a.title)+'</span>'
    + (a.summary?'<span class="ia-art-s">'+e(a.summary)+'</span>':'')
    + '</span><span class="ia-art-go" aria-hidden="true">→</span></a></li>';
}
function renderArts(){
  var box=document.getElementById('iaArts'); if(!box) return;
  var arts=publicados();
  if(!arts.length){
    box.innerHTML='<li class="ia-empty">'+(!cargado()?'Cargando análisis…':'Los primeros análisis de la sección están en preparación.')+'</li>';
    return;
  }
  box.innerHTML=arts.map(filaArt).join('');
}

/* ── Calendario ── */
function renderCalendario(){
  var box=document.getElementById('iaCal'); if(!box) return;
  var h=hoyISO(), sig=proximo();
  var hoyPuesto=false, html='';
  HITOS.forEach(function(x){
    if(!hoyPuesto && x.f>h){
      hoyPuesto=true;
      html+='<li class="ia-hito ia-hito--hoy" aria-label="Hoy"><span class="ia-hito-f">Hoy</span><span class="ia-hito-m"></span><span class="ia-hito-t">'+fecha(h,true)+'</span></li>';
    }
    var est = x.f<=h ? 'pasado' : (x===sig ? 'siguiente' : 'futuro');
    html+='<li class="ia-hito ia-hito--'+est+(x.trabajo?' ia-hito--trabajo':'')+(x.clave?' ia-hito--clave':'')+'">'
      + '<span class="ia-hito-f"><time datetime="'+x.f+'">'+fecha(x.f)+'</time></span>'
      + '<span class="ia-hito-m" aria-hidden="true"></span>'
      + '<span class="ia-hito-txt"><span class="ia-hito-t">'+e(x.t)+(x.trabajo?' <span class="ia-tag">Trabajo</span>':'')+'</span>'
      + '<span class="ia-hito-d">'+e(x.d)+'</span><span class="ia-hito-ref">'+e(x.ref)+'</span></span></li>';
  });
  box.innerHTML=html;
  renderContador('iaNext');
}
function renderContador(id){
  var box=document.getElementById(id); if(!box) return;
  var c=HITOS.filter(function(x){return x.clave;})[0], n=dias(c.f);
  if(window.OVERTON_LANG==='en'){
    box.innerHTML = n>0
      ? '<span class="ia-next-k">Countdown</span><span class="ia-next-n" data-no-i18n>'+n.toLocaleString('en-GB')+'</span><span class="ia-next-u" data-no-i18n>days</span>'
        + '<span class="ia-next-t" data-no-i18n>until AI that makes employment decisions becomes fully high-risk under the AI Act: 2 December 2027.</span>'
      : '<span class="ia-next-t" data-no-i18n>AI that makes employment decisions is now subject to the high-risk obligations (since 2 December 2027).</span>';
    return;
  }
  box.innerHTML = n>0
    ? '<span class="ia-next-k">Faltan</span><span class="ia-next-n">'+n.toLocaleString('es-ES')+'</span><span class="ia-next-u">días</span>'
      + '<span class="ia-next-t">para que la IA que decide sobre el empleo sea de alto riesgo a todos los efectos: '+fecha(c.f,true)+'.</span>'
    : '<span class="ia-next-k">Desde el '+fecha(c.f,true)+'</span><span class="ia-next-t">La IA que decide sobre el empleo ya está sujeta a las obligaciones de alto riesgo.</span>';
}

/* ── Reflexiones personales (vídeos) ── */
var REFLEX=null;
function plataforma(u){
  if(/instagram\.com/i.test(u)) return 'Instagram';
  if(/youtu\.?be/i.test(u)) return 'YouTube';
  if(/tiktok\.com/i.test(u)) return 'TikTok';
  return 'Vídeo';
}
function renderReflex(){
  var box=document.getElementById('iaReflex'); if(!box) return;
  if(REFLEX===null){ box.innerHTML='<p class="ia-empty">Cargando…</p>'; return; }
  if(!REFLEX.length){
    box.innerHTML='<div class="ia-prox"><span class="ia-prox-k">Próximamente</span>'
      + '<p class="ia-prox-t">Vídeos cortos con opinión propia sobre cómo la inteligencia artificial cambia el trabajo y qué debería hacer la ley.</p></div>';
    return;
  }
  box.innerHTML='<ul class="ia-reflex">'+REFLEX.map(function(r){
    var fondo = r.portada ? ' style="background-image:url(\''+e(r.portada).replace(/'/g,'%27')+'\')"' : '';
    var href = r.video_url ? e(r.video_url) : '#';
    return '<li><a class="ia-rx" href="'+href+'" target="_blank" rel="noopener">'
      + '<span class="ia-rx-img'+(r.portada?'':' ia-rx-img--vacia')+'"'+fondo+'><span class="ia-rx-play" aria-hidden="true"></span></span>'
      + '<span class="ia-rx-meta">'+(r.video_url?plataforma(r.video_url):'Vídeo')+(r.fecha?' · '+fecha(r.fecha):'')+'</span>'
      + '<span class="ia-rx-t">'+e(r.titulo)+'</span>'
      + (r.descripcion?'<span class="ia-rx-d">'+e(r.descripcion)+'</span>':'')
      + '</a></li>';
  }).join('')+'</ul>';
}
async function loadReflex(){
  if(!hayDB()){ REFLEX=[]; return renderReflex(); }
  try{
    var q=db.from('ia_reflexiones').select('*').order('fecha',{ascending:false,nullsFirst:false}).order('id',{ascending:false});
    var r=await q;
    REFLEX = r.error ? [] : (r.data||[]).filter(function(x){ return x.status==='published' || logged(); });
  }catch(err){ REFLEX=[]; }
  renderReflex();
}

/* ── Glosario de la sección ── */
var RE_GLOS = /inteligencia artificial|\bIA\b|alto riesgo/i;
function renderGlos(){
  var box=document.getElementById('iaGlos'); if(!box) return;
  var G = glos();
  if(!G.length){ box.innerHTML='<p class="ia-empty">Cargando términos…</p>'; return; }
  var propios=G.filter(function(g){return g.category==='IA y Trabajo';});
  var otros=G.filter(function(g){return g.category!=='IA y Trabajo' && RE_GLOS.test(g.term||'');});
  var lista=propios.concat(otros);
  if(!lista.length){ box.innerHTML='<p class="ia-empty">Próximamente.</p>'; return; }
  box.innerHTML=lista.map(function(g){
    return '<div class="ia-term"><dt><button type="button" class="ia-term-b" data-term="'+e(g.term)+'" onclick="openGlossaryTerm(this.dataset.term)">'+e(g.term)+'</button></dt>'
      + '<dd>'+e(g.simple_explanation||g.definition||'')+(g.source?'<span class="ia-term-src">'+e(g.source)+'</span>':'')+'</dd></div>';
  }).join('');
}

/* ── Portada ── */
function renderPortada(){
  var box=document.getElementById('homeIAList'); if(!box) return;
  var arts=publicados().slice(0,3);
  box.innerHTML = arts.length ? arts.map(filaArt).join('') : '<li class="ia-empty">Los primeros análisis de la sección están en preparación.</li>';
  renderContador('homeIANext');
}

window.iaShow=function(){
  renderArts(); renderCalendario(); renderReflex(); renderGlos();
  if(REFLEX===null) loadReflex();
  var G = glos();
  if(!G.length && typeof loadGlossary==='function') Promise.resolve(loadGlossary()).then(renderGlos).catch(function(){});
};
window.iaRefresh=function(){
  renderPortada();
  var v=document.getElementById('view-ia');
  if(v && !v.classList.contains('hide')){ renderArts(); renderGlos(); }
};
window.iaReloadReflex=function(){ REFLEX=null; loadReflex(); };

renderPortada();
var v=document.getElementById('view-ia');
if(v && !v.classList.contains('hide')) window.iaShow();
})();
