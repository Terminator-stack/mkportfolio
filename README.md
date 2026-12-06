# Developer Portfolio

My personal portfolio showcases selected projects, web development services, and ways to get in touch.

[View the live portfolio](https://mkportfolio-dun.vercel.app)

## Run locally

Use Node.js 22 LTS and npm.

```bash
git clone https://github.com/Terminator-stack/mkportfolio.git
cd mkportfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Keep any environment values for your own deployment in an ignored local file or in your hosting provider’s configuration.

## Project structure

- `src/app/` contains routes and layouts.
- `src/components/` contains shared UI components.
- `src/data/` contains portfolio data.
- `public/` contains static assets.

## Checks and production build

```bash
npm run lint
npm run build
npm start
```

The app uses Next.js, React, TypeScript, and Tailwind CSS. The live site is deployed on Vercel.
