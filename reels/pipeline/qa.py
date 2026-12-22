"""Control de calidad automático de un vídeo terminado:  python3 pipeline/qa.py video.mp4 [--json]

Mide con ffmpeg (sin servicios externos) lo que un revisor humano tardaría en comprobar:
  · duración (objetivo 30-50 s)
  · sonoridad integrada (-16 a -13 LUFS) y pico real (≤ -1 dBTP), según el estándar de mezcla del proyecto
  · fotogramas negros (> 0,15 s) y planos congelados (> 2,5 s sin cambio: «diapositiva»)
  · cortes de plano: número, plano más largo y media (objetivo: ningún plano > 4 s salvo el final)
  · formato: 1080x1920, 30 o 60 fps, yuv420p (lo que exige Instagram)
Devuelve código 1 si algún bloqueo falla.
"""
import json, re, subprocess, sys


def ff(args):
    return subprocess.run(['ffmpeg', '-hide_banner', '-nostats', *args], capture_output=True, text=True).stderr


def probe(v):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', v], capture_output=True, text=True)
    return json.loads(r.stdout)


def main(v, como_json=False):
    p = probe(v)
    dur = float(p['format']['duration'])
    vs = next(s for s in p['streams'] if s['codec_type'] == 'video')
    fps = eval(vs['r_frame_rate'])
    # sonoridad
    e = ff(['-i', v, '-af', 'ebur128=peak=true', '-f', 'null', '-'])
    lufs = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1])
    tp = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', e)[-1])
    # negros, congelados y cortes (una sola pasada de vídeo a baja resolución)
    e = ff(['-i', v, '-an', '-vf', 'scale=270:-2,blackdetect=d=0.15:pix_th=0.06,freezedetect=n=0.003:d=2.5,scdet=t=10:s=1', '-f', 'null', '-'])
    negros = [(float(a), float(b)) for a, b in re.findall(r'black_start:([\d.]+) black_end:([\d.]+)', e)]
    neg_fin = [n for n in negros if n[0] < dur - 3.5]  # el negro de la cola final no cuenta
    fz_ini = [float(x) for x in re.findall(r'freeze_start: ([\d.]+)', e)]
    fz_dur = [float(x) for x in re.findall(r'freeze_duration: ([\d.]+)', e)]
    congel = [(a, d) for a, d in zip(fz_ini, fz_dur) if a < dur - 4]
    cortes = sorted(float(x) for x in re.findall(r'lavfi\.scd\.time: ([\d.]+)', e))
    bordes = [0.0] + cortes + [dur]
    planos = [b - a for a, b in zip(bordes, bordes[1:])]
    largo = max(planos[:-1] or planos)
    i_largo = planos.index(largo)
    r = {
        'archivo': v, 'duracion_s': round(dur, 1), 'formato': f"{vs['width']}x{vs['height']} {fps:.0f} fps {vs.get('pix_fmt')}",
        'lufs': lufs, 'pico_dbtp': tp, 'cortes': len(cortes), 'plano_medio_s': round(dur / (len(cortes) + 1), 2),
        'plano_mas_largo_s': round(largo, 2), 'plano_mas_largo_en': round(bordes[i_largo], 1),
        'negros': neg_fin, 'congelados': [(round(a, 1), round(d, 1)) for a, d in congel],
    }
    chequeos = [
        ('Duración 30-50 s', 30 <= dur <= 50, False),
        ('Formato 1080x1920 · 30 o 60 fps · yuv420p', vs['width'] == 1080 and vs['height'] == 1920 and round(fps) in (30, 60) and vs.get('pix_fmt') == 'yuv420p', True),
        ('Sonoridad -16 a -13 LUFS', -16.5 <= lufs <= -12.5, False),
        ('Pico real ≤ -1 dBTP', tp <= -1.0, True),
        ('Sin negros a mitad', not neg_fin, True),
        ('Sin planos congelados > 2,5 s', not congel, True),
        ('Ningún plano > 4 s (salvo el final)', largo <= 4.0, False),
        ('Al menos un corte cada 3 s de media', r['plano_medio_s'] <= 3.0, False),
    ]
    r['chequeos'] = [{'nombre': n, 'ok': ok, 'bloqueo': b} for n, ok, b in chequeos]
    if como_json:
        print(json.dumps(r, ensure_ascii=False, indent=1))
    else:
        print(f"{v}\n  {r['duracion_s']} s · {r['formato']} · {lufs} LUFS · pico {tp} dBTP")
        print(f"  {len(cortes)} cortes · plano medio {r['plano_medio_s']} s · el más largo {r['plano_mas_largo_s']} s (en {r['plano_mas_largo_en']} s)")
        for n, ok, b in chequeos:
            print(f"  {'✓' if ok else ('✗ BLOQUEO' if b else '△ aviso')}  {n}")
        if congel: print('  congelados:', r['congelados'])
        if neg_fin: print('  negros:', neg_fin)
    return 0 if all(ok or not b for _, ok, b in chequeos) else 1


if __name__ == '__main__':
    sys.exit(main(sys.argv[1], '--json' in sys.argv))
