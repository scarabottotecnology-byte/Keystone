"""Gera as ilustrações dos banners (public/banners/*.svg) na identidade da Keystone."""
import math, os, random

W, H = 1600, 720
C, S = math.cos(math.radians(30)), 0.5

# (topo, lado esquerdo, lado direito)
GOLD = ("#e6d3a3", "#a08a55", "#6f5e38")
CREAM = ("#f3ead8", "#c4b89f", "#948a75")
DARK = ("#2c2a25", "#1d1b18", "#141311")


def iso(x, y, z, ox, oy):
    return (ox + (x - y) * C, oy + (x + y) * S - z)


class Scene:
    def __init__(self, ox=1090, oy=300):
        self.ox, self.oy, self.out = ox, oy, []

    def pts(self, ps):
        return " ".join("%.1f,%.1f" % iso(*p, self.ox, self.oy) for p in ps)

    def poly(self, ps, fill, extra=""):
        self.out.append(f'<polygon points="{self.pts(ps)}" fill="{fill}" {extra}/>')

    def box(self, x, y, z, w, d, h, tone, shadow=False):
        if shadow:
            self.poly([(x + 14, y + 14, 0), (x + w + 34, y + 14, 0), (x + w + 34, y + d + 34, 0),
                       (x + 14, y + d + 34, 0)], "#000", 'opacity=".45" filter="url(#blur)"')
        t, l, r = tone
        self.poly([(x, y + d, z), (x + w, y + d, z), (x + w, y + d, z + h), (x, y + d, z + h)], l)
        self.poly([(x + w, y, z), (x + w, y + d, z), (x + w, y + d, z + h), (x + w, y, z + h)], r)
        self.poly([(x, y, z + h), (x + w, y, z + h), (x + w, y + d, z + h), (x, y + d, z + h)], t,
                  'stroke="#fff6dd" stroke-opacity=".35" stroke-width="1"')

    def coin(self, x, y, n, r=46):
        cx, cy = iso(x, y, 0, self.ox, self.oy)
        rx, ry = r, r * 0.58
        for i in range(n):
            y0 = cy - i * 17
            self.out.append(
                f'<path d="M{cx-rx},{y0-14} v14 a{rx},{ry} 0 0 0 {2*rx},0 v-14 z" fill="url(#side)"/>'
                f'<ellipse cx="{cx}" cy="{y0-14}" rx="{rx}" ry="{ry}" fill="#e6d3a3" stroke="#8a7646" stroke-width="1.5"/>'
                f'<ellipse cx="{cx}" cy="{y0-14}" rx="{rx*.66}" ry="{ry*.66}" fill="none" stroke="#a08a55" stroke-width="2"/>')

    def line(self, ps, color="#e6d3a3", width=3, extra=""):
        self.out.append(f'<polyline points="{self.pts(ps)}" fill="none" stroke="{color}" stroke-width="{width}" '
                        f'stroke-linecap="round" stroke-linejoin="round" {extra}/>')

    def dot(self, x, y, z, r, fill="#f3ead8"):
        cx, cy = iso(x, y, z, self.ox, self.oy)
        self.out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r*2.6}" fill="#e6d3a3" opacity=".18"/>'
                        f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r}" fill="{fill}"/>')

    def disc(self, x, y, z, r, fill, stroke="#6f5e38"):
        cx, cy = iso(x, y, z, self.ox, self.oy)
        self.out.append(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{r*1.22}" ry="{r*.71}" fill="{fill}" stroke="{stroke}" stroke-width="3"/>')

    def sheet(self, x, y, z, w, d, lines=True):
        self.box(x, y, z, w, d, 10, CREAM)
        if lines:
            for i in range(5):
                yy = y + 40 + i * (d - 80) / 4
                self.line([(x + 30, yy, z + 10), (x + w - (90 if i % 2 else 34), yy, z + 10)], "#8d8270", 5)


def bars(s):
    for i, h in enumerate([60, 105, 90, 165, 215, 300]):
        x = -250 + i * 92
        s.box(x, 40, 0, 62, 80, h, GOLD if i >= 4 else DARK, True)
    pts = [(-219 + i * 92, 80, h + 55) for i, h in enumerate([60, 105, 90, 165, 215, 300])]
    s.line(pts, "#f3ead8", 4)
    for p in pts:
        s.dot(*p, 7)
    s.coin(-90, 250, 5); s.coin(30, 250, 3)


def calendar(s):
    s.box(-230, -190, 0, 470, 400, 26, DARK, True)
    s.box(-230, -190, 26, 470, 70, 12, GOLD)
    random.seed(3)
    for r in range(4):
        for c in range(5):
            x, y = -205 + c * 90, -95 + r * 72
            hot = (r, c) in [(0, 3), (2, 1), (3, 4)]
            s.box(x, y, 26, 66, 52, 70 if hot else 10, GOLD if hot else CREAM)
    s.coin(330, 120, 2, 38)


def documents(s):
    for i in range(6):
        s.box(-190 + i * 3, -150 - i * 2, i * 24, 300, 330, 16, GOLD if i % 3 == 0 else DARK, i == 0)
    s.sheet(-170, -170, 150, 300, 330)
    s.box(170, 60, 0, 140, 180, 46, DARK, True); s.box(182, 72, 46, 116, 156, 14, GOLD)


def certificate(s):
    s.box(-250, -200, 0, 440, 420, 18, DARK, True)
    s.sheet(-215, -170, 40, 370, 360)
    s.disc(110, 130, 80, 78, "#c9b58a"); s.disc(110, 130, 94, 56, "#e6d3a3")
    s.line([(76, 134, 96), (102, 160, 96), (150, 96, 96)], "#3b3222", 12)


def token(s):
    s.box(-250, -90, 30, 340, 220, 34, GOLD, True)
    s.box(-215, -55, 64, 90, 80, 8, CREAM)
    for i in range(3):
        s.line([(-95, -45 + i * 34, 64), (60, -45 + i * 34, 64)], "#6f5e38", 7)
    s.line([(-215, 90, 64), (20, 90, 64)], "#6f5e38", 7)
    s.box(130, -200, 0, 190, 190, 24, DARK, True)
    s.disc(225, -105, 46, 74, "#1d1b18", "#c9b58a")
    s.line([(225, -105, 46), (225, -165, 46)], "#f3ead8", 6); s.line([(225, -105, 46), (268, -92, 46)], "#f3ead8", 6)


def stairs(s):
    for i, h in enumerate([55, 110, 175, 250]):
        s.box(-260 + i * 135, -60, 0, 125, 190, h, GOLD if i == 3 else DARK, True)
    tops = [(-198 + i * 135, 35, h + 45) for i, h in enumerate([55, 110, 175, 250])]
    s.line(tops, "#f3ead8", 4)
    for p in tops:
        s.dot(*p, 8)
    s.coin(170, 260, 3); s.coin(270, 260, 6)


def flow(s):
    s.box(-290, -40, 0, 180, 180, 90, DARK, True); s.box(150, -200, 0, 180, 180, 90, DARK, True)
    for i in range(3):
        s.sheet(-275, -25, 90 + i * 26, 150, 150, i == 2)
    s.coin(240, -110, 1, 50)
    s.line([(-90, 60, 30), (40, 60, 30), (40, -110, 30), (135, -110, 30)], "#e6d3a3", 6, 'stroke-dasharray="4 16"')
    for p in [(-70, 60, 30), (40, -30, 30), (110, -110, 30)]:
        s.dot(*p, 9)
    s.coin(100, 180, 7); s.coin(200, 180, 4); s.coin(300, 180, 2)


def pricing(s):
    for i, (n, x) in enumerate([(3, -240), (6, -130), (10, -20)]):
        s.coin(x, 60, n, 52)
    s.box(90, -130, 0, 200, 250, 38, GOLD, True)
    s.disc(130, -90, 38, 17, "#141311")
    s.line([(150, 70, 38), (240, -40, 38)], "#3b3222", 11)
    s.disc(155, -15, 38, 19, "none", "#3b3222"); s.disc(235, 45, 38, 19, "none", "#3b3222")


def layers(s):
    for i, tone in enumerate([DARK, GOLD, DARK, CREAM]):
        s.box(-180, -150, i * 88, 320, 300, 30, tone, i == 0)
        for x, y in [(-150, -120), (110, 120), (110, -120)]:
            if i < 3:
                s.line([(x, y, i * 88 + 30), (x, y, i * 88 + 88)], "#c9b58a", 2, 'opacity=".55"')
    for i, h in enumerate([28, 52, 84]):
        s.box(-110 + i * 85, -20, 294, 50, 50, h, GOLD)


def city(s):
    spec = [(-280, -120, 110, 190), (-140, -170, 100, 300), (-10, -220, 90, 230), (110, -190, 120, 370),
            (260, -150, 90, 170), (-200, 70, 110, 110), (-30, 40, 130, 170), (150, 60, 100, 90)]
    s.box(-262, -205, -20, 590, 410, 20, DARK, True)
    for i, (x, y, w, h) in enumerate(spec):
        tone = GOLD if i in (3, 6) else DARK
        x, y, w, h = x * .82, y * .82, int(w * .82), int(h * .78)
        s.box(x, y, 0, w, w, h, tone)
        for z in range(28, h - 14, 34):
            for k in range(14, w - 20, 30):
                s.line([(x + k, y + w, z), (x + k + 12, y + w, z)], "#f3ead8" if (k + z) % 3 else "#6f5e38", 5)


def svg(scene_fn, ox=1090, oy=330, scale=1.0, name=""):
    s = Scene(ox, oy)
    scene_fn(s)
    random.seed(name)
    grid = []
    for k in range(-14, 15):
        a, b = iso(k * 90, -1300, 0, ox, oy + 40), iso(k * 90, 1300, 0, ox, oy + 40)
        c, d = iso(-1300, k * 90, 0, ox, oy + 40), iso(1300, k * 90, 0, ox, oy + 40)
        grid += [f"M{a[0]:.0f},{a[1]:.0f}L{b[0]:.0f},{b[1]:.0f}", f"M{c[0]:.0f},{c[1]:.0f}L{d[0]:.0f},{d[1]:.0f}"]
    stars = "".join(f'<circle cx="{random.randint(620,1580)}" cy="{random.randint(30,690)}" r="{random.choice([1.5,2,2.5])}" fill="#e6d3a3" opacity="{random.uniform(.2,.7):.2f}"/>' for _ in range(34))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#090909"/><stop offset="1" stop-color="#191510"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#c9b58a" stop-opacity=".34"/><stop offset="1" stop-color="#c9b58a" stop-opacity="0"/></radialGradient>
<radialGradient id="fade" cx="{ox/W}" cy=".55" r=".55"><stop offset=".2" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
<linearGradient id="side" x1="0" x2="1"><stop offset="0" stop-color="#c9b58a"/><stop offset="1" stop-color="#6f5e38"/></linearGradient>
<mask id="m"><rect width="{W}" height="{H}" fill="url(#fade)"/></mask>
<filter id="blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>
<path d="{"".join(grid)}" stroke="#c9b58a" stroke-opacity=".17" fill="none" mask="url(#m)"/>
<ellipse cx="{ox}" cy="{oy+40}" rx="600" ry="420" fill="url(#glow)"/>
<circle cx="{ox+40}" cy="{oy}" r="300" fill="none" stroke="#c9b58a" stroke-opacity=".22"/>
<circle cx="{ox+40}" cy="{oy}" r="390" fill="none" stroke="#c9b58a" stroke-opacity=".10"/>
{stars}
{"".join(s.out)}
</svg>'''


BANNERS = {
    "home": (city, 1090, 400), "servicos": (layers, 1100, 500), "santo-andre": (city, 1090, 400),
    "blog": (documents, 1100, 340),
    "mei-estourou-o-limite": (stairs, 1090, 380),
    "documentos-para-pedir-ao-contador-antigo": (documents, 1100, 340),
    "certidao-positiva-o-que-fazer": (certificate, 1120, 360),
    "certificado-digital-vencendo": (token, 1070, 390),
    "como-saber-se-a-empresa-da-lucro": (bars, 1100, 360),
    "o-que-terceirizar-no-financeiro": (flow, 1090, 380),
    "controladoria-pme-por-onde-comecar": (calendar, 1090, 350),
    "modelo-financeiro-integrado-mfi": (layers, 1100, 500),
    "precificacao-e-margem-de-contribuicao": (pricing, 1110, 370),
}

if __name__ == "__main__":
    import cairosvg
    os.makedirs("public/banners/og", exist_ok=True)
    for name, (fn, ox, oy) in BANNERS.items():
        data = svg(fn, ox, oy, name=name)
        open(f"public/banners/{name}.svg", "w").write(data)
        # Versão PNG para o compartilhamento em redes (og:image não aceita SVG).
        cairosvg.svg2png(bytestring=data.encode(), write_to=f"public/banners/og/{name}.png", output_width=1200)
