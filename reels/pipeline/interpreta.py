"""Interpretación de la voz (dirección creativa de Bitan, 25-12-2026): tono por frase, énfasis, silencios y ritmo.

En caso.json, voz.frases[]:
  {"t": "Votó que sí. ‖{0.5} Y acogió a *cero*.", "tono": "ironia", "silencio": 0.4, "ritmo": 0.92}
  - tono     uno de TONOS (abajo). Gemini recibe cada bloque de frases con su propio estilo, todo en UNA llamada (un audio del cupo).
  - *palabra* énfasis: Gemini la recibe en mayúsculas; en pantalla no cambia, pero la cámara da un golpe corto.
  - ‖{0.5}   silencio exacto de 0,5 s en ese punto (‖ sin número es una coma: respiración corta).
  - silencio  silencio (s) DESPUÉS de la frase. Se limita el total que se oye: 0,5 s en las 3 más largas y 0,3 s en el resto (ver respira()).  - ritmo  0.85 (más lento) a 1.1 (más rápido).
  - <sigh>, <chuckle>, <gasp>, <pff>, <tsk>…  vocalizaciones reales de Gemini (siempre en inglés, con cuentagotas).
Los silencios y el ritmo se aplican DESPUÉS de generar la voz, así que se retocan sin gastar cupo:
  python3 pipeline/interpreta.py <id>      → vuelve a montar public/<id>/ desde voz-base.wav y palabras-base.json
Escribe en palabras.json, además de las palabras: tonos [{tono,s,e}], enfasis [s], silencios [{s,e}]. De ahí beben la
cámara, la luz y la música (src/explicador/animations/Interpretacion.tsx).
"""
import json, re, shutil, subprocess, sys, tempfile, wave
from pathlib import Path
import numpy as np

# Aire antes de la primera palabra (30-12-2026, Bitan: «la voz se atraganta un poco»): la voz empezaba en el instante 0 y el
# móvil se come la primera décima al abrir el vídeo («Puigdemont» se oía «Pins de Montes»). La imagen y la música sí empiezan en 0.
ENTRADA = 0.3
# Velocidad general (30-12-2026, Bitan: «los vídeos van demasiado rápidos […] deberíamos ralentizarlos un pelín»). La voz base ya viene
# acelerada x1,2: 1,0 la deja igual: es el ritmo definitivo (Bitan, 30-12 16:34, tras probar 0,92 y 0,98: «ponlos más rápidos, como estaban»). El objetivo es 214-228 palabras por minuto, contando las respiraciones; antes, 214-228.
# "general" en voz (caso.json) lo cambia en un vídeo concreto.
GENERAL = 1.0
RAIZ = Path(__file__).resolve().parent.parent
TONOS = {
    'neutro': '',
    'ironia': 'Aquí irónico y seco, frase afirmativa que cae al final, sin subir la entonación; deja caer la palabra clave con desgana.',
    'sarcasmo': 'Aquí sarcástico, afilado, con falsa admiración, sin exagerar.',
    'indignacion': 'Aquí indignado: firme, con más energía y golpes secos en las palabras clave.',
    'incredulidad': 'Aquí incrédulo, con vergüenza ajena, como quien no puede creer lo que está contando.',
    'sorpresa': 'Aquí sorprendido, la entonación sube en la revelación.',
    'gravedad': 'Aquí serio y sobrio, más grave y más despacio.',
    'expectacion': 'Aquí en voz baja y contenida, casi en confidencia, tono más grave.',
    'complicidad': 'Aquí cómplice y juguetón, con media sonrisa, como contándoselo a un amigo.',
    'contundencia': 'Aquí rotundo y tajante, frase cerrada hacia abajo.',
}
ETIQUETA = re.compile(r'<[a-z][a-z -]*>')
MARCA = re.compile(r'‖(?:\{([\d.]+)\})?')


def limpia(t):
    """Lo que se dice, sin marcas: para subtítulos, anclas y comparación con Whisper."""
    return re.sub(r'\s+', ' ', MARCA.sub(' ', ETIQUETA.sub(' ', t)).replace('*', '')).strip()


