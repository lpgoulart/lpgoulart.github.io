# lpgoulart.github.io

Portfolio of Leonardo Goulart — an immersive, scroll-driven 3D journey from first steps in mechatronics to building real products.

**Live:** https://lpgoulart.github.io

## Stack

Next.js (static export) · TypeScript · Tailwind CSS · React Three Fiber + Drei · GSAP ScrollTrigger · Lenis · Motion

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Editing content

Everything shown on the site is data in `src/content/`:

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, headline, summary, socials, About facets |
| `journey.ts` | Education and experience timeline |
| `stack.ts` | Technologies and what they connect to |
| `projects.ts` | Featured projects and case-study content (`EDIT:` marks placeholders) |
| `lab.ts` | Creative Lab entries |

Screenshots for project devices live in `public/projects/`.

The narrative, camera path and colour tokens are in `src/lib/journey.ts`, `src/lib/chapters.ts` and `src/lib/tokens.ts`.

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the static export and publishes it to the `gh-pages` branch served by GitHub Pages.
