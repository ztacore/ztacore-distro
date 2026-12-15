# ZTA Core Docs Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Docusaurus docs site in `website/` that publishes existing `docs/` content and is deployable to Cloudflare Pages for `ztacore.io`.

**Architecture:** Docusaurus classic preset in `website/` with docs sourced from repo `docs/` via a sync script (`website/scripts/sync-docs.mjs`) that copies markdown into `website/docs/` before build (keeps `docs/` canonical). GitHub Actions builds on push and deploys to Cloudflare Pages when secrets exist.

**Tech Stack:** Docusaurus 3 (classic), React 18, Node 20, GitHub Actions, Cloudflare Pages.

**Spec:** user-approved direction in conversation (issue #110, URL `ztacore.io`, Docusaurus, Cloudflare Pages).

## Global Constraints
- Keep existing `docs/` as source of truth; do not rewrite doc content.
- Target URL `https://ztacore.io`, baseUrl `/`.
- Build must run without Cloudflare secrets; deploy step gated on secrets.
- No backend/auth.

## Review Focus
- Broken internal doc links/sidebar paths after sync -> build fails or missing pages.
- Cloudflare deploy step running without secrets -> workflow fails; must be conditional.
- Node/Docusaurus install not reproducible -> use pinned package.json + npm ci lockfile.

---

### Task 1: Scaffold Docusaurus site

**Files:**
- Create: `website/package.json`
- Create: `website/docusaurus.config.ts`
- Create: `website/sidebars.ts`
- Create: `website/src/pages/index.tsx`
- Create: `website/src/css/custom.css`
- Create: `website/static/img/.gitkeep`
- Create: `website/tsconfig.json`
- Create: `website/babel.config.js`

- [ ] **Step 1: Create package.json with Docusaurus deps/scripts**
- [ ] **Step 2: Create docusaurus.config.ts (title ZTA Core Distro, url ztacore.io, docs path docs, routeBasePath docs)**
- [ ] **Step 3: Create sidebars.ts mapping architecture/operations/development**
- [ ] **Step 4: Create landing page and minimal css**
- [ ] **Step 5: Run `npm install` in `website/` to generate lockfile (local) / ensure buildable**

### Task 2: Sync canonical docs into website

**Files:**
- Create: `website/scripts/sync-docs.mjs`
- Modify: `website/package.json` (prestart/prebuild sync)

- [ ] **Step 1: Write sync script to copy `../docs/**/*.md` into `website/docs/` (preserving structure) and generate category indexes if missing**
- [ ] **Step 2: Wire script into `npm run build`/`start`**
- [ ] **Step 3: Run `npm run build` and fix broken links/config**

### Task 3: CI / deploy workflow

**Files:**
- Create: `.github/workflows/docs-site.yml`
- Create: `website/README.md`

- [ ] **Step 1: Add build workflow (node 20, npm ci, npm run build)**
- [ ] **Step 2: Add Cloudflare Pages deploy step gated on secrets (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_PAGES_PROJECT`)**
- [ ] **Step 3: Add website README with local dev/deploy notes**
- [ ] **Step 4: Run local build verification**

### Task 4: Commit

- [ ] **Step 1: `git status` clean of unintended files**
- [ ] **Step 2: Commit docs site files**
