#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve('.');
const dist = path.join(root, 'dist/community.pencil.elementplus');
const iconsDir = path.join(dist, 'icons');
fs.mkdirSync(iconsDir, { recursive: true });
const manifest = JSON.parse(fs.readFileSync(path.join(dist, 'manifest.json'), 'utf8'));
const iconsDoc = JSON.parse(fs.readFileSync(path.join(root, 'src/icons.generated.json'), 'utf8'));
let playwrightModule;
try {
  playwrightModule = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
} catch {
  playwrightModule = await import(pathToFileURL('/private/tmp/vb-playwright/node_modules/playwright/index.mjs').href);
}
const { chromium } = playwrightModule;
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
});

const C = {
  primary: '#409EFF', primaryH: '#79BBFF', primaryL7: '#C6E2FF', primaryL8: '#D9ECFF', primaryL9: '#ECF5FF',
  success: '#67C23A', successL9: '#F0F9EB', warning: '#E6A23C', warningL9: '#FDF6EC',
  danger: '#F56C6C', dangerL5: '#FAB6B6', dangerL8: '#FDE2E2', dangerL9: '#FEF0F0',
  info: '#909399', infoL9: '#F4F4F5', infoL5: '#C8C9CC', infoL8: '#E9E9EB',
  text: '#303133', regular: '#606266', secondary: '#909399', placeholder: '#A8ABB2', disabled: '#C0C4CC',
  border: '#DCDFE6', borderLight: '#E4E7ED', borderLighter: '#EBEEF5', fill: '#F0F2F5', fillLight: '#F5F7FA', white: '#FFFFFF',
};

const box = (content, style = '') => `<div style="${style}">${content}</div>`;
const px = (v) => `${v}px`;
const iconSvg = (name, size = 18, color = C.regular) => {
  const xml = iconsDoc.icons[name] || iconsDoc.icons['element-plus'];
  return xml
    .replace('width="24" height="24"', `width="${size}" height="${size}"`)
    .replace(/fill="currentColor"/g, `fill="${color}"`);
};
const abs = (style, content) => box(content, `position:absolute;${style}`);
const family = (id) => id.split('_')[0];
const has = (id, ...parts) => parts.some((p) => id.includes(p));

function buttonIcon(id) {
  if (id === 'button_circle') return abs('left:9px;top:9px;width:30px;height:30px;border-radius:50%;background:#409EFF;display:flex;align-items:center;justify-content:center', iconSvg('search', 14, '#fff'));
  let bg = C.white, border = `1px solid ${C.border}`, fg = C.regular, text = 'Button';
  if (has(id, 'primary') || id === 'button') { bg = C.primary; border = `1px solid ${C.primary}`; fg = C.white; text = 'Primary'; }
  if (has(id, 'danger')) { if (has(id, 'plain')) { bg = C.dangerL9; border = `1px solid ${C.dangerL5}`; fg = C.danger; text = 'Delete'; } else { bg = C.danger; border = `1px solid ${C.danger}`; fg = C.white; text = 'Danger'; } }
  if (has(id, 'success')) { bg = C.success; border = `1px solid ${C.success}`; fg = C.white; text = 'Success'; }
  if (has(id, 'warning')) { bg = C.warning; border = `1px solid ${C.warning}`; fg = C.white; text = 'Warning'; }
  if (has(id, 'info')) { bg = C.info; border = `1px solid ${C.info}`; fg = C.white; text = 'Info'; }
  if (has(id, 'plain') && !has(id, 'danger')) { bg = C.primaryL9; border = `1px solid ${C.primaryH}`; fg = C.primary; text = 'Plain'; }
  if (has(id, 'dashed')) { bg = C.primaryL9; border = `1px dashed ${C.primaryH}`; fg = C.primary; text = 'Dashed'; }
  if (has(id, 'text')) { bg = 'transparent'; border = 'none'; fg = C.primary; text = 'Text'; }
  if (has(id, 'link')) { bg = 'transparent'; border = 'none'; fg = C.primary; text = 'Link'; }
  if (has(id, 'disabled')) { bg = '#A0CFFF'; border = '1px solid #A0CFFF'; fg = '#fff'; text = 'Disabled'; }
  if (has(id, 'loading')) { fg = '#fff'; text = 'Load'; }
  if (has(id, 'default')) text = 'Default';
  const radius = has(id, 'round') ? '16px' : '4px';
  const left = has(id, 'round') || has(id, 'large') ? '2px' : '4px';
  const width = has(id, 'round') || has(id, 'large') ? '44px' : '40px';
  const height = has(id, 'small') ? '18px' : '24px';
  const top = has(id, 'small') ? '15px' : '12px';
  const icon = has(id, 'loading') ? `<span style="font-size:12px;line-height:1;margin-right:2px">◌</span>` : '';
  return abs(`left:${left};top:${top};width:${width};height:${height};border-radius:${radius};background:${bg};border:${border};display:flex;align-items:center;justify-content:center;color:${fg};font-size:${has(id,'small')?8:9}px;font-weight:600;box-sizing:border-box`, icon + text);
}

