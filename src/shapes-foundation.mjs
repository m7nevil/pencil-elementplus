import {
  action, cdata, E, enumValues, group, pBool, pColor, pDim, pEnum, pFont, pImage,
  pNum, pText, pStroke, shapeXml, shortcutXml, xml,
} from './shape-helpers.mjs';

const iconShape = shapeXml({
  id: 'icon',
  displayName: 'Icon',
  instructions: 'Official Element Plus icon glyph. Set icon through the property panel or Action → Select Element Plus Icon. Default 18×18; common sizes are 12, 14, 16, 18 and 24. The SVG is recoloured with iconColor.',
  properties: [
    group('Geometry & Layout', [pDim('box', 'Bounding Box', 'expr:new Dimension(18, 18)')]),
    group('Icon', [
      pImage('icon', 'Icon', '24,24,collection://vectors/element-plus.svg'),
      pColor('iconColor', 'Icon Color', 'collection.tc("text-color-regular")'),
    ]),
  ],
  behavior: `
    return collection.renderIcon({ box: $box, icon: $icon, iconColor: $iconColor });
  `,
  actions: [
    action('browseIcon', 'Select Element Plus Icon…', `var c = this.def.collection; c.browseResource("Official Element Plus icons", CollectionResourceBrowserDialog.TYPE_SVG, CollectionResourceBrowserDialog.RETURN_IMAGEDATA, function (data) { if (data) this.setProperty("icon", data); }.bind(this));`),
    action('sizeSmall', 'Size: Small (14)', `this.def.collection.apply(this, { box: { w: 14, h: 14 } });`),
    action('sizeDefault', 'Size: Default (18)', `this.def.collection.apply(this, { box: { w: 18, h: 18 } });`),
    action('sizeLarge', 'Size: Large (24)', `this.def.collection.apply(this, { box: { w: 24, h: 24 } });`),
    action('styleRegular', 'Color: Regular', `this.setProperty("iconColor", this.def.collection.tc("text-color-regular"));`),
    action('stylePrimary', 'Color: Primary', `this.setProperty("iconColor", this.def.collection.tc("color-primary"));`),
    action('styleSecondary', 'Color: Secondary', `this.setProperty("iconColor", this.def.collection.tc("text-color-secondary"));`),
  ],
});

const textShape = shapeXml({
  id: 'text',
  displayName: 'Text',
  instructions: 'Element Plus typography block. The text wraps at the box width and is vertically centred. Element Plus type ramp: extra-large 20, large 18, medium 16, base 14, small 13, extra-small 12. Default body text uses text-color-regular.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(280, 22)'),
      pEnum('align', 'Alignment', enumValues([['left', 'Left'], ['center', 'Center'], ['right', 'Right']]), 'left'),
    ]),
    group('Content', [
      pText('text', 'Text', 'Element Plus body text'),
      pFont('textFont', 'Font', 'collection.font(14, 400)'),
      pColor('textColor', 'Text Color', 'collection.tc("text-color-regular")'),
    ]),
    group('Surface (Optional)', [
      pColor('fillColor', 'Background', 'collection.tc("transparent")'),
      pColor('strokeColor', 'Border', 'collection.tc("transparent")'),
    ]),
  ],
  behavior: `
    return collection.renderText({
      box: $box, text: $text, textFont: $textFont, textColor: $textColor,
      fillColor: $fillColor, strokeColor: $strokeColor, align: $align.value
    });
  `,
  actions: [
    action('roleTitle', 'Type: Large Title (20)', `this.def.collection.apply(this, { textFont: this.def.collection.font(20, 600), textColor: this.def.collection.tc("text-color-primary"), box: { w: this.getProperty("box").w, h: 28 } });`),
    action('roleSubtitle', 'Type: Subtitle (16)', `this.def.collection.apply(this, { textFont: this.def.collection.font(16, 500), textColor: this.def.collection.tc("text-color-primary"), box: { w: this.getProperty("box").w, h: 24 } });`),
    action('roleBody', 'Type: Body (14)', `this.def.collection.apply(this, { textFont: this.def.collection.font(14, 400), textColor: this.def.collection.tc("text-color-regular"), box: { w: this.getProperty("box").w, h: 22 } });`),
    action('roleCaption', 'Type: Caption (12)', `this.def.collection.apply(this, { textFont: this.def.collection.font(12, 400), textColor: this.def.collection.tc("text-color-secondary"), box: { w: this.getProperty("box").w, h: 18 } });`),
    action('colorPrimary', 'Color: Primary', `this.setProperty("textColor", this.def.collection.tc("text-color-primary"));`),
    action('colorRegular', 'Color: Regular', `this.setProperty("textColor", this.def.collection.tc("text-color-regular"));`),
    action('colorSecondary', 'Color: Secondary', `this.setProperty("textColor", this.def.collection.tc("text-color-secondary"));`),
    action('colorDanger', 'Color: Danger', `this.setProperty("textColor", this.def.collection.tc("color-danger"));`),
  ],
});

