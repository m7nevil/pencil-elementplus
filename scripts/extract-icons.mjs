#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const pkgDir = process.argv[2];
if (!pkgDir) {
  console.error('Usage: node scripts/extract-icons.mjs <path-to-element-plus-icons-package>');
  process.exit(1);
}

const root = path.resolve(pkgDir);
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const source = fs.readFileSync(path.join(root, 'dist/index.js'), 'utf8');
const starts = [...source.matchAll(/\n  name: "([^"]+)"/g)];
const icons = {};
const names = {};
const vectorsDir = path.resolve('dist/community.pencil.elementplus/vectors');
fs.mkdirSync(vectorsDir, { recursive: true });

for (let i = 0; i < starts.length; i++) {
  const match = starts[i];
  const next = starts[i + 1]?.index ?? source.length;
  const block = source.slice(match.index, next);
  const kebabMatch = block.match(/\n  __name: "([^"]+)"/);
  const kebab = kebabMatch ? kebabMatch[1] : match[1].replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  const paths = [];
  const pathRegex = /_createElementVNode\d+\("path", \{([\s\S]*?)\}\)/g;
  for (const pathMatch of block.matchAll(pathRegex)) {
    const body = pathMatch[1];
    const d = body.match(/\n\s*d: "([^"]+)"/);
    if (!d) continue;
    const fillRule = body.match(/fill-rule: "([^"]+)"/)?.[1];
    const clipRule = body.match(/clip-rule: "([^"]+)"/)?.[1];
    const transform = body.match(/transform: "([^"]+)"/)?.[1];
    paths.push({ d: d[1], fillRule, clipRule, transform });
  }
  if (!paths.length) continue;
  const pathTags = paths
    .map((p) => {
      const attrs = [`d="${p.d}"`, 'fill="currentColor"'];
      if (p.fillRule) attrs.push(`fill-rule="${p.fillRule}"`);
      if (p.clipRule) attrs.push(`clip-rule="${p.clipRule}"`);
      if (p.transform) attrs.push(`transform="${p.transform}"`);
      return `<path ${attrs.join(' ')}/>`;
    })
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="24" height="24">${pathTags}</svg>`;
  icons[kebab] = svg;
  names[match[1]] = kebab;
  fs.writeFileSync(path.join(vectorsDir, `${kebab}.svg`), svg + '\n');
}

const licenseSrc = path.join(root, 'LICENSE');
if (fs.existsSync(licenseSrc)) fs.copyFileSync(licenseSrc, path.join(vectorsDir, 'LICENSE'));
fs.mkdirSync(path.resolve('src'), { recursive: true });
fs.writeFileSync(
  path.resolve('src/icons.generated.json'),
  JSON.stringify({ package: pkg.name, version: pkg.version, license: pkg.license, names, icons }, null, 2) + '\n',
);
console.log(`Extracted ${Object.keys(icons).length} Element Plus icons from ${pkg.name}@${pkg.version}`);
