#!/usr/bin/env python3
"""Dona Della — direction C "Linha de luz", refinement (black only).

Every letter is cut by one horizontal light band, so each glyph splits into a top and a
bottom piece. Each piece is drawn as ONE closed contour from exact elliptical arcs and
straight segments (no overlapping primitives, no clipPath, no <text>, no fonts).

Coordinates are y-up with baseline = 0; output flips to SVG y-down.
Arc rule after the flip: increasing parametric angle -> sweep 0, decreasing -> sweep 1.
"""
import math
import os

HERE = os.path.dirname(os.path.abspath(__file__))

# ----------------------------------------------------------------------------- metrics
XH = 100      # x-height
OV = 1.5      # overshoot of round forms (top and bottom)
ASC = 148     # ascender (d, l)
CAP = 140     # cap height (D)
S = 24        # lowercase stem
T = 20        # lowercase horizontal thickness (thinner than stems, optical)
SD = 26       # D stem (caps slightly heavier)
TD = 22       # D horizontals
DW = 112      # D width
DFLAT = 40    # D: straight run before the bowl
E_BAR = 42    # e: bottom of crossbar (top of crossbar = band bottom)
E_TERM = 24   # e: height of the horizontal terminal cut

W = 100                               # round lowercase width
EO = (50.0, 50.0, 50.0, 50.0 + OV)    # outer bowl ellipse (cx, cy, rx, ry)
EI = (50.0, 50.0, 50.0 - S, 50.0 + OV - T)
DO = (DFLAT, CAP / 2, DW - DFLAT, CAP / 2)
DI = (DFLAT, CAP / 2, DW - DFLAT - SD, CAP / 2 - TD)


