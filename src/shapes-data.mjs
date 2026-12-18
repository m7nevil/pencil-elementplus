import {
  action, enumValues, group, pBool, pColor, pDim, pEnum, pFont, pImage, pNum, pText,
  shapeXml, shortcutXml,
} from './shape-helpers.mjs';

const tableShape = shapeXml({
  id: 'table',
  displayName: 'Table',
  instructions: 'Element Plus Table composite. columns is pipe-separated; rows has one record per line with pipe-separated cells. Use [tag:success] / [tag:warning] / [tag:danger] / [tag:info] / [tag:primary] in a cell to render a Tag. Sizes: large row 48px (16px side padding), default 40px (12px), small 32px (8px). Header is font-weight 600, text-color-secondary; borders are border-color-lighter. striped fills alternate rows with fill-color-light; currentRow uses primary-light-9. columnWidths accepts comma-separated px or auto; columnAlign accepts left/center/right per column. Empty tables draw the 60px empty block.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(680, 200)'),
      pEnum('size', 'Size', enumValues([['large', 'Large — 48px rows'], ['default', 'Default — 40px rows'], ['small', 'Small — 32px rows']]), 'default'),
    ]),
    group('Table Options', [
      pBool('bordered', 'Bordered', false),
      pBool('striped', 'Striped Rows', false),
      pBool('showSelection', 'Selection Column', false),
      pText('selectedRows', 'Selected Rows (1-based)', ''),
      pNum('currentRow', 'Current Row (1-based)', 0),
      pNum('hoverRow', 'Hover Row (1-based)', 0),
      pNum('sortColumn', 'Sorted Column (1-based)', 0),
      pEnum('sortDirection', 'Sort Direction', enumValues([['asc', 'Ascending'], ['desc', 'Descending']]), 'asc'),
    ]),
    group('Content', [
      pText('columns', 'Columns (pipe-separated)', 'Member|Role|Status|Score'),
      pText('rows', 'Rows (one per line)', 'Eleanor Pena|Designer|[tag:success]|92\nMarcus Chen|Engineer|[tag:primary]|88\nSofia Rossi|Researcher|[tag:warning]|95\nNoah Williams|Analyst|[tag:info]|80'),
      pText('columnWidths', 'Column Widths (px/auto)', 'auto,auto,110,90'),
      pText('columnAlign', 'Column Alignment', 'left,left,center,right'),
      pText('emptyText', 'Empty Text', 'No Data'),
    ]),
  ],
  behavior: `
    return collection.renderTable({
      box: $box, size: $size.value, bordered: $bordered.value, striped: $striped.value,
      showSelection: $showSelection.value, selectedRows: $selectedRows, currentRow: $currentRow.value,
      hoverRow: $hoverRow.value, sortColumn: $sortColumn.value, sortDirection: $sortDirection.value,
      columns: $columns, rows: $rows, columnWidths: $columnWidths, columnAlign: $columnAlign, emptyText: $emptyText
    });
  `,
  actions: [
    action('bordered', 'Toggle Bordered', `var p = this.getProperty("bordered"); this.setProperty("bordered", new Bool(!p.value));`),
    action('striped', 'Toggle Striped', `var p = this.getProperty("striped"); this.setProperty("striped", new Bool(!p.value));`),
    action('selection', 'Toggle Selection Column', `var p = this.getProperty("showSelection"); this.setProperty("showSelection", new Bool(!p.value));`),
    action('sizeLarge', 'Size: Large', `this.def.collection.apply(this, { size: "large", box: { w: this.getProperty("box").w, h: 240 } });`),
    action('sizeDefault', 'Size: Default', `this.def.collection.apply(this, { size: "default", box: { w: this.getProperty("box").w, h: 200 } });`),
    action('sizeSmall', 'Size: Small', `this.def.collection.apply(this, { size: "small", box: { w: this.getProperty("box").w, h: 160 } });`),
  ],
});

