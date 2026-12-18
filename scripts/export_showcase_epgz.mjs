#!/usr/bin/env node
// Exports the live showcase document through Pencil's own MCP endpoint into a portable .epgz archive.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const endpoint = process.env.PENCIL_MCP_URL || 'http://[::1]:1919/mcp';
let sessionId = null;
let nextId = 1;

async function rpc(method, params, notification = false) {
  const headers = {
    'content-type': 'application/json',
    accept: 'application/json, text/event-stream',
    ...(sessionId ? { 'mcp-session-id': sessionId, 'mcp-protocol-version': '2025-03-26' } : {}),
  };
  const response = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', ...(notification ? {} : { id: nextId++ }), method, params }),
  });
  if (!sessionId) sessionId = response.headers.get('mcp-session-id');
  if (notification) return null;
  const payload = await response.json();
  if (payload.error) throw new Error(`${method}: ${JSON.stringify(payload.error)}`);
  return payload.result;
}

async function tool(name, args = {}) {
  const result = await rpc('tools/call', { name, arguments: args });
  const text = result.content?.find((item) => item.type === 'text')?.text;
  if (result.isError) throw new Error(`${name}: ${text}`);
  try { return JSON.parse(text); } catch { return text; }
}

await rpc('initialize', {
  protocolVersion: '2025-03-26',
  capabilities: {},
  clientInfo: { name: 'elementplus-epgz-exporter', version: '1.0.0' },
});
await rpc('notifications/initialized', {}, true);

const active = await tool('get_active_document');
if (active.documentTitle !== '* Unsaved document') {
  throw new Error(`Refusing to export unexpected active document: ${active.documentTitle}`);
}
if (active.pages.length !== 4) throw new Error(`Expected 4 showcase pages, got ${active.pages.length}`);

const staging = fs.mkdtempSync(path.join(os.tmpdir(), 'elementplus-epgz-'));
const pageFiles = [];
for (let index = 0; index < active.pages.length; index++) {
  const meta = active.pages[index];
  const page = await tool('get_page_content', { pageId: meta.id, format: 'svg' });
  const match = String(page.svg).match(/^<svg\b[^>]*>([\s\S]*)<\/svg>$/);
  if (!match) throw new Error(`Page ${meta.title} did not return a complete SVG wrapper`);
  const fileName = `page_${meta.id}.xml`;
  const background = '#F5F7FAFF';
  const xml = `<p:Page xmlns:p="http://www.evolus.vn/Namespace/Pencil"><p:Properties>`
    + `<p:Property name="id">${meta.id}</p:Property>`
    + `<p:Property name="fid">${escapeXml(meta.title)}</p:Property>`
    + `<p:Property name="name">${escapeXml(meta.title)}</p:Property>`
    + `<p:Property name="width">${meta.width}</p:Property>`
    + `<p:Property name="height">${meta.height}</p:Property>`
    + `<p:Property name="backgroundColor">${background}</p:Property>`
    + `<p:Property name="pageFileName">${fileName}</p:Property>`
    + `<p:Property name="zoom">1</p:Property>`
    + `</p:Properties><p:Content>${match[1]}</p:Content></p:Page>`;
  fs.writeFileSync(path.join(staging, fileName), xml + '\n');
  pageFiles.push({ fileName, id: meta.id, title: meta.title });
}

const contentXml = `<Document xmlns="http://www.evolus.vn/Namespace/Pencil"><Properties><Property name="activeId">${active.activePageId}</Property></Properties><Pages>`
  + pageFiles.map((page) => `<Page href="${page.fileName}"/>`).join('')
  + `</Pages></Document>\n`;
fs.writeFileSync(path.join(staging, 'content.xml'), contentXml);
const fontStaging = path.join(staging, 'fonts/Inter');
fs.mkdirSync(fontStaging, { recursive: true });
const fontSource = path.resolve('dist/community.pencil.elementplus/fonts/Inter');
for (const file of fs.readdirSync(fontSource)) {
  if (file.endsWith('.ttf')) fs.copyFileSync(path.join(fontSource, file), path.join(fontStaging, file));
}
fs.writeFileSync(path.join(staging, 'fonts/registry.xml'), `<FontRegistry xmlns="http://www.evolus.vn/Namespace/Pencil"><Font name="Inter" location="Inter" source="community.pencil.elementplus" auto-embed="true"><FontStyle weight="normal" style="normal" href="Inter-normal-normal.ttf"/><FontStyle weight="500" style="normal" href="Inter-500-normal.ttf"/><FontStyle weight="600" style="normal" href="Inter-600-normal.ttf"/><FontStyle weight="bold" style="normal" href="Inter-bold-normal.ttf"/></Font></FontRegistry>`);

const outArg = process.argv[2] || 'examples/element-plus-showcase.epgz';
const output = path.resolve(outArg);
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.rmSync(output, { force: true });
execFileSync('tar', ['-czf', output, '-C', staging, 'content.xml', ...pageFiles.map((page) => page.fileName), 'fonts'], { stdio: 'inherit' });
fs.rmSync(staging, { recursive: true, force: true });

console.log(`Exported ${pageFiles.length} showcase pages to ${output}`);
for (const page of pageFiles) console.log(`  ${page.id}  ${page.title}`);

function escapeXml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
