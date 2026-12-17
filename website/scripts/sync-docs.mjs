import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..', '..');
const srcDocs = path.join(root, 'docs');
const dstDocs = path.join(root, 'website', 'docs');

// Exclude internal/non-product docs from the public site.
const EXCLUDE_DIRS = new Set(['plans', 'examples', 'superpowers']);
const EXCLUDE_FILES = new Set([
  'cncf-letter-of-support-template.md',
  'cncf-toc-demo-outline.md',
  'cncf-sandbox-qa.md',
]);

function rmrf(p) { fs.rmSync(p, {recursive: true, force: true}); }
function ensureDir(p) { fs.mkdirSync(p, {recursive: true}); }

function copyDir(src, dst) {
  ensureDir(dst);
  for (const entry of fs.readdirSync(src, {withFileTypes: true})) {
    if (entry.isDirectory() && EXCLUDE_DIRS.has(entry.name)) continue;
    if (entry.isFile() && EXCLUDE_FILES.has(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else if (entry.isFile()) fs.copyFileSync(s, d);
  }
}

function rewriteIntroLinks(body) {
  const repo = 'https://github.com/ztacore/ztacore-distro/blob/main';
  const replacements = [
    ['](docs/architecture/)', '](architecture/data-flows.mdx)'],
    ['](docs/operations/)', '](operations/fips-deployment-guide.md)'],
    ['](docs/development/fips-build.md)', '](development/fips-build.md)'],
    ['](docs/development/fips-progress.md)', '](development/fips-progress.md)'],
    ['](docs/operations/fips-deployment-guide.md)', '](operations/fips-deployment-guide.md)'],
    ['](docs/operations/air-gap-deployment.md)', '](operations/air-gap-deployment.md)'],
    ['](CNCF_SANDBOX_APPLICATION.md)', `](${repo}/CNCF_SANDBOX_APPLICATION.md)`],
    ['](CONTRIBUTING.md)', `](${repo}/CONTRIBUTING.md)`],
    ['](SECURITY.md)', `](${repo}/SECURITY.md)`],
    ['](GOVERNANCE.md)', `](${repo}/GOVERNANCE.md)`],
    ['](LICENSE)', `](${repo}/LICENSE)`],
  ];
  let out = body;
  for (const [from, to] of replacements) out = out.split(from).join(to);
  return out;
}

rmrf(dstDocs);
ensureDir(dstDocs);
copyDir(srcDocs, dstDocs);

// Create intro page from README (trim to a docs-friendly intro).
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
// Strip the centered HTML header block for docs intro; keep content from Overview onward.
let body = readme;
const overviewIdx = body.indexOf('\n## Overview');
if (overviewIdx !== -1) {
  body = '# ZTA Core Distro\n\nProduction-hardened Zero Trust distribution for DoD IL4/IL5 — workload identity, microsegmentation, policy enforcement, and compliance evidence in one version-pinned stack.\n' + body.slice(overviewIdx);
}
// Remove HTML alignment block if still present at top
body = body.replace(/<!--.*?-->\s*/s, '');
body = body.replace(/<div align="center">[\s\S]*?<\/div>\s*/m, '');

// The README "Documentation" section duplicates the site nav; drop it on the docs site.
body = body.replace(/\n## Documentation\n[\s\S]*?(?=\n## License\n)/m, '\n');

// Rewrite repo-root links to docs-site routes / GitHub URLs.
body = rewriteIntroLinks(body);

// Give the docs landing page an explicit entry point alongside the README content.
const startHere = `## Where to start

- **Evaluating the platform:** [Architecture and data flows](architecture/data-flows.mdx) · [Threat model](architecture/threat-model.md)
- **Running disconnected:** [Air-gap deployment](operations/air-gap-deployment.md)
- **Meeting FIPS / IL4-IL5:** [FIPS status](development/fips-progress.md) · [FIPS deployment guide](operations/fips-deployment-guide.md)

`;
body = body.replace('## Overview', `${startHere}## Overview`);

const intro = `---\nslug: /\ntitle: Introduction\nsidebar_position: 1\naudience: Evaluators and operators\nscope: Whole distribution\noutcome: A map of the platform before you deploy\n---\n\n${body.trim()}\n`;
fs.writeFileSync(path.join(dstDocs, 'intro.md'), intro);

console.log('synced docs -> website/docs');
