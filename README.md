<div align="center">

<img src=".github/assets/banner.svg" alt="MK Portfolio — A cinematic personal site with typed project catalogs and auto-generated case studies." width="100%">

<br>

<a href="https://mkportfolio-dun.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-a3e635?style=for-the-badge&logo=vercel&logoColor=black" alt="Live Demo"></a> <img src="https://img.shields.io/badge/Status%20·%20Live-22c55e?style=for-the-badge" alt="Status · Live">

<br>

<img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js"> <img src="https://img.shields.io/badge/React-087ea4?style=flat-square&logo=react&logoColor=white" alt="React"> <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"> <img src="https://img.shields.io/badge/Tailwind%20CSS-0E7490?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"> <img src="https://img.shields.io/badge/Framer%20Motion-7C3AED?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion"> <img src="https://img.shields.io/badge/Zod-3E67B1?style=flat-square&logo=zod&logoColor=white" alt="Zod">

<br><br>

<b>My personal portfolio — projects, services and case studies in one fast, animated Next.js site.</b>

<sub><a href="https://mkportfolio-dun.vercel.app"><b>Live demo</b></a> · <a href="#-features">Features</a> · <a href="#-screenshots">Screenshots</a> · <a href="#-tech-stack">Tech stack</a> · <a href="#-documentation">Docs</a></sub>

</div>

<br>

<table>
<tr>
<td align="center" width="25%"><h3>16</h3><sub>Next.js version</sub></td>
<td align="center" width="25%"><h3>SSG</h3><sub>Case-study routes</sub></td>
<td align="center" width="25%"><h3>100%</h3><sub>TypeScript</sub></td>
<td align="center" width="25%"><h3>Vercel</h3><sub>Hosting</sub></td>
</tr>
</table>

## 🧭 Overview

The portfolio is built around a **typed project catalog** (`src/data/projects.ts`). Every entry becomes its own statically generated case-study page at build time, so adding a project is a one-file change. The site pairs a video hero with smooth scrolling (Lenis), Framer Motion transitions and a validated contact form (React Hook Form + Zod + EmailJS).

## 📸 Screenshots

<table>
<tr>
<td width="78%" valign="top"><img src=".github/assets/screenshot-desktop.jpg" alt="MK Portfolio on desktop"></td>
<td width="22%" valign="top"><img src=".github/assets/screenshot-mobile.jpg" alt="MK Portfolio on mobile"></td>
</tr>
<tr><td align="center"><sub>Desktop</sub></td><td align="center"><sub>Mobile</sub></td></tr>
</table>

## ✨ Features

| | Feature | What it does |
|:-:|:--|:--|
| 🎬 | **Cinematic hero** | Full-bleed video background with layered typography and a clear call to action. |
| 🗂️ | **Typed project catalog** | One TypeScript data file drives the portfolio grid and every case-study page. |
| ⚡ | **Static case studies** | `/portfolio/[slug]` routes are pre-rendered at build time for instant loads. |
| 🌀 | **Smooth motion** | Lenis smooth scrolling and Framer Motion reveals across sections. |
| ✉️ | **Validated contact form** | React Hook Form + Zod validation, delivered through EmailJS — no backend needed. |
| 📱 | **Responsive** | Layouts adapt from small phones to wide desktop screens. |

## 🧰 Tech stack

<p>
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,vercel&theme=dark" alt="Tech stack icons">
</p>



<br>

<div align="center">

## 📚 Documentation

</div>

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

<br>

---

<div align="center">

<sub>Designed & built by <a href="https://github.com/Terminator-stack"><b>Mirsub Khan</b></a> · <a href="https://mkportfolio-dun.vercel.app">Portfolio</a> · <a href="https://mkportfolio-dun.vercel.app/contact">Hire me</a></sub>

<br>

<a href="#readme">⬆ Back to top</a>

</div>
