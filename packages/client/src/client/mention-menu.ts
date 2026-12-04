/**
 * 自定义 @ 文件菜单：按目录层级异步追加结果，并用图标区分文件与文件夹。
 */
// @ts-nocheck
import React, { useEffect, useRef, useState } from 'react'
import {
  composerCard,
  composerTextarea,
  detectAtQuery,
  readDraft,
  replaceAtQueryWithFile,
} from './composer'
import { folderIconSvg, setiFileIcon } from './file-icons'
import { getPrefs, resolveTheme } from './prefs'
import { listDir, state, workspaceRoot } from './views'

const MAX_ROWS = 48
const MAX_LAYER = 12
const SKIP = new Set([
  'node_modules', '.git', 'dist', 'build', '.next', 'coverage',
  '__pycache__', '.venv', 'venv', '.turbo', 'out', '.cache',
  '.build', 'builtinextensions', '.idea', '.vscode', 'vscode', '.node-gyp', 'node-gyp',
  '.nuxt', '.output', 'bower_components', '.pnpm-store', '.yarn',
])

let mentionCtx = null
let suppressUntil = 0

export function bindMentionCtx(ctx) {
  mentionCtx = ctx
  return () => {
    if (mentionCtx === ctx) mentionCtx = null
  }
}

function matchQuery(value, query) {
  const text = String(value || '').toLowerCase()
  const q = String(query || '').trim().toLowerCase()
  return !q || text.includes(q)
}

function parentPath(path) {
  const rel = String(path || '').replace(/\\/g, '/')
  if (!rel || rel === '.') return '工作区根目录'
  const parts = rel.split('/').filter(Boolean)
  if (parts.length <= 1) return '工作区根目录'
  return parts.slice(0, -1).join('/')
}

function fileGlyph(name, isDirectory) {
  if (isDirectory) {
    return React.createElement('span', {
      className: 'wf-icon wf-file-icon',
      'aria-hidden': true,
      dangerouslySetInnerHTML: { __html: folderIconSvg(false) },
    })
  }
  const icon = setiFileIcon(name, resolveTheme(getPrefs().theme) === 'light')
  return React.createElement('span', {
    className: 'wf-icon wf-seti',
    'aria-hidden': true,
    style: { color: icon.color },
  }, icon.char)
}

function openTabItems(query) {
  return state.tabs
    .filter((tab) => matchQuery(tab.name, query) || matchQuery(tab.path, query))
    .map((tab) => ({
      name: tab.name,
      path: tab.path,
      isDirectory: false,
      open: true,
    }))
}

function foldName(value) {
  return String(value || '').normalize('NFC').toLowerCase()
}

function appendHits(seen, files, query) {
  const extra = []
  const q = foldName(query)
  for (const file of files) {
    const path = String(file.path || '')
    const name = file.name || path.split('/').filter(Boolean).pop() || path
    if (!path || seen.has(path)) continue
    if (q && !foldName(name).includes(q)) continue
    seen.add(path)
    extra.push({
      name,
      path,
      isDirectory: Boolean(file.isDirectory),
      open: false,
    })
  }
  return extra
}

function shouldSkip(name) {
  return SKIP.has(foldName(name))
}

/** 与文件树同一接口：先读根目录再读子文件夹，按文件名过滤。 */
async function searchWorkspace(root, query, signal, onLayer) {
  if (!root) throw new Error('未找到工作区路径')
  const q = foldName(query)
  let queue = ['.']
  for (let layer = 0; layer < MAX_LAYER && queue.length; layer += 1) {
    if (signal?.aborted) return
    const next = []
    for (const dir of queue) {
      if (signal?.aborted) return
      const files = await listDir(root, dir, signal)
      const hits = []
      for (const file of files) {
        if (shouldSkip(file.name)) continue
        if (foldName(file.name).includes(q)) hits.push(file)
        if (file.isDirectory && !String(file.name).startsWith('.')) next.push(file.path)
      }
      if (hits.length) onLayer(hits)
    }
    queue = next
  }
}

function pickFile(path) {
  suppressUntil = Date.now() + 400
  replaceAtQueryWithFile(path)
}

function readTrigger() {
  if (Date.now() < suppressUntil) return null
  const area = composerTextarea()
  if (!area || document.activeElement !== area) return null
  return detectAtQuery(area.value ?? readDraft(), area.selectionStart ?? 0)
}

