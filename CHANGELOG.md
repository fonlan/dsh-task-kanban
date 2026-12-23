# 变更记录

兼容性一栏列出该版本支持的 DSH 宿主版本区间。

## 0.2.16

**兼容性**：dsh `^0.1.5-rc.2 || ^0.2.0-rc.1 || ^0.2.1-alpha.1 || ^0.2.1-rc.2 || ^0.2.1-rc.3 || ^0.2.1-rc.5 || ^0.2.2-rc.3 || ^0.3.0-rc.1 || ^0.4.0-alpha.1` —— 已在 DSH `0.4.0-alpha.1`（npm CLI，隔离 web profile）上验证。

**变更**
- 构建基线 `@deepseek-ai/*` 从 `0.3.0-rc.1` 升到 `0.4.0-alpha.1`；`@deepseek-ai/cordis` `4.2.0` → `4.2.2-alpha.3`、`@deepseek-ai/schemastery` `3.20.0` → `3.20.2-alpha.3`；每个 DSH peer 追加 `|| ^0.4.0-alpha.1`，cordis / schemastery peer 追加对应预发布范围。
- **代码迁移**：0.4 移除了 Host 侧 `Workspace.path`。`workspaceList()` 统一把旧版 `path` 或 0.4 的 `environments.mainDirectory(defaultEnvironmentId)` 归一化为内部 `WorkspaceEntry.path`，继续保留旧版回退；测试覆盖两种目录来源与缺失环境跳过。
- 新增 3 项回归测试（`test/workspace-environment.test.ts`）。
- `pnpm-workspace.yaml` 合并补齐 0.4.0-alpha.1 cohort 与相关预发布依赖的 `minimumReleaseAgeExclude`；锁文件无 0.3.0-rc.1 DSH cohort 残留。

**验证**：`pnpm typecheck` / `build` / `test`（78 项）全部通过；在真实 npm `0.4.0-alpha.1` 隔离 web profile 冷启动，客户端产物可访问，设置页与任务看板面板均渲染出默认工作区，无页面/控制台错误。
## 0.2.15

**兼容性**：dsh `^0.1.5-rc.2 || ^0.2.0-rc.1 || ^0.2.1-alpha.1 || ^0.2.1-rc.2 || ^0.2.1-rc.3 || ^0.2.1-rc.5 || ^0.2.2-rc.3 || ^0.3.0-rc.1` —— 已在 DSH Desktop `0.3.0-rc.1` 上验证（隔离 profile 冷启动通过）。

**变更**
- **行为迁移**：`dsh-host-webserver` 0.3.0 的 `WebRoute` 新增 `auth`（缺省 `'required'`），未声明的路由会在宿主鉴权层直接 503。本插件注册的 RPC 路由自带 Host/Origin 围栏、本就不依赖宿主 Peer，故显式声明 `auth: 'anonymous'` 保持 0.2.x 的等价行为。
- 构建基线 `@deepseek-ai/*` 升到 `0.3.0-rc.1`（cordis `4.2.0`、schemastery `3.20.0`），每个 dsh peer 追加 `|| ^0.3.0-rc.1`。
- 0.3.0 移除 `@deepseek-ai/dsh-client-ui-settings-plugins`，已从 `dsh.client.inject` 与前一份依赖声明中删除。

**验证**：`typecheck` / `build` / `test` 全部通过；隔离 profile 冷启动（真 `0.3.0-rc.1` 宿主）加载成功。
## 0.2.14

**兼容性**：dsh `^0.1.5-rc.2 || ^0.2.0-rc.1 || ^0.2.1-alpha.1 || ^0.2.1-rc.2 || ^0.2.1-rc.3 || ^0.2.1-rc.5 || ^0.2.2-rc.3 || ^0.3.0-rc.1` —— 已在 DSH Desktop `0.3.0-rc.1` 上验证（隔离 profile 冷启动通过）。

