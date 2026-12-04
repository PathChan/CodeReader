/**
 * 文件树设置页：默认打开方式、编辑器主题、手机批准配对。
 */
// @ts-nocheck
import React, { useEffect, useState } from 'react'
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
      React.createElement(PhonePairPanel, null),
    ),
  )
}

function PhonePairPanel() {
  const [info, setInfo] = useState(null)
  const [error, setError] = useState('')
  const load = () => {
    fetch('/dsh-files/approve')
      .then((res) => res.ok ? res.json() : Promise.reject(new Error('无法读取配对信息')))
      .then((data) => {
        setInfo(data)
        setError('')
      })
      .catch((err) => setError(err instanceof Error ? err.message : '配对服务未启动'))
  }
  useEffect(() => {
    load()
  }, [])
  const url = info?.urls?.[0] || (info?.port ? `http://127.0.0.1:${info.port}` : '')
  const payload = url && info?.token ? `dshapprove:${url}#${info.token}` : ''
  const qr = payload ? `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(payload)}` : ''
  return React.createElement(React.Fragment, null,
    React.createElement('h3', { className: 'wf-settings-heading' }, '手机批准'),
    React.createElement('p', { className: 'wf-settings-desc' }, '同一局域网内的独立安卓小应用可接收命令批准通知。打开「DSH 批准」后填入地址与配对密钥，或扫描下方二维码。'),
    error ? React.createElement('p', { className: 'wf-error' }, error) : null,
    info ? React.createElement('div', { className: 'wf-pair-card' },
      row('地址', url, url),
      row('密钥', info.token, info.token),
      qr ? React.createElement('img', { className: 'wf-pair-qr', src: qr, alt: '手机配对二维码' }) : null,
    ) : null,
    React.createElement('button', { type: 'button', className: 'wf-choice', onClick: load }, '刷新配对信息'),
  )
}

function row(label, value, copyText) {
  return React.createElement('div', { className: 'wf-pair-row' },
    React.createElement('span', { className: 'wf-pair-label' }, label),
    React.createElement('span', { className: 'wf-pair-value', title: value }, value || '—'),
    copyText ? React.createElement('button', {
      type: 'button',
      className: 'wf-pair-copy',
      onClick: () => navigator.clipboard?.writeText(copyText),
    }, '复制') : null,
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
