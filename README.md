# SageOKR

> 为中学/高中学生设计的桌面端 OKR 管理工具。Apple 风格 + 液态玻璃 + 苍绿（#415349）。

## 特性

- 三栏布局（备忘录式）+ 4 视图（列表 / 敏捷面板 / 统计 / 时间轴）
- 4 种 KR 类型（数字 / 阈值 / 打卡 / 百分比）+ 自定义
- YouTrack 风格敏捷面板，拖拽换列
- 9 个预置学科 + 自定义
- 周 / 月 / 学期周期 + 自定义
- 暗色模式
- 离线优先（localStorage）+ JSON 导入导出
- PWA 离线安装
- 命令面板（`Cmd/Ctrl+K`）+ 键盘快捷键

## 技术栈

- Vue 3.5 + TypeScript + Vite 5
- Pinia + vue-router 4
- Tailwind CSS v4（`@theme inline`）
- 液态玻璃：`backdrop-filter` + 半透明 + 内描边
- 部署：GitHub Pages

## 本地开发

```bash
cd app
npm install
npm run dev      # http://localhost:5173
npm run build    # 输出 dist/
npm run preview  # 预览生产构建
```

## 部署

推送到 `main` → GitHub Actions 自动构建并部署到 `gh-pages` 分支。

## 文档

完整设计规范见 [`docs/superpowers/specs/2026-07-11-student-okr-design.md`](./docs/superpowers/specs/2026-07-11-student-okr-design.md)。
项目代理指南见 [`AGENT.MD`](./AGENT.MD)。
Claude 协作指南见 [`CLAUDE.MD`](./CLAUDE.MD)。
