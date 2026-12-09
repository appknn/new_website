# Rahul Krishna | Personal Portfolio

A personal portfolio showcasing my software and data projects, my experience as a software developer and laboratory analyst, and ways to get in touch.

**[Visit the live portfolio](https://appknn.github.io/new_website/)**

## Features

- A responsive, single-page layout with navigation to Experience, Projects, and Contact.
- Project listings generated from typed TypeScript data, with technology tags and links to the source repositories.
- A dark theme with layered CSS gradients that move with the page scroll. The gradients stay static in browsers without scroll-timeline support and for visitors who prefer reduced motion.

## Tech stack

| Area | Tools |
| --- | --- |
| Interface | React, TypeScript, HTML, CSS, React Icons |
| Development | Vite, npm, Oxlint |
| Deployment | GitHub Actions, GitHub Pages |

## Run locally

Use Node.js 24 to match the deployment environment.

```bash
git clone https://github.com/appknn/new_website.git
cd new_website
npm ci
npm run dev
```

Open the **Local** URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run Oxlint checks. |
| `npm run build` | Check TypeScript and generate the production site in `dist/`. |
| `npm run preview` | Serve the production build locally after building it. |

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Provides the HTML entry point and the element where React mounts. |
| `src/main.tsx` | Starts React and imports the stylesheet. |
| `src/App.tsx` | Renders the page, including experience, projects, and contact links. |
| `src/portfolio.ts` | Stores project descriptions, technology tags, and repository links. |
| `src/index.css` | Defines the layout, theme, and scroll effects. |
| `vite.config.ts` | Configures Vite and the site's deployment base path. |
| `.github/workflows/deploy.yml` | Builds the site and publishes the output to GitHub Pages. |

## Deployment

A push to `main` runs the GitHub Actions workflow. It installs the locked dependencies with `npm ci`, runs the production build, and publishes `dist/` to GitHub Pages. The Vite base path is `/new_website/` so the CSS and JavaScript load from the repository's Pages URL.

## Contact

[GitHub](https://github.com/appknn) · [LinkedIn](https://www.linkedin.com/in/rahul-krishna1401/)
