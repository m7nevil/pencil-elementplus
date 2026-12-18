#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const root = path.resolve('.');
const dist = path.join(root, 'dist/community.pencil.elementplus');
const definitionPath = path.join(dist, 'Definition.xml');
const definition = fs.readFileSync(definitionPath, 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(dist, 'manifest.json'), 'utf8'));
const failures = [];
const checks = [];

function check(condition, message) {
  if (condition) checks.push(message);
  else failures.push(message);
}

function equal(actual, expected, message) {
  check(JSON.stringify(actual) === JSON.stringify(expected), `${message} (got ${JSON.stringify(actual)})`);
}

const requiredShapes = [
  'icon', 'text', 'divider', 'surface', 'button', 'input', 'select', 'checkbox', 'radio', 'switch',
  'link', 'form', 'table', 'tag', 'tabs', 'steps', 'pagination', 'progress', 'badge', 'avatar',
  'breadcrumb', 'alert', 'card', 'dialog', 'menu', 'message', 'notification', 'empty', 'result',
];
const shapeIds = [...definition.matchAll(/<Shape id="([^"]+)"/g)].map((match) => match[1]);
const shortcutMatches = [...definition.matchAll(/<Shortcut id="([^"]+)"[^>]* to="([^"]+)"/g)];
const shortcutIds = shortcutMatches.map((match) => match[1]);
const iconRefs = [...definition.matchAll(/ icon="(icons\/[^"]+\.png)"/g)].map((match) => match[1]);

check(shapeIds.length === 29, '29 component shapes are defined');
check(shortcutIds.length === 196, '196 named shortcut presets are defined');
equal(requiredShapes.filter((id) => !shapeIds.includes(id)), [], 'all requested components are present');
equal(shortcutMatches.filter((match) => !shapeIds.includes(match[2])).map((match) => match[1]), [], 'all shortcuts target an existing shape');
check(new Set(shapeIds).size === shapeIds.length, 'shape IDs are unique');
check(new Set(shortcutIds).size === shortcutIds.length, 'shortcut IDs are unique');
check(!/pc=|direct=1,more|DEBUG/.test(definition), 'no debug instrumentation remains in Definition.xml');
check(definition.includes('id="community.pencil.elementplus"'), 'collection ID is community.pencil.elementplus');
check(definition.includes('<Script>') && definition.includes('collection.pagerItems'), 'runtime script is embedded');

try {
  execFileSync('xmllint', ['--noout', definitionPath], { stdio: 'pipe' });
  check(true, 'Definition.xml passes xmllint');
} catch (error) {
  check(false, `Definition.xml passes xmllint: ${String(error.stderr || error)}`);
}

for (const icon of new Set(iconRefs)) {
  const file = path.join(dist, icon);
  if (!fs.existsSync(file)) {
    check(false, `missing palette icon ${icon}`);
    continue;
  }
  const buffer = fs.readFileSync(file);
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  check(width === 48 && height === 48, `${icon} is 48×48`);
}
check(fs.existsSync(path.join(dist, 'layout_image.png')), 'palette layout_image.png exists');
check(fs.existsSync(path.join(dist, 'Layout.xhtml')), 'palette Layout.xhtml exists');
check(fs.existsSync(path.join(dist, 'vectors/LICENSE')), 'Element Plus icon license exists');

const vectors = fs.readdirSync(path.join(dist, 'vectors')).filter((name) => name.endsWith('.svg'));
check(vectors.length === 292, '292 official Element Plus SVG icons are bundled');
check(JSON.parse(fs.readFileSync(path.join(root, 'src/tokens.generated.json'), 'utf8')).tokens['color-primary'] === '#409eff', 'official primary token #409eff is embedded');

const layoutImage = fs.readFileSync(path.join(dist, 'layout_image.png'));
check(layoutImage.readUInt32BE(16) === 720 && layoutImage.readUInt32BE(20) === 3116, 'palette layout image is 720×3116');
check(manifest.shapeCount === 29 && manifest.shortcutCount === 196, 'manifest counts match the definition');
check(manifest.entries.length === 225 && manifest.iconIds.length === 225, 'manifest enumerates all 225 palette entries');

for (const preview of [
  '01-design-variables-and-controls.png',
  '02-data-display-and-navigation.png',
  '03-feedback-and-composition.png',
  '04-theme-overrides.png',
]) {
  check(fs.existsSync(path.join(root, 'docs/previews', preview)), `showcase preview ${preview} exists`);
}

