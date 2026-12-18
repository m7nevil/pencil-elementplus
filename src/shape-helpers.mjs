export const xml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const cdata = (value) => `<![CDATA[${String(value).replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
export const E = (expr) => `<E>${xml(expr)}</E>`;

export const group = (name, props) => `      <PropertyGroup name="${xml(name)}">\n${props.filter(Boolean).join('\n')}\n      </PropertyGroup>`;
export const pDim = (name, display, expr) => `        <Property name="${name}" displayName="${xml(display)}" type="Dimension">${typeof expr === 'string' && expr.startsWith('expr:') ? E(expr.slice(5)) : xml(expr)}</Property>`;
export const pNum = (name, display, value, attrs = '') => `        <Property name="${name}" displayName="${xml(display)}" type="Num"${attrs ? ' ' + attrs : ''}>${typeof value === 'string' && value.startsWith('expr:') ? E(value.slice(5)) : xml(value)}</Property>`;
export const pBool = (name, display, value) => `        <Property name="${name}" displayName="${xml(display)}" type="Bool">${value ? 'true' : 'false'}</Property>`;
export const pEnum = (name, display, values, def) => `        <Property name="${name}" displayName="${xml(display)}" type="Enum"\n                  p:enumValues="${xml('[' + values.map(v => `'${v.value}|${v.label}'`).join(', ') + ']')}">${xml(def)}</Property>`;
export const pColor = (name, display, expr) => `        <Property name="${name}" displayName="${xml(display)}" type="Color">${E(expr)}</Property>`;
export const pFont = (name, display, expr) => `        <Property name="${name}" displayName="${xml(display)}" type="Font">${E(expr)}</Property>`;
export const pText = (name, display, def, type = 'RichText', extra = '') => `        <Property name="${name}" displayName="${xml(display)}" type="${type}"${extra ? ' ' + extra : ''}>${cdata(def)}</Property>`;
export const pImage = (name, display, def = '0,0,') => `        <Property name="${name}" displayName="${xml(display)}" type="ImageData">${xml(def)}</Property>`;
export const pStroke = (name, display, def = '1|') => `        <Property name="${name}" displayName="${xml(display)}" type="StrokeStyle">${def}</Property>`;
export const pNumber = (name, display, def = '0,0') => `        <Property name="${name}" displayName="${xml(display)}" type="Number">${def}</Property>`;

export const shapeXml = ({
  id,
  displayName,
  instructions,
  properties,
  behavior,
  actions = [],
  icon,
}) => `  <Shape id="${id}" displayName="${xml(displayName)}" instructions="${xml(instructions)}" icon="${icon || `icons/${id}.png`}">
    <Properties>
${properties.filter(Boolean).join('\n')}
    </Properties>
    <Behaviors>
      <For ref="root">
        <DomContent>${cdata(`(function () {\n${behavior}\n}())`)}</DomContent>
      </For>
    </Behaviors>
${actions.length ? `    <Actions>
${actions.map((a) => `      <Action id="${a.id}" displayName="${xml(a.label || a.id)}">\n        <Impl>${cdata(a.impl)}</Impl>\n      </Action>`).join('\n')}
    </Actions>\n` : ''}    <p:Content xmlns:p="http://www.evolus.vn/Namespace/Pencil" xmlns="http://www.w3.org/2000/svg">
      <g id="root" />
    </p:Content>
  </Shape>`;

export const shortcutXml = ({ id, displayName, to, properties, icon }) => `  <Shortcut id="${id}" displayName="${xml(displayName)}" to="${to}" icon="${icon || `icons/${id}.png`}">
${properties.map(([name, value, mode]) => {
  if (mode === 'e') return `    <PropertyValue name="${name}">${E(value)}</PropertyValue>`;
  if (mode === 'raw') return `    <PropertyValue name="${name}">${value}</PropertyValue>`;
  return `    <PropertyValue name="${name}">${cdata(value)}</PropertyValue>`;
}).join('\n')}
  </Shortcut>`;

export const action = (id, label, impl) => ({ id, label, impl });

export const enumValues = (arr) => arr.map(([value, label]) => ({ value, label: label || value }));