const tagShape = shapeXml({
  id: 'tag',
  displayName: 'Tag',
  instructions: 'Element Plus Tag. Heights 32 / 24 / 20; horizontal padding 12 / 10 / 8; font 12px; default radius 4px, round radius 9999px. effect=light uses color-light-9 background + light-8 border + base text; plain uses white + light-5 border; dark uses base background + white text. types: primary, success, info, warning, danger. closable adds a 12px close glyph with 6px gap.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(64, 24)'),
      pEnum('size', 'Size', enumValues([['large', 'Large — 32'], ['default', 'Default — 24'], ['small', 'Small — 20']]), 'default'),
    ]),
    group('Variant', [
      pEnum('type', 'Type', enumValues([['primary', 'Primary'], ['success', 'Success'], ['info', 'Info'], ['warning', 'Warning'], ['danger', 'Danger']]), 'primary'),
      pEnum('effect', 'Effect', enumValues([['light', 'Light'], ['plain', 'Plain'], ['dark', 'Dark']]), 'light'),
      pBool('round', 'Round', false),
      pBool('closable', 'Closable', false),
    ]),
    group('Content', [pText('label', 'Label', 'Tag'), pImage('leadingIcon', 'Leading Icon', '0,0,')]),
  ],
  behavior: `
    return collection.renderTag({ box: $box, size: $size.value, type: $type.value, effect: $effect.value, round: $round.value, closable: $closable.value, label: $label, leadingIcon: $leadingIcon });
  `,
  actions: [
    action('fitWidth', 'Fit Width to Label', `this.def.collection.fitTagWidth(this);`),
    action('toggleRound', 'Toggle Round', `var p = this.getProperty("round"); this.setProperty("round", new Bool(!p.value));`),
    action('toggleClosable', 'Toggle Closable', `var p = this.getProperty("closable"); this.setProperty("closable", new Bool(!p.value));`),
  ],
});

const tabsShape = shapeXml({
  id: 'tabs',
  displayName: 'Tabs',
  instructions: 'Element Plus Tabs composite. tabs is pipe- or newline-separated. active is 1-based; disabledTabs accepts comma-separated 1-based indices. type=line uses a 40px header, 2px border-color-light rule, primary 2px active bar, and 15px gap before content. type=card wraps the nav in border-color-light with a 4px top radius. type=border-card fills the header with fill-color-light and pads content 15px. closable adds the close affordance; stretch divides the width equally.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(480, 132)'),
      pEnum('type', 'Type', enumValues([['line', 'Line'], ['card', 'Card'], ['border-card', 'Border Card']]), 'line'),
      pNum('active', 'Active Tab (1-based)', 2),
      pBool('stretch', 'Stretch Tabs', false),
    ]),
    group('Content & State', [
      pText('tabs', 'Tabs (pipe/newline separated)', 'Overview|Activity|Settings|Members'),
      pText('disabledTabs', 'Disabled Tabs (comma-separated)', '4'),
      pBool('closable', 'Closable', false),
      pBool('showContent', 'Show Content', true),
      pText('content', 'Content', 'Tab content goes here.'),
    ]),
  ],
  behavior: `
    return collection.renderTabs({
      box: $box, type: $type.value, active: $active.value, stretch: $stretch.value, tabs: $tabs,
      disabledTabs: $disabledTabs, closable: $closable.value, showContent: $showContent.value, content: $content
    });
  `,
  actions: [
    action('typeLine', 'Type: Line', `this.def.collection.apply(this, { type: "line", box: { w: this.getProperty("box").w, h: 132 } });`),
    action('typeCard', 'Type: Card', `this.def.collection.apply(this, { type: "card", box: { w: this.getProperty("box").w, h: 124 } });`),
    action('typeBorderCard', 'Type: Border Card', `this.def.collection.apply(this, { type: "border-card", box: { w: this.getProperty("box").w, h: 140 } });`),
    action('toggleClosable', 'Toggle Closable', `var p = this.getProperty("closable"); this.setProperty("closable", new Bool(!p.value));`),
  ],
});

