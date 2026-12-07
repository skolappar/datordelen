#!/usr/bin/env python3
"""Ikoner för Datordelen: ett kretskort/chip i appens blå, med guldstift."""
import os
from PIL import Image, ImageDraw

BLÅ = (43, 110, 140)
PAPER = (251, 247, 239)
GULD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BLÅ)
    d = ImageDraw.Draw(im)
    c = S // 2
    r = int(S * (0.22 if maskable else 0.25))
    # chip
    d.rounded_rectangle([c - r, c - r, c + r, c + r], radius=int(r * 0.18), fill=PAPER)
    # kärna
    k = int(r * 0.45)
    d.rounded_rectangle([c - k, c - k, c + k, c + k], radius=int(k * 0.2), fill=BLÅ)
    d.rounded_rectangle([c - k // 2, c - k // 2, c + k // 2, c + k // 2], radius=int(k * 0.15), fill=GULD)
    # stift
    w = max(2, int(S * 0.016))
    steg = r * 0.62
    for i in (-1, 0, 1):
        p = int(c + i * steg)
        d.rectangle([p - w, c - r - r * 0.22, p + w, c - r], fill=PAPER)
        d.rectangle([p - w, c + r, p + w, c + r + r * 0.22], fill=PAPER)
        d.rectangle([c - r - r * 0.22, p - w, c - r, p + w], fill=PAPER)
        d.rectangle([c + r, p - w, c + r + r * 0.22, p + w], fill=PAPER)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