function inputIcon(id) {
  if (has(id, 'textarea')) {
    return abs(`left:5px;top:5px;width:38px;height:38px;border:1px solid ${C.border};border-radius:4px;background:#fff;box-sizing:border-box;padding:7px 5px`, `<div style="height:2px;background:${C.secondary};margin-bottom:5px;border-radius:1px;width:90%"></div><div style="height:2px;background:${C.secondary};margin-bottom:5px;border-radius:1px;width:64%"></div><div style="position:absolute;right:4px;bottom:3px;font-size:6px;color:${C.secondary}">12/50</div>`);
  }
  if (has(id, 'number')) {
    return abs(`left:3px;top:12px;width:42px;height:24px;border:1px solid ${C.border};border-radius:4px;background:#fff;box-sizing:border-box`, `<div style="position:absolute;left:0;top:0;bottom:0;width:11px;background:${C.fillLight};border-right:1px solid ${C.border};display:flex;align-items:center;justify-content:center;color:${C.regular};font-size:12px">−</div><div style="position:absolute;right:0;top:0;bottom:0;width:11px;background:${C.fillLight};border-left:1px solid ${C.border};display:flex;align-items:center;justify-content:center;color:${C.regular};font-size:12px">+</div><div style="position:absolute;left:0;right:0;text-align:center;line-height:22px;font-size:10px;color:${C.regular}">42</div>`);
  }
  let border = C.border, fg = C.placeholder, extra = '', value = 'Input';
  if (has(id, 'focus')) { border = C.primary; fg = C.regular; value = 'Focused'; }
  if (has(id, 'error')) { border = C.danger; fg = C.regular; value = 'Invalid'; }
  if (has(id, 'disabled')) { border = C.borderLight; fg = C.disabled; value = 'Disabled'; }
  if (has(id, 'search')) { value = 'Search'; extra = `<span style="margin-right:3px;display:flex">${iconSvg('search', 10, C.placeholder)}</span>`; }
  if (has(id, 'password')) { value = '••••••'; extra = `<span style="position:absolute;right:5px;display:flex">${iconSvg('view', 10, C.placeholder)}</span>`; }
  if (has(id, 'clearable')) { value = 'Element'; extra = `<span style="position:absolute;right:5px;color:${C.placeholder};font-size:9px">×</span>`; }
  if (has(id, 'search')) fg = C.placeholder;
  if (has(id, 'disabled')) return abs(`left:4px;top:13px;width:40px;height:22px;border:1px solid ${border};border-radius:4px;background:${C.fillLight};box-sizing:border-box`, '');
  return abs(`left:4px;top:13px;width:40px;height:22px;border:1px solid ${border};border-radius:4px;background:#fff;box-sizing:border-box;display:flex;align-items:center;padding:0 4px;color:${fg};font-size:8px`, extra + value);
}

function selectIcon(id) {
  const open = has(id, 'open');
  const multiple = has(id, 'multiple');
  const main = abs(`left:4px;top:${open ? '4px' : '13px'};width:40px;height:22px;border:1px solid ${has(id,'focus')?C.primary:C.border};border-radius:4px;background:${has(id,'disabled')?C.fillLight:'#fff'};box-sizing:border-box`, multiple ? `<div style="position:absolute;left:3px;top:4px;height:12px;padding:0 3px;background:${C.fillLight};border-radius:3px;font-size:6px;line-height:12px;color:${C.regular}">Tag</div><div style="position:absolute;left:25px;top:4px;height:12px;padding:0 3px;background:${C.fillLight};border-radius:3px;font-size:6px;line-height:12px;color:${C.regular}">+2</div>` : `<span style="position:absolute;left:5px;top:5px;font-size:8px;color:${C.regular}">${has(id,'disabled')?'Disabled':'Option 2'}</span>`) + `<span style="position:absolute;right:4px;top:5px;width:9px;height:9px">${iconSvg('arrow-down', 9, C.placeholder)}</span>`;
  const menu = open ? `<div style="position:absolute;left:4px;top:28px;width:40px;height:18px;background:#fff;border:1px solid ${C.borderLighter};box-shadow:0 2px 5px rgba(0,0,0,.12);border-radius:3px"><div style="height:6px"></div><div style="height:5px;line-height:5px;font-size:5px;padding-left:5px;color:${C.primary};font-weight:bold">Option 2</div></div>` : '';
  return main + menu;
}

