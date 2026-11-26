# haislab.com local copy: technical guide

How the preview is built, where the content lives, and how to move the redesign into WordPress. The live
site is not touched by anything in this repository.

## Run it

From the repository root: `npm run preview` (see the main README). Or, inside `haislab-local/`:

```powershell
node snapshot.mjs   # downloads the live pages and builds the preview (needs internet)
node serve.mjs      # then open http://localhost:8080
```

Run `node snapshot.mjs` again after changing any `.mjs` file; after a CSS change, reloading the page is enough.

## Where things live

| File | What it holds |
|---|---|
| `site/haislab-clean.css` | The whole design layer: palette, typography, components |
| `projects.mjs` | Research projects (ongoing / past) |
| `team.mjs` | Team members, grouped by role |
| `talks.mjs` | Talks & events (add upcoming talks here) |
| `edits.mjs` | Changes to existing pages (Teaching, Research, Homepage, Collaborations) |
| `transform.mjs` | Link rewriting, tracking removal |
| `wordpress/` | Paste-ready WordPress block code for all new content |
| `original/` | Untouched downloaded pages, to compare before and after |

## Design

Light and calm, after the colour setup of afclab.org: white pages, soft grey bands, deep navy ink and one
strong blue from the logo; cards instead of lines. Every value is a token at the top of `site/haislab-clean.css`.

**Palette "Bern Glacier"** (all text pairs pass WCAG AA):

| Name | Colour | Used for |
|---|---|---|
| Midnight | `#0B1B2E` | headings and strong text |
| Slate | `#3E4C5E` | body text |
| Grey | `#64748B` | meta, captions |
| Mist | `#F3F6FA` | soft bands |
| Line | `#E3E8EF` | card borders |
| Ocean | `#0A6EA8` | links, buttons, labels, the call-to-action band |
| Sky | `#2BB8EE` | logo cyan: decoration (label dash, nav underline, portrait rings) |
| Ice | `#E8F5FC` | chips, tints, the homepage quote band |

**Type:** Helvetica throughout (Helvetica Neue / Helvetica on Mac and iPhone, Arial on Windows and Android).
Nothing to install.

**Look:** small blue section labels led by a cyan dash; rounded cards (14px) that lift on hover; bento tiles of
different sizes (Teaching) and a featured first project (Research); pill buttons and chips; white, mist and ice
bands; a light footer; one blue call-to-action band. No black surfaces. Cards rise in as they scroll into view
(CSS only; off for visitors who prefer reduced motion).

## What changed, page by page

- **Home:** the official layout and content, plus section labels, the "Coming up" card after the news (next
  talk, or the next reading group session), round lead portraits with a cyan ring.
- **Research:** projects as cards (funder chip and dates, title, description, people; the whole card links
  to the project page) behind an Ongoing / Past pill toggle; Research focus; Publications; Human-Centered
  Prompt Engineering.
- **Team:** portraits in a four-column grid in the lab's order; the group photo large, with its caption
  ("The team at CHI 2026 in Barcelona") on it; past members as a table.
- **Teaching:** a bento grid: Prompt Engineering as the large tile (facts, description, course details from
  BFH news, 3 July 2026), the award in a blue tile, the four institutions, the two other courses below; a blue
  "Let's make something together" band.
- **Collaborations:** intro and photo; "Two ways to start" (GenAI Workshop, Scientific Reading Group) as
  cards; **Who we work with**: partner institutions and funders, each with the projects they are part of
  (only names from `projects.mjs` and `team.mjs`); **Talks at the lab**: the next session as a card, past
  talks as cards.

## Adding a talk

Add an entry to `TALKS` in `talks.mjs` with a full date and time (the format is described at the top of the
file), then run `node snapshot.mjs`. It appears in the homepage talks sheet and on the Collaborations page,
and moves to "Past talks" by itself once the date has passed.

## Moving it to WordPress later

1. **Design:** Site Editor → Styles → ⋮ → **Additional CSS**: paste the whole of `site/haislab-clean.css`.
2. **Homepage** (Site Editor → Templates → Blog Home): paste `wordpress/home-next-talk-section.html` after the
   News section, add the section labels from `wordpress/home-section-labels.md`, and give the Columns block
   with the two lead portraits the extra CSS class `hais-home-team`.
3. **Research, Team, Teaching, Collaborations:** open the page, ⋮ → Code editor, select all, paste
   `wordpress/page-research.html`, `page-team.html`, `page-teaching.html`, `page-collaborations.html`.

In WordPress the talk sections are static: when a talk has passed, update or replace those blocks by hand
(or regenerate them here and paste again).
