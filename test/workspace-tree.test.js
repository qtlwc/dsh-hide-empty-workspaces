import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

let helpers;
runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
  window: { __ModuleLoader__: { load: ({ factory }) => { helpers = factory(() => ({})).__test__; } } },
});
const { buildTreeOrder, computeVisibility } = helpers;

test('a missing or empty path does not claim real workspace paths', () => {
  const tree = buildTreeOrder([
    { workspaceId: 'no-path' },
    { workspaceId: 'empty-path', path: '' },
    { workspaceId: 'project', path: '/projects/project' },
  ]);
  assert.equal(tree.parentOf.get('project'), undefined);
  assert.deepEqual(Array.from(tree.roots, (item) => item.workspaceId), ['no-path', 'empty-path', 'project']);
});

test('the last workspace at a shared path keeps its visible descendants', () => {
  const workspaces = [
    { workspaceId: 'first-root', path: '/' },
    { workspaceId: 'last-root', path: '/' },
    { workspaceId: 'project', path: '/project', sessionIds: ['session'] },
  ];
  const result = computeVisibility({
    list: { phase: 'ready', byId: { session: { id: 'session' } } },
    workspaces,
    workspaceReady: true,
    viewState: { groupBy: 'workspace-tree', archivedFilter: 'default' },
    prefs: { enabled: true, keepTopCount: 0 },
  });
  assert.deepEqual(Array.from(result.hiddenIds), ['first-root']);
  assert.equal(result.firstVisibleRootId, 'last-root');
  assert.equal(result.keptAsAncestorCount, 1);
});