const epgz = path.join(root, 'examples/element-plus-showcase.epgz');
check(fs.existsSync(epgz), 'portable showcase .epgz exists');
if (fs.existsSync(epgz)) {
  const listing = execFileSync('tar', ['-tzf', epgz], { encoding: 'utf8' }).trim().split('\n');
  check(listing.includes('content.xml'), 'showcase archive contains content.xml');
  check(listing.filter((name) => /^page_.*\.xml$/.test(name)).length === 4, 'showcase archive contains four Pencil pages');
  check(listing.includes('fonts/Inter/Inter-normal-normal.ttf'), 'showcase archive embeds Inter');
}

// Execute the generated runtime with small Color/Font stand-ins and test pure behavior.
const runtime = definition.match(/<Script><!\[CDATA\[([\s\S]*?)\]\]><\/Script>/)[1];
class StubColor {
  constructor(r = 0, g = 0, b = 0, a = 1) { this.r = r; this.g = g; this.b = b; this.a = a; }
  static fromString(text) {
    const s = String(text).trim();
    const rgba = s.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
    if (rgba) return new StubColor(+rgba[1], +rgba[2], +rgba[3], rgba[4] === undefined ? 1 : +rgba[4]);
    let hex = s.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
    if (hex.length === 6) hex += 'ff';
    return new StubColor(parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16), parseInt(hex.slice(6, 8), 16) / 255);
  }
  toRGBAString() {
    return `rgba(${Math.round(this.r)}, ${Math.round(this.g)}, ${Math.round(this.b)}, ${this.a})`;
  }
  toString() { return this.toRGBAString(); }
}
class StubFont {
  constructor(family = 'Inter', weight = 'normal', style = 'normal', size = 14) {
    this.family = family; this.weight = weight; this.style = style; this.size = size;
  }
  static fromString(text) {
    const p = String(text).split('|');
    return new StubFont(p[0], p[1], p[2], parseFloat(p[3]) || 14);
  }
  getPixelHeight() { return this.size; }
}
const collection2 = vm.runInNewContext(`var collection = {};\n${runtime};\ncollection;`, { console, Color: StubColor, Font: StubFont });

equal(collection2.tc('color-primary').toRGBAString(), 'rgba(64, 158, 255, 1)', 'default primary token resolves to #409EFF');
equal(collection2.tc('color-primary-light-9').toRGBAString(), 'rgba(236, 245, 255, 1)', 'official primary-light-9 resolves to #ECF5FF');
collection2.properties = { primaryColor: { value: '#7C3AEDFF' }, borderRadius: { value: 8 }, defaultFont: { value: 'Inter|normal|normal|14px' } };
equal(collection2.tc('color-primary').toRGBAString(), 'rgba(124, 58, 237, 1)', 'custom primary color resolves to #7C3AED');
equal(collection2.tc('color-primary-light-3').toRGBAString(), 'rgba(163, 117, 242, 1)', 'light-3 follows 30% white SCSS mix');
equal(collection2.tc('color-primary-dark-2').toRGBAString(), 'rgba(99, 46, 190, 1)', 'dark-2 follows 20% black SCSS mix');
equal(collection2.radius(), 8, 'borderRadius collection setting is applied');
equal(collection2.pagerItems(8, 10, 7), [1, 'more-left', 5, 6, 7, 8, 9, 10], 'pager matches Element Plus pager.vue near the last page');
equal(collection2.pagerItems(4, 40, 7), [1, 2, 3, 4, 5, 6, 'more-right', 40], 'pager matches Element Plus pager.vue near the first page');
equal(collection2.buttonMetrics('large').height, 40, 'large Button is 40px');
equal(collection2.buttonMetrics('default').height, 32, 'default Button is 32px');
equal(collection2.buttonMetrics('small').height, 24, 'small Button is 24px');
equal(collection2.tableSize('default').rowH, 40, 'default Table row is 40px');
equal(collection2.parseSteps('One|First\nTwo|Second').length, 2, 'Steps parser reads title|description rows');
equal(collection2.parseMenuItems('* Home|House\n+ Docs|Folder\n    Guide\n- Old|Lock').map((x) => [x.label, x.level, x.active, x.expanded, x.disabled]), [['Home', 0, true, false, false], ['Docs', 0, false, true, false], ['Guide', 2, false, false, false], ['Old', 0, false, false, true]], 'Menu parser reads flags and indentation');
equal(collection2.badgeText({ value: '120', max: 99 }), '99+', 'Badge overflow renders max+');
equal(collection2.badgeText({ value: '0', showZero: false }), '', 'Badge hides zero by default');

if (failures.length) {
  console.error(`Validation failed (${failures.length}):`);
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  process.exit(1);
}
console.log(`Validation passed: ${checks.length} checks`);
for (const line of checks.slice(0, 12)) console.log(`  ✓ ${line}`);
console.log(`  ✓ … ${checks.length - 12} additional checks`);
