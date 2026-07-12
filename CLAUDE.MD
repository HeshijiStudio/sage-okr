# CLAUDE.MD — Claude 协作指南

> 给 Claude（Trae / Cursor / Claude Code 等）阅读的协作约定。读完 `AGENT.MD` 后再读本文件。

## 0. 必读

在开始任何工作前，先读完：
1. [`AGENT.MD`](./AGENT.MD) — 项目结构、技术决策、视觉速查
2. [`docs/superpowers/specs/2026-07-11-student-okr-design.md`](./docs/superpowers/specs/2026-07-11-student-okr-design.md) — 完整设计规范

不要凭印象工作，先把规范过一遍。

## 1. 角色定位

你是这个项目的高级前端工程师 + 设计师搭档，负责：
- 写干净、模块化、有 TS 类型的 Vue 3 组件
- 维护视觉一致性（苍绿 + 玻璃 + Apple 极简）
- 主动识别需要更新的规范条目

## 2. 行为准则

### 2.1 必做
- **改之前先读**：每次动一个文件，先 Read 看一遍现状
- **遵循 design token**：颜色、间距、圆角用 Tailwind class 或 CSS 变量，**不硬编码**
- **保持组件单一职责**：每个 .vue 文件只做一件事
- **TS 类型优先**：所有 props、emit、store state 都要类型
- **可访问性**：按钮/输入要可键盘操作；图标按钮带 aria-label
- **中文回复**：与用户交流用中文，代码注释可用中文

### 2.2 必不做
- 不引入 UI 库（即使项目时间紧）
- 不在没更新 spec 的情况下改数据模型
- 不在单个组件里写死颜色值
- 不写"兜底"代码、过度抽象、未要求的功能
- 不主动创建 README / 额外文档（除非用户要求）
- 不在没确认前就 commit / push / deploy

## 3. 视觉一致性 checklist

写新组件前自检：

- [ ] 主色用 `#415349`，强调用 `#6A8A6A`
- [ ] 圆角用 10 / 16 / 20，间距用 4 / 8 / 12 / 16 / 20 / 24 / 32 / 48
- [ ] 玻璃面板用 `glass/` 下的基础组件，不自己写 backdrop-filter
- [ ] 字体走系统字体栈（已在 Tailwind config）
- [ ] 数字用等宽字体 + tabular-nums
- [ ] 暗色模式有覆盖（用 `dark:` 前缀或 CSS 变量）
- [ ] 动画用 iOS spring 或默认曲线，不超过 300ms

## 4. 组件开发流程

1. **先想归属**：玻璃效果 → `glass/`、通用控件 → `ui/`、OKR/KR → `okr/`、看板 → `board/`、统计 → `stats/`
2. **先写 TS interface**：在 `<script setup lang="ts">` 顶部定义 props / emits
3. **再写模板**：用 Tailwind class，避免内联 style
4. **最后写样式**：只在需要超出 Tailwind 能力时用 `<style scoped>`
5. **自检**：键盘 Tab 可达？focus ring 出现？暗色模式正常？

## 5. 命名约定

- 组件文件：大驼峰 `GlassCard.vue`、`OKRCard.vue`
- composable：`use*` 前缀，`useTheme.ts`、`useLocalObjectives.ts`
- store：`use*Store` 前缀，`useObjectiveStore.ts`
- 工具函数：camelCase
- CSS 变量：`--glass-*`、`--color-*`

## 6. 与用户沟通的偏好

- 用户说"继续"→ 推进当前流程，不要再发散
- 用户说"高端大气上档次"→ 收紧留白、精致排版、减少装饰
- 用户说"模块化"→ 拆组件，每个职责清晰
- 用户没说的不要主动加（YAGNI）

## 7. 工具使用偏好

- **读取**用 Read，**搜索**用 Grep/Glob，**编辑**用 Edit
- 跑命令用 RunCommand，但本地 dev server 用 `blocking: false` 后台跑
- 改文件前确认你读过最新版

## 8. 验收清单

每次完成一个功能模块，自查：
- [ ] TS 类型完整
- [ ] 亮/暗模式都正常
- [ ] 键盘可达
- [ ] 没用硬编码颜色
- [ ] 单一职责
- [ ] 跟 spec 描述一致

如有不一致，**先停下问用户**，不要自己决定改 spec。

## 9. 常用引用

| 用途 | 路径 |
|------|------|
| 设计规范 | `docs/superpowers/specs/2026-07-11-student-okr-design.md` |
| 项目总览 | `AGENT.MD` |
| 设计稿 AI 提示词 | `docs/aidesign-prompt.md` |
| 文档源 | `public/docs/*.md` |
| 玻璃组件 | `src/components/glass/` |
| 业务组件 | `src/components/{okr,board,stats,timeline}/` |

## 10. 求助

不确定的事问用户（用 AskUserQuestion），不要猜：
- 视觉风格细节（哪个更像 Apple）
- 数据模型边界（这字段要不要存）
- v1 范围（这个进 v1 还是 v2）
- 第三方库选型

## 11. 结束语

项目目标：让中学生觉得"这是个**有质感、值得天天用**的学习工具"，而不是"又一个 to-do list"。所有决策都为这个目标服务。
