# Deployment Guide

Zero env vars, zero secrets. GitHub → Vercel.

## 1. Push to GitHub

Repo name: `portfolio` (GitHub: `geetikamehta06/portfolio`).

```bash
cd portfolio
git add .
git commit -m "Build portfolio site"
git remote add origin https://github.com/geetikamehta06/portfolio.git
git push -u origin main
```

> Push only after explicit approval — this repo may already have remotes configured.

## 2. Import into Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. **Import Git Repository** → select `geetikamehta06/portfolio`
3. Framework preset: **Next.js** (auto-detected)
4. **Environment Variables**: none — leave empty
5. Deploy

Every push to `main` redeploys automatically.

## 3. Custom domain (optional)

1. Vercel → Project → **Settings → Domains** → add your domain
2. At your registrar, point:
   - **A record** `@` → `76.76.21.21`
   - **CNAME** `www` → `cname.vercel-dns.com`
3. HTTPS is issued automatically once DNS propagates

Update the site URL in:

- `src/content/links.ts` (`siteUrl`)
- `src/app/layout.tsx` (metadata is built from `links.siteUrl` via `siteUrl` import)

## 4. Post-deploy checks

- `/` returns 200 and all sections render (`#about`, `#skills`, `#work`, `#coding`, `#experience`, `#achievements`, `#contact`)
- `/llms.txt` returns 200 with `text/plain`
- `/sitemap.xml` and `/robots.txt` return 200
- OpenGraph image renders at `/opengraph-image`
- ⌘K / Ctrl+K opens the command palette

## Notes

- No `vercel.json` needed — Next.js defaults are enough
- No databases, no API keys, no webhooks
