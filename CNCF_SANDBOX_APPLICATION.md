# CNCF Sandbox Application — ZTA Core Distro (Draft)

**Status:** Draft — **not submitted**; no CNCF acceptance is claimed.
**Last updated:** 2026-12-21
**Submission-readiness review:** 2026-12-21 — blockers recorded below (no verified public adopters/letters of support, no TOC champions/TSC election, no portal submission).

This document is a preparation draft. It does not assert CNCF acceptance,
production customers, formal approvals, or metrics that have not been verified.
Replace unverified sections with reviewed evidence before any submission.

## Project Information

| Field | Value |
| ---- | ----- |
| Project Name | ZTA Core Distro |
| Short Description | Zero Trust distribution combining SPIFFE/SPIRE workload identity, Cilium microsegmentation, OPA Gatekeeper admission control, Cedar runtime ABAC, and OSCAL/STIG evidence tooling. |
| Long Description | ZTA Core Distro packages workload identity, network microsegmentation, admission/runtime authorization, and compliance evidence tooling as a version-pinned distribution for environments that require defense-in-depth and auditability. |
| Project Maturity | Pre-submission / not yet accepted by CNCF |
| License | Apache 2.0 |
| Repository | https://github.com/ztacore/ztacore-distro |
| Website | https://ztacore.github.io/ztacore-distro/ (GitHub Pages, live); ztacore.io is under construction/unverified |
| Slack | To be created/verified with CNCF |
| Mailing List | To be created/verified with CNCF |
| Governance | GOVERNANCE.md, MAINTAINERS.md |
| Code of Conduct | CONDUCT.md (CNCF Code of Conduct) |
| Security Policy | SECURITY.md (private vulnerability reporting enabled/verified 2026-12-17; see that document) |

## Submission Readiness (Honest Status)

| Requirement | Status | Evidence / boundary |
| ----------- | ------ | ------------------- |
| Open source code under Apache 2.0 | Implemented | LICENSE; repository contents |
| Public repository with governance docs | Implemented | GOVERNANCE.md, MAINTAINERS.md, CONDUCT.md, CONTRIBUTING.md |
| Open collaboration (issues/PRs/meetings) | Implemented (repository activity) | Specific contributor/meeting metrics are intentionally not asserted; generate from GitHub at submission |
| Public roadmap | Implemented | ROADMAP.md uses the evidence/status model |
| Code of Conduct | Implemented | CONDUCT.md |
| Security policy published | Implemented | SECURITY.md repaired 2026-12-17; GitHub private vulnerability reporting enabled and verified via repository API on 2026-12-17; no invented contact |
| Accepting contributors | Implemented | CONTRIBUTING.md |
| Maintainer/TSC structure documented | Partially implemented | MAINTAINERS.md documents maintainers; TSC election is planned/blocked; no members/champions recorded here |
| Initial release published | Implemented | v0.1.0/v0.1.6/v0.1.8/v0.2.0-gtm releases exist; latest v0.2.0-gtm |
| CNCF Sandbox submission | Not started | This is a draft; no portal submission/confirmation |
| CNCF Sandbox acceptance | Not claimed | No official acceptance email/notification exists |

## Adopters / Production Customers

**No verified public adopters or production customers are claimed.** Prospective
evaluations, discussions, or redacted references are not production customers.
Do not add names, contacts, or program claims without verified evidence and
appropriate clearances.

## Contributors / Community Metrics

Contributor, organization, star, fork, issue/PR, meeting-attendance, and Slack
metrics are intentionally **not asserted** in this draft. Generate them from
GitHub/CNCF systems at submission time with a stated date and methodology. Do
not use placeholder counts or identities.

## Maintainers / Governance

- Initial maintainer information is maintained in `MAINTAINERS.md`.
- A Technical Steering Committee (TSC) election is planned/blocked; no TSC
  members or champions are recorded in this draft.
- Governance principles/decision-making are described in `GOVERNANCE.md`.
- Vendor-neutrality and CLA/conduct processes are documented in the repository.

