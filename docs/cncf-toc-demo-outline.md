# CNCF TOC Demo Outline (10 min)

Target: 10-minute demo + 5-minute Q&A. Ground claims in what the repo/demo actually shows.

## 1. Problem (1 min)

- Teams assembling Zero Trust on Kubernetes must integrate identity, segmentation, policy, and evidence separately.
- Regulated/DoD-oriented environments need auditable, version-pinned baselines.

## 2. What ZTA Core Distro Is (1 min)

- Version-pinned distro: SPIFFE/SPIRE (identity), Cilium (microsegmentation), OPA Gatekeeper (admission), Cedar (runtime ABAC), OSCAL/NIST 800-53 evidence tooling.
- Deliverables: Helm chart, overlays, operators, `ztactl` CLI, compliance artifacts.

## 3. Architecture (1 min)

- Show diagram/flow: workload identity -> policy decision points -> enforcement -> evidence artifacts.
- Point to `docs/architecture/` and `charts/ztacore/`.

## 4. Live Demo (5 min)

1. `make demo` (kind cluster + install + demo workloads + verify).
2. Show `ztactl` status/deploy flow (`ztactl deploy -f gitops/overlays/prod/values-prod.yaml --overlay prod` as reference).
3. Show policy/evidence output (OSCAL/evidence artifacts, scan targets) — use pre-captured output if cluster time is tight.

## 5. Security / Compliance / Air-Gap (1 min)

- NIST 800-53 mappings + OSCAL templates + scan helpers.
- FIPS build/readiness artifacts (GOFIPS140 path) — status stated honestly.
- Air-gap bundle workflow (`ztactl bundle/airgap ...`) for disconnected environments.

## 6. Project Health & Ask (1 min)

- Apache 2.0, GOVERNANCE/MAINTAINERS/CONTRIBUTING/SECURITY/CODE_OF_CONDUCT/ROADMAP.
- Ask: CNCF Sandbox for neutral governance/community visibility.
- Roadmap: FIPS validation, air-gap E2E, Iron Bank path, adopter confirmation.

## Backup / Risks

- If live demo fails: use recorded terminal/output.
- Avoid claiming FIPS validation/certification beyond what is evidenced.
- Confirm adopter names before presenting.
