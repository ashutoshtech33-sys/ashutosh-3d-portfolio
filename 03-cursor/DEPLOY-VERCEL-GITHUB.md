# Cursor prompt: run locally, then GitHub + Vercel

Open the folder `C:\Users\Ashutoshkmg\Downloads\NewProjectDemo\portfolio-3d-2027` in Cursor, open Agent chat (Ctrl+I), paste everything inside the box below.

```
You are deploying my static 3D portfolio. Work in 3 phases and STOP after each phase for my approval.

PROJECT
- Root: C:\Users\Ashutoshkmg\Downloads\NewProjectDemo\portfolio-3d-2027 (Windows, PowerShell)
- The live site is ONLY the folder 01-site/ (index.html + covers/*.jpg). Plain HTML/CSS/JS, no build step.
- three.js r128 loads from cdnjs, fonts from Google Fonts. Do not change these.
- Other folders (00-reference, 02-figma, 03-cursor, 04-assets, 05-components) are source/docs: keep them in the repo, but they must NOT be served.

HARD RULES
- Do NOT redesign or edit index.html content, copy, prices or styles. Only fix something if it is a real error, and tell me first.
- Never type, ask for, or store passwords, tokens or API keys. When a login is needed, tell me the command and I will run it myself in the terminal.
- Do not deploy to production until I say "deploy" after the local check.

PHASE 1 — RUN LOCALLY
1. Check tools: `node -v`, `npm -v`, `git --version`. If Node is missing, tell me to install Node LTS from nodejs.org and stop. If Git is missing: `winget install --id Git.Git`.
2. Confirm 01-site/index.html and the 7 files in 01-site/covers/ exist (01-design-eval-studio.jpg … 07-northstar.jpg).
3. Start a local server in a separate terminal: `npx --yes serve 01-site -l 3000`
4. Tell me to open http://localhost:3000 and give me this checklist:
   - Hero particles load and morph while scrolling (neural sphere → laptop → star → shield → paper plane)
   - Scroll down: nav stays one line, full width, solid background; nothing overlaps
   - Work list: open 2–3 case studies, prototypes work, Esc closes
   - About: drag the ID badge; "Accessibility settings" toggles work
   - Contact: copy email button works
   - F12 → Console: no red errors
   - F12 device toolbar: 360, 390, 768, 1024, 1440, 1920 and 3840 width — no horizontal scroll
5. If anything fails, show me the console error and your proposed fix. Then STOP and wait.

PHASE 2 — GITHUB (after I say "ok github")
1. Create .gitignore with: node_modules/, .vercel/, .DS_Store, Thumbs.db, *.log, .env*
2. Create vercel.json in the project root (replace if it exists):
   {
     "$schema": "https://openapi.vercel.sh/vercel.json",
     "framework": null,
     "buildCommand": null,
     "installCommand": null,
     "outputDirectory": "01-site",
     "cleanUrls": true,
     "trailingSlash": false,
     "headers": [
       { "source": "/covers/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] },
       { "source": "/(.*)", "headers": [
         { "key": "X-Content-Type-Options", "value": "nosniff" },
         { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
       ]}
     ]
   }
3. If README.md has no "Run locally" section, add one: `npx serve 01-site -l 3000`.
4. `git init -b main`, `git add .`, `git commit -m "Initial commit: 3D AI product designer portfolio"`
   (if git asks for user.name/email, tell me the two `git config --global` commands to run)
5. Check `gh --version`. If GitHub CLI is missing: `winget install --id GitHub.cli`, then reopen the terminal.
6. Ask me to run `gh auth login` myself (GitHub.com → HTTPS → Login with a web browser). Wait until I confirm.
7. `gh repo create ashutosh-3d-portfolio --public --source . --remote origin --push`
   (if the name is taken, propose ashutosh-portfolio-3d and ask me)
8. Show me the repo URL. STOP.

PHASE 3 — VERCEL (after I say "deploy")
1. `npm i -g vercel` (skip if `vercel --version` works).
2. Ask me to run `vercel login` myself (choose "Continue with GitHub"). Wait until I confirm.
3. `vercel link --yes --project ashutosh-3d-portfolio`
4. Preview deploy first: `vercel` → give me the preview URL and ask me to check it on phone + laptop. STOP.
5. After I approve: `vercel --prod`
6. Connect the GitHub repo so every push auto-deploys: `vercel git connect`
   (if it fails, tell me: vercel.com → Project → Settings → Git → Connect ashutosh-3d-portfolio)
7. Final check on the production URL: page loads, /covers/01-design-eval-studio.jpg loads, no console errors.
8. Give me a short summary: GitHub URL, production URL, and how to update later:
   edit 01-site/index.html → check locally → `git add . ; git commit -m "update" ; git push` → Vercel redeploys automatically.
```

## Later updates (no Cursor needed)

```
cd C:\Users\Ashutoshkmg\Downloads\NewProjectDemo\portfolio-3d-2027
npx serve 01-site -l 3000                         # check locally first
git add . ; git commit -m "update" ; git push     # Vercel auto-deploys
```
