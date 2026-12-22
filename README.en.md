# @local/dsh-hide-empty-workspaces

[中文](README.md) | English

Hide sidebar workspaces that have no visible sessions after filtering, while keeping the top `N` sorted workspaces visible (`N` defaults to `1`).

## Features

- Follows the sidebar session filter rules (`default` hide archived, `show` archived, `only` archived), excluding subagent, side, and non-current blank sessions — matching `@deepseek-ai/dsh-client-ui-workspace`'s `deriveGroups` behavior (including keeping the retained blank New Session row visible while a full panel is open).
- Preserves the top `N` workspaces in sorted display order even when they have zero filtered sessions (`N = 1` by default; `N = 0` hides all empty workspaces).
- In `workspace-tree` mode, computes top-`N` rank in visual DFS tree order and keeps ancestor workspaces visible whenever a descendant workspace remains visible.
- Resets the leading `4px` margin on the first visible root workspace when earlier root groups are hidden.
- Leaves flat list mode and search results untouched.
- Configurable directly on the plugin's page (**Plugins → Hide empty workspaces**), with instant apply and persistence in browser `localStorage` (`dsh.plugin.hide-empty-workspaces.v1`).

## Installation

To install this plugin, use the following instruction in Creator mode:

```text
制作一个插件，修改dsh的侧边栏UI行为，隐藏侧边栏中过滤后没有对话的工作区（特别的，若该工作区排序后位于前 n 个，则不隐藏，n默认为1，可由用户配置）
```

## Limitations

- Preferences are stored per browser origin in `localStorage` (not synced through Host `cordis.patch.yml`).
- Workspace visibility relies on DSH's persisted view store (`dsh.workspace.view.v5`) and the sidebar DOM shape (`[data-sidebar-list-area] [role="tree"] > div > span > [data-row-key="workspace:<id>"]`).
