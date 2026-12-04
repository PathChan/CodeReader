/**
 * 引用 chip 的悬停预览与点击定位。
 *
 * 引用只有一套 UI（输入框里的 chip），但同一条引用在两处出现：
 * - 输入框：chip 由 DSH 的 Lexical 装饰节点渲染，标签只是标题，拿不到原文；
 * - 对话气泡：本插件把 <file>/<sel> 标签渲染成 tag。
 * 两处都解析成同一条「引用记录」（kind / label / path / lines / preview），
 * 共用这套浮层与定位逻辑：悬停看原文，点击定位（AI 回复 -> 高亮原文段落，
 * 画板/文件 -> 在画板里打开并选中行）。
 */
// @ts-nocheck
import { CHIP_SOURCE, referenceOf } from './reference-codec'
import { readOccurrences } from './composer'
import { openAbsoluteInCanvas } from './views'

/** DSH 输入框 chip 与气泡 tag 的统一选择器。 */
const CHIP_SELECTOR = '[data-wf-chip], [data-composer-card] span[class*="_chip"]'

/** 高亮原文时跳过的区域：输入框、气泡 tag 自身、各种浮层。 */
const SKIP_SELECTOR = '[data-composer-card], [data-composer-seat], [data-wf-chip], .wf-ref-pop, .wf-chip-pop, .wf-mention-menu'

/** 插件根 ctx，用来拿 workspaces（在画板里打开文件）。 */
let pluginCtx = null

/** 预览浮层（单例）。 */
let popover = null

/** 当前浮层对应的 chip 元素。 */
let hoverChip = null

/** 等待展开的 chip（指针在同一个 chip 内移动时不重复计时）。 */
let pendingChip = null

let showTimer = 0
let hideTimer = 0

/**
 * 绑定插件根 ctx。
 * @param ctx 插件根 context。
 * @returns 解绑函数。
 */
export function bindPreviewCtx(ctx) {
  pluginCtx = ctx
  return () => {
    if (pluginCtx === ctx) pluginCtx = null
  }
}

/** 指针事件 -> 命中的 chip 元素。 */
function closestChip(target) {
  const el = target instanceof Element ? target : target?.parentElement
  if (!el?.closest) return null
  return el.closest(CHIP_SELECTOR)
}

/** 气泡 tag 的 data-* -> 引用记录。 */
function recordFromDataset(dataset) {
  if (!dataset) return null
  const kind = dataset.wfKind === 'quote' ? 'quote' : 'file'
  const path = String(dataset.wfPath || '')
  return {
    kind: kind === 'quote' ? (path === 'AI回复' ? 'reply' : 'canvas') : 'file',
    label: String(dataset.wfLabel || path),
    path,
    lines: String(dataset.wfLines || ''),
    preview: String(dataset.wfPreview || path),
  }
}

/**
 * 输入框 chip -> 引用记录。
 * 编辑器里的 chip 节点与 `input.occurrences` 都是文档顺序，下标一一对应；
 * 万一数量对不上（别的插件也插了 chip），退回按标题匹配。
 */
function recordFromComposerChip(el) {
  const chips = Array.from(document.querySelectorAll('[data-composer-card] span[class*="_chip"]'))
  const index = chips.indexOf(el)
  if (index < 0) return null
  const occurrences = readOccurrences()
  if (!occurrences.length) return null
  const title = el.getAttribute('title') || el.textContent || ''
  const entry = occurrences.length === chips.length
    ? occurrences[index]
    : occurrences.find((occ) => occ.label === title)
  if (!entry || entry.source !== CHIP_SOURCE) return null
  return referenceOf(entry.ref)
}

/** chip 元素 -> 引用记录。 */
function recordOfChip(el) {
  const tagged = el.closest?.('[data-wf-chip]')
  if (tagged) return recordFromDataset(tagged.dataset)
  return recordFromComposerChip(el)
}

/** 浮层第一行：说明这条引用是什么。 */
function headText(record) {
  if (record.kind === 'reply') return `AI 回复原文${record.lines ? ` · ${record.lines}` : ''}`
  if (record.kind === 'canvas') return `${record.path}${record.lines ? ` · ${record.lines}` : ''}`
  return record.path || record.label || '引用'
}

