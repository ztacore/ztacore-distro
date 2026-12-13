package main

import (
	"os"
	"path/filepath"
	"testing"
)

func TestValidateAirgapBundle_OK(t *testing.T) {
	b := &AirgapBundle{Version: "0.2.0", Images: []BundleImage{{Repository: "ghcr.io/ztacore/ztactl", Tag: "v0.2.0", Digest: "sha256:abc"}}}
	if probs := validateAirgapBundle(b); len(probs) != 0 {
		t.Fatalf("unexpected problems: %v", probs)
	}
}

func TestValidateAirgapBundle_Bad(t *testing.T) {
	b := &AirgapBundle{Version: "", Images: []BundleImage{{Repository: "", Tag: ""}}}
	probs := validateAirgapBundle(b)
	if len(probs) < 3 {
		t.Fatalf("expected problems, got: %v", probs)
	}
}

func TestLoadAndValidateAirgapBundle(t *testing.T) {
	dir := t.TempDir()
	p := filepath.Join(dir, "b.json")
	if err := os.WriteFile(p, []byte(`{"version":"v0.2.0","images":[{"repository":"ghcr.io/ztacore/ztactl","tag":"v0.2.0"}]}`), 0o644); err != nil {
		t.Fatal(err)
	}
	b, probs, err := loadAndValidateAirgapBundle(p)
	if err != nil {
		t.Fatal(err)
	}
	if b.Version != "v0.2.0" || len(probs) != 0 {
		t.Fatalf("unexpected: b=%+v probs=%v", b, probs)
	}
}
