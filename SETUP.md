# Moonwalk Infra — Team Setup Guide

This guide gets a new team member from "I have nothing installed" to "I can edit the site locally AND have Claude in Cowork work on it for me." Plan for ~15 minutes the first time, ~2 minutes any subsequent time.

---

## 0. What this project is

The Moonwalk Infra company website. Built with **Vite + React 19 + Tailwind CSS 4 + Motion + React Router**. It's a static marketing site (no backend) — the production build is a folder of HTML/CSS/JS/images that can be hosted on any static host (Netlify, Vercel, S3, etc.).

Repo: **https://github.com/UINITISH/moonwalk-infra**

Three important docs in the project root, read them before making changes:

- `CODE_REVIEW.md` — 30-item engineering quality review
- `PROJECT_STATUS_REPORT.md` — what's pending end-to-end (open items for content, forms, hosting)
- `IMAGE_INVENTORY.md` — every image slot with status and what's needed

---

## 1. Install prerequisites (one-time, ~5 min)

You need three things installed on your Mac. Skip whichever you already have.

### 1.1 Node.js (required for running and building the site)

1. Open https://nodejs.org/
2. Click the **LTS** button (currently v20 or v22 — either works)
3. Run the downloaded `.pkg` installer, click through with defaults
4. Verify in Terminal:
   ```bash
   node --version
   npm --version
   ```
   Both should print a version number.

### 1.2 Git (probably already installed)

In Terminal:
```bash
git --version
```

If you get a version, you're done. If macOS prompts to install "Command Line Developer Tools", click **Install** and wait ~5 minutes.

### 1.3 Claude desktop app (for using Cowork mode)

1. Open https://claude.ai/download
2. Download the **macOS** installer (`.dmg`)
3. Open the `.dmg`, drag Claude to Applications
4. Launch Claude from Applications, sign in to your Anthropic account

If your team uses a workspace (org), make sure you're signed into the right one.

---

## 2. Get GitHub access (one-time, ~2 min)

The repo is at `https://github.com/UINITISH/moonwalk-infra`. Depending on its visibility:

### If the repo is Public

You can clone immediately — no special setup needed. Skip to section 3.

### If the repo is Private

1. Make sure you have a **GitHub account** — sign up at https://github.com if not
2. Send your GitHub username to the repo owner (Nitish) and ask to be added as a collaborator
3. You'll get an email invitation — click "Accept invitation"
4. You'll also need a **Personal Access Token (PAT)** to push changes later:
   - Open https://github.com/settings/tokens/new
   - Note: `moonwalk-dev`
   - Expiration: 90 days
   - Scopes: tick `repo` (first checkbox)
   - Click "Generate token"
   - **Copy the token immediately** (starts with `ghp_…`) and save it in Apple Notes — GitHub only shows it once
   - When git later asks for a password, paste this token instead of your account password

---

## 3. Clone the project (one-time, ~1 min)

Open Terminal and run:

```bash
cd ~/Downloads
git clone https://github.com/UINITISH/moonwalk-infra.git
cd moonwalk-infra
```

If prompted for credentials:
- Username: your GitHub username
- Password: paste your Personal Access Token (not your GitHub account password)

You now have the project at `~/Downloads/moonwalk-infra/`.

---

## 4. Install project dependencies (one-time per checkout, ~1 min)

Still in Terminal, inside the project folder:

```bash
npm install
```

This downloads ~260 packages into `node_modules/`. You only need to do this once after cloning, or whenever someone updates `package.json`.

---

## 5. Run the site locally (every working session, ~10 sec)

```bash
npm run dev
```

You'll see:

```
  VITE v6.4.1  ready in XXX ms
  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.x.x:3000/
```

Open **http://localhost:3000** in any browser. The site has hot reload — any file change auto-refreshes the page.

To stop the dev server: press `Ctrl + C` in Terminal.

### If port 3000 is already in use

Vite will automatically bump to 3001, 3002, etc. — check the line it prints. Or kill whatever's holding the port:
```bash
lsof -ti:3000 | xargs kill -9
```

---

## 6. Connect the project to Claude Cowork (one-time, ~30 sec)

Cowork is Claude's mode for working on local files. Once connected, you can ask Claude to read, edit, and add files in the project.

1. Open the **Claude desktop app**
2. Click the **Cowork** icon (or pick Cowork mode from the side menu — name/icon may vary by version)
3. Look for **"Connect a folder"** or a folder picker
4. Select `~/Downloads/moonwalk-infra` (the project folder you cloned)
5. Approve the access prompt

Claude can now read every file in the project. Try a starter prompt:

```
Read the three .md reports in the project root and give me a 5-bullet summary
of what's currently done and what's pending.
```

### Working with Claude on this project

A few prompt patterns that work well:

| Goal | Example prompt |
|---|---|
| Understand current state | `"Read CODE_REVIEW.md and PROJECT_STATUS_REPORT.md, summarise"` |
| Add a new project | `"Add a new project called 'Bharat Tower' under Industrial category. Use the photos I'll drop into public/images/bharat-tower/"` |
| Update copy | `"Change the hero subtitle on the homepage to: <new text>"` |
| Add a new page | `"Add a new /careers route with a basic page using the same hero style as /about"` |
| Debug | `"The hero video isn't playing in Safari — investigate and fix"` |

