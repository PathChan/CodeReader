/**
 * 文件树设置页：默认打开方式、编辑器主题。
 */
// @ts-nocheck
import React, { useState } from 'react'
import { getPrefs, setPrefs } from './prefs'

export function FileSettingsPage({ onBack, onChange }) {
  const [prefs, setLocal] = useState(getPrefs())
  function apply(partial) {
    const next = setPrefs(partial)
    setLocal(next)
    onChange?.(next)
  }
  return React.createElement('div', { className: 'wf-settings' },
    React.createElement('div', { className: 'wf-toolbar' },
      onBack ? React.createElement('button', {
        type: 'button',
        className: 'wf-icon-btn',
        title: '返回',
        onClick: onBack,
      }, '←') : null,
      React.createElement('span', { className: 'wf-toolbar-title' }, '文件树设置'),
    ),
    React.createElement('div', { className: 'wf-settings-body' },
      React.createElement('h3', { className: 'wf-settings-heading' }, '默认打开方式'),
      React.createElement('p', { className: 'wf-settings-desc' }, '智能体产出的文件路径或「产物」被点击时，用哪种方式打开。'),
      option('使用系统默认软件打开', prefs.openWith === 'system', () => apply({ openWith: 'system' })),
      option('在工作区画板中打开', prefs.openWith === 'canvas', () => apply({ openWith: 'canvas' })),
      React.createElement('h3', { className: 'wf-settings-heading' }, '编辑器主题'),
      option('跟随Harness', prefs.theme === 'system', () => apply({ theme: 'system' })),
      option('深色', prefs.theme === 'dark', () => apply({ theme: 'dark' })),
      option('浅色', prefs.theme === 'light', () => apply({ theme: 'light' })),
    ),
  )
}

function option(label, checked, onSelect) {
  return React.createElement('button', {
    type: 'button',
    className: `wf-choice${checked ? ' is-on' : ''}`,
    onClick: onSelect,
  },
    React.createElement('span', { className: `wf-radio${checked ? ' is-on' : ''}` }),
    React.createElement('span', null, label),
  )
}
