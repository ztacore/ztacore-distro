# Documentation Reader-Path Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the docs site around reader intents (Evaluating / Operating / Preparing evidence), add a consistent doc-page pattern, fix the broken Mermaid data-flows page, and improve visual presentation while preserving content/URLs and passing the strict build.

**Architecture:** Docusaurus 3.10.2 / React 18 / TypeScript / CSS Modules. The landing is restructured in place with new `ReaderPaths` and `TrustFlow` components. The doc-page pattern uses a minimal, non-forking swizzle/wrapper of `DocItem/Layout` plus a frontmatter-driven `DocPageBanner`. Mermaid uses `@docusaurus/theme-mermaid@3.10.2`. Canonical content stays in `../docs`; `website/docs` is generated/untracked via `website/scripts/sync-docs.mjs`. Existing Pages/Cloudflare docs-site workflows deploy the build.

**Tech Stack:** Docusaurus 3.10.2, React 18, TypeScript ~5.7, CSS Modules, @docusaurus/theme-mermaid 3.10.2, Node >=20.

**Spec:** `docs/superpowers/specs/2026-12-17-docs-design-redesign.md`

## Global Constraints

- Docusaurus 3.10.2 installed (package.json allows ^3.7.0); React 18; TypeScript ~5.7; Node >=20.
- Canonical docs: `../docs`. `website/docs` is generated and untracked via `website/scripts/sync-docs.mjs` (excludes `plans`, `examples`, `superpowers`). Run sync before build; do not hand-edit `website/docs`.
- `onBrokenLinks`/`onBrokenMarkdownLinks` are strict; the build must pass. Keep URLs, redirects, navbar/footer, and the sidebar section model; no content loss.
- Light/dark, mobile, accessibility (contrast, focus, reduced motion); keep the existing logo/favicon/social card and blue/navy/teal palette; extend tokens, don't replace.
- No heavy new client runtime; Mermaid loads/renders only where used; no new UI framework. Tone: direct/technical, no marketing fluff.

## Review Focus

1. A visitor who wants to operate but lands on the Evaluating path — test: Task 2 click/screenshot audit; the Operating card and primary path CTA must target operations/air-gap/FIPS, not architecture only.
2. A doc page without the new frontmatter — test: Task 3 build + render a page lacking the new fields; assert no empty banner/console error and TOC/content intact.
3. A Mermaid syntax/unsupported-feature case — test: Task 1 build + data-flows screenshot; assert six diagrams render as diagrams, not `<pre class="language-mermaid">` code, and the build stays green.
4. Narrow mobile viewport (~375px) — test: Tasks 2/4 screenshots; assert no horizontal overflow, cards stack, CTAs wrap.
5. Dark-mode contrast/focus — test: Task 4 dark screenshots plus a computed contrast/focus check; assert text/control contrast, visible focus, and reduced-motion behavior.

## Task 1: Fix Mermaid rendering on data-flows

**Files:**
- Modify: `docs/architecture/data-flows.md`
- Modify: `website/package.json` (and lockfile)
- Modify: `website/docusaurus.config.ts`
- Verify: build + screenshot (no separate test file)

**Interfaces:** none; later tasks do not depend on this task's internals.

- [ ] **Step 1: Inspect and repair the Mermaid blocks**

Open `docs/architecture/data-flows.md`. There are six ````mermaid` blocks, each closed with a stray ````text` fence. Replace each closing ````text` with ```` ``` ````, and add a short “How to read this page” intro plus a diagram index after the title. Preserve all diagram content.

- [ ] **Step 2: Install the Mermaid theme plugin**

Run `npm install @docusaurus/theme-mermaid@3.10.2` in `website/`. npm should resolve the `@mermaid-js/layout-elk` peer; if installation fails, add that peer explicitly. Confirm the installed Docusaurus is 3.10.2 (`npm ls @docusaurus/core`).

- [ ] **Step 3: Register the plugin**

Add `@docusaurus/theme-mermaid` to the `plugins` array in `website/docusaurus.config.ts` (alongside the client-redirects plugin). Do not change presets/URLs.

