"""Copie projet NutriDash du générateur bande-annonce : ajoute `kind: "shot"` (capture fixe de face, non déformée, poussée lente,
sous-titre) et `ls` (espacement des lettres) sur titlecard, et `cap_at` (délai d'apparition du sous-titre d'une carte `shot`, 1,4 s par défaut).
Style BANDE-ANNONCE CINÉMA : ouverture à froid (tic-tac), drop, montage de cartes plein cadre (un mot géant), silence, deuxième drop,
révélation, carton-titre, CTA, boucle. Coupes sèches, faux letterbox, grain de pellicule, fuite de lumière.

Tout est une liste de CARTES (`cards`) dont la durée est exprimée en temps forts (`beats`, fractions permises : 0.5, 1, 2…).
Type de carte (`kind`) : "text" (défaut) · "countdown" (compte à rebours) · "reveal" (titre + balayage de lumière + sous-titre)
· "titlecard" (logo + nom) · "cta" (bouton + adresse, lus dans `finale`). Options : `size`, `bg`, `color`, `small` (texte en bas de casse),
`drop` (choc : flash, fuite de lumière, boom), `hit` (coup sec), `silence` (la musique se coupe), `riser` (montée avant la carte),
`ticks` (clics par temps), `glitch` (décalage RVB à l'arrivée).
La musique démarre au premier `drop` (avant : silence + tic-tac). La dernière image reprend la première (`loop`).

Usage : cd <reel>/composition && python3 <skill>/generateurs/bande-annonce/generer-reel.py spec.json
Spec : voir spec.exemple.json et generateurs/LISEZMOI.md.
"""
import html as _html
import os
import sys
sys.path.insert(0, os.path.expanduser("~/.claude/skills/reel-instagram/generateurs"))
from lib_reel import *  # noqa

DEFAULTS = deep_merge(DEFAULT_COMMON, {
    "cards": [],
    "look": {"leak": ["255,140,60", "255,60,120"], "bars": [250, 320]},
    "palette": {"bg": "#031b1a", "bg2": "#031b1a", "ink": "#ffffff", "ink2": "#99f6e4", "accent": "#5eead4",
                "accent_dark": "#0f766e", "on_accent": "#ffffff"},
    "music": {"bpm": 120.19, "first_beat": 0.0, "media_start": 3.019, "volume": 0.8},
})
spec = load_spec(DEFAULTS)
pal, cards, look = spec["palette"], spec["cards"], spec["look"]
if len(cards) < 6:
    sys.exit("Il faut au moins 6 cartes (ouverture, montage, révélation, CTA).")
grid = Grid(spec["music"])
P = grid.period
PALNAMES = {"accent": pal["accent"], "accent_dark": pal["accent_dark"], "ink": pal["ink"], "ink2": pal["ink2"], "bg": pal["bg"], "bg2": pal["bg2"]}


def col(v, default):
    v = v or default
    return PALNAMES.get(v, v)


def esc(s):
    return _html.escape(str(s), quote=False).replace("\n", "<br />")


# ---------------------------------------------------------------- temps
b = 0.0
for c in cards:
    c.setdefault("kind", "text")
    c["beats"] = float(c.get("beats", {"cta": 6, "reveal": 6, "titlecard": 4, "countdown": 4}.get(c["kind"], 2)))
    c["s"] = grid.t(b); b += c["beats"]; c["e"] = grid.t(b)
first_drop = next((i for i, c in enumerate(cards) if c.get("drop")), None)
if first_drop is None:
    sys.exit("Au moins une carte doit porter `drop` (le premier choc lance la musique).")
T_drop = cards[first_drop]["s"]
cta_i = next((i for i, c in enumerate(cards) if c["kind"] == "cta"), len(cards) - 1)
T_end = cards[-1]["e"]
loop = spec["loop"]
T_loop = round(T_end + 0.3, 3) if loop else None
D = round((T_loop + P) if loop else T_end, 1)
if loop:
    D = max(D, round(T_loop + 0.5, 1))
music = dict(spec["music"])
music["start"] = T_drop
music["cuts"] = [(c["s"], c["e"]) for c in cards if c.get("silence")]

