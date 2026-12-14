/**
 * 可展开文件树、带未保存状态的高亮编辑器、终端。
 */
// @ts-nocheck
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { folderIconSvg, setiFileIcon } from './file-icons'
import { highlightCode } from './highlight'
import { getPrefs, resolveTheme, setPrefs, watchHarnessTheme } from './prefs'
import { writeFileDrag } from './composer'
import { addCanvasSelectionToChat, SelectionBubble } from './composer-ui'
import { FileSettingsPage } from './settings-page'

const TREE = '/dsh-files/tree'
const FILE = '/dsh-files/file'
const WRITE = '/dsh-files/write'
const OPEN_SYSTEM = '/dsh-files/open-system'
const TERMINAL = '/dsh-files/terminal'

const prefs = getPrefs()

export const state = {
  panel: null,
  root: '',
  tabs: [],
  activePath: null,
  closing: false,
  editorCollapsed: false,
  settingsOpen: false,
  themeMode: prefs.theme,
  theme: resolveTheme(prefs.theme),
  agentRunning: false,
  sidebarCollapsed: false,
  editorWidth: prefs.editorWidth,
  terminalOpen: false,
  terminalHeight: 240,
  workspaceRoot: '',
  listeners: new Set(),
}

export function rememberWorkspaceRoot(root) {
  const next = String(root || '').trim()
  if (!next || state.workspaceRoot === next) return
  state.workspaceRoot = next
}

function sameDir(left, right) {
  const a = String(left || '').replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase()
  const b = String(right || '').replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase()
  return Boolean(a) && a === b
}

export function resolveActiveWorkspacePath(ctx) {
  const workspaces = ctx?.get?.('workspaces') ?? ctx?.workspaces
  const snap = workspaces?.list?.getSnapshot?.() ?? {}
  const items = snap.items ?? []
  const sessions = workspaces?.sessions?.list?.getSnapshot?.()
    ?? ctx?.get?.('sessions')?.list?.getSnapshot?.()
  const currentId = sessions?.current
  const current = currentId ? sessions?.byId?.[currentId] : null
  const owner = currentId && items.find((item) => item.sessionIds?.includes(currentId))
  if (owner?.path) return owner.path
  if (current?.cwd) {
    const byCwd = items.find((item) => sameDir(item.path, current.cwd))
    if (byCwd?.path) return byCwd.path
    return current.cwd
  }
  const recent = items.find((item) => item.workspaceId === snap.recentWorkspaceId)
  if (recent?.path) return recent.path
  if (state.panel === 'files' && state.root) return state.root
  return state.tabs[0]?.root || ''
}

export function workspaceRoot(ctx) {
  if (state.root) return state.root
  return resolveActiveWorkspacePath(ctx) || state.workspaceRoot || ''
}

let closeTimer = 0

export function notify() {
  for (const listener of state.listeners) listener()
}

export function setAgentRunning(running) {
  const next = Boolean(running)
  if (state.agentRunning === next) return
  state.agentRunning = next
  notify()
}

export function applyTheme(theme) {
  const next = theme === 'light' || theme === 'system' ? theme : 'dark'
  setPrefs({ theme: next })
  state.themeMode = next
  state.theme = resolveTheme(next)
  notify()
}

export function openFiles(root) {
  window.clearTimeout(closeTimer)
  if (state.panel === 'files' && state.root === root && !state.closing) {
    closePanel()
    return
  }
  state.closing = false
  state.settingsOpen = false
  state.root = root
  rememberWorkspaceRoot(root)
  state.panel = 'files'
  notify()
}

export function openTerminal(root) {
  const next = String(root || state.root || '').trim()
  if (next) {
    state.root = next
    rememberWorkspaceRoot(next)
  }
  state.terminalOpen = true
  notify()
}

export function closeTerminal() {
  if (!state.terminalOpen) return
  state.terminalOpen = false
  notify()
}

export function setTerminalHeight(height) {
  const next = Math.round(Number(height) || 0)
  if (next < 160) return
  state.terminalHeight = next
  notify()
}

export function closePanel() {
  if (!state.panel) return
  window.clearTimeout(closeTimer)
  state.closing = true
  state.settingsOpen = false
  notify()
  closeTimer = window.setTimeout(() => {
    state.panel = null
    state.closing = false
    notify()
  }, 200)
}

