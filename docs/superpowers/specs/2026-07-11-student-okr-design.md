# 学生 OKR 软件设计规范（Spec）

| 项目 | 内容 |
|------|------|
| 文档版本 | v1.0 |
| 创建日期 | 2026-07-11 |
| 项目代号 | SageOKR（暂定，可改） |
| 部署目标 | GitHub Pages |
| 状态 | 待用户复核 |

---

## 1. 项目背景

为中学/高中学生提供桌面端 OKR（Objectives & Key Results，目标与关键结果）管理工具。强调**长期目标拆解为可量化关键结果**，并以**敏捷面板（Agile Panel，YouTrack 风格 Kanban）**辅助日常推进。

## 2. 目标用户与场景

- **学生本人**：用于管理学习、习惯、技能等多领域目标
- **典型周期**：周计划、月考准备、学期/中考/高考冲刺
- **典型场景**：
  - 周末制定下周学习 OKR
  - 每日在敏捷面板上拖动 OKR 更新状态
  - 月末在统计视图复盘学科分布与完成率
  - 期末导出整学期 OKR 复盘报告

## 3. 设计原则

1. **高端克制**：Apple 风格，少即是多，组件间留白充足，避免花哨
2. **模块化（Modular）**：所有 UI 元素都是单一职责、可独立复用、有清晰 props/事件的 Vue SFC
3. **数据私有**：纯本地存储，不上传任何数据
4. **可承载深度**：同时支持轻量级（1 个 OKR）与重量级（20+ OKR + 4 列敏捷面板）使用
5. **零配置上手**：首次进入即可用，预置学科与默认周期，预置看板列

## 4. 信息架构

### 4.1 总体布局（备忘录式三栏）

```
┌──────────────────────────────────────────────────────────────┐
│ TopBar: Logo │ 当前周期选择器 │ 搜索 │ 主题切换 │ 设置入口  │
├──────────┬──────────────────┬────────────────────────────────┤
│          │                  │ 视图 Tab: 列表 敏捷面板 统计  │
│  侧边栏  │   列表栏         ├────────────────────────────────┤
│  (240px) │   (360px)        │                                │
│          │                  │     详情/主内容区              │
│  学科库  │   当前筛选下     │                                │
│  周期    │   的 OKR 列表    │     (KR 列表 / 看板 / 图表)    │
│  视图    │                  │                                │
│  标签    │                  │                                │
└──────────┴──────────────────┴────────────────────────────────┘
```

- **侧边栏**：240px 完整侧边栏，**支持折叠为 48px 图标条**，状态存于设置中
- **"+ 新建"按钮**：固定在**中间列**右下角（与设计稿一致）
- **描述字体**：用 `font-editorial`（New York / 思源宋体）写 OKR 描述，营造"Apple Notes"质感
- **设计稿参考**：`sage-okr/pages/*.html`（home-list / home-dark / agile-board / stats），是视觉实现的权威参考
- **Vue 项目位置**：`app/` 文件夹，与设计稿平行

### 4.2 路由

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | 主应用 | 三栏布局 + 视图切换 |
| `/board` | 敏捷面板全屏 | 独立的 Kanban 视图 |
| `/docs` | 文档与教程 | Markdown 渲染 |
| `/settings` | 设置 | 主题、数据管理、学科编辑、看板列编辑 |

## 5. 视图模式

### 5.1 列表视图（默认）
- 顶部筛选条：学科、标签、状态、排序（创建时间/截止日期/进度）
- OKR 卡片：标题、学科 chip、进度环、KR 数、状态标签
- 卡片左滑（指针 hover 时显示按钮）：编辑/归档/删除

### 5.2 敏捷面板（Agile Panel）
- YouTrack 风格 Kanban，列与卡片均可拖拽
- 默认 5 列：Backlog / To Do / In Progress / Review / Done
- 列可在设置中自定义（增删改、重命名、改色）
- 卡片显示：标题、学科、所属周期、进度条、负责人（=学生本人）
- 拖动到 Done 时弹出"完成确认 + 复盘备注"对话框
- 顶部条：周期过滤、只看我负责的、卡片密度（紧凑/舒适）

