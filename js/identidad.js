/* El Despacho de Overton · universo gráfico en la página (fase 2 en adelante)
   Ayudas pequeñas para poner símbolos del sprite y piezas compuestas en HTML.
   Las piezas no llevan letras: toda etiqueta es texto de la página (se traduce y se lee). */
(function(){
  var SPRITE = '/identidad/simbolos.svg';
  var LAMINAS = '/identidad/laminas.svg';
  function ico(id, cls, label){
    var hoja = /^(comercio|energia|migracion|sentencia|elecciones|diplomacia|economia|datos|hemiciclo|doble-mayoria|unanimidad|cartograma)$/.test(id) ? LAMINAS : SPRITE;
    return '<svg class="' + (cls || 'id-ico') + '"' + (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true" focusable="false"') + '><use href="' + hoja + '#id-' + id + '"/></svg>';
  }
  // Símbolo y color de cada tipo de análisis (plan v2, fase 3)
  var TIPO = {
    sentencia:     { simbolo: 'sala-de-vistas', sec: 'sentencias' },
    directiva:     { simbolo: 'diario-oficial', sec: 'directivas' },
    medioambiente: { simbolo: 'tratado',        sec: 'medioambiente' },
    opinion:       { simbolo: 'ponderacion',    sec: 'opinion' },
    otro:          { simbolo: 'biblioteca',     sec: 'otros' }
  };
  function tipo(t){ return TIPO[t] || TIPO.otro; }

  // Indicador Overton: seis grados en texto; el marco abarca el grado y sus vecinos, el punto marca el grado.
  var GRADOS = ['Impensable', 'Radical', 'Aceptable', 'Sensata', 'Popular', 'Política'];
  function indicador(n){
    n = parseInt(n, 10); if (!(n >= 1 && n <= 6)) return '';
    var a = Math.max(1, Math.min(4, n - 1));
    return '<div class="id-ovt" style="--a:' + a + ';--n:' + n + '">' +
      '<div class="id-ovt-eje" aria-hidden="true"><span class="id-ovt-marco"></span><span class="id-ovt-punto"></span></div>' +
      '<ol class="id-ovt-grados">' + GRADOS.map(function(g, i){ return '<li' + (i + 1 === n ? ' aria-current="true"' : '') + '>' + g + '</li>'; }).join('') + '</ol></div>';
  }
  // Cronología: [{fecha:'1962', texto:'…'}]. Texto escapado por quien llama.
  function cronologia(items, esc){
    if (!Array.isArray(items) || !items.length) return '';
    return '<ol class="id-crono">' + items.map(function(it){
      return '<li><span class="id-crono-f">' + esc(it.fecha || '') + '</span><span class="id-crono-t">' + esc(it.texto || '') + '</span></li>';
    }).join('') + '</ol>';
  }

  // Cabeceras de sección: símbolo (uno por cabecera), color de sección y, donde toca, fondo de cabecera.
  var SECCION = {
    sentencias:    { simbolo: 'sala-de-vistas', fondo: 'catastral' },
    directivas:    { simbolo: 'diario-oficial', fondo: 'papel-oficio' },
    medioambiente: { simbolo: 'tratado' },
    opinion:       { simbolo: 'ponderacion' },
    otros:         { simbolo: 'biblioteca' },
    glosario:      { simbolo: 'texto-glosado', fondo: 'papel-oficio' },
    noticias:      { simbolo: 'hemeroteca' },
    pregunta:      { simbolo: 'voto' }
  };
  function cabecera(head, sec){
    if (!head) return;
    var d = SECCION[sec];
    var slot = head.querySelector(':scope > .sec-simb');
    head.classList.remove('id-fondo--catastral', 'id-fondo--papel-oficio', 'sec-id');
    head.removeAttribute('data-sec');
    if (!d) { if (slot) slot.remove(); return; }
    if (!slot) { slot = document.createElement('div'); slot.className = 'sec-simb'; head.insertBefore(slot, head.firstChild); }
    slot.innerHTML = ico(d.simbolo, 'id-simbolo');
    head.classList.add('sec-id');
    head.dataset.sec = sec;
    if (d.fondo) head.classList.add('id-fondo--' + d.fondo);
  }
  function seccion(view){
    cabecera(document.querySelector('#view-blog .sec-head'), view);
    cabecera(document.querySelector('#view-glosario .sec-head'), 'glosario');
    cabecera(document.querySelector('#view-noticias .sec-head'), 'noticias');
    var dq = document.querySelector('#view-pregunta .dq-wrap');
    if (dq && !dq.querySelector(':scope > .sec-simb')) dq.insertAdjacentHTML('afterbegin', '<div class="sec-simb dq-simb">' + ico('voto', 'id-simbolo') + '</div>');
  }

  // Glosario: solo los conceptos que tienen una pieza que los represente de verdad
  var CONCEPTOS = [
    [/^Parlamento Europeo$/i, 'hemiciclo'],
    [/^Consejo de la Uni[oó]n Europea$/i, 'doble-mayoria'],
    [/^Consejo Europeo$/i, 'unanimidad'],
    [/Tribunal de Justicia/i, 'sala-de-vistas'],
    [/^Tratado d/i, 'tratado'],
    [/primac[ií]a/i, 'piramide-normativa'],
    [/prejudicial/i, 'dialogo-prejudicial'],
    [/derechos fundamentales|^Carta de los Derechos/i, 'esfera-protegida'],
    [/Diario Oficial/i, 'diario-oficial'],
    [/separaci[oó]n de poderes|Estado de Derecho/i, 'tres-poderes'],
    [/proporcionalidad/i, 'ponderacion'],
    [/procedimiento legislativo/i, 'procedimiento']
  ];
  function concepto(term){
    for (var i = 0; i < CONCEPTOS.length; i++) if (CONCEPTOS[i][0].test(term || '')) return ico(CONCEPTOS[i][1], 'glos-simb');
    return '';
  }
  window.IDT = { ico: ico, tipo: tipo, indicador: indicador, cronologia: cronologia, seccion: seccion, concepto: concepto, GRADOS: GRADOS };
})();
