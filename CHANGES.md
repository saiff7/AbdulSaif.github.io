# Changes: Roman classical redesign

The site was rebuilt as a static, Roman-architecture portfolio. It is plain HTML, CSS and vanilla JS with no framework and no build step, and is hosted free on GitHub Pages.

The previous version is tagged `pre-roman-redesign`. To roll back:

```bash
git checkout pre-roman-redesign -- .
```

## How to edit content

**All words, numbers and links live in one file: [`assets/js/data.js`](assets/js/data.js).** Both pages are rendered from it.

- **Your name** is stored once, in `site.name`. The nav monogram (MAS), page titles, the hero, the footer, the contact arch inscription and the JSON-LD all derive from it.
- **Counts and Roman numerals are computed.** "XI projects", project numbers, filter-tab counts and the "See All 11 Projects" button update automatically. The only typed stat is "400+ automated tests" (`stats` in `data.js`).
- **To add a project,** copy one object in `projects`, give it a unique `slug`, fill in the fields and set `featured: true` if it should be one of the 6 on the home page. Optional fields:
  - `image`: a screenshot path with width, height and alt text. Without one, a placeholder plate is drawn.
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

1. **Degree wording.**
   - The About paragraph used to say "pursuing a Master's in Computer Science and Information Systems". It now says "with a Master's in Information Technology from the University of Massachusetts Boston", to match the education entry you specified ("MS in Information Technology · May 2026").
   - Listed in `CONTENT_TODO.md` to confirm.
2. **Contrast tokens.** The palette was adjusted slightly so all text passes WCAG AA:
   - Gold `#B08D3C` is used only for ornaments and lines. On the light marble it measured 2.75:1, which is too low for text.
   - Gold text uses a new `--gold-text` token: `#7A5C1E` in Day, `#D4B05E` in Night.
   - Night red was lightened from `#C2564A` to `#D4705F`.
3. **Nav mapping.** The left side has About / Projects / Skills, the centre has the monogram (which acts as Home), and the right side has Experience / Contact plus the theme toggle.
4. **Greeting.** "Hi, I'm" was kept above your name in the hero.
5. **Contact arch inscription.** The attic of the arch carries your name in Roman capitals (U → V: MOHAMMED · ABDVL · SAIF). It is decorative and hidden from screen readers.
6. **Duplicated markup.** The loader, header and footer markup is repeated in `index.html` and `projects.html`, because there is no build step. If you change one, change the other.
7. **404 base path.** `404.html` sets a `<base>` from the URL path. Under `/AbdulSaif.github.io/` it uses that prefix, and otherwise `/`, so its styles load from any missing URL on the site.
8. **Dead demo links.** The Robot Workflow Copilot Azure demo (returned 502) and lastmile.cyou (returned 530) are kept as commented-out `demo:` lines in `data.js`. Uncomment one when the site is back up. Last Mile Food still links to the LinkedIn post.
9. **Edits made on GitHub that the local copy didn't have.**
   - `origin/main` had seven web-editor commits (the latest on 16 July 2026) that were never pulled into this local copy. They edit the old design's `index.html` / `projects.html`, and mostly contain the projects and titles you asked not to restore.
   - One fact was new: **"Summer Cohort, Harvard Business School Foundry (June 2026)"**. It is now the first entry in `education`. It is marked `alumni: false`, so it is not listed as a school in the structured data.
   - The remote history was merged in without a force push, so nothing was rewritten. The redesigned files were kept.
10. **Lighthouse fixes made during verification:**
   - `#main` reserves a full screen of height before content renders, which removed a 0.3 layout shift on the projects page.
   - The monogram link has hidden "Home:" text, because Lighthouse read "MAS" as the Spanish word *más* ("more").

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

- **Content fidelity:** every link and every number on the old pages is still present. Nothing new was added except computed counts and screen-reader numeral labels.
- **Sizes:**
  - `main.js` about 34 KB, `styles.css` about 36 KB, `data.js` about 26 KB
  - project screenshots are all under 80 KB
