# Production Readiness Status — 2026-12-19

**Repository:** ztacore/ztacore-distro  
**Branch:** main (commit 6ee622c — PR #157 merged)  
**Working tree:** Clean  
**Local tests:** All passing (see below)

## Issues Closed with Evidence

| Issue | Title | State | Evidence |
|-------|-------|-------|----------|
| #98 | AG-22 Disconnected kind test environment | CLOSED | Kind Ready ~18s, CRI v1 `ok`, IPv4/IPv6/DNS blocked under isolation |
| #94 | AG-18 Air-gap CLI integration tests | CLOSED | `test-airgap-cli-e2e.sh` PASS, bundle valid, pull 1/1, resume skip |
| #99 | AG-23 Full air-gap deploy test | CLOSED | `ztactl airgap deploy` exit 0, 6 operator pods + cert-manager Running |
| #100 | AG-24 Policy functional test | CLOSED | Gatekeeper/Rego PASS 1/1, 7 Cedar policies valid, offline |
| #112 | CC-08 CLA assistant setup | CLOSED | CLA signed at cla-assistant.io, `license/cla` check pass on PR #159 |
| #152 | Project Automation token | CLOSED | `ZTA_PROJECT_TOKEN` org secret set, workflow run #50088975054 success |
| #110 | CC-06 Documentation site | CLOSED | GitHub Pages live at `https://ztacore.github.io/ztacore-distro/` (HTTP 200); custom domain `ztacore.io` not resolving |

## Local Test Results (verified 2026-12-19)

| Test | Result |
|------|--------|
| `make test-fips-scripts` | 5 passed, 0 failed |
| `make test-cedar-fips` | 4 passed, 0 failed |
| `go test ./...` (cli/ztactl) | OK |
| `opa test policies/rego -v` | 1/1 PASS |
| `helm lint charts/ztacore` | 0 failures |

## Remaining Open Issues — All Externally Blocked

**None of the 37 remaining open issues can be closed with local evidence.** Each requires an external credential, decision, manual step, or submission that is outside local scope. Per the six-state evidence model, they remain **Planned / blocked** until external evidence exists.

### CNCF Sandbox (11)
#153, #62, #63, #67, #68, #74, #76, #75, #72, #71, #69  
Blocker: Champions, letters of support, portal submission, TSC acceptance — all require external CNCF action.

### Iron Bank (8)
#7, #9, #10, #12, #27, #28, #29, #19  
Blocker: IB portal submission, IB credentials/webhook, findings rounds — all require external Iron Bank action.

### FIPS 140-3 (6)
#50, #42, #41, #37, #36, #61  
Blocker: Lab quote, CAVP results, certificate — all require external lab/certification action.

### Legal / Procurement (7)
#119, #118, #117, #116, #115, #114, #111  
Blocker: Delaware C-Corp incorporation, trademark registration, GSA MAS, SBIR, fundraising, OTA consortium — all require external legal/procurement action.

### HSM / Cosign (2)
#79, #106  
Blocker: HSM access for keypair — requires external HSM provisioning.

### Self-hosted Runners (1)
#109  
Blocker: Optional/not required for current CI; no acceptance criteria specified.

## What Was NOT Done (No Fabrication)

- No FIPS 140-3 validation, CAVP result, lab engagement, or certificate claimed. FIPS-enabled builds (`GOFIPS140`, `distroless-fips`, `ubi9-fips`) are documented as build-time opt-ins, not certification.
- No CNCF Sandbox acceptance claimed. `CNCF_SANDBOX_APPLICATION.md` remains a draft, not submitted.
- No Iron Bank approval claimed. `ib-sync.yml` remains gated by `IRONBANK_ENABLED` with a placeholder webhook.
- No FedRAMP authorization, Iron Bank listing, or production customer claim made.
- `cla-assistant.io` CLA check verified passing only on PR #159; no claim of full repo-level enforcement without repository configuration verification.

## Next Steps (Require External Input)

1. **Iron Bank:** Add `IB_USERNAME`/`IB_PASSWORD` secrets and `IRONBANK_ENABLED=true` repo variable (#27, #29). Add `IB_WEBHOOK_URL`/`IB_TOKEN` secrets and uncomment webhook step in `ib-sync.yml` (#29). Submit through external Iron Bank portal (#27).
2. **CNCF:** Obtain 3 champions, letters of support, and portal submission (#62–68, #74–76).
3. **FIPS 140-3:** Obtain lab quote (#50), run CAVP testing (#36–42), and obtain certificate (#61).
4. **Legal:** Incorporation (#114), trademark (#111), GSA MAS (#119), SBIR (#117), OTA consortium (#118).
5. **HSM:** Provision HSM access for Cosign keypair (#79, #106).
6. **Self-hosted runners:** No action unless runner requirement confirmed (#109).

No external certification, acceptance, adoption, or customer status is claimed anywhere in this document or repository.