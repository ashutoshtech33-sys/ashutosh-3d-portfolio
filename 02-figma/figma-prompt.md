# Figma prompt — 3D portfolio + 7 case studies

Note: the Figma account connected to Claude has a View seat, so these frames must be built by you
(Figma AI / First Draft) or after you switch to an editor seat. Paste one block at a time.

## Block 0 — Style
```
Dark immersive portfolio style. Ground #07070A. Text #F4F3EE, muted #B4B3BE. Gold #E9B45E as the
main accent; secondary accents amber #F5B971, sky #8EC9F2, rose #F2A6B9, lime #C8E86B, lilac #B9A6F2.
Display font Anton (uppercase, very large, tight), body Source Sans 3, small labels IBM Plex Mono,
buttons Outfit 600. Glass panels: #101016 at 72%, blur 14, 1px white 12%, radius 24.
All text WCAG AA. Grid 12 columns, 1440 desktop / 810 tablet / 390 phone.
```

## Block 1 — Home, desktop 1440 (5 frames, one per section, 1440×900)
```
Frame "00 Hero": left: green status dot "Booking Q1 2027 · 2 build slots open"; huge Anton
"DESIGN / TRUST INTO / AI" (middle line gold); lead "I'm Ashutosh — a senior AI product & brand
designer. I design the trust layer for AI agents and ship it in React."; buttons "Book a Blueprint call"
(gold) + "See the work"; stats row (7 concept studies · Figma → React · WCAG 2.2 AA · India).
Right half: a glowing golden particle sphere with organic folds (draw as thousands of tiny dots).
Frame "01 Work": "LATEST PROJECTS"; a vertical list of 7 wide glass rows, each with a 16:10 cover,
Anton title, one-line outcome, "Concept study" chip, role chip, "Open study →". Right top: a dotted
particle laptop. Studies: Design Eval Studio, Agent Command, Trace Lens, Coach AI,
Lumen AI Design System, Inline Apps, Northstar.
Frame "02 Expertise": "EXPERTISE AREA" (AREA gold); 4 glass columns AI product / Brand / Build /
Quality with 4 arrow items each; tool pills row. Right: particle 4-point star.
Frame "03 About": left: hanging ID badge on a dark striped lanyard with clip, card with "AS"
monogram (photo later), name, role, "ID · INDIA · UTC+5:30", lime dot; "Drag the badge" hint.
Right: "TRUST IS / A DESIGN / MATERIAL", short paragraph, 4 glass fact tiles (IST clock, 24 h reply,
$2,200 Blueprint, AA), buttons "All prices →" and "Accessibility settings". Background: particle shield
with a check mark.
Frame "04 Contact": "LET'S MAKE YOUR / AGENT TRUSTWORTHY"; giant gold-gradient
"hello@ashutoshsharma.design"; Email / Copy / GitHub buttons; footer columns. Top right: particle paper plane.
```

## Block 2 — Tablet 810 and Phone 390
```
Make tablet and phone versions of all 5 frames. Phone: particles centred behind the text at 50%
opacity, Anton hero 64px, list rows stack (cover on top), expertise 1 column, badge above the text.
Tap targets at least 44px.
```

## Block 3 — Case study template (1440, then phone)
```
Case study panel "Agent Command": full-width cover (16:8) with close button; left sticky rail
(Context · Decisions · Prototype · Trust · Outcome); content column max 680px: "Concept study", Anton
title, lead line, meta row (Role · Timeline · Tools); Context + Problem; 3 numbered decision cards in a row;
"Concept prototype — Try it" area showing the agent approval card (Approve / Edit plan / Reject);
Trust & guardrails + Accessibility; big rose outcome "Agent adoption 18% → 61% of eligible orders (modeled)";
"What is still concept"; full-width "Next study: Trace Lens →" card.
Duplicate for the other 6 studies, swapping accent, cover, text and the prototype state:
Eval = 8-criteria score chips; Trace = Failure / Trace / Test tabs; Coach = chat + memory list;
Lumen = token chips + code block; Inline = chat host with flight card; Northstar = star mark with
Thinking / Acting / Done buttons.
```

## Block 4 — Prototype links
```
Prototype: Hero "See the work" → Work; each row → its case study; case "Next study" → next case;
Agent Command prototype: Approve → Running → Paused (price change) → Continue → Done + Undo.
```
Copy text for every study is in ../01-site/index.html (search the study name) and
../../portfolio-2027/01-figma-projects/*/brief.md.
