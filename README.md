# Portfolio-Website

Harsh Kewalramani’s personal portfolio, built with Next.js, React and TypeScript.

## Local development

Use Node.js 26 LTS (26.15.1 or later in the 26.x line) and npm 12.2.3.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Build and verify

```sh
npm run lint
npm run build
```

The build generates third-party notices, exports the static site to `out/` and checks the exported files against the reviewed inventory. Serve only `out/` for static hosting.

Set `SITE_URL` to the full public address, for example `SITE_URL=https://example.com npm run build`, to add the canonical link and social preview image. Without it, both are left out.

The main page is in `app/page.tsx`. See [asset review](ASSETS.md) before changing public files or dependencies.
