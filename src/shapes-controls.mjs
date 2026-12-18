import {
  action, enumValues, group, pBool, pColor, pDim, pEnum, pFont, pImage, pNum, pText,
  shapeXml, shortcutXml,
} from './shape-helpers.mjs';

const buttonShape = shapeXml({
  id: 'button',
  displayName: 'Button',
  instructions: 'Element Plus Button (2.14.10). Sizes: large 40px (20px side padding), default 32px (16px), small 24px (12px); font weight 500; default radius 4px (small 3px); round radius 20px. type selects default / primary / success / warning / danger / info. appearance selects solid, plain, text or link; dashed adds the dashed variant. circle is square and uses only the icon. Fit Width to Label uses the current font and icon. Hover/active are static preview states from the official CSS.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(108, 32)'),
      pEnum('size', 'Size', enumValues([['large', 'Large — 40'], ['default', 'Default — 32'], ['small', 'Small — 24']]), 'default'),
      pNum('paddingX', 'Horizontal Padding', 16),
      pNum('gap', 'Icon / Label Gap', 6),
      pNum('iconSize', 'Icon Size', 14),
    ]),
    group('Variant', [
      pEnum('type', 'Type', enumValues([['default', 'Default'], ['primary', 'Primary'], ['success', 'Success'], ['warning', 'Warning'], ['danger', 'Danger'], ['info', 'Info']]), 'primary'),
      pEnum('appearance', 'Appearance', enumValues([['solid', 'Solid'], ['plain', 'Plain'], ['text', 'Text'], ['link', 'Link']]), 'solid'),
      pBool('round', 'Round (20px)', false),
      pBool('circle', 'Circle / Icon Only', false),
      pBool('dashed', 'Dashed Border', false),
    ]),
    group('State', [
      pEnum('state', 'Preview State', enumValues([['normal', 'Normal'], ['hover', 'Hover'], ['active', 'Active']]), 'normal'),
      pBool('disabled', 'Disabled', false),
      pBool('loading', 'Loading', false),
      pBool('focusVisible', 'Focus Ring', false),
    ]),
    group('Content', [
      pText('label', 'Label', 'Button'),
      pFont('textFont', 'Font', 'collection.font(14, 500)'),
      pImage('leadingIcon', 'Leading Icon', '0,0,'),
      pImage('trailingIcon', 'Trailing Icon', '0,0,'),
    ]),
  ],
  behavior: `
    var c = collection;
    return c.renderButton({
      box: $box, label: $label, textFont: $textFont, leadingIcon: $leadingIcon, trailingIcon: $trailingIcon,
      paddingX: $paddingX.value, gap: $gap.value, iconSize: $iconSize.value, size: $size.value, type: $type.value,
      appearance: $appearance.value, round: $round.value, circle: $circle.value, dashed: $dashed.value,
      state: $state.value, disabled: $disabled.value, loading: $loading.value, focused: $focusVisible.value
    });
  `,
  actions: [
    action('typePrimary', 'Type: Primary', `this.def.collection.apply(this, { type: "primary", appearance: "solid", dashed: false });`),
    action('typeDefault', 'Type: Default', `this.def.collection.apply(this, { type: "default", appearance: "solid", dashed: false });`),
    action('typeSuccess', 'Type: Success', `this.def.collection.apply(this, { type: "success", appearance: "solid", dashed: false });`),
    action('typeWarning', 'Type: Warning', `this.def.collection.apply(this, { type: "warning", appearance: "solid", dashed: false });`),
    action('typeDanger', 'Type: Danger', `this.def.collection.apply(this, { type: "danger", appearance: "solid", dashed: false });`),
    action('typeInfo', 'Type: Info', `this.def.collection.apply(this, { type: "info", appearance: "solid", dashed: false });`),
    action('plain', 'Appearance: Plain', `this.def.collection.apply(this, { appearance: "plain", dashed: false });`),
    action('text', 'Appearance: Text', `this.def.collection.apply(this, { appearance: "text", dashed: false });`),
    action('link', 'Appearance: Link', `this.def.collection.apply(this, { appearance: "link", dashed: false });`),
    action('dashed', 'Appearance: Dashed', `this.def.collection.apply(this, { appearance: "dashed", dashed: true });`),
    action('round', 'Toggle Round', `var p = this.getProperty("round"); this.setProperty("round", new Bool(!p.value));`),
    action('circle', 'Toggle Circle', `var p = this.getProperty("circle"); var on = !p.value; this.setProperty("circle", new Bool(on)); if (on) { var b = this.getProperty("box"); this.setProperty("box", new Dimension(b.h, b.h)); }`),
    action('sizeLarge', 'Size: Large', `var c = this.def.collection, s = c.buttonMetrics("large"); c.apply(this, { size: "large", paddingX: s.padX, gap: s.gap, iconSize: s.icon, textFont: c.font(s.fontSize, 500), box: { w: Math.max(s.height, this.getProperty("box").w), h: s.height } });`),
    action('sizeDefault', 'Size: Default', `var c = this.def.collection, s = c.buttonMetrics("default"); c.apply(this, { size: "default", paddingX: s.padX, gap: s.gap, iconSize: s.icon, textFont: c.font(s.fontSize, 500), box: { w: Math.max(s.height, this.getProperty("box").w), h: s.height } });`),
    action('sizeSmall', 'Size: Small', `var c = this.def.collection, s = c.buttonMetrics("small"); c.apply(this, { size: "small", paddingX: s.padX, gap: s.gap, iconSize: s.icon, textFont: c.font(s.fontSize, 500), box: { w: Math.max(s.height, this.getProperty("box").w), h: s.height } });`),
    action('fitWidth', 'Fit Width to Label', `this.def.collection.fitButtonWidth(this);`),
    action('clearIcons', 'Remove Icons', `this.setProperty("leadingIcon", new ImageData(0, 0, "")); this.setProperty("trailingIcon", new ImageData(0, 0, ""));`),
  ],
});

