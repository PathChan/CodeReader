/**
 * 轻量语法高亮：按扩展名着色，避免引入大型编辑器依赖。
 */

const ESCAPE: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;' }

function escapeHtml(text: string) {
  return text.replace(/[&<>]/g, (char) => ESCAPE[char] ?? char)
}

export function highlightCode(code: string, path: string) {
  const escaped = escapeHtml(code)
  const ext = path.split('.').pop()?.toLowerCase() ?? ''
  if (['md', 'mdx'].includes(ext)) {
    return escaped
      .replace(/^#{1,6} .+$/gm, (match) => `<span class="wf-tok-kw">${match}</span>`)
      .replace(/`[^`]+`/g, (match) => `<span class="wf-tok-str">${match}</span>`)
  }
  let out = escaped
    .replace(/\/\*[\s\S]*?\*\//g, (match) => `<span class="wf-tok-cmt">${match}</span>`)
    .replace(/\/\/[^\n]*/g, (match) => `<span class="wf-tok-cmt">${match}</span>`)
    .replace(/#(?![\{A-Fa-f0-9]).*$/gm, (match) => `<span class="wf-tok-cmt">${match}</span>`)
    .replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g, (match) => `<span class="wf-tok-str">${match}</span>`)
    .replace(/\b(0x[\da-fA-F]+|\d+(?:\.\d+)?)\b/g, (match) => `<span class="wf-tok-num">${match}</span>`)
    .replace(/\b(abstract|async|await|break|case|catch|class|const|continue|def|elif|else|enum|export|extends|finally|for|from|function|if|implements|import|in|interface|let|new|null|pass|private|protected|public|return|static|switch|throw|try|type|typeof|undefined|var|void|while|with|yield|true|false|None|True|False|fn|mod|pub|use|match|impl|struct|trait|self|package|func)\b/g, (match) => `<span class="wf-tok-kw">${match}</span>`)
  return out
}
