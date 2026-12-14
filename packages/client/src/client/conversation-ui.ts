/**
 * 把对话气泡里的 <file>/<sel> 换成标签，并给 AI 回复选区加上「添加到对话框」。
 */
// @ts-nocheck
import React, { useEffect, useState } from 'react'
import { insertReplyQuote, parseMentions } from './composer'
import { folderIconSvg, setiFileIcon } from './file-icons'
import { getPrefs, resolveTheme } from './prefs'

const SKIP = '.wf-editor, .wf-tree, .wf-terminal, .wf-mention-menu, .wf-select-bubble, .wf-file-chip, [data-composer-card], [data-composer-seat], textarea, input'

function fileGlyphNode(name, isDirectory) {
  const wrap = document.createElement('span')
  wrap.className = isDirectory ? 'wf-icon wf-file-icon' : 'wf-icon wf-seti'
  wrap.setAttribute('aria-hidden', 'true')
  if (isDirectory) {
    wrap.innerHTML = folderIconSvg(false)
    return wrap
  }
  const icon = setiFileIcon(name, resolveTheme(getPrefs().theme) === 'light')
  wrap.style.color = icon.color
  wrap.textContent = icon.char
  return wrap
}

export function mentionChipElement(chip) {
  const quote = chip.kind === 'quote'
  const el = document.createElement('span')
  el.className = `wf-file-chip${quote ? ' is-quote' : ''}`
  el.dataset.wfChip = '1'
  el.title = quote ? (chip.preview || chip.path) : chip.path
  // 悬停预览 / 点击定位（reference-preview.ts）从这些 data-* 读引用来源
  el.dataset.wfKind = quote ? 'quote' : 'file'
  el.dataset.wfPath = String(chip.path || '')
  el.dataset.wfLines = String(chip.lines || '')
  el.dataset.wfPreview = String(chip.preview || '')
  el.dataset.wfLabel = quote ? `${chip.name} ${chip.lines || ''}`.trim() : String(chip.name || chip.path || '')
  el.append(fileGlyphNode(chip.name, Boolean(chip.path?.endsWith('/'))))
  const kind = document.createElement('span')
  kind.className = 'wf-file-chip-kind'
  kind.textContent = quote ? '选中' : '@'
  const label = document.createElement('span')
  label.className = 'wf-file-chip-name'
  label.textContent = quote ? `${chip.name} ${chip.lines || ''}`.trim() : chip.name
  el.append(kind, label)
  return el
}

function skipped(node) {
  const el = node.nodeType === 1 ? node : node.parentElement
  return Boolean(el?.closest?.(SKIP))
}

function decorateCustomTags(root) {
  const tags = root.querySelectorAll('file, sel')
  for (const tag of tags) {
    if (skipped(tag) || tag.closest('[data-wf-chip]')) continue
    const name = tag.tagName.toLowerCase()
    if (name === 'file') {
      const path = String(tag.textContent || '').trim()
      if (!path) continue
      tag.replaceWith(mentionChipElement({
        kind: 'file',
        path,
        name: path.split('/').filter(Boolean).pop() || path,
      }))
      continue
    }
    const path = tag.getAttribute('file') || '选中'
    const lines = tag.getAttribute('lines') || ''
    const preview = String(tag.textContent || '').trim()
    tag.replaceWith(mentionChipElement({
      kind: 'quote',
      path,
      name: path.split('/').filter(Boolean).pop() || path,
      lines,
      preview,
    }))
  }
}

function decorateTextNode(node) {
  const text = node.nodeValue || ''
  if (!text.includes('<file>') && !text.includes('<sel')) return
  const parts = []
  const marks = parseMentions(text).sort((left, right) => left.start - right.start)
  if (!marks.length) return
  let cursor = 0
  for (const mark of marks) {
    if (mark.start > cursor) parts.push(document.createTextNode(text.slice(cursor, mark.start)))
    parts.push(mentionChipElement(mark))
    cursor = mark.end
  }
  if (cursor < text.length) parts.push(document.createTextNode(text.slice(cursor)))
  const frag = document.createDocumentFragment()
  for (const part of parts) frag.append(part)
  node.parentNode?.replaceChild(frag, node)
}

function decorateTree(root) {
  if (!root || root.nodeType !== 1) return
  decorateCustomTags(root)
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) {
    const current = walker.currentNode
    if (skipped(current) || current.parentElement?.closest('[data-wf-chip]')) continue
    const value = current.nodeValue || ''
    if (value.includes('<file>') || value.includes('<sel')) nodes.push(current)
  }
  for (const node of nodes) decorateTextNode(node)
}

export function bindConversationDecorate() {
  let frame = 0
  const sync = () => {
    window.cancelAnimationFrame(frame)
    frame = window.requestAnimationFrame(() => decorateTree(document.body))
  }
  const observer = new MutationObserver(sync)
  observer.observe(document.body, { childList: true, subtree: true })
  sync()
  return () => {
    observer.disconnect()
    window.cancelAnimationFrame(frame)
  }
}

function blockedTarget(node) {
  const el = node?.nodeType === 1 ? node : node?.parentElement
  return Boolean(el?.closest?.(SKIP + ', .wf-code-wrap'))
}

function assistantSelection() {
  const sel = window.getSelection()
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null
  const range = sel.getRangeAt(0)
  const text = String(sel.toString() || '')
  if (!text.trim()) return null
  const node = range.commonAncestorContainer
  if (blockedTarget(node)) return null
  const el = node.nodeType === 1 ? node : node.parentElement
  if (el?.closest?.('[data-composer-card], [data-composer-seat], [class*="_projectRow"], .wf-tree-slot')) return null
  const rect = range.getBoundingClientRect()
  if (!rect || (rect.width === 0 && rect.height === 0)) return null
  return { text, rect }
}

export function ReplySelectionBubble() {
  const [bubble, setBubble] = useState(null)
  useEffect(() => {
    const hide = () => setBubble(null)
    const place = () => {
      const next = assistantSelection()
      if (!next) {
        hide()
        return
      }
      const top = next.rect.top < 48 ? next.rect.bottom + 8 : next.rect.top - 36
      setBubble({
        text: next.text,
        top,
        left: Math.min(window.innerWidth - 160, Math.max(12, next.rect.left)),
      })
    }
    const onUp = (event) => {
      if (event.target?.closest?.('.wf-select-bubble')) return
      window.requestAnimationFrame(place)
    }
    document.addEventListener('mouseup', onUp, true)
    document.addEventListener('keyup', place, true)
    document.addEventListener('scroll', hide, true)
    return () => {
      document.removeEventListener('mouseup', onUp, true)
      document.removeEventListener('keyup', place, true)
      document.removeEventListener('scroll', hide, true)
    }
  }, [])
  if (!bubble) return null
  return React.createElement('button', {
    type: 'button',
    className: 'wf-select-bubble is-fixed',
    style: { top: `${bubble.top}px`, left: `${bubble.left}px` },
    onMouseDown: (event) => event.preventDefault(),
    onClick: () => {
      insertReplyQuote(bubble.text)
      window.getSelection()?.removeAllRanges()
      setBubble(null)
    },
  }, '添加到对话框')
}
