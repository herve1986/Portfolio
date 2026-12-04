# Hervé Vandendrisse — Portfolio

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

Personal portfolio of **Hervé Vandendrisse**,full stack developer.
It presents my skills, my career path and my projects — and lets visitors **test my APIs live** directly from the page.

🌐 **Live site: [hervevandendrisse.com](https://hervevandendrisse.com)**
🇫🇷 / 🇬🇧 The site is available in **French and English**.

---

## Table of contents

- [Goal of the project](#goal-of-the-project)
- [Features](#features)
- [The API playground](#the-api-playground)
- [Projects showcased](#projects-showcased)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Environment variables](#environment-variables)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Deployment](#deployment)
- [Customising the content](#customising-the-content)
- [Analytics and contact form](#analytics-and-contact-form)
- [Possible improvements](#possible-improvements)
- [Author](#author)
- [License](#license)

---

## Goal of the project

A CV lists technologies; a portfolio should **prove** them.
This site was built to:

1. **Introduce me** (profile, stack, career path) in a clean, memorable one-page design.
2. **Show real work** with screenshots, tech used, and each project's database schema.
3. **Demonstrate backend skills**: instead of only describing my APIs, the *Playground* lets recruiters call them and inspect the real HTTP responses.
4. Make it easy to **get in touch** (contact form) and to **download my CV** and recommendation letter.

---

## Features

| Section | Description |
|---|---|
| **Hero** | Introduction banner: *"I develop what you see. I understand how it works."* |
| **About** | Profile, approach and goals. |
| **Technologies** | Skills grouped by category: languages, databases, infrastructure, tools. |
| **Projects** | Project cards with screenshot carousel, tech tags and an expandable **API playground**. |
| **Journey** | Timeline of professional experience and studies. |
| **Contact** | Contact form sending an email via EmailJS (no custom backend needed). |

Also included:

- 🌍 **FR / EN language switch** in the navbar (French by default)
- 📄 **Download buttons** for the CV and a recommendation letter
- 🧭 Navbar with **active-section highlighting** while scrolling
- 🌑 Dark theme with subtle grain texture and ambient lighting
- 📱 Responsive layout

---

## The API playground

Each project card can expose a **Playground**: a mini API client with an endpoint list, a request form, a response console (status code, response time, JSON body) and a **database schema panel** (tables, primary keys, relations).

| Project | Endpoints in the playground | Mode |
|---|---|---|
| **Hub** | `POST /api/hub/applications` · `GET /api/hub/{applicationId}` | 🧪 Simulated in the browser with mock data |
| **Expense Report** | `GET /api/expenses` · `PUT /api/expenses/{expenseId}` | 🧪 Simulated in the browser with mock data |
| **Bumblebees** | `GET /groups/` · `GET /concerts/` | 🌐 **Live** calls to the deployed API |
| **Warhammer Proxy Tactical** | `GET /api/Armies` · `GET /api/Universes` | 🌐 **Live** calls to the deployed API |

- The simulated playgrounds reproduce the behaviour of the real API (validation, `400` / `404` / `409` / `422` errors, ID generation, state kept while the page stays open) so the response console feels like the real thing. Nothing is sent over the network and nothing is persisted.
- The live playgrounds call the real APIs. If a server has been idle, the **first request can be slower** while it wakes up — the console shows a loading message in the meantime.

---

## Projects showcased

| # | Project | Description | Tech |
|---|---|---|---|
| 001 | **Hub** | Company portal for application management | C#, React, SQL Server |
| 002 | **Expense Report** | Expense report management for business travel | C#, React, SQL Server |
| 003 | **Bumblebees** | Showcase website for a rock band: concerts, repertoire, gallery, admin area | Python, FastAPI, React, SQLite (Turso) |
| 004 | **Warhammer Proxy Tactical** | 3D-printing file management for Warhammer miniatures | C#, React, Docker, PostgreSQL |

---

## Tech stack

- **[React 19](https://react.dev/)** + **[TypeScript](https://www.typescriptlang.org/)**
- **[Vite](https://vite.dev/)** — dev server and bundler
- **[Tailwind CSS 4](https://tailwindcss.com/)** (via `@tailwindcss/vite`)
- **[Lucide](https://lucide.dev/)** — icons
- **[EmailJS](https://www.emailjs.com/)** — contact form emails
- **[Umami](https://umami.is/)** — website analytics
- Fonts (Google Fonts): **Syne**, **Space Grotesk**, **JetBrains Mono**
- Hosting: **[Vercel](https://vercel.com/)**
- Internationalisation: lightweight custom solution (React Context + two translation files, no external library)

---

## Architecture

```mermaid
flowchart LR
    V([Visitor]) -->|HTTPS| FE[Portfolio SPA<br/>React + Vite<br/><b>Vercel</b>]
    FE -->|live playground<br/>GET /groups/, /concerts/| BB[Bumblebees API<br/>FastAPI]
    FE -->|live playground<br/>GET /api/Armies, /api/Universes| PT[Proxy Tactical API<br/>C# / .NET]
    FE -.->|simulated, in-browser<br/>mock data| M[Hub and Expense playgrounds]
    FE -.->|contact form| EJS[EmailJS]
    FE -.->|page views| UM[Umami Cloud]
```

The portfolio is a **static single-page application**: there is no server of its own. Everything dynamic (live playgrounds, email, analytics) goes through external services.

---

## Project structure

```
Portfolio/
├── index.html                    # HTML entry, fonts, analytics script
├── public/
│   ├── images/                   # Project screenshots
│   ├── CV_Herve_Vandendrisse.pdf
│   └── Lettre_de_recommandation.pdf
├── src/
│   ├── main.tsx                  # App entry (LanguageProvider)
│   ├── App.tsx                   # Page layout + active-section tracking
│   ├── index.css                 # Tailwind, fonts, grain texture
│   ├── context/
│   │   └── LanguageContext.tsx   # FR/EN state and `t` translation object
│   ├── translations/
│   │   ├── fr.ts                 # French texts (source of truth for keys)
│   │   └── eng.ts                # English texts
│   ├── data/
│   │   ├── project.tsx           # Projects: texts, tech, images, endpoints, schema
│   │   └── mocks/                # Mock data for simulated playgrounds
│   ├── types/project.tsx         # Project / playground TypeScript types
│   └── components/
│       ├── Navbar · HeroSection · AboutSection
│       ├── TechnologySection · ProjectsSection · TrajectorySection
│       ├── ContactSection · ProjectCarousel · ProjectDetails · Square
│       ├── config/api.ts         # API base URLs from env variables
│       ├── hooks/                # One playground hook per project
│       └── playground/           # EndpointList, ResponseConsole, SchemaPanel, forms/
├── vercel.json                   # SPA rewrite
├── vite.config.ts
└── package.json
```

---

## Environment variables

Vite only exposes variables prefixed with `VITE_` to the browser — **never put a secret in them**.

| Variable | Used for | Example |
|---|---|---|
| `VITE_BUMBLEBEES_API_URL` | Base URL of the Bumblebees API (`/groups/`, `/concerts/`) | `https://your-bumblebees-api.onrender.com` |
| `VITE_API_URL` | Base URL of the Warhammer Proxy Tactical API (`/api/Armies`, `/api/Universes`) | `https://your-proxy-tactical-api.example.com` |

Use base URLs **without a trailing slash**. If a variable is missing, the matching live playground shows *"Unable to contact the server"*; the rest of the site keeps working.

Create a `.env.local` file at the root for local development (it is git-ignored):

```env
VITE_BUMBLEBEES_API_URL=http://localhost:8000
VITE_API_URL=http://localhost:5000
```

---

## Getting started

### Prerequisites

- **Node.js** 20 or later
- **npm**

### Installation and development

```bash
git clone https://github.com/herve1986/Portfolio.git
cd Portfolio
npm install
npm run dev
```

The site runs at <http://localhost:3000>.
Without the environment variables above, the site works fully except the two live API playgrounds.

### Production build

```bash
npm run build      # outputs the static site to dist/
npm run preview    # serves the build locally
```

---

## Available scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Vite dev server (port 3000) |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Type-check with TypeScript (`tsc --noEmit`) |

---

## Deployment

The site is deployed on **Vercel** (free Hobby plan) from this GitHub repository.

1. Import the repository on [vercel.com](https://vercel.com/).
2. Framework preset: **Vite** — build command `npm run build`, output directory `dist`.
3. Add the two environment variables (`VITE_BUMBLEBEES_API_URL`, `VITE_API_URL`) in **Project → Settings → Environment Variables**, then redeploy.
4. Make sure each API allows the portfolio's domain in its **CORS** configuration (`https://hervevandendrisse.com` and the `*.vercel.app` preview URL).

[`vercel.json`](vercel.json) rewrites every route to `index.html`. Every push to the main branch triggers a new deployment.

---

## Customising the content

**Texts and languages** — Every text lives in [`src/translations/fr.ts`](src/translations/fr.ts) and [`src/translations/eng.ts`](src/translations/eng.ts). The English file must contain **the same keys** as the French one (the `t` object is typed from `fr.ts`). Adding a language means adding a file, extending the `Language` type in `LanguageContext.tsx` and adding a button in the navbar.

**Adding a project** — Add an entry to [`src/data/project.tsx`](src/data/project.tsx) (bilingual title, subtitle and description, tech tags, images) and drop the screenshots in `public/images/`. The optional `playground` field describes endpoints, body fields, tables and relations: the schema panel is generated from it. A project without a playground simply shows a *"Playground coming soon"* notice.

**Adding a playground endpoint** — Declare it in the project's `playground.endpoints`, then add the matching handler in `src/components/hooks/` (mock or real `fetch`) and a form in `src/components/playground/forms/` if it takes parameters.

**CV and recommendation letter** — Replace the PDFs in `public/` (keep the file names, or update the links in `Square.tsx`).

---

## Analytics and contact form

- **Analytics:** [Umami Cloud](https://umami.is/) is loaded from `index.html` to count page views.
- **Contact form:** messages are sent with [EmailJS](https://www.emailjs.com/) straight from the browser. The EmailJS identifiers are public by design; restrict the allowed domains in the EmailJS dashboard to prevent abuse.

---

## Possible improvements

- Move the EmailJS identifiers into `VITE_` environment variables.
- Turn the two simulated playgrounds into live ones if the corresponding APIs become publicly available.
- Add write operations (create / update) to the live playgrounds with a safe, resettable sandbox.
- Automated tests and a CI workflow (type-check + build on every push).
- Per-language `<title>` / meta description and Open Graph tags for better link previews.

---

## Author

**Hervé Vandendrisse** — junior full stack developer
🌐 [hervevandendrisse.com](https://hervevandendrisse.com) · 🐙 [github.com/herve1986](https://github.com/herve1986)

---

## License

© Hervé Vandendrisse. All rights reserved, unless a `LICENSE` file states otherwise.
The CV, recommendation letter, photos and project screenshots are personal content and may not be reused.