export function setEditorWidth(width) {
  const next = Math.round(Number(width) || 0)
  if (next <= 0 || state.editorWidth === next) {
    if (next > 0) setPrefs({ editorWidth: next })
    return
  }
  state.editorWidth = next
  setPrefs({ editorWidth: next })
  notify()
}

export function collapseEditor() {
  state.editorCollapsed = true
  notify()
}

export function expandEditor() {
  state.editorCollapsed = false
  notify()
}

function useStore() {
  const [, redraw] = useState(0)
  useEffect(() => {
    const listener = () => redraw((value) => value + 1)
    state.listeners.add(listener)
    return () => state.listeners.delete(listener)
  }, [])
  return state
}

function uiIcon(kind) {
  const paths = {
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevron: '<path d="m9 7 5 5-5 5"/>',
    collapse: '<path d="m9 6 6 6-6 6M15 6l6 6-6 6"/>',
    expand: '<path d="M15 6 9 12l6 6M9 6 3 12l6 6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3V20.5M4.9 6.5l1.6 1.6M17.5 15.9l1.6 1.6M3.5 12h2.2M18.3 12H20.5M4.9 17.5l1.6-1.6M17.5 8.1l1.6-1.6"/>',
    external: '<path d="M14 5h5v5M19 5l-8 8M10 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19h11a1.5 1.5 0 0 0 1.5-1.5V14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
    moon: '<path d="M16 4.5A7.5 7.5 0 1 0 20 14 6 6 0 0 1 16 4.5z"/>',
    display: '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M8 19h8M12 17v2"/>',
    save: '<path d="M5 5h11l3 3v11H5z"/><path d="M8 5v5h7V5M8 19v-6h8v6"/>',
    terminal: '<path d="m4 7 5 5-5 5"/><path d="M12 17h8"/>',
  }
  return React.createElement('span', {
    className: `wf-icon wf-ui-icon${kind === 'chevron' ? ' wf-chevron' : ''}`,
    'aria-hidden': true,
    dangerouslySetInnerHTML: { __html: `<svg viewBox="0 0 24 24">${paths[kind] ?? paths.close}</svg>` },
  })
}

function fileGlyph(name) {
  const icon = setiFileIcon(name, state.theme === 'light')
  return React.createElement('span', {
    className: 'wf-icon wf-seti',
    'aria-hidden': true,
    style: { color: icon.color },
  }, icon.char)
}

function folderGlyph(open) {
  return React.createElement('span', {
    className: 'wf-icon wf-file-icon',
    'aria-hidden': true,
    dangerouslySetInnerHTML: { __html: folderIconSvg(open) },
  })
}

function posix(value) {
  let text = String(value || '').trim()
  text = text.replace(/^['"`]+|['"`]+$/g, '')
  if (text.startsWith('file://')) {
    try {
      text = decodeURIComponent(new URL(text).pathname)
      if (/^\/[A-Za-z]:/.test(text)) text = text.slice(1)
    } catch { /* keep original */ }
  }
  text = text.replace(/\\/g, '/')
  text = text.replace(/[:#]L?\d+([:,]\d+)?$/, '')
  return text
}

function sessionCwd(workspaces) {
  const sessions = workspaces?.sessions?.list?.getSnapshot?.()
  const current = sessions?.current
  return (current && sessions?.byId?.[current]?.cwd) || ''
}

function insideRoot(root, full) {
  const base = posix(root).replace(/\/$/, '').toLowerCase()
  const path = posix(full).toLowerCase()
  return Boolean(base) && (path === base || path.startsWith(`${base}/`))
}

export async function openAbsoluteInCanvas(absPath, workspaces) {
  try {
    const posixFull = posix(absPath)
    if (!posixFull) throw new Error('empty path')
    const items = workspaces?.list?.getSnapshot?.()?.items ?? []
    const cwd = sessionCwd(workspaces)
    const looksAbsolute = /^[A-Za-z]:/.test(posixFull) || posixFull.startsWith('/')
    const match = items.find((item) => insideRoot(item.path, looksAbsolute ? posixFull : `${posix(item.path)}/${posixFull}`))
    let root = match?.path || cwd || state.root || items[0]?.path || ''
    let rel = looksAbsolute
      ? (insideRoot(root, posixFull) ? posixFull.slice(posix(root).length).replace(/^\//, '') : posixFull)
      : posixFull.replace(/^\.\//, '')
    if (looksAbsolute && root && !insideRoot(root, posixFull)) {
      rel = posixFull.split('/').filter(Boolean).pop() || posixFull
      root = posixFull.slice(0, posixFull.length - rel.length).replace(/\/$/, '')
    }
    const name = posix(rel).split('/').filter(Boolean).pop() || rel
    if (root) state.root = root
    state.editorCollapsed = false
    await openFile(root, { name, path: rel || name })
  } catch (reason) {
    window.alert(`无法在画板中打开：${reason instanceof Error ? reason.message : String(reason)}`)
    throw reason
  }
}

async function readJson(response) {
  const text = await response.text()
  let data = {}
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    throw new Error(response.ok ? '目录接口返回了网页而不是文件列表，请重启 dsh web' : `HTTP ${response.status}`)
  }
  if (!response.ok) throw new Error(data.error ?? `HTTP ${response.status}`)
  return data
}

export async function listDir(root, path, signal) {
  if (!root) throw new Error('未找到工作区路径')
  const params = new URLSearchParams()
  params.set('root', root)
  if (path && path !== '.') params.set('path', path)
  const data = await readJson(await fetch(`${TREE}?${params}`, signal ? { signal } : undefined))
  if (!Array.isArray(data.files)) throw new Error('目录列表格式无效')
  return data.files
}

async function openFile(root, file) {
  const data = await readJson(await fetch(FILE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ root, path: file.path }),
  }))
  const content = data.content ?? ''
  const existing = state.tabs.find((tab) => tab.path === file.path && tab.root === root)
  if (!existing) {
    state.tabs = [...state.tabs, {
      name: file.name,
      path: file.path,
      root,
      content,
      saved: content,
    }]
  }
  state.activePath = file.path
  state.editorCollapsed = false
  notify()
}

async function openInSystem(tab) {
  await readJson(await fetch(OPEN_SYSTEM, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ root: tab.root, path: tab.path }),
  }))
}