### 5.3 统计视图
- **总览**：当前周期 OKR 总数、已完成数、平均完成率、本周打卡数
- **学科分布**：环形图显示各学科 OKR 数与完成率
- **趋势**：折线图显示近 8 周完成率趋势
- **Top 5 OKR**：进度最高与最需要关注的 OKR

### 5.4 时间轴
- 按 OKR 起止日期在时间轴上分布
- 同一周期多个 OKR 一目了然

## 6. 数据模型

所有数据存于 `localStorage`，命名空间 `sageokr:v1:`。

```ts
// 学科
interface Subject {
  id: string
  name: string           // 例：语文
  shortName?: string     // 简称，1-2 字
  color: string          // 学科色
  order: number
  hidden: boolean        // 是否在侧边栏隐藏
  builtin: boolean       // 是否预置（不可删）
}

/** 9 个预置学科的固定色板（与设计稿一致，用户可改） */
export const BUILTIN_SUBJECTS: ReadonlyArray<Pick<Subject, 'id' | 'name' | 'color' | 'builtin'>> = [
  { id: 'sub-yuwen',    name: '语文', color: '#E8665D', builtin: true },
  { id: 'sub-shuxue',   name: '数学', color: '#5B8FD4', builtin: true },
  { id: 'sub-yingyu',   name: '英语', color: '#6A8A6A', builtin: true },
  { id: 'sub-wuli',     name: '物理', color: '#D4A05B', builtin: true },
  { id: 'sub-huaxue',   name: '化学', color: '#8B6DB5', builtin: true },
  { id: 'sub-shengwu',  name: '生物', color: '#5BB89E', builtin: true },
  { id: 'sub-zhengzhi', name: '政治', color: '#C77D5B', builtin: true },
  { id: 'sub-lishi',    name: '历史', color: '#7B8D9E', builtin: true },
  { id: 'sub-dili',     name: '地理', color: '#5BA3B8', builtin: true },
]

// 周期
interface Cycle {
  id: string
  name: string
  type: 'week' | 'month' | 'semester' | 'custom'
  startDate: string      // ISO
  endDate: string        // ISO
  isActive: boolean
}

// Objective（O）
interface Objective {
  id: string
  title: string
  description: string    // Markdown
  subjectId: string
  cycleId: string
  tags: string[]
  status: 'active' | 'completed' | 'archived'
  columnId: string       // 在敏捷面板哪一列
  order: number
  createdAt: string
  updatedAt: string
}

// Key Result（KR）— 四种基础类型 + 自定义
type KRType = 'numeric' | 'threshold' | 'checkin' | 'percent' | 'custom'

interface KeyResult {
  id: string
  objectiveId: string
  title: string
  type: KRType
  order: number

  // 数字型
  unit?: string
  startValue?: number
  currentValue?: number
  targetValue?: number

  // 阈值型
  threshold?: number
  thresholdDirection?: 'gte' | 'lte'  // 大于等于/小于等于

  // 打卡型
  checkinGoal?: number                 // 目标次数
  checkins: { date: string; note?: string }[]

  // 百分比型
  percent?: number                     // 0-100

  // 自定义（用户自由配置）
  customSchema?: {
    field: string
    kind: 'number' | 'text' | 'date' | 'select'
    value: unknown
    options?: string[]                 // 当 kind='select'
  }[]

  // 派生（不持久化，每次计算）
  // progress: number
}

// 敏捷面板列
interface BoardColumn {
  id: string
  name: string
  order: number
  color: string
  isDone: boolean      // 是否标记为"完成"列（影响 Objective.status）
  builtin: boolean
}

// 设置
interface Settings {
  theme: 'light' | 'dark' | 'system'
  sidebarCollapsed: boolean
  defaultCycleId: string
  builtinSubjectsHidden: string[]
}
```

### 派生计算

| 类型 | progress |
|------|----------|
| numeric | `clamp((current - start) / (target - start), 0, 1)` |
| threshold | `current >= threshold ? 1 : 0`（lte 反向） |
| checkin | `clamp(checkins.length / checkinGoal, 0, 1)` |
| percent | `percent / 100` |
| custom | 取 customSchema 中标记为"主进度"的数值字段 |

