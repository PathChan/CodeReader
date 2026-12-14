/**
 * 工作区文件夹行：在「新会话」按钮左侧放「打开文件」。
 * 拦截产物路径的系统打开，可改为在画板中打开；自定义 @ 文件菜单。
 */
// @ts-nocheck
import React from 'react'
import type { Context } from '@deepseek-ai/cordis'
import { WORKSPACE_FILES_CSS } from './design-system'
import { setiFontFaceCss } from './file-icons'
import { getPrefs } from './prefs'
import { FileSettingsPage } from './settings-page'
import { ComposerBridge } from './composer-ui'
import { bindComposerDrop, bindPluginCtx } from './composer'
import { bindConversationDecorate, ReplySelectionBubble } from './conversation-ui'
import { bindMentionCtx, FileMentionMenu } from './mention-menu'
import { referenceSource, markReferenceSourceReady } from './reference-codec'
import { bindPreviewCtx, bindReferencePreview, openReferenceByRef } from './reference-preview'
import { applyTheme, IdeLayer, openAbsoluteInCanvas, openFiles, openTerminal, saveActiveFromKeyboard, setAgentRunning, state } from './views'

const FILE_ICON = '<svg viewBox="0 0 24 24"><path d="M4 5.5h6l2 2H20v11H4z"/><path d="M4 7.5h16"/></svg>'

function sessionsOf(ctx) {
  return ctx.get?.('sessions') ?? workspacesOf(ctx)?.sessions ?? ctx.sessions
}

function isAgentRunning(ctx) {
  const list = sessionsOf(ctx)?.list?.getSnapshot?.()
  const rows = list?.byId ? Object.values(list.byId) : []
  if (rows.some((row) => row?.running)) return true
  const current = list?.current && list.byId?.[list.current]
  return Boolean(current?.running)
}

function workspacesOf(ctx) {
  return ctx.get?.('workspaces') ?? ctx.workspaces
}

function workspacePath(row, ctx) {
  const title = row.querySelector('[class*="_title"]')?.textContent?.trim()
  const items = workspacesOf(ctx)?.list?.getSnapshot?.()?.items ?? []
  if (title && items.length) {
    const exact = items.find((item) => item.title === title)
    if (exact?.path) return exact.path
    const byBase = items.find((item) => {
      const base = String(item.path || '').replace(/\\/g, '/').split('/').filter(Boolean).pop()
      return base === title
    })
    if (byBase?.path) return byBase.path
  }
  const sessions = workspacesOf(ctx)?.sessions?.list?.getSnapshot?.()
  const current = sessions?.current
  const cwd = current && sessions?.byId?.[current]?.cwd
  if (cwd) return cwd
  return items[0]?.path || ''
}

function makeFilesButton() {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'wf-row-action'
  button.title = '打开文件'
  button.setAttribute('aria-label', '打开文件')
  button.dataset.workspaceFilesAction = 'files'
  button.innerHTML = FILE_ICON
  return button
}

function injectRowActions(ctx) {
  // 当前侧栏行的 class 仍是 `*_projectRow`，但不再带 role="treeitem"。
  const rows = document.querySelectorAll('[class*="_projectRow"]')
  for (const row of rows) {
    const actions = row.querySelector('[class*="_rowActions"]')
    if (!actions) continue
    let host = row.querySelector('[data-workspace-files-row]')
    if (!host) {
      host = document.createElement('span')
      host.dataset.workspaceFilesRow = '1'
      host.style.display = 'inline-flex'
      const button = makeFilesButton()
      const sample = actions.querySelector('button')
      if (sample?.className) button.className = `${sample.className} wf-row-action`
      host.append(button)
      actions.insertBefore(host, actions.firstChild)
    }
    const filesButton = host.querySelector('[data-workspace-files-action="files"]')
    filesButton.classList.toggle('is-active', state.panel === 'files' && !state.closing)
    const path = workspacePath(row, ctx)
    filesButton.onpointerdown = (event) => {
      event.preventDefault()
      event.stopPropagation()
    }
    filesButton.onclick = (event) => {
      event.preventDefault()
      event.stopPropagation()
      openFiles(path || workspacePath(row, ctx))
    }
  }
}

