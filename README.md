# Balasaheb Thorat — Official Website

A premium, fully static, bilingual (मराठी / English) website for **Balasaheb Bhausaheb Thorat** — veteran Congress leader, former Revenue Minister of Maharashtra, eight-time MLA from Sangamner (1985–2024) and architect of the cooperative movement in Sangamner.

## Highlights
- **Static** — plain HTML/CSS/JS, no build step, deploys anywhere.
- **Bilingual** — live Marathi ⇄ English toggle (defaults to Marathi, remembers choice).
- **Statesman palette** — deep indigo + cooperative green + antique gold + ivory, drawn from his "जय हिंद" cow-and-wheat emblem, with a tricolor accent.
- **Premium type** — Rozha One + Anek Devanagari (Devanagari), Fraunces + Inter (Latin).
- Sections: hero, animated stat bar, about, political-journey timeline, portfolios, cooperative & development legacy, quote, contact (real office details).
- Responsive, accessible, scroll-reveal + counter animations, `prefers-reduced-motion` support.

## Structure
```
index.html
assets/
  css/style.css
  js/main.js
  img/portrait-color.png
  img/sketch-portrait.png
  img/emblem.png
  img/favicon.svg
```

## Local preview
```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deploy
Upload the contents of this folder (`index.html` + `assets/`) to your web root
(e.g. Hostinger `public_html/`). No server-side runtime required.

---
Website design & maintenance: [Maveric Infotech](https://mavericinfotech.in)
