# Changes: Roman classical redesign

The site was rebuilt as a static, Roman-architecture portfolio. It is plain HTML, CSS and vanilla JS with no framework and no build step, and is hosted free on GitHub Pages.

The previous version is tagged `pre-roman-redesign`. To roll back:

```bash
git checkout pre-roman-redesign -- .
```

## How to edit content

**All words, numbers and links live in one file: [`assets/js/data.js`](assets/js/data.js).** Both pages are rendered from it.

- **Your name** is stored once, in `site.name`. The nav monogram (ASM), page titles, the hero, the footer, the contact arch inscription and the JSON-LD all derive from it.
- **Counts and Roman numerals are computed.** "X projects", project numbers, filter-tab counts and the "See All 10 Projects" button update automatically. The only typed stat is "400+ automated tests" (`stats` in `data.js`).
- **To add a project,** copy one object in `projects`, give it a unique `slug`, fill in the fields and set `featured: true` if it should be one of the 6 on the home page. Optional fields:
  - `image`: a screenshot with `src`, `width`, `height` and `alt`, plus an optional `caption`. It can also be a list of screenshots: the first gets the pediment frame, and the rest follow as smaller captioned plates (see Conflict Check). Without one, a placeholder plate is drawn.
  - `badge` / `cardBadge`: the small pediment label.
  - `results`: the "Eventus" bullet list.
  - `solutionLabel`: defaults to "What I built".
  - `demo`: a live URL. When set, a "Live Demo" button appears first in the project's links.
- **Screenshots** go in `assets/img/projects/` as WebP, ideally under 250 KB and about 1400px wide.

## What was built

- **One design across all pages:**
  - bilateral symmetry, with every section centred on a single vertical axis
  - Day "Marble" and Night "Forum at dusk" themes; the toggle is remembered and defaults to the system setting
  - Cinzel for headings, Cormorant Garamond for body text, Latin eyebrows above English titles (De Me / About, Opera / Projects, etc.)
- **Loader on every page except the 404:**
  - an 8-frame galloping horse on the Via Appia, with a Roman-numeral counter I → C, then "AVE", then marble gates opening from the centre
  - the gates open at about 3.4s, with a hard cap of 4.5s
  - skippable after 1s by click, tap, Esc or Enter
  - short crossfade only with reduced motion; never shown without JavaScript
- **Home page:**
  - temple-facade hero with pediment and columns, and a proof strip of computed stats
  - About in an arched niche, with an education tabula and a `<details>` "Curriculum"
  - coffered grid of the 6 featured projects
  - colonnade of skills and a cursus timeline of experience
  - triumphal-arch contact and a Greek-key footer with a back-to-top capital
- **Projects page:**
  - sticky "Via" filter tabs that update the URL (`#via-ai`, `#via-mobile`…), so filters are linkable
  - one chamber per project: medallion, Problem / column / Solution, screenshot, Numeri, Eventus, Instrumenta, Viae
  - deep links like `projects.html#payops-sentinel` work, including from the home page cards
- **Menu, scroll and accessibility:**
  - below 820px the nav becomes an "atrium" full-screen menu with a focus trap, Esc to close, and focus returned to the button
  - Lenis smooth scrolling, turned off for reduced motion and touch devices
  - reveal-on-scroll, a centre-out reading progress line, and scroll-spy in the nav
- **404 page:** "Via non invenitur: this road leads nowhere."
- **Removed:**
  - Font Awesome, replaced by inline SVG icons
  - the old `style.css`, `projects.css`, `script.js` and `projects-filter.js`
- **Added:**
  - `.nojekyll`
  - SVG and PNG favicons plus a 180px Apple touch icon
  - a 1200×630 `og-image.png` for link previews
  - JSON-LD (Person) built from `data.js`

## Decisions I made (no input was needed, but you may want to review)

1. **Degree wording.** Following your instructions, it reads "MS in Computer Science and Information Technology" in both Education and About.
2. **Contrast tokens.** The palette was adjusted slightly so all text passes WCAG AA:
   - Gold `#B08D3C` is used only for ornaments and lines. On the light marble it measured 2.75:1, which is too low for text.
   - Gold text uses a new `--gold-text` token: `#7A5C1E` in Day, `#D4B05E` in Night.
   - Night red was lightened from `#C2564A` to `#D4705F`.
