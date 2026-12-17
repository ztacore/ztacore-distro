# Security Policy

**Last Updated:** 2026-12-17
**Version:** 1.1

## Supported Versions

| Version | Supported |
| ------- | --------- |
| 0.2.x (current: `v0.2.0-gtm`) | ✅ |
| 0.1.x (`v0.1.8-gtm`, `v0.1.6-gtm`, `v0.1.1-gtm`, `v0.1.0-gtm`) | ❌ EOL |

Only the current minor line receives security updates. Upgrade promptly. Earlier
0.1.x releases are EOL and should not be used for new deployments.

## Reporting a Vulnerability

**Do not report security vulnerabilities via public GitHub issues.**

### Preferred: GitHub Security Advisories

Use the private vulnerability reporting / Security Advisories flow:

<https://github.com/ztacore/ztacore-distro/security/advisories/new>

Include:

-   Description of the vulnerability
-   Steps to reproduce
-   Affected versions/components
-   Potential impact (CVSS score if known)
-   Suggested fix (if any)
-   Your contact information

### Private vulnerability reporting status (verified 2026-12-17)

Private vulnerability reporting is **enabled** for `ztacore/ztacore-distro`.
The repository API returned `{"enabled": true}` on 2026-12-17, and the
**Report a vulnerability** flow is served at the Security Advisories link
above (GitHub requires sign-in to submit a report). Do not use the superseded
email addresses that appeared in earlier revisions of this document.

If GitHub reports the advisory flow as unavailable, open a minimal public
issue asking a maintainer to restore private reporting **without disclosing
vulnerability details**, or contact a maintainer through their GitHub profile
listed in `MAINTAINERS.md`.

### Response Timeline (targets)

| Severity (CVSS) | Acknowledgment | Initial Assessment | Fix Target | Disclosure |
| ----------------- | -------------- | ------------------ | ---------- | ---------- |
| Critical (≥ 9.0) | 24 hours | 72 hours | 7 days | 30 days |
| High (7.0–8.9) | 48 hours | 5 days | 14 days | 45 days |
| Medium (4.0–6.9) | 5 days | 10 days | 30 days | 90 days |
| Low (< 4.0) | 10 days | 30 days | Next release | Next release |

These are internal targets, not contractual guarantees.

## Vulnerability Handling Process

1.  **Acknowledgment:** Security team confirms receipt within the target SLA.
2.  **Triage:** Assess validity, impact, and affected components.
3.  **Fix Development:** Private fork/branch, minimal fix, tests added.
4.  **Testing:** CI + manual verification, regression tests.
5.  **Release:** Patch release with security label, signed artifacts.
6.  **Disclosure:** Public advisory after fix is available (coordinated with reporter).
7.  **CVE Request:** Project requests a CVE for tracked vulnerabilities.

## Scope

### In Scope

-   ZTA core Distro operators (classification-labeler, SPIRE-trust-bundle-sync, policy-evidence-collector)
-   CLI (`ztactl`)
-   Helm charts and Kustomize overlays
-   Rego policies (Gatekeeper constraints)
-   Cedar policies (runtime ABAC)
-   CI/CD pipeline (supply chain)
-   Demo environment (kind-based)

### Out of Scope

-   Upstream dependencies (SPIRE, Cilium, OPA, Cedar, Kubernetes) — report to their security processes
-   Infrastructure (GitHub, GHCR, Iron Bank) — report to platform vendors
-   User-deployed configurations (custom policies, values) — user responsibility
-   Social engineering, physical security, operational security

## Supply Chain Security

### Build Integrity

-   Releases are built by GitHub Actions (`release.yaml` on tag push or manual dispatch).
-   Reproducible-build evidence is **not** asserted; rebuild/verification is required before making that claim.
-   The release workflow builds multi-arch images with build-push-action (`sbom: true`, `provenance: true`).
-   It generates SPDX/CycloneDX SBOMs with Syft.
-   It signs images/chart/SBOMs with Cosign (keyless OIDC) and uploads signatures/attestations.
-   SLSA level is **not** asserted unless an attestation is inspected and validated.

### Dependency Management

-   `.github/dependabot.yml` is configured for automated dependency updates.
-   Go dependencies are checksummed in `go.sum` per module.
-   Helm chart dependencies are pinned where present.
-   The four default Go images and their distroless variants are checked by
  `scripts/fips-image-base-check.sh` / `scripts/fips-distroless-check.sh` for
  digest-pinned ubi/distroless bases and `GOFIPS140` build args. Opt-in FIPS
  images use `ubi9-fips`/`distroless-fips` bases. Not every image in the
  inventory is asserted to be digest-pinned; verify each artifact before use.

### Image and Artifact Signing

The release workflow signs images, the Helm chart, and SBOMs with Cosign using
GitHub OIDC. GHCR packages are private; anonymous access returns `DENIED`.
Authenticate to the registry before verifying private artifacts.