# ---------------------------------------------------------------- audio
audio = Audio(music, D)
for i, c in enumerate(cards):
    s, e = c["s"], c["e"]
    tk = float(c.get("ticks", 0))
    if tk:
        m = 0
        while s + m * P / tk < e - 0.02:
            audio.sfx("click", s + m * P / tk, 0.55 if s < T_drop else 0.7, duck=False); m += 1
    if c.get("riser", i == first_drop):
        audio.sfx("riser_long", max(0.0, s - 1.6), 0.7, duck=False)
    if c.get("drop"):
        audio.sfx("boom", s, 0.9, duck=False)
        if i == first_drop or c["kind"] == "reveal":
            audio.sfx("braam", s, 0.85 if c["kind"] == "reveal" else 0.8, duck=False)
        if i == first_drop:
            audio.sfx("hit", s, 0.7, duck=False)
    elif c.get("hit"):
        audio.sfx("hit", s, 0.6, duck=False)
    if c["kind"] == "reveal":
        audio.sfx("click", s + 1.1, 0.8, duck=False)
    if c["kind"] == "titlecard":
        audio.sfx("bong", s, 0.8, duck=False)
    if c["kind"] == "cta":
        audio.sfx("bong", s + 0.1, 0.6, duck=False)

# ---------------------------------------------------------------- DOM
logo = spec["brand"].get("logo")
cards_html = []
for i, c in enumerate(cards):
    k = c["kind"]
    if k == "reveal":
        bg, fg, fs = col(c.get("bg"), "radial-gradient(ellipse at 50% 45%, var(--accent-dark) 0%, var(--bg2) 62%, #000 100%)"), col(c.get("color"), "ink"), c.get("size", 124)
        inner = f'{esc(c["text"])}<div class="sweep" id="sw"></div><div class="sub3" id="sub3">{esc(c.get("sub", ""))}</div>'
    elif k == "countdown":
        bg, fg, fs = col(c.get("bg"), "#000"), col(c.get("color"), "ink"), c.get("size", 330)
        inner = f'<span id="tm">{int(c.get("from", 120)) // 60:02d}:{int(c.get("from", 120)) % 60:02d}</span><div class="sub2">{esc(c.get("label", ""))}</div>'
    elif k == "titlecard":
        bg, fg, fs = col(c.get("bg"), "#000"), col(c.get("color"), "ink"), c.get("size", 64)
        img = f'<img id="logo" src="{logo}" alt="" />' if logo else ""
        ls = c.get("ls", 14)
        inner = f'{img}<div class="ttl" style="letter-spacing:{ls}px;font-size:{fs}px">{esc(c.get("title", ""))}</div><div class="ttl2">{esc(c.get("subtitle", ""))}</div>'
    elif k == "shot":
        bg, fg, fs = col(c.get("bg"), "#10201A"), col(c.get("color"), "ink"), c.get("size", 54)
        w = int(c.get("width", 960))
        inner = (f'<img class="shot" id="shot{i}" src="{c["src"]}" alt="" style="width:{w}px" />'
                 f'<div class="shotcap" id="cap{i}" style="font-size:{fs}px">{esc(c.get("caption", ""))}</div>')
    elif k == "cta":
        f = spec["finale"]
        bg, fg, fs = col(c.get("bg"), "radial-gradient(ellipse at 50% 40%, var(--accent-dark) 0%, var(--bg2) 70%, #000 100%)"), col(c.get("color"), "ink"), c.get("size", 62)
        inner = f'<div id="cta">{esc(f["cta"])}<i id="cshine"></i></div><div id="url">{esc(f["url"])}</div>'
    else:
        bg, fg, fs = col(c.get("bg"), "#000"), col(c.get("color"), "ink"), c.get("size", 110)
        inner = f'<span class="sm">{esc(c["text"])}</span>' if c.get("small") else esc(c["text"])
    cards_html.append(f'      <div class="card" id="c{i}" style="background:{bg};color:{fg}"><div class="in" style="font-size:{fs}px">{inner}</div></div>')
if loop:
    c0 = cards[0]
    cards_html.append(f'      <div class="card" id="cL" style="background:{col(c0.get("bg"), "#000")};color:{col(c0.get("color"), "ink")}">'
                      f'<div class="in" style="font-size:{c0.get("size", 110)}px">{"<span class=sm>" + esc(c0["text"]) + "</span>" if c0.get("small") else esc(c0["text"])}</div></div>')

body = f"""
{chr(10).join(cards_html)}
      <div id="leak"></div>
      <div id="grain"></div>
      <div class="bar" id="bt"></div><div class="bar" id="bb"></div>
      <div id="flash"></div>
{audio.html()}"""

