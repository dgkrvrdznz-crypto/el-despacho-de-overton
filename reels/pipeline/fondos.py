"""Fondos rotativos de los Reels (Bitan, 27-12-2026: «que no se usen los tres de siempre; que vayan rotando y se
elijan según el contexto del vídeo»).

  python3 pipeline/fondos.py sugerir <caso> [--escribir]   propone un fondo de la biblioteca para cada escena
  python3 pipeline/fondos.py control <caso>                 comprueba las reglas; sale con código 1 si alguna falla
  python3 pipeline/fondos.py registrar <caso>               apunta los fondos del Reel en biblioteca/fondos-usados.json

Un fondo de la biblioteca se pone en la escena de caso.json como "ambiente": {"tipo": ..., "fondo": "CONGRESO_LEONES"};
<Detras /> lo pinta en lugar del ambiente de siempre y los subtítulos y la marca siguen a ese fondo.
Catálogo (claves, oscuro/claro, con qué colores contrasta): biblioteca/fondos-catalogo.json
(regenerar con `node biblioteca/fondos-catalogo.mjs` al añadir fondos).

REGLAS (casos 35 a 89; los anteriores y las pruebas 90+ quedan fuera):
  1. Toda escena lleva fondo de la biblioteca, salvo el cierre y, como mucho, UNA escena con un fondo de siempre
     (azul noche, mesa de madera o gris con puntos, o sus versiones MARINO_REJILLA, MESA_MADERA, GRIS_CUADRICULA).
  2. Al menos 3 fondos distintos por Reel y nunca el mismo en dos escenas seguidas.
  3. Ninguno de los fondos de los 2 Reels anteriores (según fondos-usados.json).
  4. El fondo es oscuro si la escena está pensada para fondo oscuro (ambiente marino o fondo navy/carbon) y claro si no,
     para que el texto y las piezas de la escena se sigan leyendo.
"""
import json, re, sys, unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CAT = json.loads((RAIZ / 'biblioteca/fondos-catalogo.json').read_text())
USADOS_F = RAIZ / 'biblioteca/fondos-usados.json'
FINAL = {'outro', 'ref_cierre'}
OSCUROS_DE_SIEMPRE = {'navy', 'carbon'}
DESDE, HASTA = 35, 89


def norm(s):
    return re.sub(r'[^a-z0-9 ]', ' ', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())


def cargar(caso_id):
    p = RAIZ / 'casos' / caso_id / 'caso.json'
    return p, json.loads(p.read_text())


def usados():
    return json.loads(USADOS_F.read_text()) if USADOS_F.exists() else []


def recientes(caso_id, n=2):
    otros = [u for u in usados() if u['caso'] != caso_id]
    return {f for u in otros[-n:] for f in u['fondos']}


def escena_oscura(e):
    a = e.get('ambiente') or {}
    if a.get('tipo'):
        return a['tipo'] == 'marino'
    return e.get('fondo') in OSCUROS_DE_SIEMPRE


def tramos(caso):
    """Texto de la locución que corresponde a cada escena (desde su ancla hasta la siguiente)."""
    t = norm(caso.get('voz', {}).get('texto', '')); pos, desde = [], 0
    for e in caso['escenas']:
        k = t.find(norm(e['en']).strip(), desde)
        pos.append(k if k >= 0 else desde); desde = max(desde, pos[-1] + 1)
    return [t[a:b] for a, b in zip(pos, pos[1:] + [len(t)])]


def puntos(fid, trozo, todo):
    c = CAT[fid]; s = 0.0
    for cl in c['claves']:
        n = norm(cl).strip()
        if len(n) < 3 or n in ('neutro', 'registro', 'mesa'):
            continue
        if re.search(r'\b' + re.escape(n), trozo): s += 3
        elif re.search(r'\b' + re.escape(n), todo): s += 1
    # palabras largas del nombre y de la función del fondo («Sentencias del TJUE», «Votaciones del Congreso»…)
    for w in set(norm(c['nombre'] + ' ' + c['funcion'].split('Contrasta')[0]).split()):
        if len(w) >= 6 and re.search(r'\b' + re.escape(w[:-1]), trozo): s += 1
    return s