function checkboxIcon(id) {
  const checked = has(id, 'checked');
  const indet = has(id, 'indeterminate');
  const button = has(id, 'button');
  if (button) return abs(`left:4px;top:13px;width:40px;height:22px;border-radius:4px;background:${checked?C.primary:'#fff'};border:1px solid ${checked?C.primary:C.border};color:${checked?'#fff':C.regular};font-size:8px;display:flex;align-items:center;justify-content:center`, checked ? 'Selected' : 'Option');
  const fill = checked || indet ? C.primary : '#fff';
  const mark = checked ? `<span style="color:#fff;font-size:11px;line-height:13px;display:block;margin-left:2px">✓</span>` : indet ? `<span style="width:8px;height:2px;background:#fff;display:block;margin:5px 2px"></span>` : '';
  return abs(`left:8px;top:16px;width:14px;height:14px;border-radius:2px;background:${fill};border:1px solid ${fill};box-sizing:content-box`, mark) + abs(`left:27px;top:18px;font-size:9px;color:${checked||indet?C.primary:C.regular}`, indet ? 'Mixed' : checked ? 'Checked' : 'Check');
}

function radioIcon(id) {
  const checked = has(id, 'checked');
  if (has(id, 'button')) return abs(`left:4px;top:13px;width:40px;height:22px;border-radius:4px;background:${checked?C.primary:'#fff'};border:1px solid ${checked?C.primary:C.border};color:${checked?'#fff':C.regular};font-size:8px;display:flex;align-items:center;justify-content:center`, 'Option');
  return abs(`left:8px;top:16px;width:14px;height:14px;border-radius:50%;background:${checked?C.primary:'#fff'};border:1px solid ${checked?C.primary:C.border};box-sizing:border-box`, checked ? `<div style="width:4px;height:4px;border-radius:50%;background:#fff;margin:4px"></div>` : '') + abs(`left:27px;top:18px;font-size:9px;color:${checked?C.primary:C.regular}`, checked ? 'Selected' : 'Radio');
}

function switchIcon(id) {
  const on = has(id, 'checked') && id !== 'switch';
  return abs(`left:6px;top:15px;width:36px;height:18px;border-radius:10px;background:${on?C.primary:C.border};border:1px solid ${on?C.primary:C.border};box-sizing:border-box`, `<div style="position:absolute;left:${on?'18px':'1px'};top:1px;width:14px;height:14px;border-radius:50%;background:#fff"></div>`);
}

function tagIcon(id) {
  let bg = C.primaryL9, border = C.primaryL8, fg = C.primary, text = 'Tag';
  if (has(id, 'success')) { bg = C.successL9; border = '#E1F3D8'; fg = C.success; text = 'Success'; }
  if (has(id, 'info')) { bg = C.infoL9; border = C.infoL8; fg = C.info; text = 'Info'; }
  if (has(id, 'warning')) { bg = C.warningL9; border = '#FAECD8'; fg = C.warning; text = 'Warning'; }
  if (has(id, 'danger')) { bg = C.dangerL9; border = C.dangerL8; fg = C.danger; text = 'Danger'; }
  if (has(id, 'plain')) { bg = '#fff'; border = C.primaryH; fg = C.primary; text = 'Plain'; }
  if (has(id, 'dark')) { bg = C.primary; border = C.primary; fg = '#fff'; text = 'Dark'; }
  const radius = has(id, 'round') ? '10px' : '4px';
  return abs(`left:4px;top:14px;width:40px;height:20px;border-radius:${radius};background:${bg};border:1px solid ${border};box-sizing:border-box;color:${fg};font-size:8px;display:flex;align-items:center;justify-content:center;gap:2px`, text + (has(id, 'closable') ? '<span style="font-size:8px;opacity:.8">×</span>' : '') + (has(id, 'icon') ? iconSvg('element-plus', 9, fg) : ''));
}

function alertIcon(id) {
  let type = 'info', color = C.info, bg = C.infoL9, text = 'Alert';
  if (has(id, 'primary')) { type = 'primary'; color = C.primary; bg = C.primaryL9; }
  if (has(id, 'success')) { type = 'success'; color = C.success; bg = C.successL9; text = 'Success'; }
  if (has(id, 'warning')) { type = 'warning'; color = C.warning; bg = C.warningL9; text = 'Warning'; }
  if (has(id, 'error')) { type = 'error'; color = C.danger; bg = C.dangerL9; text = 'Error'; }
  if (has(id, 'dark')) { bg = color; color = '#fff'; }
  const glyph = type === 'success' ? 'circle-check-filled' : type === 'error' ? 'circle-close-filled' : type === 'warning' ? 'warning-filled' : 'info-filled';
  const desc = has(id, 'description');
  return abs(`left:3px;top:${desc?'6px':'13px'};width:42px;height:${desc?'36px':'22px'};border-radius:4px;background:${bg};box-sizing:border-box;padding:4px`, `<div style="display:flex;align-items:center;gap:3px;color:${color};font-size:7px">${iconSvg(glyph, 11, color)}<span>${text}</span></div>${desc?`<div style="font-size:5px;color:${color};margin-top:3px;opacity:.85">A helpful description</div>`:''}`);
}

