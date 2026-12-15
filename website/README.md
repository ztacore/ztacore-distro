# ZTA Core Docs Site

Docusaurus site for https://ztacore.io. Canonical docs live in `../docs/`.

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

GitHub Actions workflow `.github/workflows/docs-site.yml` builds on push and deploys to Cloudflare Pages when these repo secrets are set:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_PAGES_PROJECT` (Cloudflare Pages project name)

Custom domain `ztacore.io` must be configured in Cloudflare Pages.
