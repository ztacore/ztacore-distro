# FIPS / Iron Bank Image Scaffolds

Scaffolds for rebasing upstream ZTA Core dependency images onto FIPS-oriented bases
(issues #6-#12, #36/#37/#41/#42/#43). These are **build scaffolds**: they pin upstream
versions to chart-pinned app versions and set `GOFIPS140` for Go components, but full
Iron Bank acceptance requires approved base images, hardened build pipeline, and
cluster smoke/scan evidence.

## Version pins (from `charts/ztacore/Chart.yaml`)

| Component | App version | Issue | Local build/smoke |
| --- | ---: | --- | --- |
| SPIRE (server/agent/OIDC) | 1.7.2 | #6/#36 | ✅ built + `--help` smoke (server/agent/OIDC-discovery-provider) |
| Cilium | 1.20.5 | #7/#42 | ⬜ scaffold only (BPF/llvm/BoringSSL toolchain required) |
| Gatekeeper | v3.23.1 | #8/#43 | ✅ built + `--help` smoke (manager) |
| Cedar sidecar | (repo) | #9 | repo Dockerfile already distroless static |
| ZTA operators | (repo) | #10 | distroless Dockerfiles present |
| cert-manager (controller/webhook/cainjector/acmesolver/startupapicheck) | v1.21.3 | #11 | ✅ all 5 images built+smoke (`--help`): controller, webhook, cainjector, acmesolver, startupapicheck |
| external-secrets | v2.15.0 | #12 | ✅ controller/root binary built+smoke |

## Iron Bank-approved base guidance (scope)

For Iron Bank submission, runtime/builder bases should be switched to Iron Bank-approved images
(registry1.dso.mil) per the component's Iron Bank ticket. Common approved bases:

-   `registry1.dso.mil/ironbank/redhat/ubi/ubi9-minimal` (runtime/base)
-   `registry1.dso.mil/ironbank/redhat/ubi/ubi9` (builder where needed)
-   `registry1.dso.mil/ironbank/opensource/golang/golang` (Go builder, version as approved)
-   `registry1.dso.mil/ironbank/google/distroless/static` (distroless runtime, where approved)

**Blocker:** pulling/verifying `registry1.dso.mil` images requires Iron Bank/Registry1 credentials
and access from an approved environment. This workspace cannot authenticate to registry1.dso.mil,
so base-image substitution is documented but not pull-verified here.

## FIPS scope clarification (#36/#37)

-   **Go components** (SPIRE, Gatekeeper, cert-manager, external-secrets, ZTA operators): use native Go
  FIPS module (`GOFIPS140`) at build time (e.g. `v1.26.0` for Go 1.26; `v1.0.0` accepted by Go 1.27)
  with `GODEBUG=fips140=on|only` at runtime as required. This is the Go boringcrypto/native-module path.
-   **C/C++/BPF components** (Cilium datapath/envoy/openssl-linked parts): BoringSSL/FIPS-aligned toolchain
  is a separate build concern (#7/#42), not the same as Go `GOFIPS140`.
-   **ZTA Go operators gRPC/TLS (#37):** operators already build with `GOFIPS140` arg and distroless Dockerfiles;
  Go TLS/gRPC uses Go crypto, so the GOFIPS140/native-module path applies (not BoringSSL).

Do not claim FIPS 140-3 validation/certification from these Dockerfiles or local smoke tests alone.
