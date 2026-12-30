"""Músicas propias con instrumentos de verdad (FluidSynth + FluidR3_GM, licencia MIT):  python3 pipeline/pistas.py <estilo> <segundos> <salida.wav>

Sin derechos que revisar ni reclamaciones posibles. Estilos: piano (intriga con piano y cuerda), ritmo (base urbana con piano
eléctrico), ironia (pizzicato y clarinete). La subida y el volumen final los pone el montaje."""
import subprocess, sys, tempfile
from pathlib import Path
import mido
SF = '/usr/share/sounds/sf2/FluidR3_GM.sf2'; TPB = 480
ESTILOS = {'piano': 104, 'ritmo': 88, 'ironia': 112}


def main(estilo, dur, salida):
    bpm = ESTILOS[estilo]; ev = []; compases = int(dur / (240 / bpm)) + 2
    def n(can, t, d, nota, vel):  # t y d en negras
        ev.append((int(t * TPB), 1, can, nota, int(vel))); ev.append((int((t + d) * TPB), 0, can, nota, 0))
    prog = {}
    if estilo == 'piano':  # re menor: Dm, Bb, Gm, A
        prog = {0: 0, 1: 48, 2: 42, 3: 43, 4: 47}
        ac = [(50, [62, 65, 69]), (46, [62, 65, 70]), (43, [62, 67, 70]), (45, [61, 64, 69])]
        for c in range(compases):
            b, tri = ac[c % 4]; T = c * 4; lleno = c >= 2; mas = c >= 6
            fig = [tri[0], tri[2], tri[1], tri[2]] * 4
            for i, x in enumerate(fig): n(0, T + i * .25, .3, x + (12 if mas and i % 8 in (3, 6) else 0), 62 + 16 * (i % 4 == 0) + 6 * (i % 8 == 0))
            n(0, T, 3.8, b - 12, 74)
            if lleno:
                for i in range(8): n(2, T + i * .5, .3, b, 66 + 12 * (i % 4 == 0))
                n(9, T, .3, 36, 96); n(9, T + 2.5, .3, 36, 80)
                for i in range(8): n(9, T + i * .5 + .25, .1, 42, 34)
            if mas:
                for x in tri: n(1, T, 3.9, x, 58)
                n(9, T + 2, .3, 39 if c % 2 else 37, 62)
            if c % 4 == 3:
                for i in range(8): n(4, T + 2 + i * .25, .2, 45 - 12 + 12, 50 + i * 6)
    elif estilo == 'ritmo':  # base urbana: la menor, Am7 Fmaj7 Dm7 E7
        prog = {0: 4, 1: 38, 2: 11}
        ac = [(45, [60, 64, 67, 71]), (41, [60, 64, 65, 69]), (38, [60, 62, 65, 69]), (40, [59, 62, 64, 68])]
        for c in range(compases):
            b, tri = ac[c % 4]; T = c * 4; sw = .06
            for x in tri: n(0, T, 1.4, x, 62); n(0, T + 1.5 + sw, .4, x, 50); n(0, T + 2.75, 1.1, x, 56)
            if c >= 1:
                for t, d, o in ((0, .7, 0), (.75, .2, 12), (1.5, .5, 0), (2.5, .45, 7), (3.25, .3, 0)): n(1, T + t, d, b - 12 + o, 92)
                for t in (0, .75, 2.25) if c % 2 else (0, 1.5, 2.5): n(9, T + t, .3, 36, 112)
                for t in (1, 3): n(9, T + t, .3, 40, 96); n(9, T + t, .3, 39, 58)
                for i in range(16): n(9, T + i * .25 + (sw if i % 2 else 0), .1, 46 if i == 14 else 42, 58 if i % 4 == 2 else 38 - 10 * (i % 2))
            if c % 4 in (1, 3) and c > 2:
                for t, x in ((0, 76), (.5, 74), (1.25, 72), (2.5, 71 if c % 4 == 3 else 69)): n(2, T + t, .6, x, 50)
    else:  # ironía: pizzicato, clarinete y escobillas en sol menor
        prog = {0: 45, 1: 71, 2: 32, 3: 9}
        ac = [(43, [58, 62, 67]), (38, [57, 62, 66]), (43, [58, 62, 67]), (39, [58, 63, 67]), (36, [60, 63, 67]), (43, [58, 62, 67]), (38, [57, 60, 66]), (43, [58, 62, 67])]
        mel = [[(0, 74), (.5, 73), (1, 74), (2, 70), (3, 67)], [(0, 69), (.5, 68), (1, 69), (2, 66)], [(0, 74), (.5, 73), (1, 74), (2, 79), (3, 77)], [(0, 75), (1, 74), (2, 70)]]
        for c in range(compases):
            b, tri = ac[c % 8]; T = c * 4
            for i in (0, 2): n(2, T + i, .8, b if i == 0 else b - 5 + (12 if b < 41 else 0), 88); n(0, T + i, .3, b + 12, 80)
            for i in (1, 3):
                for x in tri: n(0, T + i, .25, x, 72)
            n(0, T + 3.5, .2, tri[2] + 12, 60)
            if c >= 2:
                for i in range(4): n(9, T + i, .1, 44 if i % 2 else 42, 46); n(9, T + i + .67, .1, 42, 26)
                for t, x in mel[c % 4]: n(1, T + t, .42, x - (12 if c % 8 > 3 else 0), 66)
            if c >= 4 and c % 2 == 0: n(3, T, 1, tri[2] + 12, 44)
    mid = mido.MidiFile(ticks_per_beat=TPB); tr = mido.MidiTrack(); mid.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(bpm)))
    for can, p in prog.items(): tr.append(mido.Message('program_change', channel=can, program=p)); tr.append(mido.Message('control_change', channel=can, control=91, value=52))
    t0 = 0
    for t, on, can, nota, vel in sorted(ev): tr.append(mido.Message('note_on' if on else 'note_off', channel=can, note=nota, velocity=min(127, vel), time=t - t0)); t0 = t
    with tempfile.TemporaryDirectory() as d:
        mid.save(f'{d}/m.mid'); subprocess.run(['fluidsynth', '-ni', '-g', '0.6', '-r', '48000', '-F', f'{d}/m.wav', SF, f'{d}/m.mid'], check=True, capture_output=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{d}/m.wav', '-t', str(dur), '-af', f'highpass=f=35,acompressor=threshold=-20dB:ratio=3:attack=8:release=120,loudnorm=I=-16:TP=-2,afade=t=out:st={dur - 2}:d=2', '-ar', '48000', salida], check=True)


if __name__ == '__main__': main(sys.argv[1], float(sys.argv[2]), sys.argv[3])
