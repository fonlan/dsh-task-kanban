import { describe, expect, it } from 'vitest'
import type { Context } from '@deepseek-ai/cordis'
import { KanbanRunner } from '../src/server/runner.js'
import type { TaskStore } from '../src/server/task-store.js'
import type { KanbanSettingsFace } from '../src/server/settings.js'

const WS = '/tmp/kanban-ws'

function makeRunner(ctx: Context): KanbanRunner {
  const settings = {
    get: () => ({ maxParallelWorkers: 1 }),
    defaultModelRoute: () => ({}),
  } as unknown as KanbanSettingsFace
  return new KanbanRunner(ctx, {} as TaskStore, settings)
}

function listWorkspaces(runner: KanbanRunner): Promise<Array<{ title: string; path: string }>> {
  return (runner as unknown as { workspaceList(): Promise<Array<{ title: string; path: string }>> }).workspaceList()
}

function workspaceCtx(registry: unknown): Context {
  return {
    get: (name: string) => (name === 'workspaceRegistry' ? registry : undefined),
  } as unknown as Context
}

describe('KanbanRunner workspace path resolution', () => {
  it('keeps reading the legacy Workspace.path on dsh <= 0.3', async () => {
    const runner = makeRunner(workspaceCtx({ list: () => [{ title: 'legacy', path: WS }] }))
    expect(await listWorkspaces(runner)).toEqual([{ title: 'legacy', path: WS }])
  })

  it('reads the default environment main directory on dsh 0.4', async () => {
    const calls: string[] = []
    const runner = makeRunner(workspaceCtx({
      list: () => [{ title: 'multi-folder', defaultEnvironmentId: 'env-default' }],
      environments: {
        mainDirectory: (id: string) => {
          calls.push(id)
          return WS
        },
      },
    }))
    expect(await listWorkspaces(runner)).toEqual([{ title: 'multi-folder', path: WS }])
    expect(calls).toEqual(['env-default'])
  })

  it('skips a workspace whose main directory cannot be resolved', async () => {
    const runner = makeRunner(workspaceCtx({
      list: () => [{ title: 'broken', defaultEnvironmentId: 'missing' }],
      environments: { mainDirectory: () => { throw new Error('unknown environment') } },
    }))
    expect(await listWorkspaces(runner)).toEqual([])
  })
})
