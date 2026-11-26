# HAIS Lab website: redesign preview

**Version 1.0** · 26 November 2026

A working preview of the proposed new design and updated content for [haislab.com](https://haislab.com), the
website of the Human AI Learning Systems (HAIS) Lab at Bern University of Applied Sciences. It runs on your own
computer and shows the real site with the new design applied. **The live website is not changed** by anything
here; nothing is published.

Please have a look and send feedback.

## Look at it on your computer

You need:

- **Node.js 18 or newer:** download the "LTS" version from [nodejs.org](https://nodejs.org) and install it
  (default options). Nothing else needs to be installed.
- **An internet connection:** the preview loads the current pages and images from haislab.com.
- **This repository:** with Git, `git clone <this repository's URL>`; or on GitHub click **Code → Download ZIP**
  and unzip it.

Then open a terminal in the repository folder (Windows: right-click the folder → *Open in Terminal*;
Mac: *Terminal*, then `cd` into the folder) and run:

```
npm run preview
```

When it says `HAIS Lab local copy: http://localhost:8080`, open **http://localhost:8080** in your browser.
Stop the preview with **Ctrl+C**. Next time, `npm start` is enough (it skips the download step).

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