function makeIcon(id) {
  const f = family(id);
  if (f === 'icon') {
    const name = has(id, 'success') ? 'circle-check-filled' : has(id, 'warning') ? 'warning-filled' : has(id, 'danger') ? 'circle-close-filled' : has(id, 'loading') ? 'loading' : 'element-plus';
    const color = has(id, 'primary') ? C.primary : has(id, 'secondary') ? C.secondary : has(id, 'success') ? C.success : has(id, 'warning') ? C.warning : has(id, 'danger') ? C.danger : C.primary;
    return abs(`left:11px;top:11px;width:26px;height:26px;display:flex;align-items:center;justify-content:center`, iconSvg(name, 26, color));
  }
  if (f === 'text') {
    const color = has(id, 'success') ? C.success : has(id, 'warning') ? C.warning : has(id, 'danger') ? C.danger : has(id, 'disabled') ? C.placeholder : has(id, 'secondary') || id === 'text_caption' ? C.secondary : has(id, 'title') || has(id, 'subtitle') ? C.text : C.regular;
    const size = id === 'text_title' ? 20 : id === 'text_subtitle' ? 17 : id === 'text_caption' ? 12 : 16;
    return box('Aa', `width:48px;height:48px;display:flex;align-items:center;justify-content:center;color:${color};font-size:${size}px;font-weight:${has(id,'title')||has(id,'subtitle')?600:400}`);
  }
  if (f === 'divider') {
    if (has(id, 'vertical')) return abs(`left:23px;top:8px;width:1px;height:32px;background:${C.border}`, '');
    const withTitle = has(id, 'title');
    return abs(`left:3px;top:24px;height:1px;width:${withTitle?'14px':'42px'};background:${C.border}`, '') + (withTitle ? abs(`left:${has(id,'left')?'4px':has(id,'right')?'25px':'17px'};top:17px;font-size:8px;color:${C.regular};background:#fff;padding:0 2px`, 'Title') + abs(`left:${has(id,'left')?'32px':has(id,'right')?'4px':'4px'};top:24px;height:1px;width:${has(id,'center')?'28px':'12px'};background:${C.border}`, '') : '');
  }
  if (f === 'surface') {
    const backdrop = has(id, 'backdrop');
    if (backdrop) return abs(`left:4px;top:4px;width:40px;height:40px;border-radius:4px;background:rgba(0,0,0,.5)`, `<div style="position:absolute;left:10px;top:10px;width:20px;height:20px;background:#fff;border-radius:3px"></div>`);
    if (has(id, 'page')) return abs(`left:4px;top:4px;width:40px;height:40px;background:#F2F3F5;border-radius:4px`, `<div style="position:absolute;left:8px;top:9px;width:24px;height:16px;background:#fff;border:1px solid ${C.borderLighter};border-radius:3px"></div>`);
    return abs(`left:5px;top:7px;width:38px;height:34px;border-radius:4px;background:#fff;border:1px solid ${has(id,'popper')?C.borderLighter:C.borderLight};box-shadow:${has(id,'popper')?'0 2px 8px rgba(0,0,0,.13)':'0 1px 2px rgba(0,0,0,.04)'}`, `<div style="height:5px;border-bottom:1px solid ${C.borderLighter};margin:7px 6px 5px"></div><div style="height:3px;width:18px;background:${C.border};border-radius:2px;margin:0 6px 4px"></div><div style="height:3px;width:25px;background:${C.borderLighter};border-radius:2px;margin:0 6px"></div>`);
  }
  if (f === 'button') return buttonIcon(id);
  if (f === 'input') return inputIcon(id);
  if (f === 'select') return selectIcon(id);
  if (f === 'checkbox') return checkboxIcon(id);
  if (f === 'radio') return radioIcon(id);
  if (f === 'switch') return switchIcon(id);
  if (f === 'link') {
    const color = has(id, 'success') ? C.success : has(id, 'warning') ? C.warning : has(id, 'danger') ? C.danger : has(id, 'info') ? C.info : has(id, 'disabled') ? '#B3D8FF' : has(id, 'default') ? C.regular : C.primary;
    return abs(`left:5px;top:20px;font-size:10px;font-weight:500;color:${color};${has(id,'underline')?'text-decoration:underline;text-underline-offset:3px;':''}`, 'Link') + (has(id,'underline')?abs(`left:7px;top:31px;width:28px;height:1px;background:${color}`,''):'');
  }
  if (f === 'form') {
    const top = has(id, 'top');
    const rows = [0, 1, 2].map((i) => top
      ? `<div style="position:absolute;left:4px;top:${3+i*14}px;width:13px;height:4px;border-radius:2px;background:${C.secondary};opacity:.65"></div><div style="position:absolute;left:21px;top:${2+i*14}px;width:24px;height:10px;border:1px solid ${has(id,'error')&&i===1?C.danger:C.border};border-radius:2px;background:#fff"></div>`
      : `<div style="position:absolute;left:4px;top:${15+i*10}px;width:11px;height:4px;border-radius:2px;background:${C.secondary};opacity:.65"></div><div style="position:absolute;left:19px;top:${12+i*10}px;width:26px;height:9px;border:1px solid ${has(id,'error')&&i===1?C.danger:C.border};border-radius:2px;background:#fff"></div>`).join('');
    return abs(`left:0;top:0;width:48px;height:48px`, rows);
  }
  if (f === 'table') {
    let rows = `<div style="display:flex;height:10px;line-height:10px;color:${C.secondary};font-size:6px;border-bottom:1px solid ${C.borderLighter}"><span style="flex:1.3;padding-left:3px">Name</span><span style="flex:1">Role</span><span style="flex:1">Score</span></div>`;
    for (let i = 0; i < 3; i++) rows += `<div style="display:flex;height:9px;line-height:9px;font-size:6px;color:${C.regular};border-bottom:1px solid ${C.borderLighter};${has(id,'striped')&&i===1?`background:${C.fillLight};`:''}"><span style="flex:1.3;padding-left:3px">User ${i+1}</span><span style="flex:1">${i===0?'Design':i===1?'Eng.':'Ops'}</span><span style="flex:1">${90+i*3}</span></div>`;
    if (has(id,'selection')) rows = rows.replace('Name','☐ Name');
    return abs(`left:3px;top:5px;width:42px;height:38px;background:#fff;border:1px solid ${has(id,'bordered')?C.borderLighter:'transparent'};border-radius:3px;overflow:hidden`, rows);
  }
  if (f === 'tag') return tagIcon(id);
  if (f === 'tabs') {
    const card = has(id, 'card');
    return abs(`left:2px;top:${card?'8px':'9px'};width:44px;height:14px;display:flex;align-items:center;justify-content:space-around;font-size:7px;color:${C.regular};background:${has(id,'border_card')?C.fillLight:'transparent'};border:${card?`1px solid ${C.borderLight}`:'none'};border-radius:${card?'3px 3px 0 0':'0'}`, `<span>One</span><span style="color:${C.primary};font-weight:600">Two</span><span>Three</span>`) + abs(`left:3px;top:23px;width:42px;height:2px;background:${C.borderLight}`, '') + abs(`left:16px;top:23px;width:15px;height:2px;background:${C.primary}`, '') + abs(`left:6px;top:30px;width:26px;height:3px;border-radius:2px;background:${C.borderLighter}`, '');
  }
  if (f === 'steps') {
    const vertical = has(id, 'vertical');
    if (vertical) return abs(`left:10px;top:5px;width:2px;height:36px;background:${C.borderLight}`,'') + [0,1,2].map((i)=>abs(`left:5px;top:${5+i*15}px;width:12px;height:12px;border-radius:50%;background:#fff;border:2px solid ${i<2?C.primary:C.borderLight};box-sizing:border-box;color:${i<2?C.primary:C.placeholder};font-size:7px;display:flex;align-items:center;justify-content:center`, i===0?'✓':String(i+1)) + abs(`left:22px;top:${7+i*15}px;width:18px;height:3px;border-radius:2px;background:${i<2?C.primary:C.borderLight}`,'')).join('');
    return abs(`left:7px;top:17px;width:34px;height:2px;background:${C.borderLight}`,'') + abs(`left:7px;top:17px;width:17px;height:2px;background:${has(id,'success')?C.success:C.primary}`,'') + [0,1,2].map((i)=>abs(`left:${3+i*16}px;top:11px;width:12px;height:12px;border-radius:50%;background:#fff;border:2px solid ${i===0?(has(id,'success')?C.success:C.primary):i===1?(has(id,'error')?C.danger:C.text):C.borderLight};box-sizing:border-box;color:${i===0?(has(id,'success')?C.success:C.primary):i===1?(has(id,'error')?C.danger:C.text):C.placeholder};font-size:7px;display:flex;align-items:center;justify-content:center`, i===0?'✓':String(i+1))).join('');
  }
  if (f === 'pagination') {
    if (has(id, 'simple')) return abs(`left:5px;top:17px;width:38px;height:14px;display:flex;align-items:center;justify-content:space-between;font-size:8px;color:${C.regular}`, '<span>‹</span><span>3 / 20</span><span>›</span>');
    const bg = has(id,'background');
    return abs(`left:3px;top:14px;width:42px;height:20px;display:flex;align-items:center;justify-content:space-between;font-size:8px;color:${C.regular}`, [0,1,2,3,4].map((i)=>`<span style="width:8px;height:17px;display:flex;align-items:center;justify-content:center;border-radius:2px;${bg?`background:${i===2?C.primary:C.fill};color:${i===2?'#fff':C.regular};font-weight:${i===2?700:400}`:i===2?'color:#409EFF;font-weight:700;':''}">${i===0?'1':i===1?'2':i===2?'3':i===3?'4':'›'}</span>`).join(''));
  }
  if (f === 'progress') {
    if (has(id, 'circle') || has(id, 'dashboard')) {
      const success = has(id,'success'), ex = has(id,'exception'); const color = success?C.success:ex?C.danger:C.primary;
      return abs(`left:8px;top:8px;width:32px;height:32px`, `<svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="none" stroke="${C.borderLighter}" stroke-width="4"/><circle cx="16" cy="16" r="12" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${success?75:54} 75" transform="rotate(-90 16 16)"/></svg>`) + abs('left:0;top:14px;width:48px;text-align:center;font-size:9px;color:#606266', success?'100%':ex?'70%':'75%');
    }
    const color = has(id,'success')?C.success:has(id,'warning')?C.warning:has(id,'exception')?C.danger:C.primary;
    return abs(`left:4px;top:20px;width:40px;height:6px;border-radius:3px;background:${C.borderLighter}`, `<div style="position:absolute;left:0;top:0;bottom:0;width:${has(id,'success')?100:has(id,'exception')?70:has(id,'warning')?60:45}%;border-radius:3px;background:${color}"></div>`) + abs(`left:31px;top:16px;font-size:6px;color:${C.secondary}`, has(id,'success')?'100%':'60%');
  }
  if (f === 'badge') {
    const dot = has(id, 'dot');
    if (dot) return abs(`left:20px;top:20px;width:8px;height:8px;border-radius:50%;background:${C.danger};border:1px solid #fff;box-sizing:border-box`,'');
    const type = has(id,'primary')?'primary':has(id,'success')?'success':has(id,'info')?'info':has(id,'warning')?'warning':'danger';
    const color = C[type] || C.danger; const text = has(id,'max')?'99+':type==='success'?'OK':type==='info'?'New':type==='primary'?'8':'12';
    return abs(`left:${text.length>1?8:16}px;top:15px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:${color};border:1px solid #fff;box-sizing:content-box;color:#fff;font-size:9px;display:flex;align-items:center;justify-content:center`, text);
  }
  if (f === 'avatar') {
    const square = has(id, 'square'); const bg = has(id,'primary')?C.primary:C.disabled;
    const content = has(id,'icon') ? iconSvg('user-filled', 22, '#fff') : 'EP';
    const size = has(id,'small')?28:has(id,'large')?44:36;
    return abs(`left:${(48-size)/2}px;top:${(48-size)/2}px;width:${size}px;height:${size}px;border-radius:${square?'4px':'50%'};background:${bg};display:flex;align-items:center;justify-content:center;color:#fff;font-size:${Math.round(size*.34)}px;font-weight:600`, content);
  }
  if (f === 'breadcrumb') return abs(`left:2px;top:20px;font-size:7px;color:${C.regular};white-space:nowrap`, `Home <span style="color:${C.placeholder};margin:0 2px">${has(id,'arrow')?'›':'/'}</span> <b style="color:${C.text}">Page</b>`);
  if (f === 'card') {
    return abs(`left:4px;top:8px;width:40px;height:32px;border-radius:4px;background:#fff;border:1px solid ${C.borderLight};box-shadow:${has(id,'shadow')||has(id,'simple')?'0 2px 6px rgba(0,0,0,.1)':'none'};overflow:hidden`, `<div style="height:11px;border-bottom:1px solid ${C.borderLight};padding:4px 4px 0;font-size:6px;color:${C.text};font-weight:600">Card</div><div style="padding:5px 4px"><div style="height:2px;width:28px;background:${C.border};border-radius:1px;margin-bottom:3px"></div><div style="height:2px;width:20px;background:${C.borderLighter};border-radius:1px"></div></div>${has(id,'footer')?`<div style="position:absolute;left:0;right:0;bottom:0;height:8px;border-top:1px solid ${C.borderLight};background:${C.fillLight}"></div>`:''}`);
  }
  if (f === 'dialog') {
    return abs(`left:3px;top:7px;width:42px;height:34px;border-radius:4px;background:#fff;box-shadow:0 2px 7px rgba(0,0,0,.16);padding:4px;box-sizing:border-box`, `<div style="font-size:7px;font-weight:600;color:${C.text};margin-bottom:5px">Dialog</div><div style="height:2px;width:30px;background:${C.secondary};border-radius:1px;margin-bottom:3px"></div><div style="height:2px;width:23px;background:${C.border};border-radius:1px"></div><div style="position:absolute;right:4px;bottom:4px;display:flex;gap:2px"><span style="font-size:5px;padding:2px 3px;border:1px solid ${C.border};border-radius:2px;color:${C.regular}">Cancel</span><span style="font-size:5px;padding:2px 3px;border-radius:2px;background:${has(id,'danger')?C.danger:C.primary};color:#fff">OK</span></div>`);
  }
  if (f === 'menu') {
    if (has(id, 'horizontal')) return abs(`left:2px;top:12px;height:24px;width:44px;display:flex;align-items:center;gap:5px;font-size:7px;color:${C.regular};border-bottom:1px solid ${C.border}`, `<span style="color:${C.primary};height:24px;line-height:24px;border-bottom:2px solid ${C.primary};display:inline-block">Home</span><span>Team</span>`);
    return abs(`left:9px;top:4px;width:30px;height:40px;background:#fff;border-right:1px solid ${C.border};border-radius:3px 0 0 3px`, [0,1,2,3].map((i)=>`<div style="height:10px;line-height:10px;padding-left:5px;font-size:6px;border-left:${i===0?`2px solid ${C.primary}`:'2px solid transparent'};color:${i===0?C.primary:C.regular};background:${i===0?C.primaryL9:'transparent'}">${i===0?'Home':i===1?'Data':i===2?'Team':'More'}</div>`).join(''));
  }
  if (f === 'message') {
    const type = has(id,'success')?'success':has(id,'warning')?'warning':has(id,'error')?'error':has(id,'primary')?'primary':'info';
    const color = C[type] || C.info; const bg = has(id,'plain')?C.white:(C[type+'L9'] || C.infoL9);
    const glyph = type==='success'?'circle-check-filled':type==='error'?'circle-close-filled':type==='warning'?'warning-filled':'info-filled';
    return abs(`left:3px;top:14px;width:42px;height:20px;border-radius:4px;background:${bg};border:1px solid ${has(id,'plain')?C.borderLight:(C[type+'L8']||C.infoL8)};display:flex;align-items:center;gap:3px;padding:0 4px;box-sizing:border-box;color:${color};font-size:7px`, iconSvg(glyph, 11, color) + 'Message');
  }
  if (f === 'notification') {
    const type = has(id,'success')?'success':has(id,'warning')?'warning':has(id,'error')?'error':has(id,'primary')?'primary':'info'; const color=C[type]||C.info;
    return abs(`left:4px;top:8px;width:40px;height:32px;border-radius:5px;background:#fff;border:1px solid ${C.borderLighter};box-shadow:0 2px 6px rgba(0,0,0,.12);padding:5px;box-sizing:border-box`, `<div style="display:flex;align-items:center;gap:3px;color:${color}">${iconSvg('info-filled', 11, color)}<b style="font-size:7px;color:${C.text}">Notice</b></div><div style="height:2px;width:26px;background:${C.border};border-radius:1px;margin:5px 0 0 14px"></div>`);
  }
  if (f === 'empty') return abs(`left:9px;top:10px;width:30px;height:28px`, `<svg width="30" height="28" viewBox="0 0 30 28"><ellipse cx="15" cy="25" rx="11" ry="2.3" fill="#F8F9FB"/><path d="M5 17 9 8h12l4 9h-5l-2 4H12l-2-4Z" fill="#EEEFF3" stroke="#D5D7DE" stroke-width="1.2" stroke-linejoin="round"/><rect x="12" y="3" width="7" height="7" rx="1.5" fill="#F7F8FC" stroke="#E0E3E9"/></svg>`) + abs('left:0;top:38px;width:48px;text-align:center;font-size:6px;color:#909399','No Data');
  if (f === 'result') {
    const type = has(id,'success')?'success':has(id,'warning')?'warning':has(id,'error')?'error':'info'; const color=C[type]||C.info; const glyph=type==='success'?'circle-check-filled':type==='error'?'circle-close-filled':type==='warning'?'warning-filled':'info-filled';
    return abs('left:16px;top:5px;width:16px;height:16px', iconSvg(glyph,16,color)) + abs(`left:5px;top:24px;width:38px;text-align:center;font-size:7px;font-weight:600;color:${C.text}`, 'Success') + abs(`left:0;top:35px;width:48px;text-align:center;font-size:5px;color:${C.secondary}`, 'Result');
  }
  return abs('left:8px;top:12px;width:32px;height:24px;border-radius:4px;background:#fff;border:1px solid #DCDFE6;font-size:8px;display:flex;align-items:center;justify-content:center;color:#606266', f);
}

