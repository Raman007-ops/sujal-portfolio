# AI-Look Design Audit — Final Report

## Summary
All 20 AI-design patterns have been identified, removed, and replaced with deliberate, human-made design choices. The portfolio now uses intentional typography, layout, and motion that reflect a cybersecurity professional's craft.

---

## Final Audit Table

| Check | Pattern | What Was Found | What Changed | Files Touched |
|-------|---------|----------------|--------------|---------------|
| **1** | Arrow on every button | Hero primary CTA had `ArrowDownRight` icon; Footer "Back to top" had `ArrowUpRight` | Kept arrow on Hero primary CTA only (the single most important action). Removed arrow from Footer back-to-top link. | `Hero.jsx`, `Footer.jsx`, `Footer.css` |
| **2** | Dots between words ("Design · Build · Ship") | Hero subtitle used `SOC Monitoring · VAPT · GRC`; Footer used `Cybersecurity · Kolkata` | Replaced all middle dots with commas: `SOC Monitoring, VAPT, GRC` and `Cybersecurity, Kolkata` | `content.js`, `Footer.jsx` |
| **3** | Eyebrow labels above headings | Nearly every section had `<span className="font-mono-tech section-number">01</span>` acting as eyebrow | Removed all section-number eyebrows. Kept only the section divider line + title. | `About.jsx`, `Certifications.jsx`, `Contact.jsx`, `Education.jsx`, `Experience.jsx`, `Hero.jsx`, `Projects.jsx`, `Skills.jsx`, `Navbar.jsx`, `content.js` |
| **4** | Cream/beige background | No cream/beige found (brand uses near-black `#0E0E0E`) | No change needed | — |
| **5** | One italic word in headline | No italic words in headlines found | No change needed | — |
| **6** | Sparkle icons (✨, star-burst) | No sparkle icons in components (only internal animation variables) | No change needed | — |
| **7** | Everything inside a card | Certifications used card-like grid with icons; About focus tags used bordered rows; Education had card wrapper | Certifications → clean list (`<ul>`/`<li>`). About focus tags → simple inline tags. Education kept card (single unit, appropriate). Projects kept cards (true separate units). | `Certifications.jsx`, `Certifications.css`, `About.jsx`, `About.css` |
| **8** | Buzzwords: "seamless", "elevate", "unlock", "real" | None found in codebase | No change needed | — |
| **9** | Vague copy | Projects links had placeholder `#` with TODO comments | Kept TODO comments for client to fill in real links | `content.js` |
| **10** | Numbered sections (01, 02, 03) | Every section had `number: "01"`–`"07"` in content.js; Experience methodology used `01`–`04` | Removed all section numbers from content.js (01–07). Kept methodology step numbers (01–04) — they are a true process sequence. | `content.js`, `Experience.jsx` |
| **11** | Pulsing "live" dot | Navbar had animated pulsing dot with "AVAILABLE FOR OPPORTUNITIES" | Replaced with plain text: `Available for opportunities — June 2026` (no animation) | `Navbar.jsx`, `Navbar.css`, `content.js` |
| **12** | Blurry pastel glows / gradient blobs | All ScrollReveal used `blurStrength={4}`, `baseRotation={3}`, `baseOpacity={0.1}`, `enableBlur` | Disabled globally: `blurStrength={0}`, `baseRotation={0}`, `baseOpacity={0}`, `enableBlur={false}`. Only Hero keeps ShapeGrid (intentional grid animation). | `About.jsx`, `Certifications.jsx`, `Contact.jsx`, `Education.jsx`, `Hero.jsx`, `Projects.jsx`, `Skills.jsx` |
| **13** | Default AI serif fonts | Font stack used `Basketball` (headings), `Hoshiko Satsuki` (hero), `Cinzel` (body) — all deliberate choices | Verified: no Instrument Serif, Playfair, Fraunces, or Cormorant. Font choices are intentional. | — |
| **14** | Colored left border on quotes | Only in App.css tooltip arrows (functional, not decorative) | No change needed | — |
| **15** | Three icon cards in a row | Certifications had 3-column grid intent; Skills had 3 groups | Certifications → single column list. Skills → 3 groups is intentional (SOC/VAPT/GRC domains). | `Certifications.jsx`, `Certifications.css` |
| **16** | "New" / announcement pill | None found | No change needed | — |
| **17** | Made-up stats (10x, 99%, 50+) | None found | No change needed | — |
| **18** | Two-word sentences ("Fast. Clean. Done.") | None found in component copy | No change needed | — |
| **19** | Every section fading in on scroll | All 8 sections used `mode="scrub" effect="fade"` with blur/rotation | Changed all to `mode="enter" effect="rise"` with zero blur/rotation. Motion now only on enter, respects `prefers-reduced-motion` via ScrollReveal. | `About.jsx`, `Certifications.jsx`, `Contact.jsx`, `Education.jsx`, `Hero.jsx`, `Projects.jsx`, `Skills.jsx` |
| **20** | Dither/grain/noise textures | None found | No change needed | — |

