#!/usr/bin/env python3
"""Exploratory wordmark/monogram sketches for Dona Della (concept stage, black only).

Letters are constructed from rectangles and elliptical ring arcs; no fonts, no <text>.
Internal coordinates are y-up (baseline = 0); output flips to SVG y-down.
Pieces are separate paths (unions not merged yet); concept C uses a clipPath for the
light line. Both are acceptable only at concept stage.
"""
import math
import os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "sketches")


def f(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


def pt(x, y):
    return f"{f(x)} {f(-y)}"


def rect(x0, y0, x1, y1):
    return dict(kind="rect", a=(x0, y0, x1, y1))


def ring(cx, cy, ro, ri):
    return dict(kind="ring", a=(cx, cy, ro, ri))


def arc(cx, cy, ro, ri, t1, t2):
    return dict(kind="arc", a=(cx, cy, ro, ri, t1, t2))


def ell(cx, cy, r, t):
    t = math.radians(t)
    return cx + r[0] * math.cos(t), cy + r[1] * math.sin(t)


def render(prim, dx):
    k, a = prim["kind"], prim["a"]
    if k == "rect":
        x0, y0, x1, y1 = a
        x0, x1 = x0 + dx, x1 + dx
        return f"M{pt(x0, y0)}H{f(x1)}V{f(-y1)}H{f(x0)}Z", (x0, y0, x1, y1), False
    if k == "ring":
        cx, cy, ro, ri = a
        cx += dx
        d = ""
        for r, sweep in ((ro, 1), (ri, 0)):
            p0, p1 = (cx + r[0], cy), (cx - r[0], cy)
            d += (f"M{pt(*p0)}A{f(r[0])} {f(r[1])} 0 1 {sweep} {pt(*p1)}"
                  f"A{f(r[0])} {f(r[1])} 0 1 {sweep} {pt(*p0)}Z")
        return d, (cx - ro[0], cy - ro[1], cx + ro[0], cy + ro[1]), True
    if k == "arc":
        cx, cy, ro, ri, t1, t2 = a
        cx += dx
        large = 1 if (t2 - t1) > 180 else 0
        o1, o2 = ell(cx, cy, ro, t1), ell(cx, cy, ro, t2)
        i1, i2 = ell(cx, cy, ri, t1), ell(cx, cy, ri, t2)
        d = (f"M{pt(*o1)}A{f(ro[0])} {f(ro[1])} 0 {large} 0 {pt(*o2)}"
             f"L{pt(*i2)}A{f(ri[0])} {f(ri[1])} 0 {large} 1 {pt(*i1)}Z")
        xs = [o1[0], o2[0]]
        ys = [o1[1], o2[1]]
        for t in (0, 90, 180, 270, 360):
            if t1 <= t <= t2:
                x, y = ell(cx, cy, ro, t)
                xs.append(x)
                ys.append(y)
        return d, (min(xs), min(ys), max(xs), max(ys)), False
    raise ValueError(k)


# ----------------------------------------------------------------------------- styles

class Style:
    """Parametric letter construction. Each glyph -> (prims, ink_width, left, right side types)."""

    def __init__(self, **kw):
        self.__dict__.update(kw)

    def bowl(self, cx):
        return ring(cx, self.cy, self.ro, self.ri)

    def g_o(self):
        w = 2 * self.ro[0]
        return [self.bowl(self.ro[0])], w, "r", "r"

    def g_a(self):
        w = 2 * self.ro[0]
        return [self.bowl(self.ro[0]), rect(w - self.stem, 0, w, self.xh)], w, "r", "s"

    def g_d(self):
        w = 2 * self.ro[0]
        return [self.bowl(self.ro[0]), rect(w - self.stem, 0, w, self.asc)], w, "r", "s"

    def g_n(self):
        w = 2 * self.ro[0]
        cx = self.ro[0]
        return [rect(0, 0, self.stem, self.xh),
                arc(cx, self.cy, self.ro, self.ri, 0, 180),
                rect(w - self.stem, 0, w, self.cy)], w, "s", "s"

    def g_e(self):
        w = 2 * self.ro[0]
        cx = self.ro[0]
        bar = self.ebar
        y = self.cy + self.ebar_dy
        return [arc(cx, self.cy, self.ro, self.ri, 0, 360 - self.e_open),
                rect(cx - self.ri[0] - 0.5, y - bar / 2, w, y + bar / 2)], w, "r", "r"

    def g_l(self):
        return [rect(0, 0, self.stem, self.asc)], self.stem, "s", "s"

    def g_D(self):
        s, h, w = self.cstem, self.cap, self.cw
        flat = self.cflat
        ry = h / 2
        rx = w - s / 2 - flat
        cx = s / 2 + flat
        thin = self.chair
        pr = [rect(0, 0, s, h), arc(cx, ry, (rx, ry), (rx - self.cthick, ry - thin), -90, 90)]
        if flat > 0:
            pr += [rect(s / 2, h - thin, cx + 0.5, h), rect(s / 2, 0, cx + 0.5, thin)]
        return pr, w, "s", "r"

    def glyph(self, ch):
        return getattr(self, "g_" + ch)()


def set_text(style, text, track=0.0, space=None, kern=None):
    """Lay out text; returns list of (path, bbox, evenodd)."""
    kern = kern or {}
    out, x, prev, prev_rs = [], 0.0, None, None
    space = style.space if space is None else space
    for ch in text:
        if ch == " ":
            x += space
            prev = None
            continue
        prims, w, ls, rs = style.glyph(ch)
        if prev is not None:
            x += style.sb[prev_rs] + style.sb[ls] + track + kern.get(prev + ch, 0)
        for p in prims:
            out.append(render(p, x))
        x += w
        prev, prev_rs = ch, rs
    return out


def bounds(items):
    xs0 = min(b[0] for _, b, _ in items)
    ys0 = min(b[1] for _, b, _ in items)
    xs1 = max(b[2] for _, b, _ in items)
    ys1 = max(b[3] for _, b, _ in items)
    return xs0, ys0, xs1, ys1


def svg(items, title, pad=0.12, clip=None, fill="#000"):
    x0, y0, x1, y1 = bounds(items)
    w, h = x1 - x0, y1 - y0
    p = pad * max(w, h) if w / max(h, 1) < 2 else pad * h
    vb = (x0 - p, -(y1 + p), w + 2 * p, h + 2 * p)
    body = []
    for d, _, eo in items:
        rule = ' fill-rule="evenodd"' if eo else ""
        body.append(f'<path d="{d}"{rule}/>')
    defs, gopen = "", "<g>"
    if clip:
        ya, yb = clip
        bigx0, bigx1 = vb[0], vb[0] + vb[2]
        defs = ('<defs><clipPath id="light">'
                f'<rect x="{f(bigx0)}" y="{f(vb[1])}" width="{f(vb[2])}" height="{f(-yb - vb[1])}"/>'
                f'<rect x="{f(bigx0)}" y="{f(-ya)}" width="{f(bigx1 - bigx0)}" height="{f(vb[1] + vb[3] + ya)}"/>'
                '</clipPath></defs>')
        gopen = '<g clip-path="url(#light)">'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(f(v) for v in vb)}" '
            f'fill="{fill}"><title>{title}</title>{defs}{gopen}{"".join(body)}</g></svg>\n')


