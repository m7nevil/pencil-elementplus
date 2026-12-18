import {
  action, enumValues, group, pBool, pColor, pDim, pEnum, pFont, pImage, pNum, pText,
  shapeXml, shortcutXml,
} from './shape-helpers.mjs';

const alertShape = shapeXml({
  id: 'alert',
  displayName: 'Alert',
  instructions: 'Element Plus Alert. Padding 8px 16px, radius 4px. Light effect: background color-light-9 with semantic base text; dark effect: semantic base background with white text. Title only is 40px high (24px line + 16px padding). With description, title becomes 16px, icon becomes 28px with 12px gap, content gap is 4px and description lines are 14px / 22px. Types: info (default), primary, success, warning, error. closable places a 16px close glyph at top 12px / right 16px.',
  properties: [
    group('Geometry & Layout', [pDim('box', 'Bounding Box', 'expr:new Dimension(380, 40)')]),
    group('Variant & State', [
      pEnum('type', 'Type', enumValues([['info', 'Info'], ['primary', 'Primary'], ['success', 'Success'], ['warning', 'Warning'], ['error', 'Error']]), 'info'),
      pEnum('effect', 'Effect', enumValues([['light', 'Light'], ['dark', 'Dark']]), 'light'),
      pBool('showIcon', 'Show Icon', true),
      pBool('closable', 'Closable', false),
      pBool('center', 'Center Content', false),
    ]),
    group('Content', [pText('title', 'Title', 'Alert title'), pText('description', 'Description', '')]),
  ],
  behavior: `
    return collection.renderAlert({
      box: $box, type: $type.value, effect: $effect.value, showIcon: $showIcon.value, closable: $closable.value,
      center: $center.value, title: $title, description: $description
    });
  `,
  actions: [
    action('fixHeight', 'Fit Height to Content', `var c = this.def.collection; var body = c.clean(this.getProperty("title").value) + "\\n" + c.clean(this.getProperty("description").value); var hasDesc = c.clean(this.getProperty("description").value).length > 0; this.setProperty("box", new Dimension(this.getProperty("box").w, hasDesc ? 82 : 40));`),
    action('toggleClosable', 'Toggle Closable', `var p = this.getProperty("closable"); this.setProperty("closable", new Bool(!p.value));`),
    action('toggleIcon', 'Toggle Icon', `var p = this.getProperty("showIcon"); this.setProperty("showIcon", new Bool(!p.value));`),
  ],
});

const cardShape = shapeXml({
  id: 'card',
  displayName: 'Card',
  instructions: 'Element Plus Card. White surface, 1px border-color-light, 4px radius, 20px body padding. Header uses 18px vertical padding + 22px line-height = 58px including its bottom divider; footer uses the same 58px with a top divider. shadow=always / hover adds the official box-shadow-light. header, extra, body and footer are editable text; place richer Pencil shapes over the card body for custom content.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(360, 120)'),
      pBool('showHeader', 'Show Header', true),
      pBool('showFooter', 'Show Footer', false),
    ]),
    group('Variant', [
      pEnum('shadow', 'Shadow', enumValues([['never', 'Never'], ['always', 'Always'], ['hover', 'Hover']]), 'never'),
      pColor('fillColor', 'Background', 'collection.tc("fill-color-blank")'),
    ]),
    group('Content', [
      pText('header', 'Header', 'Card title'),
      pText('extra', 'Extra Action (optional)', 'Details'),
      pText('body', 'Body', 'Card content goes here.'),
      pText('footer', 'Footer', 'Card footer'),
      pFont('headerFont', 'Header Font', 'collection.font(14, 600)'),
      pFont('bodyFont', 'Body Font', 'collection.font(14, 400)'),
    ]),
  ],
  behavior: `
    return collection.renderCard({
      box: $box, showHeader: $showHeader.value, showFooter: $showFooter.value, shadow: $shadow.value,
      fillColor: $fillColor, header: $header, extra: $extra, body: $body, footer: $footer,
      headerFont: $headerFont, bodyFont: $bodyFont
    });
  `,
  actions: [
    action('toggleHeader', 'Toggle Header', `var p = this.getProperty("showHeader"); this.setProperty("showHeader", new Bool(!p.value));`),
    action('toggleFooter', 'Toggle Footer', `var p = this.getProperty("showFooter"); var on = !p.value; this.setProperty("showFooter", new Bool(on)); this.setProperty("box", new Dimension(this.getProperty("box").w, on ? 178 : 120));`),
  ],
});