def para_gemini(t):
    t = re.sub(r'\*([^*]+)\*', lambda m: m.group(1).upper(), t)
    return re.sub(r'\s+([,.;:?!])', r'\1', re.sub(r'\s+', ' ', re.sub(r'([.,;:?!…])\s*‖(?:\{[\d.]+\})?', r'\1 ', t).replace('‖', ',')
                  if '{' not in t else re.sub(r'([.,;:?!…]?)\s*‖(?:\{[\d.]+\})?', lambda m: (m.group(1) or ',') + ' ', t))).strip()


def bloques(frases):
    """Frases seguidas con el mismo tono van en un solo bloque: menos cortes y más continuidad."""
    out = []
    for f in frases:
        tono = f.get('tono') or 'neutro'
        if tono not in TONOS: sys.exit(f'Tono desconocido: {tono}. Hay: {", ".join(TONOS)}')
        if out and out[-1][0] == tono: out[-1][1].append(f['t'])
        else: out.append((tono, [f['t']]))
    return [(t, ' '.join(para_gemini(x) for x in xs)) for t, xs in out]


def plan(frases):
    """Índices de palabra: tramos de tono, énfasis y cortes (silencio, ritmo)."""
    k = 0; tonos, enf, cortes, ritmos = [], [], {}, []
    for f in frases:
        ini = k; dentro = False
        for tok in MARCA.sub(lambda m: f' {m.group(0)} ', ETIQUETA.sub(' ', f['t'])).split():
            m = MARCA.fullmatch(tok)
            if m:
                if m.group(1): cortes[k] = cortes.get(k, 0) + float(m.group(1))
                continue
            if '*' in tok:
                if not dentro: enf.append(k)
                if tok.count('*') % 2: dentro = not dentro
            k += 1
        if k != ini + len(limpia(f['t']).split()): sys.exit(f'Marca pegada dentro de una palabra: «{f["t"]}»')
        if f.get('silencio'): cortes[k] = cortes.get(k, 0) + float(f['silencio'])
        if tonos and tonos[-1][0] == (f.get('tono') or 'neutro'): tonos[-1] = (tonos[-1][0], tonos[-1][1], k)
        else: tonos.append((f.get('tono') or 'neutro', ini, k))
        ritmos.append((min(1.1, max(0.85, float(f.get('ritmo') or 1))), ini, k))
    return tonos, enf, cortes, ritmos, k


def respira(cortes, n, fuertes=3):
    """Pausas naturales (Bitan, 26-12: «las pausas son rarillas»). Lo que se oye es la pausa pedida MÁS la que ya trae la voz,
    así que se limita el total: las tres más largas del guion, 0,5 s; el resto, 0,3 s. "pausas": "exactas" en voz lo anula."""
    top = sorted((k for k in cortes if 0 < k < n), key=lambda k: (-cortes[k], k))[:fuertes]
    return {k: 0.5 if k in top else 0.3 for k in cortes}


FIN_IDEA, FIN_FRASE, DENTRO = 0.17, 0.17, 0.07  # silencio, en segundos: entre ideas (cambio de frase del guion), tras . ? ! y dentro de una frase


