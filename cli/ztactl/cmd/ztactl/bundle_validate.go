package main

import (
	"encoding/json"
	"fmt"
	"os"
	"regexp"
	"strings"
)

var semverLike = regexp.MustCompile(`^[0-9]+\.[0-9]+\.[0-9]+([\-+][0-9A-Za-z\-.]+)?$`)

func validateAirgapBundle(b *AirgapBundle) []string {
	var problems []string
	if strings.TrimSpace(b.Version) == "" {
		problems = append(problems, "version is required")
	} else if !semverLike.MatchString(strings.TrimPrefix(b.Version, "v")) {
		problems = append(problems, fmt.Sprintf("version %q is not semver-like", b.Version))
	}
	if len(b.Images) == 0 {
		problems = append(problems, "images must not be empty")
	}
	seen := map[string]bool{}
	for i, img := range b.Images {
		prefix := fmt.Sprintf("images[%d]", i)
		if strings.TrimSpace(img.Repository) == "" {
			problems = append(problems, prefix+": repository is required")
		}
		if strings.TrimSpace(img.Tag) == "" {
			problems = append(problems, prefix+": tag is required")
		}
		if img.Digest != "" && !strings.HasPrefix(img.Digest, "sha256:") {
			problems = append(problems, prefix+": digest must start with sha256:")
		}
		ref := imageSource(img)
		if ref != ":@" && seen[ref] {
			problems = append(problems, prefix+": duplicate image ref "+ref)
		}
		seen[ref] = true
	}
	return problems
}

func loadAndValidateAirgapBundle(path string) (*AirgapBundle, []string, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, nil, err
	}
	var b AirgapBundle
	if err := json.Unmarshal(data, &b); err != nil {
		return nil, nil, fmt.Errorf("invalid JSON: %w", err)
	}
	return &b, validateAirgapBundle(&b), nil
}