/** 建/取预览浮层。 */
function ensurePopover() {
  if (popover?.isConnected) return popover
  popover = document.createElement('div')
  popover.className = 'wf-ref-pop'
  popover.hidden = true
  popover.addEventListener('pointerenter', cancelHide)
  popover.addEventListener('pointerleave', () => scheduleHide())
  document.body.append(popover)
  return popover
}

/** 把浮层定位到 chip 上方（放不下就放下方）。 */
function placePopover(anchor) {
  const pop = ensurePopover()
  const rect = anchor.getBoundingClientRect()
  pop.hidden = false
  pop.style.visibility = 'hidden'
  pop.style.left = '0px'
  pop.style.top = '0px'
  const box = pop.getBoundingClientRect()
  const width = box.width || 340
  const height = box.height || 96
  const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12))
  let top = rect.top - height - 8
  if (top < 12) top = Math.min(window.innerHeight - height - 12, rect.bottom + 8)
  pop.style.left = `${left}px`
  pop.style.top = `${Math.max(12, top)}px`
  pop.style.visibility = ''
}

/** 渲染浮层内容并定位。 */
function showPreview(anchor, record) {
  if (!record) return
  const pop = ensurePopover()
  const head = document.createElement('div')
  head.className = 'wf-chip-pop-head'
  head.textContent = headText(record)
  const body = document.createElement('pre')
  body.className = 'wf-chip-pop-body'
  body.textContent = String(record.preview || record.label || '')
  const hint = document.createElement('div')
  hint.className = 'wf-ref-pop-hint'
  hint.textContent = '点击定位原文'
  pop.replaceChildren(head, body, hint)
  hoverChip = anchor
  placePopover(anchor)
}

/** 立即收起浮层。 */
export function hidePreview() {
  window.clearTimeout(showTimer)
  window.clearTimeout(hideTimer)
  showTimer = 0
  hideTimer = 0
  hoverChip = null
  pendingChip = null
  if (popover?.isConnected) popover.hidden = true
}

function cancelHide() {
  window.clearTimeout(hideTimer)
}

/** 延时收起：留出从 chip 移到浮层的时间。 */
function scheduleHide() {
  window.clearTimeout(hideTimer)
  hideTimer = window.setTimeout(hidePreview, 240)
}

/** 延时展开：扫过 chip 时不要闪；同一个 chip 内移动不重复计时。 */
function scheduleShow(chip) {
  if (chip === pendingChip && showTimer) return
  pendingChip = chip
  window.clearTimeout(showTimer)
  cancelHide()
  showTimer = window.setTimeout(() => {
    showTimer = 0
    const record = recordOfChip(chip)
    if (pendingChip !== chip) return
    if (record) showPreview(chip, record)
  }, 180)
}

/** 行号范围 `L3-L7` -> `{ from, to }`。 */
function parseLines(lines) {
  const match = String(lines || '').match(/L?(\d+)(?:\s*-\s*L?(\d+))?/)
  if (!match) return null
  const from = Number(match[1]) || 1
  const to = Number(match[2] || match[1]) || from
  return { from: Math.min(from, to), to: Math.max(from, to) }
}

/** 第 lineNo 行（1 起）在整段文本里的起始偏移。 */
function lineOffset(allLines, lineNo) {
  let offset = 0
  for (let index = 0; index < Math.min(lineNo - 1, allLines.length); index += 1) {
    offset += allLines[index].length + 1
  }
  return offset
}

/** 在画板代码区选中行范围。 */
function selectAreaLines(area, range) {
  const allLines = String(area.value || '').split('\n')
  const start = lineOffset(allLines, range.from)
  const end = lineOffset(allLines, range.to) + (allLines[range.to - 1]?.length ?? 0)
  try {
    area.focus()
    area.setSelectionRange(start, end)
    const lineHeight = Number.parseFloat(window.getComputedStyle(area).lineHeight) || 18
    area.scrollTop = Math.max(0, lineHeight * (range.from - 3))
  } catch { /* 选区失败不影响打开文件 */ }
}

