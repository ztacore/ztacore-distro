#!/usr/bin/env bash
set -euo pipefail

# Best-effort network isolation for a kind air-gap test cluster.
# Blocks outbound internet from kind nodes while allowing:
# - loopback
# - cluster-internal pod/service/node CIDRs (common kind defaults)
# - local registry container on the kind docker network
#
# This is a TEST ENVIRONMENT control (not a production security boundary).
# It mutates iptables/ip6tables inside kind node containers.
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
# Flush only our chains if rerun.
iptables -D OUTPUT -j ZTACORE_AIRGAP 2>/dev/null || true
iptables -F ZTACORE_AIRGAP 2>/dev/null || true
iptables -X ZTACORE_AIRGAP 2>/dev/null || true
ip6tables -D OUTPUT -j ZTACORE_AIRGAP_V6 2>/dev/null || true
ip6tables -F ZTACORE_AIRGAP_V6 2>/dev/null || true
ip6tables -X ZTACORE_AIRGAP_V6 2>/dev/null || true
# IPv4 chain
iptables -N ZTACORE_AIRGAP
# Allow established + loopback + cluster/internal ranges.
iptables -A ZTACORE_AIRGAP -m conntrack --ctstate ESTABLISHED,RELATED -j RETURN
iptables -A ZTACORE_AIRGAP -o lo -j RETURN
iptables -A ZTACORE_AIRGAP -d 10.0.0.0/8 -j RETURN
iptables -A ZTACORE_AIRGAP -d 172.16.0.0/12 -j RETURN
iptables -A ZTACORE_AIRGAP -d 192.168.0.0/16 -j RETURN
iptables -A ZTACORE_AIRGAP -d 127.0.0.0/8 -j RETURN
# Drop everything else (external internet).
iptables -A ZTACORE_AIRGAP -j DROP
iptables -I OUTPUT 1 -j ZTACORE_AIRGAP
# IPv6 chain (blocks IPv6-only lookups such as example.com resolving to 2606:4700:10::/32).
ip6tables -N ZTACORE_AIRGAP_V6
ip6tables -A ZTACORE_AIRGAP_V6 -m conntrack --ctstate ESTABLISHED,RELATED -j RETURN
ip6tables -A ZTACORE_AIRGAP_V6 -o lo -j RETURN
ip6tables -A ZTACORE_AIRGAP_V6 -d fc00::/7 -j RETURN      # unique local addresses
ip6tables -A ZTACORE_AIRGAP_V6 -d fe80::/10 -j RETURN     # link-local
ip6tables -A ZTACORE_AIRGAP_V6 -d ::1/128 -j RETURN       # loopback
# Drop all other IPv6.
ip6tables -A ZTACORE_AIRGAP_V6 -j DROP
ip6tables -I OUTPUT 1 -j ZTACORE_AIRGAP_V6
'
}

undo_rules() {
  local node="$1"
  docker exec "$node" sh -c '
iptables -D OUTPUT -j ZTACORE_AIRGAP 2>/dev/null || true
iptables -F ZTACORE_AIRGAP 2>/dev/null || true
iptables -X ZTACORE_AIRGAP 2>/dev/null || true
ip6tables -D OUTPUT -j ZTACORE_AIRGAP_V6 2>/dev/null || true
ip6tables -F ZTACORE_AIRGAP_V6 2>/dev/null || true
ip6tables -X ZTACORE_AIRGAP_V6 2>/dev/null || true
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
echo "Note: both iptables (IPv4) and ip6tables (IPv6) rules are applied."
