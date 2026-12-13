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

func TestAirgapStateResumeRoundTrip(t *testing.T) {
	dir := t.TempDir()
	statePath := filepath.Join(dir, "state.json")
	st, err := loadAirgapState(statePath, "bundle.json", "registry.local:5000")
	if err != nil {
		t.Fatal(err)
	}
	st.Items["ghcr.io/ztacore/ztactl:v0.2.0"] = airgapStatus{Status: "done", Target: "registry.local:5000/ztactl:v0.2.0"}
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
	if got := imageTarget(img, "registry.local:5000"); got != "registry.local:5000/ztactl:v0.2.0" {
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
