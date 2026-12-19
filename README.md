# Geetika Mehta — Portfolio

Personal portfolio website for **Geetika Mehta** (GenAI Engineer · Pune, India).

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4 + lucide-react**.

## Features

- Single-page portfolio: Hero, About, Skills, Featured Projects, Coding & DSA, Experience & Education, Achievements, Contact
- **Interactive Mini Prompt Lab** inside the AI-prompt-optimizer project — step through Raw → Analysis → Evaluation → Refined with an SSE-style streaming reveal (pre-authored output, zero API calls)
- **⌘K / Ctrl+K Command Palette** — instant client-side search + grounded Quick Ask answers sourced strictly from `src/content/*`
- **Human / YAML toggle** on the About card
- **`/llms.txt`** agent-ready Markdown summary + **Copy as Markdown** button in the footer
- SEO: metadata, OpenGraph image, `sitemap.xml`, `robots.txt`
- Zero environment variables, zero runtime LLM cost

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Typecheck |

## Structure

```
src/
├── app/            # layout, page, globals.css, sitemap, robots, opengraph-image, llms.txt/route.ts
├── components/
│   ├── layout/     # Header, Footer, CommandPalette
│   ├── sections/   # Hero, About, Skills, Projects, PromptLab, Coding, Experience, Achievements, Contact
│   └── ui/         # Button, Card, Tag, Stat, SectionHeading, Reveal, CopyMarkdownButton, icons
├── content/        # ALL copy — profile, projects, skills, experience, achievements, coding, nav, links, promptLab, quickAsk
├── lib/            # cn() helper, toMarkdown serializer
└── types/          # shared TypeScript types
```

**Convention:** all site copy lives in `src/content/*`. Components never hardcode facts.

## Environment

No environment variables required — see `.env.example`.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md).
