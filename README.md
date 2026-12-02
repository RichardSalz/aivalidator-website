# aiValidator website

Static website for [aivalidator.hu](https://aivalidator.hu): a plain-language guide to the EU AI Act for Hungarian SMEs. Built with [Astro](https://astro.build), content in Markdown.

## How publishing works

```
push to main ──► GitHub Action builds the site ──► commits the result into site/ on main
                                                              │
                         WePanel "Git Version Control" ◄──────┘  (Update from Remote)
                         domain document root = <clone>/site
```

- **`src/`, `public/` and the rest** are the source. Edit content here.
- **`site/`** is the built website. Never edit it by hand: every build replaces it. The Action is the only thing that writes to it.
- The Action also runs daily at 04:00 UTC, so an article with today's date goes live without a push. If nothing changed, it commits nothing.
- Because the Action commits to `main`, run `git pull --rebase` before pushing local work.

### First-time hosting setup (WePanel)

1. **Git Version Control → Create**, with "Clone a Repository" switched on.
   - Clone URL: `https://github.com/RichardSalz/aivalidator-website.git` (the repo is public, so no key is needed)
   - Repository path: any folder, e.g. `aivalidator-website`. Branch: `main`.
2. In the domain settings, set aivalidator.hu's **document root** to `<clone folder>/site`.

The source code and `.git` stay outside the web root, so they're never served.

### Publishing a change

1. Push to `main` (or edit on github.com).
2. Wait for the green tick under **Actions** (about a minute).
3. In WePanel: **Git Version Control → Manage → Pull or Deploy → Update from Remote**.

## Writing content

### Guide modules: `src/content/guide/hu/*.md`

The file name is the URL: `mi-jartassag.md` → `/utmutato/mi-jartassag/`.

```yaml
---
title: "MI-jártasság (4. cikk)"
summary: "One sentence for the listing and search results."
order: 4                      # position in the guide
lang: hu
translationKey: ai-literacy   # links language versions later
jurisdiction: [eu]            # eu | hu | nl
obligations: [art4-literacy]  # ids from src/data/obligations.yaml
appliesTo: [staff-chatgpt]    # ids from src/data/situations.yaml
placeholder: false            # true = listed as "Hamarosan", text not shown
sources:
  - label: "Az (EU) 2024/1689 rendelet"
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
    reference: "4. cikk"
    accessed: 2026-12-01
lastChecked: 2026-12-01
review:
  status: draft               # draft | in-review | reviewed
  # reviewer: "…"
  # date: 2026-12-10
changelog:
  - date: 2026-12-01
    note: "Első változat."
---

The text in Markdown…
```

**The build fails** if a module that isn't a placeholder or draft has no source, no `lastChecked` date or no review status, or if it uses an id that isn't in `src/data/`. The build **warns** if a published module isn't reviewed yet, or was last checked more than 90 days ago. `draft: true` hides a module from the live site.

### Articles: `src/content/articles/hu/*.md`

```yaml
---
title: "…"
description: "…"
date: 2026-12-09        # a future date schedules the article
lang: hu
type: news              # news | explainer | opinion  (non-news shows "Saját véleményünk")
tags: [ai-act]          # ids from src/data/tags.yaml
relatedGuide: [ai-literacy]   # translationKeys of guide modules
sources:                # required for news
  - label: "…"
    url: "https://…"
    accessed: 2026-12-08
---
```

### Other text

- Menu, buttons and repeated phrases: `src/i18n/hu.json`
- Page text: `src/pages/*.astro`
- Contact email, company and hosting details: `src/site.config.ts`
- Colours, font and spacing: the tokens at the top of `src/styles/global.css`

## Local development

Needs Node 22.23+ (24 recommended).

```bash
npm install
npm run dev       # http://localhost:4321, reloads on save
npm run build     # production build into dist/
npm run preview   # serve dist/ locally
```

## Before launch

- [ ] Fill in the `TODO` values in `src/site.config.ts` (contact email, company details, hosting provider)
- [ ] Privacy notice (`src/pages/adatkezeles.astro`): retention periods, then a legal check
- [ ] Check the three dated claims on the home page (`src/pages/index.astro`, "now")
- [ ] Check the "how we use AI" paragraph on the about page
- [ ] Turn on the HTTPS redirect in `public/.htaccess` once SSL is active
