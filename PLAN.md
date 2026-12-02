# AIValidator website — plan

Built on the **Technical Baseline** (Claude Doc, 3 Nov 2026) and the **Plan & 6-Month Timeline** (30 Oct 2026). Where this file and the Baseline disagree, the decisions here win.

## Decided (2 Dec 2026)

- **Scope now:** a static site only. Menu structure, the plain-language guide (knowledge base part 1, placeholders until the texts are written), and simple pages for articles, training, about, privacy and the impresszum. No survey, no backend, no newsletter.
- **Brand:** an interim text wordmark only. The name and logo will probably change; the domain stays aivalidator.hu.
- **URLs:** Hungarian at the root (`/utmutato/`, `/cikkek/`…); English later under `/en/`.
- **Hosting:** shared hosting (WePanel, cPanel-style) without Node. A GitHub Action builds the site into the `site/` folder on `main`. The hosting account clones `main`, the domain's document root is `<clone>/site`, and new versions are pulled by hand ("Update from Remote"). WePanel's branch dropdown only shows `main`, so a separate deploy branch didn't work.
- **Repo:** public, `RichardSalz/aivalidator-website`.

## Deferred to a later session

| Item | When / why |
|---|---|
| Survey backend (D1) | When the new VPS is ready (1–2 weeks). The shared hosting can't run Node. |
| Email tool, e.g. Brevo (D2) | Next session, together with the newsletter signup. |
| Survey storage (D3) | Only needed once the survey exists. |
| Self-check survey | After the backend decision. Questions and rules as data, plus a shared TypeScript scoring module (Baseline). |
| Pagefind search, Umami analytics | Once there's enough content to search, and once the VPS exists. |
| English content | No date. The structure is ready (`src/content/guide/en/`, `src/i18n/`). |
| Training booking, packages | Per the timeline: 1 March 2027, end of April 2027. |
