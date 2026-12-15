import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..', '..');
const srcDocs = path.join(root, 'docs');
const dstDocs = path.join(root, 'website', 'docs');

function rmrf(p) { fs.rmSync(p, {recursive: true, force: true}); }
function ensureDir(p) { fs.mkdirSync(p, {recursive: true}); }

function copyDir(src, dst) {
  ensureDir(dst);
  for (const entry of fs.readdirSync(src, {withFileTypes: true})) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else if (entry.isFile()) fs.copyFileSync(s, d);
  }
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

const intro = `---\nslug: /\ntitle: Introduction\nsidebar_position: 1\n---\n\n${body.trim()}\n`;
fs.writeFileSync(path.join(dstDocs, 'intro.md'), intro);

console.log('synced docs -> website/docs');
