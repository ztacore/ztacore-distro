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

# Create kind cluster with local registry config.
if ! kind get clusters | grep -qx "$CLUSTER_NAME"; then
  cat <<EOF | kind create cluster --name "$CLUSTER_NAME" --config=-
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
containerdConfigPatches:
- |-
  [plugins."io.containerd.grpc.v1.cri".registry.mirrors."localhost:${REGISTRY_PORT}"]
    endpoint = ["http://${REGISTRY_NAME}:5000"]
EOF
else
  echo "kind cluster $CLUSTER_NAME already exists"
fi

# Connect registry to kind network if needed.
if [ "$(docker inspect -f='{{json .NetworkSettings.Networks.kind}}' "$REGISTRY_NAME")" = "null" ]; then
  docker network connect kind "$REGISTRY_NAME" || true
fi

echo "Air-gap test environment ready."
echo "  cluster:  $CLUSTER_NAME"
echo "  registry: localhost:${REGISTRY_PORT}"
