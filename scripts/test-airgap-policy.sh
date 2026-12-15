#!/usr/bin/env bash
set -euo pipefail

# Air-gap policy functional smoke (#100): offline policy validation (allow/deny).
# Proves policy artifacts are testable without internet. Cluster enforcement
# (Gatekeeper/Cedar runtime deny/allow in disconnected kind) still requires #98/#99.
#
# Requirements: opa, python3

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

for bin in opa python3; do
  command -v "$bin" >/dev/null 2>&1 || { echo "missing required binary: $bin" >&2; exit 1; }
done

echo "==> Gatekeeper/Rego policy tests (allow/deny)"
opa test policies/rego -v

echo "==> Cedar policy artifact sanity checks"
python3 - <<'PY'
import json, glob, pathlib
schema = json.load(open('policies/cedar/schema.json'))
assert isinstance(schema, dict) and schema, 'cedar schema must be a non-empty JSON object'
policies = sorted(glob.glob('policies/cedar/policies/*.cedar'))
assert policies, 'no cedar policies found'
required = [
    '01-workload-read-own-namespace.cedar',
    '02-workload-write-own-namespace.cedar',
    '03-classification-no-read-up.cedar',
    '04-classification-no-write-down.cedar',
    '05-admin-full-access.cedar',
    '06-deploy-requires-evidence.cedar',
    '07-cross-trust-domain-deny.cedar',
]
names = {pathlib.Path(p).name for p in policies}
missing = [r for r in required if r not in names]
assert not missing, f'missing cedar policies: {missing}'
for p in policies:
    text = open(p).read().strip()
    assert text, f'empty policy: {p}'
    assert ('permit(' in text) or ('forbid(' in text), f'policy missing permit/forbid: {p}'
print(f'ok: cedar schema valid JSON, {len(policies)} policy files present')
PY

echo "PASS: airgap policy smoke (offline artifact validation)"
