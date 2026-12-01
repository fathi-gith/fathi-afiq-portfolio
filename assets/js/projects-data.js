/**
 * Fathi Afiq Portfolio V2 — Single Source of Truth Project Data
 *
 * HOW TO ADD A NEW PROJECT OR VIDEO REEL:
 * 1. Add a project object inside the matching folder's `projects` array (or flip `incoming: false` on folders 07 / 08).
 * 2. Image frame: { type: 'image', src: '<path-to-image.webp>', alt: 'Description' }
 * 3. Video frame: { type: 'video', src: '<poster.webp>', poster: '<poster.webp>',
 *                   videoUrl: 'https://www.youtube.com/embed/VIDEO_ID', alt: 'Video title' }
 *    (videoUrl also supports local .mp4 / .webm paths.)
 * 4. Always use forward slashes "/" in file paths.
 */

window.PORTFOLIO_DATA = {
  folders: [
    /* =====================================================================
       01 · SOCIAL — HESMART OVEN SHOWCASE (KITMENS)
       ===================================================================== */
    {
      id: 'hesmart-oven',
      tabLabel: '01 · SOCIAL',
      cat: 'social',
      catLabel: 'Social & E-Comm',
      path: 'social-campaigns/hesmart-oven',
      badge: 'SOCIAL CONTENT SYSTEM · KITMENS',
      title: 'Hesmart Oven',
      subtitle: 'Product Showcase System',
      clientTag: 'KITMENS',
      countLabel: '08 FRAMES',
      previewFrames: [
        'assets/images/marketing-social/Kitmens/kitmens-social-collection-01.webp',
        'assets/images/marketing-social/Kitmens/kitmens-social-collection-01-02.webp',
        'assets/images/marketing-social/Kitmens/kitmens-social-collection-01-03.webp'
      ],
      projects: [
        {
          id: 'kitmens-hesmart-oven',
          title: 'Hesmart — Oven Product Showcase',
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Communicate the 65L commercial oven’s build quality, temperature precision, and kitchen capacity across social channels.',
          role: 'Lead Graphic Designer — Art Direction & Campaign Production',
          approach: 'Built a cohesive dark-lit appliance visual language pairing glowing interior product shots with concise callout specs so technical features scan immediately on mobile feeds.',
          deliverable: '8-frame social campaign compilation & individual product spotlight posts',
          tags: ['Kitmens Sdn. Bhd.', '8 Visual Frames', 'Social Campaign'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-01.webp', alt: 'Hesmart Oven campaign compilation cover' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-01-02.webp', alt: 'Hesmart Oven 65L capacity feature frame' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-01-03.webp', alt: 'Hesmart Oven precision temperature control frame' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-01-04.webp', alt: 'Hesmart Oven cooking versatility breakdown' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-01-05.webp', alt: 'Hesmart Oven control dial and UI detail' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-01-06.webp', alt: 'Hesmart Oven multi-tray interior layout' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-01-07.webp', alt: 'Hesmart Oven energy efficiency highlight' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-01-08.webp', alt: 'Hesmart Oven specifications summary frame' }
          ]
        }
      ]
    },

    /* =====================================================================
       02 · SOCIAL — KOOKA PAPER & SEAZONS SOCIAL CAMPAIGNS (2 PROJECTS)
       ===================================================================== */
    {
      id: 'kooka-seazons-social',
      tabLabel: '02 · SOCIAL',
      cat: 'social',
      catLabel: 'Social & E-Comm',
      path: 'social-campaigns/kooka-seazons',
      badge: 'MULTI-BRAND SOCIAL · KOOKA & SEAZONS',
      title: 'Kooka & Seazons',
      subtitle: 'B2B & Consumer Social',
      clientTag: 'KOOKA / SEAZONS',
      countLabel: '25 FRAMES',
      previewFrames: [
        'assets/images/marketing-social/kooka-social-collection.webp',
        'assets/images/marketing-social/seazons-social-collection.webp',
        'assets/images/marketing-social/kooka-post-02.webp'
      ],
      projects: [
        {
          id: 'kooka-social-campaign',
          title: 'Kooka Paper — Social Media Campaign',
          client: 'Kooka Paper Manufacturing Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024–2025',
          brief: 'Position Kooka Paper’s industrial paper manufacturing capabilities, certifications, and sustainability commitments across corporate social feeds.',
          role: 'Graphic Designer — Brand Communications & Social Production',
          approach: 'Structured a clean, credibility-led B2B grid combining facility photography, eco-certification proof, and clear product education.',
          deliverable: '11-frame B2B social campaign & compilation overview',
          tags: ['Kooka Paper Mfg.', '11 Frames', 'B2B Brand Social'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/kooka-social-collection.webp', alt: 'Kooka Paper social media campaign compilation cover' },
            { type: 'image', src: 'assets/images/marketing-social/kooka-post-02.webp', alt: 'Kooka Paper manufacturing capability post' },
            { type: 'image', src: 'assets/images/marketing-social/kooka-post-03.webp', alt: 'Kooka Paper tissue roll quality highlight' },
            { type: 'image', src: 'assets/images/marketing-social/kooka-post-04.webp', alt: 'Kooka Paper sustainability initiative visual' },
            { type: 'image', src: 'assets/images/marketing-social/kooka-post-05.webp', alt: 'Kooka Paper industrial production standard post' },
            { type: 'image', src: 'assets/images/marketing-social/kooka-post-06.webp', alt: 'Kooka Paper product range visual' },
            { type: 'image', src: 'assets/images/marketing-social/kooka-post-07.webp', alt: 'Kooka Paper commercial supply highlight' },
            { type: 'image', src: 'assets/images/marketing-social/kooka-post-08.webp', alt: 'Kooka Paper brand trust communication' },
            { type: 'image', src: 'assets/images/marketing-social/kooka-post-09.webp', alt: 'Kooka Paper packaging solutions post' },
            { type: 'image', src: 'assets/images/marketing-social/kooka-post-10.webp', alt: 'Kooka Paper quality assurance post' },
            { type: 'image', src: 'assets/images/marketing-social/kooka-post-11.webp', alt: 'Kooka Paper corporate overview post' }
          ]
        },
        {
          id: 'seazons-social-campaign',
          title: 'Seazons — Consumer Social Campaign',
          client: 'Kooka Paper Manufacturing Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024–2025',
          brief: 'Build everyday consumer awareness and shelf recall for the Seazons household tissue range.',
          role: 'Graphic Designer — Campaign Concept & Visual Execution',
          approach: 'Shifted to an energetic, high-contrast consumer visual style using bold hooks, relatable everyday scenarios, and clear packshot anchoring.',
          deliverable: '14-frame consumer social series & compilation cover',
          tags: ['Seazons', '14 Frames', 'Consumer Social'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/seazons-social-collection.webp', alt: 'Seazons social media campaign compilation cover' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-01.webp', alt: 'Seazons campaign post 01' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-02.webp', alt: 'Seazons campaign post 02' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-03.webp', alt: 'Seazons campaign post 03' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-04.webp', alt: 'Seazons campaign post 04' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-05.webp', alt: 'Seazons campaign post 05' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-06.webp', alt: 'Seazons campaign post 06' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-07.webp', alt: 'Seazons campaign post 07' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-08.webp', alt: 'Seazons campaign post 08' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-09.webp', alt: 'Seazons campaign post 09' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-10.webp', alt: 'Seazons campaign post 10' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-11.webp', alt: 'Seazons campaign post 11' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-12.webp', alt: 'Seazons campaign post 12' },
            { type: 'image', src: 'assets/images/marketing-social/seazons-post-13.webp', alt: 'Seazons campaign post 13' }
          ]
        }
      ]
    },

    /* =====================================================================
       03 · E-COMM — MARKETPLACE CONVERSION DECKS (4 PROJECTS)
       ===================================================================== */
    {
      id: 'marketplace-decks',
      tabLabel: '03 · E-COMM',
      cat: 'social',
      catLabel: 'Social & E-Comm',
      path: 'social-campaigns/marketplace-decks',
      badge: 'E-COMMERCE CONVERSION · KITMENS',
      title: 'Marketplace Decks',
      subtitle: 'Shopee & Lazada Listing Carousels',
      clientTag: 'KITMENS',
      countLabel: '32 SLIDES',
      previewFrames: [
        'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-04.webp',
        'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-01.webp',
        'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-02.webp'
      ],
      projects: [
        {
          id: 'kitmens-mkt-kmb7',
          title: 'KM-B7 Premium Stand Mixer — Listing Deck',
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Elevate the flagship KM-B7 mixer on Shopee and Lazada so buyers immediately see its motor performance, included attachments, and premium build.',
          role: 'Lead Graphic Designer — E-Commerce Art Direction',
          approach: 'Designed a high-contrast 8-slide conversion sequence pairing clean hero framing with modular spec callouts engineered for fast thumb-scrolling.',
          deliverable: '8-slide e-commerce product carousel',
          tags: ['Kitmens Sdn. Bhd.', '8 Slides', 'Shopee / Lazada'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-04.webp', alt: 'KM-B7 Premium Stand Mixer listing cover' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-04-26.webp', alt: 'KM-B7 slide 02' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-04-27.webp', alt: 'KM-B7 slide 03' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-04-28.webp', alt: 'KM-B7 slide 04' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-04-29.webp', alt: 'KM-B7 slide 05' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-04-30.webp', alt: 'KM-B7 slide 06' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-04-31.webp', alt: 'KM-B7 slide 07' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-04-32.webp', alt: 'KM-B7 slide 08' }
          ]
        },
        {
          id: 'kitmens-mkt-oven',
          title: 'Conventional Oven — Listing Deck',
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Turn detailed appliance specifications into an easy-to-scan marketplace product gallery.',
          role: 'Lead Graphic Designer — E-Commerce Production',
          approach: 'Mapped customer buying questions (capacity, baking modes, accessories, dimensions) into a clean sequential slide hierarchy.',
          deliverable: '8-slide e-commerce product carousel',
          tags: ['Kitmens Sdn. Bhd.', '8 Slides', 'Shopee / Lazada'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-01.webp', alt: 'Conventional Oven listing cover' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-01-02.webp', alt: 'Conventional Oven slide 02' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-01-03.webp', alt: 'Conventional Oven slide 03' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-01-04.webp', alt: 'Conventional Oven slide 04' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-01-05.webp', alt: 'Conventional Oven slide 05' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-01-06.webp', alt: 'Conventional Oven slide 06' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-01-07.webp', alt: 'Conventional Oven slide 07' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-01-08.webp', alt: 'Conventional Oven slide 08' }
          ]
        },
        {
          id: 'kitmens-mkt-mixer',
          title: 'Stand Mixer — Listing Deck',
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Highlight bowl capacity, speed tiers, and everyday baking versatility on marketplace product pages.',
          role: 'Lead Graphic Designer — E-Commerce Production',
          approach: 'Combined crisp isolated hardware views with warm baking lifestyle context to balance technical clarity with aspiration.',
          deliverable: '8-slide e-commerce product carousel',
          tags: ['Kitmens Sdn. Bhd.', '8 Slides', 'Shopee / Lazada'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-02.webp', alt: 'Stand Mixer listing cover' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-02-10.webp', alt: 'Stand Mixer slide 02' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-02-11.webp', alt: 'Stand Mixer slide 03' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-02-12.webp', alt: 'Stand Mixer slide 04' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-02-13.webp', alt: 'Stand Mixer slide 05' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-02-14.webp', alt: 'Stand Mixer slide 06' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-02-15.webp', alt: 'Stand Mixer slide 07' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-02-16.webp', alt: 'Stand Mixer slide 08' }
          ]
        },
        {
          id: 'kitmens-mkt-cordless',
          title: 'Cordless Hand Mixer — Listing Deck',
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Sell cordless convenience, USB charging, and lightweight ergonomics for home bakers.',
          role: 'Lead Graphic Designer — E-Commerce Production',
          approach: 'Structured bold headline-first cards highlighting portability and battery endurance within strict marketplace mobile safe zones.',
          deliverable: '8-slide e-commerce product carousel',
          tags: ['Kitmens Sdn. Bhd.', '8 Slides', 'Shopee / Lazada'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-03.webp', alt: 'Cordless Hand Mixer listing cover' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-03-18.webp', alt: 'Cordless Hand Mixer slide 02' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-03-19.webp', alt: 'Cordless Hand Mixer slide 03' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-03-20.webp', alt: 'Cordless Hand Mixer slide 04' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-03-21.webp', alt: 'Cordless Hand Mixer slide 05' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-03-22.webp', alt: 'Cordless Hand Mixer slide 06' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-03-23.webp', alt: 'Cordless Hand Mixer slide 07' },
            { type: 'image', src: 'assets/images/marketing-social/marketplace/marketing-marketplace-kitmens-03-24.webp', alt: 'Cordless Hand Mixer slide 08' }
          ]
        }
      ]
    },

    /* =====================================================================
       04 · EVENT & SERIES — KITMENS SHOWCASE, MIXERS & SEASONAL (6 PROJECTS)
       ===================================================================== */
    {
      id: 'kitmens-campaigns',
      tabLabel: '04 · SERIES',
      cat: 'social',
      catLabel: 'Social & E-Comm',
      path: 'social-campaigns/kitmens-series',
      badge: 'EVENTS & PRODUCT LAUNCHES · KITMENS',
      title: 'Showcase & Seasonal',
      subtitle: 'Events, Mixers & Seasonal Campaigns',
      clientTag: 'KITMENS',
      countLabel: '40 FRAMES',
      previewFrames: [
        'assets/images/marketing-social/Kitmens/kitmens-social-collection-05.webp',
        'assets/images/marketing-social/Kitmens/kitmens-social-collection-02.webp',
        'assets/images/marketing-social/Kitmens/kitmens-social-collection-03.webp'
      ],
      projects: [
        {
          id: 'kitmens-exclusive-showcase',
          title: 'Kitmens Exclusive Showcase — Event Promotion',
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Drive attendance for Kitmens’ live baking demonstrations, guest chef appearances, and exclusive showcase.',
          role: 'Lead Graphic Designer — Event & Social Campaign',
          approach: 'Used warm gold-on-obsidian theatrical framing to make the showcase feel like an invitation-only culinary event rather than a routine store promo.',
          deliverable: '6-frame event promotion suite',
          tags: ['Kitmens Sdn. Bhd.', '6 Frames', 'Event Campaign'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-05.webp', alt: 'Kitmens Exclusive Showcase compilation cover' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-05-29.webp', alt: 'Showcase event post 02' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-05-30.webp', alt: 'Showcase event post 03' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-05-31.webp', alt: 'Showcase event post 04' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-05-32.webp', alt: 'Showcase event post 05' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-05-33.webp', alt: 'Showcase event post 06' }
          ]
        },
        {
          id: 'kitmens-stand-mixer-promo',
          title: 'Stand Mixer — Product Promotion',
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Showcase stand mixer versatility and multifunctional attachments for home & semi-pro bakers.',
          role: 'Lead Graphic Designer — Campaign Production',
          approach: 'Built vibrant studio color blocking behind crisp product cutouts to create instant feed stop-power.',
          deliverable: '6-frame product promo series',
          tags: ['Kitmens Sdn. Bhd.', '6 Frames', 'Product Launch'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-02.webp', alt: 'Stand Mixer promotion compilation cover' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-02-10.webp', alt: 'Stand Mixer promo frame 02' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-02-11.webp', alt: 'Stand Mixer promo frame 03' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-02-12.webp', alt: 'Stand Mixer promo frame 04' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-02-13.webp', alt: 'Stand Mixer promo frame 05' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-02-14.webp', alt: 'Stand Mixer promo frame 06' }
          ]
        },
        {
          id: 'kitmens-mothers-day',
          title: "Mother's Day — Seasonal Campaign",
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Blend warm Mother’s Day gifting storytelling with appliance offers.',
          role: 'Lead Graphic Designer — Seasonal Direction',
          approach: 'Softened the appliance brand palette into editorial gifting layouts centered on emotional storytelling before product offers.',
          deliverable: '6-frame seasonal gifting campaign',
          tags: ['Kitmens Sdn. Bhd.', '6 Frames', 'Seasonal'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-03.webp', alt: "Mother's Day campaign compilation cover" },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-03-16.webp', alt: "Mother's Day post 02" },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-03-17.webp', alt: "Mother's Day post 03" },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-03-18.webp', alt: "Mother's Day post 04" },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-03-19.webp', alt: "Mother's Day post 05" },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-03-20.webp', alt: "Mother's Day post 06" }
          ]
        },
        {
          id: 'kitmens-cordless-social',
          title: 'Cordless Hand Mixer — Launch Campaign',
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Introduce the cordless hand mixer across social channels with clear convenience triggers.',
          role: 'Lead Graphic Designer — Product Campaign',
          approach: 'Highlighted freedom from cables and fast prep scenarios using tight diagonal product compositions.',
          deliverable: '7-frame product campaign series',
          tags: ['Kitmens Sdn. Bhd.', '7 Frames', 'Product Launch'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-04.webp', alt: 'Cordless Hand Mixer campaign compilation cover' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-04-22.webp', alt: 'Cordless Hand Mixer post 02' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-04-23.webp', alt: 'Cordless Hand Mixer post 03' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-04-24.webp', alt: 'Cordless Hand Mixer post 04' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-04-25.webp', alt: 'Cordless Hand Mixer post 05' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-04-26.webp', alt: 'Cordless Hand Mixer post 06' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-04-27.webp', alt: 'Cordless Hand Mixer post 07' }
          ]
        },
        {
          id: 'kitmens-features-benefits',
          title: 'Stand Mixer — Features & Benefits Series',
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Educate buyers on practical usability, attachments, and build durability.',
          role: 'Lead Graphic Designer — Visual Communications',
          approach: 'Translated dense engineering specs into digestible icon-anchored benefit frames.',
          deliverable: '8-frame educational product series',
          tags: ['Kitmens Sdn. Bhd.', '8 Frames', 'Product Education'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-06.webp', alt: 'Stand Mixer features compilation cover' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-06-35.webp', alt: 'Features & benefits post 02' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-06-36.webp', alt: 'Features & benefits post 03' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-06-37.webp', alt: 'Features & benefits post 04' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-06-38.webp', alt: 'Features & benefits post 05' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-06-39.webp', alt: 'Features & benefits post 06' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-06-40.webp', alt: 'Features & benefits post 07' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-06-41.webp', alt: 'Features & benefits post 08' }
          ]
        },
        {
          id: 'kitmens-compact-mixer',
          title: 'Compact Stand Mixer — Everyday Series',
          client: 'Kitmens Sdn. Bhd.',
          category: 'Social & E-Comm',
          year: '2024',
          brief: 'Position the compact stand mixer for smaller modern kitchens.',
          role: 'Lead Graphic Designer — Campaign Production',
          approach: 'Emphasized countertop footprint and everyday convenience through crisp, uncluttered product framing.',
          deliverable: '7-frame product promotion series',
          tags: ['Kitmens Sdn. Bhd.', '7 Frames', 'Product Promo'],
          frames: [
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-07.webp', alt: 'Compact Stand Mixer compilation cover' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-07-43.webp', alt: 'Compact Mixer post 02' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-07-44.webp', alt: 'Compact Mixer post 03' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-07-45.webp', alt: 'Compact Mixer post 04' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-07-46.webp', alt: 'Compact Mixer post 05' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-07-47.webp', alt: 'Compact Mixer post 06' },
            { type: 'image', src: 'assets/images/marketing-social/Kitmens/kitmens-social-collection-07-48.webp', alt: 'Compact Mixer post 07' }
          ]
        }
      ]
    },

    /* =====================================================================
       05 · PRINT — KOOKA INTERNATIONAL EXHIBITION & SPATIAL PRINT (3 PROJECTS)
       ===================================================================== */
    {
      id: 'exhibition-print',
      tabLabel: '05 · PRINT',
      cat: 'exhibition',
      catLabel: 'Exhibition & Print',
      path: 'exhibition-print/kooka-global',
      badge: 'INTERNATIONAL EXHIBITION · KR · US · AU',
      title: 'Exhibition & Print',
      subtitle: 'Trade Show Backdrops & Booth Architecture',
      clientTag: 'KOOKA PAPER',
      countLabel: '07 PLATES',
      previewFrames: [
        'assets/images/exhibition-print/exhibition print-kooka-01.webp',
        'assets/images/exhibition-print/exhibition print-kooka-05.webp',
        'assets/images/exhibition-print/exhibition print-kooka-03.webp'
      ],
      projects: [
        {
          id: 'kooka-exhibition-backdrop',
          title: 'Kooka Paper — Exhibition Backdrop System',
          client: 'Kooka Paper Manufacturing Sdn. Bhd.',
          category: 'Exhibition & Print',
          year: '2024–2025',
          brief: 'Present Kooka Paper’s product portfolio, certifications, and manufacturing scale clearly across international trade exhibitions.',
          role: 'Graphic Designer — Large-Format Print & Pre-Press',
          approach: 'Engineered high-distance typographic hierarchy and modular credential zones so trade-floor buyers can read core offerings from 5+ meters away.',
          deliverable: 'Press-ready large-format exhibition backdrops (KR, US, AU)',
          tags: ['Kooka Paper Mfg.', 'South Korea · US · Australia', 'Large-Format Print'],
          frames: [
            { type: 'image', src: 'assets/images/exhibition-print/exhibition print-kooka-01.webp', alt: 'Kooka Paper exhibition backdrop plate 01' },
            { type: 'image', src: 'assets/images/exhibition-print/exhibition print-kooka-02.webp', alt: 'Kooka Paper exhibition backdrop plate 02' }
          ]
        },
        {
          id: 'kooka-exhibition-booth',
          title: 'Kooka Paper — Spatial Exhibition Booth',
          client: 'Kooka Paper Manufacturing Sdn. Bhd.',
          category: 'Exhibition & Print',
          year: '2024–2025',
          brief: 'Translate corporate branding onto 3D trade-show booth walls, counters, and physical display surfaces.',
          role: 'Graphic Designer — Spatial Graphics & Print Production',
          approach: 'Aligned visual flow across corner seams, fascia panels, and counter wraps so the physical booth reads as one cohesive architectural volume.',
          deliverable: 'Full spatial booth graphic package (3 elevation plates)',
          tags: ['Kooka Paper Mfg.', 'Spatial Print', '3 Plates'],
          frames: [
            { type: 'image', src: 'assets/images/exhibition-print/exhibition print-kooka-05.webp', alt: 'Kooka Paper spatial booth view 01' },
            { type: 'image', src: 'assets/images/exhibition-print/exhibition print-kooka-06.webp', alt: 'Kooka Paper spatial booth view 02' },
            { type: 'image', src: 'assets/images/exhibition-print/exhibition print-kooka-07.webp', alt: 'Kooka Paper spatial booth view 03' }
          ]
        },
        {
          id: 'kooka-corporate-display',
          title: 'Kooka Paper — Corporate Exhibition Display',
          client: 'Kooka Paper Manufacturing Sdn. Bhd.',
          category: 'Exhibition & Print',
          year: '2024',
          brief: 'Communicate company heritage, industrial supply solutions, and B2B strengths through a structured corporate blue direction.',
          role: 'Graphic Designer — Corporate Display & Print Prep',
          approach: 'Paired disciplined grid timelines with clean product visuals for executive B2B trade discussions.',
          deliverable: 'Corporate exhibition display panels (2 plates)',
          tags: ['Kooka Paper Mfg.', 'Corporate Print', '2 Plates'],
          frames: [
            { type: 'image', src: 'assets/images/exhibition-print/exhibition print-kooka-03.webp', alt: 'Kooka Paper corporate exhibition display 01' },
            { type: 'image', src: 'assets/images/exhibition-print/exhibition print-kooka-04.webp', alt: 'Kooka Paper corporate exhibition display 02' }
          ]
        }
      ]
    },

    /* =====================================================================
       06 · ART DIR — HARIMAU MALAYA POSTER DIRECTION (1 PROJECT)
       ===================================================================== */
    {
      id: 'harimau-malaya',
      tabLabel: '06 · ART DIR',
      cat: 'direction',
      catLabel: 'Art Direction',
      path: 'art-direction/harimau-malaya',
      badge: 'PERSONAL ART DIRECTION · SPORTS',
      title: 'Harimau Malaya',
      subtitle: 'Sports Editorial Poster Series',
      clientTag: 'PERSONAL',
      countLabel: '04 POSTERS',
      previewFrames: [
        'assets/images/personal-artwork/personal artworks-poster-01.webp',
        'assets/images/personal-artwork/personal artworks-poster-02.webp',
        'assets/images/personal-artwork/personal artworks-poster-03.webp'
      ],
      projects: [
        {
          id: 'harimau-malaya-posters',
          title: 'Harimau Malaya — Football Poster Series',
          client: 'Personal Art Direction Study',
          category: 'Art Direction',
          year: '2024',
          brief: 'Explore high-intensity sports poster composition, scale contrast, and dramatic color grading celebrating Malaysian football.',
          role: 'Art Direction, Photo Compositing & Typography',
          approach: 'Layered oversized hero portraits against full-body match action, gritty stadium textures, and bold typographic cut-throughs to trigger immediate adrenaline.',
          deliverable: '4-poster editorial sports series',
          tags: ['Personal Study', '4 Posters', 'Compositing & Type'],
          frames: [
            { type: 'image', src: 'assets/images/personal-artwork/personal artworks-poster-01.webp', alt: 'Harimau Malaya poster series compilation cover' },
            { type: 'image', src: 'assets/images/personal-artwork/personal artworks-poster-02.webp', alt: 'Harimau Malaya player poster 02' },
            { type: 'image', src: 'assets/images/personal-artwork/personal artworks-poster-03.webp', alt: 'Harimau Malaya player poster 03' },
            { type: 'image', src: 'assets/images/personal-artwork/personal artworks-poster-04.webp', alt: 'Harimau Malaya player poster 04' }
          ]
        }
      ]
    },

    /* =====================================================================
       INCOMING FOLDERS (Rendered ONLY on portfolio.html — hidden on homepage)
       ===================================================================== */
    {
      id: 'incoming-branding-packaging',
      tabLabel: '07 · BRAND',
      cat: 'incoming',
      catLabel: 'Incoming',
      incoming: true,
      path: 'incoming/branding-packaging',
      badge: 'CURATING · UPLOADING SOON',
      title: 'Branding & Packaging',
      subtitle: 'Structural Packaging & Identity',
      clientTag: 'CURATING',
      countLabel: 'INCOMING',
      previewFrames: [],
      projects: [
        {
          id: 'curating-branding',
          title: 'Branding & Packaging Collection',
          client: 'Curating Selected Production',
          category: 'Branding & Packaging',
          year: '2026',
          brief: 'Preparing high-resolution structural packaging, corrugated carton artwork, and brand identity documentation.',
          role: 'Senior Graphic Designer — Packaging & Brand Systems',
          approach: 'Curating print-ready flatlays, physical photography, and dieline breakdowns for upcoming upload.',
          deliverable: 'Uploading soon — drop assets into assets/images/branding-packaging/',
          tags: ['Curating', 'Packaging & Print'],
          frames: []
        }
      ]
    },
    {
      id: 'incoming-commercial-motion',
      tabLabel: '08 · MOTION',
      cat: 'incoming',
      catLabel: 'Incoming',
      incoming: true,
      path: 'incoming/commercial-motion',
      badge: 'CURATING · VIDEO READY',
      title: 'Commercial & Motion',
      subtitle: 'Video Direction & Motion Reels',
      clientTag: 'CURATING',
      countLabel: 'INCOMING',
      previewFrames: [],
      projects: [
        {
          id: 'curating-motion',
          title: 'Commercial Video & Motion Direction',
          client: 'Curating Selected Reels (incl. Haqiem Rusli Commercial)',
          category: 'Commercial & Motion',
          year: '2026',
          brief: 'Compiling commercial video direction, storyboards, and motion graphics reels.',
          role: 'Creative Direction, Storyboarding & Video Editing',
          approach: 'Vault Mother Stage and Lightbox already support embedded YouTube/Vimeo and MP4 video playback once uploaded.',
          deliverable: 'Uploading soon — supports type: "video" frames in projects-data.js',
          tags: ['Curating', 'Video & Motion Ready'],
          frames: []
        }
      ]
    }
  ]
};
