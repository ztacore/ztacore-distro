#!/usr/bin/env bash
set -euo pipefail

# Local end-to-end smoke for ztactl airgap CLI (registry + bundle flow).
# Not a fully disconnected-cluster deploy test (see #98/#99) — this validates the
# CLI pull/verify/validate path against a local registry.
#
# Requirements: docker, go, and either crane or skopeo for image copy/inspect.

REGISTRY_NAME="${REGISTRY_NAME:-ztacore-airgap-e2e-registry}"
REGISTRY_PORT="${REGISTRY_PORT:-5001}"
IMAGE="${IMAGE:-docker.io/library/busybox:1.36.1}"

COPY_BIN="${COPY_BIN:-}"
if [ -z "$COPY_BIN" ]; then
  if command -v crane >/dev/null 2>&1; then
    COPY_BIN=crane
  elif command -v skopeo >/dev/null 2>&1; then
    COPY_BIN=skopeo
  fi
fi
for bin in docker go; do
  command -v "$bin" >/dev/null 2>&1 || { echo "missing required binary: $bin" >&2; exit 1; }
done
if [ -z "$COPY_BIN" ]; then
  echo "missing required binary: crane or skopeo" >&2
  exit 1
fi

tmp="$(mktemp -d)"
cleanup() {
  docker rm -f "$REGISTRY_NAME" >/dev/null 2>&1 || true
  rm -rf "$tmp"
}
trap cleanup EXIT

echo "==> starting local registry :${REGISTRY_PORT}"
docker rm -f "$REGISTRY_NAME" >/dev/null 2>&1 || true
docker run -d --rm -p "127.0.0.1:${REGISTRY_PORT}:5000" --name "$REGISTRY_NAME" registry:2 >/dev/null

echo "==> seeding source image into local registry"
docker pull "$IMAGE" >/dev/null
docker tag "$IMAGE" "localhost:${REGISTRY_PORT}/source/busybox:1.36.1"
docker push "localhost:${REGISTRY_PORT}/source/busybox:1.36.1" >/dev/null

echo "==> building ztactl"
go build -o "$tmp/ztactl" ./cli/ztactl/cmd/ztactl

cat > "$tmp/bundle.json" <<JSON
{
  "version": "v0.0.0-e2e",
  "created": "2026-01-01T00:00:00Z",
  "images": [
    {"repository": "localhost:${REGISTRY_PORT}/source/busybox", "tag": "1.36.1", "digest": ""}
  ]
}
JSON

echo "==> ztactl airgap validate"
"$tmp/ztactl" airgap validate --bundle "$tmp/bundle.json"

echo "==> ztactl airgap verify"
"$tmp/ztactl" airgap verify --bundle "$tmp/bundle.json"

echo "==> ztactl airgap pull (insecure local registry)"
"$tmp/ztactl" airgap pull --bundle "$tmp/bundle.json" --to-registry "localhost:${REGISTRY_PORT}/mirror" --insecure --state-file "$tmp/state.json"

echo "==> verifying mirrored image exists"
if [ "$COPY_BIN" = crane ]; then
  crane manifest --insecure "localhost:${REGISTRY_PORT}/mirror/source/busybox:1.36.1" >/dev/null
else
  skopeo inspect --tls-verify=false "docker://localhost:${REGISTRY_PORT}/mirror/source/busybox:1.36.1" >/dev/null
fi

echo "==> resume should skip completed image"
"$tmp/ztactl" airgap pull --bundle "$tmp/bundle.json" --to-registry "localhost:${REGISTRY_PORT}/mirror" --insecure --state-file "$tmp/state.json" --resume | tee "$tmp/resume.out"
grep -q "SKIP" "$tmp/resume.out"

echo "PASS: airgap CLI e2e"
