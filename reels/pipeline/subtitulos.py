"""Subtítulos con cifras:  python3 pipeline/subtitulos.py <id>

La voz se escribe con números en letra para que se pronuncien bien («dos mil treinta y cinco»), pero en pantalla
se leen mejor en cifras («2035», «95 %», «363»). Lee public/<id>/palabras.json y añade "subs": las mismas palabras
con las cifras fundidas en una sola (con el tiempo de inicio de la primera y el final de la última) y la marca
"k" de palabra clave, calculada con caso.resaltar sobre el texto original (las frases enteras, no sueltas).
Las anclas de los planos ("en") siguen usando las palabras originales.
"""
import json, re, sys, unicodedata
from pathlib import Path
from text_to_num import alpha2digit

RAIZ = Path(__file__).resolve().parent.parent


def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    return ''.join(c for c in s if c.isalnum() and unicodedata.category(c) != 'Mn')


def main(cid):
    caso = json.loads((RAIZ / 'casos' / cid / 'caso.json').read_text())
    f = RAIZ / 'public' / cid / 'palabras.json'
    d = json.loads(f.read_text()); ps = d['palabras']
    W = [norm(p['w']) for p in ps]
    clave = set()
    for r in caso.get('resaltar', []):
        a = [x for x in (norm(t) for t in r.split()) if x]
        for k in range(len(W) - len(a) + 1):
            if W[k:k + len(a)] == a: clave.update(range(k, k + len(a)))
    subs, i = [], 0
    while i < len(ps):
        mejor = None
        for j in range(min(len(ps), i + 9), i, -1):  # el tramo más largo que se convierte en UNA cifra
            txt = ' '.join(p['w'] for p in ps[i:j])
            if j - i == 1 and re.fullmatch(r'(primer|segund|tercer|cuart|quint|sext|septim|octav|noven|decim)[oa]?s?', W[i]): continue  # los ordinales sueltos se quedan en letra
            if re.search(r'\b(cientos|miles|millares|decenas)\b', txt.lower()): continue  # «cientos de mujeres» es una cantidad vaga: nunca «100 de mujeres»
            cola = '…' if txt.endswith('…') else ''  # con puntos suspensivos pegados, «setenta y ocho…» salía «70 y 8…»
            out = alpha2digit(txt[:-1] if cola else txt, 'es') + cola
            if j - i > 1 and re.fullmatch(r'[¿¡]?\d[\d.,]*[.,:;!?…]?', out):
                mejor = (j, out); break
            if j - i == 1 and out != txt and re.search(r'\d', out):
                mejor = (j, out); break
        j, w = mejor if mejor else (i + 1, ps[i]['w'])
        subs.append({'w': w, 's': ps[i]['s'], 'e': ps[j - 1]['e'], 'k': any(x in clave for x in range(i, j))})
        i = j
    # «95 por ciento» / «100 por 100» → «95 %»
    k = 0
    while k + 2 < len(subs):
        a, b, c = subs[k], subs[k + 1], subs[k + 2]
        if re.fullmatch(r'\d+', a['w']) and norm(b['w']) == 'por' and re.fullmatch(r'(ciento|cien|100)[.,:;]?', c['w'].lower()):
            subs[k:k + 3] = [{'w': a['w'] + ' %' + c['w'][len(c['w'].rstrip('.,:;')):], 's': a['s'], 'e': c['e'], 'k': a['k'] or c['k']}]
        k += 1
    # 450000000 → «450 millones» (las cifras enormes se leen mal en dígitos)
    for x in subs:
        md = re.fullmatch(r'(\d+,\d)0{6}([.,:;]?)', x['w'])  # «cuatro coma seis millones» → «4,6 millones»
        if md: x['w'] = f'{md.group(1)} millones{md.group(2)}'
        m = re.fullmatch(r'(\d{7,})([.,:;]?)', x['w'])
        if m and int(m.group(1)) % 1_000_000 == 0:
            x['w'] = f"{int(m.group(1)) // 1_000_000} millones{m.group(2)}"
        m = re.fullmatch(r'(\d{5,6})([.,:;]?)', x['w'])  # 160000 → «160.000» (con cuatro cifras, sin punto)
        if m: x['w'] = f"{int(m.group(1)):,}".replace(',', '.') + m.group(2)
    d['subs'] = subs
    f.write_text(json.dumps(d, ensure_ascii=False))
    print(' '.join(s['w'] for s in subs if re.search(r'\d', s['w'])))


if __name__ == '__main__':
    main(sys.argv[1])
