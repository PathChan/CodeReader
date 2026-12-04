/**
 * 往 DSH 输入框写路径与选区。
 *
 * 输入框是 Lexical 富文本（`[data-composer-input]`），既没有 textarea 也拿不到
 * 光标 DOM；草稿的读写只有一条通道：`conversation.input.dock` 给到的
 * `input.draft` + `inputActions.setDraft`，由 ComposerBridge 绑定成 composerBridge。
 * 引用只落成输入框里的真 chip（不再有第二套标签栏），chip 插不进去时才退回纯文本标签。
 * 会话切走再切回来时 DSH 会把草稿按文本重新塞回去（chip 被拍平），rechipComposerTags()
 * 负责把草稿里的标签重新变回 chip，否则回显不出来。
 */
// @ts-nocheck
import { CHIP_SOURCE, isReferenceSourceReady, rememberReference } from './reference-codec'

const FILE_MIME = 'application/x-codereader-file'

/** AI 回复选区的伪路径：`<sel file="AI回复" …>`。 */
export const REPLY_ORIGIN = 'AI回复'

/** 当前会话输入区的读写桥：草稿快照 + occurrences + setDraft + captureInsertion。 */
const bridges = new Map()

/** 最近绑定的一份桥（当前会话 id 还没同步时的兜底）。 */
let latestBridge = null

/** 插件根 ctx，用来解析当前会话作用域并派发 chip 插入事件。 */
let pluginCtx = null

/**
 * 绑定插件根 ctx（plugin.ts 的 apply 里调用）。
 * @returns 解绑函数。
 */
export function bindPluginCtx(ctx) {
  pluginCtx = ctx
  return () => {
    if (pluginCtx === ctx) pluginCtx = null
  }
}

/**
 * 绑定当前会话的输入桥（ComposerBridge 每次拿到新的 inputActions 时调用）。
 * @param next `{ sessionId, readDraft, readOccurrences, setDraft, captureInsertion }`；缺 setDraft 视为无效。
 * @returns 解绑函数。
 */
export function bindComposerBridge(next) {
  const candidate = next && typeof next.setDraft === 'function' ? next : null
  if (!candidate) {
    latestBridge = null
    return () => {}
  }
  const id = String(candidate.sessionId || '')
  bridges.set(id, candidate)
  latestBridge = candidate
  return () => {
    if (bridges.get(id) === candidate) bridges.delete(id)
    if (latestBridge === candidate) latestBridge = null
  }
}

/** 当前会话的输入桥：按当前会话 id 取，取不到才退回最近绑定的那份。 */
function activeBridge() {
  const current = currentSessionId()
  if (current && bridges.has(current)) return bridges.get(current)
  return latestBridge
}

/** 当前会话 id（DSH sessions 服务的 list 快照）。 */
function currentSessionId() {
  try {
    return pluginCtx?.get?.('sessions')?.list?.getSnapshot?.()?.current || ''
  } catch {
    return ''
  }
}

