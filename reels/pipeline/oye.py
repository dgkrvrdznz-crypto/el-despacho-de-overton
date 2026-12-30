"""Transcribe con el modelo grande el vídeo o la voz FINAL y enseña las palabras dudosas. Uso: oye.py archivo[@inicio@duración] …
El informe de voz del flujo no vio que «siete votos» sonaba «siete patos» (30-12-2026): pasar esto siempre antes de entregar."""
import subprocess, sys, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel('large-v3-turbo', compute_type='int8')
for q in sys.argv[1:]:
    f, a, d = (q.split('@') + ['0', '90'])[:3] if '@' in q else (q, '0', '90')
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', a, '-t', d, '-i', f, '-vn', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    s, _ = m.transcribe(np.frombuffer(r, np.int16).astype(np.float32) / 32768, language='es', word_timestamps=True)
    print(f.split('/')[-1], ' '.join(w.word.strip() + (f'({w.probability:.2f}@{w.start:.1f})' if w.probability < .7 else '') for x in s for w in x.words), flush=True)
