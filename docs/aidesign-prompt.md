# AiDesign 提示词

> 用 AI 设计工具（Midjourney / Recraft / v0 / Lovable / 即时设计 AI / Figma AI 等）生成产品设计稿时使用。
> 提示词分三层：主推首页 + 单视图特写 + 组件特写。挑需要的用。

---

## 全局风格词（每次都要带）

```
Premium Apple-style desktop app, high-end minimalist, liquid glass / frosted glass effect,
soft shadows, generous whitespace, refined typography, sage-green brand palette
(苍绿 #415349 primary, 嫩苍绿 #6A8A6A accent, near-white #FEFEFE background,
subtle 1px borders, rounded corners 16-20px), iOS spring animations implied,
dark mode toggle visible, SF Pro Display + PingFang SC fonts, Chinese UI text,
desktop-first 1440x900, no humans, no decorative illustration
```

---

## 提示词 1：主应用首页（三栏总览）

**适用**：Recraft / Midjourney / 即时设计 AI / 稿定 AI

```
A high-fidelity mockup of a premium desktop app for high school students to manage
their OKRs (Objectives and Key Results), Apple-style, liquid glass aesthetic, sage
green brand color.

Layout: 1440x900 desktop screen, three-column layout (Notes app inspired).
- Top bar (64px tall, frosted glass): app logo on left, cycle selector "本周"
  in center-left, search bar in center, theme toggle and settings on right.
- Left sidebar (240px, frosted glass panel): "学科" section with 9 subject chips
  (语文, 数学, 英语, 物理, 化学, 生物, 政治, 历史, 地理), each with a small
  color dot. Below: "周期" section (本周 / 本月 / 本学期). Below: "视图" section
  (所有 OKR / 进行中 / 已完成 / 敏捷面板). Bottom: small user avatar and
  storage usage.
- Middle column (360px): scrollable list of OKR cards. Each card (white with
  subtle border, 16px radius) shows: title (e.g. "数学月考冲刺"), subject chip,
  small progress ring (sage green), 3 KR count badge, due date in light gray.
  About 5 cards visible, slight elevation differences.
- Right detail pane (remaining width): the selected OKR is expanded. Shows
  title, Markdown description, then 4 Key Result rows. Each KR row: title on
  left, type-specific control on right (number stepper for numeric, large
  toggle pill for threshold, check-in grid for checkin, slider for percent),
  and a thin progress bar in sage green at the bottom. Subtle "复盘" button
  in top-right.

Color palette: primary #415349 (苍绿), accent #6A8A6A, background #FEFEFE,
card #FFFFFF, muted #F6F6F6, border #ECEBEB, text primary #1C1C1E,
text secondary #6E6E73. NO blues, NO purples, NO emoji. Typography is
SF Pro Display with PingFang SC fallback. Numbers use monospaced font.

Lighting: bright, soft, with a subtle gradient background (very pale sage
to near white). Drop shadows are extremely soft. Glass elements have a
faint white inner border highlight at the top.

Add a small floating "+" button in the bottom-right of the middle column,
rounded full, sage green background, white plus icon, soft shadow.

Style keywords: liquid glass, frosted glass, premium, minimalist,
Apple HIG, Japanese zen simplicity, high-end, refined, calm.
Aspect ratio 16:10. Ultra high detail. Photorealistic UI mockup.
```

---

## 提示词 2：敏捷面板（YouTrack 风格 Kanban）

**适用**：Recraft / Midjourney / 即时设计 AI

```
A high-fidelity desktop mockup of an Agile Panel (Kanban board) for a
premium student OKR app. Apple-style, liquid glass aesthetic, sage green
brand palette.

1440x900 screen. Top bar (64px, frosted glass): logo, "敏捷面板" title,
cycle filter dropdown "本周", density toggle (compact / comfortable),
view mode tabs (列表 / 敏捷面板 / 统计 / 时间轴) with 敏捷面板 active.

Main area: 5 vertical columns side by side, each column is a glass card
with a soft border, 20px radius, white background with very subtle sage
tint.

Columns from left to right:
1. Backlog (gray header) — 3 cards
2. To Do (light blue header) — 2 cards
3. In Progress (sage green header, active) — 3 cards
4. Review (warm gold header) — 2 cards
5. Done (muted green header) — 4 cards with subtle strikethrough or check icon

Each card (white, 12px radius, subtle border, soft shadow):
- Top: small subject chip with colored dot
- Title: bold, 15px, two lines max
- Middle: a thin sage green progress bar with percentage in monospace
- Bottom row: due date icon + date, small avatar, KR count badge
- One card in "In Progress" column is slightly lifted (dragging state)

Color: primary #415349, accent #6A8A6A, background #FEFEFE, columns white,
borders #ECEBEB, text #1C1C1E. Headers of columns have a 4px colored top
border or a small colored badge.

Bottom-right: floating "+" button (sage green circle, white plus).

Style: liquid glass, frosted glass, premium, minimalist, Apple HIG,
YouTrack-inspired but elevated, calm and focused.
Aspect ratio 16:10. Photorealistic UI mockup.
```

