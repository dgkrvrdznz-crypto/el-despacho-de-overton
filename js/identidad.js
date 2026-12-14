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
  window.IDT = { ico: ico, tipo: tipo, indicador: indicador, cronologia: cronologia, GRADOS: GRADOS };
})();