function TreeNode({ file, depth, root }) {
  const current = useStore()
  const [open, setOpen] = useState(false)
  const [children, setChildren] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    if (!file.isDirectory || !open || children !== null) return
    let cancelled = false
    listDir(root, file.path).then((files) => {
      if (!cancelled) { setChildren(files); setError('') }
    }).catch((reason) => {
      if (!cancelled) setError(reason instanceof Error ? reason.message : '无法读取目录')
    })
    return () => { cancelled = true }
  }, [open, file.path, file.isDirectory, root, children])

  return React.createElement(React.Fragment, null,
    React.createElement('button', {
      type: 'button',
      className: `wf-row${current.activePath === file.path ? ' is-active' : ''}${open ? ' is-open' : ''}`,
      style: { paddingLeft: `${10 + depth * 14}px` },
      draggable: true,
      title: '拖到输入框可引用此路径',
      onDragStart: (event) => {
        event.stopPropagation()
        writeFileDrag(event, { ...file, root })
      },
      onClick: () => {
        if (file.isDirectory) setOpen((value) => !value)
        else openFile(root, file)
      },
    },
      file.isDirectory
        ? React.createElement('span', { className: `wf-turn${open ? ' is-open' : ''}` }, uiIcon('chevron'))
        : React.createElement('span', { className: 'wf-turn' }),
      file.isDirectory ? folderGlyph(open) : fileGlyph(file.name),
      React.createElement('span', { className: 'wf-name' }, file.name),
    ),
    error ? React.createElement('div', { className: 'wf-error', style: { marginLeft: `${24 + depth * 14}px` } }, error) : null,
    open && children ? children.map((child) => React.createElement(TreeNode, {
      key: child.path,
      file: child,
      depth: depth + 1,
      root,
    })) : null,
  )
}

