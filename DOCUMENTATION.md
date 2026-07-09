# Ticket Board — Feature Documentation

This document describes every feature of the Ticket Board job board, how it
works internally, and how the CI/CD pipeline deploys it. It was drafted with
AI assistance (Claude) and reviewed against the actual codebase.

---

## 1. Design concept

Ticket Board treats every job posting like an issue-tracker ticket:

- Each job gets a **ticket ID** (`#JOB-014`) instead of a generic listing number.
- Each job has a **status chip**: `OPEN` (accepting applications) or `CLOSED`.
- The visual language — monospace metadata, status chips, "filed" dates —
  is intentionally borrowed from developer tools (Jira/GitHub Issues), since
  the target audience is engineers.

Design tokens:

| Token | Value | Use |
|---|---|---|
| Ink | `#0F172A` | Primary text, buttons |
| Paper | `#F7F7F2` | Page background |
| Slate | `#475569` | Secondary text |
| Amber | `#F5A524` | Save/bookmark accent |
| Teal | `#0EA5A0` | Primary interactive accent |
| Border | `#E2E4DC` | Hairlines, card borders |

Typefaces: **Fraunces** (display headings), **Inter** (body text),
**JetBrains Mono** (ticket IDs, tags, form labels, buttons).

---

## 2. Feature: Browse & search jobs (`/`)

The homepage lists every job — seeded jobs plus anything posted locally —
and lets the user narrow the list without a page reload.

- **Free-text search** — matches against job title, company, and tags.
- **Category filter** — Backend, Frontend, Full-Stack, DevOps, QA, Data, Mobile.
- **Location filter** — dynamically built from the jobs currently in the list.
- **Employment type filter** — Full-time / Contract / Internship (toggle chips).
- **Remote-only checkbox** — restricts results to fully remote roles.
- **Clear filters** — resets all of the above in one click.
- Result count updates live ("`N` tickets matched").
- Empty state with guidance when no jobs match the current filters.

All filtering happens client-side against the in-memory job list — no network
round-trip, so results update instantly as the user types or toggles a filter.

---

## 3. Feature: Job detail page (`/jobs/[id]`)

Each job has its own page showing:

- Ticket ID, filed date, title, company, location, employment type.
- Status chip (`OPEN`/`CLOSED`) and a `Remote` chip when applicable.
- Formatted salary range (e.g. `₹8L–14L / yr`).
- Full description and a bulleted list of requirements.
- A **Save** toggle (☆ / ★) to bookmark the role.

If the job ID in the URL doesn't exist (e.g. a stale or malformed link), the
page shows a "ticket doesn't exist" empty state with a link back to Browse,
instead of crashing.

### Applying to a job

- Shown only when the job's status is `OPEN`.
- Fields: full name, email, resume link (URL), and an optional note.
- **Client-side validation**: name required, email must match a basic
  email pattern, resume link required. Errors are shown inline per field.
- **Duplicate-application guard**: if the same email has already applied to
  this job, the form is replaced with a notice instead of allowing a second
  submission.
- On success, the applicant sees a confirmation message and a link to
  **My applications** to track status.

---

## 4. Feature: Post a role (`/post`)

A form for employers to publish a new job:

- Required: title, company, location, description.
- Optional: salary range (min/max), tags (comma-separated), requirements
  (one per line), work mode (On-site/Hybrid/Remote), employment type, category.
- Validates that max salary isn't lower than min salary.
- On submit, the job is assigned the next sequential ticket ID (e.g. if the
  highest existing ticket is `JOB-041`, the new one becomes `JOB-042`),
  today's date as "filed" date, and status `OPEN`.
- The new job appears immediately in **Browse** and in **My postings** —
  no refresh needed, since both read from the same local data layer.

---

## 5. Feature: My applications (`/applications`)

A candidate-facing dashboard listing every application submitted from the
current browser, most recent first:

- Job title (links back to the job), company, applied date and email used.
- A status chip: `SUBMITTED`, `REVIEWED`, `SHORTLISTED`, or `REJECTED`.
  (New applications start as `SUBMITTED`; status can be advanced by an
  employer in a future iteration — see Section 8.)
- Empty state with a link to Browse when no applications exist yet.

---

## 6. Feature: My postings (`/dashboard`)

