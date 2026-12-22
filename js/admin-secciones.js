/* ════════════════════════════════════════════════════════════════
   Panel de administración · pestañas «Entrevistas» e «IA · Reflexiones».
   Tablas: profesores, profesor_lecturas, entrevistas, ia_reflexiones
   (supabase_ia_entrevistas.sql). Las fotos se suben a Storage › media con
   processImage() de index.html (se reducen antes de subir).
════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
var $=function(id){ return document.getElementById(id); };
function e(s){ return (window.esc||String)(s==null?'':s); }
function aviso(msg, tipo){ if(typeof toast==='function') toast(msg, tipo||''); }
function val(id){ var el=$(id); return el ? String(el.value||'').trim() : ''; }
function nulo(v){ return v===''?null:v; }
function falloTabla(err){
  if(err && /relation .* does not exist|Could not find the table|schema cache/i.test(err.message||'')){
    return 'Faltan las tablas nuevas: ejecuta supabase_ia_entrevistas.sql en Supabase.';
  }
  return err ? err.message : 'Error desconocido';
}
function fila(titulo, meta, id, editar, borrar){
  return '<div class="adm-comment-row"><div class="adm-comment-info"><div class="adm-comment-name">'+titulo+'</div>'
    + '<div class="adm-comment-body">'+meta+'</div></div>'
    + '<button class="btn-sm" style="flex-shrink:0" onclick="'+editar+'('+id+')">Editar</button>'
    + '<button class="btn-sm" style="color:#d64040;border-color:rgba(214,64,64,.3);flex-shrink:0" onclick="'+borrar+'('+id+')">Eliminar</button></div>';
}
function estado(s){ return s==='published' ? '<span style="color:#22c55e;font-size:.68rem">● Publicada</span>' : '<span style="color:var(--muted);font-size:.68rem">○ Borrador</span>'; }

/* ── Imágenes ── */
window.admSetImg=function(pre, url){
  $(pre+'Foto').value=url||'';
  var img=$(pre+'FotoPrev');
  if(url){ img.src=url; img.classList.remove('hide'); } else { img.removeAttribute('src'); img.classList.add('hide'); }
};
window.admUpImg=function(input, pre){
  var f=input.files&&input.files[0]; if(!f) return;
  if(typeof processImage!=='function'){ aviso('⚠️ No se puede subir la imagen','red'); return; }
  processImage(f, function(ev){ admSetImg(pre, ev.target.result); });
  input.value='';
};

/* ════════ ENTREVISTAS ════════ */
var PROFS=[], ENTS=[], LECS=[];
function opcionesProf(sel, conVacio){
  var el=$(sel); if(!el) return; var v=el.value;
  el.innerHTML=(conVacio?'<option value="">— Sin profesor —</option>':'')+PROFS.map(function(p){ return '<option value="'+p.id+'">'+e(p.nombre)+(p.visible?'':' (oculto)')+'</option>'; }).join('');
  if(v) el.value=v;
}
window.admEntLoad=async function(){
  var r1=await db.from('profesores').select('*').order('orden').order('nombre');
  var r2=await db.from('entrevistas').select('*').order('id',{ascending:false});
  var r3=await db.from('profesor_lecturas').select('*').order('id',{ascending:false});
  var err=r1.error||r2.error||r3.error;
  if(err){ ['admEntList','admProfList','admLecList'].forEach(function(id){ $(id).innerHTML='<p class="adm-muted">'+e(falloTabla(err))+'</p>'; }); return; }
  PROFS=r1.data||[]; ENTS=r2.data||[]; LECS=r3.data||[];
  opcionesProf('aeProf', true); opcionesProf('alProf', false);
  var nom=function(id){ var p=PROFS.filter(function(x){return x.id===id;})[0]; return p?p.nombre:'—'; };
  $('admEntList').innerHTML = ENTS.length ? ENTS.map(function(x){
    return fila(e(x.titulo)+' '+estado(x.status), e(nom(x.profesor_id))+' · '+((x.preguntas||[]).length)+' preguntas'+(x.fecha?' · '+e(x.fecha):''), x.id, 'admEntEdit', 'admEntDel');
  }).join('') : '<p class="adm-muted">Todavía no hay entrevistas. Mientras no se publique ninguna, la sección muestra «Próximamente».</p>';
  $('admProfList').innerHTML = PROFS.length ? PROFS.map(function(p){
    var n=LECS.filter(function(l){return l.profesor_id===p.id;}).length;
    return fila(e(p.nombre)+' '+(p.visible?'<span style="color:#22c55e;font-size:.68rem">● Ficha publicada</span>':'<span style="color:var(--muted);font-size:.68rem">○ Oculto</span>'),
      e([p.cargo,p.universidad].filter(Boolean).join(' · '))+' · '+n+' artículos leídos', p.id, 'admProfEdit', 'admProfDel');
  }).join('') : '<p class="adm-muted">Todavía no hay fichas.</p>';
  $('admLecList').innerHTML = LECS.length ? LECS.map(function(l){
    return fila(e(l.titulo), e(nom(l.profesor_id))+(l.publicacion?' · '+e(l.publicacion):'')+(l.anio?' · '+l.anio:''), l.id, 'admLecEdit', 'admLecDel');
  }).join('') : '<p class="adm-muted">Todavía no hay artículos leídos.</p>';
};
function refrescarPublico(){ if(window.entReload) entReload(); }