def sugerir(caso_id, escribir=False):
    p, caso = cargar(caso_id); todo = norm(json.dumps(caso.get('voz', {}).get('texto', '')) + ' ' + caso.get('gancho_pantalla', ''))
    veto = recientes(caso_id); puestos, prev = [], None
    semilla = sum(map(ord, caso_id))
    for i, (e, trozo) in enumerate(zip(caso['escenas'], tramos(caso))):
        if e['tipo'] in FINAL:
            print(f'{i:2d} {e["tipo"]:16s} (cierre: sin fondo)'); prev = None; continue
        osc = escena_oscura(e)
        cand = [f for f, c in CAT.items() if c['oscuro'] == osc and not c['de_siempre'] and f not in veto and f != prev]
        # lo que encaja con el tema primero; entre empates, los que aún no salen en este Reel y un orden que cambia con cada caso
        cand.sort(key=lambda f: (-puntos(f, trozo, todo), f in puestos, (sum(map(ord, f)) * 31 + semilla) % 997))
        top = cand[:3]; elegido = top[0]
        print(f'{i:2d} {e["tipo"]:16s} {"oscuro" if osc else "claro "}  → {elegido:24s} (otras: {", ".join(top[1:])})  «{trozo[:60].strip()}»')
        puestos.append(elegido); prev = elegido
        if escribir:
            a = e.setdefault('ambiente', {'tipo': 'marino' if osc else 'gris'}); a['fondo'] = elegido
    if escribir:
        p.write_text(json.dumps(caso, ensure_ascii=False, indent=1) + '\n'); print(f'Escrito en {p.relative_to(RAIZ)}')
    return puestos


def control(caso_id):
    _, caso = cargar(caso_id)
    m = re.match(r'(\d+)', caso_id)
    if not m or not (DESDE <= int(m.group(1)) <= HASTA):
        print(f'FONDOS: {caso_id} queda fuera del control (solo casos {DESDE}-{HASTA})'); return True
    fallos, lista, prev, siempre = [], [], None, 0
    veto = recientes(caso_id)
    for i, e in enumerate(caso['escenas']):
        if e['tipo'] in FINAL:
            prev = None; continue
        f = (e.get('ambiente') or {}).get('fondo')
        if not f:
            siempre += 1; prev = 'DE_SIEMPRE'; continue
        if f not in CAT:
            fallos.append(f'escena {i}: el fondo {f} no existe'); continue
        if CAT[f]['de_siempre']: siempre += 1
        if f == prev: fallos.append(f'escena {i}: {f} repite el fondo de la escena anterior')
        if f in veto: fallos.append(f'escena {i}: {f} ya salió en uno de los 2 Reels anteriores')
        if CAT[f]['oscuro'] != escena_oscura(e):
            fallos.append(f'escena {i}: {f} es {"oscuro" if CAT[f]["oscuro"] else "claro"} y la escena está pensada para fondo {"oscuro" if escena_oscura(e) else "claro"}')
        lista.append(f); prev = f
    if siempre > 1: fallos.append(f'{siempre} escenas con los fondos de siempre (máximo 1)')
    if len(set(lista)) < 3: fallos.append(f'solo {len(set(lista))} fondos distintos de la biblioteca (mínimo 3)')
    for x in fallos: print('MAL', x)
    print(f'FONDOS: {"todo bien" if not fallos else str(len(fallos)) + " fallos"} · {len(set(lista))} distintos: {", ".join(dict.fromkeys(lista))}')
    if fallos: print('Arreglo rápido: python3 pipeline/fondos.py sugerir', caso_id, '--escribir')
    return not fallos


def registrar(caso_id):
    _, caso = cargar(caso_id)
    fs = list(dict.fromkeys((e.get('ambiente') or {}).get('fondo') for e in caso['escenas'] if (e.get('ambiente') or {}).get('fondo')))
    u = [x for x in usados() if x['caso'] != caso_id] + [{'caso': caso_id, 'fondos': fs}]
    USADOS_F.write_text(json.dumps(u, ensure_ascii=False, indent=1) + '\n'); print(f'Registrado {caso_id}: {", ".join(fs) or "(ninguno)"}')


if __name__ == '__main__':
    if len(sys.argv) < 3 or sys.argv[1] not in ('sugerir', 'control', 'registrar'):
        print(__doc__); sys.exit(2)
    orden, cid = sys.argv[1], sys.argv[2]
    if orden == 'sugerir': sugerir(cid, '--escribir' in sys.argv)
    elif orden == 'control': sys.exit(0 if control(cid) else 1)
    else: registrar(cid)
