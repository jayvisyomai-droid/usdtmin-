# USDT Mining — Official Landing Page

Production-ready marketing and interactive product showcase website for the **USDT Mining** (`USDT Mining Simulator`) Flutter application and FastAPI backend.

## Highlights

- **Exact App Branding & Theme**: Reuses the verified `logo.png` asset (plus WebP derivatives) and exact `AppColors` dark fintech palette (`#080D12`, `#111A22`, `#18232D`, `#22303D`, `#00D69A`, `#00AFA0`, `#F5BD45`).
- **Safe Public API Integration**: Connects strictly to read-only, non-authenticated endpoints:
  - `GET /api/v1/health`
  - `GET /api/v1/withdrawals/config`
  - Never touches admin APIs, private keys, JWT tokens, or user data.
- **Verified Features Only**: Covers 4-hour server-timed mining sessions, 2X 60-minute boosters, Super Coins ledger (`100,000 SC = 1.00 USDT`), 7-day UTC check-in streaks, Lucky Spin, Bonus Mini Games (`Mines`, `Tower Rush`, `Chicken Road`), Daily Tasks & Achievements, Referral & Earn (`+8.11 Gh/s`), Wallet & Compliance Gate, Screenshots Gallery, Support (`support@usdtmining.app`), Privacy Policy, and Terms & Conditions.
- **SEO & Compliance Ready**: Includes semantic HTML5, canonical metadata, Open Graph & Twitter cards, JSON-LD structured data, `robots.txt`, `sitemap.xml`, `site.webmanifest`, and prominent financial simulation disclosures.

## Installation & Development

### Prerequisites
- Node.js 20+ (tested on v24.11.1) and npm 10+
- Optional: Running FastAPI backend at `http://127.0.0.1:8000` for live public policy inspection

### Setup

```bash
npm install
```

Copy `.env.example` to `.env` if you need custom overrides:

```env
VITE_API_BASE_URL=
VITE_ANDROID_DOWNLOAD_URL=
VITE_SITE_URL=https://usdt-mining.app
```

### Run Development Server

```bash
npm run dev
```

Vite serves the site at `http://localhost:5173` and proxies `/api/*` and `/health` requests to `http://127.0.0.1:8000`.

### Production Build & Preview

```bash
npm run lint
npm run build
npm run preview
```

The production bundle outputs to `dist/`.

## Deployment Notes

- **Static Hosting (Vercel / Netlify / Cloudflare Pages / S3)**: Deploy the `dist/` directory. Set `VITE_API_BASE_URL` at build time if your FastAPI backend is hosted on a separate domain (e.g., `https://api.usdt-mining.app/api/v1`).
- **Same-Origin Reverse Proxy (Nginx / Caddy)**: Route `/api/*` and `/health` to FastAPI (`127.0.0.1:8000`) and serve `dist/` for `/`. No `VITE_API_BASE_URL` override is needed.
