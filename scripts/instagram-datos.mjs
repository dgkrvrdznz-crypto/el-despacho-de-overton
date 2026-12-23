// Plan de crecimiento (16-12): descarga las estadísticas de @eldespachodeoverton para el informe de los lunes.
// Necesita el permiso de estadísticas de Meta (instagram_manage_insights) en el token IG_TOKEN.
// Escribe datos-instagram.json (no se publica en la web: lo sube el workflow como artefacto).
// Uso: IG_TOKEN=… IG_USER_ID=… node scripts/instagram-datos.mjs
import fs from 'node:fs';

const { IG_TOKEN, IG_USER_ID } = process.env;
if (!IG_TOKEN || !IG_USER_ID) { console.error('Faltan IG_TOKEN o IG_USER_ID'); process.exit(1); }
const API = 'https://graph.facebook.com/v23.0';
const get = async (ruta, params = {}) => {
  const q = new URLSearchParams({ ...params, access_token: IG_TOKEN });
  const r = await fetch(`${API}/${ruta}?${q}`);
  const j = await r.json();
  if (j.error) throw new Error(`${ruta}: ${j.error.message}`);
  return j;
};
// Cada métrica se pide por separado: si Meta no admite una para un tipo de publicación, las demás siguen.
const METRICAS = {
  REELS: ['views', 'reach', 'saved', 'shares', 'likes', 'comments', 'total_interactions', 'ig_reels_avg_watch_time', 'ig_reels_video_view_total_time'],
  CAROUSEL_ALBUM: ['views', 'reach', 'saved', 'shares', 'likes', 'comments', 'total_interactions'],
  IMAGE: ['views', 'reach', 'saved', 'shares', 'likes', 'comments', 'total_interactions'],
};
const avisos = [];
// Estado del token (sin mostrarlo): permisos concedidos y caducidad. Solo lectura.
let token = null;
try {
  const permisos = (await get('me/permissions')).data?.filter(p => p.status === 'granted').map(p => p.permission) || [];
  const dbg = (await get('debug_token', { input_token: IG_TOKEN })).data || {};
  const fecha = t => (t ? new Date(t * 1000).toISOString() : 'no caduca');
  token = { permisos, tipo: dbg.type, valido: dbg.is_valid, caduca: fecha(dbg.expires_at), acceso_a_datos_caduca: fecha(dbg.data_access_expires_at) };
} catch (e) { avisos.push(`token: ${e.message}`); }
const cuenta = await get(IG_USER_ID, { fields: 'username,followers_count,follows_count,media_count' });
const lista = await get(`${IG_USER_ID}/media`, { fields: 'id,caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count', limit: '30' });
const publicaciones = [];
for (const m of lista.data || []) {
  const tipo = m.media_product_type === 'REELS' ? 'REELS' : m.media_type;
  const metricas = {};
  for (const met of METRICAS[tipo] || METRICAS.IMAGE) {
    try {
      const r = await get(`${m.id}/insights`, { metric: met });
      metricas[met] = r.data?.[0]?.values?.[0]?.value ?? r.data?.[0]?.total_value?.value ?? null;
    } catch (e) { avisos.push(`${m.id} ${met}: ${e.message}`); }
  }
  publicaciones.push({ id: m.id, tipo, fecha: m.timestamp, enlace: m.permalink, pie: (m.caption || '').split('\n')[0].slice(0, 120), me_gusta: m.like_count, comentarios: m.comments_count, metricas });
}
let diario = null;
try {
  const hasta = Math.floor(Date.now() / 1000), desde = hasta - 28 * 86400;
  diario = (await get(`${IG_USER_ID}/insights`, { metric: 'reach,follower_count', period: 'day', since: String(desde), until: String(hasta) })).data;
} catch (e) { avisos.push(`cuenta: ${e.message}`); }
const salida = { generado: new Date().toISOString(), token, cuenta, publicaciones, diario, avisos };
fs.writeFileSync('datos-instagram.json', JSON.stringify(salida, null, 2));
if (token) console.log(`Token: ${token.tipo}, válido=${token.valido}, caduca ${token.caduca}; permisos: ${token.permisos.join(', ')}`);
console.log(`Cuenta @${cuenta.username}: ${cuenta.followers_count} seguidores, ${publicaciones.length} publicaciones leídas, ${avisos.length} avisos`);
if (avisos.length) console.log(avisos.slice(0, 10).join('\n'));