const dividerShape = shapeXml({
  id: 'divider',
  displayName: 'Divider',
  instructions: 'Element Plus Divider: default horizontal 1px border-color line across the centre of the box. With a title, the title sits on a bg-color patch with 20px padding on each side; contentPosition controls left / centre / right. Vertical draws a 1px rule through the centre.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(280, 24)'),
      pEnum('orientation', 'Orientation', enumValues([['horizontal', 'Horizontal'], ['vertical', 'Vertical']]), 'horizontal'),
      pEnum('contentPosition', 'Title Position', enumValues([['left', 'Left'], ['center', 'Center'], ['right', 'Right']]), 'center'),
    ]),
    group('Content', [
      pText('title', 'Title (Optional)', ''),
      pFont('textFont', 'Title Font', 'collection.font(14, 500)'),
      pColor('textColor', 'Title Color', 'collection.tc("text-color-primary")'),
      pEnum('lineStyle', 'Line Style', enumValues([['solid', 'Solid'], ['dashed', 'Dashed'], ['dotted', 'Dotted']]), 'solid'),
      pColor('lineColor', 'Line Color', 'collection.tc("border-color")'),
    ]),
  ],
  behavior: `
    return collection.renderDivider({
      box: $box, orientation: $orientation.value, title: $title, contentPosition: $contentPosition.value,
      lineStyle: $lineStyle.value, lineColor: $lineColor, textFont: $textFont, textColor: $textColor
    });
  `,
  actions: [
    action('horizontal', 'Orientation: Horizontal', `this.def.collection.apply(this, { orientation: "horizontal", box: { w: Math.max(120, this.getProperty("box").w), h: 24 } });`),
    action('vertical', 'Orientation: Vertical', `this.def.collection.apply(this, { orientation: "vertical", box: { w: 16, h: 24 } });`),
    action('withTitle', 'With Title', `this.def.collection.apply(this, { orientation: "horizontal", title: "Section", box: { w: Math.max(160, this.getProperty("box").w), h: 24 } });`),
  ],
});

