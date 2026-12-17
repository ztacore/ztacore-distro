# Production Readiness Remediation — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reconcile all 43 open issues against evidence, repair SECURITY.md and the roadmap/compliance claim surface, harden GitHub Projects v2 automation, validate or clearly bound the air-gap path, assess FIPS/Iron Bank evidence without certification claims, run applicable tests, create four remediation issues when absent, and deliver one focused PR with a 14-section report.

**Architecture:** Evidence-first remediation on a dedicated branch from `main`. Documentation/status-model corrections, workflow hardening, automated tests where feasible, and issue reconciliation. No architectural rewrites, new dependencies, or fabricated external acceptance.

**Tech Stack:** Git/GitHub CLI, GitHub Actions/Projects v2, Docusaurus docs, Go, Rust/Cedar, Rego/OPA, Helm/Kustomize, kind/Docker where available.

**Spec:** The 2026-12-17 production-readiness objective (Phases 1–8) and the repository docs named there.

## Global Constraints

- Do not push directly to `main`; work on a dedicated branch and prepare a PR.
- Do not fabricate external validation, certification, adoption, or customer evidence.
- Never expose secrets, tokens, or credentials; verify availability without values.
- Do not close issues unless acceptance criteria are demonstrably satisfied; recommend closure only with evidence.
- Preserve architecture/conventions; no unnecessary dependencies or rewrites.
- Use focused commits and exact file/line references; make tests reproducible.
- FIPS-enabled build ≠ FIPS 140-3 validation; CNCF acceptance, FedRAMP authorization, and Iron Bank approval require official evidence. Prospective adopters are not production customers.

## Review Focus

1. A P0 issue whose tracker says “Not Started” but merged PRs/code exist — expect reconciliation against actual commits/tests, not closure on appearance.
2. SECURITY.md with malformed email/URL and an unverified contact — expect no invented address; an explicit blocker if private reporting cannot be verified.
3. Projects automation returning 403 “Resource not accessible by integration” — expect a clear required-token/preflight failure and controlled-issue verification, never silent success.
4. Air-gap “online deployment passes” — expect disconnected bundle/import/deploy evidence or an explicit blocker; online success is not acceptance.
5. FIPS/Iron Bank docs claiming validation/approval — expect the six-state evidence model and no certification/approval claims.

## Current Evidence Snapshot (2026-12-17)

- `main` @ `1df4cc8`; 43 open issues; PR #148 merged air-gap scripts/tests/FIPS image Dockerfiles; FIPS sprint PRs #143–#147 merged; Iron Bank inventory #134; latest release `v0.2.0-gtm`.
- Project Automation latest failure `49956849351`: `GET /orgs/ztacore/projectsV2/1/items` returns 403 “Resource not accessible by integration”; accepted permission is `organization_projects=read`; workflow falls back to `GITHUB_TOKEN`, which lacks org project write.
- `SECURITY.md`: malformed `security@ZTA core.io`, `tsc-chair@ZTA core.io`, advisory URL/cosign identity with spaces; Last Updated 2024-11-20; supported 0.1.x while latest release is `v0.2.0-gtm`; unsupported compliance/validity claims.
- `ROADMAP.md` marks 6/12/post-v1.0 complete, including CNCF acceptance, Platform One, FedRAMP High, and commercial support. `CNCF_SANDBOX_APPLICATION.md` contains placeholders, 200+/150+ metrics, 7 orgs/13+ contributors, “production in 3+ DoD programs,” and unverified adopters/champions.
- Air-gap: PR #148 added `scripts/airgap-kind-{setup,disconnect}.sh`, CLI E2E/policy/evidence/STIG scripts, and `ztactl airgap` commands/tests. Full disconnected cluster/policy validation must be executed or reported blocked.
- FIPS: Go builds use `GOFIPS140=v1.26.0`; Cedar uses `aws-lc-fips`; `Dockerfile.ubi9-fips`/`Dockerfile.distroless-fips` exist. Runtime/lab/external validation is absent. Iron Bank inventory exists with “Not Started” statuses; no submission/approval evidence.

## Tasks

### Task 0: Branch, plan, baseline

- [ ] Create `production-readiness-remediation` from `main`, write this plan and a reconciliation skeleton, record the base SHA.
- [ ] Verify clean tree, branch, and `git fetch origin` state.

Test: branch/SHA/clean tree. Commit: `chore: start production readiness remediation`.

### Task 1: Issue reconciliation (all 43; priority 20)

- [ ] Parse all open issues; compare each acceptance criterion to source, merged PRs/commits, and applicable tests.
- [ ] Classify each as complete, partial, blocked, or outstanding; distinguish external/admin actions from code work.
- [ ] Write `docs/superpowers/reviews/2026-12-17-production-readiness-reconciliation.md` covering all 43 with evidence links and recommended states.
- [ ] Update stale status/description text on priority issues and add reconciliation comments; do not close without demonstrable criteria.
- [ ] Check for duplicates before any new issues (Phase 8).

