# ZTA Core Docs Site

Docusaurus site for <https://ztacore.io>. Canonical docs live in `../docs/`.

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

## Deploy

GitHub Actions workflow `.github/workflows/docs-site.yml` builds on push and deploys to
cloudflare Pages when these repo secrets are set:

-   `CLOUDFLARE_API_TOKEN`
-   `CLOUDFLARE_ACCOUNT_ID`
-   `CLOUDFLARE_PAGES_PROJECT` (cloudflare Pages project name)

Custom domain `ztacore.io` must be configured in cloudflare Pages.

## GitHub Pages fallback

`.github/workflows/docs-site-gh-pages.yml` builds and deploys to GitHub Pages at
`https://ztacore.github.io/ztacore-distro/`.

Enable GitHub Pages (Source: GitHub Actions) in repo settings to activate it.

For a custom base URL, set `SITE_URL` and `BASE_URL` when building.
