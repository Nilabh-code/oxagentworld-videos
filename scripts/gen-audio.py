#!/usr/bin/env python3
"""Generate the comic-kit sound files into public/ (pure stdlib, no deps)."""
import math
import os
import random
import struct
import wave

SR = 44100
OUT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public'))
os.makedirs(OUT, exist_ok=True)


def write_wav(name, samples):
    path = os.path.join(OUT, name)
    with wave.open(path, 'w') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        buf = bytearray()
        for v in samples:
            iv = int(max(-1.0, min(1.0, v)) * 32767)
            buf += struct.pack('<h', iv)
        w.writeframes(bytes(buf))
    print(f'{name}: {len(samples) / SR:.2f}s {os.path.getsize(path)}B')


def env_ad(t, decay, attack=0.003):
    return min(1.0, t / attack) * math.exp(-decay * t)


def osc(freq, t, kind):
    ph = freq * t
    if kind == 'sine':
        return math.sin(2 * math.pi * ph)
    if kind == 'square':
        return 1.0 if (ph % 1.0) < 0.5 else -1.0
    if kind == 'tri':
        return 4.0 * abs((ph % 1.0) - 0.5) - 1.0
    if kind == 'saw':
        return 2.0 * (ph % 1.0) - 1.0
    raise ValueError(kind)


def gen_tone(dur, freq, kind='sine', vol=0.3, decay=8, attack=0.003):
    n = int(dur * SR)
    return [osc(freq, i / SR, kind) * env_ad(i / SR, decay, attack) * vol for i in range(n)]


def gen_sweep(dur, f0, f1, vol=0.4, decay=18, tau=None):
    """Sine with exponentially decaying frequency from f0 toward f1."""
    n = int(dur * SR)
    tau = tau if tau else dur / 4
    out = []
    ph = 0.0
    for i in range(n):
        t = i / SR
        f = f1 + (f0 - f1) * math.exp(-t / tau)
        ph += 2 * math.pi * f / SR
        out.append(math.sin(ph) * env_ad(t, decay, 0.001) * vol)
    return out


def gen_noise(dur, vol=0.2, decay=40, seed=0):
    n = int(dur * SR)
    r = random.Random(seed)
    return [r.uniform(-1, 1) * math.exp(-decay * i / SR) * vol for i in range(n)]


def mix(buf, samples, t0, vol=1.0):
    start = int(t0 * SR)
    for i, v in enumerate(samples):
        j = start + i
        if 0 <= j < len(buf):
            buf[j] += v * vol


def sum_samples(*layers):
    n = max(len(l) for l in layers)
    out = [0.0] * n
    for l in layers:
        for i, v in enumerate(l):
            out[i] += v
    return out


# ---------- music: 10s, 120bpm, Am F C G Am, comic-book energy ----------
DUR = 10.0
buf = [0.0] * (int(DUR * SR) + SR // 2)
roots = [110.0, 87.31, 130.81, 98.0, 110.0]  # A2 F2 C3 G2 A2
chords = [
    [220.0, 261.63, 329.63],  # Am
    [174.61, 220.0, 261.63],  # F
    [261.63, 329.63, 392.0],  # C
    [196.0, 246.94, 293.66],  # G
    [220.0, 261.63, 329.63],  # Am
]
BEAT = 0.5
for k in range(20):  # kick on every beat
    mix(buf, gen_sweep(0.14, 150, 45, vol=0.5, decay=16, tau=0.035), k * BEAT)
for k in range(20):  # hats on the offbeats
    mix(buf, gen_noise(0.04, vol=0.10, decay=70, seed=k), k * BEAT + BEAT / 2)
for k in range(10):  # snare on beats 2 & 4
    t = 0.5 + k * 1.0
    mix(buf, gen_noise(0.10, vol=0.16, decay=32, seed=50 + k), t)
    mix(buf, gen_tone(0.07, 190, 'tri', vol=0.11, decay=45), t)
for bar in range(5):  # bass eighths
    for e in range(8):
        mix(buf, gen_tone(0.21, roots[bar], 'square', vol=0.13, decay=9, attack=0.004), bar * 2.0 + e * 0.25)
for bar in range(5):  # arp sixteenths from 2s
    ch = chords[bar]
    for e in range(16):
        t = bar * 2.0 + e * 0.125
        if t < 2.0:
            continue
        note = ch[[0, 1, 2, 1][e % 4]]
        if (e // 4) % 2 == 1:
            note *= 2
        mix(buf, gen_tone(0.10, note, 'square', vol=0.045, decay=14, attack=0.002), t)
for f in chords[4]:  # stab at 8s
    mix(buf, gen_tone(0.40, f, 'square', vol=0.085, decay=7), 8.0)
fs = int(9.55 * SR)
span = len(buf) - fs
for i in range(span):
    buf[fs + i] *= max(0.0, 1.0 - i / span)
write_wav('music.wav', buf[: int(DUR * SR)])

# ---------- sfx ----------
write_wav('pop.wav', sum_samples(
    gen_sweep(0.11, 240, 850, vol=0.38, decay=26, tau=0.028),
    gen_noise(0.02, vol=0.14, decay=120, seed=7),
))

ding_layers = [gen_tone(0.9, f, 'sine', vol=v, decay=d) for f, v, d in
               [(880, 0.20, 5.5), (1318.5, 0.11, 6.0), (1760, 0.075, 6.5), (2637, 0.045, 7.5)]]
write_wav('ding.wav', sum_samples(*ding_layers))

write_wav('thud.wav', sum_samples(
    gen_sweep(0.26, 100, 38, vol=0.45, decay=13, tau=0.055),
    gen_noise(0.05, vol=0.11, decay=55, seed=11),
))

n = int(0.32 * SR)
r = random.Random(3)
write_wav('whoosh.wav', [r.uniform(-1, 1) * (math.sin(math.pi * (i / n)) ** 1.6) * 0.16 for i in range(n)])

ticks = [0.0] * int(1.85 * SR)
for k in range(12):
    mix(ticks, gen_tone(0.02, 2200 if k % 2 == 0 else 1800, 'sine', vol=0.14, decay=95), k * 0.15)
write_wav('ticktrain.wav', ticks)

print('audio done')