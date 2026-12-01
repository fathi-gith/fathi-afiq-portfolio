# Fathi Afiq Portfolio V2.1 — Design Specification (Approved)

**Date:** 2026-12-01 (Revision V2.1 — Approved for Implementation)
**Workspace:** `d:\.Resume & Portfolio\2026\fathi-afiq-portfolio-V2` (duplicated from V1 at `d:\.Resume & Portfolio\2026\fathi-afiq-portfolio`, which remains untouched as a local reference)
**Stack:** Static vanilla HTML5, CSS3, ES2022 JavaScript (zero build step, zero runtime frameworks, GitHub Pages ready)
**Visual Reference Prototype:** `.superpowers/brainstorm/approach-1-optical-specimen-v3.html`

---

## 1. Intent & Positioning

### Primary Audience & Goal
- **Primary goal:** Land a **Senior Graphic Designer / Art Direction / hybrid Creative Systems** role (target readers: Creative Directors, Design Leads, Hiring Managers).
- **Secondary goal:** Invite sharp conversations around design direction, production systems, and **CreativeFlow MY**.

### Positioning Hierarchy (First 30-Second Recruiter Scan)
Position Fathi as a **Senior Graphic Designer who combines commercial art direction, real-world production execution, and AI-enabled creative systems** — NOT an AI developer who happens to do graphic design.
1. **01 · Commercial Design & Art Direction** (Social & E-Commerce Campaign Systems, Exhibition & Print, Brand Direction)
2. **02 · AI-Enabled Creative Systems** (**CreativeFlow MY** — Malaysian Creative Intelligence & Art Direction Studio)
3. **03 · Production Engineering & Automation** (Adobe Illustrator `.jsx` Carton Dieline Plugin)

### Personal Brand Identity ("The Reference in the Room")
- **Ethos:** Quiet authority rather than loud self-promotion (*"not the loudest person in the room — the person the brightest people reference"*).
- **Visual tension:** Modern, calm, surgical precision on the surface — sharp, bold contrast underneath.
- **Eyebrow:** `Senior Graphic Designer · Creative Systems` (immediately legible to HR & Creative Directors).
- **Design philosophy:** Design built to **trigger a response** — clarity, conversion, recall, and visual authority rather than decoration.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
1. Replace V1's SaaS/dashboard shell (300px fixed sidebar, sticky `Ctrl K` search bar, drifting purple background blobs, generic bio) with an authored obsidian graphic-design showcase (**The Optical Specimen**).
2. Reserve **modern glass strictly for floating optical & interaction layers** (bottom floating glass dock, overlapping portrait plate, surface mode pill, CreativeFlow Direction Lens console, Studio Vault window + frosted folder pockets, and floating `.jsx` Script Dialog).
3. Deliver a focused 4-chapter homepage arc:
   - **Hero:** Clear positioning headline + commercial expertise summary + transparent cutout (`profile-cutout.png`) with **alpha-preserving directional purple rim backlight** + overlapping frosted editorial bottom plate + `Calm Surface` ↔ `Sharp Contrast` mode switch.
   - **01 / Flagship Case Study (`CreativeFlow MY`):** Framed honestly as `Live Prototype · Refining UX Flow · 2026`, leading with the **Malaysian studio & art-direction problem and workflow** (saving React/Vite/engine implementation details for `case-creativeflow.html`), paired with the interactive **CreativeFlow Art Direction Lens**.
   - **02 / Selected Work (Curated Mother Stage + Frosted Glass Folders):** Showcases Fathi's strongest curated folders (highlighting **Social & E-Commerce Campaign Systems** proudly alongside **Exhibition & Print** and **Art Direction**), with structured storytelling (*Client, Brief, Role, Design Approach, Deliverable*) and a clean `View Full 17-Project Archive →` CTA to `portfolio.html`.
   - **03 / Production Engineering (Illustrator `.jsx` Carton Dieline Simulator):** Crisp 1-sentence explanation + dark-mode Adobe Illustrator **Interactive Simulator** (`Ai` chrome, tool rail, millimeter rulers, live `L × W × H` sliders/presets redrawing cyan Cut & dashed violet Crease paths), standardized to verified **`10+ min → <1 min`** time savings.
   - **04 / Conversation Closer:** Low-friction hiring & peer conversation links (`fathiafiqdesign@gmail.com`, Copy Email, LinkedIn, Behance, Instagram, Resume).
