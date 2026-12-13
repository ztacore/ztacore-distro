# Air-Gap Bundle Versioning Strategy

## Scope

Defines how ZTA Core air-gap bundles are versioned, named, and validated.

## Version Format

- Bundle manifests use semantic versioning: `MAJOR.MINOR.PATCH` (e.g., `0.2.0`).
- The bundle `version` field in the manifest MUST match the release tag/version it was built from (e.g., `v0.2.0-gtm` release produces bundle version `0.2.0` unless explicitly overridden).
- Pre-release bundles use semver pre-release suffixes (e.g., `0.2.0-rc.1`).

## Bundle Identity

- A bundle is identified by: `name` + `version` + manifest digest.
- The immutable reference for distribution is the OCI artifact digest (sha256) produced by `ztactl bundle push` / ORAS.
- Human-readable tags may move; operators MUST record/pin the digest for audit.

## Compatibility

- `MAJOR` bump: breaking changes to bundle schema, required inputs, or deployment contracts.
- `MINOR` bump: backward-compatible additions (new images/components, optional fields).
- `PATCH` bump: backward-compatible fixes (image rebuilds, CVE fixes, metadata corrections).

## Manifest Schema

- Schema: `docs/architecture/airgap-bundle-schema.json`
- Example: `docs/architecture/bundle-v0.2.0.example.yaml`
- CI/release should validate generated manifests against the schema before publishing.

## Naming

- OCI repository: `ghcr.io/ztacore/ztacore-airgap-bundle` (or configured registry mirror)
- Tag: `v<semver>` (e.g., `v0.2.0`)
- File artifact (when exported): `ztacore-airgap-bundle-<version>.json`

## Verification

Operators verify before import/deploy:
1. `ztactl bundle pull <ref>` (or ORAS pull) by digest.
2. Validate manifest against schema.
3. Verify cosign signatures/attestations for the bundle and component images/SBOMs.
4. Confirm image digests match the manifest.