An employer-facing dashboard listing every role posted from the current
browser:

- Ticket ID, status chip, title, company, and a live applicant count.
- **View/Hide** — expands a roster of applicants for that role, each with
  name, email, and a link to their submitted resume.
- **Close role / Reopen** — toggles a job between `OPEN` and `CLOSED`.
  A closed job stops accepting new applications on its detail page.
- Empty state with a link to Post a role when nothing has been posted yet.

---

## 7. Feature: Save / bookmark jobs

Available from both the job card (Browse grid) and the job detail page.
Toggling save/unsave is instant and persists across sessions (see storage
model below). There is a dedicated star indicator (★ saved / ☆ not saved)
with proper `aria-pressed` state for screen readers.

---

## 8. Data & storage model

This app ships **without a backend database**, by design, to keep the
Vercel deployment purely static/serverless with zero configuration:

- **Seed jobs** (`lib/seedJobs.js`) — a static set of realistic listings so
  the board isn't empty on first visit. Shipped with the app; identical for
  every visitor.
- **User-generated data** (jobs posted, applications submitted, saved jobs) —
  stored in the browser's `localStorage` via `lib/store.js`. This means:
  - Data persists across reloads and browser sessions on the *same device
    and browser*.
  - Data is **not shared** between different visitors or devices — this is
    a deliberate trade-off for a zero-infrastructure demo, not a bug.
  - Employer "Close role" / applicant status changes only affect locally
    posted jobs, since seed jobs are read-only by design.

**Path to a real backend:** swap `lib/store.js`'s read/write functions for
API calls to a database (e.g. Postgres via Vercel Postgres, or any REST/GraphQL
API) and this becomes a fully multi-user product without touching any UI code
— every component already goes through this one data-access layer.

---

## 9. Accessibility & responsiveness

- Semantic HTML (`<nav>`, `<main>`, `<footer>`, proper `<label htmlFor>` pairs).
- Visible focus rings (`:focus-visible`) tuned to the teal accent color.
- `prefers-reduced-motion` respected (smooth-scroll and transitions disabled).
- Save buttons use `aria-pressed` and `aria-label` for their toggle state.
- Fully responsive from mobile (375px) up: the filter sidebar collapses above
  the job grid on mobile, and the nav becomes a horizontally scrollable strip.

---

## 10. CI/CD pipeline

Defined in `.github/workflows/ci-cd.yml`, with two jobs:

### `ci` (runs on every push and every pull request to `main`)
1. Checks out the code.
2. Sets up Node 20 with npm cache.
3. `npm ci` — clean, reproducible install from `package-lock.json`.
4. `npm run lint` — ESLint (Next.js core-web-vitals rules).
5. `npm run build` — production build; fails the job on any build error.

### `deploy` (runs only on push to `main`, only if `ci` passes)
1. Installs the Vercel CLI.
2. `vercel pull` — fetches the linked project's settings using `VERCEL_TOKEN`.
3. `vercel build --prod` — builds the project the same way Vercel would.
4. `vercel deploy --prebuilt --prod` — deploys the prebuilt output to
   production and prints the resulting URL to the job's log and summary.

This means: **every pull request is linted and built automatically**, and
**every merge to `main` redeploys production**, without relying on Vercel's
own git integration — the pipeline is fully owned by this repository.

Required GitHub repository secrets (Settings → Secrets and variables →
Actions):

| Secret | Where to get it |
|---|---|
| `VERCEL_TOKEN` | Vercel → Account Settings → Tokens |
| `VERCEL_ORG_ID` | `.vercel/project.json` after running `vercel link` locally, or Vercel → Project Settings |
| `VERCEL_PROJECT_ID` | Same as above |

(`VERCEL_ORG_ID` / `VERCEL_PROJECT_ID` are consumed automatically by `vercel pull`
once the project has been linked once; see the setup steps in the main README
or the submission instructions provided alongside this repo.)

---

## 11. Known trade-offs (by design, for this assessment)

- No real authentication — "my applications" / "my postings" are scoped to
  the browser via `localStorage`, not a logged-in account.
- No email notifications on application submission.
- Seed jobs can't be edited or closed (only user-posted jobs can), since they
  represent shared, read-only demo content.

These are the natural next steps if this were taken from a demo to a
production product, and are called out explicitly rather than hidden.