- [ ] **Step 4: Build and verify rendering**

Run `npm run build` in `website/` (it runs sync-docs first). Serve/build the site and open `/docs/architecture/data-flows/`. Expected: six diagrams render as diagrams (not code), no build errors, no console errors. Check mobile width too. If a diagram fails, fix that diagram’s Mermaid syntax; do not disable the plugin.

- [ ] **Step 5: Commit**

```bash
git add docs/architecture/data-flows.md website/package.json website/package-lock.json website/docusaurus.config.ts
git commit -m "fix(docs): render Mermaid diagrams on data-flows"
```

## Task 2: Reader-path landing

**Files:**
- Create: `website/src/components/ReaderPaths/ReaderPaths.tsx` and `index.module.css`
- Create: `website/src/components/TrustFlow/TrustFlow.tsx` and `index.module.css`
- Modify: `website/src/pages/index.tsx`
- Modify: `website/src/pages/index.module.css`
- Verify: build + screenshots/click audit

**Interfaces:**
- `ReaderPaths` consumes a local `paths` array: `{title: string; description: string; steps: string[]; link: string; label: string}[]` and renders semantic cards/links.
- `TrustFlow` is a static responsive visual (SVG/CSS) with accessible text/labels; no data imports.

- [ ] **Step 1: Create ReaderPaths**

Build the three path cards: Evaluating (architecture/threat model/data flows), Operating (demo/air-gap/FIPS deployment/operations), Preparing evidence (OSCAL/evidence/FIPS checklist/audit). Each: title, one-line outcome, three steps, link/label. Use real `<Link>`s and list semantics; style via `index.module.css`.

- [ ] **Step 2: Create TrustFlow**

Render the identity → microsegmentation → policy → evidence flow as a responsive static visual (SVG/CSS), with text alternatives/labels for accessibility. Avoid a heavy chart library.

- [ ] **Step 3: Restructure the landing**

In `website/src/pages/index.tsx`: keep the brand hero; primary CTA “Start by path” → `/docs`, secondary “Read the docs” → `/docs`; replace the old start-path section with the three `ReaderPaths` cards; add the six capability topics (Workload Identity, Microsegmentation, Policy Enforcement, Compliance Evidence, Air-Gap Delivery, FIPS Build Path) as a compact “What’s in the stack” strip; keep the demo and final CTA below the paths. Ensure every link exists (strict build).

- [ ] **Step 4: Style responsively**

Update `index.module.css`: stack cards below 996px, wrap buttons, scale TrustFlow, keep focus/reduced-motion behavior. No horizontal overflow at 375px.

- [ ] **Step 5: Build, screenshot, click-audit**

Run `npm run build`; serve and screenshot home at desktop/mobile, light/dark. Click the three path cards and primary CTA; assert they land on the intended pages. Expected: no overflow, no broken links, paths are the primary routing.

- [ ] **Step 6: Commit**

```bash
git add website/src/components/ReaderPaths website/src/components/TrustFlow website/src/pages/index.tsx website/src/pages/index.module.css
git commit -m "feat(site): add reader-path landing and trust-flow"
```

## Task 3: Doc-page pattern

**Files:**
- Create: `website/src/components/DocPageBanner/DocPageBanner.tsx` and `index.module.css`
- Modify: `website/src/theme/DocItem/Layout/index.tsx` (swizzle/wrapper)
- Modify: key docs frontmatter/content: `docs/architecture/data-flows.md`, `docs/architecture/threat-model.md`, `docs/operations/air-gap-deployment.md`, `docs/development/fips-progress.md`, `docs/operations/fips-deployment-guide.md`
- Modify: `website/scripts/sync-docs.mjs` if the generated intro needs frontmatter
- Verify: build + render with/without frontmatter

**Interfaces:**
- `DocPageBanner` reads the doc frontmatter (`audience`, `scope`, `outcome`) and renders a compact banner; if fields are absent, renders nothing (no empty block/console error).
- The `DocItem/Layout` wrapper renders the banner above the default content while preserving TOC, content, routing, and breadcrumbs. No Docusaurus fork; pin the theme version.