const dialogShape = shapeXml({
  id: 'dialog',
  displayName: 'Dialog',
  instructions: 'Element Plus Dialog surface. White bg-color box, 4px radius, official box-shadow, 16px padding. Title is 18px / 24px line-height at top 16px; header has 16px bottom padding; body is 14px / 22px; footer has 16px top padding with 32px buttons 12px apart. Close button occupies a 48×48 target at the top-right. Confirm button type changes the primary action. Add Surface → Modal Mask behind this shape when composing a modal screenshot.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(520, 164)'),
      pEnum('footerAlign', 'Footer Alignment', enumValues([['right', 'Right'], ['center', 'Center'], ['left', 'Left']]), 'right'),
    ]),
    group('Options', [
      pBool('showClose', 'Show Close', true),
      pBool('showFooter', 'Show Footer', true),
      pEnum('confirmType', 'Confirm Button Type', enumValues([['primary', 'Primary'], ['danger', 'Danger'], ['success', 'Success'], ['warning', 'Warning'], ['info', 'Info'], ['default', 'Default']]), 'primary'),
    ]),
    group('Content', [
      pText('title', 'Title', 'Dialog title'),
      pText('body', 'Body', 'This is the dialog content. Use Dialog to confirm an action or collect information.'),
      pText('cancelText', 'Cancel Text', 'Cancel'),
      pText('confirmText', 'Confirm Text', 'Confirm'),
    ]),
  ],
  behavior: `
    return collection.renderDialog({
      box: $box, title: $title, body: $body, showClose: $showClose.value, showFooter: $showFooter.value,
      cancelText: $cancelText, confirmText: $confirmText, footerAlign: $footerAlign.value, confirmType: $confirmType.value
    });
  `,
  actions: [
    action('fitHeight', 'Fit Height to Content', `this.def.collection.fitDialogHeight(this);`),
    action('toggleFooter', 'Toggle Footer', `var p = this.getProperty("showFooter"); var on = !p.value; this.setProperty("showFooter", new Bool(on)); this.def.collection.fitDialogHeight(this);`),
    action('dangerConfirm', 'Confirm: Danger', `this.setProperty("confirmType", new Enum("danger"));`),
  ],
});

const menuShape = shapeXml({
  id: 'menu',
  displayName: 'Menu',
  instructions: 'Element Plus Menu composite. items is one row per line, optionally split as Label|IconName. Prefix flags: * active, - disabled, > submenu (collapsed), + submenu (expanded). Indent with two spaces per level. Vertical rows are 56px at level 0 and 50px in submenus; padding-left is 20px + 20px per level; icons are 18px in a 24px slot; submenu arrow sits 20px from the right. border-right is border-color. Horizontal mode is 60px high with a 2px primary underline on the active item. collapsed renders a 64px icon rail.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(240, 324)'),
      pEnum('mode', 'Mode', enumValues([['vertical', 'Vertical / Sidebar'], ['horizontal', 'Horizontal']]), 'vertical'),
      pBool('collapse', 'Collapsed Rail', false),
      pBool('showBorder', 'Show Right Border', true),
    ]),
    group('Style', [pColor('background', 'Background', 'collection.tc("fill-color-blank")')]),
    group('Content', [
      pText('items', 'Items (Label|Icon, flags)', '* Overview|House\n+ Projects|Folder\n    Dashboard|Odometer\n    Reports|DataAnalysis\n  Team|User\n  Settings|Setting'),
    ]),
  ],
  behavior: `
    return collection.renderMenu({ box: $box, mode: $mode.value, collapse: $collapse.value, showBorder: $showBorder.value, background: $background, items: $items });
  `,
  actions: [
    action('vertical', 'Mode: Vertical', `this.def.collection.apply(this, { mode: "vertical", collapse: false, box: { w: 240, h: 324 } });`),
    action('horizontal', 'Mode: Horizontal', `this.def.collection.apply(this, { mode: "horizontal", collapse: false, items: "* Overview|House\\nProjects|Folder\\nTeam|User\\nSettings|Setting", box: { w: 520, h: 60 } });`),
    action('collapse', 'Toggle Collapsed Rail', `var p = this.getProperty("collapse"); var on = !p.value; this.setProperty("collapse", new Bool(on)); this.setProperty("box", new Dimension(on ? 64 : 240, this.getProperty("box").h));`),
  ],
});