const inputShape = shapeXml({
  id: 'input',
  displayName: 'Input',
  instructions: 'Element Plus Input / Textarea / InputNumber. Heights: large 40px (16px horizontal padding), default 32px (12px), small 24px (8px, 12px font). Radius 4px. Normal border #DCDFE6, hover #C0C4CC, focus/danger #409EFF/#F56C6C; disabled fill #F5F7FA. Textarea inner padding is 5px and line-height 1.5; number controls are 32px (size height) wide. Prefix and suffix glyphs are ImageData; choose them through collection vectors.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(240, 32)'),
      pEnum('size', 'Size', enumValues([['large', 'Large — 40'], ['default', 'Default — 32'], ['small', 'Small — 24']]), 'default'),
      pEnum('mode', 'Mode', enumValues([['text', 'Input'], ['textarea', 'Textarea'], ['number', 'Input Number']]), 'text'),
    ]),
    group('State', [
      pEnum('state', 'Preview State', enumValues([['normal', 'Normal'], ['hover', 'Hover'], ['focus', 'Focus'], ['disabled', 'Disabled'], ['error', 'Error']]), 'normal'),
      pBool('clearable', 'Clearable', false),
      pBool('showPassword', 'Show Password Toggle', false),
      pBool('passwordVisible', 'Password Visible', false),
      pBool('showWordLimit', 'Show Word Limit', false),
      pNum('maxLength', 'Max Length', 200),
    ]),
    group('Content', [
      pText('value', 'Value', ''),
      pText('placeholder', 'Placeholder', 'Please input'),
      pFont('textFont', 'Font', 'collection.font(14, 400)'),
      pImage('prefixIcon', 'Prefix Icon', '0,0,'),
      pImage('suffixIcon', 'Suffix Icon', '0,0,'),
    ]),
  ],
  behavior: `
    return collection.renderInput({
      box: $box, size: $size.value, mode: $mode.value, state: $state.value, clearable: $clearable.value,
      showPassword: $showPassword.value, passwordVisible: $passwordVisible.value, showWordLimit: $showWordLimit.value,
      maxLength: $maxLength.value, value: $value, placeholder: $placeholder, textFont: $textFont,
      prefixIcon: $prefixIcon, suffixIcon: $suffixIcon
    });
  `,
  actions: [
    action('modeText', 'Mode: Input', `this.def.collection.apply(this, { mode: "text", box: { w: this.getProperty("box").w, h: this.def.collection.inputMetrics(this.getProperty("size").value).height } });`),
    action('modeTextarea', 'Mode: Textarea', `this.def.collection.apply(this, { mode: "textarea", showWordLimit: false, box: { w: this.getProperty("box").w, h: 76 } });`),
    action('modeNumber', 'Mode: Input Number', `this.def.collection.apply(this, { mode: "number", value: "42", box: { w: 150, h: this.def.collection.inputMetrics(this.getProperty("size").value).height } });`),
    action('sizeLarge', 'Size: Large', `var c = this.def.collection, m = c.inputMetrics("large"); c.apply(this, { size: "large", textFont: c.font(m.fontSize, 400), box: { w: this.getProperty("box").w, h: m.height } });`),
    action('sizeDefault', 'Size: Default', `var c = this.def.collection, m = c.inputMetrics("default"); c.apply(this, { size: "default", textFont: c.font(m.fontSize, 400), box: { w: this.getProperty("box").w, h: m.height } });`),
    action('sizeSmall', 'Size: Small', `var c = this.def.collection, m = c.inputMetrics("small"); c.apply(this, { size: "small", textFont: c.font(m.fontSize, 400), box: { w: this.getProperty("box").w, h: m.height } });`),
    action('stateNormal', 'State: Normal', `this.def.collection.apply(this, { state: "normal" });`),
    action('stateFocus', 'State: Focus', `this.def.collection.apply(this, { state: "focus" });`),
    action('stateDisabled', 'State: Disabled', `this.def.collection.apply(this, { state: "disabled" });`),
    action('stateError', 'State: Error', `this.def.collection.apply(this, { state: "error" });`),
    action('clearIcons', 'Remove Icons', `this.setProperty("prefixIcon", new ImageData(0, 0, "")); this.setProperty("suffixIcon", new ImageData(0, 0, ""));`),
  ],
});

