// Norma de Bitan (23-12): contestar a todas las personas que comenten o respondan a un comentario nuestro.
// Dos modos:
//   node scripts/instagram-comentarios.mjs leer
//     Lee los comentarios de las últimas publicaciones y escribe comentarios-pendientes.json con los
//     hilos donde alguien ha escrito después de nuestra última respuesta (o donde no hemos respondido nunca).
//   node scripts/instagram-comentarios.mjs responder redes/respuestas/<archivo>.json
//     Publica las respuestas del archivo: {"respuestas":[{"comentario":"<id del comentario>","texto":"…"}]}
//     Con "simular": true solo dice qué haría. Nunca responde dos veces: si en el hilo ya hay una respuesta
//     nuestra posterior a ese comentario, lo salta.
//     Instagram solo admite respuestas a comentarios de primer nivel: si el id es de una respuesta,
//     se responde en su hilo (el texto debería empezar por @usuario).
// Necesita IG_TOKEN (con instagram_manage_comments) e IG_USER_ID.
import fs from 'node:fs';

const { IG_TOKEN, IG_USER_ID } = process.env;
if (!IG_TOKEN || !IG_USER_ID) { console.error('Faltan IG_TOKEN o IG_USER_ID'); process.exit(1); }
const API = 'https://graph.facebook.com/v23.0';
const llamar = async (metodo, ruta, params = {}) => {
  const q = new URLSearchParams({ ...params, access_token: IG_TOKEN });
  const r = metodo === 'GET'
    ? await fetch(`${API}/${ruta}?${q}`)
    : await fetch(`${API}/${ruta}`, { method: 'POST', body: q });
  const j = await r.json();
  if (j.error) throw new Error(`${ruta}: ${j.error.message} (código ${j.error.code})`);
  return j;
};

const [modo, archivo] = process.argv.slice(2);

if (modo === 'leer') {
  const cuenta = await llamar('GET', IG_USER_ID, { fields: 'username' });
  const yo = cuenta.username;
  const ignorar = new Set(fs.existsSync('redes/ignorar.json') ? JSON.parse(fs.readFileSync('redes/ignorar.json', 'utf8')) : []);
  const lista = await llamar('GET', `${IG_USER_ID}/media`, { fields: 'id,caption,permalink,timestamp,comments_count', limit: '40' });
  const pendientes = [];
  let leidos = 0;
  for (const m of lista.data || []) {
    if (!m.comments_count) continue;
    const c = await llamar('GET', `${m.id}/comments`, {
      fields: 'id,text,username,timestamp', limit: '50',
    });
    for (const top of c.data || []) {
      leidos++;
      // Las respuestas se piden aparte: el campo anidado «replies» puede venir incompleto (26-12 no traía la nuestra).
      const resp = await llamar('GET', `${top.id}/replies`, { fields: 'id,text,username,timestamp', limit: '100' });
      const hilo = [{ id: top.id, usuario: top.username, texto: top.text, fecha: top.timestamp },
        ...(resp.data || []).map((r) => ({ id: r.id, usuario: r.username, texto: r.text, fecha: r.timestamp }))]
        .sort((a, b) => a.fecha.localeCompare(b.fecha));
      let ultimaNuestra = -1;
      hilo.forEach((x, i) => { if (x.usuario === yo) ultimaNuestra = i; });
      const sinRespuesta = hilo.slice(ultimaNuestra + 1).filter((x) => x.usuario !== yo && !ignorar.has(x.id));
      if (!sinRespuesta.length) continue;
      pendientes.push({
        publicacion: { id: m.id, enlace: m.permalink, pie: (m.caption || '').split('\n')[0].slice(0, 160), pie_completo: m.caption || '' },
        responder_a: top.id, // hilo de primer nivel donde se publica; en «comentario» va el último de sin_respuesta
        hilo, sin_respuesta: sinRespuesta.map((x) => x.id),
      });
    }
  }
  const salida = { generado: new Date().toISOString(), cuenta: yo, comentarios_leidos: leidos, pendientes };
  fs.writeFileSync('comentarios-pendientes.json', JSON.stringify(salida, null, 2));
  console.log(`@${yo}: ${leidos} hilos leídos, ${pendientes.length} con algo por contestar`);
  // El artefacto a veces cae en un servidor que Claude no puede abrir: el log lleva todo lo necesario.
  const vistas = new Set();
  for (const p of pendientes) {
    if (!vistas.has(p.publicacion.id)) {
      vistas.add(p.publicacion.id);
      console.log(`# ${p.publicacion.enlace} · ${JSON.stringify(p.publicacion.pie_completo)}`);
    }
    const ult = p.hilo[p.hilo.length - 1];
    // El id que se pone en «comentario» al responder es el último sin respuesta, no el del primer nivel.
    console.log(`- ${p.sin_respuesta[p.sin_respuesta.length - 1]} · @${ult.usuario} · ${p.publicacion.enlace}`);
    console.log(`  hilo: ${JSON.stringify(p.hilo.map((x) => `@${x.usuario} ${x.fecha}: ${x.texto}`))}`);
  }
} else if (modo === 'responder') {
  if (!archivo) { console.error('Falta el archivo de respuestas'); process.exit(1); }
  const { respuestas = [], simular = false } = JSON.parse(fs.readFileSync(archivo, 'utf8'));
  const yo = (await llamar('GET', IG_USER_ID, { fields: 'username' })).username;
  let fallos = 0;
  for (const { comentario, texto } of respuestas) {
    if (!comentario || !texto?.trim()) { console.log(`Saltado (vacío): ${comentario}`); continue; }
    try {
      // Si el id es de una respuesta, se sube a su comentario de primer nivel.
      const info = await llamar('GET', comentario, { fields: 'timestamp,parent_id' });
      const destino = info.parent_id || comentario;
      // No repetir: si ya hay una respuesta nuestra en el hilo posterior a ese comentario, se salta.
      const hilo = await llamar('GET', `${destino}/replies`, { fields: 'id,username,timestamp', limit: '100' });
      const previa = (hilo.data || []).find((x) => x.username === yo && x.timestamp > info.timestamp);
      if (previa) {
        console.log(`Ya contestado, se salta: ${comentario} (comentario ${info.timestamp}, padre ${info.parent_id || '-'}; nuestra ${previa.id} ${previa.timestamp})`); continue;
      }
      if (simular) { console.log(`Simulación, se respondería: ${comentario}`); continue; }
      const r = await llamar('POST', `${destino}/replies`, { message: texto.trim() });
      console.log(`Respondido ${comentario} → ${r.id}`);
    } catch (e) { fallos++; console.error(`FALLO ${comentario}: ${e.message}`); }
  }
  if (fallos) process.exit(1);
} else {
  console.error('Uso: leer | responder <archivo>'); process.exit(1);
}
