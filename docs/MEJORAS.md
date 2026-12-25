# Registro de mejoras

Norma de Bitan del 25-12-2026: mejora continua con autonomía. Cada cambio relevante se apunta aquí
con qué se hizo, por qué, qué problema resuelve, qué resultado se espera y cómo se comprobó.
Lo más reciente, arriba.

## 2026-12-25 · Ronda 1 (web)

### Índice de análisis en /analisis/
- **Qué:** `scripts/build-analisis.mjs` genera `analisis/index.html` con los 15 análisis por secciones
  (sentencias, legislación, IA, etc.), resumen, referencia y aviso de «con vídeo»; entra en el sitemap
  con datos estructurados `CollectionPage` + `ItemList`.
- **Por qué:** la dirección `/analisis/` daba **404** (comprobado en la web publicada en móvil y escritorio).
  Es la URL que cualquiera prueba al recortar un enlace y no existía ninguna página rastreable que
  enlazara todos los análisis: la portada los pinta con JavaScript.
- **Resultado esperado:** Google descubre y relaciona todos los análisis desde una sola página;
  el enlace «Todos los análisis» de /ig/ (bio de Instagram) lleva a un índice real.
- **Comprobado:** 15 enlaces, sin desbordamiento horizontal ni errores en 390 px (claro) y 1366 px (oscuro).

### «Sigue leyendo» al final de cada análisis
- **Qué:** tres análisis más (primero de la misma sección, después los más recientes) antes del cierre.
  El menú «Análisis» y la miga de pan llevan ahora a `/analisis/` (también en las fichas del glosario,
  que comparten plantilla).
- **Por qué:** quien llega desde Google o desde un Reel lee uno y no tiene adónde seguir; la página
  terminaba en «ábrelo en la web», que vuelve a la portada.
- **Resultado esperado:** más páginas por visita y más enlaces internos entre análisis. Medir con
  `page_views` (analítica propia): visitas a `/analisis/*` que vienen de otro `/analisis/*`.

### /archivo/ fuera de los buscadores
- **Qué:** `Disallow: /archivo/` en `robots.txt`.
- **Por qué:** GitHub Pages publica `archivo/README.md` como página («Archivo | el-despacho-de-overton»,
  con un error de JavaScript). Son copias antiguas que no deben aparecer en Google.

### Pendiente detectado en esta ronda (sin tocar todavía)
- Las páginas de sección (`/glosario/`, `/noticias/`…) son copias de `index.html` de 450 KB con
  5 `<h1>` cada una. A estudiar: una sola cabecera principal por página y aligerar la copia.
- `Noticias` se programa cada 3 días, pero GitHub lanza el cron con horas de retraso (16-12: 17:25;
  19-12: 12:33; 22-12: 14:23, cuando estaba previsto a las 06:23). No es grave para titulares.
