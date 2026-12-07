# Divya Sree Gedela · Developer Portfolio

Personal portfolio of **Divya Sree Gedela**, a Java, backend and full stack developer from Hyderabad, India.

A dark, animated single-page site with glass surfaces, gradient backgrounds, a loading transition, scroll-triggered reveals, magnetic buttons, 3D card tilt and a custom cursor. It works on phones, tablets and desktops, and turns animation off for visitors who choose reduced motion.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS v4 (through `@tailwindcss/vite`) |
| Animation | Framer Motion (the `motion` package) |
| Icons | Lucide React |
| Hosting | Vercel |

Tailwind CSS v4 is configured in CSS (`src/styles/index.css`, inside `@theme`), so the project has no `tailwind.config.ts` or `postcss.config.js`.

## Project structure

```
divya-portfolio/
├── public/
│   ├── Divya_Sree_Gedela_Resume.pdf   # served at /Divya_Sree_Gedela_Resume.pdf for the download buttons
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── profile.jpg                # hero portrait
│   ├── components/
│   │   ├── layout/                    # Navbar, Footer, Loader (intro transition), ScrollProgress
│   │   ├── mockups/                   # SVG illustrations for each project card
│   │   ├── sections/                  # Hero, About, Skills, Projects, Experience, Certifications, Education, Contact …
│   │   └── ui/                        # Reveal, Magnetic, Tilt, Cursor, Background, Typing, Section, buttons
│   ├── data/
│   │   └── portfolio.ts               # ALL site content: profile, skills, projects, roles, certifications
│   ├── hooks/
│   ├── pages/
│   │   └── Home.tsx                   # puts the sections together
│   ├── styles/
│   │   └── index.css                  # Tailwind import, theme colours and fonts, keyframes
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vercel.json
└── vite.config.ts
```

## Run it locally

You need Node.js 20 or newer.

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:5173
npm run build      # type-check and build for production into dist/
npm run preview    # serve the production build locally
npm run lint       # lint with oxlint
```

## Updating the content

Everything you see on the site comes from **`src/data/portfolio.ts`**. To add a project, a job or a certification, add an entry to the matching array there; the components pick it up automatically.

- **New project:** add an object to `projects`. A project only shows a **Live demo** button when it has a `demo` URL.
- **New project illustration:** add a component in `src/components/mockups/` and register it in `src/components/mockups/index.ts`.
- **New resume:** replace `public/Divya_Sree_Gedela_Resume.pdf`, keeping the same file name.
- **New photo:** replace `src/assets/profile.jpg`.

## Deploying to Vercel

The repository includes a `vercel.json`, so Vercel needs no manual settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Install command | `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |

**From the Vercel dashboard:** New Project → Import the `DiVYA1136/divya-portfolio` GitHub repository → Deploy. Every push to `main` then redeploys the site automatically.

**From the command line:**

```bash
npm i -g vercel
vercel login
vercel --prod
```

## Contact form

The site is static, so the contact form has no server behind it. On submit it checks the fields, then opens the visitor's email app with the message addressed to Divya and filled in. If no email app opens, a **Copy message** button appears.

## Contact

- Email: divyasreegedela99@gmail.com
- LinkedIn: [linkedin.com/in/divyasreegedela99](https://linkedin.com/in/divyasreegedela99)
- GitHub: [github.com/DiVYA1136](https://github.com/DiVYA1136)