lk1, lk2 = look["leak"]
css = base_css(pal).replace("#root { position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(180deg, var(--bg) 0%, var(--bg2) 100%); }",
                            "#root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #000; }") + f"""
      .card {{ position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center; opacity: 0; overflow: hidden; }}
      #c0 {{ opacity: 1; }}
      .in {{ font-weight: 900; text-transform: uppercase; letter-spacing: -3px; line-height: 0.95; transform-origin: 50% 50%; }}
      .sm {{ display: inline-block; font-weight: 800; text-transform: none; letter-spacing: 2px; }}
      .sub2 {{ margin-top: 24px; font-size: 70px; font-weight: 800; letter-spacing: 12px; color: var(--accent); }}
      #tm {{ font-variant-numeric: tabular-nums; letter-spacing: -6px; }}
      .sub3 {{ position: absolute; left: 0; right: 0; top: 118%; font-size: 56px; letter-spacing: -1px; text-transform: none; font-weight: 800; color: var(--ink2); opacity: 0; line-height: 1.1; }}
      .sweep {{ position: absolute; top: -20%; bottom: -20%; width: 260px; left: -400px; transform: skewX(-18deg); background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0)); mix-blend-mode: overlay; }}
      .card .in:has(.sweep) {{ position: relative; }}
      #logo {{ display: block; width: 230px; height: 230px; border-radius: 52px; margin: 0 auto 50px; box-shadow: 0 0 140px rgba(255,255,255,0.18); object-fit: cover; }}
      .ttl {{ font-size: 64px; font-weight: 800; letter-spacing: 14px; text-transform: none; }}
      .ttl2 {{ margin-top: 26px; font-size: 40px; font-weight: 800; letter-spacing: 12px; color: var(--accent); text-transform: none; }}
      #cta {{ display: inline-block; background: var(--accent-dark); color: var(--on-accent); font-size: 70px; font-weight: 800; letter-spacing: -1px; padding: 0 78px; height: 150px; line-height: 150px; border-radius: 34px; text-transform: none; box-shadow: 0 0 90px rgba(255,255,255,0.15); position: relative; overflow: hidden; }}
      #url {{ margin-top: 44px; font-size: 52px; font-weight: 600; color: var(--ink2); letter-spacing: 0; text-transform: none; }}
      .shot {{ display: block; margin: 0 auto; border-radius: 36px; box-shadow: 0 30px 120px rgba(0,0,0,0.55), 0 0 0 3px rgba(216,243,220,0.25); transform-origin: 50% 50%; }}
      .shotcap {{ margin-top: 56px; font-weight: 800; letter-spacing: -1px; text-transform: none; line-height: 1.1; color: var(--ink2); opacity: 0; }}
      .bar {{ position: absolute; left: 0; right: 0; background: #000; z-index: 40; }}
      #bt {{ top: 0; height: {look['bars'][0]}px; border-bottom: 3px solid rgba(255,255,255,0.35); }}
      #bb {{ bottom: 0; height: {look['bars'][1]}px; border-top: 3px solid rgba(255,255,255,0.35); }}
      #grain {{ position: absolute; inset: -100px; z-index: 35; pointer-events: none; opacity: 0.13; mix-blend-mode: overlay;
        background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }}
      #leak {{ position: absolute; inset: 0; z-index: 33; pointer-events: none; opacity: 0; mix-blend-mode: screen;
        background: radial-gradient(ellipse at 15% 20%, rgba({lk1},0.7) 0%, rgba({lk2},0.35) 35%, rgba({lk2},0) 65%); }}
      #flash {{ position: absolute; inset: 0; z-index: 38; background: #fff; opacity: 0; pointer-events: none; }}
"""

