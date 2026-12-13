#!/usr/bin/env bash
set -euo pipefail

# Assemble a local Iron Bank submission package from repo artifacts.
# Produces dist/ironbank/ztacore-ib-submission-<version>.tar.gz

ROOT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)
cd "$ROOT_DIR"

VERSION="${1:-$(cat VERSION 2>/dev/null || echo 0.0.0-dev)}"
OUT_DIR="dist/ironbank"
PKG_DIR="$OUT_DIR/package"
ARCHIVE="$OUT_DIR/ztacore-ib-submission-${VERSION}.tar.gz"

rm -rf "$PKG_DIR"
mkdir -p "$PKG_DIR"/{docs,charts,compliance,scripts,manifests}

cp -a charts/ztacore "$PKG_DIR/charts/"
cp -a compliance "$PKG_DIR/"
cp -a docs/operations/ironbank-image-inventory.md "$PKG_DIR/docs/" 2>/dev/null || true
cp -a docs/operations/ironbank-image-inventory.csv "$PKG_DIR/docs/" 2>/dev/null || true
cp -a docs/operations/ib13-image-hardening-checklist.md "$PKG_DIR/docs/" 2>/dev/null || true
cp -a docs/operations/ib21-dependency-pinning-audit.md "$PKG_DIR/docs/" 2>/dev/null || true
cp -a docs/operations/ironbank-maintenance-runbook.md "$PKG_DIR/docs/" 2>/dev/null || true
cp -a docs/architecture/ironbank-base-image-decisions.md "$PKG_DIR/docs/" 2>/dev/null || true
cp -a docs/operations/air-gap-deployment.md "$PKG_DIR/docs/" 2>/dev/null || true
cp -a scripts/verify-fips.sh scripts/fips-build-report.sh scripts/generate-ironbank-inventory.py "$PKG_DIR/scripts/" 2>/dev/null || true
cp -a Makefile README.md LICENSE SECURITY.md "$PKG_DIR/" 2>/dev/null || true

# include generated evidence artifacts if present
if [ -d dist ]; then
  mkdir -p "$PKG_DIR/evidence"
  for f in dist/fips-*.json dist/*.sbom.* dist/*.sarif; do
    [ -e "$f" ] && cp -a "$f" "$PKG_DIR/evidence/" || true
  done
fi

tar -czf "$ARCHIVE" -C "$OUT_DIR" package
echo "Created $ARCHIVE"
