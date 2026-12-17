# Production Readiness — Issue Reconciliation Report

**Date:** 2026-12-17  
**Repository:** ztacore/ztacore-distro  
**Base:** `main` @ `1df4cc8`  
**Scope:** All 43 open issues, with priority on FIPS (#36, #37, #41, #42, #50), Iron Bank (#7, #9, #10, #12, #27), Air-Gap (#94, #98, #99, #100, #104), and CNCF (#62, #63, #67, #68, #74).

## Method

- Inspected all 43 open issues, their tracker bodies, labels, dependencies, and notes.
- Compared acceptance criteria to source, merged PRs/commits, scripts, Dockerfiles, and test coverage.
- Ran applicable local checks: FIPS script tests, Cedar FIPS tests, ztactl Go tests, OPA tests, Helm lint/template, and YAML/structural checks where available.
- Did not close issues. Recommended closure only where the acceptance criterion is demonstrably satisfied; all others remain open with a recommended state and next action.
- External, legal, procurement, lab, CNCF, Iron Bank, and HSM items are not treated as complete without external evidence.

## Status model

1. **Implemented** — code/config exists.
2. **Automated-test verified** — automated checks pass, but runtime/external proof may be absent.
3. **Runtime validated** — executed in the relevant environment.
4. **Submitted for external review** — external submission/confirmation evidence exists.
5. **Formally approved or certified** — official approval/certification evidence exists.
6. **Planned / blocked** — not started, blocked by an external/admin/dependency, or requires a decision.

## Summary

- Open issues: **43**
- Recommended: Complete/decision recorded: **1**
- Partial: **15**
- Outstanding: **13**
- Blocked: **13**
- Planned: **1**

No issue was closed by this reconciliation. #59 has a recorded No-Go decision; closure is recommended only after maintainer confirmation.

## Priority issues

| Issue | Title | Recommended state | Evidence / basis | Next action |
|---|---|---|---|---|
| #7 | [Iron Bank] IB-07 — Rebase Cilium on distroless-fips | **Partial** | Cilium distroless-fips Dockerfile/inventory; build/connectivity/IB submission not observed. images/cilium/Dockerfile.distroless-fips; docs/operations/ironbank-image-inventory.csv; PR #147. | Build/connectivity test and IB submission evidence. |
| #9 | [Iron Bank] IB-09 — Rebase Cedar sidecar on distroless-fips | **Partial** | Cedar distroless Dockerfile + aws-lc-fips; build/policy eval tests exist; IB submission not observed. cedar-evaluator/Dockerfile.distroless; cedar-evaluator/tests/policy_eval.rs; make test-cedar-fips; PR #147. | Build IB image and record policy-eval/start evidence. |
| #10 | [Iron Bank] IB-10 — Rebase 3 operators (Labeler, TrustSync, Evidence) | **Partial** | Operator distroless Dockerfiles; builds/unit tests exist; clean start/IB submission not observed. operators/*/Dockerfile.distroless; Go tests; PR #147. | Build/start operators in IB-compatible environment; record evidence. |
| #12 | [Iron Bank] IB-12 — Rebase external-secrets (3 images) | **Partial** | external-secrets ubi9-fips Dockerfile; build/secret sync not observed. images/external-secrets/Dockerfile.ubi9-fips; PR #147. | Build and run external-secrets secret-sync smoke; record evidence. |
| #27 | [Iron Bank] IB-27 — IB portal submission | **Blocked** | External IB portal submission/tracking number; no evidence. Issue notes; no submission/tracking artifact. | Submit and record tracking number/approval separately. |
| #36 | [FIPS 140-3] FP-06 — SPIRE BoringSSL integration | **Partial** | SPIRE UBI 9 FIPS Dockerfile and GOFIPS140 build path exist; runtime/mTLS and BoringSSL-specific acceptance not observed. images/spire/Dockerfile.ubi9-fips; PR #147; scripts/fips-runtime-smoke.sh (fake-kubectl tests only). | Run SPIRE FIPS runtime/mTLS test or record exact blocker. |
| #37 | [FIPS 140-3] FP-07 — Operator gRPC with BoringSSL | **Partial** | Go operator Dockerfiles support GOFIPS140; runtime smoke tests use fake kubectl; real gRPC/FIPS TLS not observed. operators/*/Dockerfile.distroless; scripts/fips-runtime-smoke.sh; PR #145/#147. | Run operator gRPC/FIPS TLS runtime test with a live cluster or record blocker. |
| #41 | [FIPS 140-3] FP-11 — UBI 9 FIPS base images for all components | **Partial** | Opt-in ubi9-fips/distroless images and checks exist; default Dockerfiles use UBI micro + GOFIPS140 opt-in; not all components/upstream images rebuilt. images/*/Dockerfile.ubi9-fips, Dockerfile.distroless-fips; scripts/fips-image-base-check.sh; fips-distroless-check.sh; PR #147/#148. | Define “all components” scope and run base checks/builds for each; record external images. |
| #42 | [FIPS 140-3] FP-12 — Cilium BoringSSL build | **Partial** | Cilium distroless-fips Dockerfile exists; BoringSSL/datapath encryption and upstream build not verified. images/cilium/Dockerfile.distroless-fips; docs/operations/ironbank-image-inventory.md; PR #147. | Build/test Cilium FIPS datapath or document upstream dependency/blocker. |
| #50 | [FIPS 140-3] FP-20 — Third-party validation quote | **Blocked** | External lab quote/budget; no quote or engagement evidence. Issue notes; no quote artifact. | Obtain quote/approval or record budget blocker. |
| #62 | [CNCF Sandbox] CN-01 — Replace placeholder adopters with real names | **Blocked** | Real adopter names/contacts required; current doc redacted/placeholder; cannot invent. CNCF_SANDBOX_APPLICATION.md adopter table redacted/placeholder. | Obtain verified names/contacts or remove adopter claims. |
| #63 | [CNCF Sandbox] CN-02 — Collect 3+ letters of support | **Blocked** | Signed letters of support required; none evidenced. No letters artifact. | Collect signed letters (PDF) or record blocker. |
| #67 | [CNCF Sandbox] CN-06 — CNCF portal submission | **Blocked** | CNCF portal submission/confirmation not evidenced; document is draft. CNCF_SANDBOX_APPLICATION.md status draft/not submitted. | Submit and record confirmation/ID. |
| #68 | [CNCF Sandbox] CN-07 — Champion identification (2 TOC + 1 staff) | **Blocked** | Champion commitments/names/emails required; placeholders only. CNCF doc champion placeholders. | Obtain commitments/contact details. |
| #74 | [CNCF Sandbox] CN-13 — Acceptance confirmation | **Blocked** | CNCF acceptance email not evidenced; not accepted. No CNCF email/acceptance artifact. | Record official acceptance email/ID when received. |
| #94 | [Air-Gap] AG-18 — Air-gap CLI integration tests | **Partial** | CLI E2E/unit tests and local-registry script exist; full disconnected kind E2E not executed. cli/ztactl/.../airgap_test.go; scripts/test-airgap-cli-e2e.sh; .github/workflows/airgap-cli-e2e.yml; PR #148. | Run full disconnected kind CLI E2E or document blocker. |
| #98 | [Air-Gap] AG-22 — Disconnected kind test environment | **Partial** | airgap-kind setup/disconnect scripts exist; not executed/isolation not verified. scripts/airgap-kind-setup.sh; scripts/airgap-kind-disconnect.sh; PR #148. | Run setup/disconnect and verify external access fails/in-cluster works. |
| #99 | [Air-Gap] AG-23 — Full air-gap deploy test | **Partial** | Full deploy orchestrator exists; bundle/cluster prerequisites and image mapping gaps; full pull→deploy→Ready not executed. scripts/test-airgap-full-deploy.sh; cli/ztactl airgap deploy; PR #148. | Fix/validate bundle image mapping and run full disconnected deploy. |
| #100 | [Air-Gap] AG-24 — Policy functional test (air-gap) | **Partial** | Offline Rego/Cedar/evidence/STIG scripts exist; disconnected runtime enforcement not executed. scripts/test-airgap-policy.sh; test-airgap-evidence.sh; test-airgap-stig-readiness.sh; PR #148. | Run runtime Cedar/Gatekeeper allow/deny in disconnected cluster. |
| #104 | [Air-Gap] AG-28 — GA release (v0.2.0-airgap) | **Blocked** | GA release requires AG-27/external approvals; no tag/release/bundles. No air-gap GA release/tag; dependencies. | Complete AG-27/approvals, then tag/release. |

## Remaining issues

| Issue | Title | Recommended state | Notes / next action |
|---|---|---|---|
| #119 | [Cross-Cutting] CC-15 — GSA MAS application prep | **Outstanding** | External GSA MAS procurement; no acceptance criteria/evidence; 6-9 month process. Procurement/legal owner progress; define acceptance criteria. |
| #118 | [Cross-Cutting] CC-14 — OTA consortium membership (NSTXL, ATARC) | **Outstanding** | External NSTXL/ATARC membership/fees; no evidence. Membership/fee action; record evidence. |
| #117 | [Cross-Cutting] CC-13 — SBIR Phase I application | **Outstanding** | External SBIR application; no evidence. Application/counsel action; record evidence. |
| #116 | [Cross-Cutting] CC-12 — Investor outreach (GovTech VCs) | **Outstanding** | External investor outreach; no evidence. Outreach/meeting log; record evidence. |
| #115 | [Cross-Cutting] CC-11 — Pre-seed pitch deck finalization | **Outstanding** | Pitch deck/data room; no evidence. Finalize deck/data room; record evidence. |
| #114 | [Cross-Cutting] CC-10 — Delaware C-Corp incorporation | **Blocked** | Delaware C-Corp incorporation/legal; external. Legal/incorporation action; record evidence. |
| #112 | [Cross-Cutting] CC-08 — CLA assistant setup (cla-assistant.io) | **Outstanding** | CLA assistant not enabled/configured; CLA.md says “when enabled”; admin action. Enable/configure CLA assistant or document alternative. |
| #111 | [Cross-Cutting] CC-07 — Trademark registration (ZTA Core Distro) | **Blocked** | Trademark registration/legal; external. Legal/filing action; record evidence. |
| #110 | [Cross-Cutting] CC-06 — Documentation site (ztacore.io) | **Partial** | GitHub Pages docs site live; ztacore.io/Cloudflare custom domain not resolving/verified; update description. Complete custom-domain/Cloudflare or narrow issue scope to GitHub Pages. |
| #109 | [Cross-Cutting] CC-05 — GitHub Actions self-hosted runners (for air-gap/IB) | **Planned** | Self-hosted runners optional for network/air-gap/IB; not required for current CI. Revisit if self-hosted/air-gap runner requirement is confirmed. |
| #106 | [Cross-Cutting] CC-02 — Cosign/HSM setup (shared) | **Blocked** | Cosign/HSM keypair setup/evidence; shared with AG-03; no HSM evidence. Implement/verify HSM-backed keypair or record blocker. |
| #95 | [Air-Gap] AG-19 — Iron Bank air-gap bundle variant | **Outstanding** | Tracker-only task; no acceptance criteria/evidence in the issue body. Define acceptance criteria and owner evidence; update when available. |
| #79 | [Air-Gap] AG-03 — Cosign keypair generation (HSM-backed) | **Outstanding** | Tracker-only task; no acceptance criteria/evidence in the issue body. Define acceptance criteria and owner evidence; update when available. |
| #76 | [CNCF Sandbox] CN-15 — Leverage CNCF channels (Slack, mailing, KubeCon) | **Outstanding** | Tracker-only task; no acceptance criteria/evidence in the issue body. Define acceptance criteria and owner evidence; update when available. |
| #75 | [CNCF Sandbox] CN-14 — Announcement blog + assets | **Outstanding** | Tracker-only task; no acceptance criteria/evidence in the issue body. Define acceptance criteria and owner evidence; update when available. |
| #72 | [CNCF Sandbox] CN-11 — Feedback implementation (GOVERNANCE.md) | **Outstanding** | Tracker-only task; no acceptance criteria/evidence in the issue body. Define acceptance criteria and owner evidence; update when available. |
| #71 | [CNCF Sandbox] CN-10 — TOC meeting attendance | **Outstanding** | Tracker-only task; no acceptance criteria/evidence in the issue body. Define acceptance criteria and owner evidence; update when available. |
| #69 | [CNCF Sandbox] CN-08 — TOC demo preparation (10-min + slides) | **Outstanding** | Tracker-only task; no acceptance criteria/evidence in the issue body. Define acceptance criteria and owner evidence; update when available. |
| #61 | [FIPS 140-3] FP-31 — GA release tag (v0.2.0-fips) | **Blocked** | GA tag/release requires FP-28 and external approvals; no GA release. Complete FP-28/approvals, then tag/release. |
| #59 | [FIPS 140-3] FP-29 — Lab engagement decision (Go/No-Go) | **Complete (decision)** | No-Go lab engagement decision memo recorded; closure recommended. CI billing/spending-limit issue is noted for evidence, not a substitute for validation. Close only after maintainer confirmation; re-evaluate when CAVP/lab/CI evidence exists. |
| #29 | [Iron Bank] IB-29 — IB sync automation (GitHub Action → IB webhook) | **Partial** | Manual ib-sync workflow exists with a placeholder webhook; only 3 images and gated by IRONBANK_ENABLED; tag-triggered <30 min sync not demonstrated. Add tag trigger, full image set, real webhook/credentials, and end-to-end timing evidence. |
| #28 | [Iron Bank] IB-28 — Findings iteration (2-3 rounds) | **Blocked** | Depends on IB submission/approval; no findings/approval evidence. Run IB scan/findings rounds only after submission; record status. |
| #19 | [Iron Bank] IB-19 — IB registry mirror test environment | **Partial** | Kind/registry/air-gap scripts exist; IB mirror-specific full deploy not executed. Run IB mirror full deploy or record blocker. |

## Key evidence and corrections

- **FIPS:** Go builds use `GOFIPS140=v1.26.0` (Go 1.26.12); Cedar uses `aws-lc-fips`; opt-in `ubi9-fips`/`distroless-fips` Dockerfiles and base/distroless checks exist. `make test-fips-scripts` and `make test-cedar-fips` pass locally. These are build/automation evidence, not FIPS 140-3 validation, CAVP results, lab validation, or certification.
- **Iron Bank:** Dockerfiles/inventory exist, but the submission checklist is unchecked and `ironbank.yaml` is gated by `vars.IRONBANK_ENABLED` and covers only three images. `ib-sync.yml` is manual with a placeholder webhook. No IB submission/approval evidence.
- **Air-Gap:** PR #148 added kind setup/disconnect scripts, CLI E2E/policy/evidence/STIG scripts, and `ztactl airgap` commands. The CLI local-registry E2E and offline policy/evidence/STIG scripts are the feasible automated checks; the full disconnected kind deploy and runtime policy enforcement are not claimed. `imageTarget` previously flattened repositories to the last path component, which would deploy from the wrong Helm image path; it now preserves the repository path (including registry ports) and a unit test covers it. The local CLI E2E (validate/verify/pull/resume) passes with crane against a local registry; a full disconnected kind deploy remains unrun.
- **CNCF:** The application is a draft; it is not submitted and there is no acceptance confirmation. It contains placeholders and unsupported adoption/contributor metrics. These must be removed or replaced with verified data before submission.
- **SECURITY.md:** Malformed emails/URLs (`security@ZTA core.io`, `tsc-chair@ZTA core.io`, spaced advisory/cosign identity) and a stale 2024-11-20 date were found. Supported versions should reflect `v0.2.0-gtm` as latest and the 0.1.x releases as older/EOL. No security contact address should be invented; private reporting must be verified or recorded as a blocker.
- **Project Automation:** Latest failure `49956849351` is a 403 `Resource not accessible by integration` on `GET /orgs/ztacore/projectsV2/1/items`; the accepted permission is `organization_projects=read`. The workflow fell back to `GITHUB_TOKEN`, which lacks org project write. The local `gh` token can read the project and the hardcoded Status field/option IDs match the project (`f75ad846` Todo, `47fc9ee4` In Progress, `98236657` Done). The workflow now requires `ZTA_PROJECT_TOKEN`, uses integer REST field/option IDs, and has no `GITHUB_TOKEN` fallback. Equivalent REST transitions (assigned→In Progress, closed→Done) were verified with the local token; full workflow execution is blocked until an admin configures the scoped secret.

## Recommended closure candidates

- **#59** — decision recorded (No-Go); closure recommended after maintainer confirmation. The memo explicitly does not engage a lab or certify the system.
- No other priority issue has demonstrable evidence for all acceptance criteria; partial/blocked/outstanding states are intentional.

## Reproduction

```bash
gh issue list --state open --limit 100 --json number,title,body,labels,url
make test-fips-scripts
make test-cedar-fips
(cd cli/ztactl && go test ./...)
opa test policies/rego -v
helm lint charts/ztacore && helm template ztacore charts/ztacore --namespace ztacore-system >/dev/null
```

This report is evidence-based and does not assert external certification, acceptance, adoption, or customer status.

## Remediation tracking issues created 2026-12-17

- #151 [P0] Verify/enable private vulnerability reporting and Security Advisories.
- #152 [P0] Configure and verify Project Automation with a scoped Projects token.
- #153 [P0] Remove unverified adoption/metrics claims and complete CNCF submission evidence.
- #154 [P1] Reconcile ROADMAP/README status claims with the six-state evidence model.

These track remaining configuration/evidence work. The documentation and workflow changes in this remediation branch are not a substitute for the external actions, and the original audit scope was 43 open issues.
