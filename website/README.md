# ZTA Core Docs Site

Docusaurus site. Primary URL: <https://ztacore.github.io/ztacore-distro/>
(fallback/custom domain: `https://ztacore.io` when purchased). Canonical docs live in `../docs/`.

## Local dev

```bash
cd website
npm ci
npm start
```

## Build

```bash
cd website
npm run build
npm run serve
```

## Deploy (primary): GitHub Pages

`.github/workflows/docs-site-gh-pages.yml` builds and deploys to GitHub Pages at
`https://ztacore.github.io/ztacore-distro/`.

GitHub Pages is enabled for this repo (Source: GitHub Actions).

## Deploy (fallback): Cloudflare Pages / ztacore.io

`.github/workflows/docs-site.yml` builds for `https://ztacore.io` and deploys to
Cloudflare Pages when these repo secrets are set:

-   `CLOUDFLARE_API_TOKEN`
-   `CLOUDFLARE_ACCOUNT_ID`
-   `CLOUDFLARE_PAGES_PROJECT` (Cloudflare Pages project name)

Custom domain `ztacore.io` must be configured in Cloudflare Pages.

For a custom base URL, set `SITE_URL` and `BASE_URL` when building.