function menuStyle() {
  const card = composerCard()
  const area = composerTextarea()
  const box = (card || area)?.getBoundingClientRect()
  if (!box) return { display: 'none' }
  const width = Math.min(440, Math.max(280, box.width - 36))
  return {
    position: 'fixed',
    left: `${Math.max(12, box.left + 18)}px`,
    bottom: `${Math.max(12, window.innerHeight - box.top + 6)}px`,
    width: `${width}px`,
    zIndex: 80,
  }
}

export function FileMentionMenu() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [items, setItems] = useState([])
  const [active, setActive] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [style, setStyle] = useState({ display: 'none' })
  const tokenRef = useRef(0)

  useEffect(() => {
    let frame = 0
    const sync = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const trigger = readTrigger()
        if (!trigger) {
          setOpen(false)
          return
        }
        setQuery(trigger.query)
        setOpen(true)
        setStyle(menuStyle())
      })
    }
    const onPointer = (event) => {
      if (!event.target?.closest?.('.wf-mention-menu, textarea')) setOpen(false)
    }
    document.addEventListener('input', sync, true)
    document.addEventListener('keyup', sync, true)
    document.addEventListener('compositionend', sync, true)
    document.addEventListener('click', onPointer, true)
    document.addEventListener('selectionchange', sync)
    window.addEventListener('resize', sync)
    sync()
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('input', sync, true)
      document.removeEventListener('keyup', sync, true)
      document.removeEventListener('compositionend', sync, true)
      document.removeEventListener('click', onPointer, true)
      document.removeEventListener('selectionchange', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const token = tokenRef.current + 1
    tokenRef.current = token
    const abort = new AbortController()
    const opened = openTabItems(query)
    setItems(opened)
    setActive(0)
    setError('')
    if (!query.trim()) {
      setLoading(false)
      return () => abort.abort()
    }
    setLoading(true)
    const seen = new Set(opened.map((row) => row.path))
    ;(async () => {
      const root = workspaceRoot(mentionCtx)
      try {
        await searchWorkspace(root, query, abort.signal, (files) => {
          if (tokenRef.current !== token) return
          const extra = appendHits(seen, files, query)
          if (!extra.length) return
          setItems((prev) => {
            const have = new Set(prev.map((row) => row.path))
            const next = [...prev]
            for (const row of extra) {
              if (have.has(row.path)) continue
              next.push(row)
            }
            return next.slice(0, MAX_ROWS)
          })
        })
      } catch (reason) {
        if (abort.signal.aborted || tokenRef.current !== token) return
        setError(reason instanceof Error ? reason.message : '无法读取工作区')
      } finally {
        if (tokenRef.current === token) setLoading(false)
      }
    })()
    return () => abort.abort()
  }, [open, query])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (!open) return
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (!items.length) return
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        event.stopPropagation()
        setActive((index) => (index + 1) % items.length)
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        event.stopPropagation()
        setActive((index) => (index - 1 + items.length) % items.length)
      } else if (event.key === 'Enter' || event.key === 'Tab') {
        const row = items[active]
        if (!row?.path) return
        event.preventDefault()
        event.stopPropagation()
        pickFile(row.path)
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [open, items, active])

  if (!open) return null
  const empty = !items.length && !loading
  const searchRoot = workspaceRoot(mentionCtx)
  const emptyText = error
    || (query.trim()
      ? `未找到匹配项${searchRoot ? `（${searchRoot}）` : ''}`
      : '暂无打开文件，继续输入以搜索工作区')
  return React.createElement('div', {
    className: 'wf-mention-menu',
    role: 'listbox',
    style,
  },
    items.map((row, index) => React.createElement('button', {
      key: `${row.path}:${index}`,
      type: 'button',
      role: 'option',
      className: `wf-mention-row${index === active ? ' is-active' : ''}`,
      onMouseEnter: () => setActive(index),
      onMouseDown: (event) => event.preventDefault(),
      onClick: () => {
        pickFile(row.path)
        setOpen(false)
      },
    },
      fileGlyph(row.name, row.isDirectory),
      React.createElement('span', { className: 'wf-mention-name' }, row.name),
      React.createElement('span', { className: 'wf-mention-path' }, row.open ? '画板已打开' : parentPath(row.path)),
    )),
    empty ? React.createElement('div', { className: 'wf-mention-empty' }, emptyText) : null,
    loading ? React.createElement('div', { className: 'wf-mention-status' }, '正在搜索子文件夹…') : null,
  )
}
