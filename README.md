# Ticket Board — a job board for engineers

A job board where every listing is tracked like a support ticket: a ticket ID,
a status (`OPEN`/`CLOSED`), and a clear trail from posting to application.
Built with Next.js, styled with Tailwind CSS v4, and designed to be deployed
to Vercel with a GitHub Actions CI/CD pipeline.

**Live demo:** _add your Vercel URL here after deploying_
**Full feature documentation:** see [`DOCUMENTATION.md`](./DOCUMENTATION.md)

## Features at a glance

- Browse & search jobs with filters (category, location, type, remote-only)
- Job detail page with a full application form (client-side validation)
- Post a new role (employer flow)
- "My applications" — track every application you've submitted
- "My postings" — see applicants per role you've posted, open/close roles
- Save/bookmark jobs
- Fully responsive, keyboard-accessible, distinctive visual design

## Tech stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Fonts:** Fraunces (display), Inter (body), JetBrains Mono (metadata)
- **Data:** browser `localStorage` — no database or backend required for this demo
- **CI/CD:** GitHub Actions → Vercel

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deployment

This repo deploys to Vercel automatically via `.github/workflows/ci-cd.yml`
on every push to `main`. See [`DOCUMENTATION.md`](./DOCUMENTATION.md#cicd-pipeline)
for the required repository secrets and full pipeline explanation.

## Project structure

```
app/
  page.js                 Homepage — hero + browse/filter jobs
  jobs/[id]/page.js        Job detail + apply form
  post/page.js             Post a new role
  applications/page.js     Candidate: "my applications"
  dashboard/page.js        Employer: "my postings" + applicants
  layout.js, globals.css   Root layout, fonts, design tokens
components/                Header, Footer, JobCard, FilterBar, StatusChip, EmptyState
lib/
  seedJobs.js               Static seed data shown on first load
  store.js                  localStorage-backed data layer (jobs, applications, saved)
.github/workflows/ci-cd.yml CI (lint+build) and CD (deploy to Vercel)
```
