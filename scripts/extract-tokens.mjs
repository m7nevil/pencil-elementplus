#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const pkgDir = process.argv[2];
if (!pkgDir) {
  console.error('Usage: node scripts/extract-tokens.mjs <path-to-element-plus-package>');
  process.exit(1);
}

const root = path.resolve(pkgDir);
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const cssPath = path.join(root, 'theme-chalk/index.css');
const scssPath = path.join(root, 'theme-chalk/src/common/var.scss');
const css = fs.readFileSync(cssPath, 'utf8');
const scss = fs.readFileSync(scssPath, 'utf8');

const rootMatch = css.match(/:root\{([\s\S]*?)\}/);
if (!rootMatch) throw new Error('Could not locate Element Plus :root token block');

const tokens = {};
for (const match of rootMatch[1].matchAll(/--el-([a-z0-9-]+):([^;]+)/g)) {
  tokens[match[1]] = match[2].trim();
}

// Resolve the very small number of root aliases that point at another --el variable.
for (let pass = 0; pass < 3; pass++) {
  for (const [key, value] of Object.entries(tokens)) {
    const ref = value.match(/^var\(--el-([a-z0-9-]+)\)$/);
    if (ref && tokens[ref[1]]) tokens[key] = tokens[ref[1]];
  }
}

const hash = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const output = {
  package: pkg.name,
  version: pkg.version,
  license: pkg.license,
  source: {
    'theme-chalk/index.css': hash(cssPath),
    'theme-chalk/src/common/var.scss': hash(scssPath),
  },
  officialScssAnchors: {
    colors: extractBlock(scss, '$colors: map.deep-merge', 900),
    commonComponentSize: extractBlock(scss, '$common-component-size:', 450),
    button: extractBlock(scss, '$button: () !default;', 3200),
    tag: extractBlock(scss, '$tag: () !default;', 1800),
    alert: extractBlock(scss, '$alert: () !default;', 800),
    card: extractBlock(scss, '$card: () !default;', 500),
  },
  tokens,
};

function extractBlock(source, needle, length) {
  const at = source.indexOf(needle);
  return at >= 0 ? source.slice(at, at + length) : '';
}

const outDir = path.resolve('src');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'tokens.generated.json'), JSON.stringify(output, null, 2) + '\n');
console.log(`Extracted ${Object.keys(tokens).length} Element Plus ${pkg.version} CSS variables`);
