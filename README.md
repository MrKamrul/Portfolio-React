# Kamrul Hasan — Portfolio (React, multipage)

A multipage React portfolio built with Vite + React Router, split into two clear tracks:

- **Backend & AI Engineering** — Java, Spring Boot, Python/ML, plus university projects
- **WordPress & Web Development** — client sites shipped through Road Coderr

## Pages / routes

| Route                 | Page                                            |
|------------------------|--------------------------------------------------|
| `/`                    | Home — hero, request-lifecycle pipeline, split hub, featured work |
| `/about`                | Bio, stats, full experience/education timeline  |
| `/projects`             | Projects hub — links into the two showcases     |
| `/projects/backend`     | Backend & AI Engineering showcase               |
| `/projects/wordpress`   | WordPress & Web Development showcase            |
| `/skills`                | Side-by-side skill breakdown (backend vs WordPress) |
| `/contact`               | Contact links + a client-side contact form      |

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
```

Build for production:

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

## Customize your content

Everything text-based lives in `src/data/`, so you don't need to touch components to update
content:

- `src/data/profile.js` — name, tagline, email, GitHub/LinkedIn/Fiverr links
- `src/data/experience.js` — timeline entries + headline stats
- `src/data/projects.js` — `backendProjects`, `wordpressProjects` (add/edit/remove project objects)
- `src/data/skills.js` — skill groups and proficiency levels for both tracks

### Add your photos and project screenshots

Drop image files into `public/images/` using the filenames referenced in `src/data/projects.js`
and `src/pages/Home.jsx` (e.g. `profile.jpg`, `springboot-ml.jpg`, `pro88.jpg`...). See
`public/images/README.txt` for the full list. If a file is missing, the site automatically
falls back to a colored emoji tile — nothing breaks.

### Contact form

The contact form currently opens the visitor's email client via a `mailto:` link (no backend
required, works out of the box). To wire it to a real inbox without a server, swap the
`handleSubmit` logic in `src/pages/Contact.jsx` for a service like
[Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com/) — both work from a
static site with just an API key.

## Deploy

### GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
2. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output
   directory `dist` (also auto-detected).
3. Deploy. `vercel.json` is already included so that page refreshes on routes like
   `/projects/backend` work correctly (client-side routing rewrite).

## Tech stack

- React 18 + Vite 5
- React Router 6 (client-side multipage routing)
- Plain CSS with design tokens (no framework) — see `src/index.css`
