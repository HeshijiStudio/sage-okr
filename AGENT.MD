# AGENT.MD — 项目代理指南

> 本文件给所有参与本项目开发的 AI 代理（或人类开发者）阅读。读完即可上手。

## 1. 项目一句话

为中学/高中学生提供的**桌面端 OKR 管理工具**，以**侧边栏 + 详情**为骨架，整合 **YouTrack 风格敏捷面板**，统一**苍绿系**Apple 视觉与液态玻璃质感，**纯前端 + localStorage**，部署到 GitHub Pages。

## 2. 仓库结构

```
.
├── docs/
│   ├── superpowers/
│   │   └── specs/
│   │       └── 2026-07-11-student-okr-design.md   ← 唯一权威设计规范
│   └── aidesign-prompt.md                          ← 设计稿 AI 提示词
├── public/
│   ├── docs/                                        ← 教程 Markdown
│   └── icons/
├── src/
│   ├── components/                                 ← 模块化组件（见下）
│   ├── views/
│   ├── stores/
│   ├── composables/
│   ├── styles/
│   ├── utils/
│   ├── router/
│   ├── App.vue
│   └── main.ts
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 3. 关键技术决策（不可随意更改）

| 决策 | 选择 | 原因 |
|------|------|------|
| 框架 | Vue 3 + Vite + TS | 用户选定 |
| 状态 | Pinia | Vue 3 官方推荐 |
| 样式 | Tailwind + 自定义 glass.css | 设计 token 集中 |
| 路由 | vue-router 4 | 标准 |
| 数据 | localStorage（命名空间 `sageokr:v1:`） | 纯前端，零后端 |
| 部署 | GitHub Pages（gh-pages 分支 + Actions） | 用户选定 |
| 文档 | public/docs/*.md + marked 渲染 | 用户选定 |
| 不引入 UI 库 | — | 保持风格统一、控体积 |

## 4. 视觉规范速查

- **品牌主色**：`#415349`（苍绿）
- **强调色**：`#6A8A6A`（嫩苍绿）
- **危险色**：`#394C33`（暗赭绿）
- **焦点环**：`#3E354D`（暮紫）
- **液态玻璃**：`backdrop-filter: blur(20px) saturate(180%)` + 半透明白/深色 + 内描边
- **字体**：系统字体栈，中文 PingFang SC，英文 SF Pro，数字 SF Mono
- **圆角阶梯**：10 / 16 / 20px
- **间距阶梯**：4 / 8 / 12 / 16 / 20 / 24 / 32 / 48

完整规范见 `docs/superpowers/specs/2026-07-11-student-okr-design.md` 第 7 节。

## 5. 模块化组件约定

- 每个组件一个 `.vue` 文件，**单一职责**
- Props 用 TS interface + JSDoc
- 事件命名：`update:modelValue` 支持 v-model，`change` 通知变化
- 业务逻辑放 composable，组件只管展示
- 颜色/间距/圆角一律走 Tailwind 配置 + CSS 变量，**禁止硬编码**
- 玻璃组件封装在 `src/components/glass/`，其他视图复用
- 业务组件（OKR/KR/Board/Stats）按域组织，不要散在根目录

## 6. 数据模型速查

存于 `localStorage`，命名空间 `sageokr:v1:`。

```
subjects[]      学科
cycles[]        周期
objectives[]    Objective
keyResults[]    KR
boardColumns[]  敏捷面板列
settings{}      设置
```

**关键派生**：
- KR 进度按类型计算（numeric / threshold / checkin / percent / custom）
- Objective 进度 = KR 进度均值
- 不要在 store 中持久化 progress，每次从 KR 数据派生

完整 schema 见 spec 第 6 节。

## 7. 开发命令

```bash
npm install           # 装依赖
npm run dev           # 本地开发
npm run build         # 生产构建（输出 dist/）
npm run preview       # 预览生产构建
npm run typecheck     # TS 检查
npm run lint          # ESLint
```

## 8. 部署

- push 到 `main` → GitHub Actions 自动构建并部署到 `gh-pages`
- base 路径：`<repo-name>`（通过 `import.meta.env.BASE_URL`）
- 自定义域名：放在 `public/CNAME`

## 9. 改动规范

1. **改视觉**：先查 spec 第 7 节，改 design token（`tailwind.config.js` + `src/styles/`），不要在单个组件里改颜色
2. **改数据模型**：先在 spec 第 6 节更新，再改 store，并提供数据迁移
3. **加组件**：先想清楚属于 `glass/` / `ui/` / `okr/` / `board/` / `stats/` / `timeline/` 哪一类，遵循单一职责
4. **加文档**：在 `public/docs/` 新增 md，并在文档侧边栏注册

## 10. 禁止事项

- ❌ 不要引入 UI 组件库（Naive UI、Element Plus 等）
- ❌ 不要使用非品牌色系的颜色（图表色仅限 5 种 chart 色 + 主色）
- ❌ 不要硬编码间距和圆角数值
- ❌ 不要在没有 spec 更新前改变数据模型
- ❌ 不要在组件中直接读 localStorage，统一通过 store

## 11. 关键参考链接

- 设计规范：`docs/superpowers/specs/2026-07-11-student-okr-design.md`
- 设计稿 AI 提示词：`docs/aidesign-prompt.md`
- Apple Human Interface Guidelines：https://developer.apple.com/design/human-interface-guidelines/
- 液态玻璃 Vue 文档：https://www.liquid-glass.pro/doc/vue.html
