# Avadhut Dalvi — Developer Portfolio

Version 2 is a portable, responsive React portfolio built with Vite, GSAP and the Web Canvas API. It has no server, database, API keys or paid animation dependencies.

## Getting started

Requirements: Node.js 22 LTS (or another version compatible with Vite 7) and npm.

```sh
npm ci
npm run dev
```

Open the URL printed in the terminal. To verify the production version:

```sh
npm run build
npm run preview
```

## Project structure

- `src/main.jsx` — React composition, path selection, theme and reduced-motion preferences
- `src/data.js` — profile links and expertise content
- `src/components/` — navigation, hero, interactive skill constellation, project cards, journey, skill tabs, contact, Canvas background and motion hooks
- `src/pages/CaseStudies.jsx` — three detailed case studies and web résumé
- `src/style.css` — theme, layout, responsive styles and CSS motion
- `index.html`, `resume.html`, `projects/*/index.html` — static page entry points
- `vite.config.js` — multi-page production build
- `vercel.json` — Vercel framework/build/output settings
- `public/` — static assets

## Version 2 design and implementation

1. **Professional identity:** direct engineering-focused writing; backend and full-stack profile, education, research and projects. No retail internship or philosophical personality copy.
2. **Visual identity:** retain deep navy, subtle starfield, cyan/lavender light and glass-like panels; use the galaxy as an abstract visual metaphor, not a space-themed user interface.
3. **Signature interaction:** clickable constellation nodes with animated signal trails and a changing expertise detail panel; pointer-responsive depth, layered stars and restrained pulses.
4. **Scroll experience:** orchestrated entrances, project preview cues, scroll-triggered timeline trace, technology track, counters, and a subtle reading progress indicator.
5. **Engineering evidence:** case studies for CoastalGuard, EduSphere and Creator Commerce, plus links to the verified GitHub and LinkedIn profiles and Creator Commerce repository. A separate web résumé and contact links are included.
6. **Accessibility and performance:** semantic links and buttons, visible focus states, mobile layouts, reduced-motion setting and manual pause. Canvas loops stop when not visible or when the tab is hidden.
7. **Deployment:** static multi-page output, direct case-study links, lockfile and Vercel configuration. No proprietary hosting runtime required.

## Deploy on Vercel

1. Create a repository on GitHub, e.g. `avadhut-portfolio`.
2. Commit this source (do not commit `node_modules/`, `dist/` or secrets).
3. Import the repository at https://vercel.com/new.
4. Select the Vite preset, build command `npm run build`, output directory `dist`, and Node.js 22.
5. Deploy. Test the generated public URL, including case-study deep links and résumé.
6. Optionally connect a custom domain. Each subsequent push can trigger a new Vercel deployment.

## Before public release

- Confirm personal details, project status and all claims.
- Replace conceptual project visuals with authentic screenshots when available.
- Verify exact project repository URLs, LeetCode profile URL, and published research citation before adding them.
- Test on real phones, verify external links, check keyboard navigation and reduced motion.
- The résumé is a web view with browser print/save functionality, not a separately supplied PDF.
- No mock live GitHub metrics or external APIs are used.