/* Preguntas y respuestas: «P:» / «R:» */
function parseQA(txt){
  var out=[], cur=null, modo=null;
  String(txt||'').replace(/\r/g,'').split('\n').forEach(function(line){
    var m=/^\s*(P|R|Pregunta|Respuesta)\s*[:.\-–]\s*(.*)$/i.exec(line);
    if(m){
      var k=m[1][0].toUpperCase();
      if(k==='P'){ cur={p:m[2].trim(),r:''}; out.push(cur); modo='p'; }
      else { if(!cur){ cur={p:'',r:''}; out.push(cur); } cur.r+=(cur.r?'\n':'')+m[2]; modo='r'; }
    } else if(cur){
      if(modo==='p') cur.p+=(line.trim()?' '+line.trim():'');
      else cur.r+='\n'+line;
    }
  });
  return out.map(function(q){ return {p:q.p.trim(), r:q.r.replace(/\n{3,}/g,'\n\n').trim()}; }).filter(function(q){ return q.p||q.r; });
}
function qaTexto(arr){ return (arr||[]).map(function(q){ return 'P: '+q.p+'\nR: '+q.r; }).join('\n\n'); }
window.admEntQACount=function(){ var n=parseQA(val('aeQA')).length; $('aeQAc').textContent=n+(n===1?' pregunta':' preguntas'); };

window.admEntReset=function(){
  ['aeId','aeTitulo','aeEntradilla','aeQA','aeFecha','aeCred','aePublishAt'].forEach(function(id){ $(id).value=''; });
  $('aeProf').value=''; $('aeFormato').value='escrita'; $('aeStatus').value='draft'; admSetImg('ae',''); admEntQACount();
  $('admEntFormT').textContent='Nueva entrevista';
};
window.admEntEdit=function(id){
  var x=ENTS.filter(function(y){return y.id===id;})[0]; if(!x) return;
  $('aeId').value=x.id; $('aeProf').value=x.profesor_id||''; $('aeFormato').value=x.formato||'escrita';
  $('aeFecha').value=x.fecha||''; $('aeStatus').value=x.status||'draft'; $('aeTitulo').value=x.titulo||'';
  $('aeEntradilla').value=x.entradilla||''; $('aeQA').value=qaTexto(x.preguntas); $('aeCred').value=x.foto_credito||'';
  $('aePublishAt').value=x.publish_at?new Date(new Date(x.publish_at).getTime()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,16):'';
  admSetImg('ae', x.foto||''); admEntQACount();
  $('admEntFormT').textContent='Editar entrevista'; $('admEntFormCard').scrollIntoView({behavior:'smooth'});
};
window.admEntSave=async function(){
  var titulo=val('aeTitulo'); if(!titulo){ aviso('⚠️ Falta el titular','red'); return; }
  var qa=parseQA(val('aeQA'));
  var status=val('aeStatus'), prof=val('aeProf')?+val('aeProf'):null;
  if(status==='published' && !qa.length){ aviso('⚠️ Para publicar hacen falta preguntas y respuestas','red'); return; }
  var row={ titulo:titulo, entradilla:nulo(val('aeEntradilla')), formato:val('aeFormato')||'escrita', fecha:nulo(val('aeFecha')),
    profesor_id:prof, preguntas:qa, status:status, foto:nulo(val('aeFoto')), foto_credito:nulo(val('aeCred')),
    publish_at: val('aePublishAt') ? new Date(val('aePublishAt')).toISOString() : null, updated_at:new Date().toISOString() };
  var id=val('aeId');
  var r = id ? await db.from('entrevistas').update(row).eq('id',+id) : await db.from('entrevistas').insert([row]);
  if(r.error){ aviso('⚠️ '+falloTabla(r.error),'red'); return; }
  // Publicar una entrevista publica también la ficha de su profesor (ya ha aceptado)
  if(status==='published' && prof){
    var p=PROFS.filter(function(x){return x.id===prof;})[0];
    if(p && !p.visible) await db.from('profesores').update({visible:true}).eq('id',prof);
  }
  aviso('✅ Entrevista guardada','gold'); admEntReset(); await admEntLoad(); refrescarPublico();
};
window.admEntDel=async function(id){
  if(!confirm('¿Eliminar esta entrevista? No se puede deshacer.')) return;
  var r=await db.from('entrevistas').delete().eq('id',id);
  if(r.error){ aviso('⚠️ '+falloTabla(r.error),'red'); return; }
  aviso('Entrevista eliminada',''); await admEntLoad(); refrescarPublico();
};

