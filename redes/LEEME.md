# Respuestas a comentarios

Norma de Bitan (23-12-2026): contestar a todas las personas que comenten o respondan a un comentario nuestro, en Instagram y en TikTok.

- Instagram: el flujo «Instagram · comentarios» deja el artefacto `comentarios-pendientes`. Las respuestas se publican subiendo a una rama `claude/…` un archivo `redes/respuestas/AAAA-MM-DD-HHMM.json`:
  `{"respuestas":[{"comentario":"<id>","texto":"@usuario …"}]}`
- `redes/peticion.txt`: cambiarlo en una rama `claude/…` lanza una lectura al momento.
- `redes/ignorar.json`: ids de comentarios que no se contestan (spam, bots). Una lista de ids.
- TikTok: la API de Buffer no lee ni responde comentarios. Se contestan a mano desde Buffer (Community) o desde la app de TikTok.