def fmt(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def P(e, t):
    cx, cy, rx, ry = e
    r = math.radians(t)
    return cx + rx * math.cos(r), cy + ry * math.sin(r)


def t_y(e, y, side):
    a = math.degrees(math.asin((y - e[1]) / e[3]))
    return a if side == "r" else 180 - a


def t_x(e, x, half):
    a = math.degrees(math.acos((x - e[0]) / e[2]))
    return a if half == "up" else -a


class Path:
    def __init__(self, dx=0.0, dy=0.0):
        self.dx, self.dy, self.cmds, self.pts = dx, dy, [], []

    def _p(self, x, y):
        x, y = x + self.dx, y + self.dy
        self.pts.append((x, y))
        return f"{fmt(x)} {fmt(-y)}"

    def M(self, x, y):
        self.cmds.append("M" + self._p(x, y))
        return self

    def L(self, x, y):
        self.cmds.append("L" + self._p(x, y))
        return self

    def A(self, e, t0, t1):
        large = 1 if abs(t1 - t0) > 180 else 0
        sweep = 0 if t1 > t0 else 1
        for k in range(1, 8):  # extrema for the bounding box
            tk = t0 + (t1 - t0) * k / 8
            self.pts.append((P(e, tk)[0] + self.dx, P(e, tk)[1] + self.dy))
        x, y = P(e, t1)
        self.cmds.append(f"A{fmt(e[2])} {fmt(e[3])} 0 {large} {sweep} " + self._p(x, y))
        return self

    def Z(self):
        self.cmds.append("Z")
        return self

    def d(self):
        return "".join(self.cmds)


def rect(x0, y0, x1, y1):
    return lambda p: p.M(x0, y0).L(x1, y0).L(x1, y1).L(x0, y1).Z()


# ----------------------------------------------------------------------------- glyphs
# Each glyph: (list of contour builders taking (Path, b0, b1), advance width, left side, right side)

def o_top(p, b0, b1):
    a1, a2 = t_y(EO, b1, "r"), t_y(EI, b1, "r")
    p.M(*P(EO, a1)).A(EO, a1, 180 - a1).L(*P(EI, 180 - a2)).A(EI, 180 - a2, a2).Z()


def o_bottom(p, b0, b1):
    a3, a4 = t_y(EO, b0, "r"), t_y(EI, b0, "r")
    p.M(*P(EO, 180 - a3)).A(EO, 180 - a3, 360 + a3).L(*P(EI, 360 + a4)).A(EI, 360 + a4, 180 - a4).Z()


def bowl_stem_top(h):
    def build(p, b0, b1):
        xs = W - S
        tx = t_x(EO, xs, "up")
        a1, a2 = t_y(EO, b1, "r"), t_y(EI, b1, "r")
        (p.M(W, b1).L(W, h).L(xs, h).L(*P(EO, tx)).A(EO, tx, 180 - a1)
          .L(*P(EI, 180 - a2)).A(EI, 180 - a2, a2).Z())
    return build


def bowl_stem_bottom(p, b0, b1):
    xs = W - S
    tx = t_x(EO, xs, "up")
    a3, a4 = t_y(EO, b0, "r"), t_y(EI, b0, "r")
    (p.M(*P(EO, 180 - a3)).A(EO, 180 - a3, 360 - tx).L(xs, 0).L(W, 0).L(W, b0)
      .L(*P(EI, 360 + a4)).A(EI, 360 + a4, 180 - a4).Z())


def n_top(p, b0, b1):
    tx = t_x(EO, S, "up")
    a1, a2 = t_y(EO, b1, "r"), t_y(EI, b1, "r")
    (p.M(0, b1).L(0, XH).L(S, XH).L(*P(EO, tx)).A(EO, tx, a1)
      .L(*P(EI, a2)).A(EI, a2, 180 - a2).Z())


def n_bottom_right(p, b0, b1):
    a3, a4 = t_y(EO, b0, "r"), t_y(EI, b0, "r")
    p.M(W - S, 0).L(W, 0).L(*P(EO, 0)).A(EO, 0, a3).L(*P(EI, a4)).A(EI, a4, 0).Z()


def e_bottom(p, b0, b1):
    a3 = t_y(EO, b0, "r")
    to_term = 360 + t_y(EO, E_TERM, "r")
    ti_term = 360 + t_y(EI, E_TERM, "r")
    ti_bar = t_y(EI, E_BAR, "l")
    to_bar = 360 + t_y(EO, E_BAR, "r")
    (p.M(*P(EO, 180 - a3)).A(EO, 180 - a3, to_term).L(*P(EI, ti_term)).A(EI, ti_term, ti_bar)
      .L(*P(EO, to_bar)).A(EO, to_bar, 360 + a3).Z())


def D_bottom(p, b0, b1):
    to = 360 + t_y(DO, b0, "r")
    ti = 360 + t_y(DI, b0, "r")
    (p.M(0, 0).L(DFLAT, 0).A(DO, 270, to).L(*P(DI, ti)).A(DI, ti, 270)
      .L(SD, TD).L(SD, b0).L(0, b0).Z())


def D_top(p, b0, b1):
    ti = t_y(DI, b1, "r")
    to = t_y(DO, b1, "r")
    (p.M(0, b1).L(SD, b1).L(SD, CAP - TD).L(DFLAT, CAP - TD).A(DI, 90, ti)
      .L(*P(DO, to)).A(DO, to, 90).L(0, CAP).Z())


GLYPHS = {
    "o": ([o_top, o_bottom], W, "r", "r"),
    "a": ([bowl_stem_top(XH), bowl_stem_bottom], W, "r", "s"),
    "d": ([bowl_stem_top(ASC), bowl_stem_bottom], W, "r", "s"),
    "n": ([n_top, lambda p, b0, b1: rect(0, 0, S, b0)(p), n_bottom_right], W, "s", "s"),
    "e": ([o_top, e_bottom], W, "r", "r"),
    "l": ([lambda p, b0, b1: rect(0, b1, S, ASC)(p), lambda p, b0, b1: rect(0, 0, S, b0)(p)], S, "s", "s"),
    "D": ([D_top, D_bottom], DW, "s", "r"),
}

# ----------------------------------------------------------------------------- cuts
REGULAR = dict(band=(58, 63), sb={"s": 9, "r": 5}, space=44,
               kern={"Do": -2, "De": -2, "la": -1})
SMALL = dict(band=(56, 65), sb={"s": 14, "r": 10}, space=56,
             kern={"Do": -2, "De": -2, "la": -1})


def set_line(text, cut, dy=0.0):
    b0, b1 = cut["band"]
    paths, x, prev, prev_rs = [], 0.0, None, None
    for ch in text:
        if ch == " ":
            x += cut["space"]
            prev = None
            continue
        builders, w, ls, rs = GLYPHS[ch]
        if prev is not None:
            x += cut["sb"][prev_rs] + cut["sb"][ls] + cut["kern"].get(prev + ch, 0)
        for b in builders:
            p = Path(x, dy)
            b(p, b0, b1)
            paths.append(p)
        x += w
        prev, prev_rs = ch, rs
    return paths


def to_svg(paths, title, pad_ratio=0.18):
    xs = [pt[0] for p in paths for pt in p.pts]
    ys = [pt[1] for p in paths for pt in p.pts]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    pad = pad_ratio * (y1 - y0)
    vb = (math.floor(x0 - pad), math.floor(-(y1 + pad)),
          math.ceil(x1 - x0 + 2 * pad), math.ceil(y1 - y0 + 2 * pad))
    d = "".join(p.d() for p in paths)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(str(v) for v in vb)}">'
            f'<title>{title}</title><path d="{d}"/></svg>\n')


def monogram(cut, gap=12):
    b0, b1 = cut["band"]
    paths = []
    for dx in (0, DW + gap):
        for b in GLYPHS["D"][0]:
            p = Path(dx)
            b(p, b0, b1)
            paths.append(p)
    return paths


def build(version="v3"):
    out = {}
    out[f"dona-della-{version}-horizontal"] = to_svg(set_line("Dona Della", REGULAR),
                                                     "Dona Della — horizontal")
    out[f"dona-della-{version}-horizontal-small"] = to_svg(set_line("Dona Della", SMALL),
                                                           "Dona Della — horizontal, small-size cut")
    stack = set_line("Della", REGULAR) + set_line("Dona", REGULAR, dy=ASC + 36)
    out[f"dona-della-{version}-stacked"] = to_svg(stack, "Dona Della — stacked")
    out[f"dona-della-{version}-monogram"] = to_svg(monogram(REGULAR), "Dona Della — DD monogram")
    out[f"dona-della-{version}-monogram-small"] = to_svg(monogram(SMALL, gap=16),
                                                         "Dona Della — DD monogram, small-size cut")
    for name, data in out.items():
        with open(os.path.join(HERE, name + ".svg"), "w", encoding="utf-8") as fh:
            fh.write(data)
    return sorted(out)


if __name__ == "__main__":
    for n in build():
        print("wrote", n + ".svg")
