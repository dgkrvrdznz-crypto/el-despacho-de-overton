"""Cámara 3D dentro de una foto fija (efecto «3D Ken Burns»):
    python3 pipeline/profundidad.py <id> <foto.jpg>[:mov[:segundos[:fx,fy]]] …
    mov = acercar | alejar | izq | der | subir | bajar   (por defecto acercar, 3 s, foco 0.5,0.5)

1. Estima la profundidad con Depth Anything V2 Small (Apache 2.0, ONNX, CPU, ~1 s por foto).
2. Genera un clip vertical 1080x1920 a 30 fps en el que la cámara avanza o se desplaza y lo cercano se mueve
   más que lo lejano (paralaje real por píxel, sin recortar figuras ni dejar huecos).
Salida: public/<id>/medios/<foto>.3d.mp4, que Documental.tsx usa como vídeo (campo "medio").
Requisitos: pip install onnxruntime opencv-python-headless huggingface_hub   (HF_HUB_DISABLE_XET=1 en este entorno)
"""
import os, subprocess, sys
from pathlib import Path
import numpy as np, cv2

os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
RAIZ = Path(__file__).resolve().parent.parent
W, H, FPS = 1080, 1920, 30
_sesion = None


def sesion():
    global _sesion
    if _sesion is None:
        import onnxruntime as ort
        from huggingface_hub import hf_hub_download
        m = hf_hub_download('onnx-community/depth-anything-v2-small', 'onnx/model_quantized.onnx')
        _sesion = ort.InferenceSession(m, providers=['CPUExecutionProvider'])
    return _sesion


def profundidad(img):
    s = sesion(); h, w = img.shape[:2]
    x = cv2.resize(cv2.cvtColor(img, cv2.COLOR_BGR2RGB), (518, 518), interpolation=cv2.INTER_CUBIC).astype(np.float32) / 255
    x = ((x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]).transpose(2, 0, 1)[None].astype(np.float32)
    d = s.run(None, {s.get_inputs()[0].name: x})[0].squeeze()
    d = cv2.resize(d, (w, h), interpolation=cv2.INTER_CUBIC)
    d = (d - d.min()) / (d.max() - d.min() + 1e-6)  # 1 = cerca
    return cv2.GaussianBlur(d.astype(np.float32), (0, 0), 2)


def recorte_vertical(img, d, foco):
    """Recorta la foto a 9:16 alrededor del foco con margen para el movimiento (escala 1,25)."""
    h, w = img.shape[:2]; ch = h; cw = int(round(h * W / H))
    if cw > w: cw = w; ch = int(round(w * H / W))
    x0 = int(np.clip(foco[0] * w - cw / 2, 0, w - cw)); y0 = int(np.clip(foco[1] * h - ch / 2, 0, h - ch))
    esc = 1.25 * W / cw
    tam = (int(cw * esc), int(ch * esc))
    return cv2.resize(img[y0:y0 + ch, x0:x0 + cw], tam, interpolation=cv2.INTER_LANCZOS4), cv2.resize(d[y0:y0 + ch, x0:x0 + cw], tam)


def clip(ruta, mov='acercar', seg=3.0, foco=(0.5, 0.5)):
    img = cv2.imread(str(ruta)); d = profundidad(img)
    im, dd = recorte_vertical(img, d, foco)
    hh, ww = im.shape[:2]; cx, cy = ww / 2, hh / 2
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    n = int(round(seg * FPS)); sal = ruta.with_suffix('.3d.mp4')
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(sal)], stdin=subprocess.PIPE)
    for k in range(n):
        t = k / max(1, n - 1); e = t * t * (3 - 2 * t)  # suavizado
        zoom = {'acercar': 1 + 0.10 * e, 'alejar': 1.10 - 0.10 * e}.get(mov, 1.04)
        px = {'izq': 1, 'der': -1}.get(mov, 0) * (e - 0.5) * 2; py = {'subir': 1, 'bajar': -1}.get(mov, 0) * (e - 0.5) * 2
        par = 0.055 * ww  # paralaje máximo en píxeles de la imagen escalada
        # coordenada de origen: centro + desplazamiento de cámara, y lo cercano se desplaza más (y crece más al acercar)
        base_x = cx + (xx - W / 2) / (1.25 * zoom) * 1.25 * (ww / (1.25 * W))
        base_y = cy + (yy - H / 2) / (1.25 * zoom) * 1.25 * (hh / (1.25 * H))
        dz = cv2.remap(dd, base_x, base_y, cv2.INTER_LINEAR)
        acerca = (zoom - 1) * 0.9 * dz
        mx = base_x - px * par * dz - (base_x - cx) * acerca
        my = base_y - py * par * 0.6 * dz - (base_y - cy) * acerca
        fr = cv2.remap(im, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        p.stdin.write(fr.tobytes())
    p.stdin.close(); p.wait()
    return sal


if __name__ == '__main__':
    cid = sys.argv[1]
    for arg in sys.argv[2:]:
        partes = arg.split(':')
        f = partes[0]; mov = partes[1] if len(partes) > 1 and partes[1] else 'acercar'
        seg = float(partes[2]) if len(partes) > 2 and partes[2] else 3.0
        foco = tuple(float(v) for v in partes[3].split(',')) if len(partes) > 3 else (0.5, 0.5)
        print(clip(RAIZ / 'public' / cid / 'medios' / f, mov, seg, foco).name)
