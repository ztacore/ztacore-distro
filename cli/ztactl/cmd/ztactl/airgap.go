package main

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"

	"github.com/spf13/cobra"
)

type airgapState struct {
	Bundle    string                  `json:"bundle"`
	Registry  string                  `json:"registry"`
	UpdatedAt string                  `json:"updatedAt"`
	Items     map[string]airgapStatus `json:"items"`
}

type airgapStatus struct {
	Status    string `json:"status"` // pending|done|failed|skipped
	Target    string `json:"target,omitempty"`
	Message   string `json:"message,omitempty"`
	UpdatedAt string `json:"updatedAt,omitempty"`
}

func loadAirgapBundle(path string) (*AirgapBundle, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, fmt.Errorf("read bundle: %w", err)
	}
	var b AirgapBundle
	if err := json.Unmarshal(data, &b); err != nil {
		return nil, fmt.Errorf("parse bundle JSON: %w", err)
	}
	if b.Version == "" {
		return nil, fmt.Errorf("bundle version is required")
	}
	if len(b.Images) == 0 {
		return nil, fmt.Errorf("bundle must contain at least one image")
	}
	for i, img := range b.Images {
		if strings.TrimSpace(img.Repository) == "" || strings.TrimSpace(img.Tag) == "" {
			return nil, fmt.Errorf("image %d missing repository/tag", i)
		}
	}
	return &b, nil
}

func airgapStatePath(bundlePath, explicit string) string {
	if explicit != "" {
		return explicit
	}
	sum := sha256.Sum256([]byte(bundlePath))
	return filepath.Join(os.TempDir(), "ztactl-airgap-"+hex.EncodeToString(sum[:8])+".state.json")
}

func loadAirgapState(path, bundlePath, registry string) (*airgapState, error) {
	st := &airgapState{Bundle: bundlePath, Registry: registry, Items: map[string]airgapStatus{}}
	data, err := os.ReadFile(path)
	if err != nil {
		if os.IsNotExist(err) {
			return st, nil
		}
		return nil, err
	}
	if err := json.Unmarshal(data, st); err != nil {
		return nil, fmt.Errorf("parse state file: %w", err)
	}
	if st.Items == nil {
		st.Items = map[string]airgapStatus{}
	}
	return st, nil
}

