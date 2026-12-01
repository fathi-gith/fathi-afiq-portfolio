# Fathi Afiq Portfolio V2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Fathi Afiq's static portfolio inside `d:\.Resume & Portfolio\2026\fathi-afiq-portfolio-V2` using the approved V2.1 Optical Specimen design system across all 9 HTML pages, powered by a single-source-of-truth project data module and interactive optical/studio components.

**Architecture:** Zero-dependency static HTML5/CSS3/ES2022 JS site sharing one stylesheet (`assets/css/style.css`), one structured portfolio data file (`assets/js/projects-data.js`), and one page-aware controller (`assets/js/main.js`). All 9 pages share a minimal non-sticky top specimen strip and a deterministic 5-page bottom floating glass dock (`Home · Work · About · Resume · Talk`).

**Tech Stack:** Vanilla HTML5, CSS3 (`backdrop-filter`, `-webkit-mask-image`, `@media print`, `prefers-reduced-motion`), Vanilla ES2022 JavaScript (`<dialog>`, `PointerEvents`, `requestAnimationFrame`, `sessionStorage`).

**Spec:** `d:\.Resume & Portfolio\2026\fathi-afiq-portfolio-V2\docs\superpowers\specs\2026-12-01-portfolio-v2-design.md`

## Global Constraints

- **Workspace isolation:** Edit ONLY inside `d:\.Resume & Portfolio\2026\fathi-afiq-portfolio-V2`. Never modify `d:\.Resume & Portfolio\2026\fathi-afiq-portfolio` (V1 reference).
- **Zero runtime dependencies & zero analytics:** Plain static files only; no frameworks, bundlers, or analytics scripts.
- **WCAG AA contrast:** `--bg: #060609`, `--ink: #f4f4f8`, `--ink-2: #a8a8be`, `--ink-3: #8b8ba3` (>= 4.5:1 on `#060609`), desktop body >= `16px`.
- **Typography rules:** `Bricolage Grotesque` (display/headings), `Instrument Serif` italic (strictly max 1 emphasis word per heading, surname accent, and folder titles), `DM Sans` (body), `JetBrains Mono` (metadata/specs).
- **Deterministic navigation:** Top-strip `Resume ↗` always links to `resume.html`. Bottom 5-page dock always links to `index.html`, `portfolio.html`, `about.html`, `resume.html`, `contact.html` with >= 44px touch targets and visible active/focus states.
- **Asset preservation:** Rename `profile.webp.png` → `profile-cutout.png`; preserve all 17 existing V1 projects and custom compilation covers; keep `assets/documents/fathi-afiq-resume.pdf` download target intact on `resume.html`; keep `Incoming` folders exclusively on `portfolio.html` (never on `index.html`).
- **Verified claims only:** CreativeFlow MY framed as `Live Prototype · Refining UX Flow · 2026` linking to `https://creativeflow-my.vercel.app/`; Dieline `.jsx` standardized to `10+ min → <1 min` everywhere and labeled `INTERACTIVE SIMULATOR`.
- **Verification target:** 0 console errors, 0 failed network/image requests, 0px horizontal overflow at `1440×900` and `390×844` across every page.

## Review Focus

1. **Missing image or broken relative path in `projects-data.js`:** Every single `src` path across all 17 projects (including filenames with spaces like `exhibition print-kooka-01.webp` and `personal artworks-poster-01.webp`) must resolve to an actual file on disk and load HTTP 200. (Pinned by automated file-existence check in Task 2 and live network check in Task 7.)
2. **Multi-project folder filmstrip overflow & Lightbox focus/scroll leaks:** Switching from a 4-frame folder to a 14-frame folder (Seazons) or opening/closing `<dialog>` Lightbox on desktop and mobile must never leak background scroll, trap focus improperly, or break the horizontal snap filmstrip. (Pinned by Task 4 & Task 7 verification.)
3. **Detached backlight orb or broken Safari/mobile cutout rim:** Moving the pointer outside `165px` proximity must return `--glow-alpha` to `0` (`RIM OFF`), mobile (`@media (hover: none)`) must render a clean static ambient rim with zero forced tap interaction, and `-webkit-mask-image` must mirror `mask-image`. (Pinned by Task 3, Task 4 & Task 7.)
4. **390px mobile dock collision or horizontal overflow:** The fixed 5-page glass dock must maintain >= 44px height, fit cleanly within `390px` viewport without wrapping/clipping, and leave sufficient `padding-bottom` on every page so the final CTA is never covered. (Pinned by Task 3 & Task 7 mobile audit.)
5. **Stale `profile.webp` or V1 copy leakage across secondary pages:** Zero pages may still reference deleted `profile.webp` in `<img>` or `<meta property="og:image">`, and `case-portfolio-website.html` must document V2 Optical Specimen rather than V1's three-panel sidebar. (Pinned by grep check in Task 7.)

