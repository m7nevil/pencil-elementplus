# community.pencil.elementplus

基于 **Element Plus 官方源码与设计变量** 制作的 Pencil 自定义 stencil 集合。组件外观、尺寸、圆角、状态色与色阶推导均以 `element-plus@2.14.10` 的 `theme-chalk` 源码为准，图标来自 `@element-plus/icons-vue@2.3.2`。

集合 ID：`community.pencil.elementplus`  
展示名称：**Element Plus**  
版本：`1.0.0`  
精简统计：**29 个可编辑组件 / 196 个命名预设 / 292 个官方 SVG 图标 / 225 个 Pencil 面板条目**

![Design variables and controls](docs/previews/01-design-variables-and-controls.png)

## 已包含的组件

| 分类 | 组件 |
|---|---|
| 基础 | Icon、Text、Divider、Surface |
| 表单控件 | Button、Input、Select、Checkbox、Radio、Switch、Link、Form |
| 数据展示 | Table、Tag、Tabs、Steps、Pagination、Progress、Badge、Avatar、Breadcrumb |
| 反馈与组合 | Alert、Card、Dialog、Menu、Message、Notification、Empty、Result |

每个组件都是一个独立的 Pencil Shape，内容可在属性面板中直接修改；常用类型、尺寸、状态与结构变体都以 Shortcut 预设提供。例如：

- Button：Primary / Default / Success / Warning / Danger / Info、Plain、Dashed、Text、Link、Round、Circle、Large / Small、Disabled、Loading
- Input：Search、Password、Clearable、Focus、Error、Disabled、Large / Small、Textarea、Word limit、InputNumber
- Select：Clearable、Focus、Disabled、Open dropdown、Multiple tags、Large / Small
- Form：右对齐 / 左对齐 / 顶部标签、错误态、Large / Small、Switch / Select / Textarea / InputNumber 字段
- Table：Bordered、Striped、Small / Large、Selection、Current row、Sorted column、Empty、单元格内嵌 Tag
- Tabs：Line、Card、Border card、Closable、Stretch、Disabled item、Header only
- Pagination：Background、Total、Page sizes、Jumper、Simple、Small / Large
- Dialog：Confirm、Danger、No footer、Centered footer、Long content
- Menu：Vertical / Sidebar、Horizontal、Collapsed rail、Disabled row、Expanded submenu
- Progress：Normal、Success、Warning、Exception、Text inside、No text、Striped、Circle、Dashboard

完整 ID 列表见 [`dist/community.pencil.elementplus/manifest.json`](dist/community.pencil.elementplus/manifest.json)。

## 安装到 Pencil

本仓库的 `dist/community.pencil.elementplus` 就是可直接加载的开发者 stencil 目录。当前环境已把本仓库的 `dist` 注册到 Pencil 的开发者集合配置中，集合会出现在左侧 **Shapes** 面板。

在新机器上：

1. 运行 `npm run build`（或直接使用仓库内已生成的 `dist`）。
2. 在 Pencil 中打开 **Developer Collections / 开发者集合** 设置。
3. 添加或选择 `dist/community.pencil.elementplus/Definition.xml` 所在的集合目录。
4. 重新加载开发者集合；名称 **Element Plus** 即安装完成。

也可以把整个 `dist` 目录作为 Pencil 的开发者 stencil 批处理目录：

```bash
# 在 Pencil 的开发者设置中注册；不同版本的入口名称可能略有差异
open -a Pencil
# Developer → Developer Collections → Add…
# 选择：<repo>/dist/community.pencil.elementplus
```

安装后可立即打开 [`examples/element-plus-showcase.epgz`](examples/element-plus-showcase.epgz) 查看四个展示页：

1. **Design Variables & Controls** — 色板、按钮、标签、输入框、选择器、表单控件
2. **Data Display & Navigation** — Table、Card、Tabs、Menu、Breadcrumb、Pagination、Progress
3. **Feedback & Composition** — Alert、Message、Notification、Dialog + modal mask、Steps、Result、Empty
4. **Theme Overrides** — 演示 `primaryColor = #7C3AED`、`borderRadius = 8` 后的自动色阶与控件外观

可直接分发的构建包位于 [`release/community.pencil.elementplus-1.0.0.zip`](release/community.pencil.elementplus-1.0.0.zip)，解压到 Pencil 的开发者 stencil 目录即可使用。

![Data display and navigation](docs/previews/02-data-display-and-navigation.png)

## 设计变量来源

构建基线：

- Element Plus `2.14.10`（MIT）
  - npm：`https://registry.npmjs.org/element-plus/-/element-plus-2.14.10.tgz`
  - SHA-256：`f7c430dd38ecc3bdedf07e677843549c0917f99686a03ae23880ec978946e9d3`
  - 关键源码：`theme-chalk/src/common/var.scss`、`theme-chalk/index.css` 及各组件 SCSS
- `@element-plus/icons-vue` `2.3.2`（MIT）
  - npm：`https://registry.npmjs.org/@element-plus/icons-vue/-/icons-vue-2.3.2.tgz`
  - SHA-256：`7a9f77393372226882c396ac57fff4558e8ff50eeec1895320a1b174c4e6ffc0`

