#!/usr/bin/env python3
"""One grade for the whole picture set: ink and slate with a trace of brass, so fifteen studio scenes read as one sober series.
Works in OKLab. Lightness is kept (with a touch of contrast); color is pulled back hard, warm metal, wood and paper least, and the
shadows lean to navy. Usage: grade.py <renders dir> <out dir> [names]"""
import os, sys
import numpy as np
from PIL import Image
M1 = np.array([[0.4122214708, 0.5363325363, 0.0514459929], [0.2119034982, 0.6806995451, 0.1073969566], [0.0883024619, 0.2817188376, 0.6299787005]], 'float32')
M2 = np.array([[0.2104542553, 0.7936177850, -0.0040720468], [1.9779984951, -2.4285922050, 0.4505937099], [0.0259040371, 0.7827717662, -0.8086757660]], 'float32')
I1, I2 = np.linalg.inv(M1).astype('float32'), np.linalg.inv(M2).astype('float32')
LIN = np.array([(v / 255 / 12.92) if v / 255 <= 0.04045 else ((v / 255 + 0.055) / 1.055) ** 2.4 for v in range(256)], 'float32')
def lab(a): return np.cbrt(np.maximum(LIN[a] @ M1.T, 0)) @ M2.T
def rgb(o):
    l = np.clip((o @ I2.T) ** 3 @ I1.T, 0, 1); return (np.where(l <= 0.0031308, l * 12.92, 1.055 * np.power(l, 1 / 2.4) - 0.055) * 255 + 0.5).astype('uint8')
def bump(h, c, w): d = np.abs((h - c + 180) % 360 - 180); return np.clip(1 - d / w, 0, 1)
def grade(im, gold=0.66, cool=0.34, other=0.13, tint=0.030, navy=262.0):
    a = np.asarray(im.convert('RGB')); o = lab(a); L, A, B = o[..., 0], o[..., 1], o[..., 2]; C = np.hypot(A, B); H = np.degrees(np.arctan2(B, A)) % 360
    g, w = np.sqrt(bump(H, 84, 27)), bump(H, 58, 70)                                                                                        # brass, wood and straw; anything warm
    k = other - 0.08 * bump(H, 0, 45) + (gold - other) * g + (cool - other) * bump(H, 252, 46); C2 = C * k; C2 = C2 / (1 + C2 * 3.0)                              # what each hue keeps, with a soft ceiling
    L2 = L + 0.025 * np.sin((np.clip(L, 0, 1) - 0.5) * 2 * np.pi)                                                                           # a little contrast
    t = tint * np.clip(1.25 - L2 * 1.15, 0, 1) * np.clip(L2 / 0.12, 0, 1) * (1 - 0.86 * w * np.clip(C / 0.05, 0, 1)); r = np.radians(navy)   # shadows lean to navy, black stays black, warm things stay warm
    h = np.radians(H); return Image.fromarray(rgb(np.stack([L2, C2 * np.cos(h) + t * np.cos(r), C2 * np.sin(h) + t * np.sin(r)], -1).astype('float32')))
if __name__ == '__main__':
    src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); names = sys.argv[3:]
    for f in sorted(os.listdir(src)):
        if not f.endswith('.png') or (names and f.rsplit('-', 1)[0] not in names): continue
        grade(Image.open(os.path.join(src, f))).save(os.path.join(out, f)); print(f, end=' ', flush=True)
    print()
