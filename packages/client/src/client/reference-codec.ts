/**
 * 输入框引用 chip 的编解码与引用登记表。
 *
 * DSH 的输入框是 Lexical 富文本：引用以 chip 节点存在，编辑器里只显示标题，
 * 提交时由 chip 的 codec.serialize 还原成模型文本（<file>/<sel> 标签），
 * 剪贴与草稿持久化用 codec.clipboardText。
 *
 * 登记表除了模型文本，还记下「这条引用是从哪来的」（AI 回复选区 / 画板选区 / 文件），
 * 悬停预览和点击定位都靠它；输入框 chip 只能拿到 ref，气泡里的 tag 直接带 data-* 属性。
 */
// @ts-nocheck

/** 引用来源名：chip 的 source / occurrences[].source 都指向它。 */
export const CHIP_SOURCE = 'workspace-files'

/** ref id -> 引用记录 `{ text, kind, label, path, lines, preview, abs }`。 */
const refs = new Map()

let seq = 0

/**
 * 编解码来源是否已注册进 DSH 触发管道。
 * 只有注册成功才允许插 chip：chip 存在但没有序列化来源，提交会被 DSH 拒绝（消息发不出去）。
 */
let sourceReady = false

/**
 * 标记编解码来源的注册状态。
 * @param value 注册成功为 true。
 * @returns 复位函数。
 */
export function markReferenceSourceReady(value) {
  sourceReady = Boolean(value)
  return () => { sourceReady = false }
}

/** 现在能不能安全地插 chip。 */
export function isReferenceSourceReady() {
  return sourceReady
}

/**
 * 登记一条引用。
 * @param text 模型要收到的标签文本。
 * @param meta 来源信息：`{ kind, label, path, lines, preview, abs }`。
 * @returns chip 的 ref id；空文本返回空串（调用方据此退回纯文本插入）。
 */
export function rememberReference(text, meta = {}) {
  const body = String(text || '')
  if (!body) return ''
  seq += 1
  const ref = `wf${seq}`
  refs.set(ref, {
    text: body,
    kind: String(meta.kind || 'file'),
    label: String(meta.label || body),
    path: String(meta.path || ''),
    lines: String(meta.lines || ''),
    preview: String(meta.preview || ''),
    abs: String(meta.abs || ''),
  })
  return ref
}

/**
 * ref -> 引用记录。
 * chip 被删除后也不回收：提交时序列化要能拿到原文本。
 */
export function referenceOf(ref) {
  return refs.get(String(ref || '')) || null
}

/** ref -> 标签文本；不存在时返回空串（序列化成空文本，永远不抛错挡住发送）。 */
function textOf(ref) {
  return referenceOf(ref)?.text || ''
}

/** chip 编解码：剪贴板投影与模型序列化用同一条标签文本。 */
export function referenceCodec() {
  return {
    clipboardText: (ref) => textOf(ref),
    serialize: async (ref) => textOf(ref),
  }
}

/**
 * 注册到 DSH 触发管道（ctx.inputTriggers）的来源声明。
 * 只承担编解码与 chip 点击（openReference），不提供任何 @ 候选，因此菜单里不会出现空分组。
 * @param handlers `{ openReference }`：chip 被点击时的回调，`(session, { ref, appearance })`。
 */
export function referenceSource(handlers = {}) {
  const openReference = typeof handlers.openReference === 'function' ? handlers.openReference : null
  return {
    trigger: '@',
    name: CHIP_SOURCE,
    order: 90,
    showGroupTitle: false,
    candidates: async () => [],
    onPick: () => undefined,
    ...openReference ? { openReference } : {},
    codec: referenceCodec(),
  }
}