Claude will edit files directly. After it's done, refresh `localhost:3000` to see the changes (hot reload usually catches it automatically).

---

## 7. Commit and push changes (whenever you make edits)

After Claude (or you) edits files, push them so the team sees them:

```bash
cd ~/Downloads/moonwalk-infra
git pull                        # always pull first to avoid conflicts
git add .                        # stage all changes
git commit -m "What you changed" # commit message in quotes
git push                         # send to GitHub
```

First time you `git push`, you'll be prompted for your GitHub username and PAT (same one from section 2). The token gets cached in macOS Keychain after that, so future pushes don't prompt.

### Before committing — quick sanity check

Run the TypeScript check to make sure nothing's broken:

```bash
npm run lint
```

Should print nothing (no output = no errors). If you see TypeScript errors, fix or ask Claude to fix before committing.

---

## 8. Build for production / deployment

When ready to ship a new version:

```bash
npm run build
```

This creates a `dist/` folder containing the entire production website as static files (HTML, CSS, JS, all images). Takes about 2 seconds.

To preview the production build locally before deploying:

```bash
npm run preview
```

Open http://localhost:4173 to see exactly what visitors will see.

### Deploying the build

Easiest path — **Netlify drag-and-drop:**

1. Open Finder → `~/Downloads/moonwalk-infra/`
2. Go to https://app.netlify.com/drop
3. Drag the `dist` folder onto the page
4. Netlify hosts it and gives you a permanent URL in ~15 seconds

Other options (covered in `PROJECT_STATUS_REPORT.md` section 5):
- Vercel (`vercel --prod`)
- Cloudflare Pages
- Your own server / S3

---

## 9. Common commands cheat sheet

| Command | When to use |
|---|---|
| `git pull` | Start of every session — get latest changes from team |
| `npm install` | After `git pull` if `package.json` changed |
| `npm run dev` | Start the local dev server |
| `npm run build` | Generate production `dist/` folder |
| `npm run preview` | Test the production build at localhost:4173 |
| `npm run lint` | TypeScript check (catches errors before commit) |
| `git add .` | Stage all your changes |
| `git commit -m "msg"` | Save a checkpoint |
| `git push` | Send your commits to GitHub |
| `Ctrl + C` (in Terminal) | Stop the dev server |
| `Cmd + Shift + R` (in browser) | Hard reload, bypass cache |

---

## 10. Troubleshooting

### "command not found: npm" or "command not found: git"
You skipped a prerequisite in section 1. Go back and install it.

### "Authentication failed" when running `git push`
You either typed your GitHub account password instead of the PAT, or your PAT expired. Generate a fresh one (section 2.4) and try again.

### "Port 3000 is in use"
Another dev server is already running. Either find and stop it, or:
```bash
lsof -ti:3000 | xargs kill -9
npm run dev
```

### Hot reload not picking up changes
Hard-refresh the browser: `Cmd + Shift + R`. If still stuck, stop the dev server (`Ctrl + C`) and restart it.

### Images not loading after pulling new changes
Run `git pull` again — image files may not have downloaded the first time if there was a network issue.

### "Cannot find module" errors
Run `npm install` to grab any newly-added dependencies.

### Claude in Cowork can't see file changes
Tell Claude to re-read the file:
> "Re-read `src/components/Sections.tsx` — the file changed since you last looked"

### Folder name has special characters that break commands
Don't rename the folder. If you must, avoid characters like `&` and `$` (they're special in shell). Lowercase letters, numbers, and hyphens only.

---

## 11. Where to ask for help

1. **Read the three reports first:**
   - `CODE_REVIEW.md` — technical quality and known issues
   - `PROJECT_STATUS_REPORT.md` — what's pending and why
   - `IMAGE_INVENTORY.md` — image asset shopping list

2. **Ask Claude in Cowork** — it can read all the code and explain anything

3. **Open an issue on GitHub:** https://github.com/UINITISH/moonwalk-infra/issues — describe what's broken with a screenshot

4. **Slack / WhatsApp the team** with the issue URL

---

## 12. First-day checklist

When a new teammate joins, they should complete this in order:

```
[ ] Node.js installed (node --version works)
[ ] Git installed (git --version works)
[ ] Claude desktop app installed and signed in
[ ] GitHub access confirmed (can open the repo URL)
[ ] Personal Access Token created and saved
[ ] Repo cloned to ~/Downloads/moonwalk-infra
[ ] npm install ran successfully
[ ] npm run dev shows the site at localhost:3000
[ ] Moonwalk Infra homepage loads (orange logo, hero video, project cards)
[ ] Cowork connected to the project folder
[ ] Asked Claude to read the three reports and got a summary back
[ ] Made a tiny test commit + push (e.g., add your name to a CONTRIBUTORS.md file)
```

Once all boxes are ticked, you're production-ready. Welcome to the team.