4. Unify **all 9 HTML pages** (`index.html`, `portfolio.html`, `about.html`, `resume.html`, `contact.html`, `case-creativeflow.html`, `case-carton-dieline.html`, `case-hasmadi-ecommerce.html`, `case-portfolio-website.html`) under the same Optical Specimen visual system and bottom floating glass dock.

### Non-Goals
- No backend, CMS, bundler, npm dependencies, or analytics/cookie scripts (analytics explicitly skipped for V2 launch).
- No multi-size `srcset` image generation pipeline (existing `.webp` assets + `loading="lazy"` + explicit dimensions keep manual updates frictionless).
- No edits to the local V1 folder (`fathi-afiq-portfolio`).
- No fabricated metrics, fake CreativeFlow screenshots, or fake Resume PDF contents.

### Anti-Goals (Failure Conditions)
- No flat generic top-navbar SaaS shell, no 300px sidebar, no drifting multi-blob backgrounds, no glass wrapping on plain reading paragraphs.
- **Zero detached floating purple orb** behind the hero cutout — glow must hug the cutout's alpha contour strictly on the cursor-facing side and fade completely to `0` (`RIM OFF`) when the cursor exits the proximity zone.
- **No `Incoming` / empty placeholder folders on the homepage** (reserved strictly for `portfolio.html` so the homepage feels complete and curated).
- **Never discard Fathi's custom compilation covers** — all 17 existing projects and their custom compilation covers remain accessible via `assets/js/projects-data.js` and the `<dialog>` Lightbox.

---

## 3. Approaches Considered

| Approach | Summary | Trade-offs | Outcome |
|---|---|---|---|
| **1. The Optical Specimen** | Matte obsidian canvas (`#060609`), razor hairlines, bold editorial typography (`Bricolage Grotesque` + restrained `Instrument Serif` + `JetBrains Mono`), bottom VisionOS-style floating glass dock, alpha-hugging cutout backlight, unified Mother Stage + Frosted Folders, and live `.jsx` Dieline Simulator. | Relies on typographic restraint and disciplined mobile responsive layout. | **Selected & Approved (V2.1)** |
| **2. The Glass Proof Desk** | Draggable spatial studio light-table with physical-feeling project plates + 1-click Grid fallback. | Higher friction for rushed HR/Creative Director scanning and touch-drag conflicts on mobile. | Rejected |
| **3. The Translucent Monograph** | Pinned giant typographic backdrop with scrolling frosted vellum chapters. | Safe scroll, but weaker signature interaction tied to Fathi's craft. | Rejected |

---

## 4. Technical, Asset & Content Constraints

1. **Isolated Workspace:** All work happens strictly inside `d:\.Resume & Portfolio\2026\fathi-afiq-portfolio-V2`.
2. **Git Hygiene:** Add `.superpowers/` to `.gitignore` in V2 so brainstorm scratch files stay untracked.
3. **Cutout Asset Cleanup:** Rename `assets/images/profile/profile.webp.png` → `assets/images/profile/profile-cutout.png` inside V2 and update every `<img>` and `og:image` reference across all 9 HTML pages (zero stale references to `profile.webp`).
4. **Resume PDF Graceful Handling:**
   - Top-strip `Resume ↗` always links to `resume.html` (never a 404).
   - On `resume.html`, preserve the direct download button pointing to `assets/documents/fathi-afiq-resume.pdf` (so manual PDF upload works later with zero HTML edits) **and** include a secondary `Print / Save PDF` (`window.print()`) button backed by a crisp `@media print` stylesheet.