**变更**
- 构建基线 `@deepseek-ai/*` 从 `0.2.2-rc.3` 升到 `0.3.0-rc.1`（`@deepseek-ai/cordis` `4.2.0`、`@deepseek-ai/schemastery` `3.20.0`）。
- 每个 `@deepseek-ai/dsh*` 的 `peerDependencies` 追加 `|| ^0.3.0-rc.1`，`@deepseek-ai/cordis` peer 提到 `^4.2.0`。
- 0.3.0 移除了 `@deepseek-ai/dsh-client-ui-settings-plugins`（设置面板 slot 并入 `@deepseek-ai/dsh-client-ui-settings`），本插件不再声明它，`dsh.client.inject` 同步收窄。
- 源码零漂移：`ctx.tools` / `ctx.agents` / `ctx.webServer` 与事件键在 0.3.0 未变，无需改代码。

**验证**：`pnpm install` / `typecheck` / `build` / `test`（75 项）全部通过；隔离 profile 冷启动（真 `0.3.0-rc.1` 宿主）加载成功、无 peer 门禁跳过。
## 0.2.13

**兼容性**：dsh `^0.1.5-rc.2 || ^0.2.0-rc.1 || ^0.2.1-alpha.1 || ^0.2.1-rc.2 || ^0.2.1-rc.3 || ^0.2.1-rc.5 || ^0.2.2-rc.3` —— 已在 DSH Desktop `0.2.2-rc.3` 上验证（隔离 profile 冷启动通过）。

**变更**
- 构建基线 `@deepseek-ai/*` 从 `0.2.1-rc.5` 升到 `0.2.2-rc.3`（`@deepseek-ai/cordis` `4.1.0`、`@deepseek-ai/schemastery` `3.19.0`）。
- 每个 `@deepseek-ai/dsh*` 的 `peerDependencies` 追加 `|| ^0.2.2-rc.3`，`@deepseek-ai/cordis` peer 提到 `^4.1.0`。
- **真代码迁移**：0.2.2 移除 `ModelSelectionRef` 并把 `installModelSelection` 收敛为单参 `agentCtx`。改为创建 agent 后调用 `handle.agent.model.select(selection)` 记录 provider/model/effort，设置里配置了 effort 时再 `installModelSelection(agentCtx)` 装切换提示；无 effort 时仍只靠 `agentOptions` 走适配器默认。`schemastery` 开发基线对齐 `3.19.0`（消除 `Config` 的 TS2742）。

**验证**：`pnpm install` / `typecheck` / `build` / `test`（75 项）全部通过；隔离 profile 冷启动（真 `0.2.2-rc.3` 宿主）通过。

## 0.2.12

**兼容性**：dsh `^0.1.5-rc.2 || ^0.2.0-rc.1 || ^0.2.1-alpha.1 || ^0.2.1-rc.2 || ^0.2.1-rc.3 || ^0.2.1-rc.5` —— 已在 DSH Desktop `0.2.1-rc.5` 上验证（隔离 profile 冷启动 `pass-timeout-alive`）。

**变更**
- 构建基线 `@deepseek-ai/*` 从 `0.2.1-rc.3` 升到 `0.2.1-rc.5`（`@deepseek-ai/cordis` `4.0.5`、`@deepseek-ai/schemastery` `3.18.5` 不变）。
- 每个 `@deepseek-ai/dsh*` 的 `peerDependencies` 追加 `|| ^0.2.1-rc.5`。
- 源码零改动：`0.2.1-rc.3 → 0.2.1-rc.5` 的两处宿主变化都在宿主内部（rc.4 修 ACP 模式诊断输出混入 stdout；rc.5 优化对话思考内容展示），未触及本插件消费的 API（typecheck 通过）。

**验证**：`pnpm install` / `typecheck` / `build` / `test`（75 项）全部通过；隔离 profile 冷启动（真 `0.2.1-rc.5` 宿主）通过。

## 0.2.11