const iconCss = `*{box-sizing:border-box}html,body{margin:0;width:48px;height:48px;overflow:hidden;background:transparent;font-family:Arial,'PingFang SC',sans-serif}.frame{position:relative;width:48px;height:48px;overflow:hidden}`;
const page = await browser.newPage({ viewport: { width: 48, height: 48 }, deviceScaleFactor: 1 });
await page.setContent(`<style>${iconCss}</style><div class="frame"></div>`);
for (const id of manifest.iconIds) {
  await page.evaluate((html) => { document.querySelector('.frame').innerHTML = html; }, makeIcon(id));
  await page.screenshot({ path: path.join(iconsDir, `${id}.png`), omitBackground: true });
}
await page.close();

// Catalogue layout sheet used by Pencil's left palette.
const cols = 6, tileW = 120, tileH = 82, rows = Math.ceil(manifest.entries.length / cols);
const layoutW = cols * tileW, layoutH = rows * tileH;
const entriesHtml = manifest.entries.map((entry) => `
  <div class="tile">
    <img src="data:image/png;base64,${fs.readFileSync(path.join(iconsDir, `${entry.id}.png`)).toString('base64')}" />
    <div class="label ${entry.kind === 'shape' ? 'base' : ''}">${escapeHtml(entry.displayName)}</div>
  </div>`).join('');
