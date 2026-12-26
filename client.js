window.__ModuleLoader__.load({
  id: '@local/dsh-hide-empty-workspaces',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const PKG_NAME = '@local/dsh-hide-empty-workspaces';
    const NS = 'hideEmptyWorkspaces';
    const PREFS_KEY = 'dsh.plugin.hide-empty-workspaces.v1';
    const WORKSPACE_VIEW_KEY = 'dsh.workspace.view.v5';
    const DEFAULT_PREFS = Object.freeze({ enabled: true, keepTopCount: 1 });
    const DEFAULT_VIEW = Object.freeze({ archivedFilter: 'default', groupBy: 'workspace' });
    const MIN_KEEP_TOP = 0;
    const MAX_KEEP_TOP = 999;

    const ZH_DICT = {
      'section.title': '隐藏空工作区配置',
      'enabled.title': '隐藏过滤后没有对话的工作区',
      'enabled.description': '开启后，侧边栏工作区列表会隐藏当前过滤条件下没有可见对话的工作区。',
      'keepTop.title': '保留排序前 N 个工作区',
      'keepTop.description': '即使过滤后没有对话，排序靠前的前 N 个工作区仍会保留显示（默认为 1；设为 0 可隐藏全部空工作区）。工作区树模式下按展示树顺序计算。',
      'keepTop.decrease': '减少保留数量',
      'keepTop.increase': '增加保留数量',
      'keepTop.inputAria': '保留排序前 N 个工作区',
      'keepTop.error': '请输入 {min} 到 {max} 之间的整数。',
      'status.loading': '正在等待工作区与对话列表就绪…',
      'status.disabled': '当前已关闭隐藏，共 {total} 个工作区全部显示。',
      'status.flat': '当前为平铺列表视图，不按工作区分组（共 {total} 个工作区，其中过滤后为空 {empty} 个）。',
      'status.onlyArchived': '当前为“仅显示已归档”视图，系统已自动隐藏无归档对话的工作区（共 {total} 个工作区）。',
      'status.summary': '当前过滤（{filter}）：共 {total} 个工作区，过滤后为空 {empty} 个，已隐藏 {hidden} 个',
      'status.keptRank': '，保留前 N 个中的 {n} 个空工作区',
      'status.keptAncestor': '，因含可见子工作区保留 {n} 个父级',
      'filter.default': '隐藏已归档',
      'filter.show': '显示已归档',
      'filter.only': '仅显示已归档',
      'hint.autosave': '修改自动保存至当前浏览器并即时生效。',
      'hint.saveFailed': '当前浏览器无法写入本地存储，修改仅在当前页面会话内生效。',
      'action.reset': '恢复默认',
    };

    const EN_DICT = {
      'section.title': 'Hide empty workspaces',
      'enabled.title': 'Hide workspaces with no filtered sessions',
      'enabled.description': 'When enabled, workspaces without any visible sessions under the current filter are hidden from the sidebar.',
      'keepTop.title': 'Keep top N workspaces',
      'keepTop.description': 'Always keep the first N workspaces in sorted order even when empty after filtering (default 1; set to 0 to hide all empty workspaces). In tree mode, order follows the displayed tree.',
      'keepTop.decrease': 'Decrease kept workspace count',
      'keepTop.increase': 'Increase kept workspace count',
      'keepTop.inputAria': 'Number of top sorted workspaces to keep visible',
      'keepTop.error': 'Enter an integer between {min} and {max}.',
      'status.loading': 'Waiting for workspaces and sessions to finish loading…',
      'status.disabled': 'Hiding is paused. All {total} workspaces are shown.',
      'status.flat': 'Flat list view is active ({total} workspaces, {empty} empty after filtering).',
      'status.onlyArchived': 'Only-archived filter is active; empty workspaces are already excluded by DSH ({total} workspaces).',
      'status.summary': 'Filter ({filter}): {total} workspaces, {empty} empty, {hidden} hidden',
      'status.keptRank': ', {n} kept in top N',
      'status.keptAncestor': ', {n} kept for nested children',
      'filter.default': 'Hide archived',
      'filter.show': 'Show archived',
      'filter.only': 'Only archived',
      'hint.autosave': 'Changes save automatically in this browser and apply immediately.',
      'hint.saveFailed': 'Browser storage is unavailable; changes apply only for this page session.',
      'action.reset': 'Reset defaults',
    };

    const PANEL_CSS = [
      '.hew-panel {',
      '  border: 0.5px solid var(--dsw-alias-border-l2);',
      '  border-radius: 12px;',
      '  background: var(--dsw-alias-bg-layer-1);',
      '  padding: 4px 16px;',
      '  color: var(--dsw-alias-label-primary);',
      '}',
      '.hew-row {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 20px;',
      '  padding: 14px 0;',
      '  border-bottom: 0.5px solid var(--dsw-alias-border-l1);',
      '}',
      '.hew-row:last-child {',
      '  border-bottom: none;',
      '}',
      '.hew-row-wrap {',
      '  flex-wrap: wrap;',
      '  gap: 12px 20px;',
      '}',
      '.hew-text {',
      '  flex: 1 1 200px;',
      '  min-width: 0;',
      '}',
      '.hew-title {',
      '  font-size: 14px;',
      '  font-weight: 500;',
      '  line-height: 20px;',
      '  color: var(--dsw-alias-label-primary);',
      '}',
      '.hew-desc {',
      '  margin-top: 3px;',
      '  font-size: 12px;',
      '  line-height: 18px;',
      '  color: var(--dsw-alias-label-secondary);',
      '}',
      '.hew-error {',
      '  margin-top: 6px;',
      '  font-size: 12px;',
      '  line-height: 18px;',
      '  color: var(--dsw-alias-state-error-primary);',
      '}',
      '.hew-switch {',
      '  box-sizing: border-box;',
      '  position: relative;',
      '  flex: 0 0 auto;',
      '  width: 36px;',
      '  height: 20px;',
      '  padding: 2px;',
      '  border: 0;',
      '  border-radius: 999px;',
      '  background: var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));',
      '  cursor: pointer;',
      '  transition: background-color 120ms ease;',
      '}',
      '.hew-switch[aria-checked="true"] {',
      '  background: var(--dsw-alias-brand-primary);',
      '}',
      '.hew-switch:focus-visible {',
      '  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)));',
      '  outline-offset: 2px;',
      '}',
      '.hew-thumb {',
      '  display: block;',
      '  width: 16px;',
      '  height: 16px;',
      '  border-radius: 50%;',
      '  background: var(--dsw-alias-switch-thumb, var(--dsw-alias-bg-base));',
      '  transition: transform 120ms ease;',
      '}',
      '.hew-switch[aria-checked="true"] .hew-thumb {',
      '  background: var(--dsw-alias-label-primary-foreground, #ffffff);',
      '  transform: translateX(16px);',
      '}',
      '.hew-stepper {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  flex: 0 0 auto;',
      '  height: 32px;',
      '  border: 0.5px solid var(--dsw-alias-border-l2);',
      '  border-radius: 8px;',
      '  background: var(--dsw-alias-bg-base);',
      '  overflow: hidden;',
      '}',
      '.hew-stepper-invalid {',
      '  border-color: var(--dsw-alias-state-error-primary);',
      '}',
      '.hew-stepper-disabled {',
      '  opacity: 0.5;',
      '}',
      '.hew-step-btn {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  width: 30px;',
      '  height: 100%;',
      '  padding: 0;',
      '  border: 0;',
      '  background: transparent;',
      '  color: var(--dsw-alias-label-primary);',
      '  font-size: 15px;',
      '  line-height: 1;',
      '  cursor: pointer;',
      '}',
      '.hew-step-btn:hover:not(:disabled) {',
      '  background: var(--dsw-alias-bg-layer-2);',
      '}',
      '.hew-step-btn:disabled {',
      '  cursor: not-allowed;',
      '  color: var(--dsw-alias-label-secondary);',
      '  opacity: 0.5;',
      '}',
      '.hew-stepper-disabled .hew-step-btn:disabled {',
      '  opacity: 1;',
      '}',
      '.hew-step-btn:focus-visible,',
      '.hew-num-input:focus-visible,',
      '.hew-reset-btn:focus-visible {',
      '  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)));',
      '  outline-offset: -2px;',
      '}',
      '.hew-num-input {',
      '  box-sizing: border-box;',
      '  width: 48px;',
      '  height: 100%;',
      '  padding: 0 4px;',
      '  border: 0;',
      '  border-left: 0.5px solid var(--dsw-alias-border-l1);',
      '  border-right: 0.5px solid var(--dsw-alias-border-l1);',
      '  background: transparent;',
      '  color: var(--dsw-alias-label-primary);',
      '  font-size: 13px;',
      '  font-variant-numeric: tabular-nums;',
      '  text-align: center;',
      '  outline: none;',
      '}',
      '.hew-footer {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px 16px;',
      '  padding: 12px 0;',
      '}',
      '.hew-status {',
      '  font-size: 12px;',
      '  line-height: 18px;',
      '  color: var(--dsw-alias-label-secondary);',
      '}',
      '.hew-status-strong {',
      '  color: var(--dsw-alias-label-primary);',
      '}',
      '.hew-hint {',
      '  margin-top: 2px;',
      '  font-size: 12px;',
      '  line-height: 18px;',
      '  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));',
      '}',
      '.hew-hint-warn {',
      '  color: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-error-primary));',
      '}',
      '.hew-reset-btn {',
      '  flex: 0 0 auto;',
      '  height: 28px;',
      '  padding: 0 12px;',
      '  border: 0.5px solid var(--dsw-alias-border-l2);',
      '  border-radius: 6px;',
      '  background: transparent;',
      '  color: var(--dsw-alias-label-primary);',
      '  font-size: 12px;',
      '  line-height: 1;',
      '  cursor: pointer;',
      '}',
      '.hew-reset-btn:hover:not(:disabled) {',
      '  background: var(--dsw-alias-bg-layer-2);',
      '}',
      '.hew-reset-btn:disabled {',
      '  cursor: default;',
      '  opacity: 0.45;',
      '}',
      '@media (pointer: coarse) {',
      '  .hew-num-input {',
      '    font-size: 16px;',
      '  }',
      '}',
      '@media (prefers-reduced-motion: reduce) {',
      '  .hew-switch,',
      '  .hew-thumb {',
      '    transition: none;',
      '  }',
      '}',
    ].join('\n');

    function cssEscape(value) {
      if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
        return CSS.escape(value);
      }
      return String(value).replace(/["\\\n\r\f]/g, '\\$&');
    }

    function normalizeArchivedFilter(value) {
      return value === 'show' || value === 'only' ? value : 'default';
    }

    function normalizeGroupBy(value) {
      return value === 'workspace-tree' || value === 'flat' ? value : 'workspace';
    }

    function normalizeKeepTop(value) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return DEFAULT_PREFS.keepTopCount;
      const n = Math.floor(value);
      if (n < MIN_KEEP_TOP) return MIN_KEEP_TOP;
      if (n > MAX_KEEP_TOP) return MAX_KEEP_TOP;
      return n;
    }

    function readRawLocalStorage(key) {
      try {
        if (typeof localStorage === 'undefined') return null;
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    }

    function parsePrefs(raw) {
      if (!raw) return DEFAULT_PREFS;
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return DEFAULT_PREFS;
        return {
          enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : DEFAULT_PREFS.enabled,
          keepTopCount: normalizeKeepTop(parsed.keepTopCount),
        };
      } catch {
        return DEFAULT_PREFS;
      }
    }

    function parseWorkspaceView(raw) {
      if (!raw) return DEFAULT_VIEW;
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return DEFAULT_VIEW;
        return {
          archivedFilter: normalizeArchivedFilter(parsed.archivedFilter),
          groupBy: normalizeGroupBy(parsed.groupBy),
        };
      } catch {
        return DEFAULT_VIEW;
      }
    }

    function folderPath(p) {
      const s = String(p || '');
      const isWindows = /^[A-Za-z]:[/\\]/.test(s) || s.startsWith('\\\\');
      return (isWindows ? s.replaceAll('\\', '/') : s).replace(/\/+$/, '');
    }

    function owningParentFolder(targetPath, parentPaths) {
      if (typeof targetPath !== 'string' || targetPath.length === 0) return undefined;
      const child = folderPath(targetPath);
      let owner;
      let bestLen = -1;
      for (const candidate of parentPaths) {
        if (typeof candidate !== 'string' || candidate.length === 0) continue;
        const root = folderPath(candidate);
        if (root.length > bestLen && child !== root && child.startsWith(root + '/')) {
          owner = candidate;
          bestLen = root.length;
        }
      }
      return owner;
    }

    /**
     * Build parent map and visual DFS pre-order matching WorkspaceBrowser's
     * nested tree layout (root workspaces in Host order, children nested under
     * their nearest registered ancestor).
     */
    function buildTreeOrder(items) {
      const idByPath = new Map();
      for (const ws of items) {
        if (typeof ws.path === 'string' && ws.path.length > 0) {
          idByPath.set(ws.path, ws.workspaceId);
        }
      }
      const allPaths = Array.from(idByPath.keys());
      const parentOf = new Map();
      const childrenOf = new Map();
      for (const ws of items) {
        const parentPath = owningParentFolder(ws.path, allPaths);
        const parentId = parentPath === undefined ? undefined : idByPath.get(parentPath);
        if (parentId !== undefined) parentOf.set(ws.workspaceId, parentId);
        let siblings = childrenOf.get(parentId);
        if (!siblings) {
          siblings = [];
          childrenOf.set(parentId, siblings);
        }
        siblings.push(ws);
      }
      const ordered = [];
      const visited = new Set();
      function visit(ws) {
        if (visited.has(ws.workspaceId)) return;
        visited.add(ws.workspaceId);
        ordered.push(ws);
        const kids = childrenOf.get(ws.workspaceId);
        if (kids) {
          for (const child of kids) visit(child);
        }
      }
      const roots = childrenOf.get(undefined) || [];
      for (const root of roots) visit(root);
      // Fallback for any pathological cycle.
      for (const ws of items) visit(ws);
      return { parentOf, ordered, roots };
    }

    function currentRowSessionId(list) {
      if (!list || !list.byId) return undefined;
      const rows = Object.values(list.byId);
      let session = rows.find(row => row && row.retainedBy && (row.retainedBy.mainView || 0) > 0);
      const seen = new Set();
      while (
        session &&
        (session.origin === 'subagent' || session.origin === 'side') &&
        session.parentId !== undefined &&
        !seen.has(session.id)
      ) {
        seen.add(session.id);
        const parent = list.byId[session.parentId];
        if (!parent) break;
        session = parent;
      }
      return session ? session.id : undefined;
    }

    function sessionVisible(summary, currentId, archivedSet, archivedFilter) {
      if (!summary) return false;
      if (summary.origin === 'subagent' || summary.origin === 'side') return false;
      if (summary.blank && summary.id !== currentId) return false;
      if (archivedFilter === 'default') return !archivedSet.has(summary.id);
      if (archivedFilter === 'show') return true;
      if (archivedFilter === 'only') return archivedSet.has(summary.id);
      return !archivedSet.has(summary.id);
    }

    function computeVisibility(input) {
      const {
        list,
        workspaces,
        archivedSessionIds,
        workspaceReady,
        viewState,
        prefs,
      } = input;
      const listReady = Boolean(list && list.phase === 'ready' && list.byId);
      const items = Array.isArray(workspaces) ? workspaces : [];
      const archivedFilter = viewState.archivedFilter;
      const groupBy = viewState.groupBy;
      const enabled = prefs.enabled;
      const keepTopCount = normalizeKeepTop(prefs.keepTopCount);

      if (!workspaceReady || !listReady) {
        return {
          ready: false,
          totalWorkspaces: items.length,
          emptyWorkspaces: 0,
          hiddenIds: [],
          firstVisibleRootId: undefined,
          keptByRankCount: 0,
          keptAsAncestorCount: 0,
          archivedFilter,
          groupBy,
        };
      }

      const archivedSet = new Set(Array.isArray(archivedSessionIds) ? archivedSessionIds : []);
      // Matches deriveGroups / groupByWorkspace in tree.ts: retained blank row stays
      // visible in the sidebar even while a full panel (like Plugins) is open.
      const currentId = currentRowSessionId(list);
      const tree = groupBy === 'workspace-tree' && items.length > 0
        ? buildTreeOrder(items)
        : { parentOf: new Map(), ordered: items, roots: items };
      const rankedItems = tree.ordered;

      const emptyIds = [];
      const visibleSet = new Set();
      const keptByRankSet = new Set();

      for (let i = 0; i < rankedItems.length; i += 1) {
        const ws = rankedItems[i];
        const sessionIds = Array.isArray(ws.sessionIds) ? ws.sessionIds : [];
        let ownCount = 0;
        for (let j = 0; j < sessionIds.length; j += 1) {
          const summary = list.byId[sessionIds[j]];
          if (sessionVisible(summary, currentId, archivedSet, archivedFilter)) {
            ownCount += 1;
          }
        }
        if (ownCount === 0) {
          emptyIds.push(ws.workspaceId);
          if (i < keepTopCount) {
            visibleSet.add(ws.workspaceId);
            keptByRankSet.add(ws.workspaceId);
          }
        } else {
          visibleSet.add(ws.workspaceId);
        }
      }

      if (!enabled || groupBy === 'flat' || archivedFilter === 'only') {
        return {
          ready: true,
          totalWorkspaces: items.length,
          emptyWorkspaces: emptyIds.length,
          hiddenIds: [],
          firstVisibleRootId: undefined,
          keptByRankCount: 0,
          keptAsAncestorCount: 0,
          archivedFilter,
          groupBy,
        };
      }

      const keptAsAncestorSet = new Set();
      if (groupBy === 'workspace-tree' && items.length > 0) {
        const initialVisible = Array.from(visibleSet);
        for (const id of initialVisible) {
          const seen = new Set([id]);
          let ancestor = tree.parentOf.get(id);
          while (ancestor !== undefined && !seen.has(ancestor)) {
            seen.add(ancestor);
            if (!visibleSet.has(ancestor)) {
              visibleSet.add(ancestor);
              keptAsAncestorSet.add(ancestor);
            }
            ancestor = tree.parentOf.get(ancestor);
          }
        }
      }

      const hiddenIds = [];
      for (const ws of rankedItems) {
        if (!visibleSet.has(ws.workspaceId)) {
          hiddenIds.push(ws.workspaceId);
        }
      }

      // If the DOM's first root workspace is hidden, clear the trailing sibling margin-top.
      let firstVisibleRootId;
      if (tree.roots.length > 0 && !visibleSet.has(tree.roots[0].workspaceId)) {
        const firstVisible = tree.roots.find(ws => visibleSet.has(ws.workspaceId));
        if (firstVisible) firstVisibleRootId = firstVisible.workspaceId;
      }

      return {
        ready: true,
        totalWorkspaces: items.length,
        emptyWorkspaces: emptyIds.length,
        hiddenIds,
        firstVisibleRootId,
        keptByRankCount: keptByRankSet.size,
        keptAsAncestorCount: keptAsAncestorSet.size,
        archivedFilter,
        groupBy,
      };
    }

    /**
     * Build CSS rules matching DSH's actual sidebar DOM structure:
     * - Real Workspace rows sit inside HoverCard's <span> wrapper:
     *   [data-sidebar-list-area] [role="tree"] > div.groupSection > span > div[data-row-key="workspace:<id>"]
     * - Nested child Workspaces sit inside [role="group"] > div.groupSection.
     * Direct-child variants are also included defensively if HoverCard is absent.
     */
    function buildHideCss(hiddenIds, firstVisibleRootId) {
      const rules = [];
      if (hiddenIds && hiddenIds.length > 0) {
        const selectors = [];
        for (const id of hiddenIds) {
          const attrVal = cssEscape('workspace:' + id);
          selectors.push(
            '[data-sidebar-list-area] [role="tree"] > div:has(> span > [data-row-key="' + attrVal + '"])',
            '[data-sidebar-list-area] [role="tree"] > div:has(> [data-row-key="' + attrVal + '"])',
            '[data-sidebar-list-area] [role="tree"] [role="group"] > div:has(> span > [data-row-key="' + attrVal + '"])',
            '[data-sidebar-list-area] [role="tree"] [role="group"] > div:has(> [data-row-key="' + attrVal + '"])',
          );
        }
        rules.push(selectors.join(',\n') + ' { display: none !important; }');
      }
      if (firstVisibleRootId !== undefined) {
        const firstAttr = cssEscape('workspace:' + firstVisibleRootId);
        rules.push([
          '[data-sidebar-list-area] [role="tree"] > div:has(> span > [data-row-key="' + firstAttr + '"])',
          '[data-sidebar-list-area] [role="tree"] > div:has(> [data-row-key="' + firstAttr + '"])',
        ].join(',\n') + ' { margin-top: 0 !important; }');
      }
      return rules.join('\n');
    }

    function createExternalStore(readSnapshot, writeValue) {
      let current = readSnapshot();
      const listeners = new Set();

      function emitIfChanged() {
        const next = readSnapshot();
        if (sameShallow(current, next)) return;
        current = next;
        for (const listener of listeners) listener();
      }

      return {
        getSnapshot: () => current,
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        sync: emitIfChanged,
        set(next) {
          current = next;
          if (writeValue) writeValue(next);
          for (const listener of listeners) listener();
        },
      };
    }

    function sameShallow(a, b) {
      if (a === b) return true;
      if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
      const keysA = Object.keys(a);
      const keysB = Object.keys(b);
      if (keysA.length !== keysB.length) return false;
      for (const k of keysA) {
        if (a[k] !== b[k]) return false;
      }
      return true;
    }

    function useVisibility(props, prefsStore, viewStore) {
      const prefs = React.useSyncExternalStore(prefsStore.subscribe, prefsStore.getSnapshot, prefsStore.getSnapshot);
      const viewState = React.useSyncExternalStore(viewStore.subscribe, viewStore.getSnapshot, viewStore.getSnapshot);
      const list = props.useSessions(s => s);
      const workspaces = props.useWorkspaces(s => s.items);
      const archivedSessionIds = props.useWorkspaces(s => s.archivedSessionIds);
      const workspacePhase = props.useWorkspaces(s => s.phase);
      const workspaceStreamState = props.useWorkspaces(s => s.state);
      const workspaceReady = workspacePhase === 'ready' && workspaceStreamState !== 'loading';

      const result = React.useMemo(() => computeVisibility({
        list,
        workspaces,
        archivedSessionIds,
        workspaceReady,
        viewState,
        prefs,
      }), [list, workspaces, archivedSessionIds, workspaceReady, viewState, prefs]);

      return { prefs, viewState, result };
    }

    function parseKeepTopDraft(text) {
      const trimmed = text.trim();
      if (!/^\d+$/.test(trimmed)) return null;
      const value = Number(trimmed);
      if (!Number.isSafeInteger(value) || value < MIN_KEEP_TOP || value > MAX_KEEP_TOP) return null;
      return value;
    }

    return {
      inject: ['slots', 'locale'],
      // Exported for pure unit verification without altering runtime behavior.
      __test__: {
        computeVisibility,
        buildHideCss,
        buildTreeOrder,
        parsePrefs,
        parseWorkspaceView,
        owningParentFolder,
        sessionVisible,
        currentRowSessionId,
      },
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, 'zh', ZH_DICT), 'hide-empty-workspaces: locale zh');
        ctx.effect(() => ctx.locale.register(NS, 'en', EN_DICT), 'hide-empty-workspaces: locale en');

        const saveErrorStore = createExternalStore(() => ({ failed: false }));
        const prefsStore = createExternalStore(
          () => parsePrefs(readRawLocalStorage(PREFS_KEY)),
          (next) => {
            try {
              if (typeof localStorage !== 'undefined') {
                localStorage.setItem(PREFS_KEY, JSON.stringify(next));
                if (saveErrorStore.getSnapshot().failed) saveErrorStore.set({ failed: false });
              }
            } catch {
              if (!saveErrorStore.getSnapshot().failed) saveErrorStore.set({ failed: true });
            }
          },
        );
        const viewStore = createExternalStore(
          () => parseWorkspaceView(readRawLocalStorage(WORKSPACE_VIEW_KEY)),
        );

        let hideStyleEl = null;
        let lastCss = '';
        function applyHideCss(cssText) {
          if (typeof document === 'undefined' || !document.head) return;
          if (!hideStyleEl) {
            hideStyleEl = document.createElement('style');
            hideStyleEl.setAttribute('data-dsh-plugin', PKG_NAME);
            hideStyleEl.setAttribute('data-role', 'sidebar-hide-rules');
            document.head.appendChild(hideStyleEl);
          }
          if (cssText !== lastCss) {
            lastCss = cssText;
            hideStyleEl.textContent = cssText;
          }
        }

        ctx.effect(() => {
          if (typeof document === 'undefined' || !document.head) return () => {};
          const panelStyle = document.createElement('style');
          panelStyle.setAttribute('data-dsh-plugin', PKG_NAME);
          panelStyle.setAttribute('data-role', 'config-panel-styles');
          panelStyle.textContent = PANEL_CSS;
          document.head.appendChild(panelStyle);
          return () => {
            panelStyle.remove();
            if (hideStyleEl) {
              hideStyleEl.remove();
              hideStyleEl = null;
              lastCss = '';
            }
          };
        }, 'hide-empty-workspaces: styles');

        ctx.effect(() => {
          if (typeof window === 'undefined') return () => {};
          let active = true;
          const syncAll = () => {
            viewStore.sync();
            prefsStore.sync();
          };
          const onStorage = (event) => {
            if (!active) return;
            if (event.key === null || event.key === WORKSPACE_VIEW_KEY) viewStore.sync();
            if (event.key === null || event.key === PREFS_KEY) prefsStore.sync();
          };
          const onFocus = () => {
            if (!active) return;
            syncAll();
          };
          window.addEventListener('storage', onStorage);
          window.addEventListener('focus', onFocus);

          const restorers = [];
          try {
            if (typeof Storage !== 'undefined') {
              if (typeof Storage.prototype.setItem === 'function') {
                const origSetItem = Storage.prototype.setItem;
                const wrappedSetItem = function (key, value) {
                  const res = origSetItem.apply(this, arguments);
                  if (active && typeof localStorage !== 'undefined' && this === localStorage) {
                    if (key === WORKSPACE_VIEW_KEY) viewStore.sync();
                    else if (key === PREFS_KEY) prefsStore.sync();
                  }
                  return res;
                };
                Storage.prototype.setItem = wrappedSetItem;
                restorers.push(() => {
                  if (Storage.prototype.setItem === wrappedSetItem) {
                    Storage.prototype.setItem = origSetItem;
                  }
                });
              }
              if (typeof Storage.prototype.removeItem === 'function') {
                const origRemoveItem = Storage.prototype.removeItem;
                const wrappedRemoveItem = function (key) {
                  const res = origRemoveItem.apply(this, arguments);
                  if (active && typeof localStorage !== 'undefined' && this === localStorage) {
                    if (key === WORKSPACE_VIEW_KEY) viewStore.sync();
                    else if (key === PREFS_KEY) prefsStore.sync();
                  }
                  return res;
                };
                Storage.prototype.removeItem = wrappedRemoveItem;
                restorers.push(() => {
                  if (Storage.prototype.removeItem === wrappedRemoveItem) {
                    Storage.prototype.removeItem = origRemoveItem;
                  }
                });
              }
              if (typeof Storage.prototype.clear === 'function') {
                const origClear = Storage.prototype.clear;
                const wrappedClear = function () {
                  const res = origClear.apply(this, arguments);
                  if (active && typeof localStorage !== 'undefined' && this === localStorage) {
                    syncAll();
                  }
                  return res;
                };
                Storage.prototype.clear = wrappedClear;
                restorers.push(() => {
                  if (Storage.prototype.clear === wrappedClear) {
                    Storage.prototype.clear = origClear;
                  }
                });
              }
            }
          } catch {
            // Fall back to storage/focus events if Storage.prototype is non-writable.
          }

          return () => {
            active = false;
            window.removeEventListener('storage', onStorage);
            window.removeEventListener('focus', onFocus);
            for (const restore of restorers) restore();
          };
        }, 'hide-empty-workspaces: storage sync');

        function SidebarFilterObserver(props) {
          const { result } = useVisibility(props, prefsStore, viewStore);
          const cssText = React.useMemo(
            () => buildHideCss(result.hiddenIds, result.firstVisibleRootId),
            [result.hiddenIds, result.firstVisibleRootId],
          );
          React.useEffect(() => {
            applyHideCss(cssText);
          }, [cssText]);
          React.useEffect(() => () => { applyHideCss(''); }, []);
          return null;
        }

        function ConfigPanel(props) {
          if (props.view === 'summary') return null;
          const t = props.t;
          const { prefs, result } = useVisibility(props, prefsStore, viewStore);
          const saveError = React.useSyncExternalStore(
            saveErrorStore.subscribe,
            saveErrorStore.getSnapshot,
            saveErrorStore.getSnapshot,
          );
          const [draft, setDraft] = React.useState(() => String(prefs.keepTopCount));
          const [invalid, setInvalid] = React.useState(false);
          const baseId = React.useId();
          const keepTopDescId = baseId + '-desc';
          const keepTopErrorId = baseId + '-error';

          React.useEffect(() => {
            setDraft(String(prefs.keepTopCount));
            setInvalid(false);
          }, [prefs.keepTopCount]);

          const isDefault = prefs.enabled === DEFAULT_PREFS.enabled && prefs.keepTopCount === DEFAULT_PREFS.keepTopCount;

          function updateEnabled(nextEnabled) {
            prefsStore.set({ enabled: nextEnabled, keepTopCount: prefs.keepTopCount });
          }

          function commitKeepTop(nextValue) {
            const clamped = normalizeKeepTop(nextValue);
            setDraft(String(clamped));
            setInvalid(false);
            if (clamped !== prefs.keepTopCount) {
              prefsStore.set({ enabled: prefs.enabled, keepTopCount: clamped });
            }
          }

          function revertOrCommitDraft() {
            const parsed = parseKeepTopDraft(draft);
            if (parsed === null) {
              setDraft(String(prefs.keepTopCount));
              setInvalid(false);
            } else {
              commitKeepTop(parsed);
            }
          }

          function onDraftChange(event) {
            const value = event.target.value;
            setDraft(value);
            const parsed = parseKeepTopDraft(value);
            if (parsed === null) {
              setInvalid(true);
              return;
            }
            setInvalid(false);
            if (parsed !== prefs.keepTopCount) {
              prefsStore.set({ enabled: prefs.enabled, keepTopCount: parsed });
            }
          }

          function onDraftKeyDown(event) {
            if (event.key === 'ArrowUp') {
              event.preventDefault();
              commitKeepTop(prefs.keepTopCount + 1);
            } else if (event.key === 'ArrowDown') {
              event.preventDefault();
              commitKeepTop(prefs.keepTopCount - 1);
            } else if (event.key === 'Enter') {
              event.preventDefault();
              revertOrCommitDraft();
            } else if (event.key === 'Escape') {
              setDraft(String(prefs.keepTopCount));
              setInvalid(false);
            }
          }

          function onReset() {
            setInvalid(false);
            setDraft(String(DEFAULT_PREFS.keepTopCount));
            prefsStore.set({ enabled: DEFAULT_PREFS.enabled, keepTopCount: DEFAULT_PREFS.keepTopCount });
          }

          let statusText;
          if (!result.ready) {
            statusText = t('status.loading');
          } else if (!prefs.enabled) {
            statusText = t('status.disabled', { total: result.totalWorkspaces });
          } else if (result.groupBy === 'flat') {
            statusText = t('status.flat', { total: result.totalWorkspaces, empty: result.emptyWorkspaces });
          } else if (result.archivedFilter === 'only') {
            statusText = t('status.onlyArchived', { total: result.totalWorkspaces });
          } else {
            const filterLabel = t('filter.' + result.archivedFilter);
            statusText = t('status.summary', {
              filter: filterLabel,
              total: result.totalWorkspaces,
              empty: result.emptyWorkspaces,
              hidden: result.hiddenIds.length,
            });
            if (result.keptByRankCount > 0) {
              statusText += t('status.keptRank', { n: result.keptByRankCount });
            }
            if (result.keptAsAncestorCount > 0) {
              statusText += t('status.keptAncestor', { n: result.keptAsAncestorCount });
            }
          }

          const stepperClass = 'hew-stepper'
            + (invalid ? ' hew-stepper-invalid' : '')
            + (!prefs.enabled ? ' hew-stepper-disabled' : '');

          return h('div', { className: 'hew-panel', role: 'region', 'aria-label': t('section.title') },
            h('div', { className: 'hew-row' },
              h('div', { className: 'hew-text' },
                h('div', { className: 'hew-title' }, t('enabled.title')),
                h('div', { className: 'hew-desc' }, t('enabled.description')),
              ),
              h('button', {
                type: 'button',
                role: 'switch',
                className: 'hew-switch',
                'aria-checked': prefs.enabled,
                'aria-label': t('enabled.title'),
                onClick: () => updateEnabled(!prefs.enabled),
              }, h('span', { className: 'hew-thumb' })),
            ),
            h('div', { className: 'hew-row hew-row-wrap' },
              h('div', { className: 'hew-text' },
                h('div', { className: 'hew-title' }, t('keepTop.title')),
                h('div', { id: keepTopDescId, className: 'hew-desc' }, t('keepTop.description')),
                invalid ? h('div', { id: keepTopErrorId, className: 'hew-error', role: 'alert' },
                  t('keepTop.error', { min: MIN_KEEP_TOP, max: MAX_KEEP_TOP })) : null,
              ),
              h('div', { className: stepperClass },
                h('button', {
                  type: 'button',
                  className: 'hew-step-btn',
                  disabled: !prefs.enabled || prefs.keepTopCount <= MIN_KEEP_TOP,
                  'aria-label': t('keepTop.decrease'),
                  onClick: () => commitKeepTop(prefs.keepTopCount - 1),
                }, '−'),
                h('input', {
                  type: 'text',
                  inputMode: 'numeric',
                  role: 'spinbutton',
                  className: 'hew-num-input',
                  disabled: !prefs.enabled,
                  value: draft,
                  'aria-label': t('keepTop.inputAria'),
                  'aria-valuemin': MIN_KEEP_TOP,
                  'aria-valuemax': MAX_KEEP_TOP,
                  'aria-valuenow': prefs.keepTopCount,
                  'aria-invalid': invalid ? 'true' : undefined,
                  'aria-describedby': invalid ? keepTopDescId + ' ' + keepTopErrorId : keepTopDescId,
                  onChange: onDraftChange,
                  onBlur: revertOrCommitDraft,
                  onKeyDown: onDraftKeyDown,
                }),
                h('button', {
                  type: 'button',
                  className: 'hew-step-btn',
                  disabled: !prefs.enabled || prefs.keepTopCount >= MAX_KEEP_TOP,
                  'aria-label': t('keepTop.increase'),
                  onClick: () => commitKeepTop(prefs.keepTopCount + 1),
                }, '+'),
              ),
            ),
            h('div', { className: 'hew-footer' },
              h('div', { className: 'hew-text' },
                h('div', {
                  className: 'hew-status' + (result.ready && prefs.enabled ? ' hew-status-strong' : ''),
                  role: 'status',
                  'aria-live': 'polite',
                }, statusText),
                h('div', {
                  className: 'hew-hint' + (saveError.failed ? ' hew-hint-warn' : ''),
                }, saveError.failed ? t('hint.saveFailed') : t('hint.autosave')),
              ),
              h('button', {
                type: 'button',
                className: 'hew-reset-btn',
                disabled: isDefault,
                onClick: onReset,
              }, t('action.reset')),
            ),
          );
        }

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'hide-empty-workspaces.observer',
          order: 100,
        }, SidebarFilterObserver));

        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: PKG_NAME,
          locale: NS,
        }, ConfigPanel));
      },
    };
  },
});
