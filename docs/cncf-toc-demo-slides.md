---
marp: true
title: ZTA Core Distro — CNCF Sandbox Demo
description: 10-minute TOC demo deck for ZTA Core Distro
paginate: true
---

# ZTA Core Distro

**Version-pinned Zero Trust baseline for Kubernetes (DoD/regulated environments)**

- Apache 2.0
- SPIFFE/SPIRE + Cilium + OPA Gatekeeper + Cedar + OSCAL evidence
- Repo: https://github.com/ztacore/ztacore-distro

<!-- Speaker: 30s intro. State this is a distro/baseline, not a new control plane. -->

---

## Problem

Teams building Zero Trust on Kubernetes assemble identity, segmentation, policy, and evidence separately.

For regulated / DoD-oriented environments this creates:
- inconsistent baselines
- weak auditability
- slow accreditation / ATO evidence collection
- risky upgrades (unpinned component drift)

<!-- 1 min. Keep concrete. -->

---

## What ZTA Core Distro Is

A **version-pinned, auditable** Kubernetes ZTA bundle:

- **Identity:** SPIFFE/SPIRE workload identity
- **Microsegmentation:** Cilium network policy / eBPF datapath
- **Admission policy:** OPA Gatekeeper
- **Runtime ABAC:** Cedar
- **Evidence:** OSCAL / NIST 800-53 mapping artifacts + `ztactl` evidence tooling

Deliverables: Helm chart + overlays, operators, CLI, docs, compliance artifacts.

---

## Architecture (Flow)

1. Workload gets SPIFFE identity (SPIRE)
2. Network access constrained (Cilium)
3. Admission/policy enforced (Gatekeeper / Cedar)
4. Evidence generated for controls (OSCAL / scan artifacts)

**Repo references**
- `docs/architecture/`
- `charts/ztacore/`
- `gitops/overlays/`
- `cli/ztactl/`

<!-- Show architecture doc/diagram from docs site if available. -->

---

## Live Demo (Happy Path)

```bash
make demo
```

What it shows:
- kind cluster + ZTA Core install
- demo workloads deployed
- verification checks run

Backup: pre-recorded terminal/output (do not block on cluster startup).

---

## Live Demo (Operator / CLI)

```bash
# deploy with overlay
ztactl deploy -f gitops/overlays/prod/values-prod.yaml --overlay prod

# generate evidence (offline)
ztactl evidence -o /tmp/evidence.oscal.json
```

Show:
- version-pinned deployment flow
- evidence artifact generation (OSCAL JSON)

---

## Security / Compliance / Air-Gap

- **NIST 800-53 mappings** + OSCAL evidence generation
- **FIPS readiness** artifacts and checks (GOFIPS140 path) — reported honestly (no certification claim)
- **Air-gap workflow:** bundle/validate/verify/pull/deploy (`ztactl airgap ...`), local-registry e2e smoke scripts/workflows
- **Supply chain:** SBOM/signing/provenance workflows in repo

<!-- Be explicit about what is implemented vs in-progress. -->

---

## Project Health

- License: Apache 2.0
- Governance docs: `GOVERNANCE.md`, `MAINTAINERS.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `ROADMAP.md`
- CI/workflows present; docs site published (GitHub Pages)
- Clear roadmap for hardening and adoption

---

## Roadmap / Ask

**Roadmap (near-term)**
- FIPS validation/certification path (evidence + lab engagement)
- Air-gap disconnected-cluster E2E validation
- Iron Bank packaging/submission path
- Confirm real adopters / production usage

**Ask**
- CNCF Sandbox for neutral governance and community visibility

---

## Backup / Risk Notes

- If live demo fails: use recorded terminal/output + pre-generated evidence.
- Do **not** claim FIPS validation/certification beyond evidenced status.
- Confirm adopter names/logos before presenting.
- Keep demo scoped to repo-verifiable behavior.