function FileTree() {
  const current = useStore()
  const [files, setFiles] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    listDir(current.root, '.').then((items) => {
      if (!cancelled) { setFiles(items); setError(''); setLoading(false) }
    }).catch((reason) => {
      if (!cancelled) {
        setFiles([])
        setError(reason instanceof Error ? reason.message : '无法读取工作区')
        setLoading(false)
      }
    })
    return () => { cancelled = true }
  }, [current.root])

  if (current.settingsOpen) {
    return React.createElement(FileSettingsPage, {
      onBack: () => { state.settingsOpen = false; notify() },
      onChange: (next) => applyTheme(next.theme),
    })
  }

  return React.createElement('div', { className: 'wf-tree' },
    React.createElement('div', { className: 'wf-toolbar' },
      React.createElement('span', { className: 'wf-toolbar-title' }, '文件'),
      React.createElement('button', {
        type: 'button',
        className: `wf-icon-btn${current.terminalOpen ? ' is-on' : ''}`,
        title: current.terminalOpen ? '关闭终端' : '打开终端',
        'aria-label': current.terminalOpen ? '关闭终端' : '打开终端',
        'aria-pressed': current.terminalOpen,
        onClick: () => (current.terminalOpen ? closeTerminal() : openTerminal(current.root)),
      }, uiIcon('terminal')),
      React.createElement('button', {
        type: 'button',
        className: 'wf-icon-btn',
        title: '设置',
        onClick: () => { state.settingsOpen = true; notify() },
      }, uiIcon('gear')),
      React.createElement('button', { type: 'button', className: 'wf-icon-btn', title: '关闭文件树', onClick: closePanel }, uiIcon('close')),
    ),
    error ? React.createElement('div', { className: 'wf-error' }, `无法读取本地工作区：${error}`) : null,
    React.createElement('div', { className: 'wf-list' },
      files.map((file) => React.createElement(TreeNode, { key: file.path, file, depth: 0, root: current.root })),
      loading ? React.createElement('div', { className: 'wf-muted' }, '正在读取工作区…') : null,
      !loading && !error && files.length === 0 ? React.createElement('div', { className: 'wf-muted' }, `此目录为空${current.root ? `（${current.root}）` : ''}`) : null,
    ),
  )
}

function closeTab(tab) {
  const dirty = tab.content !== tab.saved
  if (dirty && !window.confirm(`${tab.name} 有未保存的更改，确定关闭？`)) return
  state.tabs = state.tabs.filter((item) => item.path !== tab.path || item.root !== tab.root)
  if (state.activePath === tab.path) state.activePath = state.tabs.at(-1)?.path ?? null
  notify()
}

function activeTab() {
  return state.tabs.find((tab) => tab.path === state.activePath) ?? null
}

function isSaveHotkey(event) {
  if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.repeat) return false
  return event.code === 'KeyS' || String(event.key).toLowerCase() === 's'
}

function tabContent(tab) {
  const area = document.querySelector('textarea.wf-code')
  if (area && state.activePath === tab.path) return area.value
  return tab?.content ?? ''
}

async function saveTab(tab) {
  if (!tab) return
  if (state.agentRunning) throw new Error('智能体生成中，暂不能保存')
  const content = tabContent(tab)
  const controller = typeof AbortController === 'function' ? new AbortController() : null
  const timer = controller ? window.setTimeout(() => controller.abort(), 20000) : 0
  try {
    const payload = JSON.stringify({ root: tab.root, path: tab.path, content })
    const headers = { 'Content-Type': 'application/json' }
    let response = await fetch(WRITE, { method: 'POST', headers, body: payload, signal: controller?.signal })
    if (!response.ok) {
      response = await fetch(FILE, { method: 'POST', headers, body: payload, signal: controller?.signal })
    }
    const data = await readJson(response)
    if (data.saved !== true) throw new Error('磁盘未确认写入，请重启 dsh web 后再保存')
    state.tabs = state.tabs.map((item) => (
      item.path === tab.path && item.root === tab.root
        ? { ...item, content, saved: content }
        : item
    ))
    notify()
  } finally {
    if (timer) window.clearTimeout(timer)
  }
}

function isAddSelectionHotkey(event) {
  if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.repeat) return false
  return event.code === 'KeyL' || String(event.key).toLowerCase() === 'l'
}

export function saveActiveFromKeyboard(event) {
  if (isAddSelectionHotkey(event)) {
    const area = event.target?.closest?.('textarea.wf-code') || (event.target?.classList?.contains('wf-code') ? event.target : document.querySelector('textarea.wf-code'))
    const tab = activeTab()
    if (!tab || !area) return
    event.preventDefault()
    event.stopPropagation()
    event.stopImmediatePropagation?.()
    addCanvasSelectionToChat(tab, area)
    return
  }
  if (!isSaveHotkey(event)) return
  const tab = activeTab()
  if (!tab) return
  event.preventDefault()
  event.stopPropagation()
  event.stopImmediatePropagation?.()
  if (state.agentRunning) return
  saveTab(tab).catch((reason) => {
    const message = reason?.name === 'AbortError' ? '保存超时' : (reason instanceof Error ? reason.message : '保存失败')
    window.alert(message)
  })
}

function lineLabels(text) {
  const count = (String(text).match(/\n/g)?.length ?? 0) + 1
  let out = '1'
  for (let index = 2; index <= count; index += 1) out += `\n${index}`
  return out
}

