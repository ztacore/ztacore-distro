#!/usr/bin/env bash
set -euo pipefail

# Best-effort network isolation for a kind air-gap test cluster.
# Blocks outbound internet from kind nodes while allowing:
# - loopback
# - cluster-internal pod/service/node CIDRs (common kind defaults)
# - local registry container on the kind docker network
#
# This is a TEST ENVIRONMENT control (not a production security boundary).
# It mutates iptables inside kind node containers.
#
# Usage:
#   scripts/airgap-kind-disconnect.sh [cluster-name]
#   scripts/airgap-kind-disconnect.sh --undo [cluster-name]

CLUSTER_NAME="${CLUSTER_NAME:-ztacore-airgap}"
UNDO=0
if [ "${1:-}" = "--undo" ]; then
  UNDO=1
  shift
fi
if [ "${1:-}" != "" ]; then
  CLUSTER_NAME="$1"
fi

if ! command -v kind >/dev/null 2>&1; then echo "kind is required" >&2; exit 1; fi
if ! command -v docker >/dev/null 2>&1; then echo "docker is required" >&2; exit 1; fi

nodes=$(kind get nodes --name "$CLUSTER_NAME" 2>/dev/null || true)
if [ -z "$nodes" ]; then
  echo "no kind nodes found for cluster '$CLUSTER_NAME'" >&2
  exit 1
fi

apply_rules() {
  local node="$1"
  docker exec "$node" sh -c '
set -e
# Flush only our chain if rerun.
iptables -D OUTPUT -j ZTACORE_AIRGAP 2>/dev/null || true
iptables -F ZTACORE_AIRGAP 2>/dev/null || true
iptables -X ZTACORE_AIRGAP 2>/dev/null || true
iptables -N ZTACORE_AIRGAP
# Allow established + loopback + cluster/internal ranges.
iptables -A ZTACORE_AIRGAP -m conntrack --ctstate ESTABLISHED,RELATED -j RETURN
iptables -A ZTACORE_AIRGAP -o lo -j RETURN
iptables -A ZTACORE_AIRGAP -d 10.0.0.0/8 -j RETURN
iptables -A ZTACORE_AIRGAP -d 172.16.0.0/12 -j RETURN
iptables -A ZTACORE_AIRGAP -d 192.168.0.0/16 -j RETURN
iptables -A ZTACORE_AIRGAP -d 127.0.0.0/8 -j RETURN
# Allow DNS to in-cluster DNS only (blocked to public by CIDR rules above unless internal).
# Drop everything else (external internet).
iptables -A ZTACORE_AIRGAP -j DROP
iptables -I OUTPUT 1 -j ZTACORE_AIRGAP
'
}

undo_rules() {
  local node="$1"
  docker exec "$node" sh -c '
iptables -D OUTPUT -j ZTACORE_AIRGAP 2>/dev/null || true
iptables -F ZTACORE_AIRGAP 2>/dev/null || true
iptables -X ZTACORE_AIRGAP 2>/dev/null || true
' || true
}

for node in $nodes; do
  if [ "$UNDO" -eq 1 ]; then
    echo "==> removing air-gap isolation from $node"
    undo_rules "$node"
  else
    echo "==> applying air-gap isolation to $node"
    apply_rules "$node"
  fi
done

if [ "$UNDO" -eq 1 ]; then
  echo "Air-gap isolation removed for cluster '$CLUSTER_NAME'."
  exit 0
fi

echo "Air-gap isolation applied for cluster '$CLUSTER_NAME'."
echo "Verify (should fail): docker exec \$(kind get nodes --name $CLUSTER_NAME | head -1) curl -m 3 -sS https://example.com"
echo "Verify (should work): kubectl --context kind-$CLUSTER_NAME get ns"