const messageShape = shapeXml({
  id: 'message',
  displayName: 'Message',
  instructions: 'Element Plus Message toast. Padding 11px 15px, radius 4px, 1px border color-light-8, light-9 background, semantic base icon and text, 16px icon with 8px gap, 14px content. Height 36px (14px line + 22px vertical padding). plain mode switches to white bg-color-overlay with box-shadow-light. types: info, primary, success, warning, error.',
  properties: [
    group('Geometry', [pDim('box', 'Bounding Box', 'expr:new Dimension(260, 36)')]),
    group('Variant', [
      pEnum('type', 'Type', enumValues([['info', 'Info'], ['primary', 'Primary'], ['success', 'Success'], ['warning', 'Warning'], ['error', 'Error']]), 'success'),
      pBool('plain', 'Plain', false),
      pBool('showIcon', 'Show Icon', true),
      pBool('showClose', 'Show Close', false),
    ]),
    group('Content', [pText('message', 'Message', 'This is a success message.')]),
  ],
  behavior: `
    return collection.renderMessage({ box: $box, type: $type.value, plain: $plain.value, showIcon: $showIcon.value, showClose: $showClose.value, message: $message });
  `,
  actions: [
    action('fitWidth', 'Fit Width to Message', `var c = this.def.collection; var text = c.clean(this.getProperty("message").value); var font = c.font(14, 400); var w = 15 + (this.getProperty("showIcon").value ? 24 : 0) + c.measureTextWidth(text, font) + 15 + (this.getProperty("showClose").value ? 24 : 0); this.setProperty("box", new Dimension(Math.ceil(w), 36));`),
  ],
});

const notificationShape = shapeXml({
  id: 'notification',
  displayName: 'Notification',
  instructions: 'Element Plus Notification. Width 330px, padding 14px 26px 14px 13px, radius 8px, 1px border-color-lighter, box-shadow-light. Icon is 24px with semantic type color; group margin-left 13px and margin-right 8px; title 16px bold / 24px line; content 14px / 24px with 6px top margin. Close glyph is 16px at top 18px and right 15px.',
  properties: [
    group('Geometry', [pDim('box', 'Bounding Box', 'expr:new Dimension(330, 82)')]),
    group('Variant', [
      pEnum('type', 'Type', enumValues([['info', 'Info'], ['primary', 'Primary'], ['success', 'Success'], ['warning', 'Warning'], ['error', 'Error']]), 'info'),
      pBool('showClose', 'Show Close', true),
    ]),
    group('Content', [pText('title', 'Title', 'Notification title'), pText('message', 'Message', 'This is a notification message.')]),
  ],
  behavior: `
    return collection.renderNotification({ box: $box, type: $type.value, showClose: $showClose.value, title: $title, message: $message });
  `,
  actions: [
    action('toggleClose', 'Toggle Close', `var p = this.getProperty("showClose"); this.setProperty("showClose", new Bool(!p.value));`),
  ],
});

const emptyShape = shapeXml({
  id: 'empty',
  displayName: 'Empty',
  instructions: 'Element Plus Empty. Padding 40px top/bottom, 160px illustration, description margin-top 20px. The illustration is an original neutral placeholder drawn from Element Plus’ official empty fill palette (fill-color-1 … fill-color-9); description is 14px text-color-secondary and centred.',
  properties: [
    group('Geometry', [pDim('box', 'Bounding Box', 'expr:new Dimension(280, 277)')]),
    group('Content', [pText('description', 'Description', 'No Data')]),
  ],
  behavior: `return collection.renderEmpty({ box: $box, description: $description });`,
});

const resultShape = shapeXml({
  id: 'result',
  displayName: 'Result',
  instructions: 'Element Plus Result. 40px vertical padding, 64px semantic icon, title margin-top 20px at 20px / 1.3, subtitle margin-top 10px at 14px / 1.3, extra area margin-top 30px. iconType: info, success, warning, error. showExtra draws default Back + primary Try Again buttons.',
  properties: [
    group('Geometry', [pDim('box', 'Bounding Box', 'expr:new Dimension(400, 260)')]),
    group('Variant', [
      pEnum('iconType', 'Icon Type', enumValues([['info', 'Info'], ['success', 'Success'], ['warning', 'Warning'], ['error', 'Error']]), 'info'),
      pBool('showExtra', 'Show Extra Buttons', false),
      pEnum('extraType', 'Primary Extra Button', enumValues([['primary', 'Primary'], ['danger', 'Danger'], ['success', 'Success'], ['warning', 'Warning'], ['info', 'Info'], ['default', 'Default']]), 'primary'),
    ]),
    group('Content', [
      pText('title', 'Title', 'Your operation has been processed'),
      pText('subtitle', 'Subtitle', 'Check the details below before continuing.'),
      pText('backText', 'Back Button', 'Back'),
      pText('extraText', 'Extra Button', 'Try Again'),
    ]),
  ],
  behavior: `
    return collection.renderResult({ box: $box, iconType: $iconType.value, showExtra: $showExtra.value, extraType: $extraType.value, title: $title, subtitle: $subtitle, backText: $backText, extraText: $extraText });
  `,
  actions: [
    action('toggleExtra', 'Toggle Extra Buttons', `var p = this.getProperty("showExtra"); this.setProperty("showExtra", new Bool(!p.value));`),
  ],
});