Objective 进度 = 所有 KR 进度的算术平均。

## 7. 视觉规范

### 7.1 品牌色

| 角色 | 名称 | 色值 | 用途 |
|------|------|------|------|
| Primary | 苍绿 | `#415349` | 主色，按钮、强调、进度 |
| Primary Hover | 深苍绿 | `#324139` | 悬停态 |
| Primary Foreground | 米白 | `#FFFFFF` | 主色上的文字 |
| Accent | 嫩苍绿 | `#6A8A6A` | 次强调、图表 5 |
| Destructive | 暗赭绿 | `#394C33` | 删除/危险 |
| Ring Focus | 暮紫 | `#3E354D` | 焦点环 |
| Background | 近白 | `#FEFEFE` | 页面背景 |
| Card | 纯白 | `#FFFFFF` | 卡片背景 |
| Popover | 纯白 | `#FFFFFF` | 弹层背景 |
| Muted | 极浅灰 | `#F6F6F6` | 次背景/分隔 |
| Secondary | 极浅灰 | `#EFEFEF` | 次级按钮 |
| Border | 极浅灰 | `#ECEBEB` | 描边 |
| Input | 浅灰 | `#E2E2E2` | 输入框 |
| Text Primary | 墨黑 | `#1C1C1E` | 主文字 |
| Text Secondary | 中灰 | `#6E6E73` | 次文字 |

**图表配色**（统计视图）：
- Chart 1: `#ACC5FF`（冰蓝）
- Chart 2: `#688E91`（苍青）
- Chart 3: `#FA99CA`（樱粉）
- Chart 4: `#FFBF6C`（蜜橙）
- Chart 5: `#6A8A6A`（嫩苍绿，主色系）

### 7.2 暗色模式

| 角色 | 色值 |
|------|------|
| Background | `#1A1F1C` |
| Card | `#222926` |
| Popover | `#262C29` |
| Muted | `#2A2F2C` |
| Border | `#3A3F3C` |
| Text Primary | `#F2F2F2` |
| Text Secondary | `#A8A8AC` |
| Primary | `#6A8A6A`（亮一档） |
| Primary Foreground | `#0F1311` |

### 7.3 液态玻璃（Liquid Glass）

这是产品的视觉灵魂，三层玻璃叠出深度感。

**变量：**
```css
--glass-bg-light: rgba(255, 255, 255, 0.55);
--glass-bg-dark:  rgba(34, 41, 38, 0.55);
--glass-border-light: rgba(255, 255, 255, 0.4);
--glass-border-dark:  rgba(255, 255, 255, 0.08);
--glass-blur-sm: blur(12px) saturate(160%);
--glass-blur-md: blur(20px) saturate(180%);
--glass-blur-lg: blur(32px) saturate(200%);
```

**基础玻璃（卡片）：**
```css
background: var(--glass-bg-light);
backdrop-filter: var(--glass-blur-md);
-webkit-backdrop-filter: var(--glass-blur-md);
border: 1px solid var(--glass-border-light);
box-shadow:
  0 8px 32px rgba(31, 38, 35, 0.08),
  inset 0 1px 0 rgba(255, 255, 255, 0.5);
border-radius: 16px;
```

**层级：**
- TopBar：`blur(20px)`
- 侧边栏：`blur(20px)`
- 卡片：`blur(12px)`（卡片本身背景较实，少量模糊）
- 弹层/Sheet：`blur(32px)`

**降级：** 不支持 backdrop-filter 的浏览器降级为不透明背景 + 微妙边框。

### 7.4 字体

- **中文字体栈**：`"PingFang SC", "HarmonyOS Sans", "Microsoft YaHei", sans-serif`
- **英文字体栈**：`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif`
- **数字字体栈**：`"SF Mono", ui-monospace, "JetBrains Mono", monospace`（用于 KR 数值、进度百分比）
- **标题字重**：600
- **正文字重**：400
- **数字字重**：500（中等粗细，让数据显得有份量）

### 7.5 间距 / 圆角 / 阴影

- **间距**：4 / 8 / 12 / 16 / 20 / 24 / 32 / 48
- **圆角**：
  - 按钮：10px
  - 卡片：16px
  - Sheet/Modal：20px
  - 头像/小标签：9999px