const selectShape = shapeXml({
  id: 'select',
  displayName: 'Select',
  instructions: 'Element Plus Select. Trigger heights 40 / 32 / 24. Single mode shows value or placeholder; multiple mode renders comma-separated values as 24px tags (20px at small). open=true draws the official dropdown below the trigger: 6px vertical padding, 34px option rows, 12px shadow blur; prefix * marks selected, ~ disabled, > hovered. Default dropdown shadow uses box-shadow-light.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(240, 32)'),
      pEnum('size', 'Size', enumValues([['large', 'Large — 40'], ['default', 'Default — 32'], ['small', 'Small — 24']]), 'default'),
      pEnum('mode', 'Mode', enumValues([['single', 'Single'], ['multiple', 'Multiple']]), 'single'),
    ]),
    group('State', [
      pEnum('state', 'Preview State', enumValues([['normal', 'Normal'], ['hover', 'Hover'], ['focus', 'Focus'], ['disabled', 'Disabled'], ['error', 'Error']]), 'normal'),
      pBool('open', 'Dropdown Open', false),
      pBool('clearable', 'Clearable', false),
      pBool('plainTags', 'Plain Multiple Tags', false),
    ]),
    group('Content', [
      pText('value', 'Value', ''),
      pText('placeholder', 'Placeholder', 'Select an option'),
      pText('options', 'Options (one per line)', 'Option 1\n* Option 2\nOption 3\n~ Option 4 (disabled)'),
    ]),
  ],
  behavior: `
    return collection.renderSelect({
      box: $box, size: $size.value, mode: $mode.value, state: $state.value, open: $open.value,
      clearable: $clearable.value, plainTags: $plainTags.value, value: $value, placeholder: $placeholder, options: $options
    });
  `,
  actions: [
    action('open', 'Dropdown: Open', `this.def.collection.apply(this, { open: true });`),
    action('close', 'Dropdown: Closed', `this.def.collection.apply(this, { open: false });`),
    action('single', 'Mode: Single', `this.def.collection.apply(this, { mode: "single" });`),
    action('multiple', 'Mode: Multiple', `this.def.collection.apply(this, { mode: "multiple", value: "Frontend, Design, Research", box: { w: 300, h: this.def.collection.selectMetrics(this.getProperty("size").value).height } });`),
    action('sizeLarge', 'Size: Large', `var c = this.def.collection, m = c.selectMetrics("large"); c.apply(this, { size: "large", box: { w: this.getProperty("box").w, h: m.height } });`),
    action('sizeDefault', 'Size: Default', `var c = this.def.collection, m = c.selectMetrics("default"); c.apply(this, { size: "default", box: { w: this.getProperty("box").w, h: m.height } });`),
    action('sizeSmall', 'Size: Small', `var c = this.def.collection, m = c.selectMetrics("small"); c.apply(this, { size: "small", box: { w: this.getProperty("box").w, h: m.height } });`),
    action('stateDisabled', 'State: Disabled', `this.def.collection.apply(this, { state: "disabled", open: false });`),
  ],
});

