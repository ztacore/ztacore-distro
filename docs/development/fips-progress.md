---
audience: Compliance and FIPS readiness reviewers
scope: FIPS readiness work and blockers
outcome: An honest status of completed, in-progress, and blocked work
---

# FIPS Progress Summary

**Before you start:** read the scope statement and the current blockers.  
**What you'll have:** an honest status of completed, in-progress, and blocked FIPS readiness work, without a certification claim.  
**Where to go next:** use the progress entries to plan the next validation or evidence step.

## Purpose

This summary aligns the public documentation with the current FIPS readiness work. It records completed local readiness and evidence work, in-progress items, and blockers. It does not claim FIPS 140-3 certification, GA status, CAVP results, lab validation, or a complete-system FIPS claim.

## Status by Workstream

| Workstream | State | Evidence / boundary |
| ---------- | ----- | ------------------- |
| FIPS-enabled build path | Implemented; automated build/verification checks pass | `GOFIPS140=v1.26.0`, Go 1.26.12, Cedar `aws-lc-fips`, Dockerfiles/base checks. Not runtime/lab validation. |
| Runtime validation | Partial / blocked (in progress) | Readiness checks and fake-kubectl smoke tests; live FIPS cluster/mTLS/TLS/operator gRPC not observed. |
| CAVP | Planned / blocked | Input readiness checks only; no vetted vector set, `acvp` harness, or CAVP results. |
| Lab engagement | Decision recorded (No-Go) | `fips-lab-engagement-decision.md`; no lab engaged, quoted, or contracted. |
| GA release | Blocked | Requires FP-28/external approvals; no GA tag/release. |
| Evidence/OSCAL | Implemented; automated structural checks pass | OSCAL/evidence tooling and report checks; not a certification or audit opinion. |

## Completed local readiness and evidence surfaces

- Native Go FIPS build target and verification: `GOFIPS140=v1.26.0`, Go floor `1.26.12`.
- Crypto primitive audit and FIPS build/runtime documentation.
- UBI 9 FIPS base image and distroless variants.
- Host configuration and OpenSSL provider documentation and read-only checks.
- FIPS deployment guide and kind cluster readiness checks.
- CAVP input readiness checks.
- Render-only deploy plan.
- Evidence report, OSCAL evidence, and CRD-safe check-ID validation across all three OSCAL paths.
- Evidence package inventory and manifest.
- Documentation claim audit.
- Policy-eval, STIG, mTLS, TLS, SPIRE, operator runtime, and ztactl runtime readiness checkers.
- Lab engagement No-Go decision memo.
- Release notes draft without GA claim.

See also [FIPS certification readiness](fips-certification-readiness.md).

## In progress

- SPIRE runtime validation.
- Operator gRPC/runtime validation.
- ztactl runtime validation.
- TLS cipher suite validation.
- mTLS verification.
- Policy evaluation.
- STIG scan readiness.
- OSCAL evidence.
- Evidence package.
- Kind cluster and full-stack deploy readiness.

## Blocked

- Cilium and Gatekeeper FIPS capability: vendor attestation.
- CAVP automation: vetted vector set, `acvp` harness, and usable CI.
- Third-party lab engagement and Iron Bank variants: FP-18 and budget.
- Full-stack deploy and mTLS: live FIPS cluster and `fips=1` host observation.
- GA release tag: FP-28 completion and external approvals.

## Boundaries

- `unknown` and `not_observed` are never upgraded to `pass`.
- Readiness checkers are presence and structural checks only.
- No FIPS cluster, CAVP result, lab validation, certificate, or complete-system FIPS claim is made.

This report records build, deployment, and runtime observations. It does not constitute FIPS 140-3 certification of the complete system.