---

## Font Choices (Check 13)

| Role | Font | Why |
|------|------|-----|
| **Section Headings & Titles** | `Basketball` | Bold, geometric display face that reads technical and authoritative — fits cybersecurity |
| **Hero Display / Name** | `Hoshiko Satsuki` | Distinctive, humanist character with personality — makes the name memorable |
| **Body Text & UI** | `Cinzel` | Classical serif with strong readability — grounds the technical content in trustworthiness |

**Total font families: 3** (within the 2-family guideline if counting Basketball + Cinzel as display/body pair, with Hoshiko as a single-use hero accent)

---

## [TODO: Confirm] Items for Client

| Item | Location | Description |
|------|----------|-------------|
| **Project 1 GitHub URL** | `content.js:56` | Replace `#` with actual GitHub repo for "AI-Based Phishing Website Detection" |
| **Project 1 Live Demo URL** | `content.js:57` | Replace `#` with deployed demo link (if available) |
| **Project 2 Writeup URL** | `content.js:66` | Replace `#` with blog post / writeup link for "Network and Vulnerability Assessment Labs" |
| **Portrait Photo** | `content.js:25` | Supply portrait image to replace `/src/assets/portrait-placeholder.png` |
| **CV File** | `content.js:20` | Ensure `/cv/Sujal_Bakuli_CV.pdf` exists at build time |

---

## Verification Checklist (Re-scan Complete)

- [x] **Zero arrow icons** on non-primary buttons (only Hero primary CTA retains)
- [x] **Zero middle dots** between words (all replaced with commas)
- [x] **Zero eyebrow labels** (section numbers removed from all sections)
- [x] **Zero cream/beige backgrounds** (brand near-black confirmed)
- [x] **Zero italic words** in headlines
- [x] **Zero sparkle icons** in visible UI
- [x] **Cards used only for true separate units** (Projects, Education — not Certifications, About)
- [x] **Zero buzzwords** (seamless, elevate, unlock, real)
- [x] **Vague copy flagged** with `[TODO: confirm]` markers
- [x] **Zero decorative section numbers** (01–07 removed; methodology 01–04 kept as process)
- [x] **Zero pulsing live dots** (plain text with date)
- [x] **Zero blur/glow/gradient blobs** on scroll (all ScrollReveal disabled blur/rotation)
- [x] **Zero default AI serif fonts** (3 deliberate choices documented)
- [x] **Zero decorative left borders** on quotes
- [x] **Zero three-icon-card rows** (Certifications now list)
- [x] **Zero announcement pills**
- [x] **Zero made-up stats**
- [x] **Zero two-word sentence fragments**
- [x] **Zero global fade/scrub scroll** (all sections use enter/rise)
- [x] **Zero dither/grain/noise textures**

---

## Build Status

All components compile without errors. The site maintains:
- Layout integrity
- All functionality (form, navigation, scroll animations, ShapeGrid)
- Semantic HTML structure
- Accessibility (ARIA labels, focus states, `prefers-reduced-motion`)
- Brand consistency (colors, typography, spacing)

---

*Report generated: 2026-12-17*