Test: report covers 43; priority claims link to commits/tests; no closure without evidence; issue updates recorded. Commit: `docs: reconcile 43 open issues`.

### Task 2: SECURITY.md repair

- [ ] Verify the private disclosure mechanism (GitHub Security Advisories/private reporting); do not invent an address. If unverified, record a blocker.
- [ ] Correct malformed emails/URLs; align supported versions with actual releases (`v0.2.0-gtm` etc.); validate Cosign commands against published artifacts; correct dates; remove unsupported compliance/validity assertions; validate every link.
- [ ] Add a clear “unverified/blocker” state where required, and a maintainer verification checklist.

Test: link/email lint; supported versions match releases; Cosign identity/issuer match release workflow; no placeholder/malformed addresses; link checks pass. Commit: `docs: repair SECURITY.md disclosure and claims`.

### Task 3: Roadmap/compliance status model

- [ ] Rewrite `ROADMAP.md`, `README.md`, `CNCF_SANDBOX_APPLICATION.md`, and `docs/development/fips-progress.md` using the six-state model: implemented, automated-test verified, runtime validated, submitted for external review, formally approved/certified, planned/blocked.
- [ ] Remove placeholders, false contributor/adopter metrics, “production customer” language, and uncertified claims; preserve factual scope and boundaries.
- [ ] Keep public docs internally consistent (version, support, links, status).

Test: forbidden-claim/placeholder scan; status model present; links resolve; fips-progress boundaries intact. Commit: `docs: replace roadmap/compliance claims with evidence-based status`.

### Task 4: Projects v2 automation

- [ ] Retrieve the latest failure logs; verify token availability without value, minimum permissions, project/field/status option IDs, and GraphQL/error behavior.
- [ ] Fix the workflow to require a properly scoped token (or documented org access), preflight the project, fail clearly on 403/422, and never report success on rejection.
- [ ] If board access is available, test one controlled issue and confirm the board status; otherwise record the exact blocker.

Test: workflow/action lint; preflight result; controlled-issue before/after (or explicit blocker); no silent success. Commit: `ci: harden Projects v2 status automation`.

### Task 5: Air-gap validation

- [ ] Inspect CLI commands, bundle schema, scripts, workflows, and docs; run unit tests and feasible offline bundle create/verify/pull/local-registry steps.
- [ ] Run the disconnected kind/policy/deploy path if Docker/kind/tooling are available; otherwise add/improve an automated disconnected test with clear skip/failure semantics and record the blocker.
- [ ] Report actual bundle/image/digest/signature/import/Helm/CRD/operator/Cedar/Gatekeeper/network/identity results; do not accept online-only success.

Test: `go test` for airgap; script help/dry-run; disconnected run evidence or explicit blocked item; no online-only claim. Commit: `test(airgap): strengthen disconnected integration coverage`.

### Task 6: FIPS/Iron Bank assessment

- [ ] Inspect implementations, dependencies, build/runtime/lab evidence, non-validated paths, TLS/mTLS behavior, Dockerfiles/base images, immutable refs, SBOM/signing, scans, and submission/approval milestones.
- [ ] Map priority issues to code/commits/tests; update status docs/inventory/checklist; record external submission/approval separately.
- [ ] Run applicable builds/tests; do not claim certification/approval from CI success.

Test: evidence matrix matches artifacts/commands; build/test results actual; no unsupported certification/approval claims. Commit: `docs(fips,iron-bank): evidence-based status and gaps`.

### Task 7: Applicable tests and CI

- [ ] Run Go unit/integration, CLI, Cedar, Rego, Helm lint/template, YAML validation, container builds/scans where tooling exists, and the PR’s GitHub Actions.
- [ ] Record actual pass/fail/skip; fix in-scope failures; document environment-dependent blockers.

Test: command outputs/logs; CI checks green or documented blockers; no unrun tests reported as passing. Commit: `test(ci): document/repair applicable verification`.

### Task 8: Four remediation issues

- [ ] Check duplicates; create the four issues only if absent, with P0 labels where justified; link to the remediation branch/report; do not duplicate existing implementation tasks.

Test: issue search shows four new links/labels; no duplicates. Commit: none required (issues are external).

### Task 9: PR, final report, blockers

- [ ] Commit focused changes, push the branch, open a PR, and check CI.
- [ ] Produce the 14-section final report: summary, SHA, files, issues/recommendations, tests/results, security findings, compliance gaps, air-gap results, FIPS status, Iron Bank status, Actions results, new issues, PR URL, blockers.
- [ ] Ensure every claim is evidence-backed and no external certification/acceptance is asserted without proof.

Test: PR checks green or documented; report matches evidence; blockers explicit. Commit: `docs: add production readiness remediation report`.