# Sujal Bakuli — Cybersecurity Portfolio

Production-ready personal portfolio website for Sujal Bakuli (B.Tech in Cybersecurity), highlighting experience in SOC operations, VAPT (Vulnerability Assessment & Penetration Testing), and GRC (Governance, Risk & Compliance).

Built with React 19, Vite, custom CSS, and GSAP animations. Designed for zero-downtime static deployment on Cloudflare Pages.

---

## Technical Stack

- **Framework**: React 19 + Vite 8
- **Animations**: GSAP (ScrollTrigger, CustomEase)
- **Icons**: Lucide React
- **Contact Form**: Web3Forms (serverless endpoint)
- **Deployment**: Cloudflare Pages / Vercel / Netlify (static output)

---

## Project Structure

```
sujal-portfolio/
├── public/
│   ├── _headers         # Security & caching headers for Cloudflare Pages
│   ├── _redirects       # SPA / 404 fallback routing
│   ├── 404.html         # Custom static 404 error page
│   ├── favicon.svg      # Site favicon
│   └── robots.txt       # Search engine crawler directives
├── src/
│   ├── assets/          # Static fonts, certificate PDFs, hero portrait
│   ├── component/       # Reusable UI primitives (ScrollReveal, ShapeGrid)
│   ├── components/      # Page sections (Hero, About, Experience, Projects, Skills, Education, Certifications, Contact, Footer, Navbar)
│   ├── data/
│   │   └── content.js   # Single source of truth for portfolio copy and links
│   ├── App.jsx
│   ├── index.css        # Global CSS variables, typography, keyframes
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

### Setup & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build

# Preview production build locally
npm run preview
```

The production output is generated in the `dist/` directory.

---

## Deployment (Cloudflare Pages)

1. Connect this repository to **Cloudflare Pages**.
2. Configure build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node.js version**: `18` or higher
3. Environment variables: Add `VITE_WEB3FORMS_ACCESS_KEY` under *Settings → Environment variables*.
4. `_headers` and `_redirects` in `public/` are automatically served by Cloudflare Pages to handle HTTP security headers, asset caching, and 404 routing.

---

## Production Optimizations Included

- **Linting & Code Quality**: Zero ESLint warnings/errors (`npm run lint`).
- **Asset Bundling**: PDFs, custom OTF/TTF fonts, and hero assets are bundled via Vite URL imports for cache-busting.
- **Image Optimization**: Hero portrait includes explicit `width`/`height` dimensions and `fetchPriority="high"` to eliminate cumulative layout shift (CLS).
- **Security Headers**: Content-Security-Policy (CSP), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy` included via Cloudflare `_headers`.
- **Accessibility**: Native `aria-label`, correct semantic tags (`<section>`, `<main>`, `<footer>`), keyboard navigation for certificate cards, and contrast-checked text colors.
- **Dead Code Cleanup**: Unused component files, placeholder buttons, and unreferenced fonts removed.

---

## License

All content and design rights reserved by Sujal Bakuli.
