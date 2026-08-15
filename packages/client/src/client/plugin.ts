/**
 * 工作区文件夹行：在「新会话」按钮左侧放「打开文件」。
 * 拦截产物路径的系统打开，可改为在画板中打开。
 */
// @ts-nocheck
import React from 'react'
import type { Context } from '@deepseek-ai/cordis'
import { WORKSPACE_FILES_CSS } from './design-system'
import { setiFontFaceCss } from './file-icons'
import { getPrefs } from './prefs'
import { FileSettingsPage } from './settings-page'
import { applyTheme, IdeLayer, openAbsoluteInCanvas, openFiles, saveActiveFromKeyboard, setAgentRunning, state } from './views'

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
  const rows = document.querySelectorAll('[class*="_projectRow"][role="treeitem"]')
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
    filesButton.onclick = (event) => {
      event.preventDefault()
      event.stopPropagation()
      openFiles(workspacePath(row, ctx))
    }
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
export const inject = ['slots']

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
}

export default { name, inject, apply }
