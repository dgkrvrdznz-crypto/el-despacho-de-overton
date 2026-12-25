// Control de centrado: mide en el navegador dónde caen las piezas y los textos de una escena (coordenadas 1080x1920).
// Lo usa `node render.mjs <id> --centrado`; en un render normal no hace nada.
// Pieza = dibujo de entre 200 y 1000 px de ancho en la franja útil. El decorado (más ancho que la pantalla o que se sale
// por un borde a propósito) no cuenta. Para excluir algo a mano: data-decorado.
export const mide = (raiz: HTMLElement) => {
  const marco = raiz.parentElement?.parentElement?.getBoundingClientRect(); if (!marco) return;
  const k = 1080 / marco.width; const cajas: { a: number; b: number; w: number; texto?: string }[] = [];
  const huecos: string[] = [];
  raiz.querySelectorAll<Element>('*').forEach((el) => {
    if (el.closest('[data-decorado]') || el.tagName === 'svg' || el.tagName === 'g') return;
    for (let n: Element | null = el; n && n !== raiz; n = n.parentElement) if (Number(getComputedStyle(n).opacity) < 0.3) return;
    const propio = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent?.trim());
    let r = el.getBoundingClientRect();
    if (propio && !(el instanceof SVGElement)) { const q = document.createRange(); q.selectNodeContents(el); r = q.getBoundingClientRect(); }
    const a = (r.left - marco.left) * k, b = (r.right - marco.left) * k, y0 = (r.top - marco.top) * k, y1 = (r.bottom - marco.top) * k, w = b - a, h = y1 - y0;
    if (w < 8 || h < 8) return;
    // un fondo ancho que no llega a los dos bordes deja un hueco
    if (w > 1080 && (a > 1 || b < 1079) && y1 > 0 && y0 < 1920) huecos.push(`${Math.round(a)}..${Math.round(b)}`);
    if (y1 < 460 || y0 > 1500) return;
    if (propio) cajas.push({ a, b, w, texto: el.textContent!.trim().slice(0, 28) });
    else if (w >= 200 && w <= 1000 && h >= 40 && a > -20 && b < 1100) cajas.push({ a, b, w });
  });
  if (!cajas.length && !huecos.length) return;
  const izq = Math.round(Math.min(...cajas.map((c) => c.a))), der = Math.round(Math.max(...cajas.map((c) => c.b)));
  const fuera = cajas.filter((c) => c.texto && (c.a < 60 || c.b > 1020)).map((c) => `${c.texto} (${Math.round(c.a)}..${Math.round(c.b)})`);
  console.log('CENTRADO ' + JSON.stringify({ izq, der, desvio: Math.round((izq + der) / 2 - 540), fuera, huecos }));
};