export const feedbackShapes = [alertShape, cardShape, dialogShape, menuShape, messageShape, notificationShape, emptyShape, resultShape];

export const feedbackShortcuts = [
  shortcutXml({ id: 'alert_primary', displayName: 'Alert (Primary)', to: 'alert', properties: [['type', 'primary'], ['title', 'Primary alert']] }),
  shortcutXml({ id: 'alert_success', displayName: 'Alert (Success)', to: 'alert', properties: [['type', 'success'], ['title', 'Success alert']] }),
  shortcutXml({ id: 'alert_warning', displayName: 'Alert (Warning)', to: 'alert', properties: [['type', 'warning'], ['title', 'Warning alert']] }),
  shortcutXml({ id: 'alert_error', displayName: 'Alert (Error)', to: 'alert', properties: [['type', 'error'], ['title', 'Error alert']] }),
  shortcutXml({ id: 'alert_description', displayName: 'Alert (With Description)', to: 'alert', properties: [['type', 'success'], ['title', 'Success message'], ['description', 'This is a success alert with a helpful description.'], ['box', 'new Dimension(420, 82)', 'e']] }),
  shortcutXml({ id: 'alert_dark', displayName: 'Alert (Dark)', to: 'alert', properties: [['type', 'warning'], ['effect', 'dark'], ['title', 'Dark warning alert']] }),
  shortcutXml({ id: 'alert_closable', displayName: 'Alert (Closable)', to: 'alert', properties: [['type', 'info'], ['title', 'Closable alert'], ['closable', 'true']] }),
  shortcutXml({ id: 'alert_without_icon', displayName: 'Alert (No Icon)', to: 'alert', properties: [['type', 'info'], ['title', 'Alert without icon'], ['showIcon', 'false']] }),

  shortcutXml({ id: 'card_default', displayName: 'Card (Default)', to: 'card', properties: [] }),
  shortcutXml({ id: 'card_footer', displayName: 'Card (With Footer)', to: 'card', properties: [['showFooter', 'true'], ['box', 'new Dimension(360, 178)', 'e']] }),
  shortcutXml({ id: 'card_shadow', displayName: 'Card (Always Shadow)', to: 'card', properties: [['shadow', 'always']] }),
  shortcutXml({ id: 'card_no_header', displayName: 'Card (Body Only)', to: 'card', properties: [['showHeader', 'false'], ['box', 'new Dimension(360, 62)', 'e']] }),
  shortcutXml({ id: 'card_simple', displayName: 'Card (Simple)', to: 'card', properties: [['showHeader', 'false'], ['shadow', 'always'], ['body', 'A simple card with a subtle shadow.'], ['box', 'new Dimension(300, 72)', 'e']] }),

  shortcutXml({ id: 'dialog_confirm', displayName: 'Dialog (Confirm)', to: 'dialog', properties: [['title', 'Confirm action'], ['body', 'Are you sure you want to continue?'], ['confirmText', 'OK'], ['box', 'new Dimension(420, 142)', 'e']] }),
  shortcutXml({ id: 'dialog_danger', displayName: 'Dialog (Danger)', to: 'dialog', properties: [['title', 'Delete item?'], ['body', 'This action cannot be undone.'], ['confirmType', 'danger'], ['confirmText', 'Delete'], ['box', 'new Dimension(420, 142)', 'e']] }),
  shortcutXml({ id: 'dialog_no_footer', displayName: 'Dialog (No Footer)', to: 'dialog', properties: [['showFooter', 'false'], ['box', 'new Dimension(520, 132)', 'e']] }),
  shortcutXml({ id: 'dialog_centered', displayName: 'Dialog (Centered Footer)', to: 'dialog', properties: [['footerAlign', 'center']] }),
  shortcutXml({ id: 'dialog_long', displayName: 'Dialog (Long Content)', to: 'dialog', properties: [['title', 'Review your submission'], ['body', 'Please review all details carefully before submitting. You can return to any previous section and update the information. Once submitted, the record will be sent for approval and may no longer be editable.'], ['box', 'new Dimension(560, 208)', 'e']] }),

  shortcutXml({ id: 'menu_horizontal', displayName: 'Menu (Horizontal)', to: 'menu', properties: [['mode', 'horizontal'], ['showBorder', 'false'], ['items', '* Overview|House\nProjects|Folder\nTeam|User\nSettings|Setting'], ['box', 'new Dimension(520, 60)', 'e']] }),
  shortcutXml({ id: 'menu_collapsed', displayName: 'Menu (Collapsed Rail)', to: 'menu', properties: [['collapse', 'true'], ['items', '* Overview|House\n  Projects|Folder\n  Team|User\n  Settings|Setting'], ['box', 'new Dimension(64, 232)', 'e']] }),
  shortcutXml({ id: 'menu_disabled', displayName: 'Menu (Disabled Item)', to: 'menu', properties: [['items', '* Overview|House\n  Projects|Folder\n  Team|User\n- Archived|Lock\n  Settings|Setting'], ['box', 'new Dimension(240, 324)', 'e']] }),
  shortcutXml({ id: 'menu_submenu_open', displayName: 'Menu (Submenu Open)', to: 'menu', properties: [['items', '* Overview|House\n+ Projects|Folder\n    Dashboard|Odometer\n    Reports|DataAnalysis\n  Team|User\n  Settings|Setting'], ['box', 'new Dimension(240, 324)', 'e']] }),
  shortcutXml({ id: 'menu_compact', displayName: 'Menu (No Border)', to: 'menu', properties: [['showBorder', 'false']] }),

  shortcutXml({ id: 'message_success', displayName: 'Message (Success)', to: 'message', properties: [['type', 'success'], ['message', 'This is a success message.']] }),
  shortcutXml({ id: 'message_warning', displayName: 'Message (Warning)', to: 'message', properties: [['type', 'warning'], ['message', 'This is a warning message.']] }),
  shortcutXml({ id: 'message_error', displayName: 'Message (Error)', to: 'message', properties: [['type', 'error'], ['message', 'This is an error message.']] }),
  shortcutXml({ id: 'message_primary', displayName: 'Message (Primary)', to: 'message', properties: [['type', 'primary'], ['message', 'This is a primary message.']] }),
  shortcutXml({ id: 'message_info', displayName: 'Message (Info)', to: 'message', properties: [['type', 'info'], ['message', 'This is an info message.']] }),
  shortcutXml({ id: 'message_plain', displayName: 'Message (Plain)', to: 'message', properties: [['type', 'success'], ['plain', 'true'], ['message', 'Plain message with shadow']] }),
  shortcutXml({ id: 'message_closable', displayName: 'Message (Closable)', to: 'message', properties: [['showClose', 'true'], ['box', 'new Dimension(284, 36)', 'e']] }),

  shortcutXml({ id: 'notification_success', displayName: 'Notification (Success)', to: 'notification', properties: [['type', 'success'], ['title', 'Success'], ['message', 'Your changes have been saved successfully.']] }),
  shortcutXml({ id: 'notification_warning', displayName: 'Notification (Warning)', to: 'notification', properties: [['type', 'warning'], ['title', 'Warning'], ['message', 'Please review the information before continuing.']] }),
  shortcutXml({ id: 'notification_error', displayName: 'Notification (Error)', to: 'notification', properties: [['type', 'error'], ['title', 'Error'], ['message', 'Something went wrong. Please try again.']] }),
  shortcutXml({ id: 'notification_primary', displayName: 'Notification (Primary)', to: 'notification', properties: [['type', 'primary'], ['title', 'New update available'], ['message', 'Restart the application to apply the update.']] }),
  shortcutXml({ id: 'notification_no_close', displayName: 'Notification (No Close)', to: 'notification', properties: [['showClose', 'false']] }),

  shortcutXml({ id: 'empty_custom', displayName: 'Empty (No Results)', to: 'empty', properties: [['description', 'No matching results found']] }),

  shortcutXml({ id: 'result_success', displayName: 'Result (Success)', to: 'result', properties: [['iconType', 'success'], ['title', 'Your operation has been processed'], ['subtitle', 'All changes were saved successfully.']] }),
  shortcutXml({ id: 'result_warning', displayName: 'Result (Warning)', to: 'result', properties: [['iconType', 'warning'], ['title', 'There are some problems with your operation'], ['subtitle', 'Review the highlighted fields and try again.']] }),
  shortcutXml({ id: 'result_error', displayName: 'Result (Error)', to: 'result', properties: [['iconType', 'error'], ['title', 'Submission failed'], ['subtitle', 'Please check the form and submit again.']] }),
  shortcutXml({ id: 'result_extra', displayName: 'Result (With Actions)', to: 'result', properties: [['iconType', 'success'], ['title', 'Submission complete'], ['subtitle', 'You can review the record or create another one.'], ['showExtra', 'true'], ['box', 'new Dimension(400, 284)', 'e']] }),
];