# ---------------------------------------------------------------- timeline
tl = TL()
for i, c in enumerate(cards):
    s, e = c["s"], c["e"]
    ln = round(e - s, 3)
    cid, inn = f"#c{i}", f"#c{i} .in"
    if i > 0:
        tl.set(cid, {"opacity": 1}, s)
    if i < len(cards) - 1 or loop:
        tl.set(cid, {"opacity": 0}, e)
    tl.fromTo(inn, {"scale": 1.16}, {"scale": 1, "duration": 0.14, "ease": "expo.out", "immediateRender": False}, s)
    tl.fromTo(inn, {"scale": 1}, {"scale": round(1 + 0.045 * min(ln, 2.5), 4), "duration": round(max(ln - 0.14, 0.05), 3), "ease": "none", "immediateRender": False}, s + 0.14)
    glitch = c.get("glitch", i > first_drop and c["kind"] == "text" and not c.get("small"))
    if glitch:
        tl.fromTo(inn, {"textShadow": "7px 0 rgba(255,45,85,0.9), -7px 0 rgba(34,211,238,0.9)"},
                  {"textShadow": "0px 0 rgba(0,0,0,0), 0px 0 rgba(0,0,0,0)", "duration": 0.16, "ease": "none", "immediateRender": False}, s)
    if c.get("drop"):
        fl = 0.55 if i == first_drop else 0.45
        tl.fromTo("#flash", {"opacity": fl}, {"opacity": 0, "duration": 0.18, "ease": "power2.out", "immediateRender": False}, s)
        tl.fromTo("#leak", {"opacity": 0.8}, {"opacity": 0, "duration": 0.7, "ease": "power1.out", "immediateRender": False}, s)
    k = c["kind"]
    if k == "countdown":
        f0 = int(c.get("from", 120))
        tl.raw(f'var cd = {{ s: {f0} }};')
        tl.raw(f'tl.to(cd, {{ s: 0, duration: {round(ln - 0.25, 2)}, ease: "power2.in", onUpdate: function () {{ var v = Math.max(0, Math.round(cd.s)), m = Math.floor(v / 60), sec = v % 60; '
               f'document.getElementById("tm").textContent = (m < 10 ? "0" : "") + m + ":" + (sec < 10 ? "0" : "") + sec; }} }}, {round(s + 0.05, 3)});')
        tl.fromTo(f"{cid} .sub2", {"opacity": 0, "y": 30}, {"opacity": 1, "y": 0, "duration": 0.3, "immediateRender": False}, s + 0.3)
    elif k == "reveal":
        tl.fromTo("#sw", {"x": 0}, {"x": 1700, "duration": 0.9, "ease": "power2.inOut", "immediateRender": False}, s + 0.5)
        tl.fromTo("#sub3", {"opacity": 0, "y": 30}, {"opacity": 1, "y": 0, "duration": 0.35, "ease": "expo.out", "immediateRender": False}, s + 1.1)
    elif k == "titlecard":
        tl.fromTo("#logo", {"opacity": 0, "scale": 0.8}, {"opacity": 1, "scale": 1, "duration": 0.5, "ease": "expo.out", "immediateRender": False}, s)
        tl.fromTo(f"{cid} .ttl, {cid} .ttl2", {"opacity": 0, "y": 20}, {"opacity": 1, "y": 0, "duration": 0.4, "stagger": 0.15, "ease": "power2.out", "immediateRender": False}, s + 0.3)
    elif k == "shot":
        tl.fromTo(f"#shot{i}", {"scale": 0.94, "opacity": 0}, {"scale": 1, "opacity": 1, "duration": 0.35, "ease": "expo.out", "immediateRender": False}, s + 0.05)
        tl.fromTo(f"#shot{i}", {"scale": 1}, {"scale": 1.07, "duration": round(ln - 0.45, 3), "ease": "none", "immediateRender": False}, s + 0.4)
        tl.fromTo(f"#cap{i}", {"opacity": 0, "y": 30}, {"opacity": 1, "y": 0, "duration": 0.4, "ease": "expo.out", "immediateRender": False}, s + float(c.get("cap_at", 1.4)))
    elif k == "cta":
        tl.fromTo("#cta", {"opacity": 0, "scale": 0.9}, {"opacity": 1, "scale": 1, "duration": 0.35, "ease": "back.out(2)", "immediateRender": False}, s + 0.1)
        tl.fromTo("#cshine", {"x": 0}, {"x": 900, "duration": 0.6, "ease": "power2.inOut", "immediateRender": False}, s + 0.5)
        tl.fromTo("#url", {"opacity": 0}, {"opacity": 1, "duration": 0.3, "immediateRender": False}, s + 0.4)
        tl.to(cid, {"opacity": 0, "duration": 0.25}, round(e - 0.25, 3))
    elif k == "text" and c.get("small") and i < first_drop:
        tl.fromTo(inn, {"scale": 1.0}, {"scale": 1.05, "duration": ln, "ease": "none", "immediateRender": False}, s)
if loop:
    tl.set("#cL", {"opacity": 1}, T_loop)

# grain de pellicule : le bruit saute 12 fois par seconde
tl.raw(f'for (var g = 0; g < {D} * 12; g++) {{ tl.set("#grain", {{ x: -((g * 53) % 90), y: -((g * 71) % 90) }}, g / 12); }}')
write_index(page("Reel — bande-annonce", D, css, body, tl.js()), D, f"; premier drop {T_drop} s")
