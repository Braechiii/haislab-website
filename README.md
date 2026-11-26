# HAIS Lab website: redesign preview

**Version 1.0** · 26 November 2026

A working preview of the proposed new design and updated content for [haislab.com](https://haislab.com), the
website of the Human AI Learning Systems (HAIS) Lab at Bern University of Applied Sciences. It runs on your own
computer and shows the real site with the new design applied. **The live website is not changed** by anything
here; nothing is published.

Please have a look and send feedback (see below).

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

## What to review

| Page | Address | What is new |
|---|---|---|
| Home | http://localhost:8080/ | The official layout in the new look; section labels; "Coming up" talk card after the news |
| Research | http://localhost:8080/publications-2/ | Projects as cards, Ongoing / Past switch; research focus, publications, prompt engineering |
| Teaching | http://localhost:8080/teaching/ | Courses as a grid of tiles; Prompt Engineering with the teaching award |
| Team | http://localhost:8080/team/ | All members with portraits and roles; group photo; past members |
| Collaborations | http://localhost:8080/about/ | Workshop and reading group; partners and funders; talks at the lab |

Check the pages on a phone-sized window too (make the browser window narrow). Other pages (news posts, contact)
are shown as they are on the live site.

The design uses Helvetica: Mac and iPhone show Helvetica, Windows and Android show Arial, which looks very close.

## Giving feedback

Open an **issue** on GitHub (tab *Issues → New issue*), one per point, with:

- the page (and where on it),
- what you would change or what is wrong (a wrong date, a missing person, a project that ended),
- a screenshot if it helps.

Content corrections are especially welcome: every project, talk and team entry is meant to match reality.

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