/* Profesores */
window.admProfReset=function(){
  ['apId','apNombre','apCargo','apUni','apArea','apBio','apWeb','apCred'].forEach(function(id){ $(id).value=''; });
  $('apOrden').value='0'; $('apVisible').checked=false; admSetImg('ap',''); $('admProfFormT').textContent='Nuevo profesor o experto';
};
window.admProfEdit=function(id){
  var p=PROFS.filter(function(x){return x.id===id;})[0]; if(!p) return;
  $('apId').value=p.id; $('apNombre').value=p.nombre||''; $('apCargo').value=p.cargo||''; $('apUni').value=p.universidad||'';
  $('apArea').value=p.area||''; $('apBio').value=p.bio||''; $('apWeb').value=p.web||''; $('apCred').value=p.foto_credito||'';
  $('apOrden').value=p.orden||0; $('apVisible').checked=!!p.visible; admSetImg('ap',p.foto||'');
  $('admProfFormT').textContent='Editar ficha'; $('apNombre').scrollIntoView({behavior:'smooth',block:'center'});
};
window.admProfSave=async function(){
  var nombre=val('apNombre'); if(!nombre){ aviso('⚠️ Falta el nombre','red'); return; }
  var row={ nombre:nombre, cargo:nulo(val('apCargo')), universidad:nulo(val('apUni')), area:nulo(val('apArea')), bio:nulo(val('apBio')),
    web:nulo(val('apWeb')), foto:nulo(val('apFoto')), foto_credito:nulo(val('apCred')), orden:+val('apOrden')||0, visible:$('apVisible').checked };
  var id=val('apId');
  var r = id ? await db.from('profesores').update(row).eq('id',+id) : await db.from('profesores').insert([row]);
  if(r.error){ aviso('⚠️ '+falloTabla(r.error),'red'); return; }
  aviso('✅ Ficha guardada','gold'); admProfReset(); await admEntLoad(); refrescarPublico();
};
window.admProfDel=async function(id){
  if(!confirm('¿Eliminar esta ficha y sus artículos leídos? Sus entrevistas se quedan, sin profesor.')) return;
  var r=await db.from('profesores').delete().eq('id',id);
  if(r.error){ aviso('⚠️ '+falloTabla(r.error),'red'); return; }
  await admEntLoad(); refrescarPublico();
};

