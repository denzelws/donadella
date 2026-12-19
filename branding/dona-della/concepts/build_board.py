#!/usr/bin/env python3
"""Greyscale comparison board for the three finalist concepts (HTML referencing sketches/*.svg)."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))

CONCEPTS = [
    ("a-hastes", "A — Hastes", "Wordmark alto contraste",
     "Hastes altas e firmes de mesma altura desenham a postura de quem é dona de si; "
     "haste forte = transformação, junção fina = cuidado."),
    ("b-nucleo", "B — Núcleo", "Wordmark unicase monolinear",
     "Todas as curvas nascem do mesmo círculo: o núcleo é constante (identidade, cuidado), "
     "a forma ao redor muda (transformação)."),
    ("c-luz", "C — Linha de luz", "Wordmark de peso com corte",
     "Uma única linha de luz atravessa o nome à mesma altura — a mecha como luz, não como fio; "
     "cada letra segue inteira."),
]

CSS = """
*{box-sizing:border-box}body{margin:0;font:14px/1.4 system-ui,sans-serif;color:#111;background:#fff;width:1600px}
h1{font-size:22px;margin:28px 40px 4px}p.sub{margin:0 40px 18px;color:#555}
section{border-top:1px solid #ddd;padding:22px 40px 26px;display:grid;grid-template-columns:300px 1fr;gap:28px}
.meta h2{font-size:19px;margin:0 0 4px}.meta .t{color:#666;font-size:13px;margin-bottom:10px}
.meta .idea{font-size:14px}
.row{display:flex;align-items:center;gap:36px;margin-bottom:16px}
.lbl{font-size:11px;color:#888;text-transform:uppercase;letter-spacing:.08em;width:90px;flex:none}
.big img{height:96px}.mono img{height:96px}
.small{display:flex;align-items:flex-end;gap:22px}
.small img{display:block}
.dark{background:#111;padding:14px 20px;display:flex;gap:30px;align-items:center}
.dark img{filter:invert(1);height:44px}
.cap{font-size:10px;color:#999;margin-top:3px}
"""


def section(key, title, kind, idea):
    s = f"sketches/{key}-spaced.svg"
    c = f"sketches/{key}-continuous.svg"
    m = f"sketches/{key}-monogram.svg"
    smalls = "".join(
        f'<div><img src="{s}" style="height:{h}px"><div class="cap">{h}px</div></div>'
        for h in (32, 20, 14))
    smalls += "".join(
        f'<div><img src="{m}" style="height:{h}px"><div class="cap">DD {h}px</div></div>'
        for h in (32, 16))
    return f"""
<section>
  <div class="meta"><h2>{title}</h2><div class="t">{kind}</div><div class="idea">{idea}</div></div>
  <div>
    <div class="row big"><div class="lbl">Dona Della</div><img src="{s}"></div>
    <div class="row big"><div class="lbl">donadella</div><img src="{c}"></div>
    <div class="row"><div class="lbl">Monograma (secundário)</div>
      <div class="mono"><img src="{m}"></div>
      <div class="small">{smalls}</div>
    </div>
    <div class="row"><div class="lbl">Reverso</div>
      <div class="dark"><img src="{s}"><img src="{c}"><img src="{m}"></div></div>
  </div>
</section>"""


def build():
    html = (f"<!doctype html><html lang=pt-BR><head><meta charset=utf-8><style>{CSS}</style></head><body>"
            "<h1>Dona Della — três finalistas (esboço, preto e branco)</h1>"
            "<p class=sub>Conceitos a ~70–80% de acabamento. Sem cor, sem refinamento óptico final. "
            "Letras construídas como vetores próprios (sem fontes).</p>"
            + "".join(section(*c) for c in CONCEPTS) + "</body></html>")
    path = os.path.join(HERE, "board.html")
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(html)
    return path


if __name__ == "__main__":
    print("wrote", build())
