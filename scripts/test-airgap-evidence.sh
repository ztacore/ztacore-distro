#!/usr/bin/env bash
set -euo pipefail

# Air-gap evidence smoke test (#102): proves ztactl evidence generation works offline
# and produces structurally valid OSCAL component-definition JSON.
#
# Requirements: go (to build/run ztactl), python3 (for JSON checks)

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

for bin in go python3; do
  command -v "$bin" >/dev/null 2>&1 || { echo "missing required binary: $bin" >&2; exit 1; }
done

tmp="$(mktemp -d)"
cleanup() { rm -rf "$tmp"; }
trap cleanup EXIT

echo "==> generating OSCAL evidence (offline/local)"
go run ./cli/ztactl/cmd/ztactl evidence -o "$tmp/evidence.oscal.json" | tail -5

echo "==> validating basic OSCAL structure"
python3 - "$tmp/evidence.oscal.json" <<'PY'
import json, sys
doc = json.load(open(sys.argv[1]))
cd = doc.get("component-definition")
assert isinstance(cd, dict), "missing component-definition"
meta = cd.get("metadata")
assert isinstance(meta, dict), "missing metadata"
assert meta.get("oscal-version") == "1.1.3", "unexpected oscal-version"
assert isinstance(cd.get("components"), list) and cd["components"], "missing components"
print("ok: component-definition present, oscal-version=1.1.3, components non-empty")
PY

echo "PASS: airgap evidence generation (offline)"
