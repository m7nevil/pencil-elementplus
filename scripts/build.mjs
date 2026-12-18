#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { foundationShapes, foundationShortcuts } from '../src/shapes-foundation.mjs';
import { controlShapes, controlShortcuts } from '../src/shapes-controls.mjs';
import { dataShapes, dataShortcuts } from '../src/shapes-data.mjs';
import { feedbackShapes, feedbackShortcuts } from '../src/shapes-feedback.mjs';
import { cdata, E, xml } from '../src/shape-helpers.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist/community.pencil.elementplus');
const tokensDoc = JSON.parse(fs.readFileSync(path.join(root, 'src/tokens.generated.json'), 'utf8'));
const iconsDoc = JSON.parse(fs.readFileSync(path.join(root, 'src/icons.generated.json'), 'utf8'));
let runtime = fs.readFileSync(path.join(root, 'src/runtime.js'), 'utf8');
runtime = runtime
  .replace('/*__TOKENS__*/{}', JSON.stringify(tokensDoc.tokens))
  .replace('/*__VECTORS__*/{}', JSON.stringify(iconsDoc.icons))
  .replace('/*__ICON_NAMES__*/{}', JSON.stringify(iconsDoc.names));

const shapes = [...foundationShapes, ...controlShapes, ...dataShapes, ...feedbackShapes];
const shortcuts = [...foundationShortcuts, ...controlShortcuts, ...dataShortcuts, ...feedbackShortcuts];

const collectionInstructions = [
  'Element Plus stencil collection built from the official element-plus@2.14.10 npm source and @element-plus/icons-vue@2.3.2 (MIT).',
  'Collection settings (primaryColor, successColor, warningColor, dangerColor, infoColor, borderRadius, defaultFont) are evaluated when a shape is placed. Colour shades follow Element Plus SCSS getColorMixLevel(): light-3/5/7/8/9 mix with white at 30/50/70/80/90%; dark-2 mixes with black at 20%.',
  'The official light theme variables are embedded from theme-chalk/index.css. Key geometry follows theme-chalk/src/common/var.scss and component SCSS: component sizes large 40 / default 32 / small 24; radius base 4; text 14; button padding 16 horizontal; input padding 12 horizontal; tag heights 32 / 24 / 20; card padding 20; tabs header 40; menu rows 56 / 50; dialog padding 16; table rows 48 / 40 / 32; pagination buttons 40 / 32 / 24; progress track 6.',
  'Use named Shortcut presets for variants and states. Every selectable surface exposes editable content, type/appearance, size and state properties. Icons use official Element Plus SVG vectors embedded in collection://vectors/<kebab-name>.svg; 292 official icons are available.',
  'Canvas typography uses embedded Inter as the cross-platform rendering face for the official Element Plus font stack (Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Arial, sans-serif); Chinese glyphs fall back to the system font. Toolbar actions include Fit Width / Fit Height where geometry is content-dependent.',
].join(' ');

const settings = `  <Properties>
    <PropertyGroup name="Element Plus Theme">
      <Property name="primaryColor" displayName="Primary Color" type="Color">#409EFFFF</Property>
      <Property name="successColor" displayName="Success Color" type="Color">#67C23AFF</Property>
      <Property name="warningColor" displayName="Warning Color" type="Color">#E6A23CFF</Property>
      <Property name="dangerColor" displayName="Danger Color" type="Color">#F56C6CFF</Property>
      <Property name="infoColor" displayName="Info Color" type="Color">#909399FF</Property>
      <Property name="borderRadius" displayName="Base Border Radius (px)" type="Num">4</Property>
      <Property name="defaultFont" displayName="Default Font" type="Font">Inter|normal|normal|14px</Property>
    </PropertyGroup>
  </Properties>`;

const definition = `<Shapes xmlns="http://www.evolus.vn/Namespace/Pencil"
        xmlns:p="http://www.evolus.vn/Namespace/Pencil"
        xmlns:svg="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        xmlns:dc="http://purl.org/dc/elements/1.1/"
        id="community.pencil.elementplus"
        displayName="Element Plus"
        author="Evolus Pencil Community"
        url="https://element-plus.org"
        version="1.0.0"
        description="Element Plus 2.14.10 stencil library: official CSS design variables, SCSS-derived color scales, 29 editable components and ${shortcuts.length} named presets for enterprise forms, data tables, navigation and feedback."
        instructions="${xml(collectionInstructions)}"
        system="false">

${settings}

  <Script>${cdata(runtime)}</Script>

${shapes.join('\n\n')}

  <!-- Named presets / Shortcuts -->
${shortcuts.join('\n\n')}

  <Fonts>
    <Font name="Inter" regular="fonts/Inter/Inter-normal-normal.ttf" medium="fonts/Inter/Inter-500-normal.ttf" sbold="fonts/Inter/Inter-600-normal.ttf" bold="fonts/Inter/Inter-bold-normal.ttf"/>
  </Fonts>
</Shapes>
`;

fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, 'Definition.xml'), definition);
fs.mkdirSync(path.join(dist, 'fonts/Inter'), { recursive: true });
for (const file of fs.readdirSync(path.join(root, 'src/fonts/Inter'))) {
  if (file.endsWith('.ttf') || file === 'LICENSE.txt') fs.copyFileSync(path.join(root, 'src/fonts/Inter', file), path.join(dist, 'fonts/Inter', file));
}

const shapeIds = [...definition.matchAll(/<Shape id="([^"]+)"/g)].map((m) => m[1]);
const shortcutIds = [...definition.matchAll(/<Shortcut id="([^"]+)"/g)].map((m) => m[1]);
const entries = [...definition.matchAll(/<(Shape|Shortcut) id="([^"]+)" displayName="([^"]+)"/g)].map((m) => ({
  kind: m[1].toLowerCase(),
  id: m[2],
  displayName: m[3].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>'),
}));
const iconIds = [...shapeIds, ...shortcutIds];
const manifest = {
  collectionId: 'community.pencil.elementplus',
  displayName: 'Element Plus',
  version: '1.0.0',
  upstream: { elementPlus: tokensDoc.version, icons: iconsDoc.version, license: 'MIT' },
  shapeCount: shapeIds.length,
  shortcutCount: shortcutIds.length,
  shapes: shapeIds,
  shortcuts: shortcutIds,
  entries,
  iconIds,
  sourceHashes: tokensDoc.source,
};
fs.writeFileSync(path.join(dist, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'src/icon-ids.generated.json'), JSON.stringify(iconIds, null, 2) + '\n');
console.log(`Built ${path.relative(root, path.join(dist, 'Definition.xml'))}: ${shapeIds.length} shapes, ${shortcutIds.length} shortcuts, ${(definition.length / 1024).toFixed(0)} KB`);
