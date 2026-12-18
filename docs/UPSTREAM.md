# Upstream source baseline

This collection is generated from official npm distributions, not from screenshots or hand-sampled colours.

## Packages

| Package | Version | License | npm tarball SHA-256 |
|---|---:|---|---|
| `element-plus` | 2.14.10 | MIT | `f7c430dd38ecc3bdedf07e677843549c0917f99686a03ae23880ec978946e9d3` |
| `@element-plus/icons-vue` | 2.3.2 | MIT | `7a9f77393372226882c396ac57fff4558e8ff50eeec1895320a1b174c4e6ffc0` |

Official project: <https://github.com/element-plus/element-plus> · <https://element-plus.org>

## Files used

| File | Purpose | SHA-256 |
|---|---|---|
| `element-plus/theme-chalk/index.css` | Extract all root `--el-*` design variables | `9800b4ddab73d9b972ea27abdde6cf3f9bca6029a6d551076fb42bde8317f10b` |
| `element-plus/theme-chalk/src/common/var.scss` | Colours, typography, component sizes, radius, disabled states, component variable maps | `8b8529da5b803adebd304454a67e8e8645b5d2812398bb8df1b73951b64c3421` |
| `element-plus/theme-chalk/src/mixins/function.scss` | `getColorMixLevel()` shade formula | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/button.scss`, `mixins/_button.scss` | Button heights, padding, type/plain/text/link/dashed/round/disabled states | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/input.scss`, `input-number.scss` | Input, Textarea and InputNumber geometry and states | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/select.scss`, `select-dropdown.scss`, `option.scss` | Select trigger, tags, dropdown rows and selected check | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/form.scss`, `form-item.scss` | Form label layout, margins, errors and required asterisk | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/table.scss` | Row heights, header/cell typography, hover/current/striped colours | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/tag.scss` | Tag height, padding, radius, light/plain/dark effects | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/alert.scss` | Alert padding, radius, icon sizes, type/effect palette | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/card.scss` | Card border, radius, 20px padding, header/body/footer | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/tabs.scss` | 40px header, 2px active bar, line/card/border-card variants | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/step.scss`, `steps.scss` | Step icons, connector, statuses, horizontal/vertical layout | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/pagination.scss` + compiled `pager.vue` | Button sizes, background mode, exact pager window algorithm | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/dialog.scss` | Dialog padding, title/body/footer spacing, radius and shadow | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/menu.scss`, `menu-item.scss` | 56px / 50px rows, 60px horizontal menu, indentation and active states | from `element-plus@2.14.10` |
| `element-plus/theme-chalk/src/progress.scss` | 6px line track, 100px radius, text and status states | from `element-plus@2.14.10` |
| `@element-plus/icons-vue/dist/index.js` | Imported 292 SVG paths and viewBox `0 0 1024 1024` | `2.3.2` |

## Extracted root variables

`src/tokens.generated.json` contains 154 resolved CSS variables from the first `:root` block. Representative values:

| Token | Value |
|---|---|
| `--el-color-primary` | `#409eff` |
| `--el-color-success` | `#67c23a` |
| `--el-color-warning` | `#e6a23c` |
| `--el-color-danger` / `--el-color-error` | `#f56c6c` |
| `--el-color-info` | `#909399` |
| `--el-text-color-primary` | `#303133` |
| `--el-text-color-regular` | `#606266` |
| `--el-text-color-secondary` | `#909399` |
| `--el-text-color-placeholder` | `#a8abb2` |
| `--el-border-color` | `#dcdfe6` |
| `--el-border-color-light` | `#e4e7ed` |
| `--el-border-color-lighter` | `#ebeef5` |
| `--el-fill-color-light` | `#f5f7fa` |
| `--el-border-radius-base` | `4px` |
| `--el-component-size-large` / default / small | `40px` / `32px` / `24px` |
| `--el-box-shadow` | `0px 12px 32px 4px #0000000a, 0px 8px 20px #00000014` |
| `--el-box-shadow-light` | `0px 0px 12px #0000001f` |

## Shade derivation

Element Plus SCSS:

```scss
@function getColorMixLevel($base-color, $number, $mix-color) {
  @return roundColor(color.mix($mix-color, $base-color, $number * 10%));
}
```

The Pencil runtime mirrors this for `primary`, `success`, `warning`, `danger`, `info`:

- `light-3`: base 70% + white 30%
- `light-5`: base 50% + white 50%
- `light-7`: base 30% + white 70%
- `light-8`: base 20% + white 80%
- `light-9`: base 10% + white 90%
- `dark-2`: base 80% + black 20%

All RGB channels are rounded to the nearest integer, matching Sass `roundColor()`.

## Typography

The original `--el-font-family` stack is stored in the theme metadata. Pencil needs an embeddable family for deterministic export, so the collection embeds Inter (SIL OFL 1.1) at 400/500/600/700 and uses 14px as the `defaultFont` UI scale. Chinese and other CJK glyphs fall back to the system font.

