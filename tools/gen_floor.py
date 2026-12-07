"""Hallenboden mit Spielfeldlinien als SVG (Turnverein-Demo)."""
import random
random.seed(7)
W, H, B = 1200, 380, 19
shades = ['#e4c393', '#e9cb9f', '#dfbb88', '#ecd0a6', '#e2c08f']
out = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="Hallenboden von oben mit farbigen Spielfeldlinien" preserveAspectRatio="xMidYMid slice">']
y = 0
while y < H:
    x = -random.randint(0, 300)
    while x < W:
        L = random.randint(260, 520)
        out.append(f'<rect x="{x}" y="{y}" width="{L}" height="{B}" fill="{random.choice(shades)}"/>')
        out.append(f'<line x1="{x}" y1="{y}" x2="{x}" y2="{y+B}" stroke="#c9a575" stroke-width="1"/>')
        x += L
    out.append(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#cfac7c" stroke-width="1"/>')
    y += B
sw = 'stroke-width="6" fill="none"'
# Volleyball (blau)
out.append(f'<g stroke="#1f5fd0" {sw}><rect x="240" y="55" width="720" height="270"/><line x1="600" y1="55" x2="600" y2="325"/><line x1="480" y1="55" x2="480" y2="325"/><line x1="720" y1="55" x2="720" y2="325"/></g>')
# Basketball (rot)
out.append(f'<g stroke="#d33a3a" {sw}><circle cx="600" cy="190" r="62"/><path d="M40 120 h150 v140 h-150"/><path d="M1160 120 h-150 v140 h150"/><path d="M190 120 a70 70 0 0 1 0 140"/><path d="M1010 120 a70 70 0 0 0 0 140"/></g>')
# Badminton (grün)
out.append(f'<g stroke="#2f9e5a" stroke-width="4" fill="none"><rect x="110" y="20" width="980" height="340"/><line x1="110" y1="190" x2="1090" y2="190"/><line x1="330" y1="20" x2="330" y2="360"/><line x1="870" y1="20" x2="870" y2="360"/></g>')
# Kinderturnen-Kreis (gelb)
out.append(f'<g stroke="#f2b705" {sw}><circle cx="1080" cy="300" r="34"/><circle cx="120" cy="80" r="34"/></g>')
out.append('<g stroke="#7a4dc2" stroke-width="6" fill="none"><rect x="1040" y="28" width="120" height="62" rx="4"/></g>')
out.append('</svg>')
import pathlib; pathlib.Path('/home/claude/webdemos/tools/floor.svg').write_text(''.join(out))
print(len(''.join(out)))