/** 文件路径 -> `<file>` 标签。 */
export function fileTag(path) {
  const rel = String(path || '').replace(/\\/g, '/').replace(/^\.\//, '')
  return rel ? `<file>${rel}</file>` : ''
}

/**
 * 画板选区 -> 行号范围与正文；标签文本和 chip 标题共用这套计算。
 * @returns 选区无效（无正文或无标签页）时为 null。
 */
function selectionInfo(tab, text, start, end) {
  const body = String(text || '').replace(/\s+$/, '')
  if (!body || !tab) return null
  const fromOff = Math.min(Number(start) || 0, Number(end) || 0)
  const before = String(tab.content || '').slice(0, fromOff)
  const from = (before.match(/\n/g)?.length ?? 0) + 1
  const to = from + (body.match(/\n/g)?.length ?? 0)
  return {
    body,
    lines: from === to ? `L${from}` : `L${from}-L${to}`,
    path: String(tab.path || '').replace(/"/g, ''),
  }
}

/** 模型侧看到的选区标签文本。 */
function selectionTag(info) {
  return `<sel file="${info.path}" lines="${info.lines}">\n${info.body}\n</sel>`
}

/** 把草稿里的 <file>/<sel> 标签解析成 chip 描述（dock 与对话气泡共用）。 */
export function parseMentions(draft) {
  const text = String(draft || '')
  const found = []
  const seen = new Set()
  const fileRe = /<file>([^<]+)<\/file>/g
  let match
  while ((match = fileRe.exec(text)) !== null) {
    const path = match[1].trim()
    if (!path || seen.has(`file:${path}`)) continue
    seen.add(`file:${path}`)
    found.push({
      kind: 'file',
      id: `file:${path}`,
      path,
      name: path.split('/').filter(Boolean).pop() || path,
      preview: path,
      start: match.index,
      end: match.index + match[0].length,
    })
  }
  const selRe = /<sel\s+file="([^"]*)"\s+lines="([^"]*)">([\s\S]*?)<\/sel>/g
  while ((match = selRe.exec(text)) !== null) {
    const path = match[1]
    const lines = match[2]
    const body = String(match[3] || '').replace(/^\n/, '').replace(/\n$/, '')
    found.push({
      kind: 'quote',
      id: `sel:${path}:${lines}:${match.index}`,
      path,
      name: path.split('/').filter(Boolean).pop() || path,
      lines,
      preview: body,
      start: match.index,
      end: match.index + match[0].length,
    })
  }
  const atRe = /(^|\s)@([^\s@<]+)/g
  while ((match = atRe.exec(text)) !== null) {
    const path = match[2]
    if (!path || seen.has(`file:${path}`)) continue
    seen.add(`file:${path}`)
    found.push({
      kind: 'file',
      id: `file:${path}`,
      path,
      name: path.split('/').filter(Boolean).pop() || path,
      preview: path,
      start: match.index + (match[1]?.length ?? 0),
      end: match.index + match[0].length,
    })
  }
  return found
}

/**
 * 旧版纯 textarea 输入框的探测，只给自定义 @ 菜单（mention-menu.ts）用。
 * 现在这条路径拿不到元素，@ 菜单需要改用 input.captureInsertion 迁移。
 */
export function composerTextarea() {
  return document.querySelector('[data-composer-card] textarea')
    || document.querySelector('[data-composer-seat] textarea')
}

/** 输入框卡片元素（旧版 @ 菜单定位、拖放高亮用）。 */
export function composerCard() {
  return document.querySelector('[data-composer-card]')
    || document.querySelector('[data-composer-seat]')
}

/**
 * 读当前草稿。
 * @returns 走输入桥的 input.draft 快照；未绑定时空串。
 */
export function readDraft() {
  try {
    return String(activeBridge()?.readDraft?.() ?? '')
  } catch {
    return ''
  }
}

/** 读当前草稿里的 chip 区间（`input.occurrences`），用来认出「已经是 chip」的引用。 */
export function readOccurrences() {
  try {
    const list = activeBridge()?.readOccurrences?.()
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

/** 草稿里还没被 chip 覆盖的标签（会话切回来后被拍平的那批）。 */
function flatTags(draft) {
  const occurrences = readOccurrences()
  return parseMentions(draft).filter((mark) => !occurrences.some((occ) => (
    mark.start < occ.offset + occ.length && occ.offset < mark.end
  )))
}

/** 整串替换草稿（唯一写入口）；输入桥没绑定时不写并返回 false。 */
function writeDraft(next) {
  const text = String(next || '')
  const current = activeBridge()
  if (typeof current?.setDraft !== 'function') return false
  current.setDraft(text)
  return true
}

/** 拼接两段草稿，避免标签与正文粘在一起。 */
function joinDraft(current, piece) {
  const text = String(current || '')
  const add = String(piece || '')
  if (!add) return text
  if (!text) return add
  const gap = /\s$/.test(text) ? '' : (add.startsWith('\n') ? '' : ' ')
  return `${text}${gap}${add}`
}

/** 当前会话作用域的 ctx（派发 chip 插入事件要用）。 */
function currentSessionCtx() {
  const id = activeBridge()?.sessionId
  if (!id) return undefined
  return pluginCtx?.get?.('sessions')?.scope?.(id)
}

/** 引用描述 -> 登记表记录（悬停预览与点击定位用）。 */
function referenceMeta(reference, tag) {
  return {
    kind: String(reference.kind || 'file'),
    label: String(reference.label || tag),
    path: String(reference.path || ''),
    lines: String(reference.lines || ''),
    preview: String(reference.preview || ''),
    abs: String(reference.abs || ''),
  }
}

/** 派发一次 chip 插入（span 与登记由调用方准备）。 */
function dispatchChip(sessionCtx, span, ref, reference, tag) {
  return sessionCtx.bail(sessionCtx, 'slash/input-insert-reference', {
    reference: {
      source: CHIP_SOURCE,
      ref,
      label: String(reference.label || tag),
      appearance: reference.appearance || 'file',
      clipboardText: tag,
    },
    span,
  }) === true
}

/**
 * 作为真 chip 插入一条引用。
 * chip 只占一个节点，编辑器里不再出现 <file>/<sel> 原文；提交时由 codec 还原标签。
 * @returns 输入框是否真的插入了 chip。
 */
function insertReferenceChip(reference) {
  const tag = String(reference?.tag || '')
  if (!tag) return false
  // 没有序列化来源时插 chip 会让提交被 DSH 拒绝，宁可退回文本标签
  if (!isReferenceSourceReady()) return false
  const sessionCtx = currentSessionCtx()
  const current = activeBridge()
  if (!sessionCtx?.bail || typeof current?.captureInsertion !== 'function') return false
  let span
  try {
    span = current.captureInsertion()
  } catch {
    return false
  }
  if (!span) return false
  const ref = rememberReference(tag, referenceMeta(reference, tag))
  if (!ref) return false
  try {
    return dispatchChip(sessionCtx, span, ref, reference, tag)
  } catch {
    return false
  }
}

/**
 * 插入一条引用：先试 chip，失败退回纯文本标签。
 * @param reference `{ label, tag, appearance, kind, path, lines, preview, abs }`。
 * @returns 是否写入成功。
 */
export function insertComposerReference(reference) {
  const tag = String(reference?.tag || '')
  if (!tag) return false
  if (insertReferenceChip(reference)) return true
  return insertComposerText(tag.endsWith('\n') ? tag : `${tag} `)
}

/** 追加一段纯文本到草稿末尾。 */
export function insertComposerText(piece) {
  const add = String(piece || '')
  if (!add) return false
  return writeDraft(joinDraft(readDraft(), add.endsWith('\n') ? add : `${add} `))
}

/** 插入一个文件/目录引用。 */
export function insertFileMention(path) {
  const tag = fileTag(path)
  if (!tag) return false
  const rel = String(path || '').replace(/\\/g, '/').replace(/\/$/, '')
  const name = rel.split('/').filter(Boolean).pop() || rel
  const isDirectory = String(path || '').replace(/\\/g, '/').endsWith('/')
  return insertComposerReference({
    kind: 'file',
    label: isDirectory ? `${name}/` : name,
    tag,
    path: rel,
    preview: rel,
    appearance: isDirectory ? 'folder' : 'file',
  })
}

/**
 * 把草稿里被拍平成文本的引用重新变回 chip。
 *
 * 会话切走再切回来时，DSH 用草稿投影（chip 已是文本）重新 setDraft，chip 就没了；
 * 这里把每个标签区间换回 chip。从右往左替换：右侧的改动不影响左侧偏移。
 * 只在「整份草稿没有 chip」时做，此时检测坐标与文本坐标一致，偏移才可靠。
 * @returns 是否换回了至少一条。
 */
export function rechipComposerTags() {
  if (!isReferenceSourceReady()) return false
  const sessionCtx = currentSessionCtx()
  const current = activeBridge()
  if (!sessionCtx?.bail || typeof current?.captureInsertion !== 'function') return false
  const draft = readDraft()
  if (!draft.includes('<') || readOccurrences().length > 0) return false
  const marks = flatTags(draft)
  if (!marks.length) return false
  let applied = 0
  for (let index = marks.length - 1; index >= 0; index -= 1) {
    const mark = marks[index]
    const tag = draft.slice(mark.start, mark.end)
    if (!tag) continue
    let rev
    try {
      rev = current.captureInsertion()?.draftRev
    } catch {
      break
    }
    if (typeof rev !== 'number') break
    const reference = markReference(mark, tag)
    const ref = rememberReference(tag, referenceMeta(reference, tag))
    if (!ref) break
    let ok = false
    try {
      ok = dispatchChip(sessionCtx, { start: mark.start, end: mark.end, draftRev: rev }, ref, reference, tag)
    } catch {
      ok = false
    }
    if (!ok) break
    applied += 1
  }
  return applied > 0
}

/** 草稿里被拍平的标签区间 -> 引用描述（预览/定位需要的来源信息）。 */
function markReference(mark, tag) {
  if (mark.kind === 'quote') {
    const reply = mark.path === REPLY_ORIGIN
    const name = reply ? REPLY_ORIGIN : (mark.name || mark.path)
    return {
      kind: reply ? 'reply' : 'canvas',
      label: `${name} ${mark.lines}`.trim(),
      path: mark.path,
      lines: mark.lines,
      preview: mark.preview,
      tag,
      appearance: 'file',
    }
  }
  const isDirectory = String(mark.path || '').endsWith('/')
  return {
    kind: 'file',
    label: mark.name ? (isDirectory ? `${mark.name}/` : mark.name) : mark.path,
    path: mark.path,
    preview: mark.path,
    tag,
    appearance: isDirectory ? 'folder' : 'file',
  }
}

/** 检测光标前尚未闭合的 @查询（空白或行首后的 @）。旧版 @ 菜单用。 */
export function detectAtQuery(text, caret) {
  const before = String(text || '').slice(0, Math.max(0, caret ?? 0))
  const match = before.match(/(^|[\s\n])@([^\s@<]*)$/)
  if (!match || match.index == null) return null
  const prefix = match[1] || ''
  const start = match.index + prefix.length
  return { start, query: match[2] || '', end: caret ?? before.length }
}

/** 用文件标签替换当前 @查询，避免再追加一份路径。旧版 @ 菜单用。 */
export function replaceAtQueryWithFile(path) {
  const token = `${fileTag(path)} `
  if (!token.trim()) return false
  const area = composerTextarea()
  const current = readDraft()
  const caret = area?.selectionStart ?? current.length
  const found = detectAtQuery(current, caret)
  if (!found) return insertFileMention(path)
  writeDraft(`${current.slice(0, found.start)}${token}${current.slice(found.end)}`)
  return true
}

/** 把画板代码区选区写成引用。 */
export function insertSelectionMention(tab, text, start, end) {
  const from = Math.min(Number(start) || 0, Number(end) || 0)
  const to = Math.max(Number(start) || 0, Number(end) || 0)
  const info = selectionInfo(tab, text, from, to)
  if (!info) return false
  const name = info.path.split('/').filter(Boolean).pop() || '选中'
  const root = String(tab.root || '').replace(/\\/g, '/').replace(/\/$/, '')
  return insertComposerReference({
    kind: 'canvas',
    label: `${name} ${info.lines}`,
    tag: selectionTag(info),
    path: info.path,
    lines: info.lines,
    preview: info.body,
    abs: root ? `${root}/${info.path}` : info.path,
    appearance: 'file',
  })
}

/** 把 AI 回复里的选区写成引用。 */
export function insertReplyQuote(text) {
  const body = String(text || '').replace(/\s+$/, '')
  if (!body.trim()) return false
  const lines = body.split('\n').length
  const range = lines > 1 ? `L1-L${lines}` : 'L1'
  return insertComposerReference({
    kind: 'reply',
    label: `${REPLY_ORIGIN} ${range}`,
    tag: `<sel file="${REPLY_ORIGIN}" lines="${range}">\n${body}\n</sel>`,
    path: REPLY_ORIGIN,
    lines: range,
    preview: body,
    appearance: 'file',
  })
}

/** 拖拽载荷：把文件描述塞进自定义 MIME。 */
export function fileDragPayload(file) {
  return {
    name: file.name,
    path: file.path,
    isDirectory: Boolean(file.isDirectory),
    root: file.root || '',
  }
}

/** 开始拖拽时写入自定义 MIME 与纯文本标签。 */
export function writeFileDrag(event, file) {
  const payload = fileDragPayload(file)
  const token = fileTag(payload.path)
  event.dataTransfer.effectAllowed = 'copy'
  event.dataTransfer.setData(FILE_MIME, JSON.stringify(payload))
  event.dataTransfer.setData('text/plain', `${token} `)
}

/** 读取拖拽载荷。 */
export function readFileDrag(event) {
  const raw = event.dataTransfer?.getData(FILE_MIME)
  if (!raw) return null
  try {
    const data = JSON.parse(raw)
    return data?.path ? data : null
  } catch {
    return null
  }
}

/** 是否本插件发起的文件拖拽。 */
export function isFileDrag(event) {
  return Array.from(event.dataTransfer?.types || []).includes(FILE_MIME)
}

/** 指针是否落在输入框卡片内。 */
function overComposer(event) {
  const card = composerCard()
  return Boolean(card && (card === event.target || card.contains(event.target)))
}

/** 绑定文件拖入输入框（整卡片为落点）。 */
export function bindComposerDrop() {
  const onOver = (event) => {
    if (!isFileDrag(event) || !overComposer(event)) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'copy'
    composerCard()?.classList.add('wf-composer-drop')
  }
  const onLeave = (event) => {
    if (!isFileDrag(event)) return
    const card = composerCard()
    if (!card) return
    if (event.relatedTarget && card.contains(event.relatedTarget)) return
    card.classList.remove('wf-composer-drop')
  }
  const onDrop = (event) => {
    const card = composerCard()
    card?.classList.remove('wf-composer-drop')
    if (!overComposer(event)) return
    const file = readFileDrag(event)
    if (!file) return
    event.preventDefault()
    event.stopPropagation()
    insertFileMention(file.path)
  }
  const opts = { capture: true }
  document.addEventListener('dragover', onOver, opts)
  document.addEventListener('dragleave', onLeave, opts)
  document.addEventListener('drop', onDrop, opts)
  return () => {
    document.removeEventListener('dragover', onOver, opts)
    document.removeEventListener('dragleave', onLeave, opts)
    document.removeEventListener('drop', onDrop, opts)
    composerCard()?.classList.remove('wf-composer-drop')
  }
}
