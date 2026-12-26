# @local/dsh-hide-empty-workspaces

中文 | [English](README.en.md)

隐藏侧边栏中过滤后没有可见对话的工作区，同时保留排序后位于前 `N` 个的工作区不被隐藏（`N` 默认为 `1`，可由用户配置）。

要求 DSH `^0.3.0-rc.4 || ^0.4.0-rc.1`。

## 功能特性

- 遵循侧边栏会话过滤规则（`default` 隐藏已归档 / `show` 显示已归档 / `only` 仅显示已归档），排除子智能体（`subagent`）、侧边对话（`side`）及非当前保留的空白会话，与 `@deepseek-ai/dsh-client-ui-workspace` 的 `deriveGroups` 行为保持一致（包括打开全屏面板时仍保留当前新建空白对话所在的工作区）。
- 即使过滤后没有对话，仍保留排序后位于前 `N` 个的工作区（默认 `N = 1`；设为 `0` 可隐藏全部空工作区）。
- 在「工作区树」（`workspace-tree`）模式下，按展示树的 DFS 前序计算前 `N` 个排名，并在存在可见子工作区时保留其父级工作区。
- 当靠前的根工作区被隐藏时，自动重置首个可见根工作区的 `4px` 顶部间距。
- 不影响「平铺列表」模式与搜索结果视图。
- 可直接在 **插件 → 隐藏空工作区** 页面中开关并配置 `N`，修改即时生效并持久化在浏览器 `localStorage`（`dsh.plugin.hide-empty-workspaces.v1`）。

## 安装说明

克隆本仓库，在 DSH 的「插件 → 添加插件」中安装本地仓库目录，然后启用「隐藏空工作区」。

## 已知限制

- 配置仅保存在当前浏览器源的 `localStorage` 中（未通过 Host `cordis.patch.yml` 同步）。
- 工作区显隐判定依赖 DSH 持久化的视图存储（`dsh.workspace.view.v5`）以及侧边栏 DOM 结构（`[data-sidebar-list-area] [role="tree"] > div > span > [data-row-key="workspace:<id>"]`）。
- 在「工作区树」模式下，缺少或为空的 `path` 会按根工作区处理且不会充当其他工作区的父级；多个工作区共享相同 `path` 时（DSH 0.4 起允许），与内置 `WorkspaceBrowser` 一致按后出现的工作区作为同路径子项的挂载父级。
- 与 `dsh-workspace-sort-options` 同用时，前 `N` 个保留顺序仍按原始 Host/展示树顺序计算，不随排序插件的 CSS `order` 改变。
