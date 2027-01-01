# Agent Instructions — ztacore-distro

## Purpose

ZTA Core Distro — production-hardened Zero Trust distribution for DoD IL4/IL5:
workload identity, microsegmentation, policy enforcement, and compliance evidence
in one version-pinned stack.

## Architecture

Top-level layout:

-   `bigbang/` — Big Bang umbrella deployment
-   `charts/` — Helm charts
-   `compliance/` — compliance evidence and mappings
-   `config/` — configuration
-   `demo/` — demo assets
-   `docs/` — public product documentation
-   `editors/` — editor integrations
-   `fedramp-high/`, `ironbank/` — compliance artifacts
-   `gitops/`, `manifests/`, `operators/` — deployment artifacts
-   `policies/` — policy definitions
-   `scripts/`, `tools/`, `bin/` — tooling
-   `spire/` — SPIRE workload identity
-   `website/` — docs site

See `README.md` for usage and `CONTRIBUTING.md` for contribution flow.
For deeper design/architecture notes, use the docs that are part of the public
product surface. Internal plans and specs live in the workspace hub under
`internal/ztacore-distro/`, not in this repo.

## Conventions

-   Commit atomically with a clear message.
-   Never commit secrets, credentials, `.env` files, or private keys.
-   Internal plans/notes belong in the hub's `internal/ztacore-distro/`, not here.