## Project Scope & CNCF Alignment

ZTA Core Distro is built on/cloud-native upstream projects including Kubernetes,
SPIRE/SPIFFE, Cilium, OPA/Gatekeeper, Helm, Argo CD, and Cert-Manager, with
External Secrets/Falco/Kyverno evaluated/planned as applicable. Cedar is used
for runtime ABAC; it is an AWS-led project, not a CNCF graduation claim.

The project's differentiator is an integrated distribution/operating model that
combines identity, microsegmentation, admission/runtime authorization, and
evidence tooling. Claims of being “first”, “pioneering”, or the unique solution
are not asserted without comparative evidence.

### Not a Duplicate (high-level)

- SPIRE/Cilium/OPA/Gatekeeper are upstream components; ZTA Core is a distribution/operating model around them.
- The project does not replace those upstream projects; it integrates and operates them.

## Governance Details

- Principles/roles/decision-making: `GOVERNANCE.md`.
- CLA/conduct: `CLA.md`, `CONDUCT.md`, `CONTRIBUTING.md`.
- Release cadence/semantic versioning: documented in the repository/roadmap.
- Security disclosure: `SECURITY.md`; GitHub private vulnerability reporting enabled and verified 2026-12-17.

## Security & Supply Chain

- `SECURITY.md` is the vulnerability disclosure/supply-chain reference.
- The release workflow builds/pushes images/chart, generates SPDX/CycloneDX SBOMs,
  signs images/chart/SBOMs with Cosign keyless OIDC, and uploads provenance/attestations.
- SLSA level, FIPS 140-3 validation, CAVP results, lab validation, and
  certification are **not** asserted. FIPS-enabled builds are not FIPS 140-3 validation.
- The v0.2.0-gtm SBOM signature was verified under the observed identity
  `https://github.com/ztacore-distro/ztacore-distro/.github/workflows/release.yaml@refs/tags/v0.2.0-gtm`;
  this differs from the current repository path and is a provenance/rename finding.
  OCI chart/image manifests were private (`DENIED` without GHCR credentials) and
  were not anonymously verified.

## CNCF Resource Requests (plans/requests)

| Resource | Request / status |
| -------- | ---------------- |
| Mailing List | To be created/verified with CNCF |
| Slack Channel | To be created/verified with CNCF |
| GitHub Organization | Transfer/ownership review as needed |
| Website | GitHub Pages live; ztacore.io/Cloudflare custom domain unverified |
| Blog Post | Planned, coordinated with CNCF/communities |
| Landscape | Submit for review after readiness |
| KubeCon | CFP/participation planning |
| Artwork | CNCF design review as needed |

## Risk Assessment & Mitigation

| Risk | Likelihood | Impact | Mitigation |
| ---- | ---------- | ------ | ---------- |
| Single-vendor dominance | Low/Medium | High | Vendor-neutral governance, max one maintainer per org where possible, Apache 2.0, CNCF oversight |
| Government-only focus | Medium | Medium | Broaden regulated/enterprise use cases; open governance |
| Cedar adoption uncertainty | Low/Medium | Medium | AWS-backed ecosystem; reference implementation/integration work |
| Maintainer burnout | Medium | High | TSC rotation/emeritus policy where established; sponsorship/FTE planning |
| Supply chain attack | Low | Critical | Signed artifacts/SBOMs/provenance where implemented, pinned deps/base images, least privilege, scanning gates |

## Declaration

**Draft — not signed and not submitted.** This draft does not represent a
CNCF application submission, acceptance, or a commitment by named individuals.
Any submission must be reviewed and signed by the authorized project owners.

## Attachments

To be assembled/verified before submission; none are provided with this draft.
This includes any adopter verification, champion endorsements, governance
documents, architecture/compliance samples, and release artifacts.

---

**END OF DRAFT**
Submit only through the official CNCF process after resolving the blockers above.
No CNCF acceptance is claimed.