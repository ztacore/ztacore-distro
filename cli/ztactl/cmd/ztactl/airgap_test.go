package main

import (
	"os"
	"path/filepath"
	"testing"
)

func TestLoadAirgapBundle(t *testing.T) {
	dir := t.TempDir()
	p := filepath.Join(dir, "bundle.json")
	if err := os.WriteFile(p, []byte(`{"version":"0.2.0","images":[{"repository":"ghcr.io/ztacore/ztactl","tag":"v0.2.0"}]}`), 0o644); err != nil {
		t.Fatal(err)
	}
	b, err := loadAirgapBundle(p)
	if err != nil {
		t.Fatalf("loadAirgapBundle: %v", err)
	}
	if b.Version != "0.2.0" || len(b.Images) != 1 {
		t.Fatalf("unexpected bundle: %+v", b)
	}
}

func TestVerifyBundleRequireDigest(t *testing.T) {
	b := &AirgapBundle{Version: "0.2.0", Images: []BundleImage{{Repository: "ghcr.io/ztacore/ztactl", Tag: "v0.2.0"}}}
	problems := verifyBundle(b, true)
	if len(problems) == 0 {
		t.Fatalf("expected digest problem")
	}
	b.Images[0].Digest = "sha256:abc123"
	problems = verifyBundle(b, true)
	if len(problems) != 0 {
		t.Fatalf("unexpected problems: %v", problems)
	}
}

func TestImageTargetPreservesRepositoryPath(t *testing.T) {
	tests := []struct {
		repository string
		registry   string
		want       string
	}{
		{"ghcr.io/ztacore/spire-server", "localhost:5000", "localhost:5000/ztacore/spire-server:v0.2.0"},
		{"localhost:5001/source/busybox", "localhost:5001/mirror", "localhost:5001/mirror/source/busybox:v0.2.0"},
	}
	for _, tt := range tests {
		img := BundleImage{Repository: tt.repository, Tag: "v0.2.0"}
		if got := imageTarget(img, tt.registry); got != tt.want {
			t.Errorf("imageTarget(%q, %q) = %q, want %q", tt.repository, tt.registry, got, tt.want)
		}
	}
}

func TestAirgapStateResumeRoundTrip(t *testing.T) {
	dir := t.TempDir()
	statePath := filepath.Join(dir, "state.json")
	st, err := loadAirgapState(statePath, "bundle.json", "registry.local:5000")
	if err != nil {
		t.Fatal(err)
	}
	st.Items["ghcr.io/ztacore/ztactl:v0.2.0"] = airgapStatus{Status: "done", Target: "registry.local:5000/ztacore/ztactl:v0.2.0"}
	if err = saveAirgapState(statePath, st); err != nil {
		t.Fatal(err)
	}
	st2, err := loadAirgapState(statePath, "bundle.json", "registry.local:5000")
	if err != nil {
		t.Fatal(err)
	}
	if st2.Items["ghcr.io/ztacore/ztactl:v0.2.0"].Status != "done" {
		t.Fatalf("expected done status, got %+v", st2.Items)
	}
}

func TestImageSourceAndTarget(t *testing.T) {
	img := BundleImage{Repository: "ghcr.io/ztacore/ztactl", Tag: "v0.2.0"}
	if got := imageSource(img); got != "ghcr.io/ztacore/ztactl:v0.2.0" {
		t.Fatalf("source: %s", got)
	}
	if got := imageTarget(img, "registry.local:5000"); got != "registry.local:5000/ztacore/ztactl:v0.2.0" {
		t.Fatalf("target: %s", got)
	}
	img.Digest = "sha256:abc"
	if got := imageSource(img); got != "ghcr.io/ztacore/ztactl@sha256:abc" {
		t.Fatalf("digest source: %s", got)
	}
}

func TestVerifyBundleMissingFields(t *testing.T) {
	b := &AirgapBundle{}
	problems := verifyBundle(b, false)
	if len(problems) < 2 {
		t.Fatalf("expected problems, got %v", problems)
	}
}

func TestAirgapVerifyCommandFailsOnBadBundle(t *testing.T) {
	dir := t.TempDir()
	p := filepath.Join(dir, "bundle.json")
	if err := os.WriteFile(p, []byte(`{"version":"0.2.0","images":[{"repository":"ghcr.io/ztacore/ztactl","tag":"v0.2.0"}]}`), 0o644); err != nil {
		t.Fatal(err)
	}
	b, err := loadAirgapBundle(p)
	if err != nil {
		t.Fatal(err)
	}
	problems := verifyBundle(b, true)
	if len(problems) == 0 {
		t.Fatalf("expected verification problems")
	}
}