- **阴影（暗色模式减轻）**：
  - sm: `0 1px 2px rgba(0,0,0,0.04)`
  - md: `0 4px 12px rgba(0,0,0,0.06)`
  - lg: `0 12px 32px rgba(0,0,0,0.08)`
  - glass: `0 8px 32px rgba(31, 38, 35, 0.08), inset 0 1px 0 rgba(255,255,255,0.5)`

### 7.6 高端质感细节

- **数字与数据**：进度百分比、KR 数值用等宽字体 + tabular-nums，对齐工整
- **图表区**：去网格线，柔和渐变填充，留白充足
- **空状态**：精致插画 + 一行引导文案（不要 emoji）
- **加载**：极简骨架屏，毛玻璃背景
- **按钮 hover**：微妙上浮 + 阴影加深（translateY(-1px)，不夸张）
- **专注重点**：默认页面"无装饰噪声"，重要信息用 Primary 强调，次要信息用 Text Secondary 退到背景

## 8. 交互与动效

### 8.1 iOS 风格交互

- **新建 OKR**：从右侧滑入 Sheet（宽度 480px），背景毛玻璃模糊；Esc 关闭
- **新建 KR**：在详情栏内嵌弹出，不跳转
- **拖拽**：OKR 在敏捷面板列之间拖动时使用 spring 物理回弹
- **长按卡片**：弹出 context menu（编辑/归档/复制/删除）
- **完成动画**：勾选 KR 时打勾图标 spring 放大 + 进度条 spring 推进
- **焦点环**：键盘 Tab 切换时显示 2px Ring 焦点（`#3E354D`）
- **键盘快捷键**：
  - `Cmd/Ctrl + N`：新建 OKR
  - `Cmd/Ctrl + K`：命令面板（搜索 + 跳转）
  - `Cmd/Ctrl + 1/2/3/4`：切换视图（列表/敏捷面板/统计/时间轴）
  - `Cmd/Ctrl + D`：切换暗色模式
  - `/`：聚焦搜索

### 8.2 动效曲线

- **默认过渡**：`cubic-bezier(0.25, 0.46, 0.45, 0.94)`，180ms
- **iOS Spring（拖拽/弹跳）**：`cubic-bezier(0.34, 1.56, 0.64, 1)`，300ms
- **页面切换**：fade + slide 8px，220ms

### 8.3 命令面板（Cmd+K）

- 全局搜索 OKR、KR、学科
- 快速动作：新建 OKR、切换周期、切换主题、跳转文档
- 模糊匹配，键盘上下选择

## 9. 模块化组件结构

所有组件都是单一职责、明确 props/emit、独立样式。

```
src/components/
  glass/                  玻璃视觉基础
    GlassCard.vue
    GlassPanel.vue
    GlassButton.vue
    GlassSheet.vue
    GlassTooltip.vue

  ui/                     通用控件
    Button.vue
    Input.vue
    Textarea.vue
    Select.vue
    DatePicker.vue
    NumberStepper.vue     数字增减器
    Toggle.vue
    Checkbox.vue
    RadioGroup.vue
    Tag.vue
    Chip.vue
    Avatar.vue
    Tabs.vue
    Modal.vue
    Sheet.vue
    Tooltip.vue
    Menu.vue
    ContextMenu.vue
    CommandPalette.vue
    EmptyState.vue
    Skeleton.vue

  layout/                 布局
    AppShell.vue          TopBar + Sidebar + 主区
    TopBar.vue
    Sidebar.vue
    ListPane.vue
    DetailPane.vue

  okr/                    业务组件
    OKRCard.vue
    OKRList.vue
    OKRForm.vue
    KRItem.vue
    KRForm.vue
    ProgressRing.vue      圆环进度（Apple Watch 风）
    ProgressBar.vue
    SubjectChip.vue
    CyclePicker.vue
    TagPicker.vue

  board/                  敏捷面板
    AgilePanel.vue        整面板
    BoardColumn.vue
    BoardCard.vue
    ColumnEditor.vue

  stats/                  统计
    StatsOverview.vue
    SubjectDistribution.vue
    TrendChart.vue
    TopOKRs.vue

  timeline/               时间轴
    TimelineView.vue
    TimelineItem.vue

  docs/                   文档
    DocRenderer.vue
    DocSidebar.vue
```

