# CNCF Sandbox Q&A (Prep)

Prepared for TOC/reviewer questions. Answers reflect current repo state; items marked **Planned** are not yet complete.

## Project & Scope

1. **What is ZTA Core Distro?**  
   A version-pinned Zero Trust distribution for DoD IL4/IL5-oriented environments, packaging SPIFFE/SPIRE (identity), Cilium (microsegmentation), OPA Gatekeeper + Cedar (policy), and OSCAL/NIST 800-53 evidence tooling.

2. **What problem does it solve?**  
   It reduces bespoke integration work for teams assembling Zero Trust controls and compliance evidence by shipping deployment overlays, policy, operators, and evidence generation together.

3. **Why a "distro" instead of a single component?**  
   The target users need an auditable, version-pinned baseline across identity, network policy, admission/runtime policy, and evidence — not isolated primitives.

4. **Who are the target users?**  
   Platform/security teams building DoD IL4/IL5 or similarly regulated Kubernetes environments. **Planned:** confirm public adopter references (see CN-01/CN-02).

## Architecture

5. **How do SPIFFE/SPIRE, Cilium, OPA/Gatekeeper, and Cedar fit together?**  
   SPIFFE/SPIRE issues workload identity; Cilium enforces network/mTLS microsegmentation; Gatekeeper enforces admission-time Rego policy; Cedar evaluates runtime ABAC decisions; evidence collectors map controls/artifacts to OSCAL/NIST 800-53 outputs.

6. **What is deployed by default?**  
   The Helm chart (`charts/ztacore`) and overlays under `gitops/overlays/` (dev/prod/bigbang), plus operators and `ztactl` CLI.

7. **Does it work outside DoD environments?**  
   Yes. The components and controls are general-purpose; IL4/IL5 hardening/FIPS/air-gap paths are the primary packaging focus.

8. **What are the main components in this repo?**  
   `charts/ztacore`, `cli/ztactl`, `operators/*`, `cedar-evaluator`, `compliance/`, `docs/`, `scripts/`, `.github/workflows/`.

## Security & Compliance

9. **What is the FIPS status?**  
   The repo includes a GOFIPS140 build path, FIPS overlay/values, readiness/evidence scripts, and docs. Full FIPS runtime validation and formal module/lab claims require environment-specific validation (tracked in FIPS issues).

10. **What compliance artifacts are included?**  
    NIST 800-53 Rev 5 control mappings, OSCAL component/POA&M templates, STIG/scan helpers (`make scan`), and evidence generation (`ztactl evidence`, `scripts/fips-*`).

11. **How are vulnerabilities handled?**  
    See `SECURITY.md` for reporting. CI includes security scans (Trivy/Checkov/kube-score/markdownlint/golangci-lint as configured).

12. **How are releases signed/provenanced?**  
    Cosign keyless signing and SBOM generation are wired in release/air-gap workflows; SLSA provenance workflow is configured (`.github/workflows/slsa-provenance.yml`). Operational key/HSM/release process hardening remains tracked.

## Open Source / Governance

13. **What is the license?**  
    Apache 2.0 (`LICENSE`).

14. **How is the project governed?**  
    Maintainer-based governance documented in `GOVERNANCE.md` and `MAINTAINERS.md`; contributions via `CONTRIBUTING.md`; conduct via `CODE_OF_CONDUCT.md`.

15. **Is the project vendor-neutral?**  
    The goal is vendor-neutral, open governance. The distribution integrates upstream OSS components (SPIFFE/SPIRE, Cilium, OPA Gatekeeper, Cedar) rather than replacing them.

16. **How can contributors get involved?**  
    Open issues/PRs in `ztacore/ztacore-distro`, follow `CONTRIBUTING.md`, and use project discussions/issues for proposals.

## Adoption & Roadmap

17. **Who is using it today?**  
    The project targets DoD/platform teams; public adopter names are being finalized (tracked in CN-01). Placeholder adopters in the sandbox draft must be replaced with confirmed references.

18. **What is the roadmap?**  
    See `ROADMAP.md`. Near-term tracked work includes FIPS hardening validation, air-gap packaging/testing, Iron Bank packaging, and CNCF sandbox readiness.

19. **What does "sandbox-ready" mean for this project?**  
    Clear scope/governance/docs, working install path, security process, and an honest public story. Remaining gaps (adopters, TOC process, site, some infra-dependent validation) are tracked as issues.

## Operations

20. **How does a user try it quickly?**  
    `git clone https://github.com/ztacore/ztacore-distro.git && cd ztacore-distro && make demo` (requires Docker/kubectl/Helm/kind). For real clusters, use `ztactl deploy` with an overlay; for disconnected environments, use `ztactl airgap` bundle/validate/pull/deploy.
