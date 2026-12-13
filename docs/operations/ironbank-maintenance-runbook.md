# Iron Bank Maintenance Runbook

## Purpose

Operational runbook for maintaining ZTA Core Distro Iron Bank-compatible images and the submission package after initial submission.

## Triggers

- New ZTA Core release/tag
- Upstream base-image CVE or digest update
- Iron Bank finding / hardening feedback
- Dependency or chart version bump affecting shipped images

## Routine Maintenance (per release)

1. **Refresh inventory**
   - Update `docs/operations/ironbank-image-inventory.md` / `.csv` (`make ironbank-inventory` if applicable).
   - Confirm image list matches `charts/ztacore/values.yaml` and `values-ironbank.yaml`.

2. **Rebuild & scan**
   - Build images (multi-arch where required).
   - Run CI gates: Trivy (no fixable > Medium), Checkov (no Critical/High), helm lint/kube-score.
   - Regenerate SBOMs (syft SPDX + CycloneDX).

3. **Harden / remediate**
   - Apply `docs/operations/ib13-image-hardening-checklist.md` to each changed image.
   - Update dependency pinning notes (`docs/operations/ib21-dependency-pinning-audit.md`) when digests/tags change.

4. **Sign & attest**
   - Cosign keyless sign images/chart/SBOMs (GitHub OIDC) per release workflow.
   - Record digests in release notes / inventory.

5. **Update submission package**
   - Refresh `scripts/ib-package.sh` output (Iron Bank submission archive).
   - Validate OSCAL/STIG evidence artifacts (`ztactl evidence`, compliance scripts).

6. **Submit / sync**
   - Push updated source refs/images per Iron Bank process.
   - Track findings in issues; link remediation commits to finding IDs.

## CVE Response

- **Critical/High:** patch or mitigate within 7 days; rebuild, rescan, resubmit.
- **Medium:** patch in next scheduled release or sooner if fix is trivial.
- **No-fix-yet:** document in POA&M/VEX-equivalent note with compensating controls; track upstream.

## Evidence to Retain

- SBOMs (SPDX/CycloneDX) + signatures
- Scan reports (Trivy/Checkov/kube-bench/STIG where run)
- Image digests and provenance/SLSA attestations
- OSCAL/POA&M outputs for the release
- Change log entry mapping CVE/finding -> fix

## Ownership

- Primary: DevOps/Release maintainer
- Security review: Security lead
- Approval: Maintainer on-call for release
