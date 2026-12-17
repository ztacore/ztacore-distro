# Documentation design and presentation — reader-path redesign

Date: 2026-12-17
Status: Proposed — pending builder review and your approval
Scope: Documentation site (Docusaurus) and canonical docs source

## Intent

A visitor should be able to tell what they are here to do and take the right next
step within about a minute. Documentation pages should be predictable and
scannable. The broken data-flows page should render its diagrams.

## Why

- The landing page leads with capabilities; the route from visitor intent to the
  right content is implicit.
- `docs/architecture/data-flows.md` contains six Mermaid diagrams, but the site
  has no Mermaid plugin and each block is closed with a stray ```text fence. The
  built page renders only the first section as a heading and swallows sections
  2–6 into one code block. This is a live presentation defect.
- 48 pages under Architecture/Operations/Development use the default Docusaurus
  template; there is no consistent page pattern or reader guidance.

## Goals

1. Landing routes by intent: **Evaluating**, **Operating**, and **Preparing
   evidence (IL4/IL5/FIPS)**, each with a short path and a clear CTA.
2. A compact, accurate trust-flow visual (identity → microsegmentation → policy
   → evidence) supports those paths.
3. Doc pages follow a consistent, scannable pattern: audience/scope, outcome,
   prerequisites, steps, verification, troubleshooting/next.
4. Mermaid diagrams render correctly; data-flows shows all six flows.
5. Improved typography, spacing, color, dark mode, responsiveness, and
   accessibility while preserving the brand, content, URLs, and redirects.

## Non-goals / anti-goals

- Not a full content rewrite or a new docs framework.
- Not changing URL structure, redirects, navbar/footer wholesale, or the sidebar
  section model in this pass.
- Not a marketing-only site; not removing existing pages, the demo, or the CTA.
- Not a from-scratch design system; extend Docusaurus tokens/components.
- No unsupported compliance claims; content stays factual.

## Constraints

- Docusaurus 3.10.2 installed (package.json allows ^3.7.0), React 18, TypeScript, CSS modules. Docs are synced from
  `../docs` by `website/scripts/sync-docs.mjs` (excludes `plans`, `examples`,
  `superpowers`); `onBrokenLinks`/`onBrokenMarkdownLinks` are strict and the
  build must pass.
- Deploy: GitHub Pages primary, Cloudflare fallback; docs-site CI workflows.
  Light/dark, mobile, accessibility (contrast, focus, reduced motion; already
  partly handled).
- Brand: existing logo/favicon/social card; primary blue with navy/teal accents.
- Performance: no heavy new client runtime; the Mermaid plugin is the main
  addition and should load/render only where used.
- Canonical content lives in `../docs`; `website/docs` is generated and
  untracked, and `npm run build`/CI syncs it. Design and content edits go in
  `../docs` and are synced before building.

## Approaches considered

- **#1 Reference-first (low risk):** keep the feature-led landing; upgrade the
  doc system. Trades away explicit intent routing.
- **#2 Reader-path redesign (selected):** landing leads with three intent paths
  plus a trust-flow; docs get a consistent pattern; fix Mermaid. Tradeoff:
  copy/layout/frontmatter work, but bounded and uses the existing 48 pages.
- **#3 Diagram-first (higher impact):** hero and concept pages lead with
  diagrams; strongest visual, more component work and drift risk.

Selected **#2 with #1's doc discipline**: the gap is routing/intent, not styling;
#3 alone would look better but not be clearer.

## How it will be built (proposed)

### Landing

- Hero: keep the brand and value prop; primary CTA “Start by path” (or
  “Explore by goal”), secondary “Read the docs”; keep GitHub/Air-gap/FIPS as
  smaller links.
- Three reader-path cards:
  - **Evaluating the platform** — architecture, threat model, data flows.
  - **Operating it** — demo, air-gap, FIPS deployment/operations.
  - **Preparing evidence** — OSCAL/evidence, FIPS checklist, audit/operations.
  Each card: one-line outcome, three micro-steps, CTA.
- Compact trust-flow visual: identity → microsegmentation → policy → evidence,
  responsive SVG/CSS, no heavy chart library, with accessible text/labels.
- Keep the demo and final CTA; reorder paths before the deep demo; add a short
  “what’s included / posture” strip that is honest and makes no unsupported
  claims. The six existing capability cards become a compact “What’s in the
  stack” strip below the three paths; the old “Start by path” section folds
  into the three reader-path cards.
- Responsive: stack cards, wrap buttons, scale the diagram; existing reduced
  motion/focus behavior preserved.

Sketch:

```text
[hero: value prop]        [Start by path] [Read the docs]
[Evaluating]  [Operating]  [Preparing evidence]
 3 steps        3 steps       3 steps
[trust-flow: identity → segmentation → policy → evidence]
[demo / what’s included]
[final CTA]
```

### Doc pages

- Consistent pattern via a minimal, non-forking swizzle/wrapper of
  `DocItem/Layout` (or an equivalent wrapper) for the frontmatter banner; keep
  the default TOC/breadcrumbs and page shell.
  “What you’ll have / Before you start”; numbered steps with verification;
  “Where to go next”; keep the default TOC/breadcrumbs.
- Standardize frontmatter on key/linked pages first (title, description,
  audience, scope, status), then a second pass if approved; use MDX components
  for callouts/steps. Do not edit all 48 pages in the first pass.
- `data-flows.md`: replace stray ```text closers with proper ```; add
  `@docusaurus/theme-mermaid@3.10.2` (verified compatible with the installed
  Docusaurus 3.10.2) and the plugin; verify all six diagrams render; add a
  short “how to read this page” intro and a diagram index.

### Visual system

- Extend `custom.css`: type scale, spacing, surfaces/borders, card/callout
  styles, code contrast; use the existing blue/navy/teal palette and dark
  tokens; keep focus/reduced-motion behavior.
- Components: reader-path cards, trust-flow, doc outcome banner, step/verification
  blocks; React/CSS modules or Docusaurus classes; no new UI framework.

### Navigation/SEO

- Keep navbar/footer/redirects; align the docs intro “Where to start” with the
  paths; optional “Start by path” navbar link.
- Update descriptions/OG for key pages; keep sitemap/strict-link behavior.

## Verification

- `npm run build` (strict) and `npm run serve`; screenshots at desktop/mobile,
  light/dark: home, data-flows (diagrams visible, not code), and a representative
  architecture/operations page.
- Check links/anchors, Mermaid output, mobile layout, contrast/focus/reduced
  motion, and rough performance/CLS.
- Run the docs-site CI workflows; sync docs before building.

## Assumptions / calls to correct

- Primary readers: evaluators deciding adoption, operators deploying/running, and
  auditors/preparing IL4/IL5/FIPS evidence. The landing balances all three, with
  the operating path deepest. If one dominates, lead with that.
- Add the Mermaid plugin (recommended) rather than converting diagrams to static
  SVG.
- Apply the doc pattern to key/linked pages first, then a second pass; not all 48
  in one change.
- Tone: direct/technical, no marketing fluff.

## Left to the builder

- Exact copy for the three paths/trust-flow labels; final component
  implementation details; which pages get frontmatter/template changes in pass 1;
  whether to update the OG card/navbar; content edits beyond the pattern.
