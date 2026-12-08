# Portfolio — "Digital Ghost / Chrome Static"

Single-page portfolio built with Next.js (App Router, JavaScript), Tailwind CSS v3, Lenis and lucide-react.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
npm start        # serve the production build
```

## Edit content

All text, links, projects and skills are in `data/portfolio.js`.
Colours, fonts, type sizes and animations are in `tailwind.config.js`.

## Files to add

| What | Where |
| --- | --- |
| Resume | `public/resume.pdf` (the **Download resume** button 404s until it exists) |
| Portrait | `public/me.jpg`; adjust `about.portrait.position` if you change it |
| Project screenshots (2:1) | `public/`, set `image` for each project |
| Hover images (2:1) | `public/`, set `wireframe` for each project |
| Live links | `href` in `projects.items` (`"#"` shows "coming soon") |

Current screenshots: `KE1/KE2`, `DX1/DX2`, `SW1/SW2`, `KW1/KW2` (`.png`; 1 is shown, 2 appears on hover).

The portrait is shown in black and white. Adjust the skill callouts with `about.nodes` (x/y are percentages).

## Deploy to Vercel

1. Push the repository to GitHub.
2. On vercel.com choose **Add New → Project** and import it.
3. If the app is in a subfolder of the repository, set **Root Directory** to `portfolio`.
4. Deploy. No environment variables are required.

With a custom domain, set `NEXT_PUBLIC_SITE_URL=https://your-domain` so Open Graph and canonical URLs use it.

Or from this folder: `npx vercel`.

## Effects

Visitors with "reduce motion" enabled, or who tick **Reduce effects**, get plain fades: no boot screen,
glitch, parallax, smooth scroll or custom cursor. Touch devices drop the cursor, parallax, tilt and
smooth scroll.
