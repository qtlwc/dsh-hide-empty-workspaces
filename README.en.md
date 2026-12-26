# @local/dsh-hide-empty-workspaces

[中文](README.md) | English

Hide sidebar workspaces that have no visible sessions after filtering, while keeping the top `N` sorted workspaces visible (`N` defaults to `1`).

Requires DSH `^0.3.0-rc.4 || ^0.4.0-rc.1`.

## Features

- Follows the sidebar session filter rules (`default` hide archived, `show` archived, `only` archived), excluding subagent, side, and non-current blank sessions — matching `@deepseek-ai/dsh-client-ui-workspace`'s `deriveGroups` behavior (including keeping the retained blank New Session row visible while a full panel is open).
- Preserves the top `N` workspaces in sorted display order even when they have zero filtered sessions (`N = 1` by default; `N = 0` hides all empty workspaces).
- In `workspace-tree` mode, computes top-`N` rank in visual DFS tree order and keeps ancestor workspaces visible whenever a descendant workspace remains visible.
- Resets the leading `4px` margin on the first visible root workspace when earlier root groups are hidden.
- Leaves flat list mode and search results untouched.
- Configurable directly on the plugin's page (**Plugins → Hide empty workspaces**), with instant apply and persistence in browser `localStorage` (`dsh.plugin.hide-empty-workspaces.v1`).

## Installation

Clone this repository. In DSH, open **Plugins → Add plugin**, install the local repository directory, and enable **Hide empty workspaces**.

## Limitations

- Preferences are stored per browser origin in `localStorage` (not synced through Host `cordis.patch.yml`).
- Workspace visibility relies on DSH's persisted view store (`dsh.workspace.view.v5`) and the sidebar DOM shape (`[data-sidebar-list-area] [role="tree"] > div > span > [data-row-key="workspace:<id>"]`).
- In `workspace-tree` mode, missing or empty `path` values are treated as root entries and never claim other workspaces as children; when multiple workspaces share the same `path` (allowed since DSH 0.4), the last workspace with that path owns nested descendants, matching built-in `WorkspaceBrowser`.
- When used alongside `dsh-workspace-sort-options`, top-`N` retention still follows the original Host/tree display order rather than the sort plugin's CSS `order`.
