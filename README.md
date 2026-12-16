# Bright Mobile Academy — Official Website

Static React web application built with **Vite**, **Tailwind CSS v4**, and **Lucide React** (zero backend — direct WhatsApp lead inquiries).

## Quick Customization

Edit all contact numbers, WhatsApp links, timings, Manali address, Google Map embed URL, CEO bio, and course modules in one file:

- `src/config/academy.js`

Replace images anytime in `public/images/`:
- `bma-logo.png` — Official circular BMA emblem logo
- `ceo-founder.jpg` — Founder & Lead Trainer (Peter) portrait
- `hero-lab.jpg`, `module-1-basic.jpg` – `module-6-parts.jpg` (`module-5-scrap.webp`), `roadmap-academy.jpg`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploy to GitHub Pages

This repo includes `.github/workflows/deploy.yml` and relative asset paths (`base: './'`) so it deploys automatically to GitHub Pages without broken images:

1. Create a new empty repository on GitHub.
2. Push your local `main` branch:
   ```bash
   git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Your site will build and go live automatically at `https://<YOUR-USERNAME>.github.io/<YOUR-REPO>/`.