**组件规约**：
- Props 用 TS 类型定义，附 JSDoc 注释
- 事件用 `update:*` 模式支持 v-model
- 业务逻辑用 composable 抽离，组件只负责展示
- 视觉部分（颜色/间距）走 design token，不硬编码

## 10. 技术栈

| 类别 | 选型 |
|------|------|
| 框架 | Vue 3.4+ + TypeScript |
| 构建 | Vite 5+ |
| 路由 | vue-router 4 |
| 状态 | Pinia |
| 工具 | @vueuse/core |
| 样式 | **Tailwind CSS v4**（`@theme inline` 直接在 CSS 中定义 token，无需 `tailwind.config.js`） |
| 文档渲染 | marked + highlight.js + DOMPurify |
| 拖拽 | vue-draggable-plus（敏捷面板） |
| 图表 | Chart.js + vue-chartjs |
| 动画 | @vueuse/motion + 原生 CSS transition |
| PWA | vite-plugin-pwa |
| 字体 | 系统字体栈，不打包 |
| 日期 | date-fns |

## 11. 部署

- 构建：`npm run build`
- 部署：GitHub Actions，工作流：
  1. 触发：push 到 `main`
  2. 步骤：checkout → setup-node → npm ci → npm run build → upload → deploy 到 `gh-pages`
- base 路径：`/<repo-name>/`（通过 `import.meta.env.BASE_URL` 注入）
- 文档：放在 `public/docs/*.md`，应用启动时 fetch 渲染

## 12. 文档与教程

页面：`/docs`

文档文件结构（`public/docs/`）：
```
index.md                 欢迎页
getting-started.md       快速开始
concepts/okr.md          OKR 概念
concepts/kr-types.md     四种 KR 类型
features/agile-panel.md  敏捷面板使用
features/cycle.md        周期管理
features/subject.md      学科管理
features/export.md       导出与备份
shortcuts.md             键盘快捷键
faq.md                   常见问题
changelog.md             更新日志
```

每篇 Markdown 顶部加 frontmatter 描述元数据（标题、排序、更新时间）。

## 13. v1 范围与不做的事

### v1 包含
- 三栏布局 + 4 个视图（列表 / 敏捷面板 / 统计 / 时间轴）
- 完整 OKR/KR CRUD
- 4 种基础 KR 类型 + KR 自定义
- 学科管理（预置 9 科 + 自定义增删改）
- 周期管理（周/月/学期 + 自定义日期）
- 敏捷面板（YouTrack 风格，5 默认列，列可自定义）
- 暗色模式（跟随系统 + 手动切换）
- 富文本/Markdown 描述
- JSON 导出/导入
- 打印视图（OKR 详情 + 整周期复盘）
- PWA 离线安装
- 文档与教程页
- 命令面板（Cmd+K）
- 键盘快捷键

### v1 不做（明确范围）
- 浏览器系统通知
- 多用户/账户系统
- 云同步
- 多人协作
- 移动端适配（先桌面端）
- 国际化（先中文）

## 14. 风险与未决

| 风险 | 缓解 |
|------|------|
| localStorage 容量限制（5–10MB） | 文档与历史日志归档；鼓励定期 JSON 导出 |
| 浏览器 backdrop-filter 兼容性 | 降级为不透明背景 + 描边；现代浏览器均支持 |
| PWA 在 GitHub Pages 的 service worker 作用域 | 使用 `vite-plugin-pwa` 配置 `base` 与 `scope` |
| 学科预置色冲突 | 提供学科色编辑；冲突时自动避让 |
| 用户误删数据 | 危险操作二次确认；提供导入恢复 |

## 15. 后续规划（v2+）

- 浏览器通知（Notification API）
- 移动端响应式
- 国际化（中英双语）
- 学科推荐模板（高考 9 科 / 初中 7 科 / 国际课程）
- 周期复盘报告（自动生成周报/月报）
- 习惯打卡 + 连续天数统计
- 数据云备份（可选，第三方 BaaS）
