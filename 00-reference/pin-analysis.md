# Pin analysis

## Pin 1 — "web designing 2026 / 3D website" (Pinterest, video credit mxnncreates, 18 s)
What it shows (frames at 0.5 s, 3 s, 7 s, 11 s, 15.5 s):
- Black ground, white + gold condensed display type: "BOOST YOUR BRAND", "SOLUTIONS",
  "Expertise Area" with Strategy / Creative columns, footer "hello@…".
- A golden particle point-cloud on the right that becomes a different 3D object per section
  (sphere/brain → camera-like object → astronaut at the contact section).
- Scroll drives the morph; particles scatter slightly mid-transition then re-form.

Technique (how it is usually built):
- Three.js `Points` with one BufferGeometry; each section's target shape is a set of points sampled
  from a 3D model's surface (MeshSurfaceSampler on GLTF models).
- GSAP ScrollTrigger (or scroll progress) lerps positions from shape A to B; additive blending for glow.
- Condensed display font (Anton / Bebas-style) + small sans body.

What we took: the morphing point-cloud idea, condensed display type, dark/gold palette, section rhythm.
What we changed: our own 5 shapes tied to the story (AI sphere → product laptop → brand star →
trust shield → paper-plane contact), generated procedurally (no third-party models), cursor wind,
shape holds still for most of each section so text stays readable, reduced-motion fallback.

## Pin 2 — "Profile UI Desktop" (Leonid Shalaginov)
What it shows: bento profile — "Hello! I'm Max" intro tile, a 3D hanging ID badge with photo in the
centre tile, latest-projects list with icons, location map tile, contact + CV buttons, vivid gradient frame.
Technique: 3D badge on a lanyard (usually React Three Fiber + physics rope), hover/drag swing.

What we took: the hanging ID badge as a playful identity moment.
What we changed: CSS-3D badge with pendulum physics (lightweight, no physics engine), holographic
sheen, keyboard swing, our name/role, "AS" monogram until the photo arrives.
