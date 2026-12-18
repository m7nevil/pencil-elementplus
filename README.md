# Element Plus Stencil Collection for Pencil

[简体中文](#zh-cn) · [English](#en) · [All shortcut IDs](#shortcut-ids)

---

<a id="zh-cn"></a>

## 简体中文

### 1. 项目概览

这是一个面向 **Pencil** 的社区自定义 stencil 集合，依据 **Element Plus 官方源码、官方设计变量和官方图标包** 构建，而不是根据截图手工临摹。

> 本项目是社区项目，不是 Element Plus 官方仓库，也不代表 Element Plus 或 Evolus。

| 项目 | 内容 |
|---|---|
| Pencil 集合 ID | `community.pencil.elementplus` |
| 面板显示名称 | **Element Plus** |
| 集合版本 | `1.0.0` |
| Element Plus 基线 | `2.14.10` |
| 图标基线 | `@element-plus/icons-vue@2.3.2` |
| 项目许可证 | MIT |
| 可编辑组件 | 29 个 |
| 命名预设（Shortcut） | 196 个 |
| 面板条目 | 225 个（29 Shapes + 196 Shortcuts） |
| 官方 SVG 图标 | 292 个 |
| 提取的 `--el-*` 根变量 | 154 个 |

集合内容：

- **基础**：Icon、Text、Divider、Surface
- **表单控件**：Button、Input、Select、Checkbox、Radio、Switch、Link、Form
- **数据展示**：Table、Tag、Tabs、Steps、Pagination、Progress、Badge、Avatar、Breadcrumb
- **反馈与组合**：Alert、Card、Dialog、Menu、Message、Notification、Empty、Result

每个组件都是一个独立的 Pencil Shape，可在属性面板中直接编辑。常用类型、尺寸、状态和结构变体均提供 Shortcut 预设；Icon Shape 以及 Input、Button、Tag、Link 等组件的图标使用官方 `collection://vectors/*.svg` 资源。

### 2. 仓库内交付物

| 路径 | 用途 |
|---|---|
| [`dist/community.pencil.elementplus/`](dist/community.pencil.elementplus) | 可直接加载到 Pencil 的开发者集合 |
| [`release/community.pencil.elementplus-1.0.0.zip`](release/community.pencil.elementplus-1.0.0.zip) | 可分发的 stencil 发布包 |
| [`examples/element-plus-showcase.epgz`](examples/element-plus-showcase.epgz) | 四页 Pencil 示例项目 |
| [`docs/previews/`](docs/previews) | 从 Pencil 导出的四张高分辨率预览图 |
| [`docs/UPSTREAM.md`](docs/UPSTREAM.md) | 上游源码范围、哈希和色阶规则 |
| [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) | 第三方许可说明 |
| [`src/`](src) | 可维护的渲染器、组件定义和设计变量数据 |
| [`scripts/`](scripts) | 变量提取、图标导入、构建、缩略图渲染、校验和导出脚本 |

发布包校验值：

```text
SHA-256  release/community.pencil.elementplus-1.0.0.zip
9ca234a56cbe8493db52063ec8cf19a3c39bcbe142453aa937bbcb5e8cebf74b

SHA-256  examples/element-plus-showcase.epgz
cd458cb3499f8a6067e1c9cb809ce87b0e707b442f7c9ae122bc8057d717b495
```

### 3. 安装、升级与卸载

#### 使用发布包

1. 下载 [`release/community.pencil.elementplus-1.0.0.zip`](release/community.pencil.elementplus-1.0.0.zip)。
2. 解压后应得到 `community.pencil.elementplus/Definition.xml`。
3. 在 Pencil 的 **Developer Collections / 开发者集合** 设置中添加该集合目录。
4. 如果当前 Pencil 版本使用“批处理目录”设置，则选择包含 `community.pencil.elementplus` 的父目录。
5. 重新加载开发者集合；左侧集合列表中出现 **Element Plus** 即安装成功。

#### 直接从仓库加载

仓库中的 `dist/community.pencil.elementplus` 已构建完成，无需先运行构建脚本。将 Pencil 的开发者集合位置指向以下任一路径即可：

```text
<repo>/dist/community.pencil.elementplus
<repo>/dist                    # 作为批处理目录
```

#### 验证安装

- 集合 ID 应为 `community.pencil.elementplus`。
- 集合显示名称应为 `Element Plus`。
- 基础组件 29 个，命名预设 196 个。
- 面板总条目为 225 个。
- 可打开 [`examples/element-plus-showcase.epgz`](examples/element-plus-showcase.epgz) 查看全部四页。

#### 升级与卸载

- 升级：用新版本目录替换 `community.pencil.elementplus`，然后在 Pencil 中重新加载开发者集合。
- 卸载：从 Pencil 的开发者集合/批处理目录设置中移除该路径。已放置到 Pencil 文档中的 Shape 会保留为普通矢量内容，但重新编辑属性时需要重新安装集合。

### 4. 示例项目与预览

示例项目包含四页，覆盖全部 29 个组件和主要预设：

1. **01 Design Variables & Controls**：色板、Button、Tag、Input、Select、Checkbox、Radio、Switch、Form。
2. **02 Data Display & Navigation**：Table、Card、Tabs、Menu、Breadcrumb、Pagination、Progress。
3. **03 Feedback & Composition**：Alert、Message、Notification、Dialog + Modal Mask、Steps、Progress、Result、Empty。
4. **04 Theme Overrides · Collection Settings**：演示 `primaryColor = #7C3AED`、`borderRadius = 8` 时的动态色阶与控件外观。

![Design variables and controls](docs/previews/01-design-variables-and-controls.png)

![Data display and navigation](docs/previews/02-data-display-and-navigation.png)

![Feedback and composition](docs/previews/03-feedback-and-composition.png)

![Theme overrides](docs/previews/04-theme-overrides.png)

### 5. 组件参考

表中的尺寸是默认盒模型；组件可继续在 Pencil 中缩放，文本、状态和结构由属性控制。

#### 基础组件

| Shape ID | 默认尺寸 | 关键属性 | 预设数 |
|---|---:|---|---:|
| `icon` | 18 × 18 | `icon`、`iconColor` | 6 |
| `text` | 280 × 22 | `text`、`align`、`textFont`、`textColor`、可选填充/边框 | 9 |
| `divider` | 280 × 24 | `orientation`、`title`、`contentPosition`、`lineStyle`、`lineColor` | 5 |
| `surface` | 320 × 200 | `radius`、`strokeWidth`、`fillColor`、`strokeColor`、`shadow` | 3 |

#### 表单与操作组件

| Shape ID | 默认尺寸 | 关键属性 | 预设数 |
|---|---:|---|---:|
| `button` | 108 × 32 | `size`、`type`、`appearance`、`round`、`circle`、`dashed`、`state`、`disabled`、`loading`、`focusVisible`、`label`、`leadingIcon`、`trailingIcon`、`paddingX`、`gap`、`iconSize` | 17 |
| `input` | 240 × 32 | `size`、`mode=text/textarea/number`、`state`、`value`、`placeholder`、`clearable`、`showPassword`、`showWordLimit`、`maxLength`、`prefixIcon`、`suffixIcon` | 13 |
| `select` | 240 × 32 | `size`、`mode=single/multiple`、`state`、`open`、`clearable`、`value`、`placeholder`、`options` | 7 |
| `checkbox` | 112 × 32 | `size`、`mode=checkbox/button`、`checked`、`indeterminate`、`disabled`、`bordered`、`label` | 8 |
| `radio` | 104 × 32 | `size`、`mode=radio/button`、`checked`、`disabled`、`bordered`、`label` | 7 |
| `switch` | 40 × 20 | `size`、`checked`、`disabled`、`activeText`、`inactiveText` | 5 |
| `link` | 80 × 20 | `type`、`underline`、`disabled`、`label`、`leadingIcon` | 8 |
| `form` | 420 × 150 | `size`、`labelPosition`、`labelWidth`、`fields`、`selectOptions` | 5 |

#### 数据展示组件

| Shape ID | 默认尺寸 | 关键属性 | 预设数 |
|---|---:|---|---:|
| `table` | 680 × 200 | `size`、`bordered`、`striped`、`showSelection`、`selectedRows`、`currentRow`、`hoverRow`、`sortColumn`、`sortDirection`、`columns`、`rows`、`columnWidths`、`columnAlign`、`emptyText` | 9 |
| `tag` | 64 × 24 | `size`、`type`、`effect=light/plain/dark`、`round`、`closable`、`label`、`leadingIcon` | 12 |
| `tabs` | 480 × 132 | `type=line/card/border-card`、`active`、`stretch`、`tabs`、`disabledTabs`、`closable`、`showContent`、`content` | 6 |
| `steps` | 720 × 86 | `direction`、`active`、`center`、`finishStatus`、`currentStatus`、`items` | 5 |
| `pagination` | 640 × 32 | `size`、`background`、`simple`、`total`、`pageSize`、`currentPage`、`pagerCount`、`showTotal`、`showSizes`、`showJumper` | 8 |
| `progress` | 360 × 22 | `type=line/circle/dashboard`、`percent`、`strokeWidth`、`status`、`showText`、`textInside`、`striped` | 10 |
| `badge` | 28 × 18 | `value`、`max`、`isDot`、`hidden`、`showZero`、`type` | 6 |
| `avatar` | 40 × 40 | `shape`、`label`、`useIcon`、`backgroundColor`、`textColor` | 5 |
| `breadcrumb` | 280 × 24 | `items`、`separator` | 2 |

#### 反馈与组合组件

| Shape ID | 默认尺寸 | 关键属性 | 预设数 |
|---|---:|---|---:|
| `alert` | 380 × 40 | `type`、`effect`、`showIcon`、`closable`、`center`、`title`、`description` | 8 |
| `card` | 360 × 120 | `showHeader`、`showFooter`、`shadow`、`fillColor`、`header`、`extra`、`body`、`footer`、`headerFont`、`bodyFont` | 5 |
| `dialog` | 520 × 164 | `footerAlign`、`showClose`、`showFooter`、`confirmType`、`title`、`body`、`cancelText`、`confirmText` | 5 |
| `menu` | 240 × 324 | `mode`、`collapse`、`showBorder`、`background`、`items` | 5 |
| `message` | 260 × 36 | `type`、`plain`、`showIcon`、`showClose`、`message` | 7 |
| `notification` | 330 × 82 | `type`、`showClose`、`title`、`message` | 5 |
| `empty` | 280 × 277 | `description` | 1 |
| `result` | 400 × 260 | `iconType`、`showExtra`、`extraType`、`title`、`subtitle`、`backText`、`extraText` | 4 |

完整的 196 个预设 ID 见 [`dist/community.pencil.elementplus/manifest.json`](dist/community.pencil.elementplus/manifest.json) 或 README 末尾的 [Shortcut ID 列表](#shortcut-ids)。

### 6. 在 Pencil 中使用

#### 画布操作

- 从左侧 **Element Plus** 集合拖入基础组件或任意预设。
- 选中 Shape 后，在右侧属性面板修改文本、状态和尺寸。
- 可用 Actions 包括：`Fit Width to Label`、`Fit Height to Content`、`Remove Icons` 以及各状态切换。
- Button、Input、Select、Table 等组件的 `state` 用于静态稿中的 hover / focus / error / disabled 展示，不执行真实网络或交互逻辑。
- Icon Shape 可通过 `Select Element Plus Icon…` 从 292 个官方图标中选择并重新着色。

#### 通过 Pencil MCP 插入

```json
{
  "elements": [
    {
      "type": "community.pencil.elementplus:button",
      "style": "@community.pencil.elementplus/button_plain_primary",
      "x": 48,
      "y": 48,
      "properties": {
        "label": "Save changes"
      }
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

使用 `get_shape_definition` / `list_shape_definitions` 时，将 `collectionId` 设为 `community.pencil.elementplus`。预设样式使用 `@community.pencil.elementplus/<shortcut_id>`；也可以传数组叠加样式，后写的样式优先。

#### 复合组件文本协议

**Table**

```text
columns = 项目名称|状态|得分
rows =
河东片区路灯能源托管项目|[tag:success]|92
珠山区污水厂网一体化方案|[tag:warning]|86
columnWidths = auto,110,90
columnAlign = left,center,right
```

- `columns` 用 `|` 分隔。
- `rows` 每行一条记录，单元格用 `|` 分隔。
- `[tag:primary]`、`[tag:success]`、`[tag:info]`、`[tag:warning]`、`[tag:danger]` 会渲染为 Tag。
- `columnWidths` 支持 `auto` 或像素值；`columnAlign` 支持 `left` / `center` / `right`。
- `currentRow`、`hoverRow`、`sortColumn`、`selectedRows` 均使用从 1 开始的行/列序号。

**Form**

```text
姓名|text|张三|请输入姓名|required
邮箱|text|zhang@example.com|name@example.com|required,error|请输入有效邮箱
角色|select|管理员|||请选择角色
备注|textarea|请输入补充说明|||
启用|switch|true|||
```

每行格式为 `label|kind|value|placeholder|flags|error`：

- `kind`：`text`、`password`、`select`、`textarea`、`number`、`switch`
- `flags`：逗号分隔的 `required`、`disabled`、`error`
- `selectOptions` 决定 `select` 字段的候选项，每行一个
- `labelPosition`：`right`（默认）、`left`、`top`

**Steps**

```text
Account|Create profile
Verify|Confirm identity
Review|Check details
Done|All set
```

每行 `Title|Description`；`active` 从 1 开始。`finishStatus` 支持 `finish` / `success`，`currentStatus` 支持 `process` / `error` / `success`。

**Menu**

```text
* Overview|House
+ Projects|Folder
    Dashboard|Odometer
    Reports|DataAnalysis
  Team|User
```

- 每行 `Label|IconName`，`IconName` 使用官方图标的 kebab-case 名称。
- 前缀 `*`：active；`-`：disabled；`>`：折叠的子菜单；`+`：展开的子菜单。
- 每两个前导空格表示一级缩进。

**Select**

```text
Option 1
* Option 2
Option 3
~ Option 4 (disabled)
```

每个非空行是一个选项；`*` 表示选中，`~` 表示禁用，`>` 表示 hover 状态。

### 7. 设计变量与主题覆盖

#### 官方来源

| 上游包 | 版本 | 许可证 | npm tarball SHA-256 |
|---|---:|---|---|
| `element-plus` | `2.14.10` | MIT | `f7c430dd38ecc3bdedf07e677843549c0917f99686a03ae23880ec978946e9d3` |
| `@element-plus/icons-vue` | `2.3.2` | MIT | `7a9f77393372226882c396ac57fff4558e8ff50eeec1895320a1b174c4e6ffc0` |

提取自官方 `theme-chalk/index.css` 和 `theme-chalk/src/common/var.scss` 的核心数据：

- `src/tokens.generated.json`：154 个已解析的 `--el-*` 根变量、SCSS 片段和源文件 SHA-256。
- `src/icons.generated.json`：292 个官方 SVG 图标及图标名称映射。
- `dist/community.pencil.elementplus/vectors/`：可直接用于 `collection://vectors/<name>.svg` 的官方 SVG 文件。

关键几何变量：

| 组件 | 官方尺寸与样式 |
|---|---|
| 全局 | 大 `40` / 默认 `32` / 小 `24`；圆角 `4`；小圆角 `2`；round 圆角 `20` |
| Button | 水平内边距 `20 / 16 / 12`；垂直 `13 / 9 / 6`；字重 `500`；默认字高 `14` |
| Input | 水平内边距 `16 / 12 / 8`；默认字高 `14`；Textarea 内边距 `5px 11px`，行高 `1.5` |
| Select | wrapper padding `8px 16px / 4px 12px / 2px 8px`；下拉项高 `34px`；下拉列表纵向 padding `6px` |
| Tag | 高 `32 / 24 / 20`；横向 padding `12 / 10 / 8`；默认字高 `12`；round 为全圆角 |
| Card | padding `20px`；边框 `1px #E4E7ED`；圆角 `4px` |
| Tabs | header `40px`；item padding `0 20px`；active bar `2px`；内容上间距 `15px` |
| Table | 行高 `48 / 40 / 32`；单元格水平 padding `16 / 12 / 8`；文本行高 `23px` |
| Menu | 一级行高 `56px`；子项 `50px`；水平模式 `60px`；水平子项 `36px` |
| Dialog | padding `16px`；标题 `18px / 24px`；footer 上间距 `16px`；圆角 `4px` |
| Pagination | 按钮 `40 / 32 / 24`；分隔间距 `16px`；背景模式按钮间距 `8px` |
| Progress | 线轨高度 `6px`；圆角 `100px`；状态色随 semantic status |

#### Collection Settings

| 设置 | 默认值 | 作用 |
|---|---|---|
| `primaryColor` | `#409EFF` | Primary 及其 light/dark 派生色 |
| `successColor` | `#67C23A` | Success 及其派生色 |
| `warningColor` | `#E6A23C` | Warning 及其派生色 |
| `dangerColor` | `#F56C6C` | Danger / Error 及其派生色 |
| `infoColor` | `#909399` | Info 及其派生色 |
| `borderRadius` | `4` | 基础圆角；小尺寸按钮为 `base - 1` |
| `defaultFont` | `Inter 14px` | 画布 UI 字体与缩放基准 |

色阶与官方 `getColorMixLevel()` 一致：

```text
light-3 = mix(base, white, 30%)
light-5 = mix(base, white, 50%)
light-7 = mix(base, white, 70%)
light-8 = mix(base, white, 80%)
light-9 = mix(base, white, 90%)
dark-2  = mix(base, black, 20%)
```

RGB 每个通道四舍五入到整数，与 Sass `roundColor()` 一致。例如将 `primaryColor` 改为 `#7C3AED` 后，`light-3` 为 `#A375F2`，`dark-2` 为 `#632EBE`。

通过 Pencil MCP 临时覆盖主题：

```json
{
  "collectionId": "community.pencil.elementplus",
  "values": {
    "primaryColor": "#7C3AEDFF",
    "borderRadius": "8"
  }
}
```

主题设置只影响**之后新放置**的 Shape；已有 Shape 保持插入时的外观。恢复默认值使用 Collection Settings 的 Reset，或通过 MCP 将 `primaryColor`、`borderRadius` 等名称放入 `reset`。

### 8. 构建、校验与发布

环境要求：Node.js 20 或更高版本；重新渲染面板图标时需本机 Chrome/Chromium，可通过 `CHROME_PATH` 指定。

```bash
npm install

# 只重新生成 Definition.xml、manifest 与字体
npm run build

# 重新渲染 225 个 48×48 图标和 720×3116 面板总览
npm run icons

# 运行全部 267 项校验
npm run validate

# 从官方 npm 包重新提取变量/图标，再构建、渲染并校验
npm run build:all
```

`npm run build:all` 的顺序是：

1. `extract-tokens.mjs`：从 `node_modules/element-plus` 提取根变量与源文件哈希。
2. `extract-icons.mjs`：从 `node_modules/@element-plus/icons-vue` 生成 292 个 SVG。
3. `build.mjs`：将变量、图标、运行时、29 个 Shape、196 个 Shortcut 写入 `Definition.xml`。
4. `render-icons.mjs`：用无界面 Chrome 生成 Pencil 面板缩略图和总览图。
5. `validate.mjs`：校验 XML、资源、计数、示例归档和核心运行时行为。

校验覆盖：

- `Definition.xml` 的 XML 合法性和唯一 ID；
- 29 个必需 Shape、196 个 Shortcut 的目标完整性；
- 225 个 48×48 PNG、720×3116 总览图、292 个 SVG；
- 四张展示预览、含嵌入 Inter 字体的四页 `.epgz`；
- 默认与自定义主题色阶、圆角设置；
- Element Plus 分页窗口算法、Button/Table 尺寸、Steps/Form/Menu/Badge 文本解析。

`src/runtime.js` 是可在 Pencil 内执行的纯 JavaScript 渲染运行时，不依赖外部网络或 npm 运行时包。`scripts/export_showcase_epgz.mjs` 可从正在运行且开启本地 MCP 的 Pencil 文档导出 `.epgz`。

### 9. 许可证

本项目采用 **MIT License**，见根目录 [`LICENSE`](LICENSE)。

- 项目自有代码、构建脚本和 stencil 定义：**MIT**。
- Element Plus 源码变量与设计数据：遵循上游 **MIT**，并保留上游声明。
- `@element-plus/icons-vue` 图标：**MIT**，许可文本随包保存于 `dist/community.pencil.elementplus/vectors/LICENSE`。
- Inter 字体：遵循 **SIL Open Font License 1.1**，许可文本保存于 `dist/community.pencil.elementplus/fonts/Inter/LICENSE.txt`；字体不能按项目 MIT 重新授权。
- 完整第三方说明见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。

---

<a id="en"></a>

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

## Shortcut IDs / 预设 ID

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
