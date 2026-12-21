# bryantcook.com

[![Checks](https://github.com/Bryant-Cook/Bryant-Cook-Portfolio/actions/workflows/checks.yml/badge.svg)](https://github.com/Bryant-Cook/Bryant-Cook-Portfolio/actions/workflows/checks.yml)

![The bryantcook.com home page](docs/screenshot.png)

The portfolio site for Bryant Cook. It is a static Astro site.

## Edit the content

All page copy is in `src/data/site.js`. Change the text there, then build.

## Commands

| Command | Result |
|---|---|
| `npm install` | Installs the dependencies. |
| `npm run dev` | Starts a local server at http://localhost:4321 that reloads on save. |
| `npm run build` | Writes the finished site to `dist/`. |
| `npm run preview` | Serves `dist/` at http://localhost:4321. |
| `npm run deploy` | Builds the site and publishes `dist/` to bryantcook.com on Cloudflare Workers. Needs `CLOUDFLARE_API_KEY`, `CLOUDFLARE_EMAIL`, and `CLOUDFLARE_ACCOUNT_ID`. |
| `npm run resume` | Builds the site and prints `public/Bryant-Cook-Resume.pdf` with Chrome. Run it after any change to the resume data. |

## Hosting

The site is static assets on Cloudflare Workers (`wrangler.jsonc`), with no Worker code. It is public and open to search engines: `public/robots.txt` points to `public/sitemap.xml`. Update the sitemap date when the page changes. Cloudflare redirect rules send www.bryantcook.com and bryantcookdesign.com (the old portfolio) to the bare domain. `public/_headers` sets caching and security headers. Do not let Wrangler auto-configure the project: it adds a server adapter that this static site does not need.

## Rules

- Styles are SCSS partials in `src/styles/partials/`. Colors for both modes are in `_variables.scss`.
- The `.dark-theme` class on `<body>` controls dark mode. Do not add a separate dark mode with a media query.
- Do not use inline styles.
- The email address is never in the HTML. `EmailReveal.astro` stores it reversed and shows it after a click.
- After each change, run Lighthouse on mobile and desktop. All four scores must stay at 100.
