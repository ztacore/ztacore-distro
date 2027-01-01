#checkov:skip=CKV_DOCKER_2: Health checks are handled by Kubernetes liveness/readiness probes
FROM --platform=$BUILDPLATFORM golang:1.26-alpine AS builder

# Run the builder on the host platform and cross-compile for TARGETARCH so
# arm64 images don't require QEMU emulation in CI.
ARG TARGETARCH

# Pass --build-arg GOFIPS140=v1.26.0 to link the validated Go Cryptographic Module.
# The default keeps normal builds standard (no FIPS mode linked in).
ARG GOFIPS140=off
ENV GOFIPS140=${GOFIPS140}

WORKDIR /workspace

# Copy Go modules
COPY go.mod go.sum ./
RUN go mod download

# Copy source
COPY . .

# Build
RUN CGO_ENABLED=0 GOARCH=${TARGETARCH} go build -ldflags="-s -w" -o manager ./cmd/manager

# FIPS 140-3: crypto comes from the Go module linked at build time; base is UBI 9, pinned by digest.
FROM registry.access.redhat.com/ubi9/ubi-micro:latest@sha256:1e9b608b3cc00106edbb51b396c9cc4abd7f390b1bec3dbff769afd14ec12d03

WORKDIR /tmp

# Copy binary
COPY --from=builder /workspace/manager /manager

# Run as non-root user
USER 1001

EXPOSE 8080


ENTRYPOINT ["/manager"]