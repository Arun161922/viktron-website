# VIKTRON Technology & Solutions — Corporate Website

Production-ready full-stack corporate website built with React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, React Router, and a hardened Node.js + Express backend.

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Fill in `ADMIN_EMAIL`, `ADMIN_PASSWORD` (or `ADMIN_PASSWORD_HASH`), and a strong random `JWT_SECRET` (at least 32 characters). Optional SMTP credentials enable email notifications when the contact form is submitted.
3. **Run frontend + backend together**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:3001`
   - Admin Console: `http://localhost:5173/admin`

## Add Your Official VIKTRON Logo

Drop your unmodified logo assets into `/public/brand/`:
- `/public/brand/viktron-logo.png` (primary logo for light backgrounds)
- `/public/brand/viktron-logo-light.png` (optional light variant for dark navy hero, loading screen, and footer)

Update the paths inside `src/config/company.ts` if you use `.svg` or a different filename, and replace `/public/favicon.svg` (or update `<link rel="icon">` in `index.html`). Until those files are supplied, the site renders a temporary geometric placeholder emblem via `<ViktronLogo />`.

## Centralized Configuration

Edit **`src/config/company.ts`** to update:
- Company name, tagline, and canonical URL
- Business email, phone number, WhatsApp number, and business hours
- Optional office location (hidden until provided)
- Social media profile links

## Security Highlights

- **Helmet** security headers (including CSP) and disabled `X-Powered-By`
- **Restricted CORS** via `ALLOWED_ORIGINS`
- **Rate limiting** on `/api`, `/api/contact`, and `/api/auth/login`
- **Zod** server-side validation, input sanitization, honeypot field, and submission timing check
- **HttpOnly, SameSite=Lax** cookie JWT sessions for `/admin` (zero credentials in frontend code)
- Atomic file persistence in `server/data/store.json` (git-ignored) — easily swappable with PostgreSQL or Supabase inside `server/store.js`

## Production Build & Launch

```bash
npm run build
npm start
```

`npm start` serves both `/api/*` and the compiled `/dist` bundle with SPA routing on `PORT` (default `3001`).

For frontend-only edge hosting (e.g., Vercel or Netlify), `vercel.json` is preconfigured with SPA rewrites and security headers. Pair it with a hosted Express/Node API (or serverless function) so `/api/contact` and `/admin` remain functional.