- [ ] **Step 1: Create DocPageBanner**

Implement the banner with graceful fallback (no fields → no banner). Style via `index.module.css`; use semantic markup and responsive text.

- [ ] **Step 2: Swizzle/wrap DocItem/Layout minimally**

Eject/wrap `@theme/DocItem/Layout` for Docusaurus 3.10.2; render `<DocPageBanner/>` above the default content. Verify TOC, content, routing, and breadcrumbs still work. Do not fork the whole theme.

- [ ] **Step 3: Add the pattern to key pages**

Add frontmatter (`audience`, `scope`, `outcome`) and a short “What you’ll have / Before you start / Where to go next” block to the five key pages listed above. Preserve existing content; do not rewrite all 48 pages. The banner appears only where the frontmatter exists.

- [ ] **Step 4: Handle the generated intro**

`website/docs/intro.md` is generated from `README.md` by `sync-docs.mjs`. Decide: adjust the sync to emit/keep intro frontmatter, or skip the banner on the intro. Implement the chosen small change and verify `npm run build`/sync.

- [ ] **Step 5: Build and verify behavior**

Run `npm run build`; render one page with the new frontmatter (banner visible, TOC/content intact) and one page without (no empty banner/console error). Check mobile. Expected: pattern works where opted in, degrades cleanly elsewhere.

- [ ] **Step 6: Commit**

```bash
git add website/src/components/DocPageBanner website/src/theme/DocItem/Layout website/scripts/sync-docs.mjs docs/architecture/data-flows.md docs/architecture/threat-model.md docs/operations/air-gap-deployment.md docs/development/fips-progress.md docs/operations/fips-deployment-guide.md
git commit -m "feat(docs): add consistent doc-page pattern"
```

## Task 4: Visual system

**Files:**
- Modify: `website/src/css/custom.css`
- Verify: build + screenshots/contrast/focus checks

**Interfaces:** extends existing Docusaurus/CSS variables; no new runtime.

- [ ] **Step 1: Extend the visual system**

Add/adjust type scale, spacing, surfaces/borders, card/callout styles, code-block contrast, and dark tokens in `custom.css`. Keep the existing blue/navy/teal palette and focus/reduced-motion behavior. Ensure the new landing/doc components inherit the system.

- [ ] **Step 2: Check contrast/focus/responsive**

Build; screenshot representative pages light/dark and mobile. Check text/control contrast, visible focus, and reduced-motion behavior. Fix regressions in existing pages.

- [ ] **Step 3: Commit**

```bash
git add website/src/css/custom.css
git commit -m "style(site): refine docs typography, spacing, and dark mode"
```

## Task 5: End-to-end verification and CI

**Files:**
- Verify: build, sync, screenshots, links, docs-site workflows
- Possibly: `website/package.json` script (optional, only if a repeatable verify script is wanted)

**Interfaces:** none.

- [ ] **Step 1: Sync and strict build**

Run `npm run sync-docs` and `npm run build` in `website/`. Fix any broken link/anchor or Mermaid error. Confirm `website/docs` remains generated/untracked and `../docs` is the source.

- [ ] **Step 2: Full visual/behavioral verification**

Screenshots: home, data-flows (six diagrams), a keyed doc with the banner, a doc without it, mobile/dark. Check the Review Focus items (operating path, missing frontmatter, Mermaid output, 375px overflow, dark contrast/focus/reduced motion). Fix issues found.

- [ ] **Step 3: Commit/push and run CI**

Commit remaining changes, push (or open a PR), and run the docs-site GitHub Actions workflows. Expected: build/deploy green and the live site shows the new landing, rendered diagrams, and doc pattern. If a workflow fails, fix and re-run.

- [ ] **Step 4: Final commit/record**

Ensure the working tree is clean (apart from generated/ignored files) and record the verification evidence (build output, screenshot notes, CI run).
