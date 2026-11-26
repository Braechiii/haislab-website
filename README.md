# HAIS Lab website: redesign preview

**Version 1.0** · 26 November 2026

A working preview of the proposed new design and updated content for [haislab.com](https://haislab.com), the
website of the Human AI Learning Systems (HAIS) Lab at Bern University of Applied Sciences. It runs on your own
computer and shows the real site with the new design applied. **The live website is not changed** by anything
here; nothing is published.

Please have a look and send feedback.

## Look at it on your computer

### 1. Install Node.js (once)

Download the **LTS** version from [nodejs.org](https://nodejs.org) and install it with the default options.
Nothing else is needed. To check that it worked, open a terminal (see step 3) and type `node -v`: it should
print a version number of 18 or higher.

### 2. Get the project

**Option A, with Git** (recommended: updates are one command away). Open a terminal and run:

```
git clone https://github.com/Braechiii/haislab-website.git
cd haislab-website
```

No Git yet? Get it from [git-scm.com](https://git-scm.com/downloads) (default options), or use option B.

**Option B, without Git:** on [github.com/Braechiii/haislab-website](https://github.com/Braechiii/haislab-website)
click the green **Code** button, then **Download ZIP**. Unzip it; you get a folder called
`haislab-website-main`.

### 3. Open a terminal in the project folder

- **Windows:** open the folder in File Explorer, right-click an empty spot inside it and choose
  **Open in Terminal**.
- **Mac:** open the **Terminal** app, type `cd ` (with a space), drag the folder into the window and press Enter.

If you used option A, you are already in the right folder.

### 4. Start the preview

```
npm run preview
```

On Windows, if PowerShell answers *"running scripts is disabled on this system"*, type `npm.cmd run preview`
instead (same command, without the blocked PowerShell wrapper).

The first start downloads the current pages from haislab.com and builds the preview (about half a minute).
When the terminal shows `HAIS Lab local copy: http://localhost:8080`, open
**[http://localhost:8080](http://localhost:8080)** in your browser. Keep the terminal open while you look
around; press **Ctrl+C** in it to stop the preview.

### Next time

Open a terminal in the same folder and run `npm run preview` again (it fetches the latest pages).
With option A, run `git pull` first to get the newest version of the redesign.

### If something does not work

| Message | What to do |
|---|---|
| `npm.ps1 cannot be loaded because running scripts is disabled` (Windows) | Use `npm.cmd` instead of `npm` (for example `npm.cmd run preview`), or use the Command Prompt instead of PowerShell. |
| `'npm' is not recognized` / `command not found: npm` | Node.js is missing, or the terminal was open during the installation: close the terminal, open a new one, try again. |
| `npm ERR! enoent ... package.json` | The terminal is in the wrong folder: it must be the folder that contains `README.md` and `package.json`. |
| `EADDRINUSE` / port 8080 in use | Another preview is still running: close the other terminal, or start with another port: `PORT=8081 npm start` (Mac) or `$env:PORT=8081; npm.cmd start` (Windows PowerShell), then open http://localhost:8081. |
| `fetch failed` or `Live site unreachable` | The preview needs the internet: check your connection (and VPN) and run `npm run preview` again. |
| `Repository not found` on `git clone` | Your GitHub account has no access yet: ask Jan for an invitation. |

## What is in this repository

| Path | Contents |
|---|---|
| `haislab-local/site/haislab-clean.css` | The whole new design (colours, type, layouts) in one stylesheet |
| `haislab-local/projects.mjs`, `team.mjs`, `talks.mjs` | Research projects, team members and talks, with their sources |
| `haislab-local/pages.mjs` | Content of the rebuilt pages (Research, Teaching, Collaborations) |
| `haislab-local/wordpress/` | Ready-to-paste WordPress block code for each page |
| `haislab-local/*.mjs` (others) | The small preview tool: download, build, local server |
| `haislab-local/README.md` | Technical guide: how the preview works and how to move it into WordPress |

## Versions

- **1.0** (26 Nov 2026): first version for team feedback.