`src/tokens.generated.json` 从官方 `theme-chalk/index.css` 的 `:root` 块提取了 **154 个** `--el-*` 变量，并记录上游文件的 SHA-256。详见 [`docs/UPSTREAM.md`](docs/UPSTREAM.md)。

### Collection Settings

| 设置 | 默认值 | 作用 |
|---|---|---|
| `primaryColor` | `#409EFF` | 主色及自动推导的 light-3/5/7/8/9、dark-2 |
| `successColor` | `#67C23A` | Success 语义色及色阶 |
| `warningColor` | `#E6A23C` | Warning 语义色及色阶 |
| `dangerColor` | `#F56C6C` | Danger / Error 语义色及色阶 |
| `infoColor` | `#909399` | Info 语义色及色阶 |
| `borderRadius` | `4` | 基础圆角；小尺寸控件会按官方规则减 1 |
| `defaultFont` | `Inter 14px` | 画布 UI 字号基准；所有组件按字号比例缩放 |

色阶算法与官方 `mixins/function.scss` 的 `getColorMixLevel` 一致：`light-N = mix(base, white, N/10)`，`dark-2 = mix(base, black, 0.2)`。修改 Collection Settings 后只影响新放置的 Shape，已有内容保持原样。

![Theme overrides](docs/previews/04-theme-overrides.png)

## 使用方式

### 在 Pencil 界面中使用

- 从左侧 **Element Plus** 集合拖入基础组件或任意命名预设。
- 选中 Shape 后在右侧属性面板编辑内容、尺寸、类型、状态等。
- 部分组件提供 Actions：`Fit Width to Label`、`Fit Height to Content`、Remove Icons、Toggle … 等。
- Icon 的 `icon` 属性可以打开 **Official Element Plus icons** 浏览器，从 292 个官方图标中选择；内部图标颜色随当前文本/状态色变化。

### 通过 Pencil MCP 插入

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

复合组件使用可读的文本协议：

- **Table**：`columns` 用 `|` 分隔；`rows` 每行一条记录、单元格用 `|` 分隔；`[tag:success]` 等占位符会渲染为 Tag。
- **Form**：`label|kind|value|placeholder|flags|error`，`kind = text / password / select / textarea / number / switch`；`flags` 支持 `required, disabled, error`。
- **Tabs / Breadcrumb**：用 `|` 或换行分隔条目。
- **Steps**：每行 `Title|Description`；`active` 从 1 开始。
- **Menu**：每行 `Label|IconName`；前缀 `*` 为 active、`-` 为 disabled、`>` 为折叠子菜单、`+` 为展开子菜单，两个空格缩进一级。
- **Select**：`options` 每行一项；前缀 `*` 为选中、`~` 为禁用、`>` 为 hover。

## 源码结构

```text
.
├── dist/community.pencil.elementplus/       # 可直接安装的 Pencil 集合
│   ├── Definition.xml                    # 29 Shapes + 196 Shortcuts + 运行时
│   ├── Layout.xhtml / layout_image.png   # 左侧面板总览
│   ├── icons/                            # 225 个 48×48 面板缩略图
│   ├── vectors/                          # 292 个官方 SVG 图标
│   └── fonts/Inter/                      # 画布嵌入字体与 OFL 许可
├── src/
│   ├── runtime.js                        # 在 Pencil 内运行的 JS 渲染器
│   ├── shapes-*.mjs                      # 组件与预设定义
│   ├── tokens.generated.json             # 官方 CSS 变量与哈希
│   └── icons.generated.json              # 官方图标 SVG
├── scripts/                              # 提取、构建、渲染、校验、导出脚本
├── docs/previews/                        # Pencil 导出的展示图
├── examples/element-plus-showcase.epgz   # 四页 Pencil 示例项目
└── THIRD_PARTY_NOTICES.md
```

## 开发与重建

```bash
npm install
npm run build:all     # 重新提取官方变量/图标、构建 Definition、渲染面板、运行校验
npm run validate      # 267 项静态与运行时行为校验
```

如需只重建 XML（不重渲染 PNG）：

```bash
npm run build
```

校验涵盖：XML 合法性、29 个必需组件、196 个 Shortcut 的唯一性与目标、225 个面板图标尺寸、292 个 SVG 图标、面板总览尺寸、四张 Pencil 导出预览、`.epgz` 内容、默认/自定义主题色阶、分页算法、组件尺寸、表单与菜单文本解析等。

## 说明

- 本实现以 Element Plus **light theme** 为基线，颜色值可直接在 Shape 属性中覆盖；没有引入外部运行时依赖。
- 画布使用嵌入的 **Inter** 作为 Element Plus 官方字体栈的跨平台渲染替代，中文由系统字体回退；`--el-font-family` 原始字体栈保留在主题元数据中。
- Element Plus 的表格、菜单、步骤等属于复合组件；本集合将其封装成单个可直接编辑的 Shape，降低从面板拖入后手工拼装的成本。
- 第三方许可见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。

