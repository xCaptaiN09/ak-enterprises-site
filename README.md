<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./public/ak-mark.svg">
  <img src="./public/ak-mark-dark.svg" width="72" alt="">
</picture>

# AK Enterprises

Website and product catalogue for AK Enterprises, a family-run shop in Chelavoor, Kozhikode, Kerala. The shop sells vehicle batteries, inverters and lithium backup systems, rooftop solar kits, bike tyres, and engine oil.

## What the site covers

- Product categories and brands, with WhatsApp links for stock and price enquiries.
- In-store battery testing and tyre fitting, plus on-site inverter and solar installation.
- Shop hours and live open or closed status in Indian Standard Time, with a call link and directions.

Built with React, TypeScript, and Vite. Lenis provides smooth desktop scrolling, and the site respects reduced-motion preferences.

## Run locally

Use Node.js 24 and npm.

```sh
git clone https://github.com/xCaptaiN09/ak-enterprises-site.git
cd ak-enterprises-site
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). Run `npm run lint` to check the code and `npm run build` to create the production files in `dist/`. Use `npm run preview` to serve that build locally.

## Deploy to Vercel

Import `xCaptaiN09/ak-enterprises-site` as a Git project and use these settings. [Vercel’s Vite guide](https://vercel.com/docs/frameworks/frontend/vite)

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | Vite |
| Root directory | Repository root |
| Node.js version | 24.x |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None |

## Project files

| Path | Contents |
| --- | --- |
| [`src/shop.ts`](src/shop.ts) | Catalogue, services, brands, contact links, and opening-status logic |
| [`src/App.tsx`](src/App.tsx) | Page sections and displayed shop hours |
| [`src/index.css`](src/index.css) | Layout, typography, and responsive styles |
| [`src/motion.ts`](src/motion.ts) | Scroll and reveal effects |
| [`public/images/`](public/images/) | Product and service images |

The previous site is available on the [`legacy` branch](https://github.com/xCaptaiN09/ak-enterprises-site/tree/legacy).

## License

[MIT](LICENSE)
