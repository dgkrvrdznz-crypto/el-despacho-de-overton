/* Tema y país de un titular, por palabras clave (español, inglés y francés).
   Lo usan la página (js/noticias.js) y el script que actualiza noticias.json (scripts/noticias.mjs).
   Si no hay coincidencia clara, no se pone lámina ni país: mejor nada que una etiqueta equivocada. */
(function(g){
  var TEMAS = [
    ['sentencia',  /\b(sentencias?|abogad[oa] general|tribunal general|tribunal de justicia|court of justice|general court|cjeu|ecj|judgments?|rulings?|arr[eê]t)\b/i],
    ['elecciones', /\b(elecciones|electoral|elections?|élections?|referend(um|o|ums)|réf[ée]rendum|snap polls?|ballot|comicios)\b/i],
    ['migracion',  /\b((in|e|im)?migra(ci[oó]n|ciones|tion|tions|tory|torias?|torios?|nts?|ntes?)|asylum|asilo|asile|smuggl\w*|refugee\w*|refugiad\w*|frontex|border control)\b/i],
    ['comercio',   /\b(trade|tariffs?|aranceles?|mercosur|exports?|imports?|quotas?|cuotas?|customs|aduanas?|commerce|comercio)\b/i],
    ['energia',    /\b(energy|energ[ií]a|énergie|gas|electricity|electricidad|ets|carbon|carbono|climate|clima|emissions?|emisiones|renewables?|renovables?|nuclear)\b/i],
    ['diplomacia', /\b(sanctions?|sanciones|medidas restrictivas|summit|cumbre|sommet|envoy|g20|g7|nato|otan|diplomat\w*|kremlin|ambassador|embajador|secretary general|peace talks)\b/i],
    ['economia',   /\b(budget|presupuestos?|budget|ecb|bce|banknotes?|billetes|euro notes|digital euro|euro digital|inflation|inflaci[oó]n|banks?|banca|financial|financier\w*|fiscal|debt|deuda|chips?|industr\w*)\b/i],
    ['datos',      /\b(eurobar[oó]metro?|eurobarometer|survey|encuesta|sondage|statistics|estad[ií]sticas?|data|datos|artificial intelligence|inteligencia artificial)\b/i]
  ];
  // Solo Estados miembros (hay filete para cada uno). Nombre, gentilicio y variantes.
  var PAISES = [
    ['es', /\b(spain|spanish|españa|español(a|es)?|espagne|madrid)\b/i],
    ['fr', /\b(france|french|francia|franc[eé]s(a|es)?|française?|paris)\b/i],
    ['de', /\b(germany|german|alemania|alem[aá]n(a|es)?|allemagne|berl[ií]n)\b/i],
    ['it', /\b(italy|italian|italia|italian[oa]s?|italie|rome|roma)\b/i],
    ['nl', /\b(netherlands|dutch|pa[ií]ses bajos|neerland[eé]s(a|es)?|holland|pays-bas)\b/i],
    ['be', /\b(belgium|belgian|b[eé]lgica|belga|belgique)\b/i],
    ['ie', /\b(ireland|irish|irlanda|irland[eé]s|irlande)\b/i],
    ['at', /\b(austria|austrian|austriac[oa]|autriche)\b/i],
    ['pl', /\b(poland|polish|polonia|polac[oa]|pologne)\b/i],
    ['se', /\b(sweden|swedish|suecia|suec[oa]|su[eè]de)\b/i],
    ['dk', /\b(denmark|danish|dinamarca|dan[eé]s(a|es)?|danemark)\b/i],
    ['fi', /\b(finland|finnish|finlandia|finland[eé]s|finlande)\b/i],
    ['gr', /\b(greece|greek|grecia|grieg[oa]|gr[eè]ce)\b/i],
    ['lu', /\b(luxembourg|luxemburgo)\b/i],
    ['ee', /\b(estonia|estonian|estonie)\b/i],
    ['lv', /\b(latvia|latvian|letonia|lettonie)\b/i],
    ['lt', /\b(lithuania|lithuanian|lituania|lituanie)\b/i],
    ['hu', /\b(hungary|hungarian|hungr[ií]a|h[uú]ngar[oa]|hongrie)\b/i],
    ['bg', /\b(bulgaria|bulgarian|bulgarie)\b/i],
    ['ro', /\b(romania|romanian|ruman[ií]a|roumanie)\b/i],
    ['cz', /\b(czech|chequia|checa|tch[eè]que)\b/i],
    ['pt', /\b(portugal|portuguese|portugu[eé]s(a|es)?)\b/i],
    ['sk', /\b(slovakia|slovak|eslovaquia|slovaquie)\b/i],
    ['si', /\b(slovenia|slovenian|eslovenia|slov[eé]nie)\b/i],
    ['hr', /\b(croatia|croatian|croacia|croatie)\b/i],
    ['mt', /\b(malta|maltese|malte)\b/i],
    ['cy', /\b(cyprus|cypriot|chipre|chypre)\b/i]
  ];
  function primero(lista, t){ for (var i = 0; i < lista.length; i++) if (lista[i][1].test(t)) return lista[i][0]; return null; }
  g.NT_TEMAS = {
    tema: function(t){ return primero(TEMAS, (t || '').replace(/west bank/ig, '')); },
    pais: function(t){ return primero(PAISES, t || ''); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
