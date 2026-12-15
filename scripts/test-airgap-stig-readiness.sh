#!/usr/bin/env bash
set -euo pipefail

# Air-gap STIG readiness/report smoke (#101): runs local STIG readiness check and
# generates a JSON report using only local inputs/tools.
#
# Requirements: python3

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

command -v python3 >/dev/null 2>&1 || { echo "missing required binary: python3" >&2; exit 1; }

out="${1:-/tmp/ztacore-airgap-stig-readiness.json}"
mkdir -p "$(dirname "$out")"

echo "==> running local STIG readiness check (offline)"
python3 scripts/fips-stig-scan-readiness-check.py --root . --output "$out"

echo "==> report generated: $out"
python3 - "$out" <<'PY'
import json, sys
r = json.load(open(sys.argv[1]))
checks = r.get('checks', [])
statuses = {}
for c in checks:
    statuses[c.get('status')] = statuses.get(c.get('status'), 0) + 1
print('checks:', len(checks), 'statuses:', statuses)
PY

echo "PASS: airgap STIG readiness report generated"