const layoutPage = await browser.newPage({ viewport: { width: layoutW, height: layoutH }, deviceScaleFactor: 1 });
await layoutPage.setContent(`<style>
*{box-sizing:border-box}html,body{margin:0;background:#fff;font-family:Arial,'PingFang SC',sans-serif}
.sheet{width:${layoutW}px;display:grid;grid-template-columns:repeat(${cols},${tileW}px);grid-auto-rows:${tileH}px;background:#fff;padding:0}
.tile{position:relative;width:${tileW}px;height:${tileH}px;display:flex;flex-direction:column;align-items:center;padding-top:4px;overflow:hidden}
.tile img{width:48px;height:48px;flex:none}
.label{font-size:10px;line-height:11px;color:#606266;text-align:center;margin-top:1px;padding:0 4px;max-height:22px;overflow:hidden;word-break:break-word}
.label.base{color:#303133;font-weight:600}
</style><div class="sheet">${entriesHtml}</div>`);
await layoutPage.screenshot({ path: path.join(dist, 'layout_image.png'), clip: { x: 0, y: 0, width: layoutW, height: layoutH } });
await layoutPage.close();

const transparent = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
const overlays = manifest.entries.map((entry, i) => {
  const x = (i % cols) * tileW, y = Math.floor(i / cols) * tileH;
  const refAttr = entry.kind === 'shape' ? `ref="community.pencil.elementplus:${entry.id}"` : `sc-ref="${escapeHtml(entry.displayName)}"`;
  return `<img src="${transparent}" ${refAttr} id="community.pencil.elementplus:${entry.id}" style="position:absolute;left:${x + 3}px;top:${y + 2}px;width:${tileW - 6}px;height:${tileH - 4}px" />`;
}).join('');
const layoutXhtml = `<html xmlns="http://www.w3.org/1999/xhtml"><body><div style="position: relative; padding: 0px; margin: 0px; width: ${layoutW}px; height: ${layoutH}px;"><img style="width: ${layoutW}px; height: ${layoutH}px;" src="layout_image.png?ts=${Date.now()}" />${overlays}</div></body></html>`;
fs.writeFileSync(path.join(dist, 'Layout.xhtml'), layoutXhtml + '\n');
fs.writeFileSync(path.join(dist, 'icons/manifest.json'), JSON.stringify({ size: 48, count: manifest.iconIds.length, ids: manifest.iconIds }, null, 2) + '\n');

await browser.close();
console.log(`Rendered ${manifest.iconIds.length} icons, palette layout ${layoutW}x${layoutH}`);

function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