# ----------------------------------------------------------------------------- concepts

# A — Hastes: high contrast (thick verticals, hairline horizontals); ascenders = cap height = 2.1 x-height.
A = Style(
    xh=100, asc=210, cap=210, stem=22, cy=50, ro=(48, 51), ri=(28, 45),
    ebar=6, ebar_dy=4, e_open=38,
    cstem=24, cw=120, cflat=0, cthick=24, chair=6,
    sb={"s": 9, "r": 6}, space=64,
)

# B — Núcleo: monoline, one circle (r 49 / 40) generates every curve; unicase D at x-height;
# round letters touch inside each word (chain of identical cores).
B = Style(
    xh=98, asc=172, cap=98, stem=9, cy=49, ro=(49, 49), ri=(40, 40),
    ebar=9, ebar_dy=0, e_open=42,
    cstem=9, cw=86, cflat=32, cthick=9, chair=9,
    sb={"s": 13, "r": 9}, space=74,
)

# C — Linha de luz: heavy, low contrast; one horizontal light line crosses every letter.
C = Style(
    xh=100, asc=152, cap=140, stem=30, cy=50, ro=(52, 51), ri=(22, 27),
    ebar=20, ebar_dy=2, e_open=40,
    cstem=32, cw=112, cflat=6, cthick=32, chair=26,
    sb={"s": 6, "r": 4}, space=46,
)
C_LIGHT = (60, 67)


def mono_A():
    st = A
    d1, _, _, _ = st.g_D()
    shift = st.cw - st.cstem
    items = [render(p, 0) for p in d1] + [render(p, shift) for p in d1]
    return items


def mono_B():
    st = B
    D, wD, _, _ = st.g_D()
    d, _, _, _ = st.g_d()
    return [render(p, 0) for p in D] + [render(p, wD) for p in d]


def mono_C():
    st = C
    D, wD, _, _ = st.g_D()
    return [render(p, 0) for p in D] + [render(p, wD + st.sb["r"] + 2) for p in D]


def build():
    os.makedirs(OUT, exist_ok=True)
    files = {}
    jobs = [
        ("a-hastes-spaced", A, "Dona Della", {}, None, None),
        ("a-hastes-continuous", A, "donadella", {}, None, None),
        ("b-nucleo-spaced", B, "Dona Della", {"r": 0, "s": 3}, None, None),
        ("b-nucleo-continuous", B, "donadella", {"r": 0, "s": 3}, None, None),
        ("c-luz-spaced", C, "Dona Della", {}, None, C_LIGHT),
        ("c-luz-continuous", C, "donadella", {}, None, C_LIGHT),
    ]
    for name, st, text, sb_override, _, clip in jobs:
        saved = st.sb
        if sb_override:
            st.sb = sb_override
        items = set_text(st, text)
        st.sb = saved
        files[name] = svg(items, f"Dona Della — {name} (concept sketch)", clip=clip)
    files["a-hastes-monogram"] = svg(mono_A(), "Dona Della — A monogram (concept sketch)")
    files["b-nucleo-monogram"] = svg(mono_B(), "Dona Della — B monogram (concept sketch)")
    files["c-luz-monogram"] = svg(mono_C(), "Dona Della — C monogram (concept sketch)", clip=C_LIGHT)
    for name, data in files.items():
        with open(os.path.join(OUT, name + ".svg"), "w", encoding="utf-8") as fh:
            fh.write(data)
    return sorted(files)


if __name__ == "__main__":
    for n in build():
        print("wrote", os.path.join("sketches", n + ".svg"))