---

## File Structure Map

| File | Responsibility |
|---|---|
| `.gitignore` | Ignore `.superpowers/` scratch mockups so git stays clean. |
| `assets/images/profile/profile-cutout.png` | Cleaned filename for Fathi's transparent portrait cutout. |
| `assets/js/projects-data.js` | Single source of truth: 6 active curated folders (all 17 projects, storytelling fields, frame arrays, video schema) + 2 incoming folders (`portfolio.html` only). |
| `assets/css/style.css` | Unified Optical Specimen design system, glass layers, backlight mask rules, Mother Stage + Frosted Folders, Illustrator simulator, `<dialog>` Lightbox, secondary page grids, `@media print` resume sheet, mobile ergonomics. |
| `assets/js/main.js` | Modular runtime behaviors: Surface mode toggle, silhouette backlight engine, CreativeFlow Direction Lens, Studio Vault controller (Mother Stage, sub-project pills, folder grid, `Folders ↔ All Projects` toggle), accessible `<dialog>` Lightbox with swipe & video teardown, Live `.jsx` Dieline Simulator, Copy Email. |
| `index.html` | Homepage: Hero Cutout Backlight → `01 CreativeFlow MY` → `02 Selected Work` (6 curated folders) → `03 Illustrator .jsx Simulator` → `04 Conversation Closer`. |
| `portfolio.html` | Full Archive: Complete Vault (`Folders (6)` ↔ `All Projects (17)` toggle + Incoming slots) + 4 Case Studies Plate Row. |
| `case-creativeflow.html` | New Flagship Case Study grounded in verified CreativeFlow MY facts + embedded Direction Lens + drop-in UI screenshot slots. |
| `case-carton-dieline.html` | Technical Case Study embedding the Live Interactive Illustrator `.jsx` Simulator + verified `10+ min → <1 min` narrative. |
| `case-hasmadi-ecommerce.html` | Restyled WordPress e-commerce & Facebook Ads case study in Optical Specimen system. |
| `case-portfolio-website.html` | Updated V2 Optical Specimen architecture & design-engineering case study. |
| `about.html` | Creative philosophy, behavioral observer identity, working style, stats, software icons, languages. |
| `resume.html` | Recruiter-scannable timeline, education, skills, 6 Rakyat Digital certificates, direct PDF download slot + `Print / Save PDF`. |
| `contact.html` | Direct email (`fathiafiqdesign@gmail.com`), one-click Copy Email, Behance, LinkedIn, Instagram, Resume link. |

---

### Task 1: Workspace Hygiene & Asset Cleanup

**Files:**
- Create: `.gitignore`
- Rename: `assets/images/profile/profile.webp.png` → `assets/images/profile/profile-cutout.png`

**Interfaces:**
- Produces: Stable portrait asset path `assets/images/profile/profile-cutout.png` referenced by all 9 HTML pages.

- [ ] **Step 1: Create `.gitignore` ignoring `.superpowers/`**
  Write `.superpowers/` and OS cruft (`.DS_Store`, `Thumbs.db`) to `d:\.Resume & Portfolio\2026\fathi-afiq-portfolio-V2\.gitignore`.

- [ ] **Step 2: Rename transparent portrait cutout cleanly**
  Rename `assets/images/profile/profile.webp.png` to `assets/images/profile/profile-cutout.png` inside `fathi-afiq-portfolio-V2`.

- [ ] **Step 3: Verify file exists and `.superpowers/` is ignored**
  Run PowerShell check: `Test-Path "d:\.Resume & Portfolio\2026\fathi-afiq-portfolio-V2\assets\images\profile\profile-cutout.png"` and `git -C "d:\.Resume & Portfolio\2026\fathi-afiq-portfolio-V2" status --short`.
  Expected: `True` and `.superpowers/` does not appear as untracked.

