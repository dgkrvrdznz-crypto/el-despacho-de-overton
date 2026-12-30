// Norma de Bitan (23-12): contestar a todas las personas que comenten o respondan a un comentario nuestro.
// Dos modos:
//   node scripts/instagram-comentarios.mjs leer
//     Lee los comentarios de las últimas publicaciones y escribe comentarios-pendientes.json con los
//     hilos donde alguien ha escrito después de nuestra última respuesta (o donde no hemos respondido nunca).
//   node scripts/instagram-comentarios.mjs responder redes/respuestas/<archivo>.json
//     Publica las respuestas del archivo: {"respuestas":[{"comentario":"<id del comentario>","texto":"…"}]}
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
  // Votos del cierre «Del 1 al 6»: un voto por persona (vale el último), solo si el comentario es claramente un número del 1 al 6.
  const votos = [];
  const voto = (x) => { const n = (x || '').replace(/[1-6]️?⃣/gu, (e) => ` ${e[0]} `).match(/\d+([.,]\d+)?/g) || []; return n.length === 1 && /^[1-6]$/.test(n[0]) && (x || '').trim().length <= 120 ? +n[0] : 0; };
  for (const m of lista.data || []) {
    if (!m.comments_count) continue;
    const c = await llamar('GET', `${m.id}/comments`, {
      fields: 'id,text,username,timestamp,replies.limit(50){id,text,username,timestamp}', limit: '50',
    });
    const urna = new Map();
    let pag = c;
    for (let k = 0; k < 20; k++) {
      for (const x of pag.data || []) { const v = x.username !== yo && voto(x.text); if (v && (!urna.has(x.username) || urna.get(x.username).f < x.timestamp)) urna.set(x.username, { v, f: x.timestamp }); }
      const sig = pag.paging?.next && pag.paging?.cursors?.after; if (!sig) break;
      pag = await llamar('GET', `${m.id}/comments`, { fields: 'id,text,username,timestamp', limit: '50', after: sig });
    }
    if (/Del 1 al 6|del 1.{0,30}al 6/i.test(m.caption || '') && urna.size) votos.push({ enlace: m.permalink, fecha: m.timestamp, pie: (m.caption || '').split('\n')[0].slice(0, 90), total: urna.size, votos: [1, 2, 3, 4, 5, 6].map((n) => [...urna.values()].filter((q) => q.v === n).length) });
    for (const top of c.data || []) {
      leidos++;
      const hilo = [{ id: top.id, usuario: top.username, texto: top.text, fecha: top.timestamp },
        ...((top.replies?.data) || []).map((r) => ({ id: r.id, usuario: r.username, texto: r.text, fecha: r.timestamp }))]
        .sort((a, b) => a.fecha.localeCompare(b.fecha));
      let ultimaNuestra = -1;
      hilo.forEach((x, i) => { if (x.usuario === yo) ultimaNuestra = i; });
      const sinRespuesta = hilo.slice(ultimaNuestra + 1).filter((x) => x.usuario !== yo && !ignorar.has(x.id));
      if (!sinRespuesta.length) continue;
      pendientes.push({
        publicacion: { id: m.id, enlace: m.permalink, pie: (m.caption || '').split('\n')[0].slice(0, 160) },
        responder_a: top.id, // id al que se publica la respuesta (primer nivel)
        hilo, sin_respuesta: sinRespuesta.map((x) => x.id),
      });
    }
  }
  const salida = { generado: new Date().toISOString(), cuenta: yo, comentarios_leidos: leidos, votos, pendientes };
  fs.writeFileSync('comentarios-pendientes.json', JSON.stringify(salida, null, 2));
  console.log(`@${yo}: ${leidos} hilos leídos, ${pendientes.length} con algo por contestar`);
  for (const v of votos) console.log(`VOTOS ${v.total} · del 1 al 6: ${v.votos.join(' ')} · ${v.pie} · ${v.enlace}`);
  for (const p of pendientes) {
    const ult = p.hilo[p.hilo.length - 1];
    console.log(`- ${p.responder_a} · @${ult.usuario}: ${ult.texto.slice(0, 100)}`);
  }
} else if (modo === 'responder') {
  if (!archivo) { console.error('Falta el archivo de respuestas'); process.exit(1); }
  const { respuestas = [] } = JSON.parse(fs.readFileSync(archivo, 'utf8'));
  let fallos = 0;
  for (const { comentario, texto } of respuestas) {
    if (!comentario || !texto?.trim()) { console.log(`Saltado (vacío): ${comentario}`); continue; }
    try {
      // Si el id es de una respuesta, se sube a su comentario de primer nivel.
      let destino = comentario;
      try {
        const info = await llamar('GET', comentario, { fields: 'parent_id' });
        if (info.parent_id) destino = info.parent_id;
      } catch { /* sin parent_id: es de primer nivel */ }
      const r = await llamar('POST', `${destino}/replies`, { message: texto.trim() });
      console.log(`Respondido ${comentario} → ${r.id}`);
    } catch (e) { fallos++; console.error(`FALLO ${comentario}: ${e.message}`); }
  }
  if (fallos) process.exit(1);
} else {
  console.error('Uso: leer | responder <archivo>'); process.exit(1);
}