5. **Verified Contact, Social & Career Data:**
   - Email: `fathiafiqdesign@gmail.com` · LinkedIn: `https://www.linkedin.com/in/fathi-afiq-fv97/` · Behance: `https://www.behance.net/fathiafiq` · Instagram: `https://www.instagram.com/fathii_afiiq/` · CreativeFlow Live: `https://creativeflow-my.vercel.app/`
   - Preserve all 4 career roles (Kooka Paper 2024–Present, Kitmens 2023–2024, Hasmadi Textile 2022–2023, SDR Millennium Ventures 2021–2022), UiTM qualifications, languages (Malay Native, English Professional), software icons, and 6 Rakyat Digital certificates.
   - **About vs. Resume differentiation:** `about.html` focuses on creative philosophy, working style, behavioral design thinking, and capabilities; `resume.html` focuses on factual, recruiter-scannable timeline, education, skills, certificates, and download/print.

---

## 5. Design System, Accessibility & Performance Criteria

### 5.1 Palette & Contrast (WCAG AA Enforced)
- Canvas: `#060609` (`Calm Surface`) / `#030305` (`Sharp Contrast`)
- Elevated surface: `#0c0c12`
- Primary ink: `#f4f4f8` (~18.4:1 on `#060609`)
- Secondary ink: `#a8a8be` (~8.5:1 on `#060609`)
- Muted metadata ink (`--ink-3`): **`#8b8ba3`** (~6.1:1 on `#060609` — lifted from `#636378` so all small `11px` mono labels comfortably clear WCAG AA 4.5:1)
- Optical Accents: `#9b7bff` (amethyst), `#c4b5fd` (lilac highlight); Simulator accents `#ff9a00` (Ai orange), `#38bdf8` (Cut cyan), `#c084fc` (Crease violet)
- **Glass readability rule:** Never place low-contrast grey text directly over busy images; translucent glass pockets over artwork must maintain dark scrim gradients so foreground text always clears 4.5:1.

### 5.2 Typography Hierarchy
- `Bricolage Grotesque` (400, 600, 700, 800): Primary display headings & UI titles.
- `Instrument Serif` (italic 400): **Strictly restrained** — max 1 emphasis word per section heading, surname accent, and frosted folder titles; never used for body paragraphs or multi-word subheadings.
- `DM Sans` (400, 500, 600): Reading & explanation copy (**16px minimum** on desktop body with 1.6 line-height).
- `JetBrains Mono` (400, 500): Technical metadata, coordinates, and script specs only.

### 5.3 Global Navigation
- **Minimal Top Specimen Strip** (non-sticky): `FA · Fathi Afiq` left · `Kuala Lumpur, MY · Visual Direction & Systems` center · `Available · Senior Roles` + `Resume ↗` (links to `resume.html`) right.
- **Bottom Floating Glass Dock** (fixed center, `env(safe-area-inset-bottom)`, 44px+ touch targets, clear active state + visible `:focus-visible`, adequate `padding-bottom` on `body` so last section is never obscured):
  - Deterministic 5-page links across **every** page: `Home` (`index.html`) · `Work` (`portfolio.html`) · `About` (`about.html`) · `Resume` (`resume.html`) · `Talk` (`contact.html`).

### 5.4 Accessibility & Performance Acceptance Criteria
- **Lightbox `<dialog>`:** Focus trap while open, `Escape` to close, `ArrowLeft`/`ArrowRight` frame navigation, accessible `aria-label` controls, `aria-live="polite"` frame announcements, focus restoration to triggering element on close, strict scroll lock (`html:has(dialog[open])`), and non-interfering 1:1 horizontal touch swipe.
- **Image Loading:** Hero `profile-cutout.png` loads eagerly (`fetchpriority="high"`, never lazy); all below-the-fold Vault, folder, and archive images use `loading="lazy"` + `decoding="async"` + explicit aspect ratios/dimensions to prevent CLS.
- **Motion & Cross-Browser:** Respect `@media (prefers-reduced-motion: reduce)` across backlight, folder hover tilt, and transitions; include both `-webkit-mask-image` and `mask-image` for Safari/Firefox parity; zero blocking preloader before first paint; verify `0` console errors, `0` failed assets, and `0px` horizontal overflow at `1440×900` and `390×844`.

