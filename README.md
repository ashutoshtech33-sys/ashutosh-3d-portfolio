# Portfolio 3D 2027 — Ashutosh Sharma

Live site: (not deployed yet)

Run locally: `npx serve 01-site`

Immersive 3D, motion-led portfolio for a Senior AI Product & Brand Designer.
Built from two references (format and technique only — nothing copied):

1. "3D website" pin (video credit mxnncreates) — golden particle point-cloud that morphs into
   different 3D objects per section, huge condensed type, dark ground.
2. "Profile UI Desktop" pin (Leonid Shalaginov) — bento profile with a hanging 3D ID badge.

## Folder
```
portfolio-3d-2027/
├─ README.md
├─ 00-reference/pin-analysis.md      ← what each pin uses, what we took, what we changed
├─ 01-site/index.html (+ covers/)    ← the working site (open in a browser)
├─ 02-figma/figma-prompt.md          ← build the same portfolio + 7 case studies in Figma
├─ 03-cursor/CURSOR-PROMPT.md        ← rebuild in Framer (Framer MCP) or Next.js
├─ 04-assets/covers/ (7 PNG covers) + PHOTO-README.md
└─ 05-components/ A11yControls.tsx, SkipLink.tsx (Framer code components)
```

## What the site does
- One full-screen Three.js particle field (12,000 points desktop / 5,200 phone) that morphs on scroll:
  Hero → neural sphere · Work → laptop · Expertise → Northstar 4-point star · About → shield with check ·
  Contact → paper plane. Cursor pushes particles; each shape holds still for most of its section.
- Hanging ID badge with a lanyard: drag to swing (pendulum physics), holographic sheen, arrow keys swing it too.
- 7 case studies (incl. Northstar brand study) open as full panels with chapter rail and a working
  concept prototype each (agent approval flow, eval rubric, trace → test, coach memory + hand-off,
  token → React, in-assistant card, logo states).
- Accessibility settings (high contrast, larger text, stop motion) saved on the device; system
  reduced-motion always wins. Skip link, keyboard paths, 44px targets.
- Starter price ladder in "All prices"; concept studies labelled; metrics modeled.

## Still yours to add
Photo (04-assets), real calendar link, LinkedIn/Dribbble URLs, one paid case study.