---

## 提示词 3：统计视图

**适用**：Recraft / Midjourney

```
A high-fidelity desktop mockup of a Statistics view for a premium student
OKR app. Apple-style, liquid glass, sage green palette.

1440x900. Top bar same as before with "统计" tab active.

Right detail pane shows a statistics dashboard with 4 sections:

1. Top row: 4 metric cards (each white glass card, 16px radius):
   - "本周期 OKR" with big number 12
   - "已完成" with 5 and a small green check
   - "平均完成率" with 68% and an up arrow
   - "本周打卡" with 23 and a flame icon
   Each card: large monospace number, small label below in gray.

2. Middle-left: "学科分布" — a donut chart in sage green palette colors
   (5 segments, soft pastel), with a legend on the right showing subject
   names and percentages.

3. Middle-right: "完成率趋势" — a line chart with sage green line and
   soft gradient fill below, 8 weeks on x-axis, percent on y-axis,
   no grid lines, just a subtle baseline.

4. Bottom row: "Top 5" — list of 5 OKRs with progress bars, the highest
   in deep sage, lowest in light sage.

Color: #415349 primary, #6A8A6A accent, chart colors #ACC5FF, #688E91,
#FA99CA, #FFBF6C, #6A8A6A. Background #FEFEFE, cards white, text #1C1C1E.

Style: liquid glass, premium, Apple HIG, dashboard, calm data
visualization, generous whitespace.
Aspect ratio 16:10. Photorealistic.
```

---

## 提示词 4：暗色模式首页

**适用**：Recraft / Midjourney

```
Same as 提示词 1 (主应用首页) but in dark mode:
- Background: deep sage-black #1A1F1C with subtle radial gradient
- Cards: dark sage #222926
- Sidebar / TopBar: dark glass (rgba(34,41,38,0.55)) with backdrop blur
- Primary text: #F2F2F2
- Secondary text: #A8A8AC
- Accent: lighter sage #6A8A6A
- Borders: subtle #3A3F3C
- A small moon icon in the top-right showing dark mode is active
- Glass elements have a faint white inner border highlight at the top
- The whole scene feels like a refined, premium dark app — like Apple
  Music or Things 3 dark mode, NOT a generic dark theme
- Aspect 16:10, photorealistic UI mockup
```

---

## 提示词 5：单组件 — OKR 卡片

**适用**：Recraft / 即时设计 AI 单组件生成

```
A single high-fidelity OKR card component, Apple-style, liquid glass
with white background, 16px corner radius, soft border #ECEBEB and
soft shadow. Width 320px, padding 20px.

Contents (top to bottom):
- Top row: subject chip "数学" with small green dot on the left,
  "月考冲刺" small gray label on the right
- Title: "高考数学压轴题突破" — bold 16px #1C1C1E
- Subtitle: 2 lines of description in #6E6E73, 13px
- Middle: a circular progress ring (Apple Watch style), 48px diameter,
  sage green stroke #415349, 68% in monospace 14px bold in center,
  light gray track
- Bottom row: small icons + text — 📅 12月15日, ✓ 3/4 KR, 💬 2
  (use simple line icons, not emoji)
- Hover state implied: card lifted 2px, shadow slightly stronger

Color palette: #415349 primary, #6A8A6A accent, #FFFFFF card,
#FEFEFE bg, #1C1C1E text, #6E6E73 secondary, #ECEBEB border.
Style: clean, refined, Apple HIG, premium.
Isolated component, no surrounding UI. Photorealistic.
```

---

## 提示词 6：v0 / Lovable 用的结构化提示