---

## 6. Page-by-Page Architecture

### 6.1 Homepage (`index.html`)
1. **Hero — Cutout Backlight Stage:**
   - Eyebrow: `Senior Graphic Designer · Creative Systems`
   - Headline: `Design built to trigger a response.`
   - Supporting commercial statement: *"Modern, calm on the surface — sharp contrast underneath. Over 5 years shipping social & e-commerce campaigns, international exhibitions, and packaging — now building creative systems like CreativeFlow MY."*
   - CTAs: `Explore Selected Work ↓` (scrolls smoothly to `#vault`) + `Calm Surface` ↔ `Sharp Contrast` glass mode toggle (persisted in `sessionStorage`).
   - Portrait stage (`assets/images/profile/profile-cutout.png`):
     - Desktop pointer devices: Dual alpha-preserving silhouette clone layers (`silhouette-backlight` + `silhouette-backlight-tight`) shifted along cursor vector `(nx, ny)` and masked with a localized `-webkit-mask-image` / `mask-image` spotlight pinned to the silhouette perimeter — fading smoothly to `0` (`RIM OFF`) beyond `165px` proximity.
     - Touch / `@media (hover: none)` & `prefers-reduced-motion`: Clean **static ambient purple studio rim** (no forced tap-to-cycle).
     - Anchored at bottom by soft obsidian feather + overlapping frosted glass caption plate (`Fathi Afiq · REF.01` / `Observer · Precision · Edge`).

2. **Section 01 — Flagship Case Study (`CreativeFlow MY`):**
   - Left card: `Live Prototype · Refining UX Flow · 2026` badge. Leads with the **design & production problem** (fragmented WhatsApp briefs, Shopee/TikTok/print safe-zone errors, Bahasa Melayu copy overflow, and undirected AI prompt gambling) and **Fathi's creative system** (`01 Brief & Specs` → `02 Creative Board` → `03 Ship & Pre-Flight` producing dual-track AI Art Direction + Adobe CC Layer Specs). Tech stack details live in `case-creativeflow.html`. Buttons: `Read Case Study →` (`case-creativeflow.html`) and `Try Live Prototype ↗` (`https://creativeflow-my.vercel.app/`).
   - Right instrument: Interactive **CreativeFlow Art Direction Lens** (`Visual Trigger` × `Optical Lighting` controls compiling a live specimen preview & structured art-direction spec).

3. **Section 02 — Selected Work (Curated Mother Stage + Frosted Glass Folders):**
   - Single frosted-glass macOS-style studio window (`~/fathi-afiq / <active-path>`) with discipline filters (`All Selected`, `Social & E-Comm`, `Exhibition & Print`, `Art Direction`) — **curated to the 6 strongest active folders; NO `Incoming` placeholders on the homepage**.
   - **Mother Stage (Top Half):** 16:10 uncropped spotlight viewport + `Zoom Fullscreen ⤢` button (`<dialog>` Lightbox) + sub-project pill switcher (when a folder holds multiple projects) + standardized storytelling block (**Client · Brief · Role · Approach**) + verifiable metadata chips + horizontally scrollable snap filmstrip (`overflow-x: auto; scroll-snap-type: x mandatory`).
   - **Frosted Folder Children (Bottom Half):** 6 translucent frosted folders with subtle, refined 3D open tilt on hover (`rotateX(-10deg)`), peeking real artwork sheets, and click-to-load into the Mother Stage above.
   - Footer strip inside Vault: `View Full 17-Project Archive & Incoming Categories →` (`portfolio.html`).

