/**
 * Fathi Afiq Portfolio V2.1 — Interactive Runtime Controller
 * Modular, zero-dependency, progressive page initializers.
 */
(() => {
  'use strict';

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = () =>
    window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ========================================================================
     1. SURFACE MODE (Calm Surface <-> Sharp Contrast, persisted per session)
     ======================================================================== */
  function initSurfaceMode() {
    const buttons = Array.from(document.querySelectorAll('[data-set-mode]'));
    const apply = (mode) => {
      const valid = mode === 'contrast' ? 'contrast' : 'calm';
      document.documentElement.dataset.mode = valid;
      buttons.forEach((btn) =>
        btn.setAttribute('aria-pressed', String(btn.dataset.setMode === valid))
      );
      try { sessionStorage.setItem('fa-surface-mode', valid); } catch (_) {}
    };

    try {
      const saved = sessionStorage.getItem('fa-surface-mode');
      if (saved === 'contrast' || saved === 'calm') apply(saved);
    } catch (_) {}

    buttons.forEach((btn) =>
      btn.addEventListener('click', () => {
        const next = btn.dataset.setMode;
        if (document.documentElement.dataset.mode !== next) {
          apply(next);
          if (!prefersReducedMotion()) {
            document.body.classList.remove('mode-pulse');
            void document.body.offsetWidth;
            document.body.classList.add('mode-pulse');
            window.setTimeout(() => document.body.classList.remove('mode-pulse'), 560);
          }
        }
      })
    );
  }

  /* ========================================================================
     2. SILHOUETTE-HUGGING DIRECTIONAL PURPLE BACKLIGHT (Desktop Fine Pointer)
        Mobile / Touch / Reduced Motion falls back cleanly to CSS static rim.
     ======================================================================== */
  function initCutoutBacklight() {
    const stage = document.getElementById('cutoutStage');
    const figure = document.getElementById('cutoutFigure');
    const lightLabel = document.getElementById('lightLabel');
    if (!stage || !figure) return;

    if (prefersReducedMotion() || isCoarsePointer()) {
      stage.classList.add('lit');
      if (lightLabel) lightLabel.textContent = 'AMBIENT RIM';
      return;
    }

    const PROXIMITY_RADIUS = 165;
    const target = { x: 52, y: 48, nx: 0, ny: 0, alpha: 0 };
    const current = { x: 52, y: 48, nx: 0, ny: 0, alpha: 0 };
    let rafId = 0;

    function tick() {
      const k = 0.15;
      current.x += (target.x - current.x) * k;
      current.y += (target.y - current.y) * k;
      current.nx += (target.nx - current.nx) * k;
      current.ny += (target.ny - current.ny) * k;
      current.alpha += (target.alpha - current.alpha) * k;

      const a = current.alpha < 0.004 ? 0 : current.alpha;
      figure.style.setProperty('--glow-x', current.x.toFixed(1) + '%');
      figure.style.setProperty('--glow-y', current.y.toFixed(1) + '%');
      figure.style.setProperty('--glow-alpha', a.toFixed(3));
      figure.style.setProperty('--rim-x', (current.nx * 14).toFixed(1) + 'px');
      figure.style.setProperty('--rim-y', (current.ny * 14).toFixed(1) + 'px');
      figure.style.setProperty('--rim-x2', (current.nx * 4.5).toFixed(1) + 'px');
      figure.style.setProperty('--rim-y2', (current.ny * 4.5).toFixed(1) + 'px');

      const settled =
        Math.abs(target.alpha - current.alpha) < 0.003 &&
        Math.abs(target.x - current.x) < 0.08 &&
        Math.abs(target.y - current.y) < 0.08;

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function scheduleTick() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function handleMove(e) {
      const rect = figure.getBoundingClientRect();
      const clampedX = Math.max(rect.left, Math.min(e.clientX, rect.right));
      const clampedY = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
      const dist = Math.hypot(e.clientX - clampedX, e.clientY - clampedY);

      if (dist > PROXIMITY_RADIUS) {
        target.alpha = 0;
        stage.classList.remove('lit');
        if (lightLabel) lightLabel.textContent = 'RIM OFF';
        scheduleTick();
        return;
      }

      target.alpha = Math.max(0, Math.min(1, 1 - Math.pow(dist / PROXIMITY_RADIUS, 1.35)));
      const cx = rect.left + rect.width * 0.52;
      const cy = rect.top + rect.height * 0.48;
      const vx = e.clientX - cx;
      const vy = e.clientY - cy;
      const mag = Math.hypot(vx, vy) || 1;
      const strength = Math.min(1, mag / (rect.width * 0.35));

      target.nx = (vx / mag) * strength;
      target.ny = (vy / mag) * strength;
      target.x = 52 + target.nx * 30;
      target.y = 48 + target.ny * 32;

      stage.classList.add('lit');
      if (lightLabel) {
        // Always single short token (zero line wrap / zero layout shift on hover)
        if (Math.abs(target.nx) > Math.abs(target.ny)) {
          lightLabel.textContent = target.nx < 0 ? 'RIM LEFT' : 'RIM RIGHT';
        } else if (Math.abs(target.ny) > 0.25) {
          lightLabel.textContent = target.ny < 0 ? 'RIM TOP' : 'RIM LOW';
        } else {
          lightLabel.textContent = 'RIM ON';
        }
      }
      scheduleTick();
    }

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', () => {
      target.alpha = 0;
      stage.classList.remove('lit');
      if (lightLabel) lightLabel.textContent = 'RIM OFF';
      scheduleTick();
    });
  }

  /* ========================================================================
     3. CREATIVEFLOW MY — LIVE PRE-FLIGHT & PROMPT STUDIO SPECIMEN
     ======================================================================== */
  function initCreativeFlowLens() {
    const lenses = document.querySelectorAll('[data-cf-lens]');
    if (!lenses.length) return;

    const briefs = {
      tiktok: {
        label: 'TIKTOK 9:16',
        ratioClass: 'ratio-916',
        ratioText: 'ARTBOARD: 1080×1920 px (9:16) · sRGB',
        palette: ['#F5F1EB', '#231718', '#D9381E'],
        textCol: '#231718',
        pillBg: '#D9381E',
        pillCol: '#FFFFFF',
        artHeadline: 'Kopi Kafe RM1.95',
        artPill: 'TEBUS 11.11',
        deadZones: `
          <div class="cf-deadzone cf-dz-top">TOP 240px</div>
          <div class="cf-deadzone cf-dz-right">200px</div>
          <div class="cf-deadzone cf-dz-bottom">660px BASKET</div>
        `,
        beam: 'radial-gradient(circle at 80% 18%, rgba(217,56,30,0.22), transparent 52%), linear-gradient(155deg, #17121b 0%, #09090f 70%)',
        basePrompt: 'Scene: Macro high-speed cold brew coffee bottle on frosted travertine plinth, clean negative space inside central 9:16 safe window (clear of bottom 660px TikTok basket). Palette: 60% iced-milk #F5F1EB, 30% espresso #231718, 10% vermilion #D9381E cap seal. ZERO text or logos.',
        posterPrompt: 'Poster Concept: KilatBrew 11.11 Cold Brew vertical ad. Headline "Kopi Kafe RM1.95/Cawan" locked above center safe zone; shortened BM CTA pill (<18 chars) clear of TikTok right 200px rail & bottom 660px basket. High-key condensation lighting.',
        guardrails: [
          { text: 'BM CTA +69% OVERFLOW GUARD', tone: 'is-warn' },
          { text: '660PX BASKET CLEAR', tone: '' },
          { text: '11.11 OCCASION LOCK', tone: 'is-ok' }
        ],
        trackB: 'TRACK B: Layer 01 TikTok_9x16_SafeZone.svg + 60-30-10 Swatch Card ready.'
      },
      shopee: {
        label: 'SHOPEE 1:1',
        ratioClass: 'ratio-11',
        ratioText: 'ARTBOARD: 1080×1080 px (1:1) · sRGB',
        palette: ['#F5F1EB', '#231718', '#D9381E'],
        textCol: '#231718',
        pillBg: '#D9381E',
        pillCol: '#FFFFFF',
        artHeadline: '2 Botol RM39',
        artPill: '11.11 COMBO',
        deadZones: `<div class="cf-deadzone cf-dz-shopee">SHOPEE 200px FRAME</div>`,
        beam: 'radial-gradient(circle at 22% 18%, rgba(245,241,235,0.16), transparent 52%), linear-gradient(155deg, #16141c 0%, #09090f 70%)',
        basePrompt: 'Scene: Twin-pack cold brew concentrate bottles centered in upper 78% composition, leaving bottom 200px clear for Shopee 11.11 Seller Centre frame overlay. Palette: #F5F1EB studio backdrop, #231718 shadow anchors, #D9381E physical promo tag. ZERO text.',
        posterPrompt: 'Poster Concept: Shopee 1:1 11.11 Main Cover. Hero twin bottles elevated above 200px campaign frame; bold "2 Botol RM39" price anchor passes 180px mobile thumbnail squint test. Crisp sunlit studio lighting.',
        guardrails: [
          { text: 'SHOPEE 200PX FRAME CLEAR', tone: 'is-warn' },
          { text: '180PX THUMBNAIL SQUINT OK', tone: 'is-ok' },
          { text: 'NO HALLUCINATED TEXT', tone: '' }
        ],
        trackB: 'TRACK B: Layer 01 Shopee_1x1_200pxGuard.svg + Adobe CC Layer Blueprint.'
      },
      kooka: {
        label: '4:5 B2B KOOKA',
        ratioClass: 'ratio-45',
        ratioText: 'ARTBOARD: 1080×1350 px (4:5) · B2B FMCG',
        palette: ['#1E293B', '#F1F5F9', '#D97706'],
        textCol: '#F1F5F9',
        pillBg: '#D97706',
        pillCol: '#111827',
        artHeadline: 'Bulk Clearance',
        artPill: 'END-YEAR',
        deadZones: `<div class="cf-deadzone cf-dz-bleed"></div>`,
        beam: 'radial-gradient(circle at 82% 20%, rgba(217,119,6,0.26), transparent 50%), linear-gradient(155deg, #0f172a 0%, #06080f 72%)',
        basePrompt: 'Scene: Stacked multi-unit commercial paper cartons on matte slate studio floor (#1E293B). Auto-detected dark backdrop (luminance 0.14 < 0.42): directional key + crisp rim lighting. 10% amber (#D97706) anchored to physical matte tray. Zero B2B jargon, zero text.',
        posterPrompt: 'Poster Concept: Kooka Paper End-Year Bulk Clearance (4:5). Industrial slate #1E293B surface with directional rim light, precision silver #F1F5F9 specs, clearance amber #D97706 badge. Strict End-Year occasion lock (zero Raya/festive drift).',
        guardrails: [
          { text: 'LUMINANCE < 0.42 → KEY + RIM', tone: 'is-warn' },
          { text: '10% ACCENT → MATTE TRAY', tone: 'is-ok' },
          { text: 'NO RAYA COPY DRIFT', tone: '' }
        ],
        trackB: 'TRACK B: Layer 01 Kooka_4x5_SafeZone.svg + Dark-Backdrop Spec Sheet.'
      }
    };

    const modes = {
      base: {
        label: 'BASE SCENE',
        kicker: 'TRACK A // BASE SCENE (ZERO-TEXT COMPOSITE PLATE)'
      },
      poster: {
        label: 'FULL POSTER',
        kicker: 'TRACK A // FULL CONCEPT POSTER (BM/EN COPY LOCKED)'
      }
    };

    lenses.forEach((root) => {
      const state = { brief: 'tiktok', mode: 'base' };
      const beam = root.querySelector('[data-cf-beam]');
      const artboard = root.querySelector('[data-cf-artboard]');
      const swatches = root.querySelector('[data-cf-swatches]');
      const hexRow = root.querySelector('[data-cf-hex]');
      const kicker = root.querySelector('[data-cf-kicker]');
      const headline = root.querySelector('[data-cf-headline]');
      const guardsEl = root.querySelector('[data-cf-guards]');
      const directive = root.querySelector('[data-cf-directive]');
      const ratio = root.querySelector('[data-cf-ratio]');
      const readout = root.querySelector('[data-cf-readout]');

      const render = () => {
        const b = briefs[state.brief];
        const m = modes[state.mode];
        if (beam) beam.style.background = b.beam;
        if (artboard) {
          artboard.className = `cf-artboard ${b.ratioClass}`;
          artboard.style.background = b.palette[0];
          const innerHtml = state.mode === 'poster'
            ? `<div class="cf-artboard-inner">
                 <span class="cf-artboard-headline" style="color:${b.textCol}">${b.artHeadline}</span>
                 <span class="cf-artboard-pill" style="background:${b.pillBg};color:${b.pillCol}">${b.artPill}</span>
               </div>`
            : `<div class="cf-artboard-inner">
                 <span class="cf-artboard-pill" style="background:rgba(0,0,0,0.45);color:#fff;border:1px dashed rgba(255,255,255,0.45)">ZERO-TEXT PLATE</span>
               </div>`;
          artboard.innerHTML = `${b.deadZones}${innerHtml}`;
        }
        if (swatches) {
          swatches.innerHTML = b.palette.map((c) => `<span style="background:${c}"></span>`).join('');
        }
        if (hexRow) {
          hexRow.innerHTML = b.palette.map((c) => `<span>${c}</span>`).join('');
        }
        if (kicker) kicker.textContent = m.kicker;
        if (headline) headline.textContent = state.mode === 'base' ? b.basePrompt : b.posterPrompt;
        if (guardsEl) {
          guardsEl.innerHTML = b.guardrails
            .map((g) => `<span class="cf-guard-chip ${g.tone}">${g.text}</span>`)
            .join('');
        }
        if (directive) directive.textContent = b.trackB;
        if (ratio) ratio.textContent = b.ratioText;
        if (readout) readout.textContent = `${b.label} · ${m.label}`;
      };

      root.querySelectorAll('[data-cf-group]').forEach((group) => {
        const key = group.dataset.cfGroup;
        group.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            state[key] = btn.dataset.val;
            group.querySelectorAll('button').forEach((b) =>
              b.setAttribute('aria-pressed', String(b === btn))
            );
            render();
          });
        });
      });

      render();
    });
  }

  /* ========================================================================
     4. ACCESSIBLE NATIVE <DIALOG> LIGHTBOX (Images + Video Teardown + Swipe)
     ======================================================================== */
  function createLightboxController() {
    const dialog = document.getElementById('lightbox');
    if (!dialog) return null;

    const titleEl = dialog.querySelector('[data-lb-title]');
    const metaEl = dialog.querySelector('[data-lb-meta]');
    const liveEl = dialog.querySelector('[data-lb-live]');
    const mediaWrap = dialog.querySelector('[data-lb-media]');
    const thumbsWrap = dialog.querySelector('[data-lb-thumbs]');
    const closeBtn = dialog.querySelector('[data-lb-close]');
    const prevBtn = dialog.querySelector('[data-lb-prev]');
    const nextBtn = dialog.querySelector('[data-lb-next]');
    const stageEl = dialog.querySelector('.lb-stage');

    let currentProject = null;
    let currentIndex = 0;
    let returnFocusEl = null;

    function teardownMedia() {
      if (mediaWrap) mediaWrap.innerHTML = '';
    }

    function renderFrame(index) {
      if (!currentProject || !currentProject.frames.length) return;
      const total = currentProject.frames.length;
      currentIndex = ((index % total) + total) % total;
      const frame = currentProject.frames[currentIndex];

      teardownMedia();

      if (frame.type === 'video' && frame.videoUrl) {
        if (/\.(mp4|webm|ogg)(\?|$)/i.test(frame.videoUrl)) {
          const vid = document.createElement('video');
          vid.className = 'lb-video-frame';
          vid.src = frame.videoUrl;
          if (frame.poster) vid.poster = frame.poster;
          vid.controls = true;
          vid.playsInline = true;
          mediaWrap.appendChild(vid);
        } else {
          const iframe = document.createElement('iframe');
          iframe.className = 'lb-video-frame';
          iframe.src = frame.videoUrl;
          iframe.title = frame.alt || currentProject.title;
          iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
          iframe.allowFullscreen = true;
          mediaWrap.appendChild(iframe);
        }
      } else {
        const img = document.createElement('img');
        img.src = frame.src;
        img.alt = frame.alt || currentProject.title;
        img.decoding = 'async';
        mediaWrap.appendChild(img);
      }

      if (metaEl) {
        metaEl.textContent = `${currentProject.client} · Frame ${currentIndex + 1} of ${total}`;
      }
      if (liveEl) {
        liveEl.textContent = `Showing frame ${currentIndex + 1} of ${total}: ${frame.alt || currentProject.title}`;
      }
      if (prevBtn) prevBtn.hidden = total <= 1;
      if (nextBtn) nextBtn.hidden = total <= 1;

      if (thumbsWrap) {
        thumbsWrap.querySelectorAll('button').forEach((btn, i) => {
          btn.classList.toggle('active', i === currentIndex);
          btn.setAttribute('aria-current', i === currentIndex ? 'true' : 'false');
        });
      }
    }

    function open(project, startIdx = 0, triggerEl = null) {
      if (!project || !project.frames || !project.frames.length) return;
      currentProject = project;
      returnFocusEl = triggerEl || document.activeElement;

      if (titleEl) titleEl.textContent = project.title;
      if (thumbsWrap) {
        thumbsWrap.innerHTML = '';
        project.frames.forEach((f, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.setAttribute('aria-label', `View frame ${idx + 1}`);
          const img = document.createElement('img');
          img.src = f.poster || f.src;
          img.alt = '';
          img.loading = 'lazy';
          btn.appendChild(img);
          btn.addEventListener('click', () => renderFrame(idx));
          thumbsWrap.appendChild(btn);
        });
      }

      document.documentElement.classList.add('modal-open');
      if (!dialog.open) dialog.showModal();
      renderFrame(startIdx);
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      teardownMedia();
      if (dialog.open) dialog.close();
      document.documentElement.classList.remove('modal-open');
      if (returnFocusEl && typeof returnFocusEl.focus === 'function') {
        returnFocusEl.focus();
      }
    }

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', () => renderFrame(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderFrame(currentIndex + 1));

    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      close();
    });

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) close();
    });

    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        renderFrame(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        renderFrame(currentIndex + 1);
      } else if (e.key === 'Tab') {
        const focusables = Array.from(
          dialog.querySelectorAll('button:not([hidden]), a[href], [tabindex]:not([tabindex="-1"])')
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // 1:1 horizontal touch swipe (without hijacking vertical scroll)
    if (stageEl) {
      let startX = 0;
      let startY = 0;
      let tracking = false;
      stageEl.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'touch') return;
        startX = e.clientX;
        startY = e.clientY;
        tracking = true;
      }, { passive: true });

      stageEl.addEventListener('pointerup', (e) => {
        if (!tracking) return;
        tracking = false;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          renderFrame(dx < 0 ? currentIndex + 1 : currentIndex - 1);
        }
      }, { passive: true });
    }

    const api = { open, close };
    window.openProjectLightbox = open;
    return api;
  }

  /* ========================================================================
     5. STUDIO VAULT — MOTHER STAGE + FROSTED FOLDERS + 17-PROJECT TOGGLE
     ======================================================================== */
  function initStudioVault(lightbox) {
    const vaults = document.querySelectorAll('[data-vault]');
    if (!vaults.length || !window.PORTFOLIO_DATA) return;

    vaults.forEach((vault) => {
      const mode = vault.dataset.vaultMode || 'curated';
      const allFolders = window.PORTFOLIO_DATA.folders.filter((f) =>
        mode === 'full' ? true : !f.incoming
      );

      const pathEl = vault.querySelector('[data-vault-path]');
      const motherStage = vault.querySelector('[data-mother-stage]');
      const motherViewport = vault.querySelector('[data-mother-viewport]');
      const subPills = vault.querySelector('[data-subproject-pills]');
      const motherClient = vault.querySelector('[data-mother-client]');
      const motherTitle = vault.querySelector('[data-mother-title]');
      const storyGrid = vault.querySelector('[data-story-grid]');
      const tagRow = vault.querySelector('[data-tag-row]');
      const filmstrip = vault.querySelector('[data-mother-filmstrip]');
      const filmstripHead = vault.querySelector('[data-filmstrip-head]');
      const foldersGrid = vault.querySelector('[data-folders-grid]');
      const allProjectsGrid = vault.querySelector('[data-all-projects-grid]');

      let activeCat = 'all';
      let activeView = 'folders'; // 'folders' | 'projects'
      let activeFolder = allFolders[0];
      let activeProjectIdx = 0;
      let activeFrameIdx = 0;

      function renderMotherViewport(project, frameIdx) {
        if (!motherViewport) return;
        const frames = project.frames || [];
        motherViewport.innerHTML = '';

        const badge = document.createElement('span');
        badge.className = 'mother-badge mono';
        badge.textContent = activeFolder.badge;
        motherViewport.appendChild(badge);

        if (!frames.length) {
          const empty = document.createElement('div');
          empty.className = 'mother-empty';
          empty.innerHTML = `<span class="mono" style="color:var(--accent-hot)">${project.year} · INCOMING UPLOAD</span><strong>${project.title}</strong><p style="max-width:38ch;font-size:14px">${project.deliverable}</p>`;
          motherViewport.appendChild(empty);
          return;
        }

        activeFrameIdx = Math.max(0, Math.min(frameIdx, frames.length - 1));
        const frame = frames[activeFrameIdx];

        const mediaBtn = document.createElement('button');
        mediaBtn.type = 'button';
        mediaBtn.className = 'mother-media-btn';
        mediaBtn.setAttribute('aria-label', `Zoom ${project.title} fullscreen`);
        const img = document.createElement('img');
        img.src = frame.poster || frame.src;
        img.alt = frame.alt || project.title;
        img.loading = 'lazy';
        img.decoding = 'async';
        mediaBtn.appendChild(img);
        mediaBtn.addEventListener('click', () => {
          if (lightbox) lightbox.open(project, activeFrameIdx, mediaBtn);
        });
        motherViewport.appendChild(mediaBtn);

        if (!prefersReducedMotion()) {
          motherViewport.classList.remove('shutter-in');
          void motherViewport.offsetWidth;
          motherViewport.classList.add('shutter-in');
        }

        const counter = document.createElement('span');
        counter.className = 'mother-counter mono';
        counter.textContent = `FRAME ${String(activeFrameIdx + 1).padStart(2, '0')} / ${String(frames.length).padStart(2, '0')}`;
        motherViewport.appendChild(counter);

        const zoomBtn = document.createElement('button');
        zoomBtn.type = 'button';
        zoomBtn.className = 'mother-zoom-btn mono';
        zoomBtn.textContent = frame.type === 'video' ? 'PLAY REEL ⤢' : 'ZOOM ⤢';
        zoomBtn.addEventListener('click', () => {
          if (lightbox) lightbox.open(project, activeFrameIdx, zoomBtn);
        });
        motherViewport.appendChild(zoomBtn);

        if (filmstrip) {
          filmstrip.querySelectorAll('button').forEach((b, i) =>
            b.classList.toggle('active', i === activeFrameIdx)
          );
        }
      }

      function renderProjectInMother(folder, projIdx) {
        activeFolder = folder;
        activeProjectIdx = projIdx;
        const project = folder.projects[projIdx] || folder.projects[0];
        if (!project) return;

        if (pathEl) pathEl.textContent = folder.path;
        if (motherClient) motherClient.textContent = `${project.client} · ${project.year}`;
        if (motherTitle) motherTitle.textContent = project.title;

        // Sub-project pill tabs when folder merges multiple projects
        if (subPills) {
          if (folder.projects.length > 1) {
            subPills.hidden = false;
            subPills.innerHTML = '';
            folder.projects.forEach((p, idx) => {
              const b = document.createElement('button');
              b.type = 'button';
              b.textContent = p.title.split('—')[0].trim();
              b.setAttribute('aria-pressed', String(idx === projIdx));
              b.addEventListener('click', () => renderProjectInMother(folder, idx));
              subPills.appendChild(b);
            });
          } else {
            subPills.hidden = true;
            subPills.innerHTML = '';
          }
        }

        // Standardized storytelling <dl>
        if (storyGrid) {
          storyGrid.innerHTML = `
            <div class="story-row"><dt>Brief</dt><dd>${project.brief}</dd></div>
            <div class="story-row"><dt>Role</dt><dd><strong>${project.role}</strong></dd></div>
            <div class="story-row"><dt>Approach</dt><dd>${project.approach}</dd></div>
          `;
        }

        if (tagRow) {
          tagRow.innerHTML = (project.tags || [])
            .map((t) => `<span class="tag-chip">${t}</span>`)
            .join('');
        }

        // Horizontally scrollable snap filmstrip
        if (filmstrip && filmstripHead) {
          filmstrip.innerHTML = '';
          if (project.frames.length > 0) {
            filmstripHead.hidden = false;
            project.frames.forEach((f, idx) => {
              const btn = document.createElement('button');
              btn.type = 'button';
              if (idx === 0) btn.classList.add('active');
              btn.setAttribute('aria-label', `Preview frame ${idx + 1} of ${project.frames.length}`);
              const im = document.createElement('img');
              im.src = f.poster || f.src;
              im.alt = '';
              if (idx >= 6) im.loading = 'lazy';
              im.decoding = 'async';
              btn.appendChild(im);
              btn.addEventListener('click', () => renderMotherViewport(project, idx));
              filmstrip.appendChild(btn);
            });
          } else {
            filmstripHead.hidden = true;
          }
        }

        renderMotherViewport(project, 0);

        // Highlight active frosted folder card
        if (foldersGrid) {
          foldersGrid.querySelectorAll('.glass-folder').forEach((card) => {
            const isAct = card.dataset.folderId === folder.id;
            card.classList.toggle('active', isAct);
            const st = card.querySelector('[data-folder-state]');
            if (st) st.textContent = isAct ? 'SELECTED' : 'LOAD ↑';
          });
        }
      }

      function getVisibleFolders() {
        if (activeCat === 'all') {
          return allFolders.filter((f) => !f.incoming);
        }
        return allFolders.filter((f) => f.cat === activeCat);
      }

      function renderFolders() {
        if (!foldersGrid) return;
        foldersGrid.innerHTML = '';
        const visible = getVisibleFolders();

        visible.forEach((folder) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'glass-folder' + (folder.id === activeFolder.id ? ' active' : '');
          btn.dataset.folderId = folder.id;

          const sheetsHtml = folder.previewFrames.length
            ? `
              <div class="folder-sheets" aria-hidden="true">
                ${folder.previewFrames[2] ? `<div class="sheet sheet-3"><img src="${folder.previewFrames[2]}" alt="" loading="lazy" decoding="async"></div>` : ''}
                ${folder.previewFrames[1] ? `<div class="sheet sheet-2"><img src="${folder.previewFrames[1]}" alt="" loading="lazy" decoding="async"></div>` : ''}
                ${folder.previewFrames[0] ? `<div class="sheet sheet-1"><img src="${folder.previewFrames[0]}" alt="" loading="lazy" decoding="async"></div>` : ''}
              </div>
            `
            : '';

          btn.innerHTML = `
            <div class="folder-shell">
              <div class="folder-back"><span class="folder-tab">${folder.tabLabel}</span></div>
              ${sheetsHtml}
              <div class="folder-front">
                <div class="folder-front-top mono"><span>${folder.clientTag}</span><span>${folder.countLabel}</span></div>
                <div>
                  <div class="folder-title">${folder.title}</div>
                  <div class="folder-sub">
                    <span>${folder.subtitle}</span>
                    <span class="mono" data-folder-state style="color:var(--accent-hot)">${folder.id === activeFolder.id ? 'SELECTED' : 'LOAD ↑'}</span>
                  </div>
                </div>
              </div>
            </div>
          `;

          btn.addEventListener('click', () => {
            renderProjectInMother(folder, 0);
            if (motherStage) motherStage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          });

          foldersGrid.appendChild(btn);
        });

        if (visible.length && !visible.some((f) => f.id === activeFolder.id)) {
          renderProjectInMother(visible[0], 0);
        }
      }

      function renderFlatProjects() {
        if (!allProjectsGrid) return;
        allProjectsGrid.innerHTML = '';
        const visibleFolders = getVisibleFolders();

        visibleFolders.forEach((folder) => {
          folder.projects.forEach((project) => {
            const hasFrames = project.frames && project.frames.length > 0;
            const card = document.createElement(hasFrames ? 'button' : 'div');
            if (hasFrames) card.type = 'button';
            card.className = 'project-card';
            if (!hasFrames) card.style.cursor = 'default';
            const cover = hasFrames ? (project.frames[0].poster || project.frames[0].src) : '';

            card.innerHTML = `
              <div class="project-card-thumb">
                ${cover ? `<img src="${cover}" alt="" loading="lazy" decoding="async">` : `<div class="mother-empty"><span class="mono">CURATING · UPLOADING SOON</span></div>`}
              </div>
              <div class="project-card-body">
                <span class="mono" style="color:var(--accent-hot)">${project.category} · ${hasFrames ? `${project.frames.length} FRAMES` : 'INCOMING'}</span>
                <h4>${project.title}</h4>
                <p>${project.client}</p>
              </div>
            `;

            if (hasFrames) {
              card.addEventListener('click', () => {
                if (lightbox) lightbox.open(project, 0, card);
              });
            }
            allProjectsGrid.appendChild(card);
          });
        });
      }

      // Discipline filter tabs
      vault.querySelectorAll('[data-vault-cat]').forEach((tab) => {
        tab.addEventListener('click', () => {
          activeCat = tab.dataset.vaultCat;
          vault.querySelectorAll('[data-vault-cat]').forEach((t) =>
            t.setAttribute('aria-pressed', String(t === tab))
          );
          renderFolders();
          if (allProjectsGrid) renderFlatProjects();
        });
      });

      // Folders (6) <-> All Projects (17) toggle (portfolio.html)
      vault.querySelectorAll('[data-vault-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeView = btn.dataset.vaultView;
          vault.querySelectorAll('[data-vault-view]').forEach((b) =>
            b.setAttribute('aria-pressed', String(b === btn))
          );
          const showFlat = activeView === 'projects';
          if (motherStage) motherStage.hidden = showFlat;
          if (foldersGrid) foldersGrid.hidden = showFlat;
          if (allProjectsGrid) {
            allProjectsGrid.hidden = !showFlat;
            if (showFlat) renderFlatProjects();
          }
        });
      });

      renderFolders();
      renderProjectInMother(allFolders[0], 0);
    });
  }

  /* ========================================================================
     6. LIVE INTERACTIVE KOOKA PACKAGING AUTOMATION SUITE v3.2 SIMULATOR
        Supports Carton (RSC), Polybag (5-Zone Auto-Fold), and Logo Napkin
        (Coin-Edge / Quilted Emboss + 1-Click 2-Ink Plate Separator!)
     ======================================================================== */
  function initDielineSimulator() {
    const sims = document.querySelectorAll('[data-dieline-sim]');
    if (!sims.length) return;

    sims.forEach((root) => {
      const inL = root.querySelector('[data-dim="L"]');
      const inW = root.querySelector('[data-dim="W"]');
      const inH = root.querySelector('[data-dim="H"]');
      const inPbW = root.querySelector('[data-pb="W"]');
      const inPbL = root.querySelector('[data-pb="L"]');
      const inPbSG = root.querySelector('[data-pb="SG"]');
      const outL = root.querySelector('[data-out="L"]');
      const outW = root.querySelector('[data-out="W"]');
      const outH = root.querySelector('[data-out="H"]');
      const outPbW = root.querySelector('[data-out="pbW"]');
      const outPbL = root.querySelector('[data-out="pbL"]');
      const outPbSG = root.querySelector('[data-out="pbSG"]');
      const svg = root.querySelector('[data-dieline-svg]');
      const docName = root.querySelector('[data-ai-doc]');
      const scriptLabel = root.querySelector('[data-ai-script]');
      const sheetOut = root.querySelector('[data-sheet-out]');
      const rulerTop = root.querySelector('.ai-ruler-top');
      const rulerMax = root.querySelector('[data-ruler-max]');
      const runBtn = root.querySelector('[data-jsx-run]');
      if (!inL || !inW || !inH || !svg) return;

      function updateRuler(maxMM) {
        if (rulerTop) {
          const spans = rulerTop.querySelectorAll('span');
          if (spans.length === 5) {
            spans[0].textContent = '0 mm';
            spans[1].textContent = String(Math.round(maxMM * 0.25));
            spans[2].textContent = String(Math.round(maxMM * 0.5));
            spans[3].textContent = String(Math.round(maxMM * 0.75));
            spans[4].textContent = `${maxMM} mm`;
            return;
          }
        }
        if (rulerMax) rulerMax.textContent = `${maxMM} mm`;
      }

      let activeMode = 'carton';
      let boardMode = 'white';
      let showSafe = true;
      let pbSealPos = 'bottom';
      let pbAutoFold = true;
      let pbBodyVal = 190;
      let nkSize = '24';
      let nkEmboss = 'border';
      let nkSeparated = true;

      const arrow = (x, y, dx, dy, col) => {
        const len = 4.2;
        const hw = 1.9;
        const bx = x - dx * len;
        const by = y - dy * len;
        const px = -dy * hw;
        const py = dx * hw;
        return `<polygon fill="${col}" points="${x.toFixed(1)},${y.toFixed(1)} ${(bx + px).toFixed(1)},${(by + py).toFixed(1)} ${(bx - px).toFixed(1)},${(by - py).toFixed(1)}" />`;
      };

      function renderMiniHeader(hdrX, hdrY, hdrW, measText, row6Label, row6Val, extraNote, swatchesHtml) {
        return `
          <text x="${hdrX}" y="${hdrY + 6}" fill="#22803e" font-family="DM Sans, sans-serif" font-size="6.8" font-weight="700">KOOKA PAPER MANUFACTURING SDN BHD</text>
          <rect x="${hdrX}" y="${hdrY + 9}" width="92" height="10" fill="#e9f0e8" stroke="#18181b" stroke-width="0.6" />
          <text x="${hdrX + 46}" y="${hdrY + 16}" fill="#3f3f46" font-family="DM Sans, sans-serif" font-size="5.3" font-weight="700" text-anchor="middle">ARTWORK SPECIFICATION</text>
          <text x="${hdrX + hdrW - 76}" y="${hdrY + 16}" fill="#3f3f46" font-family="DM Sans, sans-serif" font-size="5.3" font-weight="700" text-anchor="end">PART NUMBER:</text>
          <rect x="${hdrX + hdrW - 73}" y="${hdrY + 9}" width="73" height="10" fill="#fff" stroke="#18181b" stroke-width="0.8" />
          <text x="${hdrX + hdrW - 36.5}" y="${hdrY + 16}" fill="#111" font-family="JetBrains Mono, monospace" font-size="5.3" font-weight="700" text-anchor="middle">KP-V32</text>

          <rect x="${hdrX}" y="${hdrY + 21}" width="${hdrW}" height="52" fill="#fff" stroke="#111" stroke-width="1.35" />
          <rect x="${hdrX + 3}" y="${hdrY + 24}" width="252" height="46" fill="none" stroke="#333" stroke-width="0.55" />
          <line x1="${hdrX + 74}" y1="${hdrY + 24}" x2="${hdrX + 74}" y2="${hdrY + 60}" stroke="#333" stroke-width="0.5" />
          <line x1="${hdrX + 3}" y1="${hdrY + 34}" x2="${hdrX + 255}" y2="${hdrY + 34}" stroke="#555" stroke-width="0.4" />
          <line x1="${hdrX + 3}" y1="${hdrY + 44}" x2="${hdrX + 255}" y2="${hdrY + 44}" stroke="#555" stroke-width="0.4" />
          <line x1="${hdrX + 3}" y1="${hdrY + 54}" x2="${hdrX + 255}" y2="${hdrY + 54}" stroke="#555" stroke-width="0.4" />
          <line x1="${hdrX + 3}" y1="${hdrY + 60}" x2="${hdrX + 255}" y2="${hdrY + 60}" stroke="#333" stroke-width="0.5" />
          <text x="${hdrX + 7}" y="${hdrY + 31}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.8" font-weight="700">LOGO NAME</text>
          <text x="${hdrX + 78}" y="${hdrY + 31}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.8">${activeMode === 'napkin' ? 'MILKY LANE' : 'KOOKA PAPER'}</text>
          <text x="${hdrX + 7}" y="${hdrY + 41}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.8" font-weight="700">MEASUREMENT</text>
          <text x="${hdrX + 78}" y="${hdrY + 41}" fill="#111" font-family="JetBrains Mono, monospace" font-size="4.5">${measText}</text>
          <text x="${hdrX + 7}" y="${hdrY + 51}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.8" font-weight="700">${row6Label}</text>
          <text x="${hdrX + 78}" y="${hdrY + 51}" fill="#3f3f46" font-family="DM Sans, sans-serif" font-size="4.6">${row6Val}</text>
          <text x="${hdrX + 7}" y="${hdrY + 67}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.4" font-weight="700">REMARK   FINISHING: GLUE [ ] STITCH [ ] NON [ ]</text>
          ${extraNote ? `<text x="${hdrX + 252}" y="${hdrY + 67}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.1" font-style="italic" text-decoration="underline" text-anchor="end">${extraNote}</text>` : ''}

          <rect x="${hdrX + 261}" y="${hdrY + 24}" width="62" height="23" fill="none" stroke="#333" stroke-width="0.55" />
          <text x="${hdrX + 292}" y="${hdrY + 31}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.4" font-weight="700" text-anchor="middle">PRINTED COLOR</text>
          <text x="${hdrX + 266}" y="${hdrY + 42}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.3" font-weight="700">PANTONE</text>
          <rect x="${hdrX + 306}" y="${hdrY + 35}" width="11" height="9" fill="#fff" stroke="#111" stroke-width="0.55" />
          <path d="M${hdrX + 308.5} ${hdrY + 39.5} L${hdrX + 310.5} ${hdrY + 41.8} L${hdrX + 314.8} ${hdrY + 37.2}" fill="none" stroke="#111" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" />

          <rect x="${hdrX + 327}" y="${hdrY + 24}" width="194" height="23" fill="#fff" stroke="#333" stroke-width="0.55" />
          ${swatchesHtml}
          ${[1, 2, 3, 4].map((i) => `<line x1="${hdrX + 327 + i * 38.8}" y1="${hdrY + 24}" x2="${hdrX + 327 + i * 38.8}" y2="${hdrY + 47}" stroke="#71717a" stroke-width="0.4" />`).join('')}

          <rect x="${hdrX + 261}" y="${hdrY + 50}" width="260" height="20" fill="#fff" stroke="#333" stroke-width="0.55" />
          <rect x="${hdrX + 261}" y="${hdrY + 50}" width="260" height="6.5" fill="#ececf0" stroke="#333" stroke-width="0.45" />
          <text x="${hdrX + 286}" y="${hdrY + 55}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.2" font-weight="700" text-anchor="middle">REV. NO.</text>
          <text x="${hdrX + 340}" y="${hdrY + 55}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.2" font-weight="700" text-anchor="middle">DATE</text>
          <text x="${hdrX + 440}" y="${hdrY + 55}" fill="#111" font-family="DM Sans, sans-serif" font-size="4.2" font-weight="700" text-anchor="middle">REMARK</text>
        `;
      }

      function renderMiniFooter(hdrX, pantoneBook, line3Text, isNapkinMode) {
        const leg = isNapkinMode
          ? `
            <line x1="${hdrX}" y1="296" x2="${hdrX + 18}" y2="296" stroke="#dc2626" stroke-width="1.1" />
            <text x="${hdrX + 23}" y="298" fill="#111" font-family="DM Sans, sans-serif" font-size="4.9" font-weight="700">Printing Area + Gap Measurement</text>
            <line x1="${hdrX}" y1="305" x2="${hdrX + 18}" y2="305" stroke="#111" stroke-width="1.1" />
            <text x="${hdrX + 23}" y="307" fill="#111" font-family="DM Sans, sans-serif" font-size="4.9" font-weight="700">Napkin Measurement</text>
            <line x1="${hdrX}" y1="314" x2="${hdrX + 18}" y2="314" stroke="#9ca3af" stroke-width="1.1" />
            <text x="${hdrX + 23}" y="316" fill="#111" font-family="DM Sans, sans-serif" font-size="4.9" font-weight="700">Embossed Area</text>
          `
          : `
            <line x1="${hdrX}" y1="296" x2="${hdrX + 18}" y2="296" stroke="#111" stroke-width="1.1" />
            <text x="${hdrX + 23}" y="298" fill="#111" font-family="DM Sans, sans-serif" font-size="4.9" font-weight="700">Cut Line (Spot Black — Overprint)</text>
            <line x1="${hdrX}" y1="305" x2="${hdrX + 18}" y2="305" stroke="#00aeef" stroke-width="1.1" stroke-dasharray="3 2" />
            <text x="${hdrX + 23}" y="307" fill="#111" font-family="DM Sans, sans-serif" font-size="4.9" font-weight="700">Crease / Fold Line (Spot Cyan Dashed)</text>
            <line x1="${hdrX}" y1="314" x2="${hdrX + 18}" y2="314" stroke="#dc2626" stroke-width="1.1" />
            <text x="${hdrX + 23}" y="316" fill="#111" font-family="DM Sans, sans-serif" font-size="4.9" font-weight="700">${line3Text}</text>
          `;
        return `
          ${leg}
          <text x="${hdrX + 235}" y="289" fill="#111" font-family="DM Sans, sans-serif" font-size="5" font-weight="700" text-decoration="underline">FOR CUSTOMER USE ONLY</text>
          <rect x="${hdrX + 230}" y="292" width="294" height="30" rx="5" fill="#fff" stroke="#111" stroke-width="0.9" />
          <text x="${hdrX + 239}" y="300" fill="#111" font-family="DM Sans, sans-serif" font-size="4.5" font-weight="700" text-decoration="underline">IMPORTANT NOTES ABOUT DIGITAL PROOFS</text>
          <text x="${hdrX + 239}" y="308" fill="#52525b" font-family="DM Sans, sans-serif" font-size="4">* Registration tolerance +/- 1mm · Refer to ${pantoneBook}</text>
          <text x="${hdrX + 239}" y="315" fill="#52525b" font-family="DM Sans, sans-serif" font-size="4">* Signing confirms spelling, dimensions, layout &amp; colours.</text>
          <text x="${hdrX + 412}" y="300" fill="#111" font-family="DM Sans, sans-serif" font-size="4.5" font-weight="700" text-decoration="underline">CUSTOMER APPROVAL</text>
          <rect x="${hdrX + 412}" y="304" width="6.5" height="6.5" fill="#fff" stroke="#111" stroke-width="0.6" />
          <text x="${hdrX + 422}" y="309" fill="#111" font-family="DM Sans, sans-serif" font-size="4.1" font-weight="700">PROCEED WITH ARTWORK</text>
          <text x="${hdrX + 412}" y="318" fill="#3f3f46" font-family="DM Sans, sans-serif" font-size="4">DATE: ________   Sign/Chop: ________</text>
        `;
      }

      function draw(pulse = false) {
        const paperX = 22;
        const paperY = 8;
        const paperW = 556;
        const paperH = 324;
        const padX = 16;
        const hdrX = paperX + padX;
        const hdrW = paperW - padX * 2;
        const hdrY = paperY + 12;

        if (activeMode === 'carton') {
          const L = Number(inL.value);
          const W = Number(inW.value);
          const H = Number(inH.value);
          if (outL) outL.textContent = `${L} mm`;
          if (outW) outW.textContent = `${W} mm`;
          if (outH) outH.textContent = `${H} mm`;

          const glueTab = 30;
          const flap = Math.round(W * 0.5);
          const flatW = glueTab + L + W + L + W;
          const flatH = flap + H + flap;

          if (scriptLabel) scriptLabel.textContent = '▸ Kooka_Dieline_Generator_v2.jsx';
          if (docName) docName.textContent = `Task #1234 [CARTON] KOOKA_${L}x${W}x${H}_REV00.ai · CMYK`;
          if (sheetOut) sheetOut.textContent = `FLAT SHEET: ${flatW} × ${flatH} mm · 9 LAYERS`;
          updateRuler(flatW);

          const availW = 420;
          const availH = 132;
          const scale = Math.min(availW / flatW, availH / flatH);
          const sG = glueTab * scale;
          const sL = L * scale;
          const sW = W * scale;
          const sH = H * scale;
          const sF = flap * scale;
          const totalW = sG + sL + sW + sL + sW;
          const totalH = sF + sH + sF;

          const ox = paperX + (paperW - totalW) / 2;
          const oy = 115 + (availH - totalH) / 2;
          const x0 = ox, x1 = x0 + sG, x2 = x1 + sL, x3 = x2 + sW, x4 = x3 + sL, x5 = x4 + sW;
          const y0 = oy, y1 = oy + sF, y2 = y1 + sH, y3 = y2 + sF;

          const bevel = Math.min(7, sG * 0.35);
          const hs = Math.max(1.1, Math.min(2.2, 1.5 * scale));
          const boardFill = boardMode === 'kraft' ? '#dfc19c' : '#ffffff';
          const safePx = Math.min(15 * scale, sW * 0.25, sH * 0.25);

          const cutContour = [
            [x1, y0],
            [x2 - hs, y0], [x2 - hs, y1], [x2 + hs, y1], [x2 + hs, y0],
            [x3 - hs, y0], [x3 - hs, y1], [x3 + hs, y1], [x3 + hs, y0],
            [x4 - hs, y0], [x4 - hs, y1], [x4 + hs, y1], [x4 + hs, y0],
            [x5, y0], [x5, y3],
            [x4 + hs, y3], [x4 + hs, y2], [x4 - hs, y2], [x4 - hs, y3],
            [x3 + hs, y3], [x3 + hs, y2], [x3 - hs, y2], [x3 - hs, y3],
            [x2 + hs, y3], [x2 + hs, y2], [x2 - hs, y2], [x2 - hs, y3],
            [x1, y3], [x1, y2],
            [x0, y2 - bevel], [x0, y1 + bevel], [x1, y1]
          ].map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' ');

          const safeBoxes = showSafe && safePx > 1.5 ? [
            [x1, sL], [x2, sW], [x3, sL], [x4, sW]
          ].map(([px, pw]) =>
            `<rect class="safe-guide" x="${(px + safePx).toFixed(1)}" y="${(y1 + safePx).toFixed(1)}" width="${Math.max(2, pw - safePx * 2).toFixed(1)}" height="${Math.max(2, sH - safePx * 2).toFixed(1)}" />`
          ).join('') : '';

          const panelTxt = (sH > 24) ? `
            <text class="panel-guide-txt" x="${(x1 + sL / 2).toFixed(1)}" y="${(y1 + sH / 2 + 2).toFixed(1)}">FRONT</text>
            <text class="panel-guide-txt" x="${(x2 + sW / 2).toFixed(1)}" y="${(y1 + sH / 2 + 2).toFixed(1)}">SIDE</text>
            <text class="panel-guide-txt" x="${(x3 + sL / 2).toFixed(1)}" y="${(y1 + sH / 2 + 2).toFixed(1)}">BACK</text>
            <text class="panel-guide-txt" x="${(x4 + sW / 2).toFixed(1)}" y="${(y1 + sH / 2 + 2).toFixed(1)}">SIDE</text>
          ` : '';

          const dimTopY = y0 - 11;
          const dimBotY = y3 + 12;
          const dimLeftX = x0 - 13;
          const dimRightX = x5 + 12;
          const swatchesHtml = `
            <rect x="${hdrX + 329.5}" y="${hdrY + 30.5}" width="34" height="14" fill="#6b564a" />
            <text x="${hdrX + 330}" y="${hdrY + 29}" fill="#111" font-family="DM Sans, sans-serif" font-size="3.9" font-weight="700">1  476 U</text>
          `;

          svg.innerHTML = `
            <rect class="sheet-paper" x="${paperX}" y="${paperY}" width="${paperW}" height="${paperH}" rx="2" />
            ${renderMiniHeader(hdrX, hdrY, hdrW, `${L}MM(L) X ${W}MM(W) X ${H}MM(H)`, 'MATERIAL', boardMode === 'kraft' ? 'KRAFT CORRUGATED' : 'WHITE CORRUGATED', '*-10MM EXTRA LENGTH*', swatchesHtml)}
            <polygon fill="${boardFill}" points="${cutContour}" />
            <polygon class="cut-line" points="${cutContour}" />
            <line class="crease-line" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x2 - hs).toFixed(1)}" y2="${y1.toFixed(1)}" />
            <line class="crease-line" x1="${(x2 + hs).toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x3 - hs).toFixed(1)}" y2="${y1.toFixed(1)}" />
            <line class="crease-line" x1="${(x3 + hs).toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x4 - hs).toFixed(1)}" y2="${y1.toFixed(1)}" />
            <line class="crease-line" x1="${(x4 + hs).toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x5.toFixed(1)}" y2="${y1.toFixed(1)}" />
            <line class="crease-line" x1="${x1.toFixed(1)}" y1="${y2.toFixed(1)}" x2="${(x2 - hs).toFixed(1)}" y2="${y2.toFixed(1)}" />
            <line class="crease-line" x1="${(x2 + hs).toFixed(1)}" y1="${y2.toFixed(1)}" x2="${(x3 - hs).toFixed(1)}" y2="${y2.toFixed(1)}" />
            <line class="crease-line" x1="${(x3 + hs).toFixed(1)}" y1="${y2.toFixed(1)}" x2="${(x4 - hs).toFixed(1)}" y2="${y2.toFixed(1)}" />
            <line class="crease-line" x1="${(x4 + hs).toFixed(1)}" y1="${y2.toFixed(1)}" x2="${x5.toFixed(1)}" y2="${y2.toFixed(1)}" />
            <line class="crease-line" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y2.toFixed(1)}" />
            <line class="crease-line" x1="${x2.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />
            <line class="crease-line" x1="${x3.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x3.toFixed(1)}" y2="${y2.toFixed(1)}" />
            <line class="crease-line" x1="${x4.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x4.toFixed(1)}" y2="${y2.toFixed(1)}" />
            ${safeBoxes}
            ${panelTxt}

            <!-- Black Panel & Flap Dimensions (v3.2 Hierarchy) -->
            <line stroke="#18181b" stroke-width="0.65" x1="${x1.toFixed(1)}" y1="${dimTopY.toFixed(1)}" x2="${x5.toFixed(1)}" y2="${dimTopY.toFixed(1)}" />
            ${arrow(x1, dimTopY, -1, 0, '#18181b')}${arrow(x2, dimTopY, 1, 0, '#18181b')}
            ${arrow(x2, dimTopY, -1, 0, '#18181b')}${arrow(x3, dimTopY, 1, 0, '#18181b')}
            ${arrow(x3, dimTopY, -1, 0, '#18181b')}${arrow(x4, dimTopY, 1, 0, '#18181b')}
            ${arrow(x4, dimTopY, -1, 0, '#18181b')}${arrow(x5, dimTopY, 1, 0, '#18181b')}
            <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="6.5" font-weight="600" text-anchor="middle" x="${((x1 + x2) / 2).toFixed(1)}" y="${(dimTopY - 3).toFixed(1)}">${L} mm</text>
            <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="6.5" font-weight="600" text-anchor="middle" x="${((x2 + x3) / 2).toFixed(1)}" y="${(dimTopY - 3).toFixed(1)}">${W} mm</text>
            <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="6.5" font-weight="600" text-anchor="middle" x="${((x3 + x4) / 2).toFixed(1)}" y="${(dimTopY - 3).toFixed(1)}">${L} mm</text>
            <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="6.5" font-weight="600" text-anchor="middle" x="${((x4 + x5) / 2).toFixed(1)}" y="${(dimTopY - 3).toFixed(1)}">${W} mm</text>

            <line stroke="#18181b" stroke-width="0.65" x1="${dimRightX.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${dimRightX.toFixed(1)}" y2="${y3.toFixed(1)}" />
            ${arrow(dimRightX, y0, 0, -1, '#18181b')}${arrow(dimRightX, y1, 0, 1, '#18181b')}
            ${arrow(dimRightX, y1, 0, -1, '#18181b')}${arrow(dimRightX, y2, 0, 1, '#18181b')}
            ${arrow(dimRightX, y2, 0, -1, '#18181b')}${arrow(dimRightX, y3, 0, 1, '#18181b')}
            <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" x="${(dimRightX + 5).toFixed(1)}" y="${((y0 + y1) / 2 + 2).toFixed(1)}">${flap}</text>
            <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" x="${(dimRightX + 5).toFixed(1)}" y="${((y1 + y2) / 2 + 2).toFixed(1)}">${H}</text>
            <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" x="${(dimRightX + 5).toFixed(1)}" y="${((y2 + y3) / 2 + 2).toFixed(1)}">${flap}</text>

            <!-- Red Overall Flat-Sheet Totals -->
            <line class="dim-line" x1="${x0.toFixed(1)}" y1="${dimBotY.toFixed(1)}" x2="${x5.toFixed(1)}" y2="${dimBotY.toFixed(1)}" />
            ${arrow(x0, dimBotY, -1, 0, '#dc2626')}${arrow(x5, dimBotY, 1, 0, '#dc2626')}
            <text class="dim-text" x="${((x0 + x5) / 2).toFixed(1)}" y="${(dimBotY + 8.5).toFixed(1)}">${flatW} mm</text>

            <line class="dim-line" x1="${dimLeftX.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${dimLeftX.toFixed(1)}" y2="${y3.toFixed(1)}" />
            ${arrow(dimLeftX, y0, 0, -1, '#dc2626')}${arrow(dimLeftX, y3, 0, 1, '#dc2626')}
            <text class="dim-text" x="${(dimLeftX - 16).toFixed(1)}" y="${((y0 + y3) / 2 + 2.5).toFixed(1)}">${flatH}</text>

            ${renderMiniFooter(hdrX, 'Pantone Solid Uncoated', 'Carton & Flat Sheet Measurement', false)}
          `;
        } else if (activeMode === 'polybag') {
          const pW = Number(inPbW ? inPbW.value : 205);
          const pL = Number(inPbL ? inPbL.value : 330);
          const pSG = Math.min(Number(inPbSG ? inPbSG.value : 49), Math.floor((pW - 30) / 2));
          if (outPbW) outPbW.textContent = `${pW} mm`;
          if (outPbL) outPbL.textContent = `${pL} mm`;
          if (outPbSG) outPbSG.textContent = `${pSG} mm`;

          const sideW = pSG * 2;
          const mainW = pW - sideW;
          const openW = pW * 2;
          const seal = 10;

          // Compute flexible N-zone vertical splits (same 3D fold physics as v3.2!)
          let splits = [];
          const usable = pL - seal;
          if (pbAutoFold && pSG > 0 && pbBodyVal > 0 && (usable - pbBodyVal - sideW) > 5) {
            const tail = usable - pbBodyVal - sideW;
            splits = pbSealPos === 'top'
              ? [seal, pSG, pbBodyVal, pSG, tail]
              : [tail, pSG, pbBodyVal, pSG, seal];
          } else {
            splits = pbSealPos === 'top' ? [seal, usable] : [usable, seal];
          }

          if (scriptLabel) scriptLabel.textContent = '▸ Kooka_Dieline_Generator_v2.jsx';
          if (docName) docName.textContent = `Task #8801 [POLYBAG] KOOKA_${pW}x${pL}x${pSG}_REV00.ai · CMYK`;
          if (sheetOut) sheetOut.textContent = `OPEN FILM: ${openW} × ${pL} mm · ${splits.length} ZONES · 10 LAYERS`;
          updateRuler(openW);

          const availW = 390;
          const availH = 128;
          const scale = Math.min(availW / openW, availH / pL);
          const drawW = openW * scale;
          const drawH = pL * scale;
          const ox = paperX + (paperW - drawW) / 2;
          const oy = 126 + (availH - drawH) / 2;

          const cols = sideW > 0
            ? [
                { w: mainW, label: 'FRONT' },
                { w: sideW, label: 'SIDE' },
                { w: mainW, label: 'BACK' },
                { w: sideW, label: 'SIDE' }
              ]
            : [
                { w: pW, label: 'FRONT' },
                { w: pW, label: 'BACK' }
              ];

          let cx = ox;
          let colCreases = '';
          let colDims = '';
          let colLabels = '';
          let ventX = ox + drawW * 0.62;
          cols.forEach((col, i) => {
            const cw = col.w * scale;
            if (i > 0) {
              colCreases += `<line class="crease-line" x1="${cx.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(oy + drawH).toFixed(1)}" />`;
            }
            if ((sideW > 0 && i === 2) || (sideW === 0 && i === 1)) {
              ventX = cx + cw / 2;
            }
            colDims += `
              <line stroke="#18181b" stroke-width="0.65" x1="${cx.toFixed(1)}" y1="${(oy - 8).toFixed(1)}" x2="${(cx + cw).toFixed(1)}" y2="${(oy - 8).toFixed(1)}" />
              ${arrow(cx, oy - 8, -1, 0, '#18181b')}${arrow(cx + cw, oy - 8, 1, 0, '#18181b')}
              <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="6" font-weight="600" text-anchor="middle" x="${(cx + cw / 2).toFixed(1)}" y="${(oy - 10.5).toFixed(1)}">${col.w}</text>
            `;
            colLabels += `<text class="panel-guide-txt" x="${(cx + cw / 2).toFixed(1)}" y="${(oy + drawH / 2 + 2).toFixed(1)}">${col.label}</text>`;
            cx += cw;
          });

          const edgeInset = 5 * scale;
          const sealH = seal * scale;
          const sealY = pbSealPos === 'top' ? oy : (oy + drawH - sealH);
          const ventY = pbSealPos === 'bottom' ? (oy + drawH - sealH / 2) : (oy + drawH - 4.5);

          let cy = oy;
          let splitLines = '';
          let splitDims = '';
          splits.forEach((zMM, idx) => {
            const zh = zMM * scale;
            const yNext = idx === splits.length - 1 ? (oy + drawH) : (cy + zh);
            if (idx < splits.length - 1) {
              splitLines += `<line class="crease-line" x1="${(ox + edgeInset).toFixed(1)}" y1="${yNext.toFixed(1)}" x2="${(ox + drawW - edgeInset).toFixed(1)}" y2="${yNext.toFixed(1)}" />`;
            }
            const rx = ox + drawW + 10;
            splitDims += `
              <line stroke="#18181b" stroke-width="0.6" x1="${rx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${yNext.toFixed(1)}" />
              <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="5.6" font-weight="600" x="${(rx + 4).toFixed(1)}" y="${((cy + yNext) / 2 + 2).toFixed(1)}">${zMM}</text>
            `;
            cy = yNext;
          });

          const pbSpec = `${pW}MM(W) X ${pL}MM(L)${pSG > 0 ? ` X ${pSG}MM(SG)` : ''} X 40MICRON`;
          svg.innerHTML = `
            <defs>
              <pattern id="sim-hatch-${pW}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="5" stroke="#dc2626" stroke-width="0.65" stroke-opacity="0.55" />
              </pattern>
            </defs>
            <rect class="sheet-paper" x="${paperX}" y="${paperY}" width="${paperW}" height="${paperH}" rx="2" />
            ${renderMiniHeader(hdrX, hdrY, hdrW, pbSpec, 'MATERIAL', 'CLEAR LDPE · WHITE_INK LAYER', '', '')}

            <!-- LDPE Film + 45-Deg No-Print Heat-Seal Hatching -->
            <rect x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${drawW.toFixed(1)}" height="${drawH.toFixed(1)}" fill="#e4e4e8" />
            <rect x="${ox.toFixed(1)}" y="${sealY.toFixed(1)}" width="${drawW.toFixed(1)}" height="${sealH.toFixed(1)}" fill="url(#sim-hatch-${pW})" />
            <rect x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${edgeInset.toFixed(1)}" height="${drawH.toFixed(1)}" fill="url(#sim-hatch-${pW})" />
            <rect x="${(ox + drawW - edgeInset).toFixed(1)}" y="${oy.toFixed(1)}" width="${edgeInset.toFixed(1)}" height="${drawH.toFixed(1)}" fill="url(#sim-hatch-${pW})" />

            <rect class="cut-line" fill="none" x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${drawW.toFixed(1)}" height="${drawH.toFixed(1)}" />
            ${colCreases}
            ${splitLines}
            <rect class="safe-guide" x="${(ox + edgeInset).toFixed(1)}" y="${(pbSealPos === 'top' ? oy + sealH : oy).toFixed(1)}" width="${(drawW - edgeInset * 2).toFixed(1)}" height="${(drawH - sealH).toFixed(1)}" />
            ${colLabels}

            <!-- Compulsory 5mm Ventilation Hole + Red Crosshair -->
            <circle cx="${ventX.toFixed(1)}" cy="${ventY.toFixed(1)}" r="2.3" fill="none" stroke="#111" stroke-width="0.7" />
            <line stroke="#dc2626" stroke-width="0.55" x1="${(ventX - 4).toFixed(1)}" y1="${ventY.toFixed(1)}" x2="${(ventX + 4).toFixed(1)}" y2="${ventY.toFixed(1)}" />
            <line stroke="#dc2626" stroke-width="0.55" x1="${ventX.toFixed(1)}" y1="${(ventY - 4).toFixed(1)}" x2="${ventX.toFixed(1)}" y2="${(ventY + 4).toFixed(1)}" />
            <text class="dim-text" x="${ventX.toFixed(1)}" y="${(oy + drawH + 11).toFixed(1)}">5mm Ventilation Hole</text>

            <!-- Black Panel & Split Dims + Red Overall W/2, Total W & Length -->
            ${colDims}
            ${splitDims}
            <line class="dim-line" x1="${ox.toFixed(1)}" y1="${(oy - 18).toFixed(1)}" x2="${(ox + drawW / 2).toFixed(1)}" y2="${(oy - 18).toFixed(1)}" />
            ${arrow(ox, oy - 18, -1, 0, '#dc2626')}${arrow(ox + drawW / 2, oy - 18, 1, 0, '#dc2626')}
            <text class="dim-text" x="${(ox + drawW / 4).toFixed(1)}" y="${(oy - 20.5).toFixed(1)}">${pW} mm</text>

            <line class="dim-line" x1="${ox.toFixed(1)}" y1="${(oy - 27).toFixed(1)}" x2="${(ox + drawW).toFixed(1)}" y2="${(oy - 27).toFixed(1)}" />
            ${arrow(ox, oy - 27, -1, 0, '#dc2626')}${arrow(ox + drawW, oy - 27, 1, 0, '#dc2626')}
            <text class="dim-text" x="${(ox + drawW / 2).toFixed(1)}" y="${(oy - 29.5).toFixed(1)}">${openW} mm</text>

            <line class="dim-line" x1="${(ox - 12).toFixed(1)}" y1="${oy.toFixed(1)}" x2="${(ox - 12).toFixed(1)}" y2="${(oy + drawH).toFixed(1)}" />
            ${arrow(ox - 12, oy, 0, -1, '#dc2626')}${arrow(ox - 12, oy + drawH, 0, 1, '#dc2626')}
            <text class="dim-text" x="${(ox - 27).toFixed(1)}" y="${(oy + drawH / 2 + 2).toFixed(1)}">${pL}</text>

            ${renderMiniFooter(hdrX, 'Pantone Solid Coated', 'Polybag & Seal Safe-Zone Measurement', false)}
          `;
        } else {
          // LOGO NAPKIN + 1-CLICK PLATE SEPARATOR
          const presets = {
            '24': { spec: '24 CM', w: 120, h: 120, logoW: 100.1, logoH: 90.4 },
            '30': { spec: '30CM', w: 150, h: 150, logoW: 112.0, logoH: 96.0 },
            '40': { spec: '40 CM', w: 100, h: 200, logoW: 78.0, logoH: 92.0 }
          };
          const np = presets[nkSize] || presets['24'];
          const gapX = ((np.w - np.logoW) / 2).toFixed(1);
          const gapY = ((np.h - np.logoH) / 2).toFixed(1);

          if (scriptLabel) {
            scriptLabel.textContent = nkSeparated
              ? '▸ Kooka_Measure_Napkin_Logo.jsx'
              : '▸ Kooka_Dieline_Generator_v2.jsx';
          }
          if (docName) docName.textContent = `Task #7701 [LOGO NAPKIN] MILKY_LANE_${np.spec}_REV00.ai · CMYK`;
          if (sheetOut) {
            sheetOut.textContent = nkSeparated
              ? `NAPKIN ${np.w}×${np.h} mm · 2 PLATES SEPARATED · SWATCHES 1–2 SYNCED`
              : `NAPKIN ${np.w}×${np.h} mm · READY FOR 1-CLICK MEASURE & SPLIT`;
          }
          updateRuler(310);

          const nkScale = Math.min(118 / np.w, 118 / np.h);
          const nkW = np.w * nkScale;
          const nkH = np.h * nkScale;
          const nkX = nkSeparated ? 128 : (paperX + (paperW - nkW) / 2);
          const nkY = 122 + (122 - nkH) / 2;
          const safeIn = 10 * nkScale;

          const embossLabel = nkEmboss === 'border' ? 'BORDER EMBOSS' : (nkEmboss === 'full' ? 'FULL EMBOSS' : 'PLAIN');
          let embossSvg = '';
          if (nkEmboss === 'border') {
            embossSvg = `<rect x="${(nkX + 4).toFixed(1)}" y="${(nkY + 4).toFixed(1)}" width="${(nkW - 8).toFixed(1)}" height="${(nkH - 8).toFixed(1)}" fill="none" stroke="#d4d4d8" stroke-width="3.2" stroke-dasharray="1.3 2.1" />`;
          } else if (nkEmboss === 'full') {
            embossSvg = `
              <defs><pattern id="nk-quilt" width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M0 0 L8 8 M8 0 L0 8" stroke="#e4e4e7" stroke-width="0.55" />
              </pattern></defs>
              <rect x="${(nkX + 2).toFixed(1)}" y="${(nkY + 2).toFixed(1)}" width="${(nkW - 4).toFixed(1)}" height="${(nkH - 4).toFixed(1)}" fill="url(#nk-quilt)" />
            `;
          }

          const swatchesHtml = nkSeparated
            ? `
              <rect x="${hdrX + 329.5}" y="${hdrY + 30.5}" width="34" height="14" fill="#7dd3fc" />
              <text x="${hdrX + 330}" y="${hdrY + 29}" fill="#111" font-family="DM Sans, sans-serif" font-size="3.9" font-weight="700">1  CYAN</text>
              <rect x="${hdrX + 368.3}" y="${hdrY + 30.5}" width="34" height="14" fill="#f9a8d4" />
              <text x="${hdrX + 369}" y="${hdrY + 29}" fill="#111" font-family="DM Sans, sans-serif" font-size="3.9" font-weight="700">2  PINK</text>
            `
            : '';

          const plateZone = nkSeparated
            ? `
              <text x="415" y="132" fill="#111" font-family="DM Sans, sans-serif" font-size="6.4" font-weight="700" text-anchor="middle">ACTUAL LOGO SIZE : ${np.logoW}MM (W) X ${np.logoH}MM (H)</text>
              <rect x="302" y="142" width="106" height="92" rx="4" fill="#fafafa" stroke="#e4e4e7" stroke-width="0.7" />
              <text x="355" y="185" fill="#7dd3fc" font-family="Instrument Serif, serif" font-style="italic" font-size="25" font-weight="700" text-anchor="middle">Milky</text>
              <rect x="331" y="216" width="8" height="8" fill="#7dd3fc" />
              <text x="343" y="222.5" fill="#111" font-family="DM Sans, sans-serif" font-size="5.6" font-weight="700">PANTONE 1</text>

              <rect x="422" y="142" width="106" height="92" rx="4" fill="#fafafa" stroke="#e4e4e7" stroke-width="0.7" />
              <text x="475" y="187" fill="#f9a8d4" font-family="Instrument Serif, serif" font-style="italic" font-size="25" font-weight="700" text-anchor="middle">Lane</text>
              <rect x="451" y="216" width="8" height="8" fill="#f9a8d4" />
              <text x="463" y="222.5" fill="#111" font-family="DM Sans, sans-serif" font-size="5.6" font-weight="700">PANTONE 2</text>
              <text x="415" y="249" fill="#16a34a" font-family="JetBrains Mono, monospace" font-size="5.6" font-weight="700" text-anchor="middle">✓ 2 FLEXO COLOUR PLATES AUTO-SEPARATED</text>
            `
            : `
              <rect x="${(nkX - 18).toFixed(1)}" y="252" width="${(nkW + 36).toFixed(1)}" height="24" fill="none" stroke="#d4d4d8" stroke-width="0.8" stroke-dasharray="3 2" />
              <text x="${(nkX + nkW / 2).toFixed(1)}" y="266" fill="#a1a1aa" font-family="DM Sans, sans-serif" font-size="5.4" text-anchor="middle">PLACE 1:1 LOGO &amp; RUN SCRIPT 02</text>
            `;

          const gapDims = nkSeparated
            ? `
              <line stroke="#dc2626" stroke-width="0.8" x1="${(nkX + safeIn).toFixed(1)}" y1="${(nkY + nkH + 10).toFixed(1)}" x2="${(nkX + nkW - safeIn).toFixed(1)}" y2="${(nkY + nkH + 10).toFixed(1)}" />
              <text class="dim-text" x="${(nkX + nkW / 2).toFixed(1)}" y="${(nkY + nkH + 18).toFixed(1)}">${np.logoW} mm</text>
              <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="5.3" font-weight="600" text-anchor="middle" x="${(nkX + safeIn / 2).toFixed(1)}" y="${(nkY + nkH + 18).toFixed(1)}">${gapX}</text>
              <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="5.3" font-weight="600" text-anchor="middle" x="${(nkX + nkW - safeIn / 2).toFixed(1)}" y="${(nkY + nkH + 18).toFixed(1)}">${gapX}</text>
              <line stroke="#dc2626" stroke-width="0.8" x1="${(nkX + nkW + 9).toFixed(1)}" y1="${(nkY + safeIn).toFixed(1)}" x2="${(nkX + nkW + 9).toFixed(1)}" y2="${(nkY + nkH - safeIn).toFixed(1)}" />
              <text class="dim-text" x="${(nkX + nkW + 27).toFixed(1)}" y="${(nkY + nkH / 2 + 2).toFixed(1)}">${np.logoH}</text>
              <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="5.3" font-weight="600" x="${(nkX + nkW + 14).toFixed(1)}" y="${(nkY + safeIn / 2 + 2).toFixed(1)}">${gapY}</text>
            `
            : '';

          svg.innerHTML = `
            <rect class="sheet-paper" x="${paperX}" y="${paperY}" width="${paperW}" height="${paperH}" rx="2" />
            ${renderMiniHeader(hdrX, hdrY, hdrW, np.spec, 'EMBOSS', embossLabel, '', swatchesHtml)}

            <!-- 2-Ply Shadow + Front Napkin + Emboss + Safe Guide -->
            <rect x="${(nkX + 2.4).toFixed(1)}" y="${(nkY + 2.4).toFixed(1)}" width="${nkW.toFixed(1)}" height="${nkH.toFixed(1)}" fill="#f4f4f6" stroke="#d4d4d8" stroke-width="0.6" />
            <rect x="${nkX.toFixed(1)}" y="${nkY.toFixed(1)}" width="${nkW.toFixed(1)}" height="${nkH.toFixed(1)}" fill="#ffffff" stroke="#111" stroke-width="1.1" />
            ${embossSvg}
            <rect class="safe-guide" x="${(nkX + safeIn).toFixed(1)}" y="${(nkY + safeIn).toFixed(1)}" width="${(nkW - safeIn * 2).toFixed(1)}" height="${(nkH - safeIn * 2).toFixed(1)}" />

            <!-- Client 2-Colour Logo on Artwork Layer -->
            <text x="${(nkX + nkW / 2).toFixed(1)}" y="${(nkY + nkH * 0.48).toFixed(1)}" fill="#7dd3fc" font-family="Instrument Serif, serif" font-style="italic" font-size="${(nkW * 0.25).toFixed(1)}" font-weight="700" text-anchor="middle">Milky</text>
            <text x="${(nkX + nkW / 2).toFixed(1)}" y="${(nkY + nkH * 0.72).toFixed(1)}" fill="#f9a8d4" font-family="Instrument Serif, serif" font-style="italic" font-size="${(nkW * 0.25).toFixed(1)}" font-weight="700" text-anchor="middle">Lane</text>

            <!-- Black Overall Napkin Dims -->
            <line stroke="#18181b" stroke-width="0.7" x1="${nkX.toFixed(1)}" y1="${(nkY - 9).toFixed(1)}" x2="${(nkX + nkW).toFixed(1)}" y2="${(nkY - 9).toFixed(1)}" />
            ${arrow(nkX, nkY - 9, -1, 0, '#18181b')}${arrow(nkX + nkW, nkY - 9, 1, 0, '#18181b')}
            <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="6.4" font-weight="700" text-anchor="middle" x="${(nkX + nkW / 2).toFixed(1)}" y="${(nkY - 12).toFixed(1)}">${np.w} mm</text>

            <line stroke="#18181b" stroke-width="0.7" x1="${(nkX - 10).toFixed(1)}" y1="${nkY.toFixed(1)}" x2="${(nkX - 10).toFixed(1)}" y2="${(nkY + nkH).toFixed(1)}" />
            ${arrow(nkX - 10, nkY, 0, -1, '#18181b')}${arrow(nkX - 10, nkY + nkH, 0, 1, '#18181b')}
            <text fill="#18181b" font-family="JetBrains Mono, monospace" font-size="6.4" font-weight="700" text-anchor="end" x="${(nkX - 14).toFixed(1)}" y="${(nkY + nkH / 2 + 2).toFixed(1)}">${np.h} mm</text>

            ${gapDims}
            ${plateZone}
            ${renderMiniFooter(hdrX, 'Pantone Solid Uncoated', '', true)}
          `;
        }

        if (pulse && !prefersReducedMotion() && typeof svg.animate === 'function') {
          svg.animate(
            [{ opacity: 0.55, transform: 'scale(0.988)' }, { opacity: 1, transform: 'scale(1)' }],
            { duration: 220, easing: 'ease-out' }
          );
        }
      }

      // Mode tab switcher (Carton | Polybag | Napkin)
      root.querySelectorAll('[data-sim-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeMode = btn.dataset.simMode;
          root.querySelectorAll('[data-sim-mode]').forEach((b) =>
            b.setAttribute('aria-pressed', String(b === btn))
          );
          root.querySelectorAll('[data-sim-controls]').forEach((pane) => {
            pane.hidden = pane.dataset.simControls !== activeMode;
          });
          draw(true);
        });
      });

      // Carton listeners
      [inL, inW, inH].forEach((inp) => inp.addEventListener('input', () => draw(false)));
      root.querySelectorAll('[data-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [l, w, h] = btn.dataset.preset.split(',');
          inL.value = l; inW.value = w; inH.value = h;
          root.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('active', b === btn));
          draw(true);
        });
      });
      root.querySelectorAll('[data-board]').forEach((btn) => {
        btn.addEventListener('click', () => {
          boardMode = btn.dataset.board;
          root.querySelectorAll('[data-board]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
          draw(false);
        });
      });
      const safeBtn = root.querySelector('[data-toggle-safe]');
      if (safeBtn) {
        safeBtn.addEventListener('click', () => {
          showSafe = !showSafe;
          safeBtn.setAttribute('aria-pressed', String(showSafe));
          safeBtn.textContent = showSafe ? 'Safe Guides: ON' : 'Safe Guides: OFF';
          draw(false);
        });
      }

      // Polybag listeners
      [inPbW, inPbL, inPbSG].forEach((inp) => inp && inp.addEventListener('input', () => draw(false)));
      root.querySelectorAll('[data-pb-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [w, l, sg, body] = btn.dataset.pbPreset.split(',');
          if (inPbW) inPbW.value = w;
          if (inPbL) inPbL.value = l;
          if (inPbSG) inPbSG.value = sg;
          pbBodyVal = Number(body) || 0;
          pbAutoFold = pbBodyVal > 0;
          const afBtn = root.querySelector('[data-pb-autofold]');
          if (afBtn) {
            afBtn.setAttribute('aria-pressed', String(pbAutoFold));
            afBtn.textContent = pbAutoFold ? 'Auto-Fold: ON' : 'Auto-Fold: OFF';
          }
          root.querySelectorAll('[data-pb-preset]').forEach((b) => b.classList.toggle('active', b === btn));
          draw(true);
        });
      });
      root.querySelectorAll('[data-pb-seal]').forEach((btn) => {
        btn.addEventListener('click', () => {
          pbSealPos = btn.dataset.pbSeal;
          root.querySelectorAll('[data-pb-seal]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
          draw(false);
        });
      });
      const afBtn = root.querySelector('[data-pb-autofold]');
      if (afBtn) {
        afBtn.addEventListener('click', () => {
          pbAutoFold = !pbAutoFold;
          if (pbAutoFold && pbBodyVal === 0) pbBodyVal = 190;
          afBtn.setAttribute('aria-pressed', String(pbAutoFold));
          afBtn.textContent = pbAutoFold ? 'Auto-Fold: ON' : 'Auto-Fold: OFF';
          draw(true);
        });
      }

      // Napkin listeners
      root.querySelectorAll('[data-nk-size]').forEach((btn) => {
        btn.addEventListener('click', () => {
          nkSize = btn.dataset.nkSize;
          root.querySelectorAll('[data-nk-size]').forEach((b) => b.classList.toggle('active', b === btn));
          draw(true);
        });
      });
      root.querySelectorAll('[data-nk-emboss]').forEach((btn) => {
        btn.addEventListener('click', () => {
          nkEmboss = btn.dataset.nkEmboss;
          root.querySelectorAll('[data-nk-emboss]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
          draw(false);
        });
      });
      const sepBtn = root.querySelector('[data-nk-separate]');
      if (sepBtn) {
        sepBtn.addEventListener('click', () => {
          nkSeparated = !nkSeparated;
          sepBtn.setAttribute('aria-pressed', String(nkSeparated));
          sepBtn.textContent = nkSeparated ? 'Script 02: Separated (2 Inks)' : '▸ Run 1-Click Plate Separator';
          draw(true);
        });
      }

      if (runBtn) runBtn.addEventListener('click', () => draw(true));
      draw(false);
    });
  }

  /* ========================================================================
     6b. CASE STUDY ACCESSIBLE PRODUCT TABS ([data-suite-tabs])
     ======================================================================== */
  function initSuiteTabs() {
    document.querySelectorAll('[data-suite-tabs]').forEach((root) => {
      const tabs = Array.from(root.querySelectorAll('[data-suite-tab]'));
      const panels = Array.from(root.querySelectorAll('[data-suite-panel]'));
      if (!tabs.length) return;

      const activate = (id) => {
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.suiteTab === id)));
        panels.forEach((p) => {
          p.hidden = p.dataset.suitePanel !== id;
        });
      };

      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => activate(tab.dataset.suiteTab));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
            tabs[nextIdx].focus();
            activate(tabs[nextIdx].dataset.suiteTab);
          }
        });
      });
    });
  }

  /* ========================================================================
     6c. ABOUT BRAND SPECIMEN GRID, STACK FILTER & RESUME FOCUS HIGHLIGHTER
     ======================================================================== */
  function initAboutAndResumeControls() {
    // Brand Monogram Clean <-> Construction Grid Toggle (about.html)
    document.querySelectorAll('[data-brand-specimen]').forEach((root) => {
      const stage = root.querySelector('[data-spec-stage]');
      const btns = Array.from(root.querySelectorAll('[data-grid-toggle]'));
      if (!stage || !btns.length) return;
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const show = btn.dataset.gridToggle === 'grid';
          stage.classList.toggle('show-grid', show);
          btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        });
      });
    });

      // Pause/clean up any old animations on filter clicks cleanly
      // Creative Stack Category Filter (about.html)
      document.querySelectorAll('[data-stack-filter]').forEach((root) => {
        const btns = Array.from(root.querySelectorAll('[data-stack-cat]'));
        const chipsWrap = root.querySelector('.chips');
        const chips = Array.from(root.querySelectorAll('[data-stack-item]'));
        btns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const cat = btn.dataset.stackCat;
            // Remove intro animation class so CSS opacity transitions on .is-dimmed take over cleanly!
            if (chipsWrap) chipsWrap.classList.remove('bubble-ready', 'bubble-in');
            btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            chips.forEach((ch) => {
              const match = cat === 'all' || ch.dataset.stackItem === cat;
              ch.classList.toggle('is-dimmed', !match);
            });
          });
        });
      });

    // Resume Recruiter Role-Focus Highlighter (resume.html)
    document.querySelectorAll('[data-resume-filter]').forEach((root) => {
      const btns = Array.from(root.querySelectorAll('[data-focus]'));
      const bullets = Array.from(root.querySelectorAll('.timeline-rail li[data-tags]'));
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const focus = btn.dataset.focus;
          btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
          bullets.forEach((li) => {
            const tags = (li.dataset.tags || '').split(/\s+/);
            const match = focus === 'all' || tags.includes(focus);
            li.classList.toggle('is-dimmed', focus !== 'all' && !match);
            li.classList.toggle('is-match', focus !== 'all' && match);
          });
        });
      });
    });
  }

  /* ========================================================================
     6d. UNIVERSAL SEAMLESS SLIDING PILL INDICATOR (ALL TAB & FILTER GROUPS)
     ======================================================================== */
  function initSlidingIndicators() {
    const selectors = [
      '.mode-switch',
      '.discipline-tabs',
      '.view-toggle',
      '.subproject-pills',
      '.ctrl-pills',
      '.suite-tab-bar',
      '.jsx-mode-tabs',
      '.jsx-presets',
      '.brand-spec-toggle',
      '.mini-filter-pills',
      '.resume-focus-pills'
    ];
    const groups = Array.from(document.querySelectorAll(selectors.join(',')));
    if (!groups.length) return;

    const getActiveBtn = (group) =>
      group.querySelector(
        ':scope > button[aria-pressed="true"], :scope > button[aria-selected="true"], :scope > button.active'
      );

    groups.forEach((group) => {
      group.classList.add('has-slider');
      const slider = document.createElement('span');
      slider.className = 'tab-slider';
      slider.setAttribute('aria-hidden', 'true');

      // Match Illustrator Orange on non-violet suite tabs, jsx mode tabs & jsx presets
      if (
        (group.classList.contains('suite-tab-bar') && !group.classList.contains('is-violet-tabs')) ||
        group.classList.contains('jsx-mode-tabs') ||
        group.classList.contains('jsx-presets')
      ) {
        slider.classList.add('is-orange');
      }
      group.insertBefore(slider, group.firstChild);

      let placedOnce = false;
      let lastKey = '';

      const sync = (instant = false) => {
        const active = getActiveBtn(group);
        if (!active || active.offsetWidth === 0 || active.offsetHeight === 0) {
          if (slider.classList.contains('is-ready')) slider.classList.remove('is-ready');
          lastKey = '';
          return;
        }
        const w = active.offsetWidth;
        const h = active.offsetHeight;
        const x = active.offsetLeft;
        const y = active.offsetTop;
        const radius = window.getComputedStyle(active).borderRadius || '999px';
        const nextKey = `${x},${y},${w},${h},${radius}`;
        if (nextKey === lastKey && placedOnce) return;
        lastKey = nextKey;

        const useInstant = instant || !placedOnce || prefersReducedMotion();
        if (useInstant) {
          slider.classList.add('is-instant');
        } else {
          slider.classList.remove('is-instant');
        }
        slider.style.borderRadius = radius;
        slider.style.width = `${w}px`;
        slider.style.height = `${h}px`;
        slider.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (!slider.classList.contains('is-ready')) slider.classList.add('is-ready');
        if (useInstant) {
          void slider.offsetWidth;
          slider.classList.remove('is-instant');
          placedOnce = true;
        }
      };

      // React automatically to button state changes while strictly ignoring our own slider mutations!
      const mo = new MutationObserver((mutations) => {
        const relevant = mutations.some((m) => m.target !== slider);
        if (relevant) sync(false);
      });
      mo.observe(group, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['aria-pressed', 'aria-selected', 'class', 'hidden']
      });

      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => sync(true));
        ro.observe(group);
      } else {
        window.addEventListener('resize', () => sync(true), { passive: true });
      }

      // Sync once now and again after web fonts settle so exact widths lock in
      requestAnimationFrame(() => sync(true));
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => sync(true));
      }
    });
  }

  /* ========================================================================
     6e. ANIMATED COUNT-UP NUMBERS, STACK BUBBLES, CAPABILITY BARS & SCROLL TIMELINE
     ======================================================================== */
  function animateMetricText(el) {
    if (!el || el.dataset.counted === '1') return;
    const raw = (el.textContent || '').trim();
    if (!raw) return;
    el.dataset.counted = '1';
    if (prefersReducedMotion()) return;

    // Extract every numeric token (e.g. "5+", "<60s", "15m → <60s", "239 Tests", "83 / 83 Tests")
    const tokens = [];
    let lastIdx = 0;
    const rx = /\d+/g;
    let m;
    while ((m = rx.exec(raw)) !== null) {
      if (m.index > lastIdx) tokens.push({ type: 'text', val: raw.slice(lastIdx, m.index) });
      tokens.push({ type: 'num', target: parseInt(m[0], 10) });
      lastIdx = m.index + m[0].length;
    }
    if (lastIdx < raw.length) tokens.push({ type: 'text', val: raw.slice(lastIdx) });
    if (!tokens.some((t) => t.type === 'num')) return;

    const duration = 760;
    const start = performance.now();

    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // cubic ease-out
      el.textContent = tokens
        .map((tk) => (tk.type === 'num' ? String(Math.round(tk.target * eased)) : tk.val))
        .join('');
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = raw;
    }
    requestAnimationFrame(frame);
  }

  function initAnimatedCounters() {
    const els = Array.from(document.querySelectorAll('.stat-box b, .rh-card b, .impact-card b'));
    if (!els.length || prefersReducedMotion()) return;

    if (typeof IntersectionObserver === 'undefined') {
      els.forEach(animateMetricText);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateMetricText(entry.target);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );
    els.forEach((el) => io.observe(el));
  }

  function initStackBubbles() {
    const groups = Array.from(document.querySelectorAll('.chips'));
    if (!groups.length || prefersReducedMotion()) return;

    groups.forEach((wrap) => {
      const chips = Array.from(wrap.querySelectorAll('.tool-chip'));
      if (!chips.length) return;
      chips.forEach((ch, i) => ch.style.setProperty('--chip-delay', `${i * 38}ms`));
      wrap.classList.add('bubble-ready');

      const trigger = () => {
        wrap.classList.add('bubble-in');
        const clearMs = chips.length * 38 + 420;
        window.setTimeout(() => {
          wrap.classList.remove('bubble-ready', 'bubble-in');
        }, clearMs);
      };

      if (typeof IntersectionObserver === 'undefined') {
        trigger();
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            trigger();
            io.unobserve(wrap);
          });
        },
        { threshold: 0.2 }
      );
      io.observe(wrap);
    });
  }

  function initCapabilityBars() {
    const matrices = Array.from(document.querySelectorAll('.cap-matrix'));
    if (!matrices.length || prefersReducedMotion()) return;

    matrices.forEach((mat) => {
      const spans = Array.from(mat.querySelectorAll('.cap-bar span'));
      spans.forEach((sp, i) => sp.style.setProperty('--bar-delay', `${i * 95}ms`));
      mat.classList.add('bars-ready');

      const fire = () => mat.classList.add('bars-in');
      if (typeof IntersectionObserver === 'undefined') {
        fire();
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            requestAnimationFrame(fire);
            io.unobserve(mat);
          });
        },
        { threshold: 0.2 }
      );
      io.observe(mat);
    });
  }

  function initScrollTimeline() {
    const rail = document.querySelector('[data-scroll-timeline]');
    if (!rail) return;
    const cards = Array.from(rail.querySelectorAll('.tl-card'));
    const tracker = rail.querySelector('[data-tl-tracker]');
    const glow = rail.querySelector('[data-tl-glow]');
    if (!cards.length || !tracker) return;

    rail.classList.add('is-tracking');
    let activeIdx = 0;
    let rafPending = false;

    function setActive(idx) {
      activeIdx = Math.max(0, Math.min(cards.length - 1, idx));
      cards.forEach((card, i) => card.classList.toggle('is-active-role', i === activeIdx));

      const activeCard = cards[activeIdx];
      const dotY = activeCard.offsetTop + 26;
      tracker.style.transform = `translate3d(0, ${dotY}px, 0)`;
      if (glow) glow.style.height = `${Math.max(0, dotY - 10)}px`;
    }

    function updateFromScroll() {
      rafPending = false;
      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = document.documentElement.scrollHeight - vh;

      // Top of page locks cleanly onto Kooka Paper (index 0); near page bottom highlights final role
      if (scrollY < 110) {
        setActive(0);
        return;
      }
      if (maxScroll > 0 && scrollY >= maxScroll - 40) {
        setActive(cards.length - 1);
        return;
      }

      // Focus band ~36% down the viewport feels most natural while reading down the timeline
      const focalY = vh * 0.36;
      let bestIdx = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        const anchorY = rect.top + Math.min(rect.height * 0.38, 120);
        const dist = Math.abs(anchorY - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      setActive(bestIdx);
    }

    function onScroll() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateFromScroll);
      }
    }

    cards.forEach((card, i) => {
      card.addEventListener('click', () => setActive(i));
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => setActive(activeIdx), { passive: true });
    requestAnimationFrame(() => setActive(0));
  }

  /* ========================================================================
     7. COPY EMAIL & PRINT RESUME HELPERS
     ======================================================================== */
  function initUtilityActions() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copy;
        const statusEl =
          btn.closest('section, .wrap')?.querySelector('[data-copy-status]') ||
          document.querySelector('[data-copy-status]');
        try {
          await navigator.clipboard.writeText(text);
          if (statusEl) statusEl.textContent = `Copied ${text} to clipboard.`;
        } catch (_) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          if (statusEl) statusEl.textContent = `Copied ${text} to clipboard.`;
        }
      });
    });

    document.querySelectorAll('[data-print-resume]').forEach((btn) => {
      btn.addEventListener('click', () => window.print());
    });
  }

  /* ========================================================================
     8. TRIGGER MOTION: FIRED-ARROW DIVIDERS, MONO TYPEWRITER & MASKED TITLES
     ======================================================================== */
  function runMonoTypewriter(el) {
    if (!el || el.dataset.typed === '1') return;
    const full = (el.dataset.fullText || el.textContent || '').trim();
    if (!full) return;
    el.dataset.typed = '1';

    if (prefersReducedMotion()) {
      el.textContent = full;
      return;
    }

    el.classList.add('mono-type', 'typing');
    el.textContent = '';
    const totalMs = Math.min(380, Math.max(200, full.length * 14));
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / totalMs);
      const count = Math.ceil(progress * full.length);
      el.textContent = full.slice(0, count);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = full;
        window.setTimeout(() => el.classList.remove('typing'), 120);
      }
    }
    requestAnimationFrame(step);
  }

  function prepareMaskedHeading(heading) {
    if (!heading || heading.dataset.masked === '1' || prefersReducedMotion()) return;
    heading.dataset.masked = '1';

    // Split on explicit <br> into staggered masked lines, preserving inner spans like .serif-it
    const parts = heading.innerHTML.split(/<br\s*\/?>/i);
    heading.innerHTML = parts
      .map((part, idx) =>
        `<span class="reveal-mask"><span class="reveal-line" style="--line-delay:${idx * 110}ms">${part.trim()}</span></span>`
      )
      .join('');
  }

  function initTriggerMotion() {
    // 8a. Wrap trailing arrows (→ ↗ ↓) in buttons/links for subtle 3px hover kick
    document.querySelectorAll('.btn-primary, .btn-ghost, .case-plate > span').forEach((el) => {
      if (el.children.length > 0) return;
      const txt = el.textContent || '';
      const match = txt.match(/^(.*?)(\s*[→↗↓])$/);
      if (!match) return;
      el.textContent = match[1];
      const arrowSpan = document.createElement('span');
      arrowSpan.className = 'arrow-kick';
      arrowSpan.setAttribute('aria-hidden', 'true');
      arrowSpan.textContent = match[2];
      el.appendChild(arrowSpan);
    });

    // 8b. Editorial Masked Line-Slice on big display headings + Snappy Mono Typewriter on kickers
    const heroHeading = document.querySelector('.hero h1, .page-hero h1');
    const heroKicker = document.querySelector('.hero-eyebrow span:last-child, .page-hero .sec-num.mono');
    if (heroKicker) heroKicker.dataset.fullText = heroKicker.textContent.trim();
    if (heroHeading) prepareMaskedHeading(heroHeading);

    if (!prefersReducedMotion()) {
      window.setTimeout(() => {
        if (heroKicker) runMonoTypewriter(heroKicker);
        if (heroHeading) heroHeading.classList.add('reveal-ready');
      }, 170);
    }

    const scrollHeadings = Array.from(document.querySelectorAll('.sec-title, .closer h2'));
    const scrollKickers = Array.from(document.querySelectorAll('.sec .sec-num.mono, .closer .sec-num.mono'));
    scrollHeadings.forEach(prepareMaskedHeading);
    scrollKickers.forEach((k) => {
      k.dataset.fullText = k.textContent.trim();
    });

    if (!prefersReducedMotion() && typeof IntersectionObserver !== 'undefined') {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            if (el.dataset.masked === '1') {
              el.classList.add('reveal-ready');
            } else if (el.dataset.fullText) {
              runMonoTypewriter(el);
            }
            revealObserver.unobserve(el);
          });
        },
        { threshold: 0.25, rootMargin: '0px 0px -30px 0px' }
      );
      scrollHeadings.forEach((h) => revealObserver.observe(h));
      scrollKickers.forEach((k) => revealObserver.observe(k));
    }

    // 8c. Fired-Arrow Section Dividers on .hero and bordered .sec elements
    const targets = Array.from(document.querySelectorAll('.hero, .sec')).filter((sec) => {
      const style = window.getComputedStyle(sec);
      return parseFloat(style.borderBottomWidth) > 0;
    });
    if (!targets.length) return;

    const dividers = targets.map((sec) => {
      sec.classList.add('has-trigger-divider');
      const div = document.createElement('div');
      div.className = 'trigger-divider';
      div.setAttribute('aria-hidden', 'true');
      div.innerHTML = `
        <span class="td-line"></span>
        <span class="td-carrier">
          <svg class="td-arrow" viewBox="0 0 14 14" fill="none">
            <path d="M1 7h10M7.5 3l4.5 4-4.5 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <span class="td-spark"></span>
      `;
      sec.appendChild(div);
      return { sec, div };
    });

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      dividers.forEach(({ div }) => div.classList.add('fired'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const div = entry.target;
          div.classList.add('fired');
          observer.unobserve(div);
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
    );

    dividers.forEach(({ sec, div }) => {
      if (sec.classList.contains('hero')) {
        window.setTimeout(() => div.classList.add('fired'), 520);
      } else {
        observer.observe(div);
      }
    });
  }

  /* ========================================================================
     5b. CASE STUDY SPECIMEN LIGHTBOX (Click-to-Zoom on Case Study Figures)
     ======================================================================== */
  function initCaseSpecimenLightbox(lightbox) {
    if (!lightbox) return;
    const triggers = Array.from(document.querySelectorAll('[data-specimen-zoom]'));
    if (!triggers.length) return;

    const frames = triggers.map((btn) => {
      const img = btn.querySelector('img');
      return {
        type: 'image',
        src: btn.dataset.zoomSrc || (img ? img.getAttribute('src') : ''),
        alt: btn.dataset.zoomTitle || (img ? img.getAttribute('alt') : 'Case Study Specimen')
      };
    });

    const pageTitle = document.querySelector('h1')?.textContent?.trim() || 'Case Study Specimen';
    const pageClient = document.querySelector('[data-specimen-client]')?.textContent?.trim() || 'Production Engineering';

    triggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        lightbox.open(
          {
            title: btn.dataset.zoomTitle || pageTitle,
            client: pageClient,
            frames
          },
          idx,
          btn
        );
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSurfaceMode();
    initCutoutBacklight();
    initCreativeFlowLens();
    const lightbox = createLightboxController();
    initStudioVault(lightbox);
    initCaseSpecimenLightbox(lightbox);
    initSuiteTabs();
    initAboutAndResumeControls();
    initDielineSimulator();
    initSlidingIndicators();
    initAnimatedCounters();
    initStackBubbles();
    initCapabilityBars();
    initScrollTimeline();
    initUtilityActions();
    initTriggerMotion();
  });
})();
