#!/usr/bin/env bash
set -euo pipefail

# Full air-gap deploy test orchestrator (#99).
# Runs the air-gap CLI flow against a prepared disconnected-style kind+local-registry
# environment and then executes offline smoke checks.
#
# Prereqs (prepared ahead of time):
#   - kind cluster + local registry: scripts/airgap-kind-setup.sh
#   - (optional) network isolation: scripts/airgap-kind-disconnect.sh
#   - a bundle manifest with images mirrored/available to the local registry
#   - helm, kubectl, go, python3, opa
#
# Usage:
#   scripts/test-airgap-full-deploy.sh --bundle dist/airgap/bundle.json --registry localhost:5001
#
# Notes:
# - This script does not create the kind cluster; it assumes the env exists.
# - It is intended for disconnected/local-registry environments.

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

BUNDLE=""
REGISTRY=""
CHART="charts/ztacore"
NAMESPACE="ztacore-system"
RELEASE="ztacore"
OVERLAY=""
VALUES=""
INSECURE=1
SKIP_DEPLOY=0

while [ $# -gt 0 ]; do
  case "$1" in
    --bundle) BUNDLE="$2"; shift 2;;
    --registry) REGISTRY="$2"; shift 2;;
    --chart) CHART="$2"; shift 2;;
    --namespace) NAMESPACE="$2"; shift 2;;
    --release) RELEASE="$2"; shift 2;;
    --overlay) OVERLAY="$2"; shift 2;;
    --values) VALUES="$2"; shift 2;;
    --no-insecure) INSECURE=0; shift;;
    --skip-deploy) SKIP_DEPLOY=1; shift;;
    -h|--help) sed -n '1,60p' "$0"; exit 0;;
    *) echo "unknown arg: $1" >&2; exit 2;;
  esac
done

if [ -z "$BUNDLE" ] || [ -z "$REGISTRY" ]; then
  echo "usage: $0 --bundle <bundle.json> --registry <host:port> [--chart charts/ztacore] [--namespace ztacore-system] [--release ztacore] [--overlay file] [--values file] [--skip-deploy]" >&2
  exit 2
fi

for bin in go kubectl helm python3; do
  command -v "$bin" >/dev/null 2>&1 || { echo "missing required binary: $bin" >&2; exit 1; }
done

ZTACTL=(go run ./cli/ztactl/cmd/ztactl)

echo "==> bundle validate"
"${ZTACTL[@]}" airgap validate --bundle "$BUNDLE"

echo "==> bundle verify (manifest)"
"${ZTACTL[@]}" airgap verify --bundle "$BUNDLE"

echo "==> pull/mirror images to local registry"
PULL_ARGS=(airgap pull --bundle "$BUNDLE" --to-registry "$REGISTRY" --resume)
if [ "$INSECURE" -eq 1 ]; then PULL_ARGS+=(--insecure); fi
"${ZTACTL[@]}" "${PULL_ARGS[@]}"

if [ "$SKIP_DEPLOY" -eq 0 ]; then
  echo "==> deploy from mirrored registry"
  DEPLOY_ARGS=(airgap deploy --bundle "$BUNDLE" --registry "$REGISTRY" --chart "$CHART" --namespace "$NAMESPACE" --release "$RELEASE")
  if [ -n "$OVERLAY" ]; then DEPLOY_ARGS+=(--overlay "$OVERLAY"); fi
  if [ -n "$VALUES" ]; then DEPLOY_ARGS+=(--values "$VALUES"); fi
  "${ZTACTL[@]}" "${DEPLOY_ARGS[@]}"

  echo "==> wait for pods"
  kubectl get ns "$NAMESPACE" >/dev/null 2>&1 || { echo "namespace $NAMESPACE not found after deploy" >&2; exit 1; }
  kubectl -n "$NAMESPACE" wait --for=condition=Ready pods --all --timeout=300s
  kubectl -n "$NAMESPACE" get pods -o wide
else
  echo "==> skipping deploy (--skip-deploy)"
fi

echo "==> offline policy smoke (#100)"
bash scripts/test-airgap-policy.sh

echo "==> offline evidence/OSCAL smoke (#102)"
bash scripts/test-airgap-evidence.sh

echo "==> offline STIG readiness report (#101)"
bash scripts/test-airgap-stig-readiness.sh "${TMPDIR:-/tmp}/ztacore-airgap-stig-readiness.json"

echo "PASS: airgap full deploy smoke completed (see script scope notes)"