4. **Section 03 — Production Engineering (Illustrator `.jsx` Carton Dieline Simulator):**
   - 1-sentence intro: *"A custom Adobe Illustrator ExtendScript automation tool that generates press-ready corrugated carton dielines directly from three dimensional inputs — cutting manual prep from 10+ minutes to under 1 minute."*
   - Dark-mode Adobe Illustrator **Interactive Simulator** frame (explicitly labeled `INTERACTIVE SIMULATOR · dieline_gen.jsx`): `Ai` chrome, tool rail, millimeter ruler, live redrawing cyan Cut & dashed violet Crease vector SVG with anchor squares, presets (`Standard`, `Flat Mailer`, `Tall Bottle`), live `L / W / H` sliders, verified stat line (`MANUAL: 10+ MIN → JSX: <1 MIN`), and `Read Technical Case Study →` (`case-carton-dieline.html`).

5. **Section 04 — Conversation Closer:**
   - `Always open to a sharp conversation.` + `Email Fathi ↗`, `Copy Email`, `Resume ↗` (`resume.html`), LinkedIn, Behance, Instagram.

### 6.2 Single Source of Truth Data Model (`assets/js/projects-data.js`)
- Nested schema: `folder → projects[] → frames[]`
- Every project entry contains standardized storytelling fields:
  - `id`, `title`, `client`, `category`, `year`, `brief`, `role`, `approach`, `deliverable`, `tags[]`, `frames[]`
- Every frame supports both images and video/motion reels:
  - `{ type: 'image' | 'video', src, poster?, videoUrl?, alt, caption? }`
- Preserves all 17 existing V1 projects and custom compilation covers across the 6 active folders, plus 2 incoming folders (`Branding & Packaging`, `Commercial & Motion`) flagged `incoming: true` (rendered only on `portfolio.html`).

### 6.3 Secondary Pages (All 8 Pages Unified in Optical Specimen System)
- **`portfolio.html`:** Full Vault powered by `projects-data.js` with **`Folders (6)` ↔ `All Projects (17)`** toggle in the window bar, dedicated `Incoming` category notice for upcoming Branding & Commercial/Motion drops, `<dialog>` Lightbox with video teardown, and a **Case Studies** plate grid linking to all 4 case study pages.
- **`case-creativeflow.html` (NEW):** Grounded strictly in verified facts from `D:\Projects\creativeflow-my\docs\PORTFOLIO_CASE_STUDY.md`: Status (`Live Prototype · Refining UX Flow · 2026`), Live App CTA (`https://creativeflow-my.vercel.app/`), The Malaysian Studio Problem, v1→v2 Strategic Pivot (7-stage waterfall → 3 visual surfaces), Interactive Art Direction Lens embed, Engineering & Dogfooding Notes (`React 19`, `Vite 8`, `IndexedDB`, `23/23` tests, zero runtime deps, BYOK Gemini Flash), and clearly marked drop-in `<figure>` screenshot containers for Fathi's final UI captures.
- **`case-carton-dieline.html`:** Restyled in Optical Specimen layout with embedded live Interactive Dieline Simulator + verified `10+ min → <1 min` narrative.
- **`case-hasmadi-ecommerce.html` & `case-portfolio-website.html`:** Restyled in Optical Specimen layout (`case-portfolio-website.html` updated accurately to document the V2 Optical Specimen system).
- **`about.html`:** Creative philosophy, behavioral observer mindset, working style, capabilities, stats, tool chips, languages (distinct from factual resume).
- **`resume.html`:** Recruiter-scannable experience timeline, education, skills, 6 Rakyat Digital certificates, direct `assets/documents/fathi-afiq-resume.pdf` download slot + `Print / Save PDF` (`@media print` stylesheet).
- **`contact.html`:** Direct email (`fathiafiqdesign@gmail.com`), one-click Copy Email with live feedback, LinkedIn, Behance, Instagram, and Resume link.

---

## 7. What's Left to the Builder
- Internal CSS structuring (`assets/css/style.css` + print rules) and JS modularity (`projects-data.js` + `main.js`).
- Exact spring easing curves, subtle entrance motion, and responsive `clamp()` values within the accessibility/contrast bounds defined in Section 5.
- Non-blocking micro-polish on the `FA` badge (no multi-second splash preloader).