3. **Nav mapping.** The left side has About / Projects / Skills, the centre has the monogram (which acts as Home), and the right side has Experience / Contact plus the theme toggle.
4. **Greeting.** "Hi, I'm" was kept above your name in the hero.
5. **Contact arch inscription.** The attic of the arch carries your name in Roman capitals (U → V: ABDVL · SAIF · MOHAMMED). It is decorative and hidden from screen readers.
6. **Duplicated markup.** The loader, header and footer markup is repeated in `index.html` and `projects.html`, because there is no build step. If you change one, change the other.
7. **404 base path.** `404.html` sets a `<base>` from the URL path. Under `/AbdulSaif.github.io/` it uses that prefix, and otherwise `/`, so its styles load from any missing URL on the site.
8. **Dead demo links removed.** The Robot Workflow Copilot Azure demo (502) and lastmile.cyou (530) are removed completely, as you asked. Last Mile Food still links to the LinkedIn post.
9. **Edits made on GitHub that the local copy didn't have.**
   - `origin/main` had seven web-editor commits (the latest on 16 July 2026) that were never pulled into this local copy. They edit the old design's `index.html` / `projects.html`, and mostly contain the projects and titles you asked not to restore.
   - One fact was new: **"Summer Cohort, Harvard Business School Foundry (June 2026)"**. It is now the first entry in `education`. It is marked `alumni: false`, so it is not listed as a school in the structured data.
   - The remote history was merged in without a force push, so nothing was rewritten. The redesigned files were kept.
10. **Lighthouse fixes made during verification:**
   - `#main` reserves a full screen of height before content renders, which removed a 0.3 layout shift on the projects page.
   - The monogram link has hidden "Home:" text, because Lighthouse read "MAS" as the Spanish word *más* ("more").

## Update: 3 December 2026

Changes you asked for:

- **Name** is now "Abdul Saif Mohammed", matching LinkedIn. The monogram became ASM, the share image was regenerated, and the page titles and meta tags were updated.
- **Degree:** "MS in Computer Science and Information Technology, University of Massachusetts Boston · May 2026". The Harvard Business School Foundry Summer Cohort is kept as it was.
- **About** was rewritten from your summary:
  - an entry-level data and automation builder
  - a bulleted list of BuildSignal, PayOps Sentinel, Robot Workflow Copilot, Campus Data Hub and the real estate model
  - Rendrl and your tools
  - the roles you're looking for

  The "Machine Learning Engineer" bio line is gone.
- **AI Video Editing Agent** removed. The site now has 10 projects and 2 hackathon builds, and every count updated automatically.
- **Dead demo links** for Robot Workflow Copilot and Last Mile Food removed.
- **Conflict Check screenshots added:**
  - The Power Apps request form, cropped to the app canvas. The black redaction bar beside the title was filled in with the surrounding background, so whatever it covered stays hidden.
  - The Power Automate flow, split at the "Compose" step into two columns with a connector, so the tall flow fits as one landscape image.

Wording I chose, which you may want to review:

- Your summary said Robot Workflow Copilot was "deployed live on Azure". The About list leaves out "live", because that demo link no longer works.
- The real estate model is described as "trained on 2.2M listings, R² 0.84 on homes it never saw". This matches the project section; your 83.96% figure is the same number written as a percentage.
- I left out "Built at Red Hat × IBM's Open Accelerator hackathon". That hackathon build was the video-editing agent you asked me to remove.

## Verification

- **Screenshots:** Day and Night at 1440, 1024, 768 and 390px. No horizontal overflow at any width, and no console errors.
- **Interaction tests (Playwright), all passing:**
  - loader timing, skip, and the reduced-motion version
  - atrium menu: open, focus trap, Esc, focus return, and link navigation
  - theme toggle persisting across pages
  - filters and their URL hash, `#via-…` deep links, and project deep links
  - featured card links
  - no-JavaScript fallback
- **Links:** every internal asset and external link was checked. All work, except that LinkedIn blocks automated checks (expected).
- **Lighthouse,** both pages, two runs each:

  | | Performance | Accessibility | Best Practices | SEO |
  |---|---|---|---|---|
  | Mobile | 99 | 100 | 100 | 100 |
  | Desktop | 100 | 100 | 100 | 100 |

- **Content fidelity:** every link and every number on the old pages is still present, apart from the content removed on request in the 3 December update. Nothing new was added except computed counts and screen-reader numeral labels.
- **Sizes:**
  - `main.js` about 34 KB, `styles.css` about 36 KB, `data.js` about 26 KB
  - project screenshots are all under 80 KB
