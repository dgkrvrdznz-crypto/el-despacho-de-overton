/* ════════════════════════════════════════════════════════════════
   Gestor de planificación de Reels (/gestor-reels/).
   Datos en Supabase: tabla reels_plan (cola) y reels_estrategia
   (propuestas de orden de Claude, separadas de la cola vigente).
   Solo cuentas de la tabla admins (RLS con is_admin()).
   Con ?demo=1 funciona sin servidor, guardando en localStorage (pruebas).
   Reglas para Claude: reels/GESTOR.md.
════════════════════════════════════════════════════════════════ */
(function(){
'use strict';

var SUPA_URL = 'https://dlqnrlenosemcsfyhltc.supabase.co';
var SUPA_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRscW5ybGVub3NlbWNzZnlobHRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4MTY2NjMsImV4cCI6MjA5MDM5MjY2M30.5cUzJCjokZb6vqxuP2A_CGIFnIwNGf318ffera3Qv1g';
var DEMO = /[?&]demo=1\b/.test(location.search);

var ESTADOS = [
  ['idea','Pendiente'],['investigado','Investigado'],['en_produccion','En producción'],
  ['terminado','Terminado'],['publicado','Publicado']
];
var PRIOS = {normal:'Normal', alta:'Alta', urgente:'Urgente'};
var CAMPOS = 'id,idea,titulo,descripcion,indicaciones,prioridad,estado,posicion,tipo,fecha_prevista,caso_id,enlace,notas_claude,origen,eliminado_en,publicado_en,creado_en,actualizado_en,actualizado_por';

var $ = function(id){ return document.getElementById(id); };
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function enlazar(s){ return esc(s).replace(/https?:\/\/[^\s<]+[^\s<.,;:)»]/g, function(u){ return '<a href="'+u+'" target="_blank" rel="noopener">'+u+'</a>'; }); }
function fecha(d){ if(!d) return ''; var p = String(d).slice(0,10).split('-'); return p.length===3 ? p[2]+'-'+p[1]+'-'+p[0] : d; }

var S = { filas:[], estrategias:[], tab:'cola', editando:null, swap:null };

/* ── Capa de datos ───────────────────────────────────────────── */
var API;
function apiSupabase(db){
  function ok(r){ if(r.error) throw r.error; return r.data; }
  return {
    async sesion(){ var s = (await db.auth.getSession()).data.session; if(!s) return false; var a = await db.rpc('is_admin'); return a.data === true; },
    async entrar(email, clave){
      var r = await db.auth.signInWithPassword({ email:email, password:clave });
      if(r.error) return 'Correo o contraseña incorrectos.';
      var a = await db.rpc('is_admin');
      if(a.data !== true){ await db.auth.signOut(); return 'Esta cuenta no tiene acceso de administrador.'; }
      return null;
    },
    async salir(){ await db.auth.signOut(); },
    async cargar(){
      var f = ok(await db.from('reels_plan').select(CAMPOS).order('posicion').order('id'));
      var e = ok(await db.from('reels_estrategia').select('*').order('creada_en', {ascending:false}).limit(20));
      return { filas:f, estrategias:e };
    },
    async insertar(o){ return ok(await db.from('reels_plan').insert(o).select(CAMPOS).single()); },
    async actualizar(id, o){ return ok(await db.from('reels_plan').update(o).eq('id', id).select(CAMPOS).single()); },
    async borrar(id){ ok(await db.from('reels_plan').delete().eq('id', id)); },
    async reordenar(ids){ ok(await db.rpc('reels_reordenar', { p_ids: ids })); },
    async marcarEstrategia(id, o){ ok(await db.from('reels_estrategia').update(o).eq('id', id)); }
  };
}
function apiDemo(){
  var K = 'gestor_reels_demo';
  function leer(){ try{ return JSON.parse(localStorage.getItem(K)) || null; }catch(e){ return null; } }
  function escribir(d){ localStorage.setItem(K, JSON.stringify(d)); }
  function base(){
    var d = leer(); if(d) return d;
    d = { sig:4, filas:[
      {id:1, idea:'Idea de ejemplo 1', titulo:null, descripcion:'Descripción de ejemplo', indicaciones:null, prioridad:'normal', estado:'idea', posicion:1, origen:'bitan'},
      {id:2, idea:'Idea de ejemplo 2', titulo:'Título de trabajo', descripcion:null, indicaciones:'Tono irónico', prioridad:'alta', estado:'investigado', posicion:2, origen:'bitan'},
      {id:3, idea:'Idea de ejemplo 3', titulo:null, descripcion:null, indicaciones:null, prioridad:'normal', estado:'en_produccion', posicion:3, origen:'bitan'}
    ], estrategias:[{id:1, creada_en:new Date().toISOString(), resumen:'Propuesta de ejemplo.', orden:[3,1,2], motivos:{'3':'Motivo 3','1':'Motivo 1','2':'Motivo 2'}, aplicada_en:null, descartada_en:null}] };
    escribir(d); return d;
  }
  function ahora(){ return new Date().toISOString(); }
  return {
    async sesion(){ return true; }, async entrar(){ return null; }, async salir(){},
    async cargar(){ var d = base(); return { filas: d.filas.slice().sort(function(a,b){ return a.posicion-b.posicion || a.id-b.id; }), estrategias: d.estrategias }; },
    async insertar(o){ var d = base(); var f = Object.assign({ titulo:null, descripcion:null, indicaciones:null, prioridad:'normal', estado:'idea', origen:'bitan', eliminado_en:null, creado_en:ahora() }, o, { id:d.sig++, actualizado_en:ahora(), actualizado_por:'bitan' }); d.filas.push(f); escribir(d); return f; },
    async actualizar(id, o){ var d = base(); var f = d.filas.find(function(x){ return x.id===id; }); Object.assign(f, o, { actualizado_en:ahora(), actualizado_por:'bitan' }); if(o.estado==='publicado' && !f.publicado_en) f.publicado_en = ahora(); escribir(d); return f; },
    async borrar(id){ var d = base(); d.filas = d.filas.filter(function(x){ return x.id!==id; }); escribir(d); },
    async reordenar(ids){ var d = base(); ids.forEach(function(id, i){ var f = d.filas.find(function(x){ return x.id===id; }); if(f) f.posicion = i+1; }); escribir(d); },
    async marcarEstrategia(id, o){ var d = base(); Object.assign(d.estrategias.find(function(x){ return x.id===id; }), o); escribir(d); }
  };
}

/* ── Utilidades de estado ────────────────────────────────────── */
function cola(){ return S.filas.filter(function(f){ return !f.eliminado_en && f.estado!=='publicado'; }).sort(function(a,b){ return a.posicion-b.posicion || a.id-b.id; }); }
function publicados(){ return S.filas.filter(function(f){ return !f.eliminado_en && f.estado==='publicado'; }).sort(function(a,b){ return String(b.publicado_en||b.fecha_prevista||'').localeCompare(String(a.publicado_en||a.fecha_prevista||'')); }); }
function papelera(){ return S.filas.filter(function(f){ return f.eliminado_en; }).sort(function(a,b){ return String(b.eliminado_en).localeCompare(String(a.eliminado_en)); }); }
function fila(id){ return S.filas.find(function(f){ return f.id===id; }); }
function propuestaVigente(){ return S.estrategias.find(function(e){ return !e.aplicada_en && !e.descartada_en; }) || null; }

var tToast;
function toast(msg){
  var t = document.querySelector('.toast'); if(!t){ t = document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.remove('hide'); clearTimeout(tToast); tToast = setTimeout(function(){ t.classList.add('hide'); }, 2600);
}
function marcaGuardado(txt, err){ var g = $('guardado'); g.textContent = txt; g.classList.toggle('err', !!err); }

async function guardar(fn, okMsg){
  marcaGuardado('Guardando…');
  try{ var r = await fn(); marcaGuardado('Guardado ✓'); if(okMsg) toast(okMsg); return r; }
  catch(e){
    console.error(e); marcaGuardado('Error al guardar', true);
    toast('No se pudo guardar: '+(e.message||e)+'. Recargo la cola del servidor.');
    await cargar(); return null;
  }
}

/* ── Carga y pintado ─────────────────────────────────────────── */
async function cargar(){
  try{
    var d = await API.cargar();
    S.filas = d.filas; S.estrategias = d.estrategias || [];
    marcaGuardado('Al día · '+new Date().toLocaleTimeString('es-ES', {hour:'2-digit', minute:'2-digit'}));
  }catch(e){ console.error(e); marcaGuardado('No se pudo cargar', true); toast('No se pudo cargar la cola: '+(e.message||e)); }
  pintar();
}

function selectEstado(f){
  return '<select class="estado" data-acc="estado" data-id="'+f.id+'" data-v="'+f.estado+'" aria-label="Estado de producción">'+
    ESTADOS.map(function(e){ return '<option value="'+e[0]+'"'+(e[0]===f.estado?' selected':'')+'>'+e[1]+'</option>'; }).join('')+'</select>';
}

function tarjeta(f, i, modo){
  var tit = f.titulo || f.idea;
  var h = '<li class="card prio-'+esc(f.prioridad)+(S.swap===f.id?' swap-sel':'')+'" data-id="'+f.id+'">';
  if(modo==='cola') h += '<div class="asa" data-asa title="Arrastra para mover"><span class="pos">'+(i+1)+'</span><span class="grip"></span></div>';
  else h += '<div class="asa" style="cursor:default"><span class="pos" style="opacity:.5">·</span></div>';
  h += '<div class="cuerpo">';
  h += '<div class="cab"><h3>'+esc(tit)+'</h3><div class="chips">';
  if(f.prioridad && f.prioridad!=='normal') h += '<span class="chip prio '+esc(f.prioridad)+'">'+PRIOS[f.prioridad]+'</span>';
  h += modo==='papelera' ? '<span class="chip">'+esc((ESTADOS.find(function(e){return e[0]===f.estado;})||[])[1]||f.estado)+'</span>' : selectEstado(f);
  h += '</div></div>';
  if(f.titulo && f.titulo!==f.idea) h += '<div class="idea-orig"><b>Tu idea:</b> '+esc(f.idea)+'</div>';
  var meta = [];
  if(f.tipo) meta.push(esc(f.tipo));
  if(f.fecha_prevista) meta.push((f.estado==='publicado'?'':'prevista ')+fecha(f.fecha_prevista));
  if(f.caso_id) meta.push('caso '+esc(f.caso_id));
  if(meta.length) h += '<div class="meta">'+meta.join(' · ')+'</div>';
  if(S.editando===f.id) h += formEdicion(f);
  else{
    if(f.descripcion) h += '<div class="desc">'+enlazar(f.descripcion)+'</div>';
    if(f.indicaciones) h += '<div class="indic">'+enlazar(f.indicaciones)+'</div>';
    if(f.notas_claude) h += '<details class="notas"><summary>Notas de Claude</summary>'+enlazar(f.notas_claude)+'</details>';
    if(f.enlace) h += '<div class="meta"><a href="'+esc(f.enlace)+'" target="_blank" rel="noopener">Ver publicado</a></div>';
    h += '<div class="acc">';
    if(modo==='cola'){
      h += '<button class="btn peq" data-acc="subir" data-id="'+f.id+'" aria-label="Subir"'+(i===0?' disabled':'')+'>↑</button>';
      h += '<button class="btn peq" data-acc="bajar" data-id="'+f.id+'" aria-label="Bajar"'+(i===cola().length-1?' disabled':'')+'>↓</button>';
      h += '<button class="btn peq" data-acc="mover" data-id="'+f.id+'">Mover a…</button>';
      h += '<button class="btn peq" data-acc="swap" data-id="'+f.id+'">Intercambiar</button>';
    }
    if(modo!=='papelera'){
      h += '<button class="btn peq" data-acc="editar" data-id="'+f.id+'">Editar</button>';
      h += '<button class="btn peq peligro" data-acc="eliminar" data-id="'+f.id+'">Eliminar</button>';
    }else{
      h += '<button class="btn peq prim" data-acc="recuperar" data-id="'+f.id+'">Recuperar</button>';
      h += '<button class="btn peq peligro" data-acc="borrar" data-id="'+f.id+'">Borrar para siempre</button>';
    }
    h += '</div>';
  }
  return h + '</div></li>';
}

function formEdicion(f){
  function v(k){ return esc(f[k]||''); }
  return '<form class="edit" data-form="'+f.id+'">'+
    '<label>Tu idea (referencia editorial)<textarea name="idea" required>'+v('idea')+'</textarea></label>'+
    '<label>Título de trabajo<input name="titulo" value="'+v('titulo')+'" placeholder="Opcional: Claude lo propone al investigar"/></label>'+
    '<label>Descripción<textarea name="descripcion">'+v('descripcion')+'</textarea></label>'+
    '<label>Indicaciones especiales<textarea name="indicaciones" placeholder="Tono, enfoque, fecha obligada, fuentes, lo que no debe faltar…">'+v('indicaciones')+'</textarea></label>'+
    '<div class="dos"><label>Prioridad<select name="prioridad">'+Object.keys(PRIOS).map(function(k){ return '<option value="'+k+'"'+(k===f.prioridad?' selected':'')+'>'+PRIOS[k]+'</option>'; }).join('')+'</select></label>'+
    '<label>Fecha prevista<input type="date" name="fecha_prevista" value="'+esc(String(f.fecha_prevista||'').slice(0,10))+'"/></label></div>'+
    '<label>Tipo o serie<input name="tipo" value="'+v('tipo')+'" placeholder="Noticia, Análisis, Serie…"/></label>'+
    '<div class="acc"><button class="btn peq prim" type="submit">Guardar</button><button class="btn peq" type="button" data-acc="cancelar">Cancelar</button></div>'+
  '</form>';
}

function pintarPropuesta(){
  var p = propuestaVigente(), el = $('panelProp');
  if(!p){ el.innerHTML = '<div class="vacio">No hay ninguna propuesta pendiente. Cuando le pidas a Claude una estrategia, aparecerá aquí sin tocar tu cola.</div>'; return; }
  var c = cola(), posActual = {}; c.forEach(function(f, i){ posActual[f.id] = i+1; });
  var motivos = p.motivos || {};
  var lis = p.orden.map(function(id, i){
    var f = fila(Number(id)); if(!f || f.eliminado_en || f.estado==='publicado') return '';
    var dif = posActual[f.id] ? (posActual[f.id]===i+1 ? 'igual que ahora' : 'ahora en el '+posActual[f.id]) : '';
    return '<li><b>'+esc(f.titulo||f.idea)+'</b><span class="dif">'+dif+'</span>'+(motivos[String(f.id)]?'<span class="mot">'+esc(motivos[String(f.id)])+'</span>':'')+'</li>';
  }).join('');
  var fuera = c.filter(function(f){ return p.orden.map(Number).indexOf(f.id)<0; });
  el.innerHTML = '<div class="prop"><p class="aviso">Propuesta del '+fecha(p.creada_en)+'. Es solo una sugerencia: tu cola no cambia salvo que pulses «Aplicar este orden».</p>'+
    '<p class="res">'+esc(p.resumen)+'</p><ol>'+lis+'</ol>'+
    (fuera.length ? '<p class="aviso">No incluidas en la propuesta (quedarían al final, en tu orden): '+fuera.map(function(f){ return esc(f.titulo||f.idea); }).join(' · ')+'</p>' : '')+
    '<div class="acc"><button class="btn prim" data-acc="aplicarProp" data-id="'+p.id+'">Aplicar este orden</button><button class="btn" data-acc="descartarProp" data-id="'+p.id+'">Descartar</button></div></div>';
}

function pintarSelectPos(){
  var c = cola(), sel = $('nuevaPos'), prev = sel.value;
  var h = '<option value="fin">Al final de la cola</option><option value="0">Al principio (n.º 1)</option>';
  c.forEach(function(f, i){ var t = (f.titulo||f.idea); h += '<option value="'+(i+1)+'">Después del n.º '+(i+1)+': '+esc(t.length>48?t.slice(0,48)+'…':t)+'</option>'; });
  sel.innerHTML = h; if(prev && sel.querySelector('option[value="'+prev+'"]')) sel.value = prev;
}

function pintar(){
  var c = cola(), pu = publicados(), pa = papelera(), p = propuestaVigente();
  $('listaCola').innerHTML = c.length ? c.map(function(f, i){ return tarjeta(f, i, 'cola'); }).join('') : '<li class="vacio">La cola está vacía. Añade la primera idea arriba.</li>';
  $('listaPub').innerHTML = pu.length ? pu.map(function(f, i){ return tarjeta(f, i, 'pub'); }).join('') : '<li class="vacio">Aún no hay Reels marcados como publicados.</li>';
  $('listaPap').innerHTML = pa.length ? pa.map(function(f, i){ return tarjeta(f, i, 'papelera'); }).join('') : '<li class="vacio">La papelera está vacía.</li>';
  $('nCola').textContent = c.length; $('nPub').textContent = pu.length; $('nPap').textContent = pa.length; $('nProp').textContent = p ? '1' : '';
  pintarPropuesta(); pintarSelectPos();
  $('barraSwap').classList.toggle('hide', !S.swap);
  document.querySelectorAll('.tab').forEach(function(t){ t.setAttribute('aria-selected', t.dataset.tab===S.tab ? 'true':'false'); });
  document.querySelectorAll('[data-panel]').forEach(function(s){ s.classList.toggle('hide', s.dataset.panel!==S.tab); });
}

/* ── Acciones ────────────────────────────────────────────────── */
async function aplicarOrden(ids, msg){
  // ids = cola completa en el orden nuevo. Se pinta ya y se guarda.
  ids.forEach(function(id, i){ var f = fila(id); if(f) f.posicion = i+1; });
  pintar();
  await guardar(function(){ return API.reordenar(ids); }, msg);
}
function idsCola(){ return cola().map(function(f){ return f.id; }); }

async function anadir(){
  var t = $('nuevaIdea').value.trim();
  if(!t){ $('nuevaIdea').focus(); toast('Escribe primero la idea.'); return; }
  var posSel = $('nuevaPos').value, prio = $('nuevaPrio').value;
  var ids = idsCola();
  var nueva = await guardar(function(){ return API.insertar({ idea:t, prioridad:prio, estado:'idea', origen:'bitan', posicion: ids.length+1 }); });
  if(!nueva) return;
  S.filas.push(nueva);
  var idx = posSel==='fin' ? ids.length : Number(posSel);
  ids.splice(idx, 0, nueva.id);
  $('nuevaIdea').value = ''; $('nuevaPrio').value = 'normal';
  await aplicarOrden(ids, 'Idea añadida en el puesto '+(idx+1)+'.');
}

async function actualizar(id, cambios, msg){
  var f = fila(id); if(!f) return;
  var antes = Object.assign({}, f);
  Object.assign(f, cambios); pintar();
  var r = await guardar(function(){ return API.actualizar(id, cambios); }, msg);
  if(r){ Object.assign(f, r); pintar(); } else { Object.assign(f, antes); }
}

async function onClick(ev){
  var b = ev.target.closest('[data-acc]'); if(!b || b.tagName==='SELECT') return;
  var acc = b.dataset.acc, id = Number(b.dataset.id), ids = idsCola(), i = ids.indexOf(id);
  switch(acc){
    case 'subir': if(i>0){ ids.splice(i,1); ids.splice(i-1,0,id); await aplicarOrden(ids); } break;
    case 'bajar': if(i>=0 && i<ids.length-1){ ids.splice(i,1); ids.splice(i+1,0,id); await aplicarOrden(ids); } break;
    case 'mover':
      var n = prompt('¿A qué puesto lo mueves? (1-'+ids.length+')', String(i+1));
      if(n===null) return; n = parseInt(n, 10);
      if(!(n>=1 && n<=ids.length)){ toast('Escribe un número entre 1 y '+ids.length+'.'); return; }
      ids.splice(i,1); ids.splice(n-1,0,id); await aplicarOrden(ids, 'Movido al puesto '+n+'.'); break;
    case 'swap':
      if(!S.swap){ S.swap = id; pintar(); toast('Ahora pulsa «Intercambiar» en el otro Reel.'); }
      else if(S.swap===id){ S.swap = null; pintar(); }
      else{
        var x = ids.indexOf(S.swap), y = i; S.swap = null;
        if(x<0 || y<0){ pintar(); return; }
        var tmp = ids[x]; ids[x] = ids[y]; ids[y] = tmp;
        await aplicarOrden(ids, 'Intercambiados los puestos '+(Math.min(x,y)+1)+' y '+(Math.max(x,y)+1)+'.');
      }
      break;
    case 'editar': S.editando = id; pintar(); var ta = document.querySelector('form[data-form="'+id+'"] textarea'); if(ta) ta.focus(); break;
    case 'cancelar': S.editando = null; pintar(); break;
    case 'eliminar': await actualizar(id, { eliminado_en: new Date().toISOString() }, 'Movido a la papelera. Puedes recuperarlo desde allí.'); break;
    case 'recuperar':
      var f = fila(id); var fin = cola().length+1;
      await actualizar(id, { eliminado_en: null, posicion: fin }, f && f.estado!=='publicado' ? 'Recuperado al final de la cola.' : 'Recuperado en Publicados.');
      break;
    case 'borrar':
      if(!confirm('¿Borrar para siempre esta entrada? No se podrá recuperar.')) return;
      if(await guardar(function(){ return API.borrar(id); }, 'Borrada definitivamente.') !== null){ S.filas = S.filas.filter(function(x){ return x.id!==id; }); pintar(); }
      break;
    case 'aplicarProp':
      var p = S.estrategias.find(function(e){ return e.id===id; }); if(!p) return;
      var prop = p.orden.map(Number).filter(function(x){ return ids.indexOf(x)>=0; });
      var resto = ids.filter(function(x){ return prop.indexOf(x)<0; });
      await aplicarOrden(prop.concat(resto), 'Orden de la propuesta aplicado. A partir de ahora es tu orden.');
      p.aplicada_en = new Date().toISOString();
      await guardar(function(){ return API.marcarEstrategia(id, { aplicada_en: p.aplicada_en }); });
      S.tab = 'cola'; pintar(); break;
    case 'descartarProp':
      var q = S.estrategias.find(function(e){ return e.id===id; }); if(!q) return;
      q.descartada_en = new Date().toISOString(); pintar();
      await guardar(function(){ return API.marcarEstrategia(id, { descartada_en: q.descartada_en }); }, 'Propuesta descartada.');
      break;
  }
}

async function onChange(ev){
  var s = ev.target; if(!s.matches('select.estado')) return;
  var id = Number(s.dataset.id), v = s.value, cambios = { estado: v };
  var lbl = (ESTADOS.find(function(e){ return e[0]===v; })||[])[1];
  var f = fila(id);
  if(v==='publicado'){ if(f && !f.publicado_en) cambios.publicado_en = new Date().toISOString(); }
  else if(f && f.estado==='publicado'){ cambios.posicion = cola().length+1; } // vuelve a la cola, al final
  await actualizar(id, cambios, v==='publicado' ? 'Marcado como publicado: pasa a «Publicados».' : 'Estado: '+lbl+'.');
}

async function onSubmit(ev){
  var form = ev.target.closest('form[data-form]'); if(!form) return;
  ev.preventDefault();
  var id = Number(form.dataset.form), fd = new FormData(form), o = {};
  ['idea','titulo','descripcion','indicaciones','tipo'].forEach(function(k){ var v = String(fd.get(k)||'').trim(); o[k] = v || null; });
  if(!o.idea){ toast('La idea no puede quedar vacía.'); return; }
  o.prioridad = fd.get('prioridad') || 'normal';
  o.fecha_prevista = fd.get('fecha_prevista') || null;
  S.editando = null;
  await actualizar(id, o, 'Cambios guardados.');
}

/* ── Arrastrar y soltar (ratón y dedo, con Pointer Events) ───── */
var D = null;
function onPointerDown(ev){
  var asa = ev.target.closest('[data-asa]'); if(!asa || ev.button>0) return;
  var card = asa.closest('.card'); if(!card) return;
  ev.preventDefault();
  var r = card.getBoundingClientRect();
  var ghost = card.cloneNode(true); ghost.classList.add('arrastrando');
  Object.assign(ghost.style, { position:'fixed', left:r.left+'px', top:r.top+'px', width:r.width+'px', margin:0, pointerEvents:'none' });
  document.body.appendChild(ghost);
  card.classList.add('hueco');
  D = { id:Number(card.dataset.id), card:card, ghost:ghost, dy:ev.clientY-r.top, pid:ev.pointerId };
  try{ asa.setPointerCapture(ev.pointerId); }catch(e){}
}
function onPointerMove(ev){
  if(!D || ev.pointerId!==D.pid) return;
  ev.preventDefault();
  D.ghost.style.top = (ev.clientY - D.dy)+'px';
  var lista = $('listaCola'), cards = Array.prototype.filter.call(lista.children, function(c){ return c!==D.card && c.classList.contains('card'); });
  var antes = null;
  for(var i=0;i<cards.length;i++){ var rr = cards[i].getBoundingClientRect(); if(ev.clientY < rr.top + rr.height/2){ antes = cards[i]; break; } }
  if(antes) lista.insertBefore(D.card, antes); else lista.appendChild(D.card);
  // desplazamiento automático cerca de los bordes
  var m = 60; if(ev.clientY < m) window.scrollBy(0, -12); else if(ev.clientY > innerHeight-m) window.scrollBy(0, 12);
}
async function onPointerUp(ev){
  if(!D || ev.pointerId!==D.pid) return;
  var d = D; D = null;
  d.ghost.remove(); d.card.classList.remove('hueco');
  var nuevos = Array.prototype.map.call($('listaCola').querySelectorAll('.card'), function(c){ return Number(c.dataset.id); });
  var viejos = idsCola();
  if(nuevos.join(',')===viejos.join(',')) return;
  await aplicarOrden(nuevos, 'Orden guardado: ahora va en el puesto '+(nuevos.indexOf(d.id)+1)+'.');
}

/* ── Arranque ────────────────────────────────────────────────── */
async function mostrarApp(){
  $('vistaLogin').classList.add('hide'); $('vistaApp').classList.remove('hide');
  if(DEMO) $('avisoDemo').classList.remove('hide');
  await cargar();
}
async function init(){
  if(DEMO) API = apiDemo();
  else{
    if(!window.supabase){ document.body.innerHTML = '<p style="padding:24px">No se pudo cargar la conexión con la base de datos. Recarga la página.</p>'; return; }
    API = apiSupabase(window.supabase.createClient(SUPA_URL, SUPA_KEY));
  }
  $('formLogin').addEventListener('submit', async function(ev){
    ev.preventDefault(); $('loginErr').textContent = '';
    var err = await API.entrar($('email').value.trim(), $('clave').value);
    if(err){ $('loginErr').textContent = err; return; }
    mostrarApp();
  });
  $('btnSalir').addEventListener('click', async function(){ await API.salir(); location.reload(); });
  $('btnRecargar').addEventListener('click', cargar);
  $('btnAnadir').addEventListener('click', anadir);
  $('nuevaIdea').addEventListener('keydown', function(ev){ if(ev.key==='Enter' && (ev.ctrlKey||ev.metaKey)){ ev.preventDefault(); anadir(); } });
  $('swapCancel').addEventListener('click', function(){ S.swap = null; pintar(); });
  document.querySelectorAll('.tab').forEach(function(t){ t.addEventListener('click', function(){ S.tab = t.dataset.tab; S.swap = null; pintar(); }); });
  var app = $('vistaApp');
  app.addEventListener('click', onClick);
  app.addEventListener('change', onChange);
  app.addEventListener('submit', onSubmit);
  $('listaCola').addEventListener('pointerdown', onPointerDown);
  document.addEventListener('pointermove', onPointerMove, { passive:false });
  document.addEventListener('pointerup', onPointerUp);
  document.addEventListener('pointercancel', onPointerUp);
  document.addEventListener('visibilitychange', function(){ if(document.visibilityState==='visible' && !$('vistaApp').classList.contains('hide') && !S.editando && !D) cargar(); });
  var ok = false; try{ ok = await API.sesion(); }catch(e){}
  if(ok) mostrarApp(); else $('vistaLogin').classList.remove('hide');
}
document.addEventListener('DOMContentLoaded', init);
})();
