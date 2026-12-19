# Cursor prompt — ship the 3D portfolio

Open `portfolio-3d-2027` in Cursor. For Framer: connect Framer MCP and paste your project link.
For code: say "code" and it builds Next.js.

```text
ROLE
Creative director, senior AI product & brand designer, creative technologist and motion designer.
Ship the immersive, 3D-interactive, motion-led portfolio for Ashutosh Sharma —
Senior AI Product & Brand Designer. Do not publish until I approve the preview.

TARGET: <Framer project link>  or  "code" (Next.js App Router + TypeScript + React Three Fiber + GSAP ScrollTrigger)
SOURCE OF TRUTH: 01-site/index.html — match its sections, copy, colours, type, motion and interactions exactly.
ALSO: 00-reference/pin-analysis.md, 02-figma/figma-prompt.md, 04-assets/covers/*, 05-components/*.tsx

HARD RULES
No invented clients, logos, testimonials, awards or measured results. "Concept study" + "(modeled)" stay.
WCAG 2.2 AA, skip link first, 44px targets, keyboard paths, reduced motion = static particles + no swing.
Text must stay readable: the 3D object sits to the right on desktop, behind text at 50% on phone.
60fps desktop; particle count 12k desktop / 5k phone / 8k low-core devices.

BUILD
1. Fixed full-screen particle field (from index.html "particle morph" block): 5 procedural shapes —
   neural sphere, laptop, 4-point star, shield with check, paper plane — morphing on scroll, each shape
   held for the first ~60% of its section, per-section position/scale/rotation table, cursor wind,
   additive gold glow blended with the section accent. In Framer: one code component "ParticleMorph".
2. Sections: Hero, Latest projects (7 rows with covers), Expertise area (4 columns + tools), About with the
   hanging ID badge (pendulum drag physics, holographic sheen, arrow-key swing), Contact (giant email).
   Right-side dot rail for sections; nav with "Book a Blueprint".
3. Case studies (CMS in Framer): 7 items — Design Eval Studio, Agent Command, Trace Lens, Coach AI,
   Lumen AI Design System, Inline Apps, Northstar — with cover, role, timeline, tools, context, problem,
   3 decisions, trust, accessibility, outcome (modeled), still concept, next study.
   Each page has its concept prototype (port the PROTO functions from index.html as code components).
4. Accessibility: A11yControls.tsx + SkipLink.tsx; ParticleMorph listens to localStorage "as-a11y" and the
   "as-a11y" event (stop motion freezes, high contrast dims particles).
5. Prices overlay with the starter ladder (from index.html PRICES).
6. Photo: if 04-assets/ashutosh.jpg exists, use it on the badge; else keep the "AS" monogram.

CHECK AND STOP
Test 1440 / 1280 / 1024 / 810 / 390 / 360: no horizontal scroll, shapes never cover body text,
badge drag works with mouse, touch and keyboard, every study opens with a working prototype,
reduced motion is static. Report pass/fail + preview link. Wait for "Approved — publish".
```
