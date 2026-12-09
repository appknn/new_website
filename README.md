# Rahul Krishna | Personal Portfolio

A portfolio of software projects, data analysis, and work experience, built with React, TypeScript, CSS, and Vite.

[Live portfolio](https://appknn.github.io/new_website/)

## Local development

Use Node.js 24, which matches the GitHub Actions workflow.

```sh
npm ci
npm run dev
```

Run `npm run lint` to check the code or `npm run build` to create the production site in `dist`. Use `npm run preview` to check that build locally.

## Project structure

- `src/App.tsx` renders the navigation, experience, projects, and contact links.
- `src/portfolio.ts` stores project descriptions, technology tags, and repository links.
- `src/index.css` defines the layout, theme, and scroll-driven effects.

GitHub Actions builds and deploys the site to GitHub Pages when changes land on `main`.