function CodeEditor({ tab }) {
  const current = useStore()
  const locked = current.agentRunning
  const preRef = useRef(null)
  const areaRef = useRef(null)
  const gutterRef = useRef(null)
  function syncScroll() {
    if (preRef.current && areaRef.current) {
      preRef.current.scrollTop = areaRef.current.scrollTop
      preRef.current.scrollLeft = areaRef.current.scrollLeft
    }
    if (gutterRef.current && areaRef.current) {
      gutterRef.current.scrollTop = areaRef.current.scrollTop
    }
  }
  return React.createElement('div', { className: `wf-code-wrap${locked ? ' is-readonly' : ''}` },
    React.createElement('pre', { ref: gutterRef, className: 'wf-gutter', 'aria-hidden': true }, lineLabels(tab.content ?? '')),
    React.createElement('pre', {
      ref: preRef,
      className: 'wf-code-hl',
      'aria-hidden': true,
      dangerouslySetInnerHTML: { __html: `${highlightCode(tab.content ?? '', tab.path)}\n` },
    }),
    React.createElement('textarea', {
      ref: areaRef,
      className: 'wf-code',
      value: tab.content ?? '',
      spellCheck: false,
      readOnly: locked,
      title: locked ? '智能体生成中，画板为只读' : 'Ctrl+S 保存 · Ctrl+L 添加到对话框',
      onScroll: syncScroll,
      onKeyDown: locked ? undefined : saveActiveFromKeyboard,
      onChange: locked ? undefined : (event) => {
        const content = event.target.value
        state.tabs = state.tabs.map((item) => (
          item.path === tab.path && item.root === tab.root ? { ...item, content } : item
        ))
        notify()
      },
    }),
    React.createElement(SelectionBubble, { tab, areaRef }),
  )
}

function Editor() {
  const current = useStore()
  const active = current.tabs.find((tab) => tab.path === current.activePath)
  if (!current.tabs.length) return null
  const light = current.theme === 'light'
  const followHarness = current.themeMode === 'system'
  const themeClass = followHarness ? '' : (light ? ' is-light' : ' is-dark')
  return React.createElement('aside', {
    className: `wf-editor${themeClass}`,
    'aria-label': '工作区编辑器',
  },
    React.createElement('div', { className: 'wf-tabs' },
      React.createElement('div', { className: 'wf-tab-scroll' },
        current.tabs.map((tab) => {
          const dirty = tab.content !== tab.saved
          return React.createElement('div', {
            key: `${tab.root}:${tab.path}`,
            className: `wf-tab${tab.path === current.activePath ? ' is-active' : ''}${dirty ? ' is-dirty' : ''}`,
          },
            React.createElement('span', { className: `wf-dirty${dirty ? ' is-on' : ''}`, title: dirty ? '未保存' : '' }),
            fileGlyph(tab.name),
            React.createElement('button', { type: 'button', className: 'wf-tab-title', title: tab.path, onClick: () => { state.activePath = tab.path; notify() } }, tab.name),
            React.createElement('button', { type: 'button', className: 'wf-tab-close', title: '关闭', onClick: (event) => { event.stopPropagation(); closeTab(tab) } }, uiIcon('close')),
          )
        }),
      ),
      React.createElement('div', { className: 'wf-editor-actions' },
        current.agentRunning ? React.createElement('span', { className: 'wf-readonly-chip', title: '智能体生成中，画板为只读' }, '只读') : null,
        active ? React.createElement('button', {
          type: 'button',
          className: `wf-icon-btn${active.content !== active.saved ? ' is-on' : ''}`,
          title: current.agentRunning ? '智能体生成中，暂不能保存' : (active.content !== active.saved ? '保存 (Ctrl+S)' : '没有未保存的修改'),
          disabled: current.agentRunning || active.content === active.saved,
          onClick: () => saveTab(active).catch((reason) => window.alert(reason instanceof Error ? reason.message : '保存失败')),
        }, uiIcon('save')) : null,
        React.createElement('button', {
          type: 'button',
          className: 'wf-icon-btn',
          title: '折叠画板',
          onClick: collapseEditor,
        }, uiIcon('collapse')),
      ),
    ),
    active ? React.createElement(CodeEditor, { tab: active, key: `${active.root}:${active.path}` }) : null,
  )
}

function shellName(shell) {
  const base = String(shell || '').replace(/\\/g, '/').split('/').filter(Boolean).pop() || 'shell'
  return base.replace(/\.exe$/i, '')
}