function registerOpenFilesMenu(ctx) {
  const menus = ctx.get?.('contextMenus')
  if (!menus?.register) return null
  try {
    const dispose = menus.register({
      id: 'codereader.open-files',
      target: 'workspace',
      order: 40,
      resolve: (target) => {
        const path = typeof target?.path === 'string' ? target.path : ''
        if (!path) return []
        return [
          {
            id: 'open-files',
            label: '打开文件',
            run: () => { openFiles(path) },
          },
          {
            id: 'open-terminal',
            label: '打开终端',
            run: () => { openTerminal(path) },
          },
        ]
      },
    })
    return typeof dispose === 'function' ? dispose : () => {}
  } catch (error) {
    console.error('[workspace-files] 打开文件菜单注册失败：', error)
    return () => {}
  }
}

function assignFn(target, key, value) {
  try {
    target[key] = value
    if (target[key] === value) return true
  } catch { /* frozen */ }
  try {
    Object.defineProperty(target, key, { configurable: true, writable: true, value })
    return target[key] === value
  } catch {
    return false
  }
}

function interceptOpen(path, workspaces) {
  return openAbsoluteInCanvas(path, workspaces)
}

function patchOpenPath(ctx) {
  const workspaces = workspacesOf(ctx)
  if (!workspaces) return false
  let ok = false

  if (typeof workspaces.openPath === 'function' && !workspaces.openPath.__wfPatched) {
    const original = workspaces.openPath.bind(workspaces)
    const patched = async (path, ...rest) => {
      if (getPrefs().openWith === 'canvas') {
        await interceptOpen(path, workspaces)
        return
      }
      return original(path, ...rest)
    }
    patched.__wfPatched = true
    ok = assignFn(workspaces, 'openPath', patched) || ok
  }

  const proto = Object.getPrototypeOf(workspaces)
  if (proto && proto !== Object.prototype && typeof proto.openPath === 'function' && !proto.openPath.__wfPatched) {
    const original = proto.openPath
    const patched = async function(path, ...rest) {
      if (getPrefs().openWith === 'canvas') {
        await interceptOpen(path, this)
        return
      }
      return original.apply(this, [path, ...rest])
    }
    patched.__wfPatched = true
    ok = assignFn(proto, 'openPath', patched) || ok
  }

  const hostApi = workspaces.api?.host
  if (hostApi && typeof hostApi.openPath === 'function' && !hostApi.openPath.__wfPatched) {
    const original = hostApi.openPath.bind(hostApi)
    const patched = async (payload, ...rest) => {
      const path = typeof payload === 'string' ? payload : payload?.path
      if (getPrefs().openWith === 'canvas' && path) {
        await interceptOpen(path, workspaces)
        return { result: { ok: true, value: {} } }
      }
      return original(payload, ...rest)
    }
    patched.__wfPatched = true
    ok = assignFn(hostApi, 'openPath', patched) || ok
  }

  return ok || workspaces.openPath?.__wfPatched || workspaces.api?.host?.openPath?.__wfPatched
}

function SettingsSection() {
  return React.createElement(FileSettingsPage, {
    onBack: null,
    onChange: (next) => applyTheme(next.theme),
  })
}

export const name = 'workspace-files-client'
// sessions/workspaces must be injected: cordis 4.0.4 throws when plugin code
// reads an undeclared service through `ctx.<name>`.
export const inject = ['slots', 'sessions', 'workspaces']