**兼容性**：dsh `^0.1.5-rc.2 || ^0.2.0-rc.1 || ^0.2.1-alpha.1 || ^0.2.1-rc.2 || ^0.2.1-rc.3 || ^0.1.7-rc.1` —— 已在 DSH Desktop `0.2.1-rc.3` 上验证（隔离 profile 冷启动 `pass-timeout-alive`）。

**变更**
- 构建基线 `@deepseek-ai/*` 从 `0.2.1-rc.2` 升到 `0.2.1-rc.3`（`@deepseek-ai/cordis` `4.0.5`、`@deepseek-ai/schemastery` `3.18.5` 不变）。
- 每个 `@deepseek-ai/dsh*` 的 `peerDependencies` 追加 `|| ^0.2.1-rc.3`。
- 源码零改动：`0.2.1-rc.2 → 0.2.1-rc.3` 的宿主变化是新增 entry 自定义菜单/图标与两个新槽位（`sidebar.panellist.actions`、`conversation.session.header.views.actions`），未触及本插件消费的 API（typecheck 通过）。

**验证**：`pnpm install` / `typecheck` / `build` / `test`（75 项）全部通过；隔离 profile 冷启动（真 `0.2.1-rc.3` 宿主）通过。

## 0.2.10

**兼容性**：dsh `^0.1.5-rc.2 || ^0.2.0-rc.1 || ^0.2.1-alpha.1 || ^0.2.1-rc.2` —— 已在 DSH Desktop `0.2.1-rc.2` 上验证（隔离 profile 冷启动 `pass-timeout-alive`）；dsh web `0.2.1-alpha.2` 仍落在同一 peer 区间内（门禁离线求值 ADMITTED）。

**变更**
- 构建基线 `@deepseek-ai/*` 从 `0.2.1-alpha.1` 升到 `0.2.1-rc.2`（含 `@deepseek-ai/cordis` `4.0.5`、`@deepseek-ai/schemastery` `3.18.5`）。
- 每个 `@deepseek-ai/dsh*` 的 `peerDependencies` 追加 `|| ^0.2.1-rc.2`。
- 源码零改动：`0.2.1-alpha.1 → 0.2.1-rc.2` 的声明面变化未触及本插件消费的 API（typecheck 通过）。
- `@deepseek-ai/dsh-agent-preset-registry` 的 peer 下界仍为 `^0.1.7-rc.1`（其余 `@deepseek-ai/dsh*` 为 `^0.1.5-rc.2`）。

**验证**：`pnpm install` / `typecheck` / `build` / `test`（75 项）全部通过；隔离 profile 冷启动（真 `0.2.1-rc.2` 宿主）通过。

## 0.2.9

**兼容性**：dsh `^0.1.5-rc.2 || ^0.2.0-rc.1 || ^0.2.1-alpha.1` —— 已在 dsh web `0.2.1-alpha.1` 与 DSH Desktop `0.2.0-rc.2` 上验证。

**变更**
- 构建基线 `@deepseek-ai/*` 从 `0.2.0-rc.1` 升到 `0.2.1-alpha.1`（含 `@deepseek-ai/cordis` `4.0.5-alpha.1`、`@deepseek-ai/schemastery` `3.18.5-alpha.1`）。
- 每个 `@deepseek-ai/dsh*` 的 `peerDependencies` 追加 `|| ^0.2.1-alpha.1`。
- 把 `@deepseek-ai/dsh-agent-preset-registry` 固定为 devDependency。它此前只作为自动安装的 peer 进树，pnpm 一直解析到 `0.2.0-rc.1`，连带拖入 `dsh-invariants@0.2.0-rc.1` 与第二份 `schemastery@3.18.4`，导致声明生成报 `TS2742`。

**验证**：`pnpm install` / `typecheck` / `build` / `test`（75 项）全部通过；隔离 profile 冷启动（真 `0.2.1-alpha.1` 宿主）通过。