const surfaceShape = shapeXml({
  id: 'surface',
  displayName: 'Surface',
  instructions: 'A rounded layout surface. surface_card is white with 1px border-color-light and 4px radius. surface_popper adds box-shadow-light and border-color-lighter. surface_backdrop is the 50% black modal mask (--el-overlay-color-lighter) for placing behind a Dialog. surface_page uses bg-color-page.',
  properties: [
    group('Geometry & Layout', [
      pDim('box', 'Bounding Box', 'expr:new Dimension(320, 200)'),
      pNum('radius', 'Corner Radius', 'expr:collection.radius(0)'),
      pNum('strokeWidth', 'Border Width', 1),
    ]),
    group('Surface', [
      pColor('fillColor', 'Background', 'collection.tc("fill-color-blank")'),
      pColor('strokeColor', 'Border Color', 'collection.tc("border-color-light")'),
      pText('shadow', 'CSS box-shadow', 'none', 'PlainText'),
    ]),
  ],
  behavior: `
    return collection.renderSurface({ box: $box, radius: $radius, strokeWidth: $strokeWidth.value, fillColor: $fillColor, strokeColor: $strokeColor, shadow: $shadow });
  `,
  actions: [
    action('surfaceCard', 'Style: Card Surface', `this.def.collection.apply(this, { radius: this.def.collection.radius(0), strokeWidth: 1, fillColor: this.def.collection.tc("fill-color-blank"), strokeColor: this.def.collection.tc("border-color-light"), shadow: "none" });`),
    action('surfacePopper', 'Style: Popper Surface', `this.def.collection.apply(this, { radius: this.def.collection.radius(0), fillColor: this.def.collection.tc("bg-color-overlay"), strokeColor: this.def.collection.tc("border-color-lighter"), shadow: "0 0 12px rgba(0,0,0,0.12)" });`),
    action('surfaceBackdrop', 'Style: Modal Mask', `this.def.collection.apply(this, { radius: 0, strokeWidth: 0, fillColor: this.def.collection.tc("overlay-color-lighter"), strokeColor: this.def.collection.tc("transparent"), shadow: "none" });`),
    action('surfacePage', 'Style: Page Background', `this.def.collection.apply(this, { radius: 0, strokeWidth: 0, fillColor: this.def.collection.tc("bg-color-page"), strokeColor: this.def.collection.tc("transparent"), shadow: "none" });`),
  ],
});

export const foundationShapes = [iconShape, textShape, dividerShape, surfaceShape];