const stepsShape = shapeXml({
  id: 'steps',
  displayName: 'Steps',
  instructions: 'Element Plus Steps composite. items has one step per line formatted Title|Description (a single pipe-separated line is treated as titles only). active is 1-based. Horizontal: 24px icon circles, 2px connector, 38px title line (16px), 20px description line (12px). Statuses: wait placeholder, process text primary + bold title, finish primary, success green, error danger. finishStatus controls completed steps; currentStatus controls the active step. Vertical uses a 68px row.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(720, 86)'),
      pEnum('direction', 'Direction', enumValues([['horizontal', 'Horizontal'], ['vertical', 'Vertical']]), 'horizontal'),
      pNum('active', 'Active Step (1-based)', 2),
      pBool('center', 'Center Horizontal', false),
    ]),
    group('Status', [
      pEnum('finishStatus', 'Completed Status', enumValues([['finish', 'Finish — Primary'], ['success', 'Success — Green']]), 'finish'),
      pEnum('currentStatus', 'Current Status', enumValues([['process', 'Process'], ['error', 'Error'], ['success', 'Success']]), 'process'),
    ]),
    group('Content', [
      pText('items', 'Items (Title|Description)', 'Account|Create profile\nVerify|Confirm identity\nReview|Check details\nDone|All set'),
    ]),
  ],
  behavior: `
    return collection.renderSteps({
      box: $box, direction: $direction.value, active: $active.value, center: $center.value,
      finishStatus: $finishStatus.value, currentStatus: $currentStatus.value, items: $items
    });
  `,
  actions: [
    action('horizontal', 'Direction: Horizontal', `this.def.collection.apply(this, { direction: "horizontal", box: { w: 720, h: 86 } });`),
    action('vertical', 'Direction: Vertical', `this.def.collection.apply(this, { direction: "vertical", box: { w: 320, h: 272 } });`),
    action('statusProcess', 'Current: Process', `this.def.collection.apply(this, { currentStatus: "process" });`),
    action('statusError', 'Current: Error', `this.def.collection.apply(this, { currentStatus: "error" });`),
    action('finishSuccess', 'Completed: Success', `this.def.collection.apply(this, { finishStatus: "success" });`),
  ],
});

const paginationShape = shapeXml({
  id: 'pagination',
  displayName: 'Pagination',
  instructions: 'Element Plus Pagination composite. Default layout is prev + pager + next. total, pageSize, currentPage, pagerCount (odd 5–21) drive the pager; showTotal, showSizes and showJumper add the optional sections in Element Plus order (total, sizes, prev, pager, next, jumper). Buttons are 32px (large 40, small 24); background mode uses fill-color buttons with a primary active pill and 8px gaps; normal mode keeps items flush. simple renders “current / pages”.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(640, 32)'),
      pEnum('size', 'Size', enumValues([['large', 'Large — 40'], ['default', 'Default — 32'], ['small', 'Small — 24']]), 'default'),
      pBool('background', 'Background Buttons', false),
      pBool('simple', 'Simple Pager', false),
      pBool('hideOnSinglePage', 'Hide on Single Page', false),
    ]),
    group('Data', [
      pNum('total', 'Total', 200),
      pNum('pageSize', 'Page Size', 10),
      pNum('currentPage', 'Current Page', 1),
      pNum('pagerCount', 'Pager Count (odd)', 7),
    ]),
    group('Layout Sections', [
      pBool('showTotal', 'Show Total', false),
      pBool('showSizes', 'Show Page Sizes', false),
      pBool('showJumper', 'Show Jumper', false),
      pText('totalText', 'Total Text (optional)', ''),
      pText('jumperText', 'Jumper Text', 'Go to'),
    ]),
  ],
  behavior: `
    return collection.renderPagination({
      box: $box, size: $size.value, background: $background.value, simple: $simple.value,
      hideOnSinglePage: $hideOnSinglePage.value, total: $total.value, pageSize: $pageSize.value, currentPage: $currentPage.value,
      pagerCount: $pagerCount.value, showTotal: $showTotal.value, showSizes: $showSizes.value, showJumper: $showJumper.value,
      totalText: $totalText, jumperText: $jumperText
    });
  `,
  actions: [
    action('toggleBackground', 'Toggle Background', `var p = this.getProperty("background"); this.setProperty("background", new Bool(!p.value));`),
    action('toggleSimple', 'Toggle Simple', `var p = this.getProperty("simple"); this.setProperty("simple", new Bool(!p.value));`),
    action('sizeLarge', 'Size: Large', `this.def.collection.apply(this, { size: "large", box: { w: this.getProperty("box").w, h: 40 } });`),
    action('sizeDefault', 'Size: Default', `this.def.collection.apply(this, { size: "default", box: { w: this.getProperty("box").w, h: 32 } });`),
    action('sizeSmall', 'Size: Small', `this.def.collection.apply(this, { size: "small", box: { w: this.getProperty("box").w, h: 24 } });`),
  ],
});