func saveAirgapState(path string, st *airgapState) error {
	st.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	data, err := json.MarshalIndent(st, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(path, append(data, '\n'), 0o644)
}

func imageSource(img BundleImage) string {
	if img.Digest != "" {
		return img.Repository + "@" + img.Digest
	}
	return img.Repository + ":" + img.Tag
}

func imageTarget(img BundleImage, registry string) string {
	parts := strings.Split(img.Repository, "/")
	// Preserve the repository path after the registry host. The Helm chart
	// builds <registry>/<projectName>/<image>:tag (e.g.
	// <registry>/ztacore/spire-server:tag), so flattening to the last path
	// component would deploy from the wrong repository path.
	path := parts
	if len(parts) > 1 && (strings.Contains(parts[0], ".") || strings.Contains(parts[0], ":") || parts[0] == "localhost") {
		path = parts[1:]
	}
	return strings.TrimRight(registry, "/") + "/" + strings.Join(path, "/") + ":" + img.Tag
}

func copyImage(ctx context.Context, src, dst string, insecure bool) (string, error) {
	if _, err := exec.LookPath("crane"); err == nil {
		args := []string{"copy"}
		if insecure {
			args = append(args, "--insecure")
		}
		args = append(args, src, dst)
		out, err := exec.CommandContext(ctx, "crane", args...).CombinedOutput()
		return string(out), err
	}
	if _, err := exec.LookPath("skopeo"); err == nil {
		args := []string{"copy"}
		if insecure {
			args = append(args, "--src-tls-verify=false", "--dest-tls-verify=false")
		}
		args = append(args, "docker://"+src, "docker://"+dst)
		out, err := exec.CommandContext(ctx, "skopeo", args...).CombinedOutput()
		return string(out), err
	}
	return "", fmt.Errorf("neither crane nor skopeo found in PATH; install one to copy images")
}

func verifyBundle(b *AirgapBundle, requireDigest bool) []string {
	var problems []string
	if b.Version == "" {
		problems = append(problems, "missing version")
	}
	if len(b.Images) == 0 {
		problems = append(problems, "no images")
	}
	seen := map[string]bool{}
	for i, img := range b.Images {
		ref := imageSource(img)
		if strings.TrimSpace(img.Repository) == "" {
			problems = append(problems, fmt.Sprintf("image[%d]: missing repository", i))
		}
		if strings.TrimSpace(img.Tag) == "" {
			problems = append(problems, fmt.Sprintf("image[%d]: missing tag", i))
		}
		if img.Digest != "" && !strings.HasPrefix(img.Digest, "sha256:") {
			problems = append(problems, fmt.Sprintf("image[%d]: digest must start with sha256:", i))
		}
		if requireDigest && img.Digest == "" {
			problems = append(problems, fmt.Sprintf("image[%d]: digest required but missing (%s)", i, ref))
		}
		if seen[ref] {
			problems = append(problems, fmt.Sprintf("image[%d]: duplicate entry %s", i, ref))
		}
		seen[ref] = true
	}
	return problems
}

var airgapCmd = &cobra.Command{
	Use:   "airgap",
	Short: "Air-gap deployment helpers (pull, verify, deploy, validate)",
}

var airgapValidateCmd = &cobra.Command{
	Use:   "validate",
	Short: "Validate an air-gap bundle manifest",
	RunE: func(cmd *cobra.Command, _ []string) error {
		cmd.SilenceUsage = true
		bundlePath, _ := cmd.Flags().GetString("bundle")
		if bundlePath == "" {
			return fmt.Errorf("--bundle is required")
		}
		b, problems, err := loadAndValidateAirgapBundle(bundlePath)
		if err != nil {
			return err
		}
		if len(problems) > 0 {
			for _, p := range problems {
				fmt.Fprintf(os.Stderr, "validate: %s\n", p)
			}
			return fmt.Errorf("bundle validation failed (%d issue(s))", len(problems))
		}
		fmt.Printf("Bundle manifest valid: %s (version=%s images=%d)\n", bundlePath, b.Version, len(b.Images))
		return nil
	},
}

var airgapPullCmd = &cobra.Command{
	Use:   "pull",
	Short: "Pull/copy bundle images to a target registry",
	RunE: func(cmd *cobra.Command, _ []string) error {
		cmd.SilenceUsage = true
		bundlePath, _ := cmd.Flags().GetString("bundle")
		registry, _ := cmd.Flags().GetString("to-registry")
		stateFile, _ := cmd.Flags().GetString("state-file")
		resume, _ := cmd.Flags().GetBool("resume")
		dryRun, _ := cmd.Flags().GetBool("dry-run")
		insecure, _ := cmd.Flags().GetBool("insecure")
		if bundlePath == "" || registry == "" {
			return fmt.Errorf("--bundle and --to-registry are required")
		}
		b, err := loadAirgapBundle(bundlePath)
		if err != nil {
			return err
		}
		stateFile = airgapStatePath(bundlePath, stateFile)
		st, err := loadAirgapState(stateFile, bundlePath, registry)
		if err != nil {
			return err
		}
		st.Registry = registry
		st.Bundle = bundlePath
		total := len(b.Images)
		doneCount := 0
		for i, img := range b.Images {
			src := imageSource(img)
			dst := imageTarget(img, registry)
			key := src
			if resume {
				if prev, ok := st.Items[key]; ok && prev.Status == "done" {
					fmt.Printf("[%d/%d] SKIP %s (already done)\n", i+1, total, src)
					doneCount++
					continue
				}
			}
			fmt.Printf("[%d/%d] COPY %s -> %s\n", i+1, total, src, dst)
			if dryRun {
				st.Items[key] = airgapStatus{Status: "skipped", Target: dst, Message: "dry-run", UpdatedAt: time.Now().UTC().Format(time.RFC3339)}
				_ = saveAirgapState(stateFile, st)
				continue
			}
			msg, err := copyImage(cmd.Context(), src, dst, insecure)
			if err != nil {
				st.Items[key] = airgapStatus{Status: "failed", Target: dst, Message: strings.TrimSpace(msg + " " + err.Error()), UpdatedAt: time.Now().UTC().Format(time.RFC3339)}
				_ = saveAirgapState(stateFile, st)
				return fmt.Errorf("copy failed for %s: %w", src, err)
			}
			st.Items[key] = airgapStatus{Status: "done", Target: dst, Message: "copied", UpdatedAt: time.Now().UTC().Format(time.RFC3339)}
			doneCount++
			if err := saveAirgapState(stateFile, st); err != nil {
				return err
			}
		}
		fmt.Printf("Air-gap pull complete: %d/%d images done. State: %s\n", doneCount, total, stateFile)
		return nil
	},
}

var airgapVerifyCmd = &cobra.Command{
	Use:   "verify",
	Short: "Verify an air-gap bundle manifest (and optional cosign signatures)",
	RunE: func(cmd *cobra.Command, _ []string) error {
		cmd.SilenceUsage = true
		bundlePath, _ := cmd.Flags().GetString("bundle")
		requireDigest, _ := cmd.Flags().GetBool("require-digest")
		key, _ := cmd.Flags().GetString("public-key")
		if bundlePath == "" {
			return fmt.Errorf("--bundle is required")
		}
		b, err := loadAirgapBundle(bundlePath)
		if err != nil {
			return err
		}
		problems := verifyBundle(b, requireDigest)
		if len(problems) > 0 {
			for _, p := range problems {
				fmt.Fprintf(os.Stderr, "verify: %s\n", p)
			}
			return fmt.Errorf("bundle verification failed (%d issue(s))", len(problems))
		}
		fmt.Printf("Bundle manifest OK: %s (version=%s images=%d)\n", bundlePath, b.Version, len(b.Images))

		if key != "" {
			if _, err := exec.LookPath("cosign"); err != nil {
				return fmt.Errorf("--public-key requested but cosign not found in PATH")
			}
			for i, img := range b.Images {
				ref := imageSource(img)
				fmt.Printf("[%d/%d] cosign verify %s\n", i+1, len(b.Images), ref)
				out, err := exec.CommandContext(cmd.Context(), "cosign", "verify", "--key", key, ref).CombinedOutput()
				if err != nil {
					return fmt.Errorf("cosign verify failed for %s: %s", ref, strings.TrimSpace(string(out)))
				}
			}
			fmt.Println("Cosign signature verification: OK")
		} else {
			fmt.Println("Cosign signature verification: skipped (no --public-key)")
		}
		return nil
	},
}

var airgapDeployCmd = &cobra.Command{
	Use:   "deploy",
	Short: "Deploy ZTA Core from a local air-gap bundle/registry mirror",
	RunE: func(cmd *cobra.Command, _ []string) error {
		cmd.SilenceUsage = true
		bundlePath, _ := cmd.Flags().GetString("bundle")
		registry, _ := cmd.Flags().GetString("registry")
		chart, _ := cmd.Flags().GetString("chart")
		namespace, _ := cmd.Flags().GetString("namespace")
		release, _ := cmd.Flags().GetString("release")
		overlay, _ := cmd.Flags().GetString("overlay")
		valuesFile, _ := cmd.Flags().GetString("values")
		dryRun, _ := cmd.Flags().GetBool("dry-run")
		if bundlePath == "" || registry == "" {
			return fmt.Errorf("--bundle and --registry are required")
		}
		b, err := loadAirgapBundle(bundlePath)
		if err != nil {
			return err
		}
		if chart == "" {
			chart = "charts/ztacore"
		}
		if namespace == "" {
			namespace = "ztacore-system"
		}
		if release == "" {
			release = "ztacore"
		}
		// Build a minimal values override file for image registry.
		override := map[string]any{"global": map[string]any{"imageRegistry": strings.TrimRight(registry, "/")}}
		overrideBytes, err := json.Marshal(override)
		if err != nil {
			return err
		}
		tmp, err := os.CreateTemp("", "ztactl-airgap-values-*.json")
		if err != nil {
			return err
		}
		defer func() { _ = os.Remove(tmp.Name()) }()
		if _, err = tmp.Write(overrideBytes); err != nil {
			_ = tmp.Close()
			return err
		}
		if err = tmp.Close(); err != nil {
			return err
		}

		args := []string{"upgrade", "--install", release, chart, "--namespace", namespace, "--create-namespace", "-f", tmp.Name()}
		if valuesFile != "" {
			args = append(args, "-f", valuesFile)
		}
		if overlay != "" {
			args = append(args, "-f", overlay)
		}
		if dryRun {
			args = append(args, "--dry-run")
		}
		fmt.Printf("Deploying from air-gap bundle %s (version=%s, images=%d)\n", bundlePath, b.Version, len(b.Images))
		fmt.Printf("Running: helm %s\n", strings.Join(args, " "))
		out, err := exec.CommandContext(cmd.Context(), "helm", args...).CombinedOutput()
		fmt.Print(string(out))
		if err != nil {
			return fmt.Errorf("helm deploy failed: %w", err)
		}
		return nil
	},
}

func init() {
	airgapPullCmd.Flags().String("bundle", "", "Path to bundle manifest JSON")
	airgapPullCmd.Flags().String("to-registry", "", "Target registry (e.g. registry.local:5000)")
	airgapPullCmd.Flags().String("state-file", "", "State file for progress/resume (default: temp file per bundle)")
	airgapPullCmd.Flags().Bool("resume", false, "Resume from previous state, skipping completed images")
	airgapPullCmd.Flags().Bool("dry-run", false, "Record planned actions without copying")
	airgapPullCmd.Flags().Bool("insecure", false, "Allow insecure (HTTP) registry transport for local/disconnected registries")

	airgapVerifyCmd.Flags().String("bundle", "", "Path to bundle manifest JSON")
	airgapVerifyCmd.Flags().Bool("require-digest", false, "Require sha256 digest for every image")
	airgapVerifyCmd.Flags().String("public-key", "", "Cosign public key to verify image signatures")

	airgapDeployCmd.Flags().String("bundle", "", "Path to bundle manifest JSON")
	airgapDeployCmd.Flags().String("registry", "", "Local registry hosting mirrored images")
	airgapDeployCmd.Flags().String("chart", "charts/ztacore", "Helm chart path")
	airgapDeployCmd.Flags().String("namespace", "ztacore-system", "Target namespace")
	airgapDeployCmd.Flags().String("release", "ztacore", "Helm release name")
	airgapDeployCmd.Flags().String("overlay", "", "Additional values overlay file (e.g. values-ironbank.yaml)")
	airgapDeployCmd.Flags().String("values", "", "Base values file")
	airgapDeployCmd.Flags().Bool("dry-run", false, "Render without applying")

	airgapValidateCmd.Flags().String("bundle", "", "Path to bundle manifest JSON")

	airgapCmd.AddCommand(airgapPullCmd)
	airgapCmd.AddCommand(airgapVerifyCmd)
	airgapCmd.AddCommand(airgapDeployCmd)
	airgapCmd.AddCommand(airgapValidateCmd)
}
