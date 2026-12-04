/**
 * 输入框集成：会话输入桥 + 画板选区「添加到对话框」按钮。
 *
 * 引用只有一套 UI——输入框里的 chip（由 DSH 渲染）。这里不再渲染输入框上方的标签栏，
 * 挂进 `conversation.input.dock` 的只是个无壳组件：把 `input` / `inputActions`
 * 绑成 composerBridge，并在会话切回来、草稿被拍平成文本时把标签重新变回 chip。
 */
// @ts-nocheck
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { bindComposerBridge, insertSelectionMention, rechipComposerTags } from './composer'

/** 画板代码区选区 -> 输入框引用。 */
export function addCanvasSelectionToChat(tab, area) {
  if (!tab || !area) return false
  const start = area.selectionStart ?? 0
  const end = area.selectionEnd ?? 0
  const from = Math.min(start, end)
  const to = Math.max(start, end)
  if (from === to) return false
  const text = area.value.slice(from, to)
  if (!text.trim()) return false
  return insertSelectionMention(tab, text, from, to)
}

/**
 * 无壳的输入桥（挂在 conversation.input.dock，不渲染任何可见节点）。
 * 每个会话各挂一份，切会话时会重新绑定成新会话的 input / inputActions。
 */
export function ComposerBridge(props) {
  const input = props.input
  const actions = props.inputActions
  const sessionId = props.session?.sessionId
  const draft = input?.draft ?? ''
  const occurrences = input?.occurrences
  // 桥里每次读的都是最新一次渲染的快照
  const draftRef = useRef(draft)
  draftRef.current = draft
  const occurrencesRef = useRef(occurrences)
  occurrencesRef.current = occurrences
  useEffect(() => {
    if (!actions) return undefined
    return bindComposerBridge({
      sessionId,
      readDraft: () => draftRef.current,
      readOccurrences: () => occurrencesRef.current,
      setDraft: (text) => actions.setDraft?.(text),
      captureInsertion: () => actions.captureInsertion?.(),
    })
  }, [actions, sessionId])
  // 会话切走再切回来时 DSH 用草稿投影重新 setDraft，chip 变成了 <sel …> 文本：
  // 这里把标签重新变回 chip，否则标签 UI 回显不出来。
  useEffect(() => {
    if (!actions || !draft.includes('<')) return undefined
    if ((occurrences?.length ?? 0) > 0) return undefined
    const timer = window.setTimeout(() => { rechipComposerTags() }, 0)
    return () => window.clearTimeout(timer)
  }, [actions, sessionId, draft, occurrences])
  return null
}

/** 画板代码区内的选区浮层按钮。 */
export function SelectionBubble({ tab, areaRef }) {
  const [bubble, setBubble] = useState(null)
  useLayoutEffect(() => {
    const area = areaRef?.current
    if (!area || !tab) return undefined
    const hide = () => setBubble(null)
    const place = (clientX, clientY) => {
      const start = area.selectionStart ?? 0
      const end = area.selectionEnd ?? 0
      if (start === end) {
        hide()
        return
      }
      const text = area.value.slice(Math.min(start, end), Math.max(start, end))
      if (!text.trim()) {
        hide()
        return
      }
      const host = (area.closest('.wf-code-wrap') || area).getBoundingClientRect()
      const x = typeof clientX === 'number' ? clientX : host.left + Math.min(120, host.width / 2)
      const y = typeof clientY === 'number' ? clientY : host.top + 24
      const above = y - 40
      const top = above < host.top + 4 ? y + 12 : above
      setBubble({
        text,
        start: Math.min(start, end),
        end: Math.max(start, end),
        top,
        left: Math.min(window.innerWidth - 160, Math.max(12, x - 24)),
      })
    }
    const onMouseUp = (event) => {
      if (event.button !== 0) return
      if (event.target?.closest?.('.wf-select-bubble')) return
      window.requestAnimationFrame(() => place(event.clientX, event.clientY))
    }
    const onKeyUp = (event) => {
      if (event.shiftKey || event.key.startsWith('Arrow')) window.requestAnimationFrame(() => place())
    }
    const onSelect = () => window.requestAnimationFrame(() => place())
    window.addEventListener('mouseup', onMouseUp, true)
    area.addEventListener('keyup', onKeyUp)
    area.addEventListener('select', onSelect)
    return () => {
      window.removeEventListener('mouseup', onMouseUp, true)
      area.removeEventListener('keyup', onKeyUp)
      area.removeEventListener('select', onSelect)
    }
  }, [tab, areaRef])
  if (!bubble) return null
  return React.createElement('button', {
    type: 'button',
    className: 'wf-select-bubble is-fixed',
    style: { top: `${bubble.top}px`, left: `${bubble.left}px` },
    onMouseDown: (event) => event.preventDefault(),
    onClick: () => {
      addCanvasSelectionToChat(tab, areaRef?.current)
      setBubble(null)
    },
  }, '添加到对话框')
}