const progressShape = shapeXml({
  id: 'progress',
  displayName: 'Progress',
  instructions: 'Element Plus Progress. Line: 6px track (strokeWidth), border-radius 100px, fill-color-lighter trail, primary/success/warning/danger bar; optional 50px-min text with 5px margin-left. textInside puts percentage in white 12px inside the fill. Circle: circle diameter × diameter, strokeWidth px ring, centred percent. status: normal, success, warning, exception. striped adds diagonal stripes.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(360, 22)'),
      pEnum('type', 'Type', enumValues([['line', 'Line'], ['circle', 'Circle'], ['dashboard', 'Dashboard']]), 'line'),
      pNum('percent', 'Percent', 30, 'p:min="0" p:max="100"'),
      pNum('strokeWidth', 'Stroke Width', 6),
    ]),
    group('Variant', [
      pEnum('status', 'Status', enumValues([['normal', 'Normal'], ['success', 'Success'], ['warning', 'Warning'], ['exception', 'Exception']]), 'normal'),
      pBool('showText', 'Show Text', true),
      pBool('textInside', 'Text Inside (Line)', false),
      pBool('striped', 'Striped (Line)', false),
    ]),
  ],
  behavior: `
    return collection.renderProgress({ box: $box, type: $type.value, percent: $percent.value, strokeWidth: $strokeWidth.value, status: $status.value, showText: $showText.value, textInside: $textInside.value, striped: $striped.value });
  `,
  actions: [
    action('typeLine', 'Type: Line', `this.def.collection.apply(this, { type: "line", box: { w: 360, h: 22 }, strokeWidth: 6 });`),
    action('typeCircle', 'Type: Circle', `this.def.collection.apply(this, { type: "circle", box: { w: 126, h: 126 }, strokeWidth: 6 });`),
    action('statusNormal', 'Status: Normal', `this.def.collection.apply(this, { status: "normal" });`),
    action('statusSuccess', 'Status: Success', `this.def.collection.apply(this, { status: "success" });`),
    action('statusWarning', 'Status: Warning', `this.def.collection.apply(this, { status: "warning" });`),
    action('statusException', 'Status: Exception', `this.def.collection.apply(this, { status: "exception" });`),
    action('toggleTextInside', 'Toggle Text Inside', `var p = this.getProperty("textInside"); this.setProperty("textInside", new Bool(!p.value));`),
  ],
});

