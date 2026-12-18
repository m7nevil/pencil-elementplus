# Element Plus Stencil Collection for Pencil

[简体中文](README.md) · [English](README.en.md) · [Shortcut IDs](#shortcut-ids)

---

## English

### 1. Overview

This is a community-built custom stencil collection for **Pencil**, generated from the **official Element Plus source, design variables and icon package** rather than traced from screenshots.

> This is a community project. It is not an official Element Plus repository and does not represent Element Plus or Evolus.

| Item | Value |
|---|---|
| Pencil collection ID | `community.pencil.elementplus` |
| Palette display name | **Element Plus** |
| Collection version | `1.0.0` |
| Element Plus baseline | `2.14.10` |
| Icon baseline | `@element-plus/icons-vue@2.3.2` |
| Project license | MIT |
| Editable components | 29 |
| Named presets (Shortcuts) | 196 |
| Palette entries | 225 (29 Shapes + 196 Shortcuts) |
| Official SVG icons | 292 |
| Extracted root `--el-*` variables | 154 |

Collection groups:

- **Foundations**: Icon, Text, Divider, Surface
- **Form controls**: Button, Input, Select, Checkbox, Radio, Switch, Link, Form
- **Data display**: Table, Tag, Tabs, Steps, Pagination, Progress, Badge, Avatar, Breadcrumb
- **Feedback & composition**: Alert, Card, Dialog, Menu, Message, Notification, Empty, Result

Every component is a standalone Pencil Shape with editable properties. Common types, sizes, states and structural variants are exposed as Shortcut presets. Icon resources use official SVGs through `collection://vectors/*.svg`.

### 2. Repository contents

| Path | Purpose |
|---|---|
| [`dist/community.pencil.elementplus/`](dist/community.pencil.elementplus) | Ready-to-load developer collection for Pencil |
| [`release/community.pencil.elementplus-1.0.0.zip`](release/community.pencil.elementplus-1.0.0.zip) | Distributable stencil package |
| [`examples/element-plus-showcase.epgz`](examples/element-plus-showcase.epgz) | Four-page Pencil showcase project |
| [`docs/previews/`](docs/previews) | Four high-resolution previews exported from Pencil |
| [`docs/UPSTREAM.md`](docs/UPSTREAM.md) | Upstream source scope, hashes and shade rules |
| [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) | Third-party license notices |
| [`src/`](src) | Maintainable runtime, component definitions and design-token data |
| [`scripts/`](scripts) | Extraction, icon import, build, thumbnail rendering, validation and export scripts |

### 3. Install, update and remove

#### From the release package

1. Download [`release/community.pencil.elementplus-1.0.0.zip`](release/community.pencil.elementplus-1.0.0.zip).
2. Extract it; the archive contains `community.pencil.elementplus/Definition.xml`.
3. Add the collection folder in Pencil's **Developer Collections** settings.
4. If your Pencil build uses a batch directory, select the parent directory that contains `community.pencil.elementplus`.
5. Reload developer collections. **Element Plus** should appear in the left Shapes palette.

#### From the repository

The checked-in `dist/community.pencil.elementplus` is already built. Point Pencil at either:

```text
<repo>/dist/community.pencil.elementplus
<repo>/dist                    # as a batch directory
```

#### Verify

- Collection ID: `community.pencil.elementplus`
- Display name: `Element Plus`
- 29 base shapes and 196 named presets
- 225 palette entries in total
- Open [`examples/element-plus-showcase.epgz`](examples/element-plus-showcase.epgz) to inspect all four pages.

#### Update / remove

- Update: replace `community.pencil.elementplus` with the new build and reload developer collections.
- Remove: delete the path from Pencil's developer collection/batch settings. Shapes already placed in documents remain normal vector content, but editing their stencil properties again requires reinstalling the collection.

### 4. Showcase and previews

The showcase project contains four pages:

1. **01 Design Variables & Controls** — tokens, Button, Tag, Input, Select, Checkbox, Radio, Switch and Form.
2. **02 Data Display & Navigation** — Table, Card, Tabs, Menu, Breadcrumb, Pagination and Progress.
3. **03 Feedback & Composition** — Alert, Message, Notification, Dialog + modal mask, Steps, Progress, Result and Empty.
4. **04 Theme Overrides · Collection Settings** — `primaryColor = #7C3AED` and `borderRadius = 8` with derived shades.

### 5. Component reference

Listed boxes are defaults. Shapes remain resizable in Pencil; content, state and structure are controlled by properties.

#### Foundations

| Shape ID | Default box | Main properties | Presets |
|---|---:|---|---:|
| `icon` | 18 × 18 | `icon`, `iconColor` | 6 |
| `text` | 280 × 22 | `text`, `align`, `textFont`, `textColor`, optional fill/stroke | 9 |
| `divider` | 280 × 24 | `orientation`, `title`, `contentPosition`, `lineStyle`, `lineColor` | 5 |
| `surface` | 320 × 200 | `radius`, `strokeWidth`, `fillColor`, `strokeColor`, `shadow` | 3 |

#### Form and action controls

| Shape ID | Default box | Main properties | Presets |
|---|---:|---|---:|
| `button` | 108 × 32 | `size`, `type`, `appearance`, `round`, `circle`, `dashed`, `state`, `disabled`, `loading`, `focusVisible`, `label`, `leadingIcon`, `trailingIcon`, `paddingX`, `gap`, `iconSize` | 17 |
| `input` | 240 × 32 | `size`, `mode=text/textarea/number`, `state`, `value`, `placeholder`, `clearable`, `showPassword`, `showWordLimit`, `maxLength`, `prefixIcon`, `suffixIcon` | 13 |
| `select` | 240 × 32 | `size`, `mode=single/multiple`, `state`, `open`, `clearable`, `value`, `placeholder`, `options` | 7 |
| `checkbox` | 112 × 32 | `size`, `mode=checkbox/button`, `checked`, `indeterminate`, `disabled`, `bordered`, `label` | 8 |
| `radio` | 104 × 32 | `size`, `mode=radio/button`, `checked`, `disabled`, `bordered`, `label` | 7 |
| `switch` | 40 × 20 | `size`, `checked`, `disabled`, `activeText`, `inactiveText` | 5 |
| `link` | 80 × 20 | `type`, `underline`, `disabled`, `label`, `leadingIcon` | 8 |
| `form` | 420 × 150 | `size`, `labelPosition`, `labelWidth`, `fields`, `selectOptions` | 5 |

#### Data display

| Shape ID | Default box | Main properties | Presets |
|---|---:|---|---:|
| `table` | 680 × 200 | `size`, `bordered`, `striped`, `showSelection`, `selectedRows`, `currentRow`, `hoverRow`, `sortColumn`, `sortDirection`, `columns`, `rows`, `columnWidths`, `columnAlign`, `emptyText` | 9 |
| `tag` | 64 × 24 | `size`, `type`, `effect=light/plain/dark`, `round`, `closable`, `label`, `leadingIcon` | 12 |
| `tabs` | 480 × 132 | `type=line/card/border-card`, `active`, `stretch`, `tabs`, `disabledTabs`, `closable`, `showContent`, `content` | 6 |
| `steps` | 720 × 86 | `direction`, `active`, `center`, `finishStatus`, `currentStatus`, `items` | 5 |
| `pagination` | 640 × 32 | `size`, `background`, `simple`, `total`, `pageSize`, `currentPage`, `pagerCount`, `showTotal`, `showSizes`, `showJumper` | 8 |
| `progress` | 360 × 22 | `type=line/circle/dashboard`, `percent`, `strokeWidth`, `status`, `showText`, `textInside`, `striped` | 10 |
| `badge` | 28 × 18 | `value`, `max`, `isDot`, `hidden`, `showZero`, `type` | 6 |
| `avatar` | 40 × 40 | `shape`, `label`, `useIcon`, `backgroundColor`, `textColor` | 5 |
| `breadcrumb` | 280 × 24 | `items`, `separator` | 2 |

#### Feedback and composition

| Shape ID | Default box | Main properties | Presets |
|---|---:|---|---:|
| `alert` | 380 × 40 | `type`, `effect`, `showIcon`, `closable`, `center`, `title`, `description` | 8 |
| `card` | 360 × 120 | `showHeader`, `showFooter`, `shadow`, `fillColor`, `header`, `extra`, `body`, `footer`, `headerFont`, `bodyFont` | 5 |
| `dialog` | 520 × 164 | `footerAlign`, `showClose`, `showFooter`, `confirmType`, `title`, `body`, `cancelText`, `confirmText` | 5 |
| `menu` | 240 × 324 | `mode`, `collapse`, `showBorder`, `background`, `items` | 5 |
| `message` | 260 × 36 | `type`, `plain`, `showIcon`, `showClose`, `message` | 7 |
| `notification` | 330 × 82 | `type`, `showClose`, `title`, `message` | 5 |
| `empty` | 280 × 277 | `description` | 1 |
| `result` | 400 × 260 | `iconType`, `showExtra`, `extraType`, `title`, `subtitle`, `backText`, `extraText` | 4 |

The machine-readable manifest is [`dist/community.pencil.elementplus/manifest.json`](dist/community.pencil.elementplus/manifest.json). The full list of 196 shortcut IDs is also in [Shortcut IDs](#shortcut-ids).

### 6. Using the collection

#### In the Pencil UI

- Drag a base component or preset from **Element Plus** in the Shapes panel.
- Select a Shape and edit content, state and dimensions in the Properties panel.
- Available actions include `Fit Width to Label`, `Fit Height to Content`, `Remove Icons` and state toggles.
- `state` on Button, Input, Select and Table is a static design preview for hover/focus/error/disabled; it does not execute network or application logic.
- Open `Select Element Plus Icon…` on an Icon Shape to choose and recolor any of the 292 official icons.

#### Through Pencil MCP

```json
{
  "elements": [
    {
      "type": "community.pencil.elementplus:button",
      "style": "@community.pencil.elementplus/button_plain_primary",
      "x": 48,
      "y": 48,
      "properties": { "label": "Save changes" }
    },
    {
      "type": "community.pencil.elementplus:alert",
      "style": "@community.pencil.elementplus/alert_description",
      "x": 48,
      "y": 104,
      "properties": {
        "title": "Review complete",
        "description": "24 clauses checked; 2 need attention.",
        "box": "420,82"
      }
    }
  ]
}
```

Use `collectionId: "community.pencil.elementplus"` with `get_shape_definition` / `list_shape_definitions`. Named styles use `@community.pencil.elementplus/<shortcut_id>`. Style arrays are applied left to right; later styles win.

#### Composite text protocols

**Table**

```text
columns = Project|Status|Score
rows =
Street lighting energy project|[tag:success]|92
Wastewater integration plan|[tag:warning]|86
columnWidths = auto,110,90
columnAlign = left,center,right
```

- `columns` is pipe-separated.
- `rows` uses one record per line with pipe-separated cells.
- `[tag:primary]`, `[tag:success]`, `[tag:info]`, `[tag:warning]` and `[tag:danger]` render as Tags.
- `columnWidths` accepts `auto` or pixels; `columnAlign` accepts `left` / `center` / `right`.
- `currentRow`, `hoverRow`, `sortColumn` and `selectedRows` are 1-based.

**Form**

```text
Full name|text|Alex Morgan|Please enter your name|required
Email|text|alex@example.com|name@example.com|required,error|Enter a valid email
Role|select|Administrator|||Choose a role
Notes|textarea|Additional context|||
Enabled|switch|true|||
```

Each line is `label|kind|value|placeholder|flags|error`:

- `kind`: `text`, `password`, `select`, `textarea`, `number`, `switch`
- `flags`: comma-separated `required`, `disabled`, `error`
- `selectOptions` supplies select choices, one per line
- `labelPosition`: `right` (default), `left`, `top`

**Steps**

```text
Account|Create profile
Verify|Confirm identity
Review|Check details
Done|All set
```

Each line is `Title|Description`; `active` is 1-based. `finishStatus` accepts `finish` / `success`; `currentStatus` accepts `process` / `error` / `success`.

**Menu**

```text
* Overview|House
+ Projects|Folder
    Dashboard|Odometer
    Reports|DataAnalysis
  Team|User
```

- Each line is `Label|IconName`, using official kebab-case icon names.
- Prefixes: `*` active, `-` disabled, `>` collapsed submenu, `+` expanded submenu.
- Two leading spaces add one indentation level.

**Select**

```text
Option 1
* Option 2
Option 3
~ Option 4 (disabled)
```

Each non-empty line is an option; `*` selects, `~` disables and `>` marks hover.

### 7. Design variables and theming

#### Upstream packages

| Package | Version | License | npm tarball SHA-256 |
|---|---:|---|---|
| `element-plus` | `2.14.10` | MIT | `f7c430dd38ecc3bdedf07e677843549c0917f99686a03ae23880ec978946e9d3` |
| `@element-plus/icons-vue` | `2.3.2` | MIT | `7a9f77393372226882c396ac57fff4558e8ff50eeec1895320a1b174c4e6ffc0` |

Primary extracted data:

- `src/tokens.generated.json`: 154 resolved root `--el-*` variables, representative SCSS blocks and source hashes.
- `src/icons.generated.json`: 292 official icons and their name mappings.
- `dist/community.pencil.elementplus/vectors/`: official SVGs usable as `collection://vectors/<name>.svg`.

Key geometry:

| Component | Official geometry / style |
|---|---|
| Global | large `40` / default `32` / small `24`; radius `4`; small radius `2`; round radius `20` |
| Button | horizontal padding `20 / 16 / 12`; vertical `13 / 9 / 6`; weight `500`; default font `14` |
| Input | horizontal padding `16 / 12 / 8`; default font `14`; Textarea padding `5px 11px`, line-height `1.5` |
| Select | wrapper padding `8px 16px / 4px 12px / 2px 8px`; option height `34px`; dropdown vertical padding `6px` |
| Tag | heights `32 / 24 / 20`; padding `12 / 10 / 8`; default font `12`; round is fully rounded |
| Card | padding `20px`; border `1px #E4E7ED`; radius `4px` |
| Tabs | header `40px`; item padding `0 20px`; active bar `2px`; content gap `15px` |
| Table | row heights `48 / 40 / 32`; cell horizontal padding `16 / 12 / 8`; text line-height `23px` |
| Menu | top-level row `56px`; submenu row `50px`; horizontal mode `60px`; horizontal submenu `36px` |
| Dialog | padding `16px`; title `18px / 24px`; footer top gap `16px`; radius `4px` |
| Pagination | buttons `40 / 32 / 24`; section gap `16px`; background-mode button gap `8px` |
| Progress | line track `6px`; radius `100px`; semantic status colors |

#### Collection Settings

| Setting | Default | Effect |
|---|---|---|
| `primaryColor` | `#409EFF` | Primary and its derived light/dark shades |
| `successColor` | `#67C23A` | Success and derived shades |
| `warningColor` | `#E6A23C` | Warning and derived shades |
| `dangerColor` | `#F56C6C` | Danger / Error and derived shades |
| `infoColor` | `#909399` | Info and derived shades |
| `borderRadius` | `4` | Base radius; small buttons use `base - 1` |
| `defaultFont` | `Inter 14px` | Canvas UI face and size scale |

Shade derivation matches Element Plus `getColorMixLevel()`:

```text
light-3 = mix(base, white, 30%)
light-5 = mix(base, white, 50%)
light-7 = mix(base, white, 70%)
light-8 = mix(base, white, 80%)
light-9 = mix(base, white, 90%)
dark-2  = mix(base, black, 20%)
```

Each RGB channel is rounded to an integer, matching Sass `roundColor()`. With `primaryColor = #7C3AED`, `light-3` becomes `#A375F2` and `dark-2` becomes `#632EBE`.

Override the theme through Pencil MCP:

```json
{
  "collectionId": "community.pencil.elementplus",
  "values": {
    "primaryColor": "#7C3AEDFF",
    "borderRadius": "8"
  }
}
```

Settings apply to **newly placed** shapes only; existing shapes keep their inserted appearance. Reset values in Collection Settings, or pass setting names in MCP's `reset` array.

### 8. Build, validation and release

Requirements: Node.js 20+; Chrome or Chromium for palette thumbnail rendering. Specify a custom browser path with `CHROME_PATH`.

```bash
npm install
npm run build       # Definition.xml, manifest and fonts
npm run icons       # 225 48×48 icons + 720×3116 palette sheet
npm run validate    # 267 checks
npm run build:all   # extract upstream data, build, render, validate
```

`npm run build:all` runs:

1. `extract-tokens.mjs` from `node_modules/element-plus`.
2. `extract-icons.mjs` from `node_modules/@element-plus/icons-vue`.
3. `build.mjs` to emit variables, icons, runtime, 29 Shapes and 196 Shortcuts.
4. `render-icons.mjs` to render palette thumbnails and the layout sheet.
5. `validate.mjs` for XML, resources, counts, example archive and runtime behavior.

Validation includes:

- XML validity, unique shape/shortcut IDs and shortcut targets;
- 225 48×48 PNGs, the 720×3116 layout sheet and 292 SVGs;
- four showcase previews and the four-page `.epgz` with embedded Inter;
- default/custom color derivation and radius settings;
- Element Plus pagination window behavior, component dimensions and text parsers.

`src/runtime.js` is self-contained JavaScript executed by Pencil; it has no external runtime dependency. `scripts/export_showcase_epgz.mjs` can export the live document through Pencil's local MCP endpoint.

### 9. License

This project is licensed under the **MIT License**; see [`LICENSE`](LICENSE).

- Original project code, build scripts and stencil definitions: **MIT**.
- Element Plus variables and design data: upstream **MIT**, with notices preserved.
- `@element-plus/icons-vue`: **MIT**; the license is bundled at `dist/community.pencil.elementplus/vectors/LICENSE`.
- Inter font files: **SIL Open Font License 1.1**, bundled at `dist/community.pencil.elementplus/fonts/Inter/LICENSE.txt`; the fonts are not relicensed under MIT.
- Full notices: [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).


---

<a id="shortcut-ids"></a>

## Shortcut IDs

`@community.pencil.elementplus/<id>` · 196 entries

<details>
<summary>icon (6)</summary>

`icon_primary`, `icon_secondary`, `icon_success`, `icon_warning`, `icon_danger`, `icon_loading`
</details>

<details>
<summary>text (9)</summary>

`text_title`, `text_subtitle`, `text_body`, `text_caption`, `text_secondary`, `text_success`, `text_warning`, `text_danger`, `text_disabled`
</details>

<details>
<summary>divider (5)</summary>

`divider_with_title`, `divider_dashed`, `divider_vertical`, `divider_title_left`, `divider_title_right`
</details>

<details>
<summary>surface (3)</summary>

`surface_popper`, `surface_backdrop`, `surface_page`
</details>

<details>
<summary>button (17)</summary>

`button_primary`, `button_default`, `button_success`, `button_warning`, `button_danger`, `button_info`, `button_plain_primary`, `button_plain_danger`, `button_dashed`, `button_text`, `button_link`, `button_round`, `button_circle`, `button_large`, `button_small`, `button_disabled`, `button_loading`
</details>

<details>
<summary>input (13)</summary>

`input_search`, `input_password`, `input_clearable`, `input_focus`, `input_disabled`, `input_error`, `input_large`, `input_small`, `input_textarea`, `input_textarea_count`, `input_number`, `input_number_large`, `input_number_small`
</details>

<details>
<summary>select (7)</summary>

`select_clearable`, `select_focus`, `select_disabled`, `select_open`, `select_multiple`, `select_large`, `select_small`
</details>

<details>
<summary>checkbox (8)</summary>

`checkbox_checked`, `checkbox_indeterminate`, `checkbox_disabled`, `checkbox_bordered`, `checkbox_small`, `checkbox_large`, `checkbox_button`, `checkbox_button_checked`
</details>

<details>
<summary>radio (7)</summary>

`radio_checked`, `radio_disabled`, `radio_bordered`, `radio_button`, `radio_button_checked`, `radio_small`, `radio_large`
</details>

<details>
<summary>switch (5)</summary>

`switch_checked`, `switch_disabled`, `switch_large`, `switch_small`, `switch_text`
</details>

<details>
<summary>link (8)</summary>

`link_primary`, `link_default`, `link_success`, `link_warning`, `link_danger`, `link_info`, `link_underline`, `link_disabled`
</details>

<details>
<summary>form (5)</summary>

`form_label_top`, `form_label_left`, `form_error`, `form_large`, `form_small`
</details>

<details>
<summary>table (9)</summary>

`table_default`, `table_bordered`, `table_striped`, `table_small`, `table_large`, `table_selectable`, `table_current`, `table_sorted`, `table_empty`
</details>

<details>
<summary>tag (12)</summary>

`tag_primary`, `tag_success`, `tag_info`, `tag_warning`, `tag_danger`, `tag_plain`, `tag_dark`, `tag_round`, `tag_closable`, `tag_small`, `tag_large`, `tag_with_icon`
</details>

<details>
<summary>tabs (6)</summary>

`tabs_card`, `tabs_border_card`, `tabs_closable`, `tabs_stretch`, `tabs_disabled`, `tabs_no_content`
</details>

<details>
<summary>steps (5)</summary>

`steps_active_3`, `steps_success_finish`, `steps_error`, `steps_vertical`, `steps_centered`
</details>

<details>
<summary>pagination (8)</summary>

`pagination_default`, `pagination_background`, `pagination_total`, `pagination_sizes`, `pagination_jumper`, `pagination_simple`, `pagination_large`, `pagination_small`
</details>

<details>
<summary>progress (10)</summary>

`progress_success`, `progress_warning`, `progress_exception`, `progress_text_inside`, `progress_without_text`, `progress_striped`, `progress_circle`, `progress_circle_success`, `progress_circle_exception`, `progress_dashboard`
</details>

<details>
<summary>badge (6)</summary>

`badge_primary`, `badge_success`, `badge_info`, `badge_warning`, `badge_dot`, `badge_max`
</details>

<details>
<summary>avatar (5)</summary>

`avatar_square`, `avatar_small`, `avatar_large`, `avatar_icon`, `avatar_primary`
</details>

<details>
<summary>breadcrumb (2)</summary>

`breadcrumb_arrow`, `breadcrumb_short`
</details>

<details>
<summary>alert (8)</summary>

`alert_primary`, `alert_success`, `alert_warning`, `alert_error`, `alert_description`, `alert_dark`, `alert_closable`, `alert_without_icon`
</details>

<details>
<summary>card (5)</summary>

`card_default`, `card_footer`, `card_shadow`, `card_no_header`, `card_simple`
</details>

<details>
<summary>dialog (5)</summary>

`dialog_confirm`, `dialog_danger`, `dialog_no_footer`, `dialog_centered`, `dialog_long`
</details>

<details>
<summary>menu (5)</summary>

`menu_horizontal`, `menu_collapsed`, `menu_disabled`, `menu_submenu_open`, `menu_compact`
</details>

<details>
<summary>message (7)</summary>

`message_success`, `message_warning`, `message_error`, `message_primary`, `message_info`, `message_plain`, `message_closable`
</details>

<details>
<summary>notification (5)</summary>

`notification_success`, `notification_warning`, `notification_error`, `notification_primary`, `notification_no_close`
</details>

<details>
<summary>empty (1)</summary>

`empty_custom`
</details>

<details>
<summary>result (4)</summary>

`result_success`, `result_warning`, `result_error`, `result_extra`
</details>