- [ ] **Step 4: Commit workspace prep**
  `git add .gitignore assets/images/profile/profile-cutout.png` (and remove old tracked `profile.webp` deletion cleanly when committing) → `git commit -m "chore: prep V2 workspace gitignore and clean cutout filename"`.

---

### Task 2: Single Source of Truth Data Module (`assets/js/projects-data.js`)

**Files:**
- Create: `assets/js/projects-data.js`
- Reference: `portfolio.html` (V1 project inventory & exact asset paths)

**Interfaces:**
- Produces: Global `window.PORTFOLIO_DATA` object:
  - `folders: Array<{ id, tabLabel, cat, path, badge, title, subtitle, clientTag, countLabel, incoming?, previewFrames: [string, string, string], projects: Array<{ id, title, client, category, year, brief, role, approach, deliverable, tags: string[], frames: Array<{ type: 'image'|'video', src: string, poster?: string, videoUrl?: string, alt: string, caption?: string }> }> }>`

- [ ] **Step 1: Author `assets/js/projects-data.js` containing all 17 V1 projects + 2 incoming folders**
  Map all 17 existing projects cleanly into the 6 active folders:
  1. `01 · SOCIAL` — Hesmart Oven Showcase (1 project: Kitmens Hesmart, 8 frames)
  2. `02 · SOCIAL` — Kooka & Seazons Social (2 sub-projects: Kooka Paper Social [11 frames] + Seazons Social [14 frames])
  3. `03 · E-COMM` — Marketplace Conversion Decks (4 sub-projects: Conventional Oven, Stand Mixer, Cordless Hand Mixer, KM-B7 Premium — 32 slides total)
  4. `04 · EVENT` — Showcase, Mixers & Seasonal (6 sub-projects: Baking Showcase, Stand Mixer Promo, Mother's Day, Cordless Hand Mixer, Features & Benefits, Compact Stand Mixer)
  5. `05 · PRINT` — Global Exhibition & Spatial Print (3 sub-projects: Exhibition Backdrop, Spatial Booth, Corporate Display — 7 plates)
  6. `06 · ART DIR` — Harimau Malaya Poster Series (1 project: 4 posters)
  Plus 2 incoming folders flagged `incoming: true` (`07 · BRAND` Branding & Packaging, `08 · MOTION` Commercial & Motion) with clear inline comments explaining how Fathi adds new images or `type: 'video'` embeds.
  Every project includes standardized `client`, `brief`, `role`, `approach`, `deliverable`, and verifiable `tags` (no fabricated numbers).

- [ ] **Step 2: Run automated asset-path verification script against disk**
  Run a quick PowerShell one-liner parsing every `assets/images/...` path in `assets/js/projects-data.js` and testing `Test-Path` inside `fathi-afiq-portfolio-V2`.
  Expected: `0 missing paths` across all 100+ referenced `.webp` files, and valid JS syntax check (`node --check assets/js/projects-data.js`).

- [ ] **Step 3: Commit data module**
  `git add assets/js/projects-data.js && git commit -m "feat: add structured single-source projects data with storytelling schema"`

---

### Task 3: Optical Specimen Design System (`assets/css/style.css`)

**Files:**
- Modify: `assets/css/style.css` (full V2 replacement)

**Interfaces:**
- Produces: Semantic CSS tokens (`--bg`, `--bg-elev`, `--ink`, `--ink-2`, `--ink-3: #8b8ba3`, `--accent`, `--accent-hot`, `--glass-bg`, `--glass-border`, `--glass-spec`), `html[data-mode="contrast"]` overrides, shared layout classes (`.topbar`, `.glass-dock`, `.wrap`, `.sec`, `.hero`, `.cutout-stage`, `.cf-instrument`, `.studio-vault`, `.mother-stage`, `.folders-grid`, `.glass-folder`, `.ai-app-window`, `.jsx-dialog`, `dialog#lightbox`, `.case-article`, `.resume-grid`, `.about-grid`, `.contact-grid`), `@media (hover: none)` static mobile cutout rim, `@media (prefers-reduced-motion: reduce)`, and `@media print` resume sheet.

- [ ] **Step 1: Write `assets/css/style.css` implementing all V2.1 visual, contrast, glass, responsive, and print requirements**
  - Enforce WCAG AA `--ink-3: #8b8ba3` and desktop body `16px / 1.6`.
  - Enforce `Instrument Serif` italic strictly on `.serif-it`, `.folder-title`, and `.mother-title`.
  - Include both `-webkit-mask-image` and `mask-image` on `.silhouette-backlight` and `.silhouette-backlight-tight`.
  - On `@media (hover: none), (prefers-reduced-motion: reduce)`, disable pointer-dependent backlight dimming and show a subtle static ambient purple rim behind the cutout (`--glow-alpha: 0.55; --glow-x: 50%; --glow-y: 34%`).
  - Style `.mother-filmstrip` as a smooth horizontally scrollable snap rail (`display: flex; overflow-x: auto; scroll-snap-type: x mandatory`) so 4–14+ frames never break layout.
  - Style `.glass-dock` with `min-height: 44px` links, clear active pill, `:focus-visible` ring, `padding-bottom: 120px` on `body`, and tight mobile sizing so all 5 labels (`Home · Work · About · Resume · Talk`) sit cleanly on one row at `390px` width without overflow.
  - Style `dialog#lightbox` with full-screen obsidian backdrop, strict scroll lock (`html:has(dialog[open]), html.modal-open { overflow: hidden; }`), responsive `16:9` video embed stage, and touch-safe nav controls.
  - Add clean `@media print` rules for `resume.html` (hides dock/topbar/buttons, sets dark ink on white paper, crisp margins).

- [ ] **Step 2: Validate CSS syntax & token presence**
  Verify `#8b8ba3`, `-webkit-mask-image`, `@media print`, `prefers-reduced-motion`, and `html:has(dialog[open])` exist cleanly in `assets/css/style.css` with balanced braces.

- [ ] **Step 3: Commit stylesheet**
  `git add assets/css/style.css && git commit -m "feat: implement V2.1 Optical Specimen stylesheet with WCAG AA and print support"`

---

### Task 4: Interactive Runtime Controller (`assets/js/main.js`)

**Files:**
- Modify: `assets/js/main.js` (full V2 replacement)

**Interfaces:**
- Consumes: `window.PORTFOLIO_DATA` (`assets/js/projects-data.js`) and page DOM mounts (`#cutoutStage`, `[data-cf-lens]`, `[data-vault]`, `[data-dieline-sim]`, `dialog#lightbox`, `[data-copy]`, `[data-set-mode]`).
- Produces: Progressive page-scoped initializers (safe no-op if a component isn't on the current page):
  - `initSurfaceMode()` — toggles `html[data-mode]` (`calm` | `contrast`), persists in `sessionStorage`.
  - `initCutoutBacklight()` — desktop fine-pointer `requestAnimationFrame` directional silhouette rim with `165px` proximity cutoff (`RIM OFF` outside zone); skips mouse tracking under `prefers-reduced-motion` or coarse pointer.
  - `initCreativeFlowLens()` — interactive Trigger × Lighting art-direction console (works on both `index.html` and `case-creativeflow.html`).
  - `initStudioVault()` — renders curated folders (`data-vault-mode="curated"` on `index.html`, hiding `incoming: true`) or full archive (`data-vault-mode="full"` on `portfolio.html` with `Folders (6)` ↔ `All Projects (17)` toggle and `Incoming` view), handles Mother Stage updates, sub-project pill tabs, scrollable filmstrip, and triggers Lightbox.
  - `initLightbox()` — opens `<dialog id="lightbox">` for any project's full frame set (images & video embeds), traps Tab focus, handles `Escape`, `ArrowLeft`/`ArrowRight`, 1:1 horizontal touch swipe without vertical scroll hijack, announces frame changes via `aria-live="polite"`, stops/tears down `<iframe>`/`<video>` playback on frame switch or close, and restores focus to the trigger button.
  - `initDielineSimulator()` — draws live parametric RSC carton SVG (`L`, `W`, `H` mm) with cyan Cut paths, dashed violet Crease paths, Illustrator vector anchor squares, presets (`Standard`, `Flat Mailer`, `Tall Bottle`), and live flat-sheet readout (works on both `index.html` and `case-carton-dieline.html`).
  - `initCopyButtons()` — clipboard copy with `aria-live` confirmation + `mailto:` fallback safety.

- [ ] **Step 1: Implement `assets/js/main.js`**
  Implement all 7 modular initializers cleanly with zero global pollution beyond optional `window.openProjectLightbox(project, frameIndex)`.

- [ ] **Step 2: Syntax-check JavaScript**
  Run `node --check "d:\.Resume & Portfolio\2026\fathi-afiq-portfolio-V2\assets\js\main.js"`.
  Expected: Exit code `0`, zero syntax errors.

- [ ] **Step 3: Commit interactive engine**
  `git add assets/js/main.js && git commit -m "feat: implement V2.1 interactive runtime, Vault controller, accessible lightbox, and JSX simulator"`

---

### Task 5: Homepage (`index.html`) & Full Portfolio Archive (`portfolio.html`)

**Files:**
- Modify: `index.html`
- Modify: `portfolio.html`

**Interfaces:**
- Consumes: `assets/css/style.css`, `assets/js/projects-data.js`, `assets/js/main.js`, `assets/images/profile/profile-cutout.png`, `assets/icons/favicon.svg`.

- [ ] **Step 1: Build `index.html` matching V2.1 Spec Section 6.1**
  - Minimal top specimen strip (`Resume ↗` → `resume.html`).
  - Hero: `Senior Graphic Designer · Creative Systems` eyebrow, `Design built to trigger a response.` headline, commercial expertise statement, `Explore Selected Work ↓` CTA (`#vault`), `Calm Surface` ↔ `Sharp Contrast` switch, eager `fetchpriority="high"` transparent cutout stage (`assets/images/profile/profile-cutout.png`) + overlapping frosted frame.
  - `01 / Flagship Case Study — CreativeFlow MY`: problem & art-direction focus first, `Live Prototype · Refining UX Flow · 2026`, `Read Case Study →` (`case-creativeflow.html`), `Try Live Prototype ↗` (`https://creativeflow-my.vercel.app/`), interactive Direction Lens console.
  - `02 / Selected Work`: `[data-vault data-vault-mode="curated"]` mount (6 active folders, NO incoming placeholders) + footer link `View Full 17-Project Archive →` (`portfolio.html`).
  - `03 / Production Engineering`: 1-sentence explanation + dark-mode Adobe Illustrator **Interactive Simulator** (`10+ min → <1 min`) + `Read Technical Case Study →` (`case-carton-dieline.html`).
  - `04 / Conversation Closer`: direct email, Copy Email, Resume, LinkedIn, Behance, Instagram.
  - Shared `<dialog id="lightbox">` markup + deterministic 5-page `.glass-dock` (`Home` active).

- [ ] **Step 2: Build `portfolio.html` matching V2.1 Spec Section 6.3**
  - Top specimen strip + editorial page header.
  - Full Vault `[data-vault data-vault-mode="full"]` supporting discipline filters (`All`, `Social & E-Comm`, `Exhibition & Print`, `Art Direction`, `Incoming`) AND `Folders (6)` ↔ `All Projects (17)` view mode toggle.
  - Dedicated **Case Studies** section (`#case-studies`) with 4 editorial plates linking to `case-creativeflow.html`, `case-carton-dieline.html`, `case-hasmadi-ecommerce.html`, `case-portfolio-website.html`.
  - Shared `<dialog id="lightbox">` + deterministic 5-page `.glass-dock` (`Work` active).

- [ ] **Step 3: Commit `index.html` and `portfolio.html`**
  `git add index.html portfolio.html && git commit -m "feat: build V2.1 homepage and full 17-project portfolio archive"`

---

### Task 6: All 4 Case Study Pages

**Files:**
- Create: `case-creativeflow.html`
- Modify: `case-carton-dieline.html`
- Modify: `case-hasmadi-ecommerce.html`
- Modify: `case-portfolio-website.html`

**Interfaces:**
- Consumes: `assets/css/style.css`, `assets/js/main.js`, `assets/images/profile/profile-cutout.png`.

- [ ] **Step 1: Create `case-creativeflow.html`**
  Author honest, verified flagship case study grounded strictly in `D:\Projects\creativeflow-my\docs\PORTFOLIO_CASE_STUDY.md`: `Live Prototype · Refining UX Flow · 2026`, `Try Live Prototype ↗` (`https://creativeflow-my.vercel.app/`), Malaysian studio friction, v1 (7-stage waterfall) → v2 (3 visual studio surfaces + Parent→Child adaptations), embedded interactive Art Direction Lens (`[data-cf-lens]`), engineering & real dogfooding highlights (`React 19`, `Vite 8`, `23/23` pure-JS tests, zero runtime deps, IndexedDB, optional BYOK Gemini Flash), and clearly marked drop-in `<figure>` slots for Fathi's final UI screenshots.

- [ ] **Step 2: Upgrade `case-carton-dieline.html`**
  Restyle in Optical Specimen layout, embed the live `[data-dieline-sim]` Interactive Simulator directly in the case study, standardize all time-saving copy to `10+ min → <1 min`, preserve the 3-step workflow.

- [ ] **Step 3: Upgrade `case-hasmadi-ecommerce.html` & `case-portfolio-website.html`**
  Restyle both in Optical Specimen layout; preserve Hasmadi Textile's verified WordPress e-commerce + Facebook Ads architecture SVG & story; update `case-portfolio-website.html` to accurately document the V2 Optical Specimen architecture (removing stale V1 three-panel sidebar copy).

- [ ] **Step 4: Commit case study pages**
  `git add case-creativeflow.html case-carton-dieline.html case-hasmadi-ecommerce.html case-portfolio-website.html && git commit -m "feat: add CreativeFlow MY flagship case study and restyle case studies in V2.1"`

---

### Task 7: Profile & Conversion Pages (`about.html`, `resume.html`, `contact.html`) + Full Live Visual Verification

**Files:**
- Modify: `about.html`
- Modify: `resume.html`
- Modify: `contact.html`

**Interfaces:**
- Consumes: `assets/css/style.css`, `assets/js/main.js`, existing software icons (`assets/icons/*.webp`).

- [ ] **Step 1: Upgrade `about.html`**
  Distinct from `resume.html`: focuses on Fathi's personal design philosophy ("design built to trigger a response", behavioral observer mindset, calm precision with sharp contrast, bridging commercial execution with AI-enabled systems), working style (`How I work`, `What I design`, `Beyond design`), verified stats (`5+` years, `4` organisations, `3` exhibition countries, `2` qualifications), creative tools with software icons, and Malay/English proficiency.

- [ ] **Step 2: Upgrade `resume.html`**
  Recruiter-scannable factual layout: preserved `Download Resume (PDF)` pointing to `assets/documents/fathi-afiq-resume.pdf` + secondary `Print / Save PDF` (`window.print()`), all 4 career roles (Kooka Paper, Kitmens, Hasmadi Textile, SDR Millennium Ventures), UiTM education, core skills, software icons, languages, and all 6 Rakyat Digital certificates.

- [ ] **Step 3: Upgrade `contact.html`**
  Direct email (`fathiafiqdesign@gmail.com`), `Send an Email ↗`, one-click `Copy Email` button with `aria-live="polite"` feedback, Behance, LinkedIn, Instagram, and Resume link.

- [ ] **Step 4: Run static integrity grep check across all 9 HTML pages**
  Verify zero occurrences of deleted `profile.webp` (only `profile-cutout.png`) and zero leftover V1 `12 MIN` / `0.3 SEC` inconsistencies across `fathi-afiq-portfolio-V2`.

- [ ] **Step 5: Run full live browser verification at Desktop (`1440×900`) and Mobile (`390×844`)**
  Serve `fathi-afiq-portfolio-V2` via local HTTP server (`BypassSandbox: true`, `IsDaemon: true`) and inspect rendered pages via `browser` subagent:
  - Verify `0` console errors, `0` failed network/image requests, `0px` horizontal overflow on `index.html`, `portfolio.html`, `case-creativeflow.html`, `case-carton-dieline.html`, `about.html`, `resume.html`, `contact.html` at both `1440×900` and `390×844`.
  - Test Hero directional rim light (`RIM LEFT`, `RIM TOP`, `RIM OFF`), `Calm Surface` ↔ `Sharp Contrast`, CreativeFlow Lens toggles, Mother Stage folder switching + sub-project pills + `<dialog>` Lightbox open/keyboard/Escape/focus restore, `portfolio.html` `Folders (6)` ↔ `All Projects (17)` toggle, Illustrator `.jsx` Simulator preset & slider redraw, and `contact.html` Copy Email.
  - Visually inspect desktop & mobile screenshots with `read_file`.

- [ ] **Step 6: Commit final pages & any verification fixes**
  `git add about.html resume.html contact.html && git commit -m "feat: complete V2.1 About, Resume, and Contact pages with verified QA"`