const badgeShape = shapeXml({
  id: 'badge',
  displayName: 'Badge',
  instructions: 'Element Plus Badge content only. Value is shown in 12px white text; pill height 18px with 6px horizontal padding and full radius. max controls the overflow value (default 99); values above max render as “max+”. 0 is hidden unless showZero. isDot renders the 8px red dot. Types: danger (default), primary, success, info, warning.',
  properties: [
    group('Geometry', [pDim('box', 'Bounding Box', 'expr:new Dimension(28, 18)')]),
    group('Content & Variant', [
      pText('value', 'Value', '12'),
      pNum('max', 'Max', 99),
      pBool('isDot', 'Dot', false),
      pBool('hidden', 'Hidden', false),
      pBool('showZero', 'Show Zero', false),
      pEnum('type', 'Type', enumValues([['danger', 'Danger'], ['primary', 'Primary'], ['success', 'Success'], ['info', 'Info'], ['warning', 'Warning']]), 'danger'),
    ]),
  ],
  behavior: `return collection.renderBadge({ value: $value, max: $max.value, isDot: $isDot.value, hidden: $hidden.value, showZero: $showZero.value, type: $type.value });`,
});

const avatarShape = shapeXml({
  id: 'avatar',
  displayName: 'Avatar',
  instructions: 'Element Plus Avatar. Sizes: large 56, default 40, small 24. shape=circle (border-radius 50%) or square (border-radius 4px). Default background is text-color-disabled with white 14px text; useIcon draws the 18px user glyph. label is clipped to three characters.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(40, 40)'),
      pEnum('shape', 'Shape', enumValues([['circle', 'Circle'], ['square', 'Square']]), 'circle'),
    ]),
    group('Content & Style', [
      pText('label', 'Text / Initials', 'EP'),
      pBool('useIcon', 'Use User Icon', false),
      pColor('backgroundColor', 'Background', 'collection.tc("text-color-disabled")'),
      pColor('textColor', 'Foreground', 'collection.tc("color-white")'),
    ]),
  ],
  behavior: `return collection.renderAvatar({ box: $box, shape: $shape.value, label: $label, useIcon: $useIcon.value, backgroundColor: $backgroundColor, textColor: $textColor });`,
  actions: [
    action('sizeSmall', 'Size: Small (24)', `this.def.collection.apply(this, { box: { w: 24, h: 24 }, label: "EP" });`),
    action('sizeDefault', 'Size: Default (40)', `this.def.collection.apply(this, { box: { w: 40, h: 40 } });`),
    action('sizeLarge', 'Size: Large (56)', `this.def.collection.apply(this, { box: { w: 56, h: 56 }, label: "EP" });`),
  ],
});

const breadcrumbShape = shapeXml({
  id: 'breadcrumb',
  displayName: 'Breadcrumb',
  instructions: 'Element Plus Breadcrumb. items is pipe-separated. Non-final crumbs are bold text-color-primary; the last crumb is normal text-color-regular. Text separators have 9px margins, are bold and text-color-placeholder; separator ">" uses the 12px ArrowRight icon with 6px margins.',
  properties: [
    group('Geometry', [pDim('box', 'Bounding Box', 'expr:new Dimension(280, 24)')]),
    group('Content', [
      pText('items', 'Items (pipe-separated)', 'Home|Components|Breadcrumb'),
      pText('separator', 'Separator', '/'),
    ]),
  ],
  behavior: `return collection.renderBreadcrumb({ box: $box, items: $items, separator: $separator });`,
});

export const dataShapes = [tableShape, tagShape, tabsShape, stepsShape, paginationShape, progressShape, badgeShape, avatarShape, breadcrumbShape];

