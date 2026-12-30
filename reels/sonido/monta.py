"""Monta project-files videos/OVERTON_AUDIO_LIBRARY: copia sin convertir, mide y escribe catalogo.csv y CREDITOS.md. Uso: monta.py carpeta_descargas carpeta_propios"""
import csv, json, shutil, sys, importlib.util as u
from pathlib import Path
A = Path(__file__).resolve().parent; B = Path('/mnt/project-files/videos/OVERTON_AUDIO_LIBRARY')
def mod(n, f): s = u.spec_from_file_location(n, f); m = u.module_from_spec(s); s.loader.exec_module(m); return m
ef = mod('ef', A / 'efectos_datos.py'); mide = mod('md', A / 'medir.py').mide; sys.argv0 = 0
FUERA = json.loads((A / 'descartados.json').read_text()) if (A / 'descartados.json').exists() else {}
COL = ['ID', 'Nombre', 'Categoría', 'Descripción', 'Título original', 'Autor', 'Plataforma', 'Enlace', 'Archivo local', 'Licencia', 'Atribución', 'Dónde se puede usar', 'Precio', 'Duración', 'BPM', 'Intensidad (1-5)', 'Uso recomendado', 'Tipo de Reel', 'Momento narrativo ideal', 'Compatibilidad con voz', 'Se oye en móvil', 'Observaciones de edición']
def voz(r, d): return 'Alta: cabe en un hueco' if d < .7 else 'Alta' if r['voz'] < .3 else 'Media: fuera de la palabra clave' if r['voz'] < .6 else 'Baja: solo sin voz o muy bajo'
def mov(r): return 'Bien' if r['movil'] > -7 else 'Algo floja' if r['movil'] > -12 else 'Floja: acompañar'
filas = []; X = {x['archivo']: x for x in json.loads((A / 'efectos-elegidos.json').read_text())}; D = Path(sys.argv[1]); P = Path(sys.argv[2])
for d in list(ef.C.values()) + ['10_BACKGROUND_MUSIC']: (B / d).mkdir(parents=True, exist_ok=True)
L = [(v[0], v[1], k, v) for k, v in ef.E.items() if k not in FUERA]
for c, nom, k, v in sorted(L, key=lambda q: (q[0], q[1].rsplit('_', 1)[1])):
    f = D / k
    if not f.exists():  # se queda en el catálogo con su enlace, avisando
        x = X[k]; print('FALTA', k); filas.append(dict(zip(COL, ['', nom, ef.C[c], v[2], x['titulo'], x['autor'], x['fuente'], x['origen'], 'SIN DESCARGAR: bajar a mano desde el enlace', x['licencia'], 'Obligatoria en el pie' if 'BY' in x['licencia'] else 'No obligatoria', 'Instagram, TikTok y web', 'Gratis', f"{float(x['dur'] or 0):.2f} s", '', v[6], v[3], v[4], v[5], 'Sin medir', 'Sin medir', v[7]]))); continue
    r = mide(str(f))
    if not r: print('VACÍO', k); continue
    x = X[k]; dest = B / ef.C[c] / (nom + f.suffix); shutil.copyfile(f, dest); by = 'BY' in x['licencia']
    filas.append(dict(zip(COL, ['', nom, ef.C[c], v[2], x['titulo'], x['autor'], x['fuente'], x['origen'], f'{ef.C[c]}/{dest.name}', x['licencia'], 'Obligatoria en el pie' if by else 'No obligatoria', 'Instagram, TikTok y web', 'Gratis', f"{r['dur']:.2f} s", '', v[6], v[3], v[4], v[5], voz(r, r['dur']), mov(r), v[7]])))
    print(nom, r['dur'], 'voz', r['voz'], 'mov', r['movil'], 'pico', r['pico'], 'max@', r['maximo'], r['tramos'])
for f in sorted(P.glob('*/overton_*.wav')):
    v = ef.O[f.stem]; r = mide(str(f)); dest = B / ef.C[v[0]] / f.name; shutil.copyfile(f, dest)
    filas.append(dict(zip(COL, ['', f.stem, ef.C[v[0]], v[1], v[1], 'El Despacho de Overton', 'Propio', '', f'{ef.C[v[0]]}/{f.name}', 'Propia', 'No', 'Instagram, TikTok y web', 'Gratis', f"{r['dur']:.2f} s", '', v[5], v[2], v[3], v[4], voz(r, r['dur']), mov(r), 'Creado para la cuenta'])))
filas.sort(key=lambda q: (q['Categoría'], q['Nombre'].rsplit('_', 1)[-1]))
for i, q in enumerate(filas, 1): q['ID'] = f'SFX-{i:02d}'
sys.path.insert(0, '/tmp'); import musdoc; R, m = musdoc.carga()
INT = {'Todos': 3}
for r in R:
    filas.append(dict(zip(COL, [r['id'], r['archivo'][:-4], '10_BACKGROUND_MUSIC', f"{r['genero']}. {r['sensacion']}", r['titulo'], r['autor'], r['plataforma'], r['enlace'], '10_BACKGROUND_MUSIC/' + r['archivo'], r['lic'], 'Obligatoria en el pie', 'Instagram, TikTok y web', 'Gratis', r['dur'], r['bpm'], 4 if r['rango'] > 8 else 3 if r['rango'] > 4 else 2, r['uso'], r['uso'], f"Tramo estable desde {r['estable']}. Subida: {r['sube']}", r['voz'].capitalize(), r['movil'].capitalize(), f"{r['obs']} Bucle: {r['bucle']}."])))
for i, (k, v) in enumerate(m.P.items(), 31):
    filas.append(dict(zip(COL, [f'MUS-{i}', v[0], '10_BACKGROUND_MUSIC', f'{v[1]}. {v[2]}', v[0], 'El Despacho de Overton', 'Propio', '', f'10_BACKGROUND_MUSIC/{v[0]}.wav', 'Propia', 'No', 'Instagram, TikTok y web', 'Gratis', '0:45', v[4], 2, v[3], v[3], 'Todo el vídeo', 'Alta', 'Bien', 'Creada para la cuenta; se puede alargar'])))
with open(B / 'catalogo.csv', 'w', newline='', encoding='utf-8-sig') as h: w = csv.DictWriter(h, COL); w.writeheader(); w.writerows(filas)
cr = ['# Créditos', '', 'Copiar en el pie del Reel la línea de cada recurso CC BY que se use. CC BY 4.0: https://creativecommons.org/licenses/by/4.0/ · CC BY 3.0: https://creativecommons.org/licenses/by/3.0/', '']
cr += [f"- `{q['Nombre']}`: «{q['Título original']}», de {q['Autor']} ({q['Plataforma']}), {q['Licencia']}. {q['Enlace']}" for q in filas if q['Atribución'].startswith('Obl')]
(B / 'CREDITOS.md').write_text('\n'.join(cr) + '\n'); print(len(filas), 'recursos'); json.dump(filas, open('/tmp/filas.json', 'w'), ensure_ascii=False)
