# Cursor prompt — GitHub + Vercel deploy (portfolio-3d-2027)

Open `C:\Users\Ashutoshkmg\Downloads\NewProjectDemo\portfolio-3d-2027` in Cursor → Agent mode → paste:

```text
ROLE
Senior front-end / DevOps engineer. Put my static 3D portfolio on GitHub and deploy it to Vercel.
Ask me before every step that pushes code, creates a repo, or deploys. Never print or commit secrets.

PROJECT
Folder: portfolio-3d-2027/   (Windows, PowerShell)
Site files: 01-site/index.html + 01-site/covers/*.jpg  (plain HTML, Three.js from cdnjs — no build step)
GitHub user: ashutoshtech33-sys
New repo name: ashutosh-3d-portfolio  (public)

STEP 1 — CHECK TOOLS (report, don't install silently)
Run: git --version · gh --version · node --version · npx vercel --version
If gh or vercel is missing, tell me the one install command and wait.
Check login: gh auth status · npx vercel whoami. If not logged in, ask me to run
"gh auth login" / "npx vercel login" myself in the terminal (I will do the browser sign-in).

STEP 2 — PREPARE THE REPO (inside portfolio-3d-2027)
- Create .gitignore: node_modules/, .vercel/, .env*, .DS_Store, Thumbs.db, *.log
- Create vercel.json at the repo root:
  {
    "cleanUrls": true,
    "outputDirectory": "01-site",
    "buildCommand": null,
    "headers": [
      { "source": "/covers/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] },
      { "source": "/(.*)", "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" } ] }
    ]
  }
- Keep README.md; add a "Live site" line placeholder and a "Run locally" line: npx serve 01-site
- Quick local test: npx serve 01-site → open the URL, confirm: particles render, all 7 studies open,
  badge drags, no console errors. Report results.
- Scan every file for secrets/tokens/passwords before committing. Stop if anything looks sensitive.

STEP 3 — GIT + GITHUB (ask me first)
git init -b main
git add .
git commit -m "3D AI product & brand designer portfolio — initial"
gh repo create ashutoshtech33-sys/ashutosh-3d-portfolio --public --source . --remote origin --push
Show me the repo URL.

STEP 4 — VERCEL (ask me first)
npx vercel link   → new project "ashutosh-3d-portfolio", scope = my personal account
npx vercel        → preview deploy; give me the preview URL and STOP for my check
After I say "approved": npx vercel --prod → give me the production URL
Then connect the GitHub repo in Vercel (Project → Settings → Git) so every push to main auto-deploys;
if the CLI can't do it, tell me the exact clicks.

STEP 5 — AFTER DEPLOY
- Update README "Live site" with the production URL, commit "docs: live url", push.
- Report: repo URL, preview URL, production URL, and a checklist (desktop 1440, phone 390,
  reduced motion, all study panels, badge drag) as pass/fail on the LIVE site.
- Custom domain later: tell me the steps for ashutoshsharma.design in Vercel → Domains (don't buy anything).
```

Notes
- No build step: Vercel serves `01-site` as static files.
- `covers/` paths are relative, so they work on Vercel unchanged.
- To update later: edit files → `git add . && git commit -m "update" && git push` → Vercel redeploys.