const checkboxShape = shapeXml({
  id: 'checkbox',
  displayName: 'Checkbox',
  instructions: 'Element Plus Checkbox. Inner control is 14×14px (12×12px at small) with 2px radius; label padding-left is 8px. Outer height follows component size 40 / 32 / 24. checked turns the box and label primary; indeterminate draws the minus bar. bordered adds the 4px bordered wrapper (10px / 16px horizontal padding). mode=button draws the checkbox-button variant.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(112, 32)'),
      pEnum('size', 'Size', enumValues([['large', 'Large — 40'], ['default', 'Default — 32'], ['small', 'Small — 24']]), 'default'),
      pEnum('mode', 'Mode', enumValues([['checkbox', 'Checkbox'], ['button', 'Checkbox Button']]), 'checkbox'),
    ]),
    group('State', [
      pBool('checked', 'Checked', false),
      pBool('indeterminate', 'Indeterminate', false),
      pBool('disabled', 'Disabled', false),
      pBool('bordered', 'Bordered', false),
    ]),
    group('Content', [pText('label', 'Label', 'Checkbox')]),
  ],
  behavior: `
    return collection.renderCheckbox({
      box: $box, size: $size.value, mode: $mode.value, checked: $checked.value, indeterminate: $indeterminate.value,
      disabled: $disabled.value, bordered: $bordered.value, label: $label
    });
  `,
  actions: [
    action('toggleChecked', 'Toggle Checked', `var p = this.getProperty("checked"); this.setProperty("checked", new Bool(!p.value));`),
    action('toggleIndeterminate', 'Toggle Indeterminate', `var p = this.getProperty("indeterminate"); this.setProperty("indeterminate", new Bool(!p.value));`),
  ],
});

const radioShape = shapeXml({
  id: 'radio',
  displayName: 'Radio',
  instructions: 'Element Plus Radio. Inner control 14×14px (12px small) with circle radius; checked uses primary background/border and white 4px dot. Label is 8px after control and becomes primary when checked. mode=button draws the radio-button variant with 32px height and 16px side padding.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(104, 32)'),
      pEnum('size', 'Size', enumValues([['large', 'Large — 40'], ['default', 'Default — 32'], ['small', 'Small — 24']]), 'default'),
      pEnum('mode', 'Mode', enumValues([['radio', 'Radio'], ['button', 'Radio Button']]), 'radio'),
    ]),
    group('State', [
      pBool('checked', 'Checked', false),
      pBool('disabled', 'Disabled', false),
      pBool('bordered', 'Bordered', false),
    ]),
    group('Content', [pText('label', 'Label', 'Radio')]),
  ],
  behavior: `
    return collection.renderRadio({
      box: $box, size: $size.value, mode: $mode.value, checked: $checked.value, disabled: $disabled.value,
      bordered: $bordered.value, label: $label
    });
  `,
  actions: [
    action('toggleChecked', 'Toggle Checked', `var p = this.getProperty("checked"); this.setProperty("checked", new Bool(!p.value));`),
  ],
});

const switchShape = shapeXml({
  id: 'switch',
  displayName: 'Switch',
  instructions: 'Element Plus Switch. Core sizes: large 50×24 with 20px action, default 40×20 with 16px action, small 30×16 with 12px action. Off track uses border-color, on track uses color-primary; the white action sits 2px from the edge. Optional activeText / inactiveText are drawn inside the track in 12px white type.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(40, 20)'),
      pEnum('size', 'Size', enumValues([['large', 'Large — 50×24'], ['default', 'Default — 40×20'], ['small', 'Small — 30×16']]), 'default'),
    ]),
    group('State', [
      pBool('checked', 'Checked', false),
      pBool('disabled', 'Disabled', false),
    ]),
    group('Content', [
      pText('activeText', 'Active Text', ''),
      pText('inactiveText', 'Inactive Text', ''),
    ]),
  ],
  behavior: `
    return collection.renderSwitch({ box: $box, size: $size.value, checked: $checked.value, disabled: $disabled.value, activeText: $activeText, inactiveText: $inactiveText });
  `,
  actions: [
    action('toggle', 'Toggle Checked', `var p = this.getProperty("checked"); this.setProperty("checked", new Bool(!p.value));`),
    action('sizeLarge', 'Size: Large', `this.def.collection.apply(this, { size: "large", box: { w: 50, h: 24 } });`),
    action('sizeDefault', 'Size: Default', `this.def.collection.apply(this, { size: "default", box: { w: 40, h: 20 } });`),
    action('sizeSmall', 'Size: Small', `this.def.collection.apply(this, { size: "small", box: { w: 30, h: 16 } });`),
  ],
});