function shortPath(path) {
  const parts = String(path || '').replace(/\\/g, '/').split('/').filter(Boolean)
  if (!parts.length) return ''
  if (parts.length <= 2) return String(path || '')
  return `…/${parts.slice(-2).join('/')}`
}

function TerminalPanel() {
  const current = useStore()
  const [status, setStatus] = useState({ connected: false, cwd: '', shell: '' })
  const [command, setCommand] = useState('')
  const [lines, setLines] = useState([{ kind: 'meta', text: '正在连接工作区终端…' }])
  const [busy, setBusy] = useState(false)
  const history = useRef([])
  const historyAt = useRef(-1)
  const draft = useRef('')
  const logRef = useRef(null)
  const inputRef = useRef(null)
  useEffect(() => {
    let cancelled = false
    const query = current.root ? `?root=${encodeURIComponent(current.root)}` : ''
    setLines([{ kind: 'meta', text: '正在连接工作区终端…' }])
    fetch(`${TERMINAL}${query}`)
      .then(readJson)
      .then((data) => {
        if (cancelled) return
        setStatus(data)
        setLines([{ kind: 'meta', text: `已连接 ${shellName(data.shell)} · 命令在当前工作区目录执行` }])
      })
      .catch((reason) => {
        if (!cancelled) setLines([{ kind: 'err', text: `终端连接失败：${reason instanceof Error ? reason.message : String(reason)}` }])
      })
    return () => { cancelled = true }
  }, [current.root])
  useEffect(() => {
    const node = logRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [lines, busy])
  useEffect(() => {
    if (status.connected) inputRef.current?.focus()
  }, [status.connected, current.root])
  function push(next) {
    setLines((value) => [...value, ...next])
  }
  async function run(text) {
    if (!text || busy) return
    history.current = [...history.current.filter((item) => item !== text), text].slice(-50)
    historyAt.current = -1
    draft.current = ''
    setBusy(true)
    push([{ kind: 'cmd', text }])
    setCommand('')
    try {
      const data = await readJson(await fetch(TERMINAL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: text, root: current.root }),
      }))
      setStatus((currentStatus) => ({ ...currentStatus, connected: true, cwd: data.cwd || currentStatus.cwd }))
      const next = []
      const stdout = String(data.stdout || '').replace(/\s+$/, '')
      const stderr = String(data.stderr || '').replace(/\s+$/, '')
      if (stdout) next.push({ kind: 'out', text: stdout })
      if (stderr) next.push({ kind: 'err', text: stderr })
      if (!stdout && !stderr) next.push({ kind: 'meta', text: data.exitCode ? `退出码 ${data.exitCode}` : '没有输出' })
      else if (data.exitCode) next.push({ kind: 'meta', text: `退出码 ${data.exitCode}` })
      push(next)
    } catch (reason) {
      push([{ kind: 'err', text: reason instanceof Error ? reason.message : String(reason) }])
    } finally {
      setBusy(false)
      inputRef.current?.focus()
    }
  }
  function onKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault()
      run(command.trim())
      return
    }
    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && (event.code === 'KeyL' || event.key.toLowerCase() === 'l')) {
      event.preventDefault()
      setLines([])
      return
    }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    const list = history.current
    if (!list.length) return
    event.preventDefault()
    if (event.key === 'ArrowUp') {
      if (historyAt.current < 0) draft.current = command
      const next = historyAt.current < 0 ? list.length - 1 : Math.max(0, historyAt.current - 1)
      historyAt.current = next
      setCommand(list[next])
      return
    }
    if (historyAt.current < 0) return
    const next = historyAt.current + 1
    if (next >= list.length) {
      historyAt.current = -1
      setCommand(draft.current)
      return
    }
    historyAt.current = next
    setCommand(list[next])
  }
  const cwd = status.cwd || current.root || ''
  return React.createElement('section', { className: 'wf-terminal', 'aria-label': '工作区终端' },
    React.createElement('div', { className: 'wf-toolbar wf-terminal-head' },
      React.createElement('span', { className: `wf-hub-dot${status.connected ? ' is-on' : ''}`, 'aria-hidden': true }),
      React.createElement('span', { className: 'wf-toolbar-title' }, '终端'),
      React.createElement('span', { className: 'wf-terminal-meta' }, status.connected ? shellName(status.shell) : '未连接'),
      React.createElement('span', { className: 'wf-terminal-cwd', title: cwd }, shortPath(cwd) || '工作区'),
      React.createElement('button', {
        type: 'button',
        className: 'wf-terminal-clear',
        onClick: () => setLines([]),
      }, '清除'),
      React.createElement('button', {
        type: 'button',
        className: 'wf-icon-btn',
        title: '关闭终端',
        'aria-label': '关闭终端',
        onClick: closeTerminal,
      }, uiIcon('close')),
    ),
    React.createElement('div', { ref: logRef, className: 'wf-terminal-scroll', role: 'log' },
      lines.length ? lines.map((line, index) => React.createElement('div', {
        key: `${index}:${line.kind}`,
        className: `wf-term-line is-${line.kind}`,
      }, line.kind === 'cmd'
        ? React.createElement(React.Fragment, null,
          React.createElement('span', { className: 'wf-term-prompt', 'aria-hidden': true }, '$'),
          line.text,
        )
        : line.text)) : React.createElement('div', { className: 'wf-term-line is-meta' }, '输出已清除。在下方输入命令后回车。'),
    ),
    React.createElement('form', {
      className: 'wf-terminal-compose',
      onSubmit: (event) => { event.preventDefault(); run(command.trim()) },
    },
      React.createElement('span', { className: 'wf-term-prompt', 'aria-hidden': true }, '$'),
      React.createElement('input', {
        ref: inputRef,
        className: 'wf-terminal-input',
        value: command,
        'aria-label': '终端命令',
        placeholder: busy ? '正在执行…' : '输入命令后回车',
        disabled: busy || !status.connected,
        spellCheck: false,
        autoCapitalize: 'off',
        autoCorrect: 'off',
        onChange: (event) => {
          historyAt.current = -1
          setCommand(event.target.value)
        },
        onKeyDown,
      }),
    ),
  )
}

