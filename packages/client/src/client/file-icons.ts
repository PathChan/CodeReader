/**
 * VS Code 资源管理器默认文件图标（Seti）。
 * 主题把常见后缀写在 languageIds 里，必须先把后缀映射成语言，再查图标。
 */
// @ts-nocheck
import theme from './seti/vs-seti-icon-theme.json'
import woffUrl from './seti/seti.woff'

/** VS Code 内置语言对后缀的贡献，和 Seti 的 languageIds 对齐。 */
const EXT_LANGUAGE = {
  py: 'python', pyw: 'python', pyi: 'python', pyx: 'python', pxd: 'python',
  md: 'markdown', mdx: 'markdown', markdown: 'markdown',
  ts: 'typescript', mts: 'typescript', cts: 'typescript',
  tsx: 'typescriptreact',
  js: 'javascript', mjs: 'javascript', cjs: 'javascript',
  jsx: 'javascriptreact',
  json: 'json', jsonc: 'jsonc', jsonl: 'jsonl',
  html: 'html', htm: 'html', xhtml: 'html',
  css: 'css', scss: 'scss', sass: 'sass', less: 'less',
  vue: 'vue', svelte: 'svelte',
  rs: 'rust', go: 'go',
  java: 'java', kt: 'kotlin', kts: 'kotlin',
  rb: 'ruby', erb: 'erb', php: 'php',
  c: 'c', h: 'c',
  cpp: 'cpp', cc: 'cpp', cxx: 'cpp', hpp: 'cpp', mm: 'objective-cpp', m: 'objective-c',
  cs: 'csharp', fs: 'fsharp', fsx: 'fsharp',
  swift: 'swift', dart: 'dart', lua: 'lua', r: 'r',
  sh: 'shellscript', bash: 'shellscript', zsh: 'shellscript', fish: 'shellscript',
  ps1: 'powershell', psm1: 'powershell',
  bat: 'bat', cmd: 'bat',
  yml: 'yaml', yaml: 'yaml',
  xml: 'xml', xsd: 'xml', xsl: 'xml', svg: 'xml',
  sql: 'sql',
  dockerfile: 'dockerfile',
  tf: 'terraform',
  graphql: 'graphql', gql: 'graphql',
  toml: 'properties', ini: 'properties', cfg: 'properties', conf: 'properties',
  gitignore: 'ignore', gitattributes: 'ignore',
  makefile: 'makefile', mk: 'makefile',
  cmake: 'cmake',
  pl: 'perl', pm: 'perl',
  hs: 'haskell', elm: 'elm', clj: 'clojure', cljs: 'clojure',
  ex: 'elixir', exs: 'elixir',
  tex: 'latex', latex: 'latex',
  pug: 'jade', jade: 'jade',
  coffee: 'coffeescript',
}

const EXT_ICON = {
  lock: '_lock',
  log: '_default',
  txt: '_default',
  text: '_default',
}

function glyphChar(fontCharacter) {
  const raw = String(fontCharacter || '')
  if (raw.length === 1) return raw
  const hex = raw.replace(/^\\+u?/i, '')
  const code = Number.parseInt(hex, 16)
  return Number.isFinite(code) ? String.fromCodePoint(code) : ''
}

function iconTable(light) {
  return {
    names: light ? theme.light?.fileNames : theme.fileNames,
    exts: light ? theme.light?.fileExtensions : theme.fileExtensions,
    langs: light ? theme.light?.languageIds : theme.languageIds,
    fallback: light ? theme.light?.file || '_default_light' : theme.file || '_default',
  }
}

function lookupId(name, light) {
  const lower = String(name || '').toLowerCase()
  const table = iconTable(light)
  if (table.names?.[lower]) return table.names[lower]
  const parts = lower.split('.')
  for (let index = 1; index < parts.length; index += 1) {
    const ext = parts.slice(index).join('.')
    if (table.exts?.[ext]) return table.exts[ext]
  }
  const last = parts.length > 1 ? parts.at(-1) : ''
  const language = EXT_LANGUAGE[last]
  if (language && table.langs?.[language]) return table.langs[language]
  if (last && table.langs?.[last]) return table.langs[last]
  if (last && EXT_ICON[last]) return EXT_ICON[last]
  return table.fallback
}

export function setiFontFaceCss() {
  return `@font-face{font-family:"wf-seti";src:url(${JSON.stringify(woffUrl)}) format("woff");font-weight:normal;font-style:normal;font-display:block;}`
}

export function setiFileIcon(name, light = false) {
  const id = lookupId(name, light)
  const def = theme.iconDefinitions?.[id] || theme.iconDefinitions?._default
  return {
    char: glyphChar(def?.fontCharacter),
    color: def?.fontColor || '#d4d7d6',
  }
}

export function folderIconSvg(open = false) {
  if (open) {
    return '<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#dcb67a" d="M1.5 4h5l1.2 1.2H14.5c.5 0 1 .4 1 1v6.3c0 .6-.5 1-1 1h-13c-.5 0-1-.4-1-1V5c0-.6.5-1 1-1z"/><path fill="#c09553" d="M1 6.2h14v6.3c0 .4-.4.8-.9.8H1.9c-.5 0-.9-.4-.9-.8V6.2z"/></svg>'
  }
  return '<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#dcb67a" d="M1.5 3.8h4.4l1.3 1.4H14.5c.5 0 1 .4 1 1v6.5c0 .6-.5 1-1 1h-13c-.5 0-1-.4-1-1V4.8c0-.6.5-1 1-1z"/></svg>'
}
