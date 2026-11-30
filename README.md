# Court Reserve

Landing page for a tennis club, built with React and Vite.

## Features

- Responsive layout from mobile to wide desktop
- Scroll-driven animations with [Motion](https://motion.dev): parallax hero, staggered reveals, word-by-word text highlight and animated counters
- Sticky navigation that tracks the active section
- Interactive services accordion with image crossfade
- Infinite testimonials marquee
- Respects `prefers-reduced-motion`

## Tech stack

- React 19
- Vite
- Motion
- CSS Modules
- Oxlint and Prettier

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the dev server             |
| `npm run build`   | Build for production to `dist/`  |
| `npm run preview` | Preview the production build     |
| `npm run lint`    | Lint the project with Oxlint     |
| `npm run format`  | Format the project with Prettier |

## Project structure

```
src/
├── assets/images/     Photos used across the page
├── components/
│   ├── icons/         SVG icon components
│   ├── layout/        Navbar and Footer
│   └── ui/            Reusable building blocks (Button, Tag, Reveal, CountUp…)
├── data/              Page content (services, coaches, events…)
├── hooks/             Custom React hooks
├── lib/               Motion presets and helpers
├── sections/          One folder per page section
├── styles/            Global styles and design tokens
├── App.jsx
└── main.jsx
```

## Credits

Photos from [Unsplash](https://unsplash.com).
