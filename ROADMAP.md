# Roadmap

Current release: `v0.2.0-gtm` (2026-12-11).

Status uses this evidence model:

1. **Implemented** — code/config exists.
2. **Automated-test verified** — automated checks pass; runtime/external proof may be absent.
3. **Runtime validated** — executed in the relevant environment.
4. **Submitted for external review** — external submission/confirmation evidence exists.
5. **Formally approved or certified** — official approval/certification evidence exists.
6. **Planned / blocked** — not started, blocked, or requires a decision.

## v0.2 (current)

| Item | State | Evidence / boundary |
| ---- | ----- | ------------------- |
| Multi-cluster SPIRE federation | Implemented (configuration/docs); runtime validation not asserted | Federation design/config exists; no complete-system runtime claim. |
| Cedar policy language server (VS Code extension) | Planned / not evidenced | No language-server implementation found; do not treat as shipped. |
| Air-gap bundle tooling (oras-based) | Automated-test verified; full disconnected runtime not validated | `ztactl bundle/airgap` commands, CLI E2E/offline scripts; full disconnected kind deploy/policy enforcement pending. |
| FIPS 140-3 validated module integration | FIPS-enabled build path implemented; automated verification passes; not FIPS 140-3 validated | `GOFIPS140=v1.26.0`, Cedar `aws-lc-fips`, Dockerfiles/base checks; no CAVP/lab/certificate/complete-system claim. |

## v1.0 (planned / blocked)

| Item | State | Evidence / boundary |
| ---- | ----- | ------------------- |
| CNCF Sandbox acceptance | Planned / blocked | Application is a draft; not submitted; no acceptance confirmation. |
| Platform One Big Bang integration | Planned | Integration/evaluation evidence not asserted. |
| FedRAMP High package | Planned | No authorization/award evidence. |
| Commercial support offerings | Planned | No commercial agreement evidence. |

## Post-v1.0 (planned)

- DoD ZTA compliance reporting automation at scale.
- Continuous OSCAL evidence refresh tied to policy state.
- Expanded STIG coverage for OT workloads (IEC 62443).

## Claim boundaries

- A FIPS-enabled build is not FIPS 140-3 validation.
- CNCF Sandbox acceptance, FedRAMP authorization, Iron Bank approval, and
  production-customer status are not claimed without official evidence.
- Prospective adopters/evaluations are not production customers.
- See `docs/development/fips-progress.md`, `SECURITY.md`, and
  `CNCF_SANDBOX_APPLICATION.md` for current boundaries.