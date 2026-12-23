<<<<<<< HEAD
# Saundarya Jha — Developer Portfolio

A responsive personal developer portfolio built with React, Vite, semantic HTML, modern CSS and JavaScript. It includes a dark/light theme switcher, mobile navigation, smooth anchor navigation, project filters, responsive project previews, and accessible motion preferences.

## Requirements

- Node.js 18+ (Node.js 20+ recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The optimized production site is generated in `dist/`.

## Architecture

```text
saundarya-portfolio/
├── index.html            # Document shell, SEO metadata and font loading
├── favicon.svg           # Portfolio mark
├── package.json          # Scripts and dependencies
├── README.md
└── src/
    ├── main.jsx          # React app, portfolio content and interactions
    └── styles.css        # Design tokens, components and responsive styles
```

### Main implementation notes

- `PROFILE` in `src/main.jsx` is the single place to update public profile links and education metadata.
- `projects` controls the project cards and their technology tags. Add a real `github` URL when a project repository is public; cards without a URL intentionally do not show a fake link.
- `skillGroups` separates established foundations from skills currently in progress.
- Theme preference is persisted in `localStorage`.
- Project filters and mobile navigation are React state-driven.
- Scroll reveals use `IntersectionObserver`; reduced-motion preferences are respected.
- The GitHub contact action opens the real profile. Add email and LinkedIn URLs in `PROFILE` to show those links.

## Customize before publishing

1. Update `PROFILE` in `src/main.jsx` with verified email, LinkedIn and résumé URLs.
2. Add each project's real repository and deployed-demo URLs only after they exist.
3. Replace or extend the project descriptions to match the final versions of the projects.
4. Update the page title and description in `index.html` if your positioning changes.
5. Add a social preview image and update the Open Graph metadata if desired.

## Deploy

### Vercel

1. Push the project to a public GitHub repository.
2. In Vercel, import that repository.
3. Keep the framework preset as **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. Future pushes to the connected branch trigger deployments.

### Netlify

1. Import the GitHub repository in Netlify.
2. Build command: `npm run build`; publish directory: `dist`.
3. Deploy the site.

### GitHub Pages

For the simplest deployment, use Vercel or Netlify. GitHub Pages can also host Vite output, but needs a GitHub Actions workflow and the correct Vite `base` setting if deployed under a repository subpath.

## Accessibility and quality

Semantic sections and landmarks, visible focus styles, skip navigation, descriptive link labels, keyboard-operable controls, `aria-pressed`/`aria-expanded` state, reduced-motion support, responsive layouts, and SEO metadata are included. This is a static frontend portfolio; no backend or server-side contact processing is configured.
=======
# personal-developer-portfolio
My personal developer portfolio built with React
>>>>>>> d3a8a147a6b7fa08beed6ba31563209fa0ff85b4