**适用**：v0.dev / Lovable / Bolt 等"代码生成式"AI 工具

```
Build a desktop web app for high-school students to manage OKRs
(Objectives & Key Results). Apple-style UI with liquid glass effects,
sage green brand color #415349 (avoid blue cyan). Three-column layout
inspired by Apple Notes:

- Top bar (frosted glass): logo, current cycle selector, search,
  theme toggle, settings.
- Left sidebar (frosted glass, 240px): subject library (preset 9
  subjects: 语文, 数学, 英语, 物理, 化学, 生物, 政治, 历史, 地理,
  each with a color dot, with the ability to add custom subjects);
  cycle section (本周 / 本月 / 本学期 / 自定义); view section
  (所有 OKR / 进行中 / 已完成 / 敏捷面板).
- Middle list pane (360px): scrollable list of OKR cards. Each card
  shows title, subject chip, small progress ring, KR count, due date.
- Right detail pane: shows the selected OKR. Title, Markdown
  description, and 4 KR rows. Each KR has a type-specific editor:
  - numeric: number stepper with unit and start/target
  - threshold: large toggle pill, value display
  - checkin: grid of date buttons
  - percent: slider
  Below each KR is a thin progress bar in sage green.

Views accessible via tabs: 列表 / 敏捷面板 / 统计 / 时间轴.

Agile Panel view: YouTrack-style Kanban with 5 default columns
(Backlog / To Do / In Progress / Review / Done). Cards draggable
between columns. Columns customizable in settings.

Visual:
- Brand primary: #415349 (苍绿)
- Accent: #6A8A6A
- Background: #FEFEFE
- Card: #FFFFFF
- Border: #ECEBEB
- Text: #1C1C1E
- Muted: #6E6E73
- Dark mode supported (auto + manual)
- Liquid glass: backdrop-filter blur(20px) saturate(180%), semi-
  transparent backgrounds, soft inner top highlight, soft shadow
- Typography: SF Pro Display / -apple-system / PingFang SC for
  Chinese. Numbers in SF Mono with tabular-nums.
- Corner radius: 10 (button) / 16 (card) / 20 (sheet/modal)
- Spacing scale: 4 / 8 / 12 / 16 / 20 / 24 / 32 / 48
- Animations: iOS spring curve cubic-bezier(0.34, 1.56, 0.64, 1) for
  drag/bounce, default cubic-bezier(0.25, 0.46, 0.45, 0.94) for
  transitions. Duration 180-300ms.

Stack: Vue 3 + Vite + TypeScript + Pinia + Tailwind. No UI library.
Data persisted in localStorage under namespace "sageokr:v1:".
Deployable to GitHub Pages.

Premium feel: generous whitespace, refined micro-typography,
no decorative illustration, no emoji, calm and focused.
```

---

## 提示词 7：液态玻璃质感单独研究

**适用**：Recraft 单材质

```
A material study of "liquid glass" UI surfaces in a row of 4 cards
on a soft sage-to-white gradient background. Each card demonstrates
a different glass variant:

1. Top: pure white frosted glass, soft border, very subtle
2. Sage-tinted glass with low opacity
3. Slightly more opaque with stronger shadow and inner top highlight
4. Dark mode glass (dark sage background visible through)

Each card contains a small abstract shape (rounded square, circle)
in sage green to show the depth and refraction. Subtle 1px white
inner border at the top of each card. Soft, premium Apple-style.
Wide aspect 21:9, photorealistic material study.
```

---

## 使用建议

- **首选 Recraft / 即时设计 AI**：对中文 UI 和组件化布局理解最准
- **Midjourney v6+**：质量最高但要调参
- **v0 / Lovable**：直接生成可交互原型，省时间但需要后续调样式
- **稿定 AI / MasterGo AI**：国产工具，对中文界面友好
- 一次生图不满意就**多换几个 seed**，固定 `--style raw` 类参数减少 AI 风格污染
- 把规格里的色值都告诉 AI，**不写色值它就会自己乱选蓝色/紫色**
- 想看 4 个视图就分别跑提示词 1/2/3/4，保持风格词一致

---

## 配套资源

- 设计规范：`docs/superpowers/specs/2026-07-11-student-okr-design.md`
- 项目总览：`AGENT.MD`
- Claude 协作指南：`CLAUDE.MD`