/** 画板异步加载：等代码区出现后再选中行。 */
function selectLinesWhenReady(lines) {
  const range = parseLines(lines)
  if (!range) return
  let tries = 0
  const tick = () => {
    const area = document.querySelector('textarea.wf-code')
    if (!area) {
      tries += 1
      if (tries < 90) window.requestAnimationFrame(tick)
      return
    }
    selectAreaLines(area, range)
  }
  window.requestAnimationFrame(tick)
}

/** 在画板里打开文件（带行号时顺带选中）。 */
function openCanvasReference(record) {
  const target = record.abs || record.path
  if (!target) return false
  const workspaces = pluginCtx?.get?.('workspaces')
  Promise.resolve(openAbsoluteInCanvas(target, workspaces)).catch(() => {})
  if (record.lines) selectLinesWhenReady(record.lines)
  return true
}

/** 该文本节点是否属于不该被高亮的区域。 */
function skipNode(node) {
  const el = node?.parentElement
  return Boolean(el?.closest?.(SKIP_SELECTOR))
}

/**
 * 在对话里高亮一段原文（用浏览器选区高亮，不改 React 管理的 DOM）。
 * @param passage 引用原文。
 * @returns 是否找到并高亮。
 */
function highlightTranscript(passage) {
  const needle = String(passage || '').trim()
  if (!needle) return false
  const scope = document.querySelector('[data-conversation-scroll]') || document.body
  const probes = [needle.slice(0, 24), needle.slice(0, 12), needle.slice(0, 6)].filter(Boolean)
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()
  while (node) {
    const value = node.nodeValue || ''
    if (value.length >= 2 && !skipNode(node)) {
      for (const probe of probes) {
        const at = value.indexOf(probe)
        if (at < 0) continue
        const range = document.createRange()
        range.setStart(node, at)
        range.setEnd(node, Math.min(value.length, at + needle.length))
        const selection = window.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
        node.parentElement?.scrollIntoView({ block: 'center', behavior: 'smooth' })
        return true
      }
    }
    node = walker.nextNode()
  }
  return false
}

/**
 * 定位一条引用的来源。
 * @param record 引用记录。
 * @returns 是否执行了定位。
 */
export function focusReference(record) {
  if (!record) return false
  hidePreview()
  if (record.kind === 'reply') return highlightTranscript(record.preview)
  if (record.kind === 'canvas' || record.kind === 'file') return openCanvasReference(record)
  return highlightTranscript(record.preview)
}

/** 输入框 chip 的点击（DSH 的 openReference 钩子）-> 按 ref 定位。 */
export function openReferenceByRef(ref) {
  return focusReference(referenceOf(ref))
}

/**
 * 绑定悬停预览与点击定位。
 * @returns 解绑函数。
 */
export function bindReferencePreview() {
  const onOver = (event) => {
    const chip = closestChip(event.target)
    if (!chip || chip === hoverChip) return
    scheduleShow(chip)
  }
  const onOut = (event) => {
    const chip = closestChip(event.target)
    if (!chip) return
    const to = event.relatedTarget
    if (to && (chip.contains(to) || popover?.contains(to))) return
    scheduleHide()
  }
  const onClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
    if (event.target?.closest?.('.wf-file-chip-x')) return
    const chip = closestChip(event.target)
    // 输入框 chip 的点击由 DSH 派发给 openReference，这里只处理气泡 tag
    if (!chip || !chip.matches('[data-wf-chip]')) return
    const record = recordOfChip(chip)
    if (!record) return
    event.preventDefault()
    focusReference(record)
  }
  const onScroll = () => hidePreview()
  document.addEventListener('pointerover', onOver, true)
  document.addEventListener('pointerout', onOut, true)
  document.addEventListener('click', onClick, true)
  window.addEventListener('scroll', onScroll, true)
  window.addEventListener('resize', onScroll)
  return () => {
    document.removeEventListener('pointerover', onOver, true)
    document.removeEventListener('pointerout', onOut, true)
    document.removeEventListener('click', onClick, true)
    window.removeEventListener('scroll', onScroll, true)
    window.removeEventListener('resize', onScroll)
    hidePreview()
    popover?.remove()
    popover = null
  }
}
