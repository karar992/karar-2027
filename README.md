# JAMEELA 2027

A mobile-first Arabic RTL New Year surprise experience built with React, TypeScript, Vite, Framer Motion and Lucide.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Customize

Edit `src/config.ts` to change the recipient name, YouTube video ID/URL, the full letter, and the three surprise cards.

## Deploy

- **Cloudflare Pages:** connect the repository; build command `npm run build`; output directory `dist`.
- **Netlify:** connect the repository; build command `npm run build`; publish directory `dist`.

No backend or secret API keys are required. YouTube playback begins after the first user interaction and remains subject to YouTube/browser restrictions.
