"""Erzeugt die SVG-Teile (Zollstock, Werkzeichnungen) für schreinerei/index.html."""
import math, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent


def ruler():
    unit, cm_per_seg, n, h = 30, 20, 4, 110
    seg = unit * cm_per_seg
    parts = [f'<svg viewBox="0 0 {seg*n} {h}" role="img" aria-label="Aufgeklappter gelber Zollstock">']
    for s_ in range(n):
        x0 = s_ * seg
        g = [f'<g class="fold"><rect x="{x0}" y="0" width="{seg}" height="{h}" fill="#e8b931"/>']
        for mm in range(0, cm_per_seg * 10 + 1, 5):
            if mm in (0, cm_per_seg * 10):
                continue
            x = x0 + mm * unit / 10
            ln = 26 if mm % 10 == 0 else 14
            g.append(f'<line x1="{x:.0f}" y1="0" x2="{x:.0f}" y2="{ln}" stroke="#1f1a14" stroke-width="1.6"/>')
            g.append(f'<line x1="{x:.0f}" y1="{h}" x2="{x:.0f}" y2="{h-ln}" stroke="#1f1a14" stroke-width="1.6"/>')
            if mm % 10 == 0:
                cm = s_ * cm_per_seg + mm // 10
                big = cm % 10 == 0
                g.append(f'<text x="{x:.0f}" y="{66 if big else 63}" text-anchor="middle" font-family="Archivo, sans-serif" font-stretch="75%" font-weight="{800 if big else 600}" font-size="{30 if big else 21}" fill="{'#b3131f' if big else '#1f1a14'}">{cm}</text>')
        g.append(f'<line x1="{x0+seg}" y1="0" x2="{x0+seg}" y2="{h}" stroke="#a37f12" stroke-width="2"/>')
        if s_ < n - 1:
            for cy in (12, h - 12):
                g.append(f'<circle cx="{x0+seg}" cy="{cy}" r="6" fill="#9a9a9a" stroke="#1f1a14" stroke-width="1"/>')
        g.append('</g>')
        parts.append(''.join(g))
    parts.append('</svg>')
    return ''.join(parts)


def dim(x1, y1, x2, y2, label, off=0):
    """Maßlinie mit Schrägstrich-Enden und Beschriftung."""
    out = [f'<line class="dw-dim" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>']
    for (x, y) in ((x1, y1), (x2, y2)):
        out.append(f'<line class="dw-dim" x1="{x-4}" y1="{y+4}" x2="{x+4}" y2="{y-4}"/>')
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    if x1 == x2:  # senkrecht
        out.append(f'<text class="dw-txt" x="{mx+7}" y="{my+4}">{label}</text>')
    else:
        out.append(f'<text class="dw-txt" x="{mx}" y="{my-6+off}" text-anchor="middle">{label}</text>')
    return ''.join(out)


def wrap(inner, label):
    return f'<svg viewBox="0 0 320 210" role="img" aria-label="{label}">{inner}</svg>'


def schrank():
    s = []
    s.append('<line class="dw-thin" x1="18" y1="165" x2="300" y2="165"/>')
    s.append('<polyline class="dw-thin" points="18,98 18,104 300,24"/>')
    s.append('<polygon class="dw-fill" points="40,165 40,112 250,52 250,165"/>')
    s.append('<polygon class="dw" points="40,165 40,112 250,52 250,165"/>')
    for x, ytop in ((110, 92), (180, 72)):
        s.append(f'<line class="dw" x1="{x}" y1="165" x2="{x}" y2="{ytop}"/>')
    s.append('<line class="dw" x1="180" y1="128" x2="250" y2="128"/><line class="dw" x1="180" y1="146" x2="250" y2="146"/>')
    for x in (103, 117, 173):
        s.append(f'<line class="dw" x1="{x}" y1="125" x2="{x}" y2="139"/>')
    s.append('<line class="dw" x1="207" y1="137" x2="223" y2="137"/><line class="dw" x1="207" y1="156" x2="223" y2="156"/>')
    s.append(dim(40, 186, 250, 186, '2,40 m'))
    s.append(dim(272, 52, 272, 165, '1,10 m'))
    return wrap(''.join(s), 'Werkzeichnung: Einbauschrank unter einer Dachschräge, 2,40 m breit und 1,10 m hoch')


def treppe():
    s = []
    rise, run, n, x0, y0 = 17, 30, 7, 40, 172
    pts = [(x0, y0)]
    x, y = x0, y0
    for i in range(n):
        y -= rise; pts.append((x, y)); x += run; pts.append((x, y))
    s.append('<polygon class="dw-fill" points="' + ' '.join(f'{a},{b}' for a, b in pts) + f' {x},{y+16} {x0+22},{y0}"/>')
    s.append('<polyline class="dw" points="' + ' '.join(f'{a},{b}' for a, b in pts) + '"/>')
    s.append(f'<line class="dw" x1="{x0+22}" y1="{y0}" x2="{x}" y2="{y+16}"/>')
    s.append(f'<line class="dw" x1="{x}" y1="{y}" x2="{x}" y2="{y+16}"/>')
    s.append(f'<line class="dw-thin" x1="20" y1="{y0}" x2="300" y2="{y0}"/>')
    s.append(f'<line class="dw-thin" x1="{x}" y1="{y}" x2="300" y2="{y}"/>')
    # Handlauf parallel zur Stufenvorderkante, 42 Einheiten darüber
    k = -rise / run
    hx1, hx2 = x0 + 8, x - 36
    hy = lambda px: (y0 - rise) + k * (px - x0) - 42
    s.append(f'<line class="dw" x1="{hx1}" y1="{hy(hx1):.1f}" x2="{hx2}" y2="{hy(hx2):.1f}"/>')
    for i in range(0, n, 2):
        px = x0 + i * run + 15
        tread = y0 - (i + 1) * rise
        if px > hx2:
            continue
        s.append(f'<line class="dw-thin" x1="{px}" y1="{tread}" x2="{px}" y2="{hy(px):.1f}"/>')
    s.append(dim(x0, 192, x, 192, '3,80 m'))
    s.append(dim(268, y, 268, y0, '2,66 m'))
    return wrap(''.join(s), 'Werkzeichnung: gerade Holztreppe mit sieben Stufen, 3,80 m lang und 2,66 m hoch')


def kueche():
    s = []
    s.append('<rect class="dw-fill" x="30" y="112" width="260" height="54"/>')
    s.append('<rect class="dw" x="30" y="112" width="260" height="54"/>')
    s.append('<rect class="dw" x="24" y="104" width="272" height="8"/>')
    s.append('<rect class="dw" x="30" y="22" width="260" height="46"/>')
    for x in (95, 160, 225):
        s.append(f'<line class="dw" x1="{x}" y1="112" x2="{x}" y2="166"/><line class="dw" x1="{x}" y1="22" x2="{x}" y2="68"/>')
    s.append('<rect class="dw-thin" x="166" y="120" width="53" height="38" rx="3"/>')
    s.append('<line class="dw" x1="105" y1="130" x2="105" y2="146"/><line class="dw" x1="232" y1="124" x2="283" y2="124"/><line class="dw" x1="232" y1="146" x2="283" y2="146"/>')
    s.append('<line class="dw-thin" x1="18" y1="166" x2="302" y2="166"/>')
    s.append(dim(30, 186, 290, 186, '3,20 m'))
    return wrap(''.join(s), 'Werkzeichnung: Küchenzeile mit Ober- und Unterschränken, 3,20 m breit')


def stuhl():
    s = []
    s.append('<line class="dw-thin" x1="40" y1="176" x2="290" y2="176"/>')
    s.append('<polygon class="dw-fill" points="100,108 205,108 205,118 100,118"/>')
    s.append('<polygon class="dw" points="100,108 205,108 205,118 100,118"/>')
    s.append('<polyline class="dw" points="196,108 192,30 202,28 208,108"/>')
    s.append('<line class="dw" x1="105" y1="118" x2="100" y2="176"/><line class="dw" x1="113" y1="118" x2="108" y2="176"/>')
    s.append('<line class="dw" x1="196" y1="118" x2="200" y2="176"/><line class="dw" x1="204" y1="118" x2="208" y2="176"/>')
    s.append('<line class="dw-thin" x1="110" y1="150" x2="198" y2="150"/>')
    for y in (48, 68):
        s.append(f'<line class="dw" x1="160" y1="{y}" x2="194" y2="{y}"/>')
    s.append('<line class="dw" x1="160" y1="44" x2="160" y2="72"/>')
    s.append('<circle cx="198" cy="118" r="14" fill="none" stroke="#5f6f55" stroke-width="1" stroke-dasharray="3 3"/>')
    s.append('<line class="dw-dim" x1="210" y1="108" x2="246" y2="80"/>')
    s.append('<text class="dw-txt" x="248" y="78">Leimfuge</text><text class="dw-txt" x="248" y="92">neu verleimt</text>')
    return wrap(''.join(s), 'Werkzeichnung: Holzstuhl in der Seitenansicht, die gelöste Verbindung am Sitz ist markiert')


html_path = ROOT / 'tools' / 'schreinerei.src.html'
html = html_path.read_text(encoding='utf-8')
for key, fn in (('RULER', ruler), ('SCHRANK', schrank), ('TREPPE', treppe), ('KUECHE', kueche), ('STUHL', stuhl)):
    html = html.replace('{{' + key + '}}', fn())
(ROOT / 'schreinerei' / 'index.html').write_text(html, encoding='utf-8')
print('ok')