def sin_pausas(y, ps, sr, ideas=()):
    """Bitan, 30-12-2026: «tienes que quitar los 3 puntos, las pausas esas que hace, que son rarísimas». Recorta TODOS los silencios
    entre palabras, también los que trae la voz, y mueve los tiempos (ps se modifica). Entre ideas deja una respiración corta y siempre
    igual, para que dé tiempo a entender (30-12-2026, tarde); si la voz trae menos, la añade. Devuelve el audio y los silencios."""
    m = np.abs(y).mean(1); v = int(0.01 * sr); mv = np.convolve(m, np.ones(v) / v, 'same'); umbral = 0.055 * np.percentile(m, 95)
    f = int(0.006 * sr); cortes = []
    for k in range(1, len(ps)):
        a, b = int((ps[k - 1]['s'] + 0.4 * (ps[k - 1]['e'] - ps[k - 1]['s'])) * sr), int(min(ps[k]['s'] + 0.12, ps[k]['e']) * sr)
        callado = np.flatnonzero(mv[a:b] < umbral)
        if not len(callado): continue
        tramos = np.split(callado, np.flatnonzero(np.diff(callado) > int(0.012 * sr)) + 1)  # un ruidito de respiración no parte el silencio
        q = max(tramos, key=len); h0, h1 = a + int(q[0]), a + int(q[-1])
        # los finales de palabra suaves («página», «Generalitat») suenan por debajo del umbral: no se cortan (30-12-2026)
        viejo = h1 - h0; flojo = 0.3 * umbral; cola = np.flatnonzero(mv[h0:min(h1, h0 + int(0.12 * sr))] >= flojo); h0 += int(cola[-1]) if len(cola) else 0
        ini = np.flatnonzero(mv[max(h0, h1 - int(0.05 * sr)):h1] >= flojo); h1 = max(h0, h1 - int(0.05 * sr)) + int(ini[0]) if len(ini) else h1
        tope = FIN_IDEA if k in ideas else FIN_FRASE if ps[k - 1]['w'].rstrip('»"”')[-1:] in '.?!…' else DENTRO
        tope = max(0.03, tope - (viejo - (h1 - h0)) / sr)  # lo que se respeta de la palabra cuenta como pausa: el ritmo no cambia
        if (h1 - h0) / sr > tope + 0.02: r = int(tope * sr); cortes.append((h0 + int(r * 0.6), h1 - (r - int(r * 0.6)), 0))
        elif tope > DENTRO and (h1 - h0) / sr < tope - 0.02: c = (h0 + h1) // 2; cortes.append((c, c, int(tope * sr) - (h1 - h0)))
    out, ult = [], 0
    for a, b, mas in cortes:
        s = y[ult:a].copy(); g = np.linspace(0, 1, f)[:, None]
        if ult and len(s) > 2 * f: s[:f] *= g
        if len(s) > 2 * f: s[-f:] *= g[::-1]
        out.append(s); ult = b
        if mas: out.append(np.zeros((mas, y.shape[1]), y.dtype))
    s = y[ult:].copy()
    if ult: s[:f] *= np.linspace(0, 1, f)[:, None]
    out.append(s)
    def mueve(t):
        x = t * sr; return round((x - sum(min(x, b) - a - mas for a, b, mas in cortes if x > a)) / sr, 3)
    for p in ps: p['s'], p['e'] = mueve(p['s']), mueve(p['e'])
    return np.concatenate(out), []