/* Artículos leídos */
window.admLecReset=function(){ ['alId','alTitulo','alPub','alAnio','alUrl','alNota'].forEach(function(id){ $(id).value=''; }); $('admLecFormT').textContent='Nuevo artículo leído'; };
window.admLecEdit=function(id){
  var l=LECS.filter(function(x){return x.id===id;})[0]; if(!l) return;
  $('alId').value=l.id; $('alProf').value=l.profesor_id; $('alTitulo').value=l.titulo||''; $('alPub').value=l.publicacion||'';
  $('alAnio').value=l.anio||''; $('alUrl').value=l.url||''; $('alNota').value=l.nota||'';
  $('admLecFormT').textContent='Editar artículo leído'; $('alTitulo').scrollIntoView({behavior:'smooth',block:'center'});
};
window.admLecSave=async function(){
  var titulo=val('alTitulo'), prof=val('alProf');
  if(!prof){ aviso('⚠️ Crea antes la ficha del profesor','red'); return; }
  if(!titulo){ aviso('⚠️ Falta el título','red'); return; }
  var row={ profesor_id:+prof, titulo:titulo, publicacion:nulo(val('alPub')), anio:val('alAnio')?+val('alAnio'):null, url:nulo(val('alUrl')), nota:nulo(val('alNota')) };
  var id=val('alId');
  var r = id ? await db.from('profesor_lecturas').update(row).eq('id',+id) : await db.from('profesor_lecturas').insert([row]);
  if(r.error){ aviso('⚠️ '+falloTabla(r.error),'red'); return; }
  aviso('✅ Artículo guardado','gold'); admLecReset(); await admEntLoad(); refrescarPublico();
};
window.admLecDel=async function(id){
  if(!confirm('¿Eliminar este artículo leído?')) return;
  var r=await db.from('profesor_lecturas').delete().eq('id',id);
  if(r.error){ aviso('⚠️ '+falloTabla(r.error),'red'); return; }
  await admEntLoad(); refrescarPublico();
};

/* ════════ IA · REFLEXIONES PERSONALES ════════ */
var RXS=[];
window.admIaLoad=async function(){
  var r=await db.from('ia_reflexiones').select('*').order('fecha',{ascending:false,nullsFirst:false}).order('id',{ascending:false});
  if(r.error){ $('admRxList').innerHTML='<p class="adm-muted">'+e(falloTabla(r.error))+'</p>'; return; }
  RXS=r.data||[];
  $('admRxList').innerHTML = RXS.length ? RXS.map(function(x){
    return fila(e(x.titulo)+' '+estado(x.status), e(x.video_url||'Sin enlace')+(x.fecha?' · '+e(x.fecha):''), x.id, 'admRxEdit', 'admRxDel');
  }).join('') : '<p class="adm-muted">Todavía no hay vídeos. Mientras no se publique ninguno, la sección muestra «Próximamente».</p>';
};
window.admRxReset=function(){ ['arId','arTitulo','arDesc','arUrl','arFecha'].forEach(function(id){ $(id).value=''; }); $('arStatus').value='draft'; admSetImg('ar',''); $('admRxFormT').textContent='Nueva reflexión personal (vídeo)'; };
window.admRxEdit=function(id){
  var x=RXS.filter(function(y){return y.id===id;})[0]; if(!x) return;
  $('arId').value=x.id; $('arTitulo').value=x.titulo||''; $('arDesc').value=x.descripcion||''; $('arUrl').value=x.video_url||'';
  $('arFecha').value=x.fecha||''; $('arStatus').value=x.status||'draft'; admSetImg('ar',x.portada||'');
  $('admRxFormT').textContent='Editar reflexión personal'; $('arTitulo').scrollIntoView({behavior:'smooth',block:'center'});
};
window.admRxSave=async function(){
  var titulo=val('arTitulo'); if(!titulo){ aviso('⚠️ Falta el título','red'); return; }
  var row={ titulo:titulo, descripcion:nulo(val('arDesc')), video_url:nulo(val('arUrl')), fecha:nulo(val('arFecha')), status:val('arStatus')||'draft', portada:nulo(val('arFoto')) };
  var id=val('arId');
  var r = id ? await db.from('ia_reflexiones').update(row).eq('id',+id) : await db.from('ia_reflexiones').insert([row]);
  if(r.error){ aviso('⚠️ '+falloTabla(r.error),'red'); return; }
  aviso('✅ Vídeo guardado','gold'); admRxReset(); await admIaLoad(); if(window.iaReloadReflex) iaReloadReflex();
};
window.admRxDel=async function(id){
  if(!confirm('¿Eliminar este vídeo de la sección?')) return;
  var r=await db.from('ia_reflexiones').delete().eq('id',id);
  if(r.error){ aviso('⚠️ '+falloTabla(r.error),'red'); return; }
  await admIaLoad(); if(window.iaReloadReflex) iaReloadReflex();
};
})();
