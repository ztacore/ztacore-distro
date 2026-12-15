# FIPS / Iron Bank Image Scaffolds

Scaffolds for rebasing upstream ZTA Core dependency images onto FIPS-oriented bases
(issues #6-#12, #41). These are **build scaffolds**: they pin upstream versions to
the chart-pinned app versions and set `GOFIPS140` for Go components, but they require
network access to upstream sources and a successful build/smoke test in the target
environment before being considered satisfied.

## Version pins (from `charts/ztacore/Chart.yaml`)

| Component | App version | Issue |
|---|---:|---|
| SPIRE (server/agent/oidc) | 1.7.2 | #6 |
| Cilium | 1.20.5 | #7 |
| Gatekeeper | v3.23.1 | #8 |
| Cedar sidecar | (repo) | #9 |
| ZTA operators | (repo) | #10 |
| cert-manager (3 images) | v1.21.3 | #11 |
| external-secrets (3 images) | v2.15.0 | #12 |

## Notes

- Go components set `ARG GOFIPS140=v1.26.0` / `ENV GOFIPS140=${GOFIPS140}` and build with `CGO_ENABLED=0` where upstream allows.
- UBI 9 minimal is used as the runtime base for UBI-targeted images; distroless static is used for distroless-targeted images.
- "FIPS base image" / "distroless-fips" here is a scaffold only; Iron Bank acceptance requires Iron Bank approved base images and pipeline scans.
- Do not claim FIPS 140-3 validation/certification from these Dockerfiles alone.