const linkShape = shapeXml({
  id: 'link',
  displayName: 'Link',
  instructions: 'Element Plus Link. 14px, weight 500, default text-color-regular. type colors the text with the semantic base; disabled uses the semantic light-5 (placeholder for default). underline draws a 1px rule beneath the text. Optional leadingIcon is a 14px vector glyph.',
  properties: [
    group('Geometry & Layout', [pDim('box', 'Bounding Box', 'expr:new Dimension(80, 20)')]),
    group('Variant & State', [
      pEnum('type', 'Type', enumValues([['default', 'Default'], ['primary', 'Primary'], ['success', 'Success'], ['warning', 'Warning'], ['danger', 'Danger'], ['info', 'Info']]), 'primary'),
      pBool('underline', 'Underline', false),
      pBool('disabled', 'Disabled', false),
    ]),
    group('Content', [pText('label', 'Label', 'Link'), pImage('leadingIcon', 'Leading Icon', '0,0,')]),
  ],
  behavior: `
    return collection.renderLink({ box: $box, type: $type.value, underline: $underline.value, disabled: $disabled.value, label: $label, leadingIcon: $leadingIcon });
  `,
  actions: [
    action('fitWidth', 'Fit Width to Label', `this.def.collection.fitLinkWidth(this);`),
    action('underline', 'Toggle Underline', `var p = this.getProperty("underline"); this.setProperty("underline", new Bool(!p.value));`),
  ],
});

const formShape = shapeXml({
  id: 'form',
  displayName: 'Form',
  instructions: 'Element Plus Form composed from FormItem rows. fields uses one row per line: label|kind|value|placeholder|flags|error. kind = text, password, select, textarea, number or switch. flags are comma-separated: required, disabled, error. Labels are 14px regular, 12px right padding; default label column 88px, default control height 32px, row margin-bottom 18px. labelPosition right / left / top. error text is 12px color-danger below the control.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(420, 150)'),
      pEnum('size', 'Size', enumValues([['large', 'Large — 40'], ['default', 'Default — 32'], ['small', 'Small — 24']]), 'default'),
      pEnum('labelPosition', 'Label Position', enumValues([['right', 'Right'], ['left', 'Left'], ['top', 'Top']]), 'right'),
      pNum('labelWidth', 'Label Width', 88),
    ]),
    group('Content', [
      pText('fields', 'Fields', 'Full name|text|Alex Morgan|Please enter your name|required\nEmail|text|alex@example.com|name@example.com|required\nRole|select|Administrator||'),
      pText('selectOptions', 'Select Options (one per line)', 'Administrator\nEditor\nViewer'),
    ]),
  ],
  behavior: `
    return collection.renderForm({
      box: $box, size: $size.value, labelPosition: $labelPosition.value, labelWidth: $labelWidth.value,
      fields: $fields, selectOptions: $selectOptions
    });
  `,
  actions: [
    action('labelRight', 'Label: Right', `this.def.collection.apply(this, { labelPosition: "right" });`),
    action('labelLeft', 'Label: Left', `this.def.collection.apply(this, { labelPosition: "left" });`),
    action('labelTop', 'Label: Top', `this.def.collection.apply(this, { labelPosition: "top", labelWidth: 0, box: { w: this.getProperty("box").w, h: 240 } });`),
    action('sizeSmall', 'Size: Small', `this.def.collection.apply(this, { size: "small", box: { w: this.getProperty("box").w, h: 126 } });`),
    action('sizeLarge', 'Size: Large', `this.def.collection.apply(this, { size: "large", box: { w: this.getProperty("box").w, h: 174 } });`),
  ],
});

export const controlShapes = [buttonShape, inputShape, selectShape, checkboxShape, radioShape, switchShape, linkShape, formShape];

const selectOpen = [
  ['value', 'Option 2'], ['open', 'true'], ['options', 'Option 1\n* Option 2\nOption 3\n~ Option 4 (disabled)'],
];