export const dataShortcuts = [
  shortcutXml({ id: 'table_default', displayName: 'Table (Default)', to: 'table', properties: [] }),
  shortcutXml({ id: 'table_bordered', displayName: 'Table (Bordered)', to: 'table', properties: [['bordered', 'true']] }),
  shortcutXml({ id: 'table_striped', displayName: 'Table (Striped)', to: 'table', properties: [['striped', 'true']] }),
  shortcutXml({ id: 'table_small', displayName: 'Table (Small)', to: 'table', properties: [['size', 'small'], ['box', 'new Dimension(680, 160)', 'e']] }),
  shortcutXml({ id: 'table_large', displayName: 'Table (Large)', to: 'table', properties: [['size', 'large'], ['box', 'new Dimension(680, 240)', 'e']] }),
  shortcutXml({ id: 'table_selectable', displayName: 'Table (Selection)', to: 'table', properties: [['showSelection', 'true'], ['selectedRows', '2'], ['columnWidths', 'auto,auto,auto,110,90']] }),
  shortcutXml({ id: 'table_current', displayName: 'Table (Current Row)', to: 'table', properties: [['currentRow', '2']] }),
  shortcutXml({ id: 'table_sorted', displayName: 'Table (Sorted Column)', to: 'table', properties: [['sortColumn', '4'], ['sortDirection', 'desc']] }),
  shortcutXml({ id: 'table_empty', displayName: 'Table (Empty)', to: 'table', properties: [['rows', ''], ['box', 'new Dimension(680, 100)', 'e']] }),

  shortcutXml({ id: 'tag_primary', displayName: 'Tag (Primary)', to: 'tag', properties: [['type', 'primary'], ['label', 'Primary']] }),
  shortcutXml({ id: 'tag_success', displayName: 'Tag (Success)', to: 'tag', properties: [['type', 'success'], ['label', 'Success']] }),
  shortcutXml({ id: 'tag_info', displayName: 'Tag (Info)', to: 'tag', properties: [['type', 'info'], ['label', 'Info']] }),
  shortcutXml({ id: 'tag_warning', displayName: 'Tag (Warning)', to: 'tag', properties: [['type', 'warning'], ['label', 'Warning']] }),
  shortcutXml({ id: 'tag_danger', displayName: 'Tag (Danger)', to: 'tag', properties: [['type', 'danger'], ['label', 'Danger']] }),
  shortcutXml({ id: 'tag_plain', displayName: 'Tag (Plain)', to: 'tag', properties: [['effect', 'plain'], ['label', 'Plain']] }),
  shortcutXml({ id: 'tag_dark', displayName: 'Tag (Dark)', to: 'tag', properties: [['effect', 'dark'], ['label', 'Dark']] }),
  shortcutXml({ id: 'tag_round', displayName: 'Tag (Round)', to: 'tag', properties: [['round', 'true'], ['label', 'Round'], ['box', 'new Dimension(70, 24)', 'e']] }),
  shortcutXml({ id: 'tag_closable', displayName: 'Tag (Closable)', to: 'tag', properties: [['closable', 'true'], ['label', 'Closable'], ['box', 'new Dimension(88, 24)', 'e']] }),
  shortcutXml({ id: 'tag_small', displayName: 'Tag (Small)', to: 'tag', properties: [['size', 'small'], ['label', 'Small'], ['box', 'new Dimension(50, 20)', 'e']] }),
  shortcutXml({ id: 'tag_large', displayName: 'Tag (Large)', to: 'tag', properties: [['size', 'large'], ['label', 'Large'], ['box', 'new Dimension(64, 32)', 'e']] }),
  shortcutXml({ id: 'tag_with_icon', displayName: 'Tag (With Icon)', to: 'tag', properties: [['label', 'Element'], ['leadingIcon', '24,24,collection://vectors/element-plus.svg'], ['box', 'new Dimension(94, 24)', 'e']] }),

  shortcutXml({ id: 'tabs_card', displayName: 'Tabs (Card)', to: 'tabs', properties: [['type', 'card'], ['box', 'new Dimension(480, 124)', 'e']] }),
  shortcutXml({ id: 'tabs_border_card', displayName: 'Tabs (Border Card)', to: 'tabs', properties: [['type', 'border-card'], ['box', 'new Dimension(480, 140)', 'e']] }),
  shortcutXml({ id: 'tabs_closable', displayName: 'Tabs (Closable)', to: 'tabs', properties: [['closable', 'true'], ['tabs', 'Overview|Activity|Settings'], ['disabledTabs', '']] }),
  shortcutXml({ id: 'tabs_stretch', displayName: 'Tabs (Stretch)', to: 'tabs', properties: [['stretch', 'true']] }),
  shortcutXml({ id: 'tabs_disabled', displayName: 'Tabs (Disabled Item)', to: 'tabs', properties: [['disabledTabs', '2,4'], ['active', '1']] }),
  shortcutXml({ id: 'tabs_no_content', displayName: 'Tabs (Header Only)', to: 'tabs', properties: [['showContent', 'false'], ['box', 'new Dimension(480, 40)', 'e']] }),

  shortcutXml({ id: 'steps_active_3', displayName: 'Steps (Active 3)', to: 'steps', properties: [['active', '3']] }),
  shortcutXml({ id: 'steps_success_finish', displayName: 'Steps (Success Completed)', to: 'steps', properties: [['active', '3'], ['finishStatus', 'success']] }),
  shortcutXml({ id: 'steps_error', displayName: 'Steps (Error)', to: 'steps', properties: [['active', '2'], ['currentStatus', 'error']] }),
  shortcutXml({ id: 'steps_vertical', displayName: 'Steps (Vertical)', to: 'steps', properties: [['direction', 'vertical'], ['box', 'new Dimension(320, 272)', 'e']] }),
  shortcutXml({ id: 'steps_centered', displayName: 'Steps (Centered)', to: 'steps', properties: [['center', 'true'], ['active', '2']] }),

  shortcutXml({ id: 'pagination_default', displayName: 'Pagination (Default)', to: 'pagination', properties: [] }),
  shortcutXml({ id: 'pagination_background', displayName: 'Pagination (Complete)', to: 'pagination', properties: [['background', 'true'], ['total', '1000'], ['pageSize', '100'], ['currentPage', '8'], ['showTotal', 'true'], ['showSizes', 'true'], ['showJumper', 'true'], ['box', 'new Dimension(820, 32)', 'e']] }),
  shortcutXml({ id: 'pagination_total', displayName: 'Pagination (With Total)', to: 'pagination', properties: [['showTotal', 'true'], ['total', '320'], ['currentPage', '2'], ['box', 'new Dimension(620, 32)', 'e']] }),
  shortcutXml({ id: 'pagination_sizes', displayName: 'Pagination (With Sizes)', to: 'pagination', properties: [['showSizes', 'true'], ['total', '1000'], ['pageSize', '100'], ['currentPage', '1']] }),
  shortcutXml({ id: 'pagination_jumper', displayName: 'Pagination (With Jumper)', to: 'pagination', properties: [['showJumper', 'true'], ['total', '1000'], ['pageSize', '100'], ['currentPage', '3']] }),
  shortcutXml({ id: 'pagination_simple', displayName: 'Pagination (Simple)', to: 'pagination', properties: [['simple', 'true'], ['total', '200'], ['currentPage', '3'], ['box', 'new Dimension(170, 32)', 'e']] }),
  shortcutXml({ id: 'pagination_large', displayName: 'Pagination (Large)', to: 'pagination', properties: [['size', 'large'], ['background', 'true'], ['box', 'new Dimension(680, 40)', 'e']] }),
  shortcutXml({ id: 'pagination_small', displayName: 'Pagination (Small)', to: 'pagination', properties: [['size', 'small'], ['box', 'new Dimension(520, 24)', 'e']] }),

  shortcutXml({ id: 'progress_success', displayName: 'Progress (Success 100%)', to: 'progress', properties: [['percent', '100'], ['status', 'success']] }),
  shortcutXml({ id: 'progress_warning', displayName: 'Progress (Warning)', to: 'progress', properties: [['percent', '64'], ['status', 'warning']] }),
  shortcutXml({ id: 'progress_exception', displayName: 'Progress (Exception)', to: 'progress', properties: [['percent', '72'], ['status', 'exception']] }),
  shortcutXml({ id: 'progress_text_inside', displayName: 'Progress (Text Inside)', to: 'progress', properties: [['percent', '56'], ['textInside', 'true'], ['strokeWidth', '18'], ['box', 'new Dimension(360, 24)', 'e']] }),
  shortcutXml({ id: 'progress_without_text', displayName: 'Progress (No Text)', to: 'progress', properties: [['percent', '42'], ['showText', 'false']] }),
  shortcutXml({ id: 'progress_striped', displayName: 'Progress (Striped)', to: 'progress', properties: [['percent', '68'], ['striped', 'true'], ['strokeWidth', '12'], ['box', 'new Dimension(360, 24)', 'e']] }),
  shortcutXml({ id: 'progress_circle', displayName: 'Progress (Circle)', to: 'progress', properties: [['type', 'circle'], ['percent', '75'], ['box', 'new Dimension(126, 126)', 'e']] }),
  shortcutXml({ id: 'progress_circle_success', displayName: 'Progress (Circle Success)', to: 'progress', properties: [['type', 'circle'], ['percent', '100'], ['status', 'success'], ['box', 'new Dimension(126, 126)', 'e']] }),
  shortcutXml({ id: 'progress_circle_exception', displayName: 'Progress (Circle Exception)', to: 'progress', properties: [['type', 'circle'], ['percent', '70'], ['status', 'exception'], ['box', 'new Dimension(126, 126)', 'e']] }),
  shortcutXml({ id: 'progress_dashboard', displayName: 'Progress (Dashboard)', to: 'progress', properties: [['type', 'dashboard'], ['percent', '68'], ['box', 'new Dimension(126, 126)', 'e']] }),

  shortcutXml({ id: 'badge_primary', displayName: 'Badge (Primary)', to: 'badge', properties: [['type', 'primary'], ['value', '8']] }),
  shortcutXml({ id: 'badge_success', displayName: 'Badge (Success)', to: 'badge', properties: [['type', 'success'], ['value', 'OK']] }),
  shortcutXml({ id: 'badge_info', displayName: 'Badge (Info)', to: 'badge', properties: [['type', 'info'], ['value', 'New']] }),
  shortcutXml({ id: 'badge_warning', displayName: 'Badge (Warning)', to: 'badge', properties: [['type', 'warning'], ['value', '3']] }),
  shortcutXml({ id: 'badge_dot', displayName: 'Badge (Dot)', to: 'badge', properties: [['isDot', 'true'], ['box', 'new Dimension(8, 8)', 'e']] }),
  shortcutXml({ id: 'badge_max', displayName: 'Badge (Overflow 99+)', to: 'badge', properties: [['value', '120'], ['max', '99'], ['box', 'new Dimension(42, 18)', 'e']] }),

  shortcutXml({ id: 'avatar_square', displayName: 'Avatar (Square)', to: 'avatar', properties: [['shape', 'square']] }),
  shortcutXml({ id: 'avatar_small', displayName: 'Avatar (Small)', to: 'avatar', properties: [['box', 'new Dimension(24, 24)', 'e'], ['label', 'EP']] }),
  shortcutXml({ id: 'avatar_large', displayName: 'Avatar (Large)', to: 'avatar', properties: [['box', 'new Dimension(56, 56)', 'e'], ['label', 'EP']] }),
  shortcutXml({ id: 'avatar_icon', displayName: 'Avatar (User Icon)', to: 'avatar', properties: [['useIcon', 'true'], ['label', '']] }),
  shortcutXml({ id: 'avatar_primary', displayName: 'Avatar (Primary)', to: 'avatar', properties: [['backgroundColor', 'collection.tc("color-primary")', 'e'], ['label', 'EP']] }),

  shortcutXml({ id: 'breadcrumb_arrow', displayName: 'Breadcrumb (Arrow)', to: 'breadcrumb', properties: [['separator', '>']] }),
  shortcutXml({ id: 'breadcrumb_short', displayName: 'Breadcrumb (Compact)', to: 'breadcrumb', properties: [['items', 'Home|Workspace'], ['box', 'new Dimension(140, 24)', 'e']] }),
];
