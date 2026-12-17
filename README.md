<!-- markdownlint-disable MD041 -->
<div align="center">

# ZTA Core Distro

**Production-hardened Zero Trust distribution for DoD IL4/IL5 — workload identity, microsegmentation, policy
enforcement, and compliance evidence in one version-pinned stack.**

[![License](https://img.shields.io/badge/License-Apache--2.0-22c55e.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-0.2.0--gtm-0ea5e9.svg)](VERSION)
[![Go](https://img.shields.io/badge/Go-1.26.12-00ADD8?logo=go&logoColor=white)](go.work)
[![Kubernetes](https://img.shields.io/badge/Kubernetes-Helm%20chart-326CE5?logo=kubernetes&logoColor=white)](charts/ztacore/Chart.yaml)

[Quick Start](#quick-start) • [Deployment](#deployment-model) • [Compliance](#compliance--evidence) •
[Docs](#documentation)

</div>

---

## Overview

ZTA Core Distro packages the core building blocks of a Zero Trust architecture into an opinionated, auditable baseline:

-   **Identity:** SPIFFE/SPIRE workload identity and mTLS foundations
-   **Microsegmentation:** Cilium network policy and eBPF-based enforcement
-   **Admission control:** OPA Gatekeeper (Rego) policies
-   **Runtime authorization:** Cedar-based ABAC evaluation
-   **Evidence:** OSCAL/NIST 800-53 mapping artifacts and compliance scan outputs

The goal is to reduce bespoke integration work by shipping policy, deployment overlays, operators, and evidence
tooling together.

## Status and Claims

-   Current release: `v0.2.0-gtm` (2026-12-11).
-   FIPS 140-3 validation, CAVP/lab results, CNCF Sandbox acceptance, FedRAMP
  authorization, Iron Bank approval, and production-customer status are **not**
  claimed. A FIPS-enabled build is not FIPS 140-3 validation.
-   See `docs/development/fips-progress.md`, `ROADMAP.md`, `SECURITY.md`, and
  `CNCF_SANDBOX_APPLICATION.md` for evidence and boundaries.

## Quick Start

### Prerequisites

-   Docker
-   `kubectl`
-   Helm
-   kind

### Run the local demo

```bash
git clone https://github.com/ztacore/ztacore-distro.git
cd ztacore-distro
make demo
```

The demo target creates a kind cluster, installs the ZTA Core chart, deploys demo workloads, and runs verification
checks.

### Deploy to a cluster

```bash
ztactl deploy -f gitops/overlays/prod/values-prod.yaml --overlay prod
```

For air-gapped environments:

```bash
ztactl bundle create --version 0.2.0 --output dist/airgap/bundle.json
ztactl airgap validate --bundle dist/airgap/bundle.json
ztactl airgap pull --bundle dist/airgap/bundle.json --to-registry <registry>
ztactl airgap deploy --bundle dist/airgap/bundle.json --registry <registry>
```

The disconnected path requires a complete bundle with image digests and a verified
image mapping. Full cluster deploy and runtime policy enforcement are not claimed
by this README; see `docs/operations/air-gap-deployment.md` and the air-gap
issue status for current evidence/blockers.

## Deployment Model

| Component | Role |
| --- | --- |
| SPIFFE/SPIRE | Workload identity and trust bundle distribution |
| Cilium | NetworkPolicy/mTLS microsegmentation and observability |
| OPA Gatekeeper | Admission-time policy enforcement |
| Cedar | Runtime ABAC policy evaluation |
| ztactl / operators | Deployment, evidence generation, and control-plane helpers |

Deployment overlays live under `gitops/overlays/` (e.g. `dev`, `prod`, `bigbang`).

## Compliance & Evidence

ZTA Core includes in-repo compliance artifacts and tooling:

-   NIST 800-53 Rev 5 control mappings: `compliance/oscal/control-mappings/`
-   OSCAL component/POA&M templates: `compliance/oscal/`
-   STIG/scan helpers: `compliance/stig/`, `make scan`
-   Evidence generation: `ztactl evidence` and `scripts/fips-*.py` / `scripts/fips-*.sh`

FIPS hardening artifacts (GOFIPS140 build path, FIPS overlay, readiness/evidence scripts) are included; see the
FIPS docs below for current status and validation steps.

## Repository Layout

```text
.
├── charts/ztacore/          # Helm chart + values overlays
├── cli/ztactl/              # CLI (deploy, evidence, airgap, fips)
├── operators/               # Classification labeler, trust-bundle sync, evidence collector
├── cedar-evaluator/         # Cedar policy evaluator (Rust)
├── compliance/              # OSCAL mappings/templates, STIG/scan assets
├── docs/                    # Architecture, operations, development docs
├── gitops/                  # Environment overlays
├── scripts/                 # Build, FIPS, scan, packaging helpers
└── .github/workflows/       # CI, release, air-gap, security workflows
```

## Development

Common targets:

```bash
make build
make test
make lint
make scan
make build-fips
make verify-fips
```

See `make help` for the full target list.

## Documentation

-   [Architecture](docs/architecture/) — decisions, data flows, threat model
-   [Operations](docs/operations/) — runbooks and troubleshooting
-   [FIPS build (dev)](docs/development/fips-build.md) — FIPS build/verify workflow
-   [FIPS progress](docs/development/fips-progress.md) — current readiness status
-   [FIPS deployment guide](docs/operations/fips-deployment-guide.md) — deployment/validation guidance
-   [Air-gap deployment](docs/operations/air-gap-deployment.md) — disconnected deployment runbook
-   [CNCF Sandbox application](CNCF_SANDBOX_APPLICATION.md) — sandbox application draft
-   [Contributing](CONTRIBUTING.md) — contribution workflow
-   [Security policy](SECURITY.md) — vulnerability reporting
-   [Governance](GOVERNANCE.md) — project governance

## License

Apache 2.0. See [LICENSE](LICENSE).
