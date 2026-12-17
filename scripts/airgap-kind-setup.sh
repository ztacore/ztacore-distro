#!/usr/bin/env bash
set -euo pipefail

# Create a local kind cluster and a local registry for air-gap testing.
# This provides a disconnected-style test environment scaffold.
#
# Usage:
#   scripts/airgap-kind-setup.sh                 # create cluster + registry
#   REGISTRY_PORT=5001 scripts/airgap-kind-setup.sh
#   scripts/airgap-kind-disconnect.sh            # apply best-effort no-internet isolation to nodes
#   scripts/airgap-kind-disconnect.sh --undo     # remove isolation
#
# Images must be loaded into kind with `kind load docker-image --name
# "$CLUSTER_NAME" <image>` rather than via a containerd registry mirror:
# kindest/node v1.35.0 ships containerd v2.2.1, which rejects inline
# [plugins."io.containerd.grpc.v1.cri"].registry.mirrors
# ("mirrors cannot be set when config_path is provided") and fails to expose
# the CRI v1 RuntimeService, breaking kubelet.

CLUSTER_NAME="${CLUSTER_NAME:-ztacore-airgap}"
REGISTRY_NAME="${REGISTRY_NAME:-ztacore-registry}"
REGISTRY_PORT="${REGISTRY_PORT:-5001}"

if ! command -v kind >/dev/null 2>&1; then
  echo "kind is required" >&2
  exit 1
fi
if ! command -v docker >/dev/null 2>&1; then
  echo "docker is required" >&2
  exit 1
fi

# Start local registry if not running.
if ! docker inspect -f '{{.State.Running}}' "$REGISTRY_NAME" >/dev/null 2>&1; then
  docker run -d --restart=always -p "127.0.0.1:${REGISTRY_PORT}:5000" --name "$REGISTRY_NAME" registry:2
else
  echo "registry $REGISTRY_NAME already running"
fi

# Create kind cluster (no containerd registry-mirror patch: containerd v2.2.1
# rejects inline mirrors and fails to load the CRI v1 RuntimeService).
if ! kind get clusters | grep -qx "$CLUSTER_NAME"; then
  kind create cluster --name "$CLUSTER_NAME" --wait 120s
else
  echo "kind cluster $CLUSTER_NAME already exists"
fi

echo "Air-gap test environment ready."
echo "  cluster:  $CLUSTER_NAME"
echo "  registry: localhost:${REGISTRY_PORT}"
echo
echo "Load images into kind with:"
echo "  kind load docker-image --name $CLUSTER_NAME <image>"
