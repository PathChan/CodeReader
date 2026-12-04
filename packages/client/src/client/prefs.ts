/**
 * 文件打开方式、编辑器主题。保存在浏览器本地，不经过服务端。
 * theme 存值 `system` 表示跟随 Harness 外观（body[data-ds-dark-theme]）。
 */

export type OpenWith = 'system' | 'canvas'
export type EditorTheme = 'dark' | 'light' | 'system'

const KEY = 'dsh-workspace-files-prefs'
const HARNESS_DARK_ATTR = 'data-ds-dark-theme'

export type FilePrefs = {
  openWith: OpenWith
  theme: EditorTheme
  editorWidth: number | null
}

const DEFAULTS: FilePrefs = { openWith: 'system', theme: 'dark', editorWidth: null }

export function harnessIsLight() {
  if (typeof document === 'undefined') return false
  return !document.body?.hasAttribute(HARNESS_DARK_ATTR)
}

export function resolveTheme(theme: EditorTheme): 'dark' | 'light' {
  if (theme === 'light') return 'light'
  if (theme === 'system') return harnessIsLight() ? 'light' : 'dark'
  return 'dark'
}

export function watchHarnessTheme(onChange: () => void) {
  if (typeof document === 'undefined' || !document.body) return () => {}
  const observer = new MutationObserver(onChange)
  observer.observe(document.body, { attributes: true, attributeFilter: [HARNESS_DARK_ATTR] })
  return () => observer.disconnect()
}

export function getPrefs(): FilePrefs {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}') as Partial<FilePrefs>
    return {
      openWith: raw.openWith === 'canvas' ? 'canvas' : 'system',
      theme: raw.theme === 'light' || raw.theme === 'system' ? raw.theme : 'dark',
      editorWidth: typeof raw.editorWidth === 'number' && raw.editorWidth > 0 ? raw.editorWidth : null,
    }
  } catch {
    return { ...DEFAULTS }
  }
}

export function setPrefs(partial: Partial<FilePrefs>): FilePrefs {
  const next = { ...getPrefs(), ...partial }
  localStorage.setItem(KEY, JSON.stringify(next))
  return next
}
