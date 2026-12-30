# SystemSketch

**面向智能体的系统图、架构图和单页说明工具，并支持基于源码的检查。** SystemSketch 是可独立分发的 Agent Skill，可将需求、Mermaid 草稿或代码仓库转换成交互式 HTML 图表和单页解释。

[![Version](https://img.shields.io/badge/version-0.1.0--dev.0-orange)](CHANGELOG.md) · [Apache-2.0](LICENSE) · [上游归属说明](NOTICE)

当前开发版本：`v0.1.0-dev.0`

> SystemSketch 是基于 [Archify](https://github.com/tt-a1i/archify) 的独立衍生项目。请查看 [NOTICE](NOTICE) 和 [保留的上游历史](docs/upstream/ARCHIFY-CHANGELOG.md)。本项目不隶属于上游，也未获其认可。

## 功能

- 支持 10 种图：架构、工作流、时序、数据流、生命周期、ERD、类图、树、时间线和瀑布图。
- 生成可离线查看和编辑的独立 HTML，并支持 SVG、Excalidraw、故事演示和视频导出。
- 可根据仓库源码生成有证据支撑的架构图和可选代码分析报告。
- 支持 Explainer 页面及本地 PR/MR 变更图解。
- 通过 `systemsketch` CLI 校验图表与交付文件。

## Explainer 页面

默认 `offer` 模式先用文字回答；复杂主题每次对话最多提一次生成 Explainer 页面的建议，不会未经请求自动创建。使用 `[systemsketch explainer: on-demand]` 可关闭建议；只有明确选择 `[systemsketch explainer: proactive]` 或 `[systemsketch explainer: always-on]` 才会自动生成。全局规则文件示例：`~/.codex/AGENTS.md`。

## 为智能体安装

已知 Skills CLI 目标：Claude Code、Codex CLI、Cursor、OpenCode、GitHub Copilot 和 Devin。以下示例安装到当前项目：

```sh
npx -y skills@latest add https://github.com/Osama-SysEng/system-sketch \
  --skill systemsketch --skill systemsketch-pr --agent codex --copy --yes
```

将 `codex` 替换为 `claude-code`、`cursor`、`opencode`、`github-copilot` 或 `devin`。仅在需要用户级安装时添加 `--global`。

其他智能体可先查看 [兼容性与手动安装说明](systemsketch/references/agent-compatibility.md)。完整指南和用法请见 [README](README.md) 与 [主 Skill](systemsketch/SKILL.md)。
