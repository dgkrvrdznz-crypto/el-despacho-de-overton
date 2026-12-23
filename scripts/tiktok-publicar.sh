#!/usr/bin/env bash
# Publica en TikTok (cuenta @eldespachodeoverton, conectada en Buffer) los Reels cuyos ids se pasan como argumentos.
# Uso: BUFFER_TOKEN=… scripts/tiktok-publicar.sh [--borrador] <id> [<id> …]
#   El vídeo es reels/publicar/<id>.mp4 y el texto sale de reels/casos/<id>/caso.json → "pie".
#   --borrador deja el vídeo como borrador en Buffer, sin publicarlo (para pruebas).
# Buffer es una herramienta aprobada por TikTok; la API propia de TikTok solo deja publicar en privado.
set -euo pipefail
: "${BUFFER_TOKEN:?Falta el secreto BUFFER_TOKEN}"
BORRADOR=false; [ "${1:-}" = "--borrador" ] && { BORRADOR=true; shift; }
[ $# -gt 0 ] || { echo "No hay vídeos que publicar en TikTok."; exit 0; }

gql() { curl -sS https://api.buffer.com -H "Authorization: Bearer $BUFFER_TOKEN" -H 'Content-Type: application/json' -d "$1"; }

ORG=$(gql '{"query":"{ account { organizations { id } } }"}' | jq -r '.data.account.organizations[0].id // empty')
[ -n "$ORG" ] || { echo "Buffer no acepta la clave BUFFER_TOKEN"; exit 1; }
CANAL=$(gql "$(jq -nc --arg o "$ORG" '{query:"query($o:OrganizationId!){ channels(input:{organizationId:$o}){ id service isDisconnected } }",variables:{o:$o}}')" \
        | jq -r '[.data.channels[] | select(.service=="tiktok" and (.isDisconnected|not))][0].id // empty')
[ -n "$CANAL" ] || { echo "No hay ninguna cuenta de TikTok conectada en Buffer (o se ha desconectado)"; exit 1; }

FALLOS=0
for ID in "$@"; do
  VID="reels/publicar/$ID.mp4"; CASO="reels/casos/$ID/caso.json"
  if [ ! -f "$VID" ] || [ ! -f "$CASO" ]; then echo "Falta $VID o $CASO"; FALLOS=$((FALLOS+1)); continue; fi
  # En TikTok no hay enlace en el perfil hasta tener 1.000 seguidores: se quita esa coletilla del pie de Instagram
  TEXTO=$(jq -r '.pie' "$CASO" | sed 's/ (enlace en el perfil)//')
  TAM=$(stat -c %s "$VID")
  echo "== $ID · $TAM bytes · subiendo el vídeo a Buffer"
  META="filename $(printf '%s' "$ID.mp4" | base64 -w0),organizationId $(printf '%s' "$ORG" | base64 -w0)"
  R=$(curl -sS -X POST https://uploads.buffer.com/uploads -H "Authorization: Bearer $BUFFER_TOKEN" \
        -H 'Tus-Resumable: 1.0.0' -H 'Content-Type: application/offset+octet-stream' \
        -H "Upload-Length: $TAM" -H "Upload-Metadata: $META" --data-binary "@$VID")
  echo "Respuesta de la subida: $(echo "$R" | head -c 600)"
  ASSET=$(echo "$R" | jq -r '.id // .asset.id // .data.id // empty' 2>/dev/null || true)
  [ -n "$ASSET" ] || { echo "Buffer no devolvió el vídeo subido"; FALLOS=$((FALLOS+1)); continue; }

  ENTRADA=$(jq -nc --arg c "$CANAL" --arg t "$TEXTO" --arg a "$ASSET" --argjson b "$BORRADOR" '{
      channelId:$c, text:$t, schedulingType:"automatic", mode:"shareNow", needsApproval:false,
      saveToDraft:$b, aiAssisted:true,
      assets:[{video:{id:$a, metadata:{thumbnailOffset:1500}}}],
      metadata:{tiktok:{isAiGenerated:true, isBrandedContent:false, isBrandOrganic:false}} }')
  Q='mutation($i:CreatePostInput!){ createPost(input:$i){ __typename ... on PostActionSuccess { post { id status } } ... on MutationError { message } } }'
  for INTENTO in 1 2 3 4 5 6; do
    P=$(gql "$(jq -nc --arg q "$Q" --argjson i "$ENTRADA" '{query:$q,variables:{i:$i}}')")
    echo "Buffer ($INTENTO): $P"
    echo "$P" | jq -e '.data.createPost.__typename=="PostActionSuccess"' >/dev/null && break
    # Si el vídeo aún se está procesando en Buffer, se espera y se reintenta
    echo "$P" | grep -qiE 'process|not ready|pending' || break
    sleep 20
  done
  if echo "$P" | jq -e '.data.createPost.__typename=="PostActionSuccess"' >/dev/null; then
    $BORRADOR && echo "Borrador creado en Buffer: $ID" || echo "Enviado a TikTok: $ID"
  else
    echo "No se pudo publicar $ID en TikTok"; FALLOS=$((FALLOS+1))
  fi
done
[ "$FALLOS" -eq 0 ]