export function IdeLayer() {
  const current = useStore()
  const treeRef = useRef(null)
  const editorRef = useRef(null)
  const terminalRef = useRef(null)
  const filesOpen = current.panel === 'files'
  const terminalOpen = current.terminalOpen
  const showTree = (filesOpen || current.closing) && !current.sidebarCollapsed
  const editorOpen = current.tabs.length > 0 && !current.editorCollapsed
  const editorHidden = current.tabs.length > 0 && current.editorCollapsed
  const followHarness = current.themeMode === 'system'
  const themeClass = followHarness ? '' : (current.theme === 'light' ? ' is-light' : ' is-dark')
  useEffect(() => {
    const sync = () => {
      if (getPrefs().theme !== 'system') return
      const next = resolveTheme('system')
      if (state.theme === next) return
      state.theme = next
      notify()
    }
    sync()
    return watchHarnessTheme(sync)
  }, [])
  useLayoutEffect(() => {
    const sync = () => {
      const overlay = document.querySelector('[data-shell-overlay]')
      const frame = overlay?.parentElement
      if (!frame) return
      const region = frame.querySelector('[class*="_regionArea"], [data-sidebar-scrollport]')
      const center = frame.querySelector('[class*="_centerCol"], [data-center-col]') || frame.children[1]
      const regionWidth = region?.getBoundingClientRect().width ?? 0
      const collapsed = frame.hasAttribute('data-sidebar-collapsed') || (region ? regionWidth < 88 : false)
      if (state.sidebarCollapsed !== collapsed) {
        state.sidebarCollapsed = collapsed
        notify()
      }
      const tree = treeRef.current
      const editor = editorRef.current
      const terminal = terminalRef.current
      const frameRect = frame.getBoundingClientRect()
      if (tree && region && showTree) {
        const regionRect = region.getBoundingClientRect()
        tree.style.display = 'flex'
        tree.style.top = `${Math.max(0, regionRect.top - frameRect.top)}px`
        tree.style.left = `${Math.max(0, regionRect.left - frameRect.left)}px`
        tree.style.width = `${regionRect.width}px`
        tree.style.height = `${regionRect.height}px`
      } else if (tree) tree.style.display = 'none'
      const fallback = Math.round(Math.min(frameRect.width * 0.46, 760))
      const width = Math.round(Math.min(Math.max(state.editorWidth || fallback, 280), frameRect.width * 0.72))
      const terminalHeight = terminalOpen
        ? Math.min(Math.max(state.terminalHeight, 160), Math.round(frameRect.height * 0.6))
        : 0
      if (terminal && terminalOpen) {
        const regionRect = region?.getBoundingClientRect()
        const left = regionRect ? Math.max(0, regionRect.right - frameRect.left) : 0
        terminal.style.display = 'flex'
        terminal.style.left = `${left}px`
        terminal.style.right = '0'
        terminal.style.bottom = '0'
        terminal.style.height = `${terminalHeight}px`
      } else if (terminal) terminal.style.display = 'none'
      if (editor && editorOpen && center) {
        editor.style.display = 'flex'
        editor.style.top = '0'
        editor.style.bottom = terminalHeight ? `${terminalHeight}px` : '0'
        editor.style.width = `${width}px`
        center.style.marginRight = `${width}px`
        center.style.marginBottom = terminalHeight ? `${terminalHeight}px` : ''
      } else {
        if (editor) editor.style.display = 'none'
        if (center) {
          center.style.marginRight = editorHidden ? '36px' : ''
          center.style.marginBottom = terminalHeight ? `${terminalHeight}px` : ''
        }
      }
    }
    sync()
    const observer = new ResizeObserver(sync)
    const overlay = document.querySelector('[data-shell-overlay]')
    const frame = overlay?.parentElement
    if (frame) observer.observe(frame)
    const attrObserver = new MutationObserver(sync)
    if (frame) attrObserver.observe(frame, { attributes: true, attributeFilter: ['data-sidebar-collapsed'] })
    window.addEventListener('resize', sync)
    return () => {
      observer.disconnect()
      attrObserver.disconnect()
      window.removeEventListener('resize', sync)
      const nextFrame = document.querySelector('[data-shell-overlay]')?.parentElement
      const center = nextFrame?.querySelector('[class*="_centerCol"], [data-center-col]') || nextFrame?.children[1]
      if (center) {
        center.style.marginRight = ''
        center.style.marginBottom = ''
      }
    }
  }, [showTree, filesOpen, terminalOpen, editorOpen, editorHidden, current.closing, current.sidebarCollapsed, current.editorWidth, current.terminalHeight])
  if (!showTree && !editorOpen && !editorHidden && !terminalOpen) return null
  return React.createElement(React.Fragment, null,
    showTree ? React.createElement('div', {
      ref: treeRef,
      className: `wf-tree-slot${current.closing ? ' is-closing' : ''}`,
    }, React.createElement(FileTree)) : null,
    editorOpen ? React.createElement('div', {
      ref: editorRef,
      className: `wf-editor-slot${themeClass}`,
    },
      React.createElement('div', {
        className: 'wf-editor-resize',
        title: '拖动调整画板宽度',
        onPointerDown: (event) => {
          event.preventDefault()
          const slot = editorRef.current
          const startX = event.clientX
          const startWidth = slot?.getBoundingClientRect().width ?? current.editorWidth ?? 480
          const move = (next) => {
            const frame = document.querySelector('[data-shell-overlay]')?.parentElement
            const max = (frame?.getBoundingClientRect().width ?? 1200) * 0.72
            setEditorWidth(Math.min(Math.max(startWidth + (startX - next.clientX), 280), max))
          }
          const up = () => {
            window.removeEventListener('pointermove', move)
            window.removeEventListener('pointerup', up)
          }
          window.addEventListener('pointermove', move)
          window.addEventListener('pointerup', up)
        },
      }),
      React.createElement(Editor),
    ) : null,
    terminalOpen ? React.createElement('div', {
      ref: terminalRef,
      className: `wf-terminal-slot${themeClass}`,
    },
      React.createElement('div', {
        className: 'wf-terminal-resize',
        title: '拖动调整终端高度',
        onPointerDown: (event) => {
          event.preventDefault()
          const startY = event.clientY
          const startHeight = state.terminalHeight
          const move = (next) => {
            const frame = document.querySelector('[data-shell-overlay]')?.parentElement
            const max = (frame?.getBoundingClientRect().height ?? 800) * 0.6
            setTerminalHeight(Math.min(Math.max(startHeight + (startY - next.clientY), 160), max))
          }
          const up = () => {
            window.removeEventListener('pointermove', move)
            window.removeEventListener('pointerup', up)
          }
          window.addEventListener('pointermove', move)
          window.addEventListener('pointerup', up)
        },
      }),
      React.createElement(TerminalPanel),
    ) : null,
    editorHidden ? React.createElement('button', {
      type: 'button',
      className: `wf-editor-restore${themeClass}`,
      title: '展开画板',
      onClick: expandEditor,
    }, uiIcon('expand'), React.createElement('span', null, '展开画板')) : null,
  )
}