export const controlShortcuts = [
  shortcutXml({ id: 'button_primary', displayName: 'Button (Primary)', to: 'button', properties: [['type', 'primary'], ['appearance', 'solid'], ['label', 'Primary']] }),
  shortcutXml({ id: 'button_default', displayName: 'Button (Default)', to: 'button', properties: [['type', 'default'], ['appearance', 'solid'], ['label', 'Default']] }),
  shortcutXml({ id: 'button_success', displayName: 'Button (Success)', to: 'button', properties: [['type', 'success'], ['label', 'Success']] }),
  shortcutXml({ id: 'button_warning', displayName: 'Button (Warning)', to: 'button', properties: [['type', 'warning'], ['label', 'Warning']] }),
  shortcutXml({ id: 'button_danger', displayName: 'Button (Danger)', to: 'button', properties: [['type', 'danger'], ['label', 'Danger']] }),
  shortcutXml({ id: 'button_info', displayName: 'Button (Info)', to: 'button', properties: [['type', 'info'], ['label', 'Info']] }),
  shortcutXml({ id: 'button_plain_primary', displayName: 'Button (Plain Primary)', to: 'button', properties: [['type', 'primary'], ['appearance', 'plain'], ['label', 'Plain']] }),
  shortcutXml({ id: 'button_plain_danger', displayName: 'Button (Plain Danger)', to: 'button', properties: [['type', 'danger'], ['appearance', 'plain'], ['label', 'Delete']] }),
  shortcutXml({ id: 'button_dashed', displayName: 'Button (Dashed)', to: 'button', properties: [['type', 'primary'], ['appearance', 'dashed'], ['dashed', 'true'], ['label', 'Dashed']] }),
  shortcutXml({ id: 'button_text', displayName: 'Button (Text)', to: 'button', properties: [['type', 'primary'], ['appearance', 'text'], ['label', 'Text Button'], ['box', 'new Dimension(104, 32)', 'e']] }),
  shortcutXml({ id: 'button_link', displayName: 'Button (Link)', to: 'button', properties: [['type', 'primary'], ['appearance', 'link'], ['label', 'Link Button'], ['box', 'new Dimension(96, 24)', 'e']] }),
  shortcutXml({ id: 'button_round', displayName: 'Button (Round)', to: 'button', properties: [['type', 'primary'], ['round', 'true'], ['label', 'Round Button'], ['box', 'new Dimension(124, 32)', 'e']] }),
  shortcutXml({ id: 'button_circle', displayName: 'Button (Circle Icon)', to: 'button', properties: [['type', 'primary'], ['circle', 'true'], ['label', ''], ['leadingIcon', '24,24,collection://vectors/search.svg'], ['box', 'new Dimension(32, 32)', 'e']] }),
  shortcutXml({ id: 'button_large', displayName: 'Button (Large 40)', to: 'button', properties: [['size', 'large'], ['paddingX', '20'], ['gap', '8'], ['textFont', 'collection.font(14, 500)', 'e'], ['box', 'new Dimension(124, 40)', 'e']] }),
  shortcutXml({ id: 'button_small', displayName: 'Button (Small 24)', to: 'button', properties: [['size', 'small'], ['paddingX', '12'], ['gap', '4'], ['iconSize', '12'], ['textFont', 'collection.font(12, 500)', 'e'], ['box', 'new Dimension(76, 24)', 'e']] }),
  shortcutXml({ id: 'button_disabled', displayName: 'Button (Disabled)', to: 'button', properties: [['type', 'primary'], ['disabled', 'true'], ['label', 'Disabled']] }),
  shortcutXml({ id: 'button_loading', displayName: 'Button (Loading)', to: 'button', properties: [['type', 'primary'], ['loading', 'true'], ['label', 'Loading']] }),

  shortcutXml({ id: 'input_search', displayName: 'Input (Search)', to: 'input', properties: [['prefixIcon', '24,24,collection://vectors/search.svg'], ['placeholder', 'Search']] }),
  shortcutXml({ id: 'input_password', displayName: 'Input (Password)', to: 'input', properties: [['value', 'element-plus'], ['showPassword', 'true'], ['passwordVisible', 'true']] }),
  shortcutXml({ id: 'input_clearable', displayName: 'Input (Clearable)', to: 'input', properties: [['value', 'Element Plus'], ['clearable', 'true'], ['state', 'hover']] }),
  shortcutXml({ id: 'input_focus', displayName: 'Input (Focus)', to: 'input', properties: [['value', 'Focused input'], ['state', 'focus']] }),
  shortcutXml({ id: 'input_disabled', displayName: 'Input (Disabled)', to: 'input', properties: [['value', 'Disabled input'], ['state', 'disabled']] }),
  shortcutXml({ id: 'input_error', displayName: 'Input (Error)', to: 'input', properties: [['value', 'Invalid value'], ['state', 'error']] }),
  shortcutXml({ id: 'input_large', displayName: 'Input (Large 40)', to: 'input', properties: [['size', 'large'], ['textFont', 'collection.font(14, 400)', 'e'], ['box', 'new Dimension(260, 40)', 'e']] }),
  shortcutXml({ id: 'input_small', displayName: 'Input (Small 24)', to: 'input', properties: [['size', 'small'], ['textFont', 'collection.font(12, 400)', 'e'], ['box', 'new Dimension(200, 24)', 'e']] }),
  shortcutXml({ id: 'input_textarea', displayName: 'Input (Textarea)', to: 'input', properties: [['mode', 'textarea'], ['value', 'Write a clear and helpful message.'], ['placeholder', 'Please enter content'], ['box', 'new Dimension(280, 76)', 'e']] }),
  shortcutXml({ id: 'input_textarea_count', displayName: 'Input (Textarea + Count)', to: 'input', properties: [['mode', 'textarea'], ['value', 'Element Plus textarea with a word limit.'], ['showWordLimit', 'true'], ['maxLength', '120'], ['box', 'new Dimension(280, 76)', 'e']] }),
  shortcutXml({ id: 'input_number', displayName: 'Input Number', to: 'input', properties: [['mode', 'number'], ['value', '42'], ['box', 'new Dimension(150, 32)', 'e']] }),
  shortcutXml({ id: 'input_number_large', displayName: 'Input Number (Large)', to: 'input', properties: [['mode', 'number'], ['size', 'large'], ['value', '128'], ['textFont', 'collection.font(14, 400)', 'e'], ['box', 'new Dimension(180, 40)', 'e']] }),
  shortcutXml({ id: 'input_number_small', displayName: 'Input Number (Small)', to: 'input', properties: [['mode', 'number'], ['size', 'small'], ['value', '7'], ['textFont', 'collection.font(12, 400)', 'e'], ['box', 'new Dimension(120, 24)', 'e']] }),

  shortcutXml({ id: 'select_clearable', displayName: 'Select (Clearable)', to: 'select', properties: [['value', 'Option 2'], ['clearable', 'true'], ['state', 'hover'], ...selectOpen.slice(2)] }),
  shortcutXml({ id: 'select_focus', displayName: 'Select (Focus)', to: 'select', properties: [['value', 'Option 2'], ['state', 'focus']] }),
  shortcutXml({ id: 'select_disabled', displayName: 'Select (Disabled)', to: 'select', properties: [['value', 'Option 2'], ['state', 'disabled']] }),
  shortcutXml({ id: 'select_open', displayName: 'Select (Open Dropdown)', to: 'select', properties: selectOpen }),
  shortcutXml({ id: 'select_multiple', displayName: 'Select (Multiple Tags)', to: 'select', properties: [['mode', 'multiple'], ['value', 'Frontend, Design, Research'], ['box', 'new Dimension(300, 32)', 'e']] }),
  shortcutXml({ id: 'select_large', displayName: 'Select (Large 40)', to: 'select', properties: [['size', 'large'], ['value', 'Option 2'], ['box', 'new Dimension(260, 40)', 'e']] }),
  shortcutXml({ id: 'select_small', displayName: 'Select (Small 24)', to: 'select', properties: [['size', 'small'], ['value', 'Small'], ['box', 'new Dimension(180, 24)', 'e']] }),

  shortcutXml({ id: 'checkbox_checked', displayName: 'Checkbox (Checked)', to: 'checkbox', properties: [['checked', 'true'], ['label', 'Checked']] }),
  shortcutXml({ id: 'checkbox_indeterminate', displayName: 'Checkbox (Indeterminate)', to: 'checkbox', properties: [['indeterminate', 'true'], ['label', 'Indeterminate'], ['box', 'new Dimension(150, 32)', 'e']] }),
  shortcutXml({ id: 'checkbox_disabled', displayName: 'Checkbox (Disabled)', to: 'checkbox', properties: [['disabled', 'true'], ['label', 'Disabled']] }),
  shortcutXml({ id: 'checkbox_bordered', displayName: 'Checkbox (Bordered)', to: 'checkbox', properties: [['bordered', 'true'], ['checked', 'true'], ['label', 'Bordered'], ['box', 'new Dimension(142, 32)', 'e']] }),
  shortcutXml({ id: 'checkbox_small', displayName: 'Checkbox (Small)', to: 'checkbox', properties: [['size', 'small'], ['label', 'Small'], ['box', 'new Dimension(90, 24)', 'e']] }),
  shortcutXml({ id: 'checkbox_large', displayName: 'Checkbox (Large)', to: 'checkbox', properties: [['size', 'large'], ['label', 'Large'], ['box', 'new Dimension(118, 40)', 'e']] }),
  shortcutXml({ id: 'checkbox_button', displayName: 'Checkbox Button', to: 'checkbox', properties: [['mode', 'button'], ['label', 'Checkbox Button'], ['box', 'new Dimension(132, 32)', 'e']] }),
  shortcutXml({ id: 'checkbox_button_checked', displayName: 'Checkbox Button (Checked)', to: 'checkbox', properties: [['mode', 'button'], ['checked', 'true'], ['label', 'Selected'], ['box', 'new Dimension(108, 32)', 'e']] }),

  shortcutXml({ id: 'radio_checked', displayName: 'Radio (Checked)', to: 'radio', properties: [['checked', 'true'], ['label', 'Selected']] }),
  shortcutXml({ id: 'radio_disabled', displayName: 'Radio (Disabled)', to: 'radio', properties: [['disabled', 'true'], ['label', 'Disabled']] }),
  shortcutXml({ id: 'radio_bordered', displayName: 'Radio (Bordered)', to: 'radio', properties: [['bordered', 'true'], ['checked', 'true'], ['label', 'Bordered'], ['box', 'new Dimension(132, 32)', 'e']] }),
  shortcutXml({ id: 'radio_button', displayName: 'Radio Button', to: 'radio', properties: [['mode', 'button'], ['label', 'Option A'], ['box', 'new Dimension(96, 32)', 'e']] }),
  shortcutXml({ id: 'radio_button_checked', displayName: 'Radio Button (Checked)', to: 'radio', properties: [['mode', 'button'], ['checked', 'true'], ['label', 'Option B'], ['box', 'new Dimension(96, 32)', 'e']] }),
  shortcutXml({ id: 'radio_small', displayName: 'Radio (Small)', to: 'radio', properties: [['size', 'small'], ['label', 'Small'], ['box', 'new Dimension(86, 24)', 'e']] }),
  shortcutXml({ id: 'radio_large', displayName: 'Radio (Large)', to: 'radio', properties: [['size', 'large'], ['label', 'Large'], ['box', 'new Dimension(110, 40)', 'e']] }),

  shortcutXml({ id: 'switch_checked', displayName: 'Switch (Checked)', to: 'switch', properties: [['checked', 'true']] }),
  shortcutXml({ id: 'switch_disabled', displayName: 'Switch (Disabled)', to: 'switch', properties: [['disabled', 'true'], ['checked', 'true']] }),
  shortcutXml({ id: 'switch_large', displayName: 'Switch (Large)', to: 'switch', properties: [['size', 'large'], ['box', 'new Dimension(50, 24)', 'e']] }),
  shortcutXml({ id: 'switch_small', displayName: 'Switch (Small)', to: 'switch', properties: [['size', 'small'], ['box', 'new Dimension(30, 16)', 'e']] }),
  shortcutXml({ id: 'switch_text', displayName: 'Switch (Inline Text)', to: 'switch', properties: [['activeText', 'ON'], ['inactiveText', 'OFF'], ['checked', 'true'], ['box', 'new Dimension(52, 24)', 'e'], ['size', 'large']] }),

  shortcutXml({ id: 'link_primary', displayName: 'Link (Primary)', to: 'link', properties: [['label', 'Primary Link'], ['type', 'primary']] }),
  shortcutXml({ id: 'link_default', displayName: 'Link (Default)', to: 'link', properties: [['label', 'Default Link'], ['type', 'default']] }),
  shortcutXml({ id: 'link_success', displayName: 'Link (Success)', to: 'link', properties: [['label', 'Success Link'], ['type', 'success']] }),
  shortcutXml({ id: 'link_warning', displayName: 'Link (Warning)', to: 'link', properties: [['label', 'Warning Link'], ['type', 'warning']] }),
  shortcutXml({ id: 'link_danger', displayName: 'Link (Danger)', to: 'link', properties: [['label', 'Danger Link'], ['type', 'danger']] }),
  shortcutXml({ id: 'link_info', displayName: 'Link (Info)', to: 'link', properties: [['label', 'Info Link'], ['type', 'info']] }),
  shortcutXml({ id: 'link_underline', displayName: 'Link (Underline)', to: 'link', properties: [['label', 'Underlined Link'], ['underline', 'true'], ['box', 'new Dimension(112, 20)', 'e']] }),
  shortcutXml({ id: 'link_disabled', displayName: 'Link (Disabled)', to: 'link', properties: [['label', 'Disabled Link'], ['disabled', 'true'], ['box', 'new Dimension(112, 20)', 'e']] }),

  shortcutXml({ id: 'form_label_top', displayName: 'Form (Label Top)', to: 'form', properties: [['labelPosition', 'top'], ['labelWidth', '0'], ['box', 'new Dimension(420, 240)', 'e']] }),
  shortcutXml({ id: 'form_label_left', displayName: 'Form (Label Left)', to: 'form', properties: [['labelPosition', 'left']] }),
  shortcutXml({ id: 'form_error', displayName: 'Form (With Error)', to: 'form', properties: [['fields', 'Full name|text|Alex Morgan|Please enter your name|required\nEmail|text|alex@|name@example.com|required,error\nRole|select|Administrator|||Please choose a role'], ['box', 'new Dimension(460, 150)', 'e']] }),
  shortcutXml({ id: 'form_large', displayName: 'Form (Large 40)', to: 'form', properties: [['size', 'large'], ['box', 'new Dimension(460, 174)', 'e']] }),
  shortcutXml({ id: 'form_small', displayName: 'Form (Small 24)', to: 'form', properties: [['size', 'small'], ['box', 'new Dimension(380, 126)', 'e']] }),
];