For current/future releases produced by `release.yaml` in
`ztacore/ztacore-distro`, use the current repository identity:

```bash
# Helm chart (OCI)
cosign verify \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  --certificate-identity-regexp '^https://github.com/ztacore/ztacore-distro/\.github/workflows/release\.yaml@refs/(tags/v.*|heads/main)$' \
  ghcr.io/ztacore/ztacore:0.2.0-gtm

# Container images
for component in classification-labeler spire-trust-bundle-sync policy-evidence-collector ztactl; do
  cosign verify \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    --certificate-identity-regexp '^https://github.com/ztacore/ztacore-distro/\.github/workflows/release\.yaml@refs/(tags/v.*|heads/main)$' \
    "ghcr.io/ztacore/${component}:0.2.0-gtm"
done
```

The `v0.2.0-gtm` release also publishes `ztacore-0.2.0-gtm.tgz`, SPDX/CycloneDX
SBOMs, and binary archives. Private GHCR package manifests returned `DENIED`
without credentials, and unpublished/wrong names returned `MANIFEST_UNKNOWN` or
`NAME_UNKNOWN`; authenticate before verifying and treat `MANIFEST_UNKNOWN` as
"not published under that name", not as a signature failure.

For published v0.2.0-gtm SBOM blobs, the verified signature uses the identity
observed at signing time:

```text
https://github.com/ztacore-distro/ztacore-distro/.github/workflows/release.yaml@refs/tags/v0.2.0-gtm
```

This differs from the current repository path (`ztacore/ztacore-distro`). That
is a provenance/rename discrepancy, not a valid current-repo identity. Verify the
blob with the observed identity only when you have established that the artifact
came from that signing identity; investigate the rename/release provenance before
trusting v0.2.0-gtm artifacts under the current identity.

Example for the published v0.2.0-gtm SBOM (downloaded with the release):

```bash
cosign verify-blob \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  --certificate-identity-regexp '^https://github.com/ztacore-distro/ztacore-distro/\.github/workflows/release\.yaml@refs/tags/v0\.2\.0-gtm$' \
  --signature ztacore-0.2.0-gtm.sbom.spdx.json.sig \
  --certificate ztacore-0.2.0-gtm.sbom.spdx.json.pem \
  ztacore-0.2.0-gtm.sbom.spdx.json
```

Audit result (2026-12-17): the v0.2.0-gtm SBOM blob signature verifies under
the observed identity above. Private GHCR chart/image manifests returned
`DENIED` without credentials, and unpublished/wrong names returned
`MANIFEST_UNKNOWN` or `NAME_UNKNOWN`; they were not anonymously verified.

### DoD / Federal Compliance Status

| Area | Status | Boundary |
| ---- | ------ | -------- |
| STIG | Helpers/readiness checks exist | No claim that all images/manifests scan clean or that a STIG audit is complete |
| FIPS 140-3 | Go FIPS build path (`GOFIPS140=v1.26.0`, Go 1.26.12) and Cedar `aws-lc-fips` | FIPS-enabled build ≠ FIPS 140-3 validation; no CAVP result, lab validation, certificate, or complete-system claim |
| RMF/ATO | OSCAL mappings/templates and evidence collectors exist | No ATO, authorization, or FedRAMP approval is claimed |

## Security Best Practices for Users

### Deployment

-   Use Iron Bank-approved images where required or available.
-   Enable PodSecurity admission (restricted profile).
-   Enforce NetworkPolicies (Cilium default-deny).
-   Use External Secrets Operator + Vault (no secrets in Git).
-   Enable audit logging on all clusters.

### Configuration

-   Set `global.ironBank: true` where the Iron Bank overlay is required.
-   Pin image tags to digests where your process requires it.
-   Enable `global.stigProfile` for your environment.
-   Review and customize `classification` labels per namespace.
-   Follow the SPIRE CA rotation runbook; automation is not asserted.

### Monitoring

-   Deploy Hubble (Cilium observability) for network flows.
-   Alert on Gatekeeper constraint violations.
-   Monitor SPIRE registration entry anomalies.
-   Collect Cedar audit logs for authorization decisions.
-   Forward logs to SIEM (Splunk, Elastic, etc.).

## Security Contacts

| Role | Contact |
| ---- | ------- |
| Security Team | GitHub Security Advisories (private reporting) |
| TSC Chair / Maintainer On-Call | See `MAINTAINERS.md`; use advisories for sensitive matters |

No security email address is published. Reports are handled through GitHub
Security Advisories; private vulnerability reporting was enabled and verified
against the repository API on 2026-12-17.

## Acknowledgments

We thank all security researchers who responsibly disclose vulnerabilities.
Contributors are credited in security advisories (unless anonymity is requested).

---

**Last Updated:** 2026-12-17
**Version:** 1.1