def monta(frases, wav, datos, salida, exactas=False, general=GENERAL):
    """Aplica silencios y ritmo al audio y mueve los tiempos. Devuelve el diccionario de palabras.json."""
    tonos, enf, cortes, ritmos, n = plan(frases); ps = [dict(p) for p in datos['palabras']]
    tope = {} if exactas else respira(cortes, n)
    ritmos = [(max(0.82, r * general), i, f) for r, i, f in ritmos]
    if n != len(ps): sys.exit(f'El guion tiene {n} palabras y la voz {len(ps)}: la voz es de otra versión del guion.')
    with wave.open(str(wav)) as w:
        par = w.getparams(); x = np.frombuffer(w.readframes(-1), np.int16).reshape(-1, par.nchannels)
    sr = par.framerate; m = np.abs(x.astype(np.float32)).mean(1)
    def corte(k):  # punto más callado entre la palabra k-1 y la k
        if k <= 0: return 0
        if k >= len(ps): return len(x)
        a, b = int((ps[k - 1]['e'] - 0.06) * sr), int((ps[k]['s'] + 0.06) * sr); v = int(0.02 * sr)
        if b - a < 2 * v: a, b = a - v, b + v
        a, b = max(0, a), min(len(x), b); e = np.convolve(m[a:b], np.ones(v) / v, 'valid')
        return a + int(e.argmin()) + v // 2
    umbral = 0.04 * np.percentile(m, 95); mv = np.convolve(m, np.ones(int(0.01 * sr)) / int(0.01 * sr), 'same')
    def hueco(c):  # silencio que ya trae la voz alrededor del corte (en muestras)
        a = b = min(c, len(mv) - 1)
        while a > 0 and mv[a - 1] < umbral: a -= 1
        while b < len(mv) - 1 and mv[b + 1] < umbral: b += 1
        return a, b
    puntos = sorted({0, len(ps), *cortes, *(i for r, i, _ in ritmos if i), *(f for r, _, f in ritmos)})
    # solo se corta donde cambia algo
    rit = lambda k: next((r for r, i, f in ritmos if i <= k < f), 1)
    puntos = [k for k in puntos if k in (0, len(ps)) or k in cortes or rit(k) != rit(k - 1)]
    m0 = np.convolve(m[:int(0.4 * sr)], np.ones(int(0.01 * sr)) / int(0.01 * sr), 'same'); chasquido = 0
    bajo = np.flatnonzero(m0[:int(0.05 * sr)] < 0.012 * np.percentile(m, 95))  # chasquido suelto antes de la voz: se quita
    if len(bajo): chasquido = int(bajo[-1])
    x = x.copy(); x[:chasquido] = 0
    h0 = int(ENTRADA * sr); out, sil, t = [np.zeros((h0, par.nchannels), np.float32)], [], h0 / sr; ultimo = 0; f10 = int(0.008 * sr)
    for a, b in zip(puntos, puntos[1:]):
        fin = max(ultimo, corte(b)); sigue = fin; pausa = cortes.get(b, 0)
        if b in tope and 0 < b < len(ps):
            h0, h1 = hueco(fin); q = (h1 - h0) / sr; pausa = min(pausa, max(0, tope[b] - q))
            if q > tope[b]: quita = int((q - tope[b]) * sr / 2); mitad = (h0 + h1) // 2; fin, sigue = max(ultimo, mitad - quita), mitad + quita
        s = x[ultimo:fin].astype(np.float32); r = rit(a)
        if r != 1 and len(s):
            with tempfile.TemporaryDirectory() as d:
                e0, s0 = f'{d}/a.wav', f'{d}/b.wav'
                with wave.open(e0, 'wb') as w: w.setparams(par); w.writeframes(s.astype('<i2').tobytes())
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', e0, '-af', f'atempo={r}', '-ar', str(sr), s0], check=True)
                with wave.open(s0) as w: s2 = np.frombuffer(w.readframes(-1), np.int16).reshape(-1, par.nchannels).astype(np.float32)
        else: s2 = s
        s2 = s2.copy(); esc = len(s2) / max(1, len(s))
        if len(s2) > 2 * f10: g = np.linspace(0, 1, f10)[:, None]; s2[:f10] *= g; s2[-f10:] *= g[::-1]
        ini = ultimo / sr
        for p in ps[a:b]: p['s'] = round(t + max(0, p['s'] - ini) * esc, 3); p['e'] = round(t + max(0, p['e'] - ini) * esc, 3)
        out.append(s2); t += len(s2) / sr; ultimo = sigue
        if pausa > 0.02:
            h = int(pausa * sr); out.append(np.zeros((h, par.nchannels), np.float32)); sil.append({'s': round(t, 3), 'e': round(t + h / sr, 3)}); t += h / sr
    y = np.concatenate(out)
    if not exactas: y, sil = sin_pausas(y, ps, sr, {i for _, i, _ in ritmos if i}); t = len(y) / sr
    y = y.clip(-32768, 32767).astype('<i2')
    with wave.open(str(salida), 'wb') as w: w.setparams(par); w.writeframes(y.tobytes())
    return {**{k: v for k, v in datos.items() if k != 'subs'}, 'duracion': round(len(y) / sr, 3), 'palabras': ps,
            'tonos': [{'tono': n, 's': ps[i]['s'], 'e': ps[f - 1]['e']} for n, i, f in tonos if f > i],
            'enfasis': [ps[k]['s'] for k in enf], 'silencios': sil}


if __name__ == '__main__':
    cid = sys.argv[1]; pub = RAIZ / 'public' / cid; pub.mkdir(parents=True, exist_ok=True)
    caso = json.loads((RAIZ / 'casos' / cid / 'caso.json').read_text()); ori = RAIZ / 'voces/casos/voz-concierge-4' / cid
    if (ori / 'voz-base.wav').exists():
        for f in ('voz-base.wav', 'palabras-base.json', 'informe-voz.txt'): shutil.copy(ori / f, pub / f)
    d = monta(caso['voz']['frases'], pub / 'voz-base.wav', json.loads((pub / 'palabras-base.json').read_text()), pub / 'voz.wav', caso['voz'].get('pausas') == 'exactas', float(caso['voz'].get('general') or GENERAL))
    (pub / 'palabras.json').write_text(json.dumps(d, ensure_ascii=False, indent=1))
    pp = d['palabras']; print(f"{len(pp) / (pp[-1]['e'] - pp[0]['s']) * 60:.0f} palabras por minuto (objetivo 214-228)")
    print(f"{d['duracion']} s · silencios {len(d['silencios'])} · énfasis {len(d['enfasis'])} · tonos: {' → '.join(x['tono'] for x in d['tonos'])}\nAhora: banda.py, subtitulos.py y expresion.py")
