export const WORKSPACE_FILES_CSS = `
  .wf-row-action {
    display: inline-flex; align-items: center; justify-content: center;
    width: 28px; height: 28px; padding: 0; border: none; border-radius: 50%;
    color: var(--dsw-alias-label-secondary); background: transparent; cursor: pointer; flex: none;
  }
  .wf-row-action:hover, .wf-row-action.is-active { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
  .wf-row-action svg { width: 16px; height: 16px; stroke: currentColor; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
  .wf-tree-slot, .wf-editor-slot {
    position: absolute; z-index: 21; display: none; pointer-events: auto; overflow: hidden;
    color: var(--dsw-alias-label-primary); background: var(--dsw-specific-sidebar-fill);
  }
  .wf-tree-slot { animation: wf-tree-in 0.2s ease; }
  .wf-tree-slot.is-closing { animation: wf-tree-out 0.2s ease forwards; }
  @keyframes wf-tree-in {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: none; }
  }
  @keyframes wf-tree-out {
    from { opacity: 1; transform: none; }
    to { opacity: 0; transform: translateY(8px); }
  }
  .wf-editor-slot { top: 0; right: 0; bottom: 0; background: var(--dsw-alias-bg-base); border-left: 1px solid var(--dsw-alias-border-l2); }
  .wf-editor-slot.is-light { background: #ffffff; color: #1e1e1e; border-left-color: #e5e5e5; }
  .wf-editor-slot.is-dark,
  .wf-terminal-slot.is-dark,
  .wf-editor.is-dark,
  .wf-editor-restore.is-dark {
    --dsw-alias-bg-base: rgb(44, 44, 46);
    --dsw-alias-bg-layer-1: rgb(35, 35, 36);
    --dsw-alias-label-primary: rgb(249, 250, 251);
    --dsw-alias-label-secondary: rgb(167, 172, 178);
    --dsw-alias-label-tertiary: rgb(120, 125, 133);
    --dsw-alias-border-l1: rgba(255, 255, 255, 0.06);
    --dsw-alias-border-l2: rgba(255, 255, 255, 0.12);
    --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.08);
    color: var(--dsw-alias-label-primary);
    background: var(--dsw-alias-bg-base);
    border-color: var(--dsw-alias-border-l2);
  }
  .wf-editor-slot.is-dark { border-left-color: var(--dsw-alias-border-l2); }
  .wf-tree, .wf-editor, .wf-terminal, .wf-settings {
    display: flex; flex-direction: column; width: 100%; height: 100%; min-height: 0;
  }
  .wf-editor, .wf-terminal { background: var(--dsw-alias-bg-base); }
  .wf-editor.is-light { background: #ffffff; color: #1e1e1e; }
  .wf-toolbar {
    display: flex; align-items: center; gap: 4px; min-height: 32px; padding: 0 6px 0 12px;
    border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none;
  }
  .wf-toolbar-title { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary); margin-right: auto; }
  .wf-list { flex: 1; min-height: 0; overflow: auto; padding: 4px 6px 8px; }
  .wf-row {
    display: flex; align-items: center; gap: 6px; width: max-content; min-width: 100%; min-height: 28px;
    padding: 2px 8px 2px 0; border: 0; border-radius: 6px; background: transparent;
    color: var(--dsw-alias-label-primary); cursor: pointer; text-align: left; font: inherit; font-size: 13px;
  }
  .wf-row:hover, .wf-row.is-active { background: var(--dsw-alias-interactive-bg-hover); }
  .wf-name { white-space: nowrap; }
  .wf-turn {
    display: inline-flex; width: 14px; height: 14px; flex: none; align-items: center; justify-content: center;
  }
  .wf-turn .wf-chevron { transition: transform 0.15s ease; }
  .wf-turn.is-open .wf-chevron { transform: rotate(90deg); }
  .wf-muted { color: var(--dsw-alias-label-secondary); font-size: 13px; padding: 8px; }
  .wf-error { margin: 8px; padding: 10px; border-radius: 8px; font-size: 12px; color: var(--dsw-alias-state-error-primary, #e27878); border: 1px solid var(--dsw-alias-border-l2); }
  .wf-icon { display: inline-flex; width: 16px; height: 16px; flex: none; align-items: center; justify-content: center; }
  .wf-ui-icon svg { width: 16px; height: 16px; stroke: currentColor; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  .wf-file-icon svg { width: 16px; height: 16px; display: block; overflow: visible; }
  .wf-seti {
    font-family: "wf-seti", sans-serif; font-size: 21px; line-height: 16px;
    width: 16px; height: 16px; overflow: visible; speak: none;
    -webkit-font-smoothing: antialiased;
  }
  .wf-icon-btn {
    display: inline-flex; align-items: center; justify-content: center;
    width: 28px; height: 28px; padding: 0; border: 0; border-radius: 50%;
    color: var(--dsw-alias-label-secondary); background: transparent; cursor: pointer;
    transition: transform 0.12s ease, background 0.12s ease, color 0.12s ease;
  }
  .wf-icon-btn:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
  .wf-icon-btn:focus-visible, .wf-terminal-clear:focus-visible {
    outline: 2px solid var(--dsw-alias-interactive-primary, #818cf8); outline-offset: 1px;
  }
  .wf-icon-btn:active { transform: scale(0.94); }
  .wf-icon-btn:disabled { opacity: 0.35; cursor: default; transform: none; }
  .wf-icon-btn.is-on { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
  .wf-follow-btn {
    display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 8px; margin-right: 2px;
    border: 0; border-radius: 8px; background: transparent; cursor: pointer;
    color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; white-space: nowrap;
  }
  .wf-follow-btn:hover, .wf-follow-btn.is-on {
    background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary);
  }
  .wf-follow-btn .wf-icon { width: 14px; height: 14px; }
  .wf-tabs {
    overflow: hidden; min-height: 36px; display: flex; align-items: center;
    border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none; position: relative; z-index: 2;
  }
  .wf-tab-scroll {
    display: flex; align-items: center; flex: 1; min-width: 0; overflow: auto hidden;
  }
  .wf-tab { display: inline-flex; align-items: center; gap: 4px; min-height: 32px; padding: 0 4px 0 8px; border-right: 1px solid var(--dsw-alias-border-l1); flex: none; }
  .wf-tab.is-active { background: var(--dsw-alias-interactive-bg-hover); }
  .wf-tab-title { max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: inherit; border: 0; background: transparent; cursor: pointer; font: inherit; }
  .wf-tab-close { border: 0; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; padding: 2px; border-radius: 8px; }
  .wf-tab-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
  .wf-editor-actions {
    margin-left: 0; display: inline-flex; align-items: center; flex: none; padding: 0 6px 0 10px;
    background: inherit; box-shadow: -12px 0 10px var(--dsw-alias-bg-base);
  }
  .wf-editor-slot { display: flex; flex-direction: column; }
  .wf-editor-resize {
    position: absolute; left: 0; top: 0; bottom: 0; width: 6px; z-index: 6;
    cursor: col-resize; background: transparent;
  }
  .wf-editor-resize:hover, .wf-editor-resize:active {
    background: var(--dsw-alias-interactive-primary, #818cf8);
  }
  .wf-dirty { width: 7px; height: 7px; border-radius: 50%; background: transparent; flex: none; }
  .wf-dirty.is-on { background: var(--dsw-alias-interactive-primary, #818cf8); }
  .wf-readonly-chip {
    display: inline-flex; align-items: center; height: 22px; padding: 0 8px; margin-right: 6px;
    border-radius: 6px; font-size: 11px; font-weight: 600; letter-spacing: 0.04em;
    color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-interactive-bg-hover);
    flex: none;
  }
  .wf-code-wrap { position: relative; flex: 1; min-height: 0; overflow: hidden; }
  .wf-code-wrap.is-readonly .wf-code { cursor: default; }
  .wf-gutter, .wf-code-hl, .wf-code {
    margin: 0; box-sizing: border-box;
    padding: 16px 8px; border: 0; font: 13px/1.7 ui-monospace, Consolas, monospace;
    white-space: pre; tab-size: 2;
  }
  .wf-gutter {
    position: absolute; left: 0; top: 0; bottom: 0; width: 48px; overflow: hidden;
    text-align: right; color: var(--dsw-alias-label-tertiary, #6e7681);
    background: inherit; pointer-events: none; user-select: none;
  }
  .wf-code-hl, .wf-code {
    position: absolute; top: 0; right: 0; bottom: 0; left: 48px; overflow: auto;
  }
  .wf-code-hl {
    pointer-events: none; color: var(--dsw-alias-label-primary);
    background: var(--dsw-alias-bg-base);
  }
  .wf-code {
    resize: none; outline: 0; color: transparent; caret-color: var(--dsw-alias-label-primary);
    background: transparent;
  }
  .wf-editor.is-light .wf-code-hl { background: #ffffff; color: #1e1e1e; }
  .wf-editor.is-light .wf-code { caret-color: #1e1e1e; }
  .wf-editor.is-light .wf-gutter { color: #858585; background: #ffffff; }
  .wf-editor.is-light .wf-tabs, .wf-editor.is-light .wf-tab { border-color: #e5e5e5; color: #1e1e1e; }
  .wf-editor.is-light .wf-tab.is-active { background: #f3f3f3; }
  .wf-editor.is-light .wf-toolbar { border-color: #e5e5e5; }
  .wf-editor.is-light .wf-toolbar-title,
  .wf-editor.is-light .wf-icon-btn,
  .wf-editor.is-light .wf-follow-btn,
  .wf-editor.is-light .wf-tab-close { color: #616161; }
  .wf-editor.is-light .wf-icon-btn:hover,
  .wf-editor.is-light .wf-icon-btn.is-on,
  .wf-editor.is-light .wf-follow-btn:hover,
  .wf-editor.is-light .wf-follow-btn.is-on,
  .wf-editor.is-light .wf-tab-close:hover { background: #f3f3f3; color: #1e1e1e; }
  .wf-tok-kw { color: #7aa2f7; }
  .wf-tok-str { color: #9ece6a; }
  .wf-tok-cmt { color: var(--dsw-alias-label-tertiary, #565f89); }
  .wf-tok-num { color: #ff9e64; }
  .wf-editor.is-light .wf-tok-kw { color: #0000ff; }
  .wf-editor.is-light .wf-tok-str { color: #a31515; }
  .wf-editor.is-light .wf-tok-cmt { color: #008000; }
  .wf-editor.is-light .wf-tok-num { color: #098658; }
  .wf-editor.is-dark .wf-code-hl { background: rgb(35, 35, 36); color: rgb(249, 250, 251); }
  .wf-editor.is-dark .wf-code { caret-color: rgb(249, 250, 251); }
  .wf-editor.is-dark .wf-gutter { color: rgb(120, 125, 133); background: rgb(35, 35, 36); }
  .wf-editor.is-dark .wf-tabs, .wf-editor.is-dark .wf-tab { border-color: rgba(255, 255, 255, 0.12); color: rgb(249, 250, 251); }
  .wf-editor.is-dark .wf-tab.is-active { background: rgba(255, 255, 255, 0.08); }
  .wf-editor.is-dark .wf-toolbar { border-color: rgba(255, 255, 255, 0.06); }
  .wf-editor.is-dark .wf-toolbar-title,
  .wf-editor.is-dark .wf-icon-btn,
  .wf-editor.is-dark .wf-follow-btn,
  .wf-editor.is-dark .wf-tab-close { color: rgb(167, 172, 178); }
  .wf-editor.is-dark .wf-icon-btn:hover,
  .wf-editor.is-dark .wf-icon-btn.is-on,
  .wf-editor.is-dark .wf-follow-btn:hover,
  .wf-editor.is-dark .wf-follow-btn.is-on,
  .wf-editor.is-dark .wf-tab-close:hover { background: rgba(255, 255, 255, 0.08); color: rgb(249, 250, 251); }
  .wf-editor.is-dark .wf-tok-kw { color: #7aa2f7; }
  .wf-editor.is-dark .wf-tok-str { color: #9ece6a; }
  .wf-editor.is-dark .wf-tok-cmt { color: #8b919a; }
  .wf-editor.is-dark .wf-tok-num { color: #ff9e64; }
  .wf-terminal-slot {
    position: absolute; z-index: 22; display: none; pointer-events: auto; overflow: hidden;
    flex-direction: column; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
    border-top: 1px solid var(--dsw-alias-border-l2);
  }
  .wf-terminal-slot.is-light {
    --dsw-alias-bg-base: #ffffff;
    --dsw-alias-label-primary: #1e1e1e;
    --dsw-alias-label-secondary: #616161;
    --dsw-alias-label-tertiary: #858585;
    --dsw-alias-border-l1: #e5e5e5;
    --dsw-alias-border-l2: #e5e5e5;
    --dsw-alias-interactive-bg-hover: #f3f3f3;
    background: #ffffff; color: #1e1e1e; border-top-color: #e5e5e5;
  }
  .wf-terminal-resize {
    position: absolute; left: 0; right: 0; top: 0; height: 6px; z-index: 2; cursor: ns-resize; background: transparent;
  }
  .wf-terminal-resize:active { background: var(--dsw-alias-interactive-primary, #818cf8); }
  @media (hover: hover) {
    .wf-terminal-resize:hover { background: var(--dsw-alias-interactive-primary, #818cf8); }
    .wf-terminal-clear:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
  }
  .wf-terminal-head { padding-right: 4px; }
  .wf-terminal-head .wf-toolbar-title { margin-right: 8px; flex: none; }
  .wf-terminal-meta, .wf-terminal-cwd {
    min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font: 12px/1 ui-monospace, Consolas, monospace; color: var(--dsw-alias-label-tertiary);
  }
  .wf-terminal-meta { flex: none; margin-right: 8px; }
  .wf-terminal-cwd { flex: 1; margin-right: 8px; }
  .wf-terminal-clear {
    flex: none; height: 24px; padding: 0 8px; border: 0; border-radius: 6px;
    background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer;
    font: inherit; font-size: 12px;
    transition: background-color 150ms ease, color 150ms ease, transform 200ms ease-out;
  }
  .wf-terminal-clear:active { transform: scale(0.98); }
  .wf-terminal-scroll {
    flex: 1; min-height: 0; overflow: auto; padding: 8px 14px 10px;
    font: 13px/1.55 ui-monospace, Consolas, "Cascadia Mono", monospace;
  }
  .wf-term-line { white-space: pre-wrap; overflow-wrap: anywhere; }
  .wf-term-line.is-cmd { color: var(--dsw-alias-label-primary); }
  .wf-term-line.is-out { color: var(--dsw-alias-label-primary); }
  .wf-term-line.is-err { color: var(--dsw-alias-state-error-primary, #e27878); }
  .wf-term-line.is-meta { color: var(--dsw-alias-label-tertiary); }
  .wf-term-prompt { color: var(--dsw-alias-label-tertiary); margin-right: 8px; user-select: none; }
  .wf-terminal-compose {
    display: flex; align-items: center; gap: 0; min-height: 36px; padding: 0 14px; flex: none;
    border-top: 1px solid var(--dsw-alias-border-l1);
    font: 13px/1.55 ui-monospace, Consolas, "Cascadia Mono", monospace;
  }
  .wf-terminal-compose:focus-within { background: var(--dsw-alias-interactive-bg-hover); }
  .wf-terminal-input {
    flex: 1; min-width: 0; border: 0; padding: 8px 0; background: transparent;
    color: var(--dsw-alias-label-primary); outline: none; font: inherit;
  }
  .wf-terminal-input:disabled { opacity: 0.55; }
  .wf-terminal-input::placeholder { color: var(--dsw-alias-label-tertiary); }
  .wf-hub-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--dsw-alias-label-secondary); }
  .wf-hub-dot.is-on { background: var(--dsw-alias-state-success-primary, #3ecf8e); }
  .wf-editor-restore {
    position: absolute; top: 108px; right: 8px; z-index: 22; display: inline-flex; align-items: center; gap: 4px;
    min-height: 32px; padding: 0 10px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
    color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-base); cursor: pointer;
    font: inherit; font-size: 12px; pointer-events: auto;
    animation: wf-tree-in 0.2s ease;
  }
  .wf-editor-restore.is-light { color: #1e1e1e; background: #ffffff; border-color: #e5e5e5; }
  .wf-editor-restore.is-dark { color: rgb(249, 250, 251); background: rgb(44, 44, 46); border-color: rgba(255, 255, 255, 0.12); }
  .wf-editor-restore:hover { background: var(--dsw-alias-interactive-bg-hover); }
  .wf-editor-restore.is-light:hover { background: #f3f3f3; }
  .wf-editor-restore.is-dark:hover { background: rgba(255, 255, 255, 0.08); }
  .wf-settings-body { padding: 16px; overflow: auto; }
  .wf-settings-heading { margin: 16px 0 8px; font-size: 13px; font-weight: 600; }
  .wf-settings-heading:first-child { margin-top: 0; }
  .wf-settings-desc { margin: 0 0 10px; font-size: 12px; color: var(--dsw-alias-label-secondary); line-height: 1.5; }
  .wf-pair-card {
    margin: 0 0 12px; padding: 12px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 12px;
    background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base));
    animation: wf-tree-in 0.18s ease;
  }
  .wf-pair-row { display: flex; align-items: center; gap: 8px; margin: 6px 0; font-size: 12px; }
  .wf-pair-label { color: var(--dsw-alias-label-secondary); flex: none; width: 72px; }
  .wf-pair-value {
    min-width: 0; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font: 12px/1.4 ui-monospace, Consolas, monospace;
  }
  .wf-pair-copy {
    height: 26px; padding: 0 10px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
    background: transparent; color: inherit; cursor: pointer; font: inherit; font-size: 12px;
    transition: transform 0.12s ease, background 0.12s ease;
  }
  .wf-pair-copy:hover { background: var(--dsw-alias-interactive-bg-hover); }
  .wf-pair-copy:active { transform: scale(0.96); }
  .wf-pair-qr { display: block; width: 160px; height: 160px; margin: 10px 0; border-radius: 8px; background: #fff; }
  .wf-choice {
    display: flex; align-items: center; gap: 10px; width: 100%; margin: 0 0 8px; padding: 10px 12px;
    border: 1px solid var(--dsw-alias-border-l2); border-radius: 10px; background: transparent;
    color: var(--dsw-alias-label-primary); cursor: pointer; text-align: left; font: inherit; font-size: 13px;
    transition: border-color 0.15s ease, background 0.15s ease;
  }
  .wf-choice:hover, .wf-choice.is-on { background: var(--dsw-alias-interactive-bg-hover); }
  .wf-choice.is-on { border-color: var(--dsw-alias-interactive-primary, #818cf8); }
  .wf-radio {
    width: 14px; height: 14px; border-radius: 50%; flex: none;
    border: 2px solid var(--dsw-alias-label-secondary); box-sizing: border-box;
  }
  .wf-radio.is-on {
    border-color: var(--dsw-alias-interactive-primary, #818cf8);
    box-shadow: inset 0 0 0 3px var(--dsw-alias-interactive-primary, #818cf8);
  }
  .wf-row[draggable="true"] { cursor: grab; }
  .wf-row[draggable="true"]:active { cursor: grabbing; }
  /* 气泡里的引用 tag（输入框里的 chip 由 DSH 自己渲染，这里只管对话正文那套） */
  .wf-file-chip {
    position: relative; display: inline-flex; align-items: center; gap: 5px; max-width: 240px;
    min-height: 26px; padding: 0 6px 0 7px; border-radius: 6px;
    border: 1px solid var(--dsw-alias-border-l2);
    background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base));
    color: var(--dsw-alias-label-primary); font-size: 12px;
  }
  .wf-file-chip[data-wf-chip] { cursor: pointer; }
  .wf-file-chip[data-wf-chip]:hover { background: var(--dsw-alias-interactive-bg-hover); }
  .wf-file-chip.is-quote { border-style: dashed; }
  .wf-file-chip-kind {
    font-size: 10px; font-weight: 700; letter-spacing: 0.02em;
    color: var(--dsw-alias-interactive-primary, #818cf8);
  }
  .wf-file-chip-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  /* 引用预览浮层：悬停 chip/tag 时显示原文（定位由 reference-preview.ts 算，fixed 定位） */
  .wf-ref-pop {
    position: fixed; z-index: 95; display: flex; flex-direction: column;
    width: 340px; max-width: calc(100vw - 24px);
    animation: wf-bubble-in 0.12s ease;
  }
  .wf-ref-pop[hidden] { display: none; }
  .wf-ref-pop-hint {
    padding: 4px 10px 0; font-size: 11px; color: var(--dsw-alias-label-tertiary);
  }
  .wf-chip-pop-head {
    padding: 8px 10px 6px; font-size: 11px; color: var(--dsw-alias-label-secondary);
    background: var(--dsw-alias-bg-base); border: 1px solid var(--dsw-alias-border-l2);
    border-bottom: 0; border-radius: 8px 8px 0 0;
  }
  .wf-chip-pop-body {
    margin: 0; max-height: 240px; overflow: auto hidden; overflow-y: auto;
    padding: 8px 10px; width: 100%; box-sizing: border-box;
    border: 1px solid var(--dsw-alias-border-l2); border-radius: 0 0 8px 8px;
    background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base));
    color: var(--dsw-alias-label-primary); font: 12px/1.55 ui-monospace, Consolas, monospace;
    white-space: pre-wrap; word-break: break-word;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.2);
  }
  .wf-select-bubble {
    position: absolute; z-index: 8; display: inline-flex; align-items: center;
    height: 26px; padding: 0 10px; border: 1px solid var(--dsw-alias-border-l2);
    border-radius: 6px; color: var(--dsw-alias-label-primary);
    background: var(--dsw-alias-bg-base); cursor: pointer; font: inherit; font-size: 12px;
    animation: wf-bubble-in 0.16s ease;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18);
  }
  .wf-select-bubble.is-fixed { position: fixed; z-index: 90; }
  .wf-select-bubble:hover { background: var(--dsw-alias-interactive-bg-hover); }
  .wf-file-chip { vertical-align: middle; margin: 0 2px; }
  @keyframes wf-bubble-in {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: none; }
  }
  [data-composer-card] [role="listbox"],
  [data-composer-seat] [role="listbox"] {
    left: var(--dsh-composer-side-clearance, 28px) !important;
  }
  [data-composer-card].wf-composer-drop,
  [data-composer-seat].wf-composer-drop {
    outline: 2px solid var(--dsw-alias-interactive-primary, #818cf8);
    outline-offset: 2px; border-radius: 16px;
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--dsw-alias-interactive-primary, #818cf8) 18%, transparent);
  }
  .wf-mention-menu {
    display: flex; flex-direction: column; max-height: min(360px, 46vh); overflow: auto;
    padding: 6px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 12px;
    background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.28); animation: wf-tree-in 0.16s ease;
  }
  .wf-mention-row {
    display: flex; align-items: center; gap: 8px; width: 100%; min-height: 32px;
    padding: 4px 8px; border: 0; border-radius: 8px; background: transparent;
    color: inherit; cursor: pointer; text-align: left; font: inherit; font-size: 13px;
  }
  .wf-mention-row:hover, .wf-mention-row.is-active {
    background: var(--dsw-alias-interactive-bg-hover);
  }
  .wf-mention-name {
    flex: none; max-width: 46%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .wf-mention-path {
    min-width: 0; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    color: var(--dsw-alias-label-secondary); font-size: 12px;
  }
  .wf-mention-empty, .wf-mention-status {
    padding: 8px 10px; font-size: 12px; color: var(--dsw-alias-label-secondary);
  }
  body:has(.wf-mention-menu) [data-composer-card] [role="listbox"],
  body:has(.wf-mention-menu) [data-composer-seat] [role="listbox"] {
    display: none !important;
  }
`
