#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real guardian UI: near-black maroon background, red accent
#ff5a5a, shield mark, stat cards and the hero risk matrix
(contamination / leakage / flooding heat cells per area) with overall
bars and alert pills. Deterministic: fixed fictional demo values.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (18, 6, 8)
PANEL = (43, 18, 22)
LINE = (90, 39, 48)
RED = (255, 90, 90)
TEXT = (255, 241, 241)
MUTED = (201, 154, 154)
AMBER = (250, 204, 21)
ORANGE = (255, 138, 92)
TEAL = (45, 212, 191)

# (id, name, contamination, leakage, flooding, overall) — demo values.
AREAS = [
    ("A1", "Hillcrest", 2.8, 17.8, 11.5, 9.16),
    ("A2", "Riverside", 12.0, 36.97, 64.8, 34.08),
    ("B1", "Old Town", 7.15, 88.53, 24.4, 32.67),
    ("B2", "Low Market", 70.2, 56.27, 52.45, 61.39),
    ("C1", "North Heights", 7.9, 41.9, 26.65, 22.03),
    ("C2", "Canal District", 29.95, 48.3, 67.4, 45.77),
    ("D1", "Garden Suburb", 1.7, 12.7, 8.7, 6.55),
    ("D2", "Industrial Edge", 18.85, 70.43, 33.75, 36.22),
]
ALERTS = [
    ("CRITICAL", "B1 · Leakage", RED),
    ("CRITICAL", "B2 · Contamination", RED),
    ("HIGH", "D2 · Leakage", ORANGE),
    ("HIGH", "C2 · Flooding", ORANGE),
]


def heat(v):
    if v >= 65:
        return RED
    if v >= 45:
        return ORANGE
    if v >= 25:
        return AMBER
    return TEAL


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, scan=0.0, pulse=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 520, -260, w + 160, 300], fill=(74, 20, 28, 90))
    d.ellipse([-260, 300, 320, 760], fill=(43, 16, 22, 80))
    # shield mark with droplet
    d.polygon([(79, 34), (112, 46), (112, 84), (79, 116), (46, 84), (46, 46)],
              fill=(255, 90, 90, 42), outline=RED, width=4)
    d.polygon([(79, 56), (94, 82), (64, 82)], fill=RED)
    d.ellipse([64, 72, 94, 98], fill=RED)
    d.text((132, 42), "ARA 1093 · Sanitation Guardian", font=font(40, True), fill=TEXT)
    d.text((134, 92), "Contamination, leakage and flooding risk — area by area",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=RED)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(43, 6, 8))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)
    # summary stats
    stats = [("35.05/100", "Population-weighted risk"), ("109350", "Population"),
             ("8", "Areas watched"), ("9", "Active alerts")]
    sw = (w - 96 - 3 * 16) // 4
    for i, (v, k) in enumerate(stats):
        x = 48 + i * (sw + 16)
        rounded(d, [x, 146, x + sw, 238], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 162), v, font=font(36, True), fill=RED)
        d.text((x + 20, 208), k, font=font(16), fill=MUTED)
    # hero risk matrix
    mx, my = 48, 262
    rounded(d, [mx, my, w - 48, my + 386], 20, fill=PANEL, outline=LINE, width=2)
    col_x = [mx + 300, mx + 520, mx + 720]
    col_w = [200, 180, 200]
    for j, lab in enumerate(["Contamination", "Leakage", "Flooding"]):
        tw = d.textlength(lab, font=font(16, True))
        d.text((col_x[j] + (col_w[j] - tw) / 2, my + 14), lab,
               font=font(16, True), fill=(255, 179, 179))
    d.text((mx + 950, my + 14), "Overall", font=font(16, True), fill=(255, 179, 179))
    for i, (aid, name, contam, leak, flood, overall) in enumerate(AREAS):
        y = my + 46 + i * 42
        d.text((mx + 20, y + 2), aid, font=font(13, True), fill=RED)
        d.text((mx + 20, y + 17), name, font=font(16, True), fill=TEXT)
        for j, v in enumerate([contam, leak, flood]):
            c = heat(v)
            rounded(d, [col_x[j], y, col_x[j] + col_w[j], y + 36], 10,
                    fill=c + (46,), outline=c, width=2)
            label = f"{v:g}"
            tw = d.textlength(label, font=font(19, True))
            d.text((col_x[j] + (col_w[j] - tw) / 2, y + 7), label,
                   font=font(19, True), fill=TEXT)
        bx = mx + 950
        rounded(d, [bx, y + 10, bx + 150, y + 26], 8, fill=(42, 18, 21))
        rounded(d, [bx, y + 10, bx + 150 * overall / 100, y + 26], 8, fill=heat(overall))
        d.text((bx + 160, y + 7), f"{overall:g}", font=font(18, True), fill=TEXT)
        if aid == "B2" and pulse:
            r = 7 + pulse * 4
            d.ellipse([col_x[0] + col_w[0] - 12 - r, y + 6 - r,
                       col_x[0] + col_w[0] - 12 + r, y + 6 + r], outline=RED, width=3)
    # scanning beam across the matrix (demo.gif motion)
    if scan > 0:
        sx = mx + scan * (w - 96)
        d.line([sx, my + 8, sx, my + 378], fill=(255, 90, 90, 110), width=3)
    # alerts row
    y = 668
    x = 48
    for sev, label, color in ALERTS:
        label_full = f"{sev}  {label}"
        tw = int(d.textlength(label_full, font=font(16, True))) + 36
        rounded(d, [x, y, x + tw, y + 44], 14, fill=PANEL, outline=LINE, width=2)
        d.rectangle([x, y + 6, x + 6, y + 38], fill=color)
        d.text((x + 18, y + 12), label_full, font=font(16, True), fill=TEXT)
        x += tw + 14
    d.text((48, 736),
           "Local only · 127.0.0.1:10930 · fictional demo areas · emergencies: official channels",
           font=font(16), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: beam sweeps, contamination pulses
        frames.append(draw_frame(scan=i / 23, pulse=i % 3)
                      .resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