export const foundationShortcuts = [
  shortcutXml({ id: 'icon_primary', displayName: 'Icon (Primary)', to: 'icon', icon: 'icons/icon_primary.png', properties: [['iconColor', 'collection.tc("color-primary")', 'e']] }),
  shortcutXml({ id: 'icon_secondary', displayName: 'Icon (Secondary)', to: 'icon', icon: 'icons/icon_secondary.png', properties: [['iconColor', 'collection.tc("text-color-secondary")', 'e']] }),
  shortcutXml({ id: 'icon_success', displayName: 'Icon (Success)', to: 'icon', icon: 'icons/icon_success.png', properties: [['icon', '24,24,collection://vectors/circle-check-filled.svg'], ['iconColor', 'collection.tc("color-success")', 'e']] }),
  shortcutXml({ id: 'icon_warning', displayName: 'Icon (Warning)', to: 'icon', icon: 'icons/icon_warning.png', properties: [['icon', '24,24,collection://vectors/warning-filled.svg'], ['iconColor', 'collection.tc("color-warning")', 'e']] }),
  shortcutXml({ id: 'icon_danger', displayName: 'Icon (Danger)', to: 'icon', icon: 'icons/icon_danger.png', properties: [['icon', '24,24,collection://vectors/circle-close-filled.svg'], ['iconColor', 'collection.tc("color-danger")', 'e']] }),
  shortcutXml({ id: 'icon_loading', displayName: 'Icon (Loading)', to: 'icon', icon: 'icons/icon_loading.png', properties: [['icon', '24,24,collection://vectors/loading.svg'], ['iconColor', 'collection.tc("color-primary")', 'e']] }),

  shortcutXml({ id: 'text_title', displayName: 'Text (Title 20)', to: 'text', icon: 'icons/text_title.png', properties: [['text', 'Element Plus Title'], ['textFont', 'collection.font(20, 600)', 'e'], ['textColor', 'collection.tc("text-color-primary")', 'e'], ['box', 'new Dimension(280, 28)', 'e']] }),
  shortcutXml({ id: 'text_subtitle', displayName: 'Text (Subtitle 16)', to: 'text', icon: 'icons/text_subtitle.png', properties: [['text', 'Subtitle text'], ['textFont', 'collection.font(16, 500)', 'e'], ['textColor', 'collection.tc("text-color-primary")', 'e'], ['box', 'new Dimension(240, 24)', 'e']] }),
  shortcutXml({ id: 'text_body', displayName: 'Text (Body 14)', to: 'text', icon: 'icons/text_body.png', properties: [['text', 'Body text'], ['textFont', 'collection.font(14, 400)', 'e'], ['textColor', 'collection.tc("text-color-regular")', 'e'], ['box', 'new Dimension(220, 22)', 'e']] }),
  shortcutXml({ id: 'text_caption', displayName: 'Text (Caption 12)', to: 'text', icon: 'icons/text_caption.png', properties: [['text', 'Caption text'], ['textFont', 'collection.font(12, 400)', 'e'], ['textColor', 'collection.tc("text-color-secondary")', 'e'], ['box', 'new Dimension(180, 18)', 'e']] }),
  shortcutXml({ id: 'text_secondary', displayName: 'Text (Secondary)', to: 'text', icon: 'icons/text_secondary.png', properties: [['text', 'Secondary text'], ['textColor', 'collection.tc("text-color-secondary")', 'e']] }),
  shortcutXml({ id: 'text_success', displayName: 'Text (Success)', to: 'text', icon: 'icons/text_success.png', properties: [['text', 'Operation successful'], ['textColor', 'collection.tc("color-success")', 'e']] }),
  shortcutXml({ id: 'text_warning', displayName: 'Text (Warning)', to: 'text', icon: 'icons/text_warning.png', properties: [['text', 'Please check this item'], ['textColor', 'collection.tc("color-warning")', 'e']] }),
  shortcutXml({ id: 'text_danger', displayName: 'Text (Danger)', to: 'text', icon: 'icons/text_danger.png', properties: [['text', 'Something went wrong'], ['textColor', 'collection.tc("color-danger")', 'e']] }),
  shortcutXml({ id: 'text_disabled', displayName: 'Text (Disabled)', to: 'text', icon: 'icons/text_disabled.png', properties: [['text', 'Disabled text'], ['textColor', 'collection.tc("text-color-placeholder")', 'e']] }),

  shortcutXml({ id: 'divider_with_title', displayName: 'Divider (With Title)', to: 'divider', icon: 'icons/divider_with_title.png', properties: [['title', 'Section title'], ['box', 'new Dimension(280, 24)', 'e']] }),
  shortcutXml({ id: 'divider_dashed', displayName: 'Divider (Dashed)', to: 'divider', icon: 'icons/divider_dashed.png', properties: [['lineStyle', 'dashed']] }),
  shortcutXml({ id: 'divider_vertical', displayName: 'Divider (Vertical)', to: 'divider', icon: 'icons/divider_vertical.png', properties: [['orientation', 'vertical'], ['box', 'new Dimension(16, 24)', 'e']] }),
  shortcutXml({ id: 'divider_title_left', displayName: 'Divider (Title Left)', to: 'divider', icon: 'icons/divider_title_left.png', properties: [['title', 'Section'], ['contentPosition', 'left']] }),
  shortcutXml({ id: 'divider_title_right', displayName: 'Divider (Title Right)', to: 'divider', icon: 'icons/divider_title_right.png', properties: [['title', 'Section'], ['contentPosition', 'right']] }),

  shortcutXml({ id: 'surface_popper', displayName: 'Surface (Popper)', to: 'surface', icon: 'icons/surface_popper.png', properties: [['box', 'new Dimension(260, 148)', 'e'], ['strokeColor', 'collection.tc("border-color-lighter")', 'e'], ['shadow', '0 0 12px rgba(0,0,0,0.12)']] }),
  shortcutXml({ id: 'surface_backdrop', displayName: 'Surface (Modal Mask)', to: 'surface', icon: 'icons/surface_backdrop.png', properties: [['box', 'new Dimension(520, 320)', 'e'], ['radius', '0'], ['strokeWidth', '0'], ['fillColor', 'collection.tc("overlay-color-lighter")', 'e'], ['strokeColor', 'collection.tc("transparent")', 'e'], ['shadow', 'none']] }),
  shortcutXml({ id: 'surface_page', displayName: 'Surface (Page)', to: 'surface', icon: 'icons/surface_page.png', properties: [['box', 'new Dimension(520, 320)', 'e'], ['radius', '0'], ['strokeWidth', '0'], ['fillColor', 'collection.tc("bg-color-page")', 'e'], ['strokeColor', 'collection.tc("transparent")', 'e'], ['shadow', 'none']] }),
];
