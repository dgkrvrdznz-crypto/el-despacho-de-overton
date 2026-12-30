"""Mide una pista: duración, tempo aproximado, volumen por octavos, parte de energía en la banda de la voz y en graves, pico."""
import subprocess, sys, json, numpy as np
from scipy.signal import stft
def mide(f):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); sr = 22050
    if len(x) < 400: return None
    F, T, Z = stft(x, sr, nperseg=1024, noverlap=768); P = np.abs(Z) ** 2; tot = P.sum() + 1e-12
    r = dict(dur=round(len(x) / sr, 2), voz=round(float(P[(F > 300) & (F < 3400)].sum() / tot), 2), graves=round(float(P[F < 150].sum() / tot), 2), pico=round(float(20 * np.log10(np.abs(x).max() + 1e-6)), 1),
             tramos=[round(float(20 * np.log10(np.sqrt(np.mean(b ** 2)) + 1e-6))) for b in np.array_split(x, 8)], maximo=round(float(np.abs(x).argmax() / sr), 2))
    r['movil'] = round(float(10 * np.log10(P[F > 250].sum() / tot + 1e-9)), 1)  # dB que quedan en el altavoz de un móvil (sin graves)
    env = np.maximum(0, np.diff(np.log1p(1000 * np.sqrt(P)), axis=1)).sum(0); fs = sr / 256
    if len(x) / sr > 8:
        env = env - np.convolve(env, np.ones(43) / 43, 'same'); a = np.fft.irfft(np.abs(np.fft.rfft(env, 2 * len(env))) ** 2)[:len(env)]; bpm = np.arange(60, 181); L = 60 * fs / bpm
        s = [(np.interp(l, range(len(a)), a) + .5 * np.interp(2 * l, range(len(a)), a) + .25 * np.interp(4 * l, range(len(a)), a)) * np.exp(-.5 * (np.log2(b / 105) / .6) ** 2) for l, b in zip(L, bpm)]
        r['bpm'] = int(bpm[int(np.argmax(s))]); r['claridad'] = round(float(max(s) / (a[0] + 1e-9)), 2)
    return r
if __name__ == '__main__':
    for f in sys.argv[1:]: print(f.split('/')[-1], json.dumps(mide(f)))