export function apply(ctx: Context) {
  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.plugin = 'workspace-files'
    style.textContent = `${setiFontFaceCss()}\n${WORKSPACE_FILES_CSS}`
    document.head.appendChild(style)
    return () => style.remove()
  })
  ctx.effect(() => {
    const opts = { capture: true }
    window.addEventListener('keydown', saveActiveFromKeyboard, opts)
    document.addEventListener('keydown', saveActiveFromKeyboard, opts)
    return () => {
      window.removeEventListener('keydown', saveActiveFromKeyboard, opts)
      document.removeEventListener('keydown', saveActiveFromKeyboard, opts)
    }
  })
  ctx.effect(() => {
    const sync = () => injectRowActions(ctx)
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { childList: true, subtree: true })
    state.listeners.add(sync)
    const offWorkspaces = workspacesOf(ctx)?.list?.subscribe?.(sync)
    sync()
    return () => {
      observer.disconnect()
      state.listeners.delete(sync)
      offWorkspaces?.()
    }
  })
  ctx.effect(() => {
    let dispose = registerOpenFilesMenu(ctx)
    if (dispose) return dispose
    const timer = window.setInterval(() => {
      dispose = registerOpenFilesMenu(ctx)
      if (dispose) window.clearInterval(timer)
    }, 300)
    const stop = window.setTimeout(() => window.clearInterval(timer), 20000)
    return () => {
      window.clearInterval(timer)
      window.clearTimeout(stop)
      dispose?.()
    }
  })
  ctx.effect(() => {
    const sync = () => setAgentRunning(isAgentRunning(ctx))
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { childList: true, subtree: true })
    const offSessions = sessionsOf(ctx)?.list?.subscribe?.(sync)
    const timer = window.setInterval(sync, 400)
    sync()
    return () => {
      observer.disconnect()
      offSessions?.()
      window.clearInterval(timer)
    }
  })
  ctx.effect(() => {
    patchOpenPath(ctx)
    const started = Date.now()
    const timer = window.setInterval(() => {
      if (patchOpenPath(ctx) || Date.now() - started > 20000) window.clearInterval(timer)
    }, 300)
    return () => window.clearInterval(timer)
  })
  ctx.slots.inject('settings.section', () => ctx.slots.register(
    { name: 'settings.section', id: 'workspace-files-settings', order: 40, label: '文件树设置' },
    SettingsSection,
  ))
  ctx.slots.inject('shell.overlay', () => ctx.slots.register(
    { name: 'shell.overlay', id: 'workspace-files-ide', order: 90 },
    IdeLayer,
  ))
  ctx.slots.inject('shell.overlay', () => ctx.slots.register(
    { name: 'shell.overlay', id: 'workspace-files-mentions', order: 91 },
    FileMentionMenu,
  ))
  ctx.slots.inject('shell.overlay', () => ctx.slots.register(
    { name: 'shell.overlay', id: 'workspace-files-reply-select', order: 92 },
    ReplySelectionBubble,
  ))
  // 引用只有一套 UI（输入框里的 chip）：这个 dock 条目只是一个无壳输入桥，不渲染可见节点
  ctx.slots.inject('conversation.input.dock', () => ctx.slots.register(
    { name: 'conversation.input.dock', id: 'workspace-files-composer-bridge', order: 5, label: '输入框引用桥' },
    ComposerBridge,
  ))
  ctx.effect(() => bindMentionCtx(ctx))
  ctx.effect(() => bindPluginCtx(ctx))
  ctx.effect(() => bindPreviewCtx(ctx))
  ctx.effect(() => bindReferencePreview())
  ctx.effect(() => bindConversationDecorate())
  ctx.effect(() => bindComposerDrop())
  // 输入框 chip 的编解码来源：不提供 @ 候选，只负责把 ref 还原成 <file>/<sel> 标签，
  // 以及 chip 被点击时按 ref 定位原文（openReference）
  ctx.effect(() => {
    const triggers = ctx.get?.('inputTriggers')
    if (!triggers?.registerSource) return () => {}
    try {
      const off = triggers.registerSource(referenceSource({
        openReference: (_session, reference) => openReferenceByRef(reference?.ref),
      }))
      const resetReady = markReferenceSourceReady(true)
      return () => {
        resetReady()
        if (typeof off === 'function') off()
      }
    } catch (error) {
      console.error('[workspace-files] 引用 chip 来源注册失败：', error)
      return () => {}
    }
  })
}

export default { name, inject, apply }
