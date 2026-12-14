window.__ModuleLoader__.load({ id: "codereader", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/plugin.ts
var plugin_exports = {};
__export(plugin_exports, {
  apply: () => apply,
  default: () => plugin_default,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(plugin_exports);
var import_react6 = __toESM(require("react"), 1);

// src/client/design-system.ts
var WORKSPACE_FILES_CSS = `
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
  /* \u6C14\u6CE1\u91CC\u7684\u5F15\u7528 tag\uFF08\u8F93\u5165\u6846\u91CC\u7684 chip \u7531 DSH \u81EA\u5DF1\u6E32\u67D3\uFF0C\u8FD9\u91CC\u53EA\u7BA1\u5BF9\u8BDD\u6B63\u6587\u90A3\u5957\uFF09 */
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
  /* \u5F15\u7528\u9884\u89C8\u6D6E\u5C42\uFF1A\u60AC\u505C chip/tag \u65F6\u663E\u793A\u539F\u6587\uFF08\u5B9A\u4F4D\u7531 reference-preview.ts \u7B97\uFF0Cfixed \u5B9A\u4F4D\uFF09 */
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
`;

// src/client/seti/vs-seti-icon-theme.json
var vs_seti_icon_theme_default = {
  information_for_contributors: [
    "This file has been generated from data in https://github.com/jesseweed/seti-ui",
    "- icon definitions: https://github.com/jesseweed/seti-ui/blob/master/styles/_fonts/seti.less",
    "- icon colors: https://github.com/jesseweed/seti-ui/blob/master/styles/ui-variables.less",
    "- file associations: https://github.com/jesseweed/seti-ui/blob/master/styles/components/icons/mapping.less",
    "If you want to provide a fix or improvement, please create a pull request against the jesseweed/seti-ui repository.",
    "Once accepted there, we are happy to receive an update request."
  ],
  fonts: [
    {
      id: "seti",
      src: [
        {
          path: "./seti.woff",
          format: "woff"
        }
      ],
      weight: "normal",
      style: "normal",
      size: "150%"
    }
  ],
  iconDefinitions: {
    _R_light: {
      fontCharacter: "\\E001",
      fontColor: "#498ba7"
    },
    _R: {
      fontCharacter: "\\E001",
      fontColor: "#519aba"
    },
    _argdown_light: {
      fontCharacter: "\\E003",
      fontColor: "#498ba7"
    },
    _argdown: {
      fontCharacter: "\\E003",
      fontColor: "#519aba"
    },
    _asm_light: {
      fontCharacter: "\\E004",
      fontColor: "#b8383d"
    },
    _asm: {
      fontCharacter: "\\E004",
      fontColor: "#cc3e44"
    },
    _audio_light: {
      fontCharacter: "\\E005",
      fontColor: "#9068b0"
    },
    _audio: {
      fontCharacter: "\\E005",
      fontColor: "#a074c4"
    },
    _babel_light: {
      fontCharacter: "\\E006",
      fontColor: "#b7b73b"
    },
    _babel: {
      fontCharacter: "\\E006",
      fontColor: "#cbcb41"
    },
    _bazel_light: {
      fontCharacter: "\\E007",
      fontColor: "#7fae42"
    },
    _bazel: {
      fontCharacter: "\\E007",
      fontColor: "#8dc149"
    },
    _bazel_1_light: {
      fontCharacter: "\\E007",
      fontColor: "#455155"
    },
    _bazel_1: {
      fontCharacter: "\\E007",
      fontColor: "#4d5a5e"
    },
    _bicep_light: {
      fontCharacter: "\\E008",
      fontColor: "#498ba7"
    },
    _bicep: {
      fontCharacter: "\\E008",
      fontColor: "#519aba"
    },
    _bower_light: {
      fontCharacter: "\\E009",
      fontColor: "#cc6d2e"
    },
    _bower: {
      fontCharacter: "\\E009",
      fontColor: "#e37933"
    },
    _bsl_light: {
      fontCharacter: "\\E00A",
      fontColor: "#b8383d"
    },
    _bsl: {
      fontCharacter: "\\E00A",
      fontColor: "#cc3e44"
    },
    _c_light: {
      fontCharacter: "\\E00C",
      fontColor: "#498ba7"
    },
    _c: {
      fontCharacter: "\\E00C",
      fontColor: "#519aba"
    },
    "_c-sharp_light": {
      fontCharacter: "\\E00B",
      fontColor: "#498ba7"
    },
    "_c-sharp": {
      fontCharacter: "\\E00B",
      fontColor: "#519aba"
    },
    _c_1_light: {
      fontCharacter: "\\E00C",
      fontColor: "#9068b0"
    },
    _c_1: {
      fontCharacter: "\\E00C",
      fontColor: "#a074c4"
    },
    _c_2_light: {
      fontCharacter: "\\E00C",
      fontColor: "#b7b73b"
    },
    _c_2: {
      fontCharacter: "\\E00C",
      fontColor: "#cbcb41"
    },
    _cake_light: {
      fontCharacter: "\\E00D",
      fontColor: "#b8383d"
    },
    _cake: {
      fontCharacter: "\\E00D",
      fontColor: "#cc3e44"
    },
    _cake_php_light: {
      fontCharacter: "\\E00E",
      fontColor: "#b8383d"
    },
    _cake_php: {
      fontCharacter: "\\E00E",
      fontColor: "#cc3e44"
    },
    _clock_light: {
      fontCharacter: "\\E012",
      fontColor: "#498ba7"
    },
    _clock: {
      fontCharacter: "\\E012",
      fontColor: "#519aba"
    },
    _clock_1_light: {
      fontCharacter: "\\E012",
      fontColor: "#627379"
    },
    _clock_1: {
      fontCharacter: "\\E012",
      fontColor: "#6d8086"
    },
    _clojure_light: {
      fontCharacter: "\\E013",
      fontColor: "#7fae42"
    },
    _clojure: {
      fontCharacter: "\\E013",
      fontColor: "#8dc149"
    },
    _clojure_1_light: {
      fontCharacter: "\\E013",
      fontColor: "#498ba7"
    },
    _clojure_1: {
      fontCharacter: "\\E013",
      fontColor: "#519aba"
    },
    "_code-climate_light": {
      fontCharacter: "\\E014",
      fontColor: "#7fae42"
    },
    "_code-climate": {
      fontCharacter: "\\E014",
      fontColor: "#8dc149"
    },
    "_code-search_light": {
      fontCharacter: "\\E015",
      fontColor: "#9068b0"
    },
    "_code-search": {
      fontCharacter: "\\E015",
      fontColor: "#a074c4"
    },
    _coffee_light: {
      fontCharacter: "\\E016",
      fontColor: "#b7b73b"
    },
    _coffee: {
      fontCharacter: "\\E016",
      fontColor: "#cbcb41"
    },
    _coldfusion_light: {
      fontCharacter: "\\E018",
      fontColor: "#498ba7"
    },
    _coldfusion: {
      fontCharacter: "\\E018",
      fontColor: "#519aba"
    },
    _config_light: {
      fontCharacter: "\\E019",
      fontColor: "#627379"
    },
    _config: {
      fontCharacter: "\\E019",
      fontColor: "#6d8086"
    },
    _cpp_light: {
      fontCharacter: "\\E01A",
      fontColor: "#498ba7"
    },
    _cpp: {
      fontCharacter: "\\E01A",
      fontColor: "#519aba"
    },
    _cpp_1_light: {
      fontCharacter: "\\E01A",
      fontColor: "#9068b0"
    },
    _cpp_1: {
      fontCharacter: "\\E01A",
      fontColor: "#a074c4"
    },
    _cpp_2_light: {
      fontCharacter: "\\E01A",
      fontColor: "#b7b73b"
    },
    _cpp_2: {
      fontCharacter: "\\E01A",
      fontColor: "#cbcb41"
    },
    _crystal_light: {
      fontCharacter: "\\E01B",
      fontColor: "#bfc2c1"
    },
    _crystal: {
      fontCharacter: "\\E01B",
      fontColor: "#d4d7d6"
    },
    _crystal_embedded_light: {
      fontCharacter: "\\E01C",
      fontColor: "#bfc2c1"
    },
    _crystal_embedded: {
      fontCharacter: "\\E01C",
      fontColor: "#d4d7d6"
    },
    _css_light: {
      fontCharacter: "\\E01D",
      fontColor: "#498ba7"
    },
    _css: {
      fontCharacter: "\\E01D",
      fontColor: "#519aba"
    },
    _csv_light: {
      fontCharacter: "\\E01E",
      fontColor: "#7fae42"
    },
    _csv: {
      fontCharacter: "\\E01E",
      fontColor: "#8dc149"
    },
    _cu_light: {
      fontCharacter: "\\E01F",
      fontColor: "#7fae42"
    },
    _cu: {
      fontCharacter: "\\E01F",
      fontColor: "#8dc149"
    },
    _cu_1_light: {
      fontCharacter: "\\E01F",
      fontColor: "#9068b0"
    },
    _cu_1: {
      fontCharacter: "\\E01F",
      fontColor: "#a074c4"
    },
    _d_light: {
      fontCharacter: "\\E020",
      fontColor: "#b8383d"
    },
    _d: {
      fontCharacter: "\\E020",
      fontColor: "#cc3e44"
    },
    _dart_light: {
      fontCharacter: "\\E021",
      fontColor: "#498ba7"
    },
    _dart: {
      fontCharacter: "\\E021",
      fontColor: "#519aba"
    },
    _db_light: {
      fontCharacter: "\\E022",
      fontColor: "#dd4b78"
    },
    _db: {
      fontCharacter: "\\E022",
      fontColor: "#f55385"
    },
    _db_1_light: {
      fontCharacter: "\\E022",
      fontColor: "#498ba7"
    },
    _db_1: {
      fontCharacter: "\\E022",
      fontColor: "#519aba"
    },
    _default_light: {
      fontCharacter: "\\E023",
      fontColor: "#bfc2c1"
    },
    _default: {
      fontCharacter: "\\E023",
      fontColor: "#d4d7d6"
    },
    _docker_light: {
      fontCharacter: "\\E025",
      fontColor: "#498ba7"
    },
    _docker: {
      fontCharacter: "\\E025",
      fontColor: "#519aba"
    },
    _docker_1_light: {
      fontCharacter: "\\E025",
      fontColor: "#455155"
    },
    _docker_1: {
      fontCharacter: "\\E025",
      fontColor: "#4d5a5e"
    },
    _docker_2_light: {
      fontCharacter: "\\E025",
      fontColor: "#7fae42"
    },
    _docker_2: {
      fontCharacter: "\\E025",
      fontColor: "#8dc149"
    },
    _docker_3_light: {
      fontCharacter: "\\E025",
      fontColor: "#dd4b78"
    },
    _docker_3: {
      fontCharacter: "\\E025",
      fontColor: "#f55385"
    },
    _ejs_light: {
      fontCharacter: "\\E027",
      fontColor: "#b7b73b"
    },
    _ejs: {
      fontCharacter: "\\E027",
      fontColor: "#cbcb41"
    },
    _elixir_light: {
      fontCharacter: "\\E028",
      fontColor: "#9068b0"
    },
    _elixir: {
      fontCharacter: "\\E028",
      fontColor: "#a074c4"
    },
    _elixir_script_light: {
      fontCharacter: "\\E029",
      fontColor: "#9068b0"
    },
    _elixir_script: {
      fontCharacter: "\\E029",
      fontColor: "#a074c4"
    },
    _elm_light: {
      fontCharacter: "\\E02A",
      fontColor: "#498ba7"
    },
    _elm: {
      fontCharacter: "\\E02A",
      fontColor: "#519aba"
    },
    _eslint_light: {
      fontCharacter: "\\E02C",
      fontColor: "#9068b0"
    },
    _eslint: {
      fontCharacter: "\\E02C",
      fontColor: "#a074c4"
    },
    _eslint_1_light: {
      fontCharacter: "\\E02C",
      fontColor: "#455155"
    },
    _eslint_1: {
      fontCharacter: "\\E02C",
      fontColor: "#4d5a5e"
    },
    _ethereum_light: {
      fontCharacter: "\\E02D",
      fontColor: "#498ba7"
    },
    _ethereum: {
      fontCharacter: "\\E02D",
      fontColor: "#519aba"
    },
    "_f-sharp_light": {
      fontCharacter: "\\E02E",
      fontColor: "#498ba7"
    },
    "_f-sharp": {
      fontCharacter: "\\E02E",
      fontColor: "#519aba"
    },
    _favicon_light: {
      fontCharacter: "\\E02F",
      fontColor: "#b7b73b"
    },
    _favicon: {
      fontCharacter: "\\E02F",
      fontColor: "#cbcb41"
    },
    _firebase_light: {
      fontCharacter: "\\E030",
      fontColor: "#cc6d2e"
    },
    _firebase: {
      fontCharacter: "\\E030",
      fontColor: "#e37933"
    },
    _firefox_light: {
      fontCharacter: "\\E031",
      fontColor: "#cc6d2e"
    },
    _firefox: {
      fontCharacter: "\\E031",
      fontColor: "#e37933"
    },
    _font_light: {
      fontCharacter: "\\E033",
      fontColor: "#b8383d"
    },
    _font: {
      fontCharacter: "\\E033",
      fontColor: "#cc3e44"
    },
    _git_light: {
      fontCharacter: "\\E034",
      fontColor: "#3b4b52"
    },
    _git: {
      fontCharacter: "\\E034",
      fontColor: "#41535b"
    },
    _github_light: {
      fontCharacter: "\\E037",
      fontColor: "#bfc2c1"
    },
    _github: {
      fontCharacter: "\\E037",
      fontColor: "#d4d7d6"
    },
    _gitlab_light: {
      fontCharacter: "\\E038",
      fontColor: "#cc6d2e"
    },
    _gitlab: {
      fontCharacter: "\\E038",
      fontColor: "#e37933"
    },
    _go_light: {
      fontCharacter: "\\E039",
      fontColor: "#498ba7"
    },
    _go: {
      fontCharacter: "\\E039",
      fontColor: "#519aba"
    },
    _go2_light: {
      fontCharacter: "\\E03A",
      fontColor: "#498ba7"
    },
    _go2: {
      fontCharacter: "\\E03A",
      fontColor: "#519aba"
    },
    _godot_light: {
      fontCharacter: "\\E03B",
      fontColor: "#498ba7"
    },
    _godot: {
      fontCharacter: "\\E03B",
      fontColor: "#519aba"
    },
    _godot_1_light: {
      fontCharacter: "\\E03B",
      fontColor: "#b8383d"
    },
    _godot_1: {
      fontCharacter: "\\E03B",
      fontColor: "#cc3e44"
    },
    _godot_2_light: {
      fontCharacter: "\\E03B",
      fontColor: "#b7b73b"
    },
    _godot_2: {
      fontCharacter: "\\E03B",
      fontColor: "#cbcb41"
    },
    _godot_3_light: {
      fontCharacter: "\\E03B",
      fontColor: "#9068b0"
    },
    _godot_3: {
      fontCharacter: "\\E03B",
      fontColor: "#a074c4"
    },
    _gradle_light: {
      fontCharacter: "\\E03C",
      fontColor: "#498ba7"
    },
    _gradle: {
      fontCharacter: "\\E03C",
      fontColor: "#519aba"
    },
    _grails_light: {
      fontCharacter: "\\E03D",
      fontColor: "#7fae42"
    },
    _grails: {
      fontCharacter: "\\E03D",
      fontColor: "#8dc149"
    },
    _graphql_light: {
      fontCharacter: "\\E03E",
      fontColor: "#dd4b78"
    },
    _graphql: {
      fontCharacter: "\\E03E",
      fontColor: "#f55385"
    },
    _grunt_light: {
      fontCharacter: "\\E03F",
      fontColor: "#cc6d2e"
    },
    _grunt: {
      fontCharacter: "\\E03F",
      fontColor: "#e37933"
    },
    _gulp_light: {
      fontCharacter: "\\E040",
      fontColor: "#b8383d"
    },
    _gulp: {
      fontCharacter: "\\E040",
      fontColor: "#cc3e44"
    },
    _hacklang_light: {
      fontCharacter: "\\E041",
      fontColor: "#cc6d2e"
    },
    _hacklang: {
      fontCharacter: "\\E041",
      fontColor: "#e37933"
    },
    _haml_light: {
      fontCharacter: "\\E042",
      fontColor: "#b8383d"
    },
    _haml: {
      fontCharacter: "\\E042",
      fontColor: "#cc3e44"
    },
    _happenings_light: {
      fontCharacter: "\\E043",
      fontColor: "#498ba7"
    },
    _happenings: {
      fontCharacter: "\\E043",
      fontColor: "#519aba"
    },
    _haskell_light: {
      fontCharacter: "\\E044",
      fontColor: "#9068b0"
    },
    _haskell: {
      fontCharacter: "\\E044",
      fontColor: "#a074c4"
    },
    _haxe_light: {
      fontCharacter: "\\E045",
      fontColor: "#cc6d2e"
    },
    _haxe: {
      fontCharacter: "\\E045",
      fontColor: "#e37933"
    },
    _haxe_1_light: {
      fontCharacter: "\\E045",
      fontColor: "#b7b73b"
    },
    _haxe_1: {
      fontCharacter: "\\E045",
      fontColor: "#cbcb41"
    },
    _haxe_2_light: {
      fontCharacter: "\\E045",
      fontColor: "#498ba7"
    },
    _haxe_2: {
      fontCharacter: "\\E045",
      fontColor: "#519aba"
    },
    _haxe_3_light: {
      fontCharacter: "\\E045",
      fontColor: "#9068b0"
    },
    _haxe_3: {
      fontCharacter: "\\E045",
      fontColor: "#a074c4"
    },
    _heroku_light: {
      fontCharacter: "\\E046",
      fontColor: "#9068b0"
    },
    _heroku: {
      fontCharacter: "\\E046",
      fontColor: "#a074c4"
    },
    _hex_light: {
      fontCharacter: "\\E047",
      fontColor: "#b8383d"
    },
    _hex: {
      fontCharacter: "\\E047",
      fontColor: "#cc3e44"
    },
    _html_light: {
      fontCharacter: "\\E048",
      fontColor: "#498ba7"
    },
    _html: {
      fontCharacter: "\\E048",
      fontColor: "#519aba"
    },
    _html_1_light: {
      fontCharacter: "\\E048",
      fontColor: "#7fae42"
    },
    _html_1: {
      fontCharacter: "\\E048",
      fontColor: "#8dc149"
    },
    _html_2_light: {
      fontCharacter: "\\E048",
      fontColor: "#b7b73b"
    },
    _html_2: {
      fontCharacter: "\\E048",
      fontColor: "#cbcb41"
    },
    _html_3_light: {
      fontCharacter: "\\E048",
      fontColor: "#cc6d2e"
    },
    _html_3: {
      fontCharacter: "\\E048",
      fontColor: "#e37933"
    },
    _html_erb_light: {
      fontCharacter: "\\E049",
      fontColor: "#b8383d"
    },
    _html_erb: {
      fontCharacter: "\\E049",
      fontColor: "#cc3e44"
    },
    _ignored_light: {
      fontCharacter: "\\E04A",
      fontColor: "#3b4b52"
    },
    _ignored: {
      fontCharacter: "\\E04A",
      fontColor: "#41535b"
    },
    _illustrator_light: {
      fontCharacter: "\\E04B",
      fontColor: "#b7b73b"
    },
    _illustrator: {
      fontCharacter: "\\E04B",
      fontColor: "#cbcb41"
    },
    _image_light: {
      fontCharacter: "\\E04C",
      fontColor: "#9068b0"
    },
    _image: {
      fontCharacter: "\\E04C",
      fontColor: "#a074c4"
    },
    _info_light: {
      fontCharacter: "\\E04D",
      fontColor: "#498ba7"
    },
    _info: {
      fontCharacter: "\\E04D",
      fontColor: "#519aba"
    },
    _ionic_light: {
      fontCharacter: "\\E04E",
      fontColor: "#498ba7"
    },
    _ionic: {
      fontCharacter: "\\E04E",
      fontColor: "#519aba"
    },
    _jade_light: {
      fontCharacter: "\\E04F",
      fontColor: "#b8383d"
    },
    _jade: {
      fontCharacter: "\\E04F",
      fontColor: "#cc3e44"
    },
    _java_light: {
      fontCharacter: "\\E050",
      fontColor: "#b8383d"
    },
    _java: {
      fontCharacter: "\\E050",
      fontColor: "#cc3e44"
    },
    _java_1_light: {
      fontCharacter: "\\E050",
      fontColor: "#498ba7"
    },
    _java_1: {
      fontCharacter: "\\E050",
      fontColor: "#519aba"
    },
    _javascript_light: {
      fontCharacter: "\\E051",
      fontColor: "#b7b73b"
    },
    _javascript: {
      fontCharacter: "\\E051",
      fontColor: "#cbcb41"
    },
    _javascript_1_light: {
      fontCharacter: "\\E051",
      fontColor: "#cc6d2e"
    },
    _javascript_1: {
      fontCharacter: "\\E051",
      fontColor: "#e37933"
    },
    _javascript_2_light: {
      fontCharacter: "\\E051",
      fontColor: "#498ba7"
    },
    _javascript_2: {
      fontCharacter: "\\E051",
      fontColor: "#519aba"
    },
    _jenkins_light: {
      fontCharacter: "\\E052",
      fontColor: "#b8383d"
    },
    _jenkins: {
      fontCharacter: "\\E052",
      fontColor: "#cc3e44"
    },
    _jinja_light: {
      fontCharacter: "\\E053",
      fontColor: "#b8383d"
    },
    _jinja: {
      fontCharacter: "\\E053",
      fontColor: "#cc3e44"
    },
    _json_light: {
      fontCharacter: "\\E055",
      fontColor: "#b7b73b"
    },
    _json: {
      fontCharacter: "\\E055",
      fontColor: "#cbcb41"
    },
    _json_1_light: {
      fontCharacter: "\\E055",
      fontColor: "#7fae42"
    },
    _json_1: {
      fontCharacter: "\\E055",
      fontColor: "#8dc149"
    },
    _julia_light: {
      fontCharacter: "\\E056",
      fontColor: "#9068b0"
    },
    _julia: {
      fontCharacter: "\\E056",
      fontColor: "#a074c4"
    },
    _karma_light: {
      fontCharacter: "\\E057",
      fontColor: "#7fae42"
    },
    _karma: {
      fontCharacter: "\\E057",
      fontColor: "#8dc149"
    },
    _kotlin_light: {
      fontCharacter: "\\E058",
      fontColor: "#cc6d2e"
    },
    _kotlin: {
      fontCharacter: "\\E058",
      fontColor: "#e37933"
    },
    _less_light: {
      fontCharacter: "\\E059",
      fontColor: "#498ba7"
    },
    _less: {
      fontCharacter: "\\E059",
      fontColor: "#519aba"
    },
    _license_light: {
      fontCharacter: "\\E05A",
      fontColor: "#b7b73b"
    },
    _license: {
      fontCharacter: "\\E05A",
      fontColor: "#cbcb41"
    },
    _license_1_light: {
      fontCharacter: "\\E05A",
      fontColor: "#cc6d2e"
    },
    _license_1: {
      fontCharacter: "\\E05A",
      fontColor: "#e37933"
    },
    _license_2_light: {
      fontCharacter: "\\E05A",
      fontColor: "#b8383d"
    },
    _license_2: {
      fontCharacter: "\\E05A",
      fontColor: "#cc3e44"
    },
    _liquid_light: {
      fontCharacter: "\\E05B",
      fontColor: "#7fae42"
    },
    _liquid: {
      fontCharacter: "\\E05B",
      fontColor: "#8dc149"
    },
    _livescript_light: {
      fontCharacter: "\\E05C",
      fontColor: "#498ba7"
    },
    _livescript: {
      fontCharacter: "\\E05C",
      fontColor: "#519aba"
    },
    _lock_light: {
      fontCharacter: "\\E05D",
      fontColor: "#7fae42"
    },
    _lock: {
      fontCharacter: "\\E05D",
      fontColor: "#8dc149"
    },
    _lua_light: {
      fontCharacter: "\\E05E",
      fontColor: "#498ba7"
    },
    _lua: {
      fontCharacter: "\\E05E",
      fontColor: "#519aba"
    },
    _makefile_light: {
      fontCharacter: "\\E05F",
      fontColor: "#cc6d2e"
    },
    _makefile: {
      fontCharacter: "\\E05F",
      fontColor: "#e37933"
    },
    _makefile_1_light: {
      fontCharacter: "\\E05F",
      fontColor: "#9068b0"
    },
    _makefile_1: {
      fontCharacter: "\\E05F",
      fontColor: "#a074c4"
    },
    _makefile_2_light: {
      fontCharacter: "\\E05F",
      fontColor: "#627379"
    },
    _makefile_2: {
      fontCharacter: "\\E05F",
      fontColor: "#6d8086"
    },
    _makefile_3_light: {
      fontCharacter: "\\E05F",
      fontColor: "#498ba7"
    },
    _makefile_3: {
      fontCharacter: "\\E05F",
      fontColor: "#519aba"
    },
    _markdown_light: {
      fontCharacter: "\\E060",
      fontColor: "#498ba7"
    },
    _markdown: {
      fontCharacter: "\\E060",
      fontColor: "#519aba"
    },
    _maven_light: {
      fontCharacter: "\\E061",
      fontColor: "#b8383d"
    },
    _maven: {
      fontCharacter: "\\E061",
      fontColor: "#cc3e44"
    },
    _mdo_light: {
      fontCharacter: "\\E062",
      fontColor: "#b8383d"
    },
    _mdo: {
      fontCharacter: "\\E062",
      fontColor: "#cc3e44"
    },
    _mustache_light: {
      fontCharacter: "\\E063",
      fontColor: "#cc6d2e"
    },
    _mustache: {
      fontCharacter: "\\E063",
      fontColor: "#e37933"
    },
    _nim_light: {
      fontCharacter: "\\E065",
      fontColor: "#b7b73b"
    },
    _nim: {
      fontCharacter: "\\E065",
      fontColor: "#cbcb41"
    },
    _notebook_light: {
      fontCharacter: "\\E066",
      fontColor: "#498ba7"
    },
    _notebook: {
      fontCharacter: "\\E066",
      fontColor: "#519aba"
    },
    _npm_light: {
      fontCharacter: "\\E067",
      fontColor: "#3b4b52"
    },
    _npm: {
      fontCharacter: "\\E067",
      fontColor: "#41535b"
    },
    _npm_1_light: {
      fontCharacter: "\\E067",
      fontColor: "#b8383d"
    },
    _npm_1: {
      fontCharacter: "\\E067",
      fontColor: "#cc3e44"
    },
    _npm_ignored_light: {
      fontCharacter: "\\E068",
      fontColor: "#3b4b52"
    },
    _npm_ignored: {
      fontCharacter: "\\E068",
      fontColor: "#41535b"
    },
    _nunjucks_light: {
      fontCharacter: "\\E069",
      fontColor: "#7fae42"
    },
    _nunjucks: {
      fontCharacter: "\\E069",
      fontColor: "#8dc149"
    },
    _ocaml_light: {
      fontCharacter: "\\E06A",
      fontColor: "#cc6d2e"
    },
    _ocaml: {
      fontCharacter: "\\E06A",
      fontColor: "#e37933"
    },
    _odata_light: {
      fontCharacter: "\\E06B",
      fontColor: "#cc6d2e"
    },
    _odata: {
      fontCharacter: "\\E06B",
      fontColor: "#e37933"
    },
    _pddl_light: {
      fontCharacter: "\\E06C",
      fontColor: "#9068b0"
    },
    _pddl: {
      fontCharacter: "\\E06C",
      fontColor: "#a074c4"
    },
    _pdf_light: {
      fontCharacter: "\\E06D",
      fontColor: "#b8383d"
    },
    _pdf: {
      fontCharacter: "\\E06D",
      fontColor: "#cc3e44"
    },
    _perl_light: {
      fontCharacter: "\\E06E",
      fontColor: "#498ba7"
    },
    _perl: {
      fontCharacter: "\\E06E",
      fontColor: "#519aba"
    },
    _photoshop_light: {
      fontCharacter: "\\E06F",
      fontColor: "#498ba7"
    },
    _photoshop: {
      fontCharacter: "\\E06F",
      fontColor: "#519aba"
    },
    _php_light: {
      fontCharacter: "\\E070",
      fontColor: "#9068b0"
    },
    _php: {
      fontCharacter: "\\E070",
      fontColor: "#a074c4"
    },
    _pipeline_light: {
      fontCharacter: "\\E071",
      fontColor: "#cc6d2e"
    },
    _pipeline: {
      fontCharacter: "\\E071",
      fontColor: "#e37933"
    },
    _plan_light: {
      fontCharacter: "\\E072",
      fontColor: "#7fae42"
    },
    _plan: {
      fontCharacter: "\\E072",
      fontColor: "#8dc149"
    },
    _platformio_light: {
      fontCharacter: "\\E073",
      fontColor: "#cc6d2e"
    },
    _platformio: {
      fontCharacter: "\\E073",
      fontColor: "#e37933"
    },
    _powershell_light: {
      fontCharacter: "\\E074",
      fontColor: "#498ba7"
    },
    _powershell: {
      fontCharacter: "\\E074",
      fontColor: "#519aba"
    },
    _prisma_light: {
      fontCharacter: "\\E075",
      fontColor: "#498ba7"
    },
    _prisma: {
      fontCharacter: "\\E075",
      fontColor: "#519aba"
    },
    _prolog_light: {
      fontCharacter: "\\E077",
      fontColor: "#cc6d2e"
    },
    _prolog: {
      fontCharacter: "\\E077",
      fontColor: "#e37933"
    },
    _pug_light: {
      fontCharacter: "\\E078",
      fontColor: "#b8383d"
    },
    _pug: {
      fontCharacter: "\\E078",
      fontColor: "#cc3e44"
    },
    _puppet_light: {
      fontCharacter: "\\E079",
      fontColor: "#b7b73b"
    },
    _puppet: {
      fontCharacter: "\\E079",
      fontColor: "#cbcb41"
    },
    _purescript_light: {
      fontCharacter: "\\E07A",
      fontColor: "#bfc2c1"
    },
    _purescript: {
      fontCharacter: "\\E07A",
      fontColor: "#d4d7d6"
    },
    _python_light: {
      fontCharacter: "\\E07B",
      fontColor: "#498ba7"
    },
    _python: {
      fontCharacter: "\\E07B",
      fontColor: "#519aba"
    },
    _react_light: {
      fontCharacter: "\\E07D",
      fontColor: "#498ba7"
    },
    _react: {
      fontCharacter: "\\E07D",
      fontColor: "#519aba"
    },
    _react_1_light: {
      fontCharacter: "\\E07D",
      fontColor: "#cc6d2e"
    },
    _react_1: {
      fontCharacter: "\\E07D",
      fontColor: "#e37933"
    },
    _reasonml_light: {
      fontCharacter: "\\E07E",
      fontColor: "#b8383d"
    },
    _reasonml: {
      fontCharacter: "\\E07E",
      fontColor: "#cc3e44"
    },
    _rescript_light: {
      fontCharacter: "\\E07F",
      fontColor: "#b8383d"
    },
    _rescript: {
      fontCharacter: "\\E07F",
      fontColor: "#cc3e44"
    },
    _rescript_1_light: {
      fontCharacter: "\\E07F",
      fontColor: "#dd4b78"
    },
    _rescript_1: {
      fontCharacter: "\\E07F",
      fontColor: "#f55385"
    },
    _rollup_light: {
      fontCharacter: "\\E080",
      fontColor: "#b8383d"
    },
    _rollup: {
      fontCharacter: "\\E080",
      fontColor: "#cc3e44"
    },
    _ruby_light: {
      fontCharacter: "\\E081",
      fontColor: "#b8383d"
    },
    _ruby: {
      fontCharacter: "\\E081",
      fontColor: "#cc3e44"
    },
    _rust_light: {
      fontCharacter: "\\E082",
      fontColor: "#627379"
    },
    _rust: {
      fontCharacter: "\\E082",
      fontColor: "#6d8086"
    },
    _salesforce_light: {
      fontCharacter: "\\E083",
      fontColor: "#498ba7"
    },
    _salesforce: {
      fontCharacter: "\\E083",
      fontColor: "#519aba"
    },
    _sass_light: {
      fontCharacter: "\\E084",
      fontColor: "#dd4b78"
    },
    _sass: {
      fontCharacter: "\\E084",
      fontColor: "#f55385"
    },
    _sbt_light: {
      fontCharacter: "\\E085",
      fontColor: "#498ba7"
    },
    _sbt: {
      fontCharacter: "\\E085",
      fontColor: "#519aba"
    },
    _scala_light: {
      fontCharacter: "\\E086",
      fontColor: "#b8383d"
    },
    _scala: {
      fontCharacter: "\\E086",
      fontColor: "#cc3e44"
    },
    _shell_light: {
      fontCharacter: "\\E089",
      fontColor: "#7fae42"
    },
    _shell: {
      fontCharacter: "\\E089",
      fontColor: "#8dc149"
    },
    _slim_light: {
      fontCharacter: "\\E08A",
      fontColor: "#cc6d2e"
    },
    _slim: {
      fontCharacter: "\\E08A",
      fontColor: "#e37933"
    },
    _smarty_light: {
      fontCharacter: "\\E08B",
      fontColor: "#b7b73b"
    },
    _smarty: {
      fontCharacter: "\\E08B",
      fontColor: "#cbcb41"
    },
    _spring_light: {
      fontCharacter: "\\E08C",
      fontColor: "#7fae42"
    },
    _spring: {
      fontCharacter: "\\E08C",
      fontColor: "#8dc149"
    },
    _stylelint_light: {
      fontCharacter: "\\E08D",
      fontColor: "#bfc2c1"
    },
    _stylelint: {
      fontCharacter: "\\E08D",
      fontColor: "#d4d7d6"
    },
    _stylelint_1_light: {
      fontCharacter: "\\E08D",
      fontColor: "#455155"
    },
    _stylelint_1: {
      fontCharacter: "\\E08D",
      fontColor: "#4d5a5e"
    },
    _stylus_light: {
      fontCharacter: "\\E08E",
      fontColor: "#7fae42"
    },
    _stylus: {
      fontCharacter: "\\E08E",
      fontColor: "#8dc149"
    },
    _sublime_light: {
      fontCharacter: "\\E08F",
      fontColor: "#cc6d2e"
    },
    _sublime: {
      fontCharacter: "\\E08F",
      fontColor: "#e37933"
    },
    _svelte_light: {
      fontCharacter: "\\E090",
      fontColor: "#b8383d"
    },
    _svelte: {
      fontCharacter: "\\E090",
      fontColor: "#cc3e44"
    },
    _svg_light: {
      fontCharacter: "\\E091",
      fontColor: "#9068b0"
    },
    _svg: {
      fontCharacter: "\\E091",
      fontColor: "#a074c4"
    },
    _svg_1_light: {
      fontCharacter: "\\E091",
      fontColor: "#498ba7"
    },
    _svg_1: {
      fontCharacter: "\\E091",
      fontColor: "#519aba"
    },
    _swift_light: {
      fontCharacter: "\\E092",
      fontColor: "#cc6d2e"
    },
    _swift: {
      fontCharacter: "\\E092",
      fontColor: "#e37933"
    },
    _terraform_light: {
      fontCharacter: "\\E093",
      fontColor: "#9068b0"
    },
    _terraform: {
      fontCharacter: "\\E093",
      fontColor: "#a074c4"
    },
    _tex_light: {
      fontCharacter: "\\E094",
      fontColor: "#498ba7"
    },
    _tex: {
      fontCharacter: "\\E094",
      fontColor: "#519aba"
    },
    _tex_1_light: {
      fontCharacter: "\\E094",
      fontColor: "#b7b73b"
    },
    _tex_1: {
      fontCharacter: "\\E094",
      fontColor: "#cbcb41"
    },
    _tex_2_light: {
      fontCharacter: "\\E094",
      fontColor: "#cc6d2e"
    },
    _tex_2: {
      fontCharacter: "\\E094",
      fontColor: "#e37933"
    },
    _tex_3_light: {
      fontCharacter: "\\E094",
      fontColor: "#bfc2c1"
    },
    _tex_3: {
      fontCharacter: "\\E094",
      fontColor: "#d4d7d6"
    },
    _todo: {
      fontCharacter: "\\E096"
    },
    _tsconfig_light: {
      fontCharacter: "\\E097",
      fontColor: "#498ba7"
    },
    _tsconfig: {
      fontCharacter: "\\E097",
      fontColor: "#519aba"
    },
    _twig_light: {
      fontCharacter: "\\E098",
      fontColor: "#7fae42"
    },
    _twig: {
      fontCharacter: "\\E098",
      fontColor: "#8dc149"
    },
    _typescript_light: {
      fontCharacter: "\\E099",
      fontColor: "#498ba7"
    },
    _typescript: {
      fontCharacter: "\\E099",
      fontColor: "#519aba"
    },
    _typescript_1_light: {
      fontCharacter: "\\E099",
      fontColor: "#cc6d2e"
    },
    _typescript_1: {
      fontCharacter: "\\E099",
      fontColor: "#e37933"
    },
    _vala_light: {
      fontCharacter: "\\E09A",
      fontColor: "#627379"
    },
    _vala: {
      fontCharacter: "\\E09A",
      fontColor: "#6d8086"
    },
    _video_light: {
      fontCharacter: "\\E09B",
      fontColor: "#dd4b78"
    },
    _video: {
      fontCharacter: "\\E09B",
      fontColor: "#f55385"
    },
    _vite_light: {
      fontCharacter: "\\E09C",
      fontColor: "#b7b73b"
    },
    _vite: {
      fontCharacter: "\\E09C",
      fontColor: "#cbcb41"
    },
    _vue_light: {
      fontCharacter: "\\E09D",
      fontColor: "#7fae42"
    },
    _vue: {
      fontCharacter: "\\E09D",
      fontColor: "#8dc149"
    },
    _wasm_light: {
      fontCharacter: "\\E09E",
      fontColor: "#9068b0"
    },
    _wasm: {
      fontCharacter: "\\E09E",
      fontColor: "#a074c4"
    },
    _wat_light: {
      fontCharacter: "\\E09F",
      fontColor: "#9068b0"
    },
    _wat: {
      fontCharacter: "\\E09F",
      fontColor: "#a074c4"
    },
    _webpack_light: {
      fontCharacter: "\\E0A0",
      fontColor: "#498ba7"
    },
    _webpack: {
      fontCharacter: "\\E0A0",
      fontColor: "#519aba"
    },
    _wgt_light: {
      fontCharacter: "\\E0A1",
      fontColor: "#498ba7"
    },
    _wgt: {
      fontCharacter: "\\E0A1",
      fontColor: "#519aba"
    },
    _windows_light: {
      fontCharacter: "\\E0A2",
      fontColor: "#498ba7"
    },
    _windows: {
      fontCharacter: "\\E0A2",
      fontColor: "#519aba"
    },
    _word_light: {
      fontCharacter: "\\E0A3",
      fontColor: "#498ba7"
    },
    _word: {
      fontCharacter: "\\E0A3",
      fontColor: "#519aba"
    },
    _xls_light: {
      fontCharacter: "\\E0A4",
      fontColor: "#7fae42"
    },
    _xls: {
      fontCharacter: "\\E0A4",
      fontColor: "#8dc149"
    },
    _xml_light: {
      fontCharacter: "\\E0A5",
      fontColor: "#cc6d2e"
    },
    _xml: {
      fontCharacter: "\\E0A5",
      fontColor: "#e37933"
    },
    _yarn_light: {
      fontCharacter: "\\E0A6",
      fontColor: "#498ba7"
    },
    _yarn: {
      fontCharacter: "\\E0A6",
      fontColor: "#519aba"
    },
    _yml_light: {
      fontCharacter: "\\E0A7",
      fontColor: "#9068b0"
    },
    _yml: {
      fontCharacter: "\\E0A7",
      fontColor: "#a074c4"
    },
    _zig_light: {
      fontCharacter: "\\E0A8",
      fontColor: "#cc6d2e"
    },
    _zig: {
      fontCharacter: "\\E0A8",
      fontColor: "#e37933"
    },
    _zip_light: {
      fontCharacter: "\\E0A9",
      fontColor: "#b8383d"
    },
    _zip: {
      fontCharacter: "\\E0A9",
      fontColor: "#cc3e44"
    },
    _zip_1_light: {
      fontCharacter: "\\E0A9",
      fontColor: "#627379"
    },
    _zip_1: {
      fontCharacter: "\\E0A9",
      fontColor: "#6d8086"
    }
  },
  file: "_default",
  fileExtensions: {
    bsl: "_bsl",
    mdo: "_mdo",
    cls: "_salesforce",
    apex: "_salesforce",
    asm: "_asm",
    s: "_asm",
    bicep: "_bicep",
    bzl: "_bazel",
    bazel: "_bazel",
    build: "_bazel",
    workspace: "_bazel",
    bazelignore: "_bazel",
    bazelversion: "_bazel",
    h: "_c_1",
    aspx: "_html",
    ascx: "_html_1",
    asax: "_html_2",
    master: "_html_2",
    hh: "_cpp_1",
    hpp: "_cpp_1",
    hxx: "_cpp_1",
    "h++": "_cpp_1",
    edn: "_clojure_1",
    cfc: "_coldfusion",
    cfm: "_coldfusion",
    litcoffee: "_coffee",
    config: "_config",
    cr: "_crystal",
    ecr: "_crystal_embedded",
    slang: "_crystal_embedded",
    cson: "_json",
    "css.map": "_css",
    sss: "_css",
    csv: "_csv",
    xls: "_xls",
    xlsx: "_xls",
    cuh: "_cu_1",
    hu: "_cu_1",
    cake: "_cake",
    ctp: "_cake_php",
    d: "_d",
    doc: "_word",
    docx: "_word",
    ejs: "_ejs",
    ex: "_elixir",
    exs: "_elixir_script",
    elm: "_elm",
    ico: "_favicon",
    gitconfig: "_git",
    gitkeep: "_git",
    gitattributes: "_git",
    gitmodules: "_git",
    slide: "_go",
    article: "_go",
    gd: "_godot",
    godot: "_godot_1",
    tres: "_godot_2",
    tscn: "_godot_3",
    gradle: "_gradle",
    gsp: "_grails",
    gql: "_graphql",
    graphql: "_graphql",
    graphqls: "_graphql",
    hack: "_hacklang",
    haml: "_haml",
    hs: "_haskell",
    lhs: "_haskell",
    hx: "_haxe",
    hxs: "_haxe_1",
    hxp: "_haxe_2",
    hxml: "_haxe_3",
    jade: "_jade",
    class: "_java_1",
    classpath: "_java",
    "js.map": "_javascript",
    "cjs.map": "_javascript",
    "mjs.map": "_javascript",
    "spec.js": "_javascript_1",
    "spec.cjs": "_javascript_1",
    "spec.mjs": "_javascript_1",
    "test.js": "_javascript_1",
    "test.cjs": "_javascript_1",
    "test.mjs": "_javascript_1",
    es: "_javascript",
    es5: "_javascript",
    es7: "_javascript",
    jinja: "_jinja",
    jinja2: "_jinja",
    kt: "_kotlin",
    kts: "_kotlin",
    liquid: "_liquid",
    ls: "_livescript",
    argdown: "_argdown",
    ad: "_argdown",
    mustache: "_mustache",
    stache: "_mustache",
    nim: "_nim",
    nims: "_nim",
    "github-issues": "_github",
    ipynb: "_notebook",
    njk: "_nunjucks",
    nunjucks: "_nunjucks",
    nunjs: "_nunjucks",
    nunj: "_nunjucks",
    njs: "_nunjucks",
    nj: "_nunjucks",
    "npm-debug.log": "_npm",
    npmignore: "_npm_1",
    npmrc: "_npm_1",
    ml: "_ocaml",
    mli: "_ocaml",
    cmx: "_ocaml",
    cmxa: "_ocaml",
    odata: "_odata",
    "php.inc": "_php",
    pipeline: "_pipeline",
    pddl: "_pddl",
    plan: "_plan",
    happenings: "_happenings",
    prisma: "_prisma",
    pp: "_puppet",
    epp: "_puppet",
    purs: "_purescript",
    "spec.jsx": "_react_1",
    "test.jsx": "_react_1",
    cjsx: "_react",
    "spec.tsx": "_react_1",
    "test.tsx": "_react_1",
    re: "_reasonml",
    res: "_rescript",
    resi: "_rescript_1",
    r: "_R",
    rmd: "_R",
    erb: "_html_erb",
    "erb.html": "_html_erb",
    "html.erb": "_html_erb",
    sass: "_sass",
    springbeans: "_spring",
    slim: "_slim",
    "smarty.tpl": "_smarty",
    tpl: "_smarty",
    sbt: "_sbt",
    scala: "_scala",
    sol: "_ethereum",
    styl: "_stylus",
    svelte: "_svelte",
    soql: "_db_1",
    tf: "_terraform",
    "tf.json": "_terraform",
    tfvars: "_terraform",
    "tfvars.json": "_terraform",
    dtx: "_tex_2",
    ins: "_tex_3",
    toml: "_config",
    twig: "_twig",
    "spec.ts": "_typescript_1",
    "test.ts": "_typescript_1",
    vala: "_vala",
    vapi: "_vala",
    component: "_html_3",
    vue: "_vue",
    wasm: "_wasm",
    wat: "_wat",
    pro: "_prolog",
    zig: "_zig",
    jar: "_zip",
    zip: "_zip_1",
    wgt: "_wgt",
    ai: "_illustrator",
    psd: "_photoshop",
    pdf: "_pdf",
    eot: "_font",
    ttf: "_font",
    woff: "_font",
    woff2: "_font",
    otf: "_font",
    avif: "_image",
    gif: "_image",
    jpg: "_image",
    jpeg: "_image",
    png: "_image",
    pxm: "_image",
    svg: "_svg",
    svgx: "_image",
    tiff: "_image",
    webp: "_image",
    "sublime-project": "_sublime",
    "sublime-workspace": "_sublime",
    mov: "_video",
    ogv: "_video",
    webm: "_video",
    avi: "_video",
    mpg: "_video",
    mp4: "_video",
    mp3: "_audio",
    ogg: "_audio",
    wav: "_audio",
    flac: "_audio",
    "3ds": "_svg_1",
    "3dm": "_svg_1",
    stl: "_svg_1",
    obj: "_svg_1",
    dae: "_svg_1",
    babelrc: "_babel",
    "babelrc.js": "_babel",
    "babelrc.cjs": "_babel",
    bazelrc: "_bazel_1",
    bowerrc: "_bower",
    dockerignore: "_docker_1",
    "codeclimate.yml": "_code-climate",
    eslintrc: "_eslint",
    "eslintrc.js": "_eslint",
    "eslintrc.cjs": "_eslint",
    "eslintrc.yaml": "_eslint",
    "eslintrc.yml": "_eslint",
    "eslintrc.json": "_eslint",
    eslintignore: "_eslint_1",
    firebaserc: "_firebase",
    "gitlab-ci.yml": "_gitlab",
    jshintrc: "_javascript_2",
    jscsrc: "_javascript_2",
    stylelintrc: "_stylelint",
    "stylelintrc.json": "_stylelint",
    "stylelintrc.yaml": "_stylelint",
    "stylelintrc.yml": "_stylelint",
    "stylelintrc.js": "_stylelint",
    stylelintignore: "_stylelint_1",
    direnv: "_config",
    env: "_config",
    static: "_config",
    slugignore: "_config",
    tmp: "_clock_1",
    htaccess: "_config",
    key: "_lock",
    cert: "_lock",
    cer: "_lock",
    crt: "_lock",
    pem: "_lock",
    ds_store: "_ignored"
  },
  fileNames: {
    mix: "_hex",
    "karma.conf.js": "_karma",
    "karma.conf.cjs": "_karma",
    "karma.conf.mjs": "_karma",
    "karma.conf.coffee": "_karma",
    "readme.md": "_info",
    "readme.txt": "_info",
    readme: "_info",
    "changelog.md": "_clock",
    "changelog.txt": "_clock",
    changelog: "_clock",
    "changes.md": "_clock",
    "changes.txt": "_clock",
    changes: "_clock",
    "version.md": "_clock",
    "version.txt": "_clock",
    version: "_clock",
    mvnw: "_maven",
    "pom.xml": "_maven",
    "tsconfig.json": "_tsconfig",
    "vite.config.js": "_vite",
    "vite.config.ts": "_vite",
    "vite.config.mjs": "_vite",
    "vite.config.mts": "_vite",
    "vite.config.cjs": "_vite",
    "vite.config.cts": "_vite",
    "swagger.json": "_json_1",
    "swagger.yml": "_json_1",
    "swagger.yaml": "_json_1",
    "mime.types": "_config",
    jenkinsfile: "_jenkins",
    "babel.config.js": "_babel",
    "babel.config.json": "_babel",
    "babel.config.cjs": "_babel",
    build: "_bazel",
    "build.bazel": "_bazel",
    workspace: "_bazel",
    "workspace.bazel": "_bazel",
    "bower.json": "_bower",
    "docker-healthcheck": "_docker_2",
    "eslint.config.js": "_eslint",
    "firebase.json": "_firebase",
    geckodriver: "_firefox",
    "gruntfile.js": "_grunt",
    "gruntfile.babel.js": "_grunt",
    "gruntfile.coffee": "_grunt",
    gulpfile: "_gulp",
    "gulpfile.js": "_gulp",
    "ionic.config.json": "_ionic",
    "ionic.project": "_ionic",
    "platformio.ini": "_platformio",
    "rollup.config.js": "_rollup",
    "sass-lint.yml": "_sass",
    "stylelint.config.js": "_stylelint",
    "stylelint.config.cjs": "_stylelint",
    "stylelint.config.mjs": "_stylelint",
    "yarn.clean": "_yarn",
    "yarn.lock": "_yarn",
    "webpack.config.js": "_webpack",
    "webpack.config.cjs": "_webpack",
    "webpack.config.mjs": "_webpack",
    "webpack.config.ts": "_webpack",
    "webpack.config.build.js": "_webpack",
    "webpack.config.build.cjs": "_webpack",
    "webpack.config.build.mjs": "_webpack",
    "webpack.config.build.ts": "_webpack",
    "webpack.common.js": "_webpack",
    "webpack.common.cjs": "_webpack",
    "webpack.common.mjs": "_webpack",
    "webpack.common.ts": "_webpack",
    "webpack.dev.js": "_webpack",
    "webpack.dev.cjs": "_webpack",
    "webpack.dev.mjs": "_webpack",
    "webpack.dev.ts": "_webpack",
    "webpack.prod.js": "_webpack",
    "webpack.prod.cjs": "_webpack",
    "webpack.prod.mjs": "_webpack",
    "webpack.prod.ts": "_webpack",
    license: "_license",
    licence: "_license",
    "license.txt": "_license",
    "licence.txt": "_license",
    "license.md": "_license",
    "licence.md": "_license",
    copying: "_license",
    "copying.txt": "_license",
    "copying.md": "_license",
    compiling: "_license_1",
    "compiling.txt": "_license_1",
    "compiling.md": "_license_1",
    contributing: "_license_2",
    "contributing.txt": "_license_2",
    "contributing.md": "_license_2",
    qmakefile: "_makefile_1",
    omakefile: "_makefile_2",
    "cmakelists.txt": "_makefile_3",
    procfile: "_heroku",
    todo: "_todo",
    "todo.txt": "_todo",
    "todo.md": "_todo",
    "npm-debug.log": "_npm_ignored"
  },
  languageIds: {
    bat: "_windows",
    clojure: "_clojure",
    coffeescript: "_coffee",
    jsonc: "_json",
    json: "_json",
    c: "_c",
    cpp: "_cpp",
    "cuda-cpp": "_cu",
    csharp: "_c-sharp",
    css: "_css",
    dart: "_dart",
    dockerfile: "_docker",
    ignore: "_git",
    fsharp: "_f-sharp",
    "git-commit": "_git",
    go: "_go2",
    groovy: "_grails",
    handlebars: "_mustache",
    html: "_html_3",
    properties: "_config",
    java: "_java",
    javascriptreact: "_react",
    javascript: "_javascript",
    julia: "_julia",
    tex: "_tex_1",
    latex: "_tex",
    less: "_less",
    lua: "_lua",
    makefile: "_makefile",
    markdown: "_markdown",
    "objective-c": "_c_2",
    "objective-cpp": "_cpp_2",
    perl: "_perl",
    php: "_php",
    powershell: "_powershell",
    jade: "_pug",
    python: "_python",
    r: "_R",
    razor: "_html",
    ruby: "_ruby",
    rust: "_rust",
    scss: "_sass",
    "search-result": "_code-search",
    shellscript: "_shell",
    sql: "_db",
    swift: "_swift",
    typescript: "_typescript",
    typescriptreact: "_react",
    xml: "_xml",
    dockercompose: "_docker_3",
    yaml: "_yml",
    argdown: "_argdown",
    bicep: "_bicep",
    elixir: "_elixir",
    elm: "_elm",
    erb: "_html_erb",
    "github-issues": "_github",
    gradle: "_gradle",
    godot: "_godot",
    haml: "_haml",
    haskell: "_haskell",
    haxe: "_haxe",
    jinja: "_jinja",
    kotlin: "_kotlin",
    mustache: "_mustache",
    nunjucks: "_nunjucks",
    ocaml: "_ocaml",
    rescript: "_rescript",
    sass: "_sass",
    stylus: "_stylus",
    terraform: "_terraform",
    todo: "_todo",
    vala: "_vala",
    vue: "_vue",
    jsonl: "_json",
    postcss: "_css",
    "django-html": "_html_3",
    blade: "_php"
  },
  light: {
    file: "_default_light",
    fileExtensions: {
      bsl: "_bsl_light",
      mdo: "_mdo_light",
      cls: "_salesforce_light",
      apex: "_salesforce_light",
      asm: "_asm_light",
      s: "_asm_light",
      bicep: "_bicep_light",
      bzl: "_bazel_light",
      bazel: "_bazel_light",
      build: "_bazel_light",
      workspace: "_bazel_light",
      bazelignore: "_bazel_light",
      bazelversion: "_bazel_light",
      h: "_c_1_light",
      aspx: "_html_light",
      ascx: "_html_1_light",
      asax: "_html_2_light",
      master: "_html_2_light",
      hh: "_cpp_1_light",
      hpp: "_cpp_1_light",
      hxx: "_cpp_1_light",
      "h++": "_cpp_1_light",
      edn: "_clojure_1_light",
      cfc: "_coldfusion_light",
      cfm: "_coldfusion_light",
      litcoffee: "_coffee_light",
      config: "_config_light",
      cr: "_crystal_light",
      ecr: "_crystal_embedded_light",
      slang: "_crystal_embedded_light",
      cson: "_json_light",
      "css.map": "_css_light",
      sss: "_css_light",
      csv: "_csv_light",
      xls: "_xls_light",
      xlsx: "_xls_light",
      cuh: "_cu_1_light",
      hu: "_cu_1_light",
      cake: "_cake_light",
      ctp: "_cake_php_light",
      d: "_d_light",
      doc: "_word_light",
      docx: "_word_light",
      ejs: "_ejs_light",
      ex: "_elixir_light",
      exs: "_elixir_script_light",
      elm: "_elm_light",
      ico: "_favicon_light",
      gitconfig: "_git_light",
      gitkeep: "_git_light",
      gitattributes: "_git_light",
      gitmodules: "_git_light",
      slide: "_go_light",
      article: "_go_light",
      gd: "_godot_light",
      godot: "_godot_1_light",
      tres: "_godot_2_light",
      tscn: "_godot_3_light",
      gradle: "_gradle_light",
      gsp: "_grails_light",
      gql: "_graphql_light",
      graphql: "_graphql_light",
      graphqls: "_graphql_light",
      hack: "_hacklang_light",
      haml: "_haml_light",
      hs: "_haskell_light",
      lhs: "_haskell_light",
      hx: "_haxe_light",
      hxs: "_haxe_1_light",
      hxp: "_haxe_2_light",
      hxml: "_haxe_3_light",
      jade: "_jade_light",
      class: "_java_1_light",
      classpath: "_java_light",
      "js.map": "_javascript_light",
      "cjs.map": "_javascript_light",
      "mjs.map": "_javascript_light",
      "spec.js": "_javascript_1_light",
      "spec.cjs": "_javascript_1_light",
      "spec.mjs": "_javascript_1_light",
      "test.js": "_javascript_1_light",
      "test.cjs": "_javascript_1_light",
      "test.mjs": "_javascript_1_light",
      es: "_javascript_light",
      es5: "_javascript_light",
      es7: "_javascript_light",
      jinja: "_jinja_light",
      jinja2: "_jinja_light",
      kt: "_kotlin_light",
      kts: "_kotlin_light",
      liquid: "_liquid_light",
      ls: "_livescript_light",
      argdown: "_argdown_light",
      ad: "_argdown_light",
      mustache: "_mustache_light",
      stache: "_mustache_light",
      nim: "_nim_light",
      nims: "_nim_light",
      "github-issues": "_github_light",
      ipynb: "_notebook_light",
      njk: "_nunjucks_light",
      nunjucks: "_nunjucks_light",
      nunjs: "_nunjucks_light",
      nunj: "_nunjucks_light",
      njs: "_nunjucks_light",
      nj: "_nunjucks_light",
      "npm-debug.log": "_npm_light",
      npmignore: "_npm_1_light",
      npmrc: "_npm_1_light",
      ml: "_ocaml_light",
      mli: "_ocaml_light",
      cmx: "_ocaml_light",
      cmxa: "_ocaml_light",
      odata: "_odata_light",
      "php.inc": "_php_light",
      pipeline: "_pipeline_light",
      pddl: "_pddl_light",
      plan: "_plan_light",
      happenings: "_happenings_light",
      prisma: "_prisma_light",
      pp: "_puppet_light",
      epp: "_puppet_light",
      purs: "_purescript_light",
      "spec.jsx": "_react_1_light",
      "test.jsx": "_react_1_light",
      cjsx: "_react_light",
      "spec.tsx": "_react_1_light",
      "test.tsx": "_react_1_light",
      re: "_reasonml_light",
      res: "_rescript_light",
      resi: "_rescript_1_light",
      r: "_R_light",
      rmd: "_R_light",
      erb: "_html_erb_light",
      "erb.html": "_html_erb_light",
      "html.erb": "_html_erb_light",
      sass: "_sass_light",
      springbeans: "_spring_light",
      slim: "_slim_light",
      "smarty.tpl": "_smarty_light",
      tpl: "_smarty_light",
      sbt: "_sbt_light",
      scala: "_scala_light",
      sol: "_ethereum_light",
      styl: "_stylus_light",
      svelte: "_svelte_light",
      soql: "_db_1_light",
      tf: "_terraform_light",
      "tf.json": "_terraform_light",
      tfvars: "_terraform_light",
      "tfvars.json": "_terraform_light",
      dtx: "_tex_2_light",
      ins: "_tex_3_light",
      toml: "_config_light",
      twig: "_twig_light",
      "spec.ts": "_typescript_1_light",
      "test.ts": "_typescript_1_light",
      vala: "_vala_light",
      vapi: "_vala_light",
      component: "_html_3_light",
      vue: "_vue_light",
      wasm: "_wasm_light",
      wat: "_wat_light",
      pro: "_prolog_light",
      zig: "_zig_light",
      jar: "_zip_light",
      zip: "_zip_1_light",
      wgt: "_wgt_light",
      ai: "_illustrator_light",
      psd: "_photoshop_light",
      pdf: "_pdf_light",
      eot: "_font_light",
      ttf: "_font_light",
      woff: "_font_light",
      woff2: "_font_light",
      otf: "_font_light",
      avif: "_image_light",
      gif: "_image_light",
      jpg: "_image_light",
      jpeg: "_image_light",
      png: "_image_light",
      pxm: "_image_light",
      svg: "_svg_light",
      svgx: "_image_light",
      tiff: "_image_light",
      webp: "_image_light",
      "sublime-project": "_sublime_light",
      "sublime-workspace": "_sublime_light",
      mov: "_video_light",
      ogv: "_video_light",
      webm: "_video_light",
      avi: "_video_light",
      mpg: "_video_light",
      mp4: "_video_light",
      mp3: "_audio_light",
      ogg: "_audio_light",
      wav: "_audio_light",
      flac: "_audio_light",
      "3ds": "_svg_1_light",
      "3dm": "_svg_1_light",
      stl: "_svg_1_light",
      obj: "_svg_1_light",
      dae: "_svg_1_light",
      babelrc: "_babel_light",
      "babelrc.js": "_babel_light",
      "babelrc.cjs": "_babel_light",
      bazelrc: "_bazel_1_light",
      bowerrc: "_bower_light",
      dockerignore: "_docker_1_light",
      "codeclimate.yml": "_code-climate_light",
      eslintrc: "_eslint_light",
      "eslintrc.js": "_eslint_light",
      "eslintrc.cjs": "_eslint_light",
      "eslintrc.yaml": "_eslint_light",
      "eslintrc.yml": "_eslint_light",
      "eslintrc.json": "_eslint_light",
      eslintignore: "_eslint_1_light",
      firebaserc: "_firebase_light",
      "gitlab-ci.yml": "_gitlab_light",
      jshintrc: "_javascript_2_light",
      jscsrc: "_javascript_2_light",
      stylelintrc: "_stylelint_light",
      "stylelintrc.json": "_stylelint_light",
      "stylelintrc.yaml": "_stylelint_light",
      "stylelintrc.yml": "_stylelint_light",
      "stylelintrc.js": "_stylelint_light",
      stylelintignore: "_stylelint_1_light",
      direnv: "_config_light",
      env: "_config_light",
      static: "_config_light",
      slugignore: "_config_light",
      tmp: "_clock_1_light",
      htaccess: "_config_light",
      key: "_lock_light",
      cert: "_lock_light",
      cer: "_lock_light",
      crt: "_lock_light",
      pem: "_lock_light",
      ds_store: "_ignored_light"
    },
    languageIds: {
      bat: "_windows_light",
      clojure: "_clojure_light",
      coffeescript: "_coffee_light",
      jsonc: "_json_light",
      json: "_json_light",
      c: "_c_light",
      cpp: "_cpp_light",
      "cuda-cpp": "_cu_light",
      csharp: "_c-sharp_light",
      css: "_css_light",
      dart: "_dart_light",
      dockerfile: "_docker_light",
      ignore: "_git_light",
      fsharp: "_f-sharp_light",
      "git-commit": "_git_light",
      go: "_go2_light",
      groovy: "_grails_light",
      handlebars: "_mustache_light",
      html: "_html_3_light",
      properties: "_config_light",
      java: "_java_light",
      javascriptreact: "_react_light",
      javascript: "_javascript_light",
      julia: "_julia_light",
      tex: "_tex_1_light",
      latex: "_tex_light",
      less: "_less_light",
      lua: "_lua_light",
      makefile: "_makefile_light",
      markdown: "_markdown_light",
      "objective-c": "_c_2_light",
      "objective-cpp": "_cpp_2_light",
      perl: "_perl_light",
      php: "_php_light",
      powershell: "_powershell_light",
      jade: "_pug_light",
      python: "_python_light",
      r: "_R_light",
      razor: "_html_light",
      ruby: "_ruby_light",
      rust: "_rust_light",
      scss: "_sass_light",
      "search-result": "_code-search_light",
      shellscript: "_shell_light",
      sql: "_db_light",
      swift: "_swift_light",
      typescript: "_typescript_light",
      typescriptreact: "_react_light",
      xml: "_xml_light",
      dockercompose: "_docker_3_light",
      yaml: "_yml_light",
      argdown: "_argdown_light",
      bicep: "_bicep_light",
      elixir: "_elixir_light",
      elm: "_elm_light",
      erb: "_html_erb_light",
      "github-issues": "_github_light",
      gradle: "_gradle_light",
      godot: "_godot_light",
      haml: "_haml_light",
      haskell: "_haskell_light",
      haxe: "_haxe_light",
      jinja: "_jinja_light",
      kotlin: "_kotlin_light",
      mustache: "_mustache_light",
      nunjucks: "_nunjucks_light",
      ocaml: "_ocaml_light",
      rescript: "_rescript_light",
      sass: "_sass_light",
      stylus: "_stylus_light",
      terraform: "_terraform_light",
      vala: "_vala_light",
      vue: "_vue_light",
      jsonl: "_json_light",
      postcss: "_css_light",
      "django-html": "_html_3_light",
      blade: "_php_light"
    },
    fileNames: {
      mix: "_hex_light",
      "karma.conf.js": "_karma_light",
      "karma.conf.cjs": "_karma_light",
      "karma.conf.mjs": "_karma_light",
      "karma.conf.coffee": "_karma_light",
      "readme.md": "_info_light",
      "readme.txt": "_info_light",
      readme: "_info_light",
      "changelog.md": "_clock_light",
      "changelog.txt": "_clock_light",
      changelog: "_clock_light",
      "changes.md": "_clock_light",
      "changes.txt": "_clock_light",
      changes: "_clock_light",
      "version.md": "_clock_light",
      "version.txt": "_clock_light",
      version: "_clock_light",
      mvnw: "_maven_light",
      "pom.xml": "_maven_light",
      "tsconfig.json": "_tsconfig_light",
      "vite.config.js": "_vite_light",
      "vite.config.ts": "_vite_light",
      "vite.config.mjs": "_vite_light",
      "vite.config.mts": "_vite_light",
      "vite.config.cjs": "_vite_light",
      "vite.config.cts": "_vite_light",
      "swagger.json": "_json_1_light",
      "swagger.yml": "_json_1_light",
      "swagger.yaml": "_json_1_light",
      "mime.types": "_config_light",
      jenkinsfile: "_jenkins_light",
      "babel.config.js": "_babel_light",
      "babel.config.json": "_babel_light",
      "babel.config.cjs": "_babel_light",
      build: "_bazel_light",
      "build.bazel": "_bazel_light",
      workspace: "_bazel_light",
      "workspace.bazel": "_bazel_light",
      "bower.json": "_bower_light",
      "docker-healthcheck": "_docker_2_light",
      "eslint.config.js": "_eslint_light",
      "firebase.json": "_firebase_light",
      geckodriver: "_firefox_light",
      "gruntfile.js": "_grunt_light",
      "gruntfile.babel.js": "_grunt_light",
      "gruntfile.coffee": "_grunt_light",
      gulpfile: "_gulp_light",
      "gulpfile.js": "_gulp_light",
      "ionic.config.json": "_ionic_light",
      "ionic.project": "_ionic_light",
      "platformio.ini": "_platformio_light",
      "rollup.config.js": "_rollup_light",
      "sass-lint.yml": "_sass_light",
      "stylelint.config.js": "_stylelint_light",
      "stylelint.config.cjs": "_stylelint_light",
      "stylelint.config.mjs": "_stylelint_light",
      "yarn.clean": "_yarn_light",
      "yarn.lock": "_yarn_light",
      "webpack.config.js": "_webpack_light",
      "webpack.config.cjs": "_webpack_light",
      "webpack.config.mjs": "_webpack_light",
      "webpack.config.ts": "_webpack_light",
      "webpack.config.build.js": "_webpack_light",
      "webpack.config.build.cjs": "_webpack_light",
      "webpack.config.build.mjs": "_webpack_light",
      "webpack.config.build.ts": "_webpack_light",
      "webpack.common.js": "_webpack_light",
      "webpack.common.cjs": "_webpack_light",
      "webpack.common.mjs": "_webpack_light",
      "webpack.common.ts": "_webpack_light",
      "webpack.dev.js": "_webpack_light",
      "webpack.dev.cjs": "_webpack_light",
      "webpack.dev.mjs": "_webpack_light",
      "webpack.dev.ts": "_webpack_light",
      "webpack.prod.js": "_webpack_light",
      "webpack.prod.cjs": "_webpack_light",
      "webpack.prod.mjs": "_webpack_light",
      "webpack.prod.ts": "_webpack_light",
      license: "_license_light",
      licence: "_license_light",
      "license.txt": "_license_light",
      "licence.txt": "_license_light",
      "license.md": "_license_light",
      "licence.md": "_license_light",
      copying: "_license_light",
      "copying.txt": "_license_light",
      "copying.md": "_license_light",
      compiling: "_license_1_light",
      "compiling.txt": "_license_1_light",
      "compiling.md": "_license_1_light",
      contributing: "_license_2_light",
      "contributing.txt": "_license_2_light",
      "contributing.md": "_license_2_light",
      qmakefile: "_makefile_1_light",
      omakefile: "_makefile_2_light",
      "cmakelists.txt": "_makefile_3_light",
      procfile: "_heroku_light",
      "npm-debug.log": "_npm_ignored_light"
    }
  },
  version: "https://github.com/jesseweed/seti-ui/commit/1cac4f30f93cc898103c62dde41823a09b0d7b74"
};

// src/client/seti/seti.woff
var seti_default = "data:font/woff;base64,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";

// src/client/file-icons.ts
var EXT_LANGUAGE = {
  py: "python",
  pyw: "python",
  pyi: "python",
  pyx: "python",
  pxd: "python",
  md: "markdown",
  mdx: "markdown",
  markdown: "markdown",
  ts: "typescript",
  mts: "typescript",
  cts: "typescript",
  tsx: "typescriptreact",
  js: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  jsx: "javascriptreact",
  json: "json",
  jsonc: "jsonc",
  jsonl: "jsonl",
  html: "html",
  htm: "html",
  xhtml: "html",
  css: "css",
  scss: "scss",
  sass: "sass",
  less: "less",
  vue: "vue",
  svelte: "svelte",
  rs: "rust",
  go: "go",
  java: "java",
  kt: "kotlin",
  kts: "kotlin",
  rb: "ruby",
  erb: "erb",
  php: "php",
  c: "c",
  h: "c",
  cpp: "cpp",
  cc: "cpp",
  cxx: "cpp",
  hpp: "cpp",
  mm: "objective-cpp",
  m: "objective-c",
  cs: "csharp",
  fs: "fsharp",
  fsx: "fsharp",
  swift: "swift",
  dart: "dart",
  lua: "lua",
  r: "r",
  sh: "shellscript",
  bash: "shellscript",
  zsh: "shellscript",
  fish: "shellscript",
  ps1: "powershell",
  psm1: "powershell",
  bat: "bat",
  cmd: "bat",
  yml: "yaml",
  yaml: "yaml",
  xml: "xml",
  xsd: "xml",
  xsl: "xml",
  svg: "xml",
  sql: "sql",
  dockerfile: "dockerfile",
  tf: "terraform",
  graphql: "graphql",
  gql: "graphql",
  toml: "properties",
  ini: "properties",
  cfg: "properties",
  conf: "properties",
  gitignore: "ignore",
  gitattributes: "ignore",
  makefile: "makefile",
  mk: "makefile",
  cmake: "cmake",
  pl: "perl",
  pm: "perl",
  hs: "haskell",
  elm: "elm",
  clj: "clojure",
  cljs: "clojure",
  ex: "elixir",
  exs: "elixir",
  tex: "latex",
  latex: "latex",
  pug: "jade",
  jade: "jade",
  coffee: "coffeescript"
};
var EXT_ICON = {
  lock: "_lock",
  log: "_default",
  txt: "_default",
  text: "_default"
};
function glyphChar(fontCharacter) {
  const raw = String(fontCharacter || "");
  if (raw.length === 1) return raw;
  const hex = raw.replace(/^\\+u?/i, "");
  const code = Number.parseInt(hex, 16);
  return Number.isFinite(code) ? String.fromCodePoint(code) : "";
}
function iconTable(light) {
  return {
    names: light ? vs_seti_icon_theme_default.light?.fileNames : vs_seti_icon_theme_default.fileNames,
    exts: light ? vs_seti_icon_theme_default.light?.fileExtensions : vs_seti_icon_theme_default.fileExtensions,
    langs: light ? vs_seti_icon_theme_default.light?.languageIds : vs_seti_icon_theme_default.languageIds,
    fallback: light ? vs_seti_icon_theme_default.light?.file || "_default_light" : vs_seti_icon_theme_default.file || "_default"
  };
}
function lookupId(name2, light) {
  const lower = String(name2 || "").toLowerCase();
  const table = iconTable(light);
  if (table.names?.[lower]) return table.names[lower];
  const parts = lower.split(".");
  for (let index = 1; index < parts.length; index += 1) {
    const ext = parts.slice(index).join(".");
    if (table.exts?.[ext]) return table.exts[ext];
  }
  const last = parts.length > 1 ? parts.at(-1) : "";
  const language = EXT_LANGUAGE[last];
  if (language && table.langs?.[language]) return table.langs[language];
  if (last && table.langs?.[last]) return table.langs[last];
  if (last && EXT_ICON[last]) return EXT_ICON[last];
  return table.fallback;
}
function setiFontFaceCss() {
  return `@font-face{font-family:"wf-seti";src:url(${JSON.stringify(seti_default)}) format("woff");font-weight:normal;font-style:normal;font-display:block;}`;
}
function setiFileIcon(name2, light = false) {
  const id = lookupId(name2, light);
  const def = vs_seti_icon_theme_default.iconDefinitions?.[id] || vs_seti_icon_theme_default.iconDefinitions?._default;
  return {
    char: glyphChar(def?.fontCharacter),
    color: def?.fontColor || "#d4d7d6"
  };
}
function folderIconSvg(open = false) {
  if (open) {
    return '<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#dcb67a" d="M1.5 4h5l1.2 1.2H14.5c.5 0 1 .4 1 1v6.3c0 .6-.5 1-1 1h-13c-.5 0-1-.4-1-1V5c0-.6.5-1 1-1z"/><path fill="#c09553" d="M1 6.2h14v6.3c0 .4-.4.8-.9.8H1.9c-.5 0-.9-.4-.9-.8V6.2z"/></svg>';
  }
  return '<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#dcb67a" d="M1.5 3.8h4.4l1.3 1.4H14.5c.5 0 1 .4 1 1v6.5c0 .6-.5 1-1 1h-13c-.5 0-1-.4-1-1V4.8c0-.6.5-1 1-1z"/></svg>';
}

// src/client/prefs.ts
var KEY = "dsh-workspace-files-prefs";
var HARNESS_DARK_ATTR = "data-ds-dark-theme";
var DEFAULTS = { openWith: "system", theme: "dark", editorWidth: null };
function harnessIsLight() {
  if (typeof document === "undefined") return false;
  return !document.body?.hasAttribute(HARNESS_DARK_ATTR);
}
function resolveTheme(theme) {
  if (theme === "light") return "light";
  if (theme === "system") return harnessIsLight() ? "light" : "dark";
  return "dark";
}
function watchHarnessTheme(onChange) {
  if (typeof document === "undefined" || !document.body) return () => {
  };
  const observer = new MutationObserver(onChange);
  observer.observe(document.body, { attributes: true, attributeFilter: [HARNESS_DARK_ATTR] });
  return () => observer.disconnect();
}
function getPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
    return {
      openWith: raw.openWith === "canvas" ? "canvas" : "system",
      theme: raw.theme === "light" || raw.theme === "system" ? raw.theme : "dark",
      editorWidth: typeof raw.editorWidth === "number" && raw.editorWidth > 0 ? raw.editorWidth : null
    };
  } catch {
    return { ...DEFAULTS };
  }
}
function setPrefs(partial) {
  const next = { ...getPrefs(), ...partial };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

// src/client/settings-page.ts
var import_react = __toESM(require("react"), 1);
function FileSettingsPage({ onBack, onChange }) {
  const [prefs2, setLocal] = (0, import_react.useState)(getPrefs());
  function apply2(partial) {
    const next = setPrefs(partial);
    setLocal(next);
    onChange?.(next);
  }
  return import_react.default.createElement(
    "div",
    { className: "wf-settings" },
    import_react.default.createElement(
      "div",
      { className: "wf-toolbar" },
      onBack ? import_react.default.createElement("button", {
        type: "button",
        className: "wf-icon-btn",
        title: "\u8FD4\u56DE",
        onClick: onBack
      }, "\u2190") : null,
      import_react.default.createElement("span", { className: "wf-toolbar-title" }, "\u6587\u4EF6\u6811\u8BBE\u7F6E")
    ),
    import_react.default.createElement(
      "div",
      { className: "wf-settings-body" },
      import_react.default.createElement("h3", { className: "wf-settings-heading" }, "\u9ED8\u8BA4\u6253\u5F00\u65B9\u5F0F"),
      import_react.default.createElement("p", { className: "wf-settings-desc" }, "\u667A\u80FD\u4F53\u4EA7\u51FA\u7684\u6587\u4EF6\u8DEF\u5F84\u6216\u300C\u4EA7\u7269\u300D\u88AB\u70B9\u51FB\u65F6\uFF0C\u7528\u54EA\u79CD\u65B9\u5F0F\u6253\u5F00\u3002"),
      option("\u4F7F\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u8F6F\u4EF6\u6253\u5F00", prefs2.openWith === "system", () => apply2({ openWith: "system" })),
      option("\u5728\u5DE5\u4F5C\u533A\u753B\u677F\u4E2D\u6253\u5F00", prefs2.openWith === "canvas", () => apply2({ openWith: "canvas" })),
      import_react.default.createElement("h3", { className: "wf-settings-heading" }, "\u7F16\u8F91\u5668\u4E3B\u9898"),
      option("\u8DDF\u968FHarness", prefs2.theme === "system", () => apply2({ theme: "system" })),
      option("\u6DF1\u8272", prefs2.theme === "dark", () => apply2({ theme: "dark" })),
      option("\u6D45\u8272", prefs2.theme === "light", () => apply2({ theme: "light" })),
      import_react.default.createElement(PhonePairPanel, null)
    )
  );
}
function PhonePairPanel() {
  const [info, setInfo] = (0, import_react.useState)(null);
  const [error, setError] = (0, import_react.useState)("");
  const load = () => {
    fetch("/dsh-files/approve").then((res) => res.ok ? res.json() : Promise.reject(new Error("\u65E0\u6CD5\u8BFB\u53D6\u914D\u5BF9\u4FE1\u606F"))).then((data) => {
      setInfo(data);
      setError("");
    }).catch((err) => setError(err instanceof Error ? err.message : "\u914D\u5BF9\u670D\u52A1\u672A\u542F\u52A8"));
  };
  (0, import_react.useEffect)(() => {
    load();
  }, []);
  const url = info?.urls?.[0] || (info?.port ? `http://127.0.0.1:${info.port}` : "");
  const payload = url && info?.token ? `dshapprove:${url}#${info.token}` : "";
  const qr = payload ? `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(payload)}` : "";
  return import_react.default.createElement(
    import_react.default.Fragment,
    null,
    import_react.default.createElement("h3", { className: "wf-settings-heading" }, "\u624B\u673A\u6279\u51C6"),
    import_react.default.createElement("p", { className: "wf-settings-desc" }, "\u540C\u4E00\u5C40\u57DF\u7F51\u5185\u7684\u72EC\u7ACB\u5B89\u5353\u5C0F\u5E94\u7528\u53EF\u63A5\u6536\u547D\u4EE4\u6279\u51C6\u901A\u77E5\u3002\u6253\u5F00\u300CDSH \u6279\u51C6\u300D\u540E\u586B\u5165\u5730\u5740\u4E0E\u914D\u5BF9\u5BC6\u94A5\uFF0C\u6216\u626B\u63CF\u4E0B\u65B9\u4E8C\u7EF4\u7801\u3002"),
    error ? import_react.default.createElement("p", { className: "wf-error" }, error) : null,
    info ? import_react.default.createElement(
      "div",
      { className: "wf-pair-card" },
      row("\u5730\u5740", url, url),
      row("\u5BC6\u94A5", info.token, info.token),
      qr ? import_react.default.createElement("img", { className: "wf-pair-qr", src: qr, alt: "\u624B\u673A\u914D\u5BF9\u4E8C\u7EF4\u7801" }) : null
    ) : null,
    import_react.default.createElement("button", { type: "button", className: "wf-choice", onClick: load }, "\u5237\u65B0\u914D\u5BF9\u4FE1\u606F")
  );
}
function row(label, value, copyText) {
  return import_react.default.createElement(
    "div",
    { className: "wf-pair-row" },
    import_react.default.createElement("span", { className: "wf-pair-label" }, label),
    import_react.default.createElement("span", { className: "wf-pair-value", title: value }, value || "\u2014"),
    copyText ? import_react.default.createElement("button", {
      type: "button",
      className: "wf-pair-copy",
      onClick: () => navigator.clipboard?.writeText(copyText)
    }, "\u590D\u5236") : null
  );
}
function option(label, checked, onSelect) {
  return import_react.default.createElement(
    "button",
    {
      type: "button",
      className: `wf-choice${checked ? " is-on" : ""}`,
      onClick: onSelect
    },
    import_react.default.createElement("span", { className: `wf-radio${checked ? " is-on" : ""}` }),
    import_react.default.createElement("span", null, label)
  );
}

// src/client/composer-ui.ts
var import_react2 = __toESM(require("react"), 1);

// src/client/reference-codec.ts
var CHIP_SOURCE = "workspace-files";
var refs = /* @__PURE__ */ new Map();
var seq = 0;
var sourceReady = false;
function markReferenceSourceReady(value) {
  sourceReady = Boolean(value);
  return () => {
    sourceReady = false;
  };
}
function isReferenceSourceReady() {
  return sourceReady;
}
function rememberReference(text, meta = {}) {
  const body = String(text || "");
  if (!body) return "";
  seq += 1;
  const ref = `wf${seq}`;
  refs.set(ref, {
    text: body,
    kind: String(meta.kind || "file"),
    label: String(meta.label || body),
    path: String(meta.path || ""),
    lines: String(meta.lines || ""),
    preview: String(meta.preview || ""),
    abs: String(meta.abs || "")
  });
  return ref;
}
function referenceOf(ref) {
  return refs.get(String(ref || "")) || null;
}
function textOf(ref) {
  return referenceOf(ref)?.text || "";
}
function referenceCodec() {
  return {
    clipboardText: (ref) => textOf(ref),
    serialize: async (ref) => textOf(ref)
  };
}
function referenceSource(handlers = {}) {
  const openReference = typeof handlers.openReference === "function" ? handlers.openReference : null;
  return {
    trigger: "@",
    name: CHIP_SOURCE,
    order: 90,
    showGroupTitle: false,
    candidates: async () => [],
    onPick: () => void 0,
    ...openReference ? { openReference } : {},
    codec: referenceCodec()
  };
}

// src/client/composer.ts
var FILE_MIME = "application/x-codereader-file";
var REPLY_ORIGIN = "AI\u56DE\u590D";
var bridges = /* @__PURE__ */ new Map();
var latestBridge = null;
var pluginCtx = null;
function bindPluginCtx(ctx) {
  pluginCtx = ctx;
  return () => {
    if (pluginCtx === ctx) pluginCtx = null;
  };
}
function bindComposerBridge(next) {
  const candidate = next && typeof next.setDraft === "function" ? next : null;
  if (!candidate) {
    latestBridge = null;
    return () => {
    };
  }
  const id = String(candidate.sessionId || "");
  bridges.set(id, candidate);
  latestBridge = candidate;
  return () => {
    if (bridges.get(id) === candidate) bridges.delete(id);
    if (latestBridge === candidate) latestBridge = null;
  };
}
function activeBridge() {
  const current = currentSessionId();
  if (current && bridges.has(current)) return bridges.get(current);
  return latestBridge;
}
function currentSessionId() {
  try {
    return pluginCtx?.get?.("sessions")?.list?.getSnapshot?.()?.current || "";
  } catch {
    return "";
  }
}
function fileTag(path) {
  const rel = String(path || "").replace(/\\/g, "/").replace(/^\.\//, "");
  return rel ? `<file>${rel}</file>` : "";
}
function selectionInfo(tab, text, start, end) {
  const body = String(text || "").replace(/\s+$/, "");
  if (!body || !tab) return null;
  const fromOff = Math.min(Number(start) || 0, Number(end) || 0);
  const before = String(tab.content || "").slice(0, fromOff);
  const from = (before.match(/\n/g)?.length ?? 0) + 1;
  const to = from + (body.match(/\n/g)?.length ?? 0);
  return {
    body,
    lines: from === to ? `L${from}` : `L${from}-L${to}`,
    path: String(tab.path || "").replace(/"/g, "")
  };
}
function selectionTag(info) {
  return `<sel file="${info.path}" lines="${info.lines}">
${info.body}
</sel>`;
}
function parseMentions(draft) {
  const text = String(draft || "");
  const found = [];
  const seen = /* @__PURE__ */ new Set();
  const fileRe = /<file>([^<]+)<\/file>/g;
  let match;
  while ((match = fileRe.exec(text)) !== null) {
    const path = match[1].trim();
    if (!path || seen.has(`file:${path}`)) continue;
    seen.add(`file:${path}`);
    found.push({
      kind: "file",
      id: `file:${path}`,
      path,
      name: path.split("/").filter(Boolean).pop() || path,
      preview: path,
      start: match.index,
      end: match.index + match[0].length
    });
  }
  const selRe = /<sel\s+file="([^"]*)"\s+lines="([^"]*)">([\s\S]*?)<\/sel>/g;
  while ((match = selRe.exec(text)) !== null) {
    const path = match[1];
    const lines = match[2];
    const body = String(match[3] || "").replace(/^\n/, "").replace(/\n$/, "");
    found.push({
      kind: "quote",
      id: `sel:${path}:${lines}:${match.index}`,
      path,
      name: path.split("/").filter(Boolean).pop() || path,
      lines,
      preview: body,
      start: match.index,
      end: match.index + match[0].length
    });
  }
  const atRe = /(^|\s)@([^\s@<]+)/g;
  while ((match = atRe.exec(text)) !== null) {
    const path = match[2];
    if (!path || seen.has(`file:${path}`)) continue;
    seen.add(`file:${path}`);
    found.push({
      kind: "file",
      id: `file:${path}`,
      path,
      name: path.split("/").filter(Boolean).pop() || path,
      preview: path,
      start: match.index + (match[1]?.length ?? 0),
      end: match.index + match[0].length
    });
  }
  return found;
}
function composerTextarea() {
  return document.querySelector("[data-composer-card] textarea") || document.querySelector("[data-composer-seat] textarea");
}
function composerCard() {
  return document.querySelector("[data-composer-card]") || document.querySelector("[data-composer-seat]");
}
function readDraft() {
  try {
    return String(activeBridge()?.readDraft?.() ?? "");
  } catch {
    return "";
  }
}
function readOccurrences() {
  try {
    const list = activeBridge()?.readOccurrences?.();
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}
function flatTags(draft) {
  const occurrences = readOccurrences();
  return parseMentions(draft).filter((mark) => !occurrences.some((occ) => mark.start < occ.offset + occ.length && occ.offset < mark.end));
}
function writeDraft(next) {
  const text = String(next || "");
  const current = activeBridge();
  if (typeof current?.setDraft !== "function") return false;
  current.setDraft(text);
  return true;
}
function joinDraft(current, piece) {
  const text = String(current || "");
  const add = String(piece || "");
  if (!add) return text;
  if (!text) return add;
  const gap = /\s$/.test(text) ? "" : add.startsWith("\n") ? "" : " ";
  return `${text}${gap}${add}`;
}
function currentSessionCtx() {
  const id = activeBridge()?.sessionId;
  if (!id) return void 0;
  return pluginCtx?.get?.("sessions")?.scope?.(id);
}
function referenceMeta(reference, tag) {
  return {
    kind: String(reference.kind || "file"),
    label: String(reference.label || tag),
    path: String(reference.path || ""),
    lines: String(reference.lines || ""),
    preview: String(reference.preview || ""),
    abs: String(reference.abs || "")
  };
}
function dispatchChip(sessionCtx, span, ref, reference, tag) {
  return sessionCtx.bail(sessionCtx, "slash/input-insert-reference", {
    reference: {
      source: CHIP_SOURCE,
      ref,
      label: String(reference.label || tag),
      appearance: reference.appearance || "file",
      clipboardText: tag
    },
    span
  }) === true;
}
function insertReferenceChip(reference) {
  const tag = String(reference?.tag || "");
  if (!tag) return false;
  if (!isReferenceSourceReady()) return false;
  const sessionCtx = currentSessionCtx();
  const current = activeBridge();
  if (!sessionCtx?.bail || typeof current?.captureInsertion !== "function") return false;
  let span;
  try {
    span = current.captureInsertion();
  } catch {
    return false;
  }
  if (!span) return false;
  const ref = rememberReference(tag, referenceMeta(reference, tag));
  if (!ref) return false;
  try {
    return dispatchChip(sessionCtx, span, ref, reference, tag);
  } catch {
    return false;
  }
}
function insertComposerReference(reference) {
  const tag = String(reference?.tag || "");
  if (!tag) return false;
  if (insertReferenceChip(reference)) return true;
  return insertComposerText(tag.endsWith("\n") ? tag : `${tag} `);
}
function insertComposerText(piece) {
  const add = String(piece || "");
  if (!add) return false;
  return writeDraft(joinDraft(readDraft(), add.endsWith("\n") ? add : `${add} `));
}
function insertFileMention(path) {
  const tag = fileTag(path);
  if (!tag) return false;
  const rel = String(path || "").replace(/\\/g, "/").replace(/\/$/, "");
  const name2 = rel.split("/").filter(Boolean).pop() || rel;
  const isDirectory = String(path || "").replace(/\\/g, "/").endsWith("/");
  return insertComposerReference({
    kind: "file",
    label: isDirectory ? `${name2}/` : name2,
    tag,
    path: rel,
    preview: rel,
    appearance: isDirectory ? "folder" : "file"
  });
}
function rechipComposerTags() {
  if (!isReferenceSourceReady()) return false;
  const sessionCtx = currentSessionCtx();
  const current = activeBridge();
  if (!sessionCtx?.bail || typeof current?.captureInsertion !== "function") return false;
  const draft = readDraft();
  if (!draft.includes("<") || readOccurrences().length > 0) return false;
  const marks = flatTags(draft);
  if (!marks.length) return false;
  let applied = 0;
  for (let index = marks.length - 1; index >= 0; index -= 1) {
    const mark = marks[index];
    const tag = draft.slice(mark.start, mark.end);
    if (!tag) continue;
    let rev;
    try {
      rev = current.captureInsertion()?.draftRev;
    } catch {
      break;
    }
    if (typeof rev !== "number") break;
    const reference = markReference(mark, tag);
    const ref = rememberReference(tag, referenceMeta(reference, tag));
    if (!ref) break;
    let ok = false;
    try {
      ok = dispatchChip(sessionCtx, { start: mark.start, end: mark.end, draftRev: rev }, ref, reference, tag);
    } catch {
      ok = false;
    }
    if (!ok) break;
    applied += 1;
  }
  return applied > 0;
}
function markReference(mark, tag) {
  if (mark.kind === "quote") {
    const reply = mark.path === REPLY_ORIGIN;
    const name2 = reply ? REPLY_ORIGIN : mark.name || mark.path;
    return {
      kind: reply ? "reply" : "canvas",
      label: `${name2} ${mark.lines}`.trim(),
      path: mark.path,
      lines: mark.lines,
      preview: mark.preview,
      tag,
      appearance: "file"
    };
  }
  const isDirectory = String(mark.path || "").endsWith("/");
  return {
    kind: "file",
    label: mark.name ? isDirectory ? `${mark.name}/` : mark.name : mark.path,
    path: mark.path,
    preview: mark.path,
    tag,
    appearance: isDirectory ? "folder" : "file"
  };
}
function detectAtQuery(text, caret) {
  const before = String(text || "").slice(0, Math.max(0, caret ?? 0));
  const match = before.match(/(^|[\s\n])@([^\s@<]*)$/);
  if (!match || match.index == null) return null;
  const prefix = match[1] || "";
  const start = match.index + prefix.length;
  return { start, query: match[2] || "", end: caret ?? before.length };
}
function replaceAtQueryWithFile(path) {
  const token = `${fileTag(path)} `;
  if (!token.trim()) return false;
  const area = composerTextarea();
  const current = readDraft();
  const caret = area?.selectionStart ?? current.length;
  const found = detectAtQuery(current, caret);
  if (!found) return insertFileMention(path);
  writeDraft(`${current.slice(0, found.start)}${token}${current.slice(found.end)}`);
  return true;
}
function insertSelectionMention(tab, text, start, end) {
  const from = Math.min(Number(start) || 0, Number(end) || 0);
  const to = Math.max(Number(start) || 0, Number(end) || 0);
  const info = selectionInfo(tab, text, from, to);
  if (!info) return false;
  const name2 = info.path.split("/").filter(Boolean).pop() || "\u9009\u4E2D";
  const root = String(tab.root || "").replace(/\\/g, "/").replace(/\/$/, "");
  return insertComposerReference({
    kind: "canvas",
    label: `${name2} ${info.lines}`,
    tag: selectionTag(info),
    path: info.path,
    lines: info.lines,
    preview: info.body,
    abs: root ? `${root}/${info.path}` : info.path,
    appearance: "file"
  });
}
function insertReplyQuote(text) {
  const body = String(text || "").replace(/\s+$/, "");
  if (!body.trim()) return false;
  const lines = body.split("\n").length;
  const range = lines > 1 ? `L1-L${lines}` : "L1";
  return insertComposerReference({
    kind: "reply",
    label: `${REPLY_ORIGIN} ${range}`,
    tag: `<sel file="${REPLY_ORIGIN}" lines="${range}">
${body}
</sel>`,
    path: REPLY_ORIGIN,
    lines: range,
    preview: body,
    appearance: "file"
  });
}
function fileDragPayload(file) {
  return {
    name: file.name,
    path: file.path,
    isDirectory: Boolean(file.isDirectory),
    root: file.root || ""
  };
}
function writeFileDrag(event, file) {
  const payload = fileDragPayload(file);
  const token = fileTag(payload.path);
  event.dataTransfer.effectAllowed = "copy";
  event.dataTransfer.setData(FILE_MIME, JSON.stringify(payload));
  event.dataTransfer.setData("text/plain", `${token} `);
}
function readFileDrag(event) {
  const raw = event.dataTransfer?.getData(FILE_MIME);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    return data?.path ? data : null;
  } catch {
    return null;
  }
}
function isFileDrag(event) {
  return Array.from(event.dataTransfer?.types || []).includes(FILE_MIME);
}
function overComposer(event) {
  const card = composerCard();
  return Boolean(card && (card === event.target || card.contains(event.target)));
}
function bindComposerDrop() {
  const onOver = (event) => {
    if (!isFileDrag(event) || !overComposer(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    composerCard()?.classList.add("wf-composer-drop");
  };
  const onLeave = (event) => {
    if (!isFileDrag(event)) return;
    const card = composerCard();
    if (!card) return;
    if (event.relatedTarget && card.contains(event.relatedTarget)) return;
    card.classList.remove("wf-composer-drop");
  };
  const onDrop = (event) => {
    const card = composerCard();
    card?.classList.remove("wf-composer-drop");
    if (!overComposer(event)) return;
    const file = readFileDrag(event);
    if (!file) return;
    event.preventDefault();
    event.stopPropagation();
    insertFileMention(file.path);
  };
  const opts = { capture: true };
  document.addEventListener("dragover", onOver, opts);
  document.addEventListener("dragleave", onLeave, opts);
  document.addEventListener("drop", onDrop, opts);
  return () => {
    document.removeEventListener("dragover", onOver, opts);
    document.removeEventListener("dragleave", onLeave, opts);
    document.removeEventListener("drop", onDrop, opts);
    composerCard()?.classList.remove("wf-composer-drop");
  };
}

// src/client/composer-ui.ts
function addCanvasSelectionToChat(tab, area) {
  if (!tab || !area) return false;
  const start = area.selectionStart ?? 0;
  const end = area.selectionEnd ?? 0;
  const from = Math.min(start, end);
  const to = Math.max(start, end);
  if (from === to) return false;
  const text = area.value.slice(from, to);
  if (!text.trim()) return false;
  return insertSelectionMention(tab, text, from, to);
}
function ComposerBridge(props) {
  const input = props.input;
  const actions = props.inputActions;
  const sessionId = props.session?.sessionId;
  const draft = input?.draft ?? "";
  const occurrences = input?.occurrences;
  const draftRef = (0, import_react2.useRef)(draft);
  draftRef.current = draft;
  const occurrencesRef = (0, import_react2.useRef)(occurrences);
  occurrencesRef.current = occurrences;
  (0, import_react2.useEffect)(() => {
    if (!actions) return void 0;
    return bindComposerBridge({
      sessionId,
      readDraft: () => draftRef.current,
      readOccurrences: () => occurrencesRef.current,
      setDraft: (text) => actions.setDraft?.(text),
      captureInsertion: () => actions.captureInsertion?.()
    });
  }, [actions, sessionId]);
  (0, import_react2.useEffect)(() => {
    if (!actions || !draft.includes("<")) return void 0;
    if ((occurrences?.length ?? 0) > 0) return void 0;
    const timer = window.setTimeout(() => {
      rechipComposerTags();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [actions, sessionId, draft, occurrences]);
  return null;
}
function SelectionBubble({ tab, areaRef }) {
  const [bubble, setBubble] = (0, import_react2.useState)(null);
  (0, import_react2.useLayoutEffect)(() => {
    const area = areaRef?.current;
    if (!area || !tab) return void 0;
    const hide = () => setBubble(null);
    const place = (clientX, clientY) => {
      const start = area.selectionStart ?? 0;
      const end = area.selectionEnd ?? 0;
      if (start === end) {
        hide();
        return;
      }
      const text = area.value.slice(Math.min(start, end), Math.max(start, end));
      if (!text.trim()) {
        hide();
        return;
      }
      const host = (area.closest(".wf-code-wrap") || area).getBoundingClientRect();
      const x = typeof clientX === "number" ? clientX : host.left + Math.min(120, host.width / 2);
      const y = typeof clientY === "number" ? clientY : host.top + 24;
      const above = y - 40;
      const top = above < host.top + 4 ? y + 12 : above;
      setBubble({
        text,
        start: Math.min(start, end),
        end: Math.max(start, end),
        top,
        left: Math.min(window.innerWidth - 160, Math.max(12, x - 24))
      });
    };
    const onMouseUp = (event) => {
      if (event.button !== 0) return;
      if (event.target?.closest?.(".wf-select-bubble")) return;
      window.requestAnimationFrame(() => place(event.clientX, event.clientY));
    };
    const onKeyUp = (event) => {
      if (event.shiftKey || event.key.startsWith("Arrow")) window.requestAnimationFrame(() => place());
    };
    const onSelect = () => window.requestAnimationFrame(() => place());
    window.addEventListener("mouseup", onMouseUp, true);
    area.addEventListener("keyup", onKeyUp);
    area.addEventListener("select", onSelect);
    return () => {
      window.removeEventListener("mouseup", onMouseUp, true);
      area.removeEventListener("keyup", onKeyUp);
      area.removeEventListener("select", onSelect);
    };
  }, [tab, areaRef]);
  if (!bubble) return null;
  return import_react2.default.createElement("button", {
    type: "button",
    className: "wf-select-bubble is-fixed",
    style: { top: `${bubble.top}px`, left: `${bubble.left}px` },
    onMouseDown: (event) => event.preventDefault(),
    onClick: () => {
      addCanvasSelectionToChat(tab, areaRef?.current);
      setBubble(null);
    }
  }, "\u6DFB\u52A0\u5230\u5BF9\u8BDD\u6846");
}

// src/client/conversation-ui.ts
var import_react3 = __toESM(require("react"), 1);
var SKIP = ".wf-editor, .wf-tree, .wf-terminal, .wf-mention-menu, .wf-select-bubble, .wf-file-chip, [data-composer-card], [data-composer-seat], textarea, input";
function fileGlyphNode(name2, isDirectory) {
  const wrap = document.createElement("span");
  wrap.className = isDirectory ? "wf-icon wf-file-icon" : "wf-icon wf-seti";
  wrap.setAttribute("aria-hidden", "true");
  if (isDirectory) {
    wrap.innerHTML = folderIconSvg(false);
    return wrap;
  }
  const icon = setiFileIcon(name2, resolveTheme(getPrefs().theme) === "light");
  wrap.style.color = icon.color;
  wrap.textContent = icon.char;
  return wrap;
}
function mentionChipElement(chip) {
  const quote = chip.kind === "quote";
  const el = document.createElement("span");
  el.className = `wf-file-chip${quote ? " is-quote" : ""}`;
  el.dataset.wfChip = "1";
  el.title = quote ? chip.preview || chip.path : chip.path;
  el.dataset.wfKind = quote ? "quote" : "file";
  el.dataset.wfPath = String(chip.path || "");
  el.dataset.wfLines = String(chip.lines || "");
  el.dataset.wfPreview = String(chip.preview || "");
  el.dataset.wfLabel = quote ? `${chip.name} ${chip.lines || ""}`.trim() : String(chip.name || chip.path || "");
  el.append(fileGlyphNode(chip.name, Boolean(chip.path?.endsWith("/"))));
  const kind = document.createElement("span");
  kind.className = "wf-file-chip-kind";
  kind.textContent = quote ? "\u9009\u4E2D" : "@";
  const label = document.createElement("span");
  label.className = "wf-file-chip-name";
  label.textContent = quote ? `${chip.name} ${chip.lines || ""}`.trim() : chip.name;
  el.append(kind, label);
  return el;
}
function skipped(node) {
  const el = node.nodeType === 1 ? node : node.parentElement;
  return Boolean(el?.closest?.(SKIP));
}
function decorateCustomTags(root) {
  const tags = root.querySelectorAll("file, sel");
  for (const tag of tags) {
    if (skipped(tag) || tag.closest("[data-wf-chip]")) continue;
    const name2 = tag.tagName.toLowerCase();
    if (name2 === "file") {
      const path2 = String(tag.textContent || "").trim();
      if (!path2) continue;
      tag.replaceWith(mentionChipElement({
        kind: "file",
        path: path2,
        name: path2.split("/").filter(Boolean).pop() || path2
      }));
      continue;
    }
    const path = tag.getAttribute("file") || "\u9009\u4E2D";
    const lines = tag.getAttribute("lines") || "";
    const preview = String(tag.textContent || "").trim();
    tag.replaceWith(mentionChipElement({
      kind: "quote",
      path,
      name: path.split("/").filter(Boolean).pop() || path,
      lines,
      preview
    }));
  }
}
function decorateTextNode(node) {
  const text = node.nodeValue || "";
  if (!text.includes("<file>") && !text.includes("<sel")) return;
  const parts = [];
  const marks = parseMentions(text).sort((left, right) => left.start - right.start);
  if (!marks.length) return;
  let cursor = 0;
  for (const mark of marks) {
    if (mark.start > cursor) parts.push(document.createTextNode(text.slice(cursor, mark.start)));
    parts.push(mentionChipElement(mark));
    cursor = mark.end;
  }
  if (cursor < text.length) parts.push(document.createTextNode(text.slice(cursor)));
  const frag = document.createDocumentFragment();
  for (const part of parts) frag.append(part);
  node.parentNode?.replaceChild(frag, node);
}
function decorateTree(root) {
  if (!root || root.nodeType !== 1) return;
  decorateCustomTags(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const current = walker.currentNode;
    if (skipped(current) || current.parentElement?.closest("[data-wf-chip]")) continue;
    const value = current.nodeValue || "";
    if (value.includes("<file>") || value.includes("<sel")) nodes.push(current);
  }
  for (const node of nodes) decorateTextNode(node);
}
function bindConversationDecorate() {
  let frame = 0;
  const sync = () => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => decorateTree(document.body));
  };
  const observer = new MutationObserver(sync);
  observer.observe(document.body, { childList: true, subtree: true });
  sync();
  return () => {
    observer.disconnect();
    window.cancelAnimationFrame(frame);
  };
}
function blockedTarget(node) {
  const el = node?.nodeType === 1 ? node : node?.parentElement;
  return Boolean(el?.closest?.(SKIP + ", .wf-code-wrap"));
}
function assistantSelection() {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
  const range = sel.getRangeAt(0);
  const text = String(sel.toString() || "");
  if (!text.trim()) return null;
  const node = range.commonAncestorContainer;
  if (blockedTarget(node)) return null;
  const el = node.nodeType === 1 ? node : node.parentElement;
  if (el?.closest?.('[data-composer-card], [data-composer-seat], [class*="_projectRow"], .wf-tree-slot')) return null;
  const rect = range.getBoundingClientRect();
  if (!rect || rect.width === 0 && rect.height === 0) return null;
  return { text, rect };
}
function ReplySelectionBubble() {
  const [bubble, setBubble] = (0, import_react3.useState)(null);
  (0, import_react3.useEffect)(() => {
    const hide = () => setBubble(null);
    const place = () => {
      const next = assistantSelection();
      if (!next) {
        hide();
        return;
      }
      const top = next.rect.top < 48 ? next.rect.bottom + 8 : next.rect.top - 36;
      setBubble({
        text: next.text,
        top,
        left: Math.min(window.innerWidth - 160, Math.max(12, next.rect.left))
      });
    };
    const onUp = (event) => {
      if (event.target?.closest?.(".wf-select-bubble")) return;
      window.requestAnimationFrame(place);
    };
    document.addEventListener("mouseup", onUp, true);
    document.addEventListener("keyup", place, true);
    document.addEventListener("scroll", hide, true);
    return () => {
      document.removeEventListener("mouseup", onUp, true);
      document.removeEventListener("keyup", place, true);
      document.removeEventListener("scroll", hide, true);
    };
  }, []);
  if (!bubble) return null;
  return import_react3.default.createElement("button", {
    type: "button",
    className: "wf-select-bubble is-fixed",
    style: { top: `${bubble.top}px`, left: `${bubble.left}px` },
    onMouseDown: (event) => event.preventDefault(),
    onClick: () => {
      insertReplyQuote(bubble.text);
      window.getSelection()?.removeAllRanges();
      setBubble(null);
    }
  }, "\u6DFB\u52A0\u5230\u5BF9\u8BDD\u6846");
}

// src/client/mention-menu.ts
var import_react5 = __toESM(require("react"), 1);

// src/client/views.ts
var import_react4 = __toESM(require("react"), 1);

// src/client/highlight.ts
var ESCAPE = { "&": "&amp;", "<": "&lt;", ">": "&gt;" };
function escapeHtml(text) {
  return text.replace(/[&<>]/g, (char) => ESCAPE[char] ?? char);
}
function highlightCode(code, path) {
  const escaped = escapeHtml(code);
  const ext = path.split(".").pop()?.toLowerCase() ?? "";
  if (["md", "mdx"].includes(ext)) {
    return escaped.replace(/^#{1,6} .+$/gm, (match) => `<span class="wf-tok-kw">${match}</span>`).replace(/`[^`]+`/g, (match) => `<span class="wf-tok-str">${match}</span>`);
  }
  let out = escaped.replace(/\/\*[\s\S]*?\*\//g, (match) => `<span class="wf-tok-cmt">${match}</span>`).replace(/\/\/[^\n]*/g, (match) => `<span class="wf-tok-cmt">${match}</span>`).replace(/#(?![\{A-Fa-f0-9]).*$/gm, (match) => `<span class="wf-tok-cmt">${match}</span>`).replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g, (match) => `<span class="wf-tok-str">${match}</span>`).replace(/\b(0x[\da-fA-F]+|\d+(?:\.\d+)?)\b/g, (match) => `<span class="wf-tok-num">${match}</span>`).replace(/\b(abstract|async|await|break|case|catch|class|const|continue|def|elif|else|enum|export|extends|finally|for|from|function|if|implements|import|in|interface|let|new|null|pass|private|protected|public|return|static|switch|throw|try|type|typeof|undefined|var|void|while|with|yield|true|false|None|True|False|fn|mod|pub|use|match|impl|struct|trait|self|package|func)\b/g, (match) => `<span class="wf-tok-kw">${match}</span>`);
  return out;
}

// src/client/views.ts
var TREE = "/dsh-files/tree";
var FILE = "/dsh-files/file";
var WRITE = "/dsh-files/write";
var TERMINAL = "/dsh-files/terminal";
var prefs = getPrefs();
var state = {
  panel: null,
  root: "",
  tabs: [],
  activePath: null,
  closing: false,
  editorCollapsed: false,
  settingsOpen: false,
  themeMode: prefs.theme,
  theme: resolveTheme(prefs.theme),
  agentRunning: false,
  sidebarCollapsed: false,
  editorWidth: prefs.editorWidth,
  terminalOpen: false,
  terminalHeight: 240,
  workspaceRoot: "",
  listeners: /* @__PURE__ */ new Set()
};
function rememberWorkspaceRoot(root) {
  const next = String(root || "").trim();
  if (!next || state.workspaceRoot === next) return;
  state.workspaceRoot = next;
}
function sameDir(left, right) {
  const a = String(left || "").replace(/\\/g, "/").replace(/\/+$/, "").toLowerCase();
  const b = String(right || "").replace(/\\/g, "/").replace(/\/+$/, "").toLowerCase();
  return Boolean(a) && a === b;
}
function resolveActiveWorkspacePath(ctx) {
  const workspaces = ctx?.get?.("workspaces") ?? ctx?.workspaces;
  const snap = workspaces?.list?.getSnapshot?.() ?? {};
  const items = snap.items ?? [];
  const sessions = workspaces?.sessions?.list?.getSnapshot?.() ?? ctx?.get?.("sessions")?.list?.getSnapshot?.();
  const currentId = sessions?.current;
  const current = currentId ? sessions?.byId?.[currentId] : null;
  const owner = currentId && items.find((item) => item.sessionIds?.includes(currentId));
  if (owner?.path) return owner.path;
  if (current?.cwd) {
    const byCwd = items.find((item) => sameDir(item.path, current.cwd));
    if (byCwd?.path) return byCwd.path;
    return current.cwd;
  }
  const recent = items.find((item) => item.workspaceId === snap.recentWorkspaceId);
  if (recent?.path) return recent.path;
  if (state.panel === "files" && state.root) return state.root;
  return state.tabs[0]?.root || "";
}
function workspaceRoot(ctx) {
  if (state.root) return state.root;
  return resolveActiveWorkspacePath(ctx) || state.workspaceRoot || "";
}
var closeTimer = 0;
function notify() {
  for (const listener of state.listeners) listener();
}
function setAgentRunning(running) {
  const next = Boolean(running);
  if (state.agentRunning === next) return;
  state.agentRunning = next;
  notify();
}
function applyTheme(theme) {
  const next = theme === "light" || theme === "system" ? theme : "dark";
  setPrefs({ theme: next });
  state.themeMode = next;
  state.theme = resolveTheme(next);
  notify();
}
function openFiles(root) {
  window.clearTimeout(closeTimer);
  if (state.panel === "files" && state.root === root && !state.closing) {
    closePanel();
    return;
  }
  state.closing = false;
  state.settingsOpen = false;
  state.root = root;
  rememberWorkspaceRoot(root);
  state.panel = "files";
  notify();
}
function openTerminal(root) {
  const next = String(root || state.root || "").trim();
  if (next) {
    state.root = next;
    rememberWorkspaceRoot(next);
  }
  state.terminalOpen = true;
  notify();
}
function closeTerminal() {
  if (!state.terminalOpen) return;
  state.terminalOpen = false;
  notify();
}
function setTerminalHeight(height) {
  const next = Math.round(Number(height) || 0);
  if (next < 160) return;
  state.terminalHeight = next;
  notify();
}
function closePanel() {
  if (!state.panel) return;
  window.clearTimeout(closeTimer);
  state.closing = true;
  state.settingsOpen = false;
  notify();
  closeTimer = window.setTimeout(() => {
    state.panel = null;
    state.closing = false;
    notify();
  }, 200);
}
function setEditorWidth(width) {
  const next = Math.round(Number(width) || 0);
  if (next <= 0 || state.editorWidth === next) {
    if (next > 0) setPrefs({ editorWidth: next });
    return;
  }
  state.editorWidth = next;
  setPrefs({ editorWidth: next });
  notify();
}
function collapseEditor() {
  state.editorCollapsed = true;
  notify();
}
function expandEditor() {
  state.editorCollapsed = false;
  notify();
}
function useStore() {
  const [, redraw] = (0, import_react4.useState)(0);
  (0, import_react4.useEffect)(() => {
    const listener = () => redraw((value) => value + 1);
    state.listeners.add(listener);
    return () => state.listeners.delete(listener);
  }, []);
  return state;
}
function uiIcon(kind) {
  const paths = {
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevron: '<path d="m9 7 5 5-5 5"/>',
    collapse: '<path d="m9 6 6 6-6 6M15 6l6 6-6 6"/>',
    expand: '<path d="M15 6 9 12l6 6M9 6 3 12l6 6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3V20.5M4.9 6.5l1.6 1.6M17.5 15.9l1.6 1.6M3.5 12h2.2M18.3 12H20.5M4.9 17.5l1.6-1.6M17.5 8.1l1.6-1.6"/>',
    external: '<path d="M14 5h5v5M19 5l-8 8M10 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19h11a1.5 1.5 0 0 0 1.5-1.5V14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
    moon: '<path d="M16 4.5A7.5 7.5 0 1 0 20 14 6 6 0 0 1 16 4.5z"/>',
    display: '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M8 19h8M12 17v2"/>',
    save: '<path d="M5 5h11l3 3v11H5z"/><path d="M8 5v5h7V5M8 19v-6h8v6"/>',
    terminal: '<path d="m4 7 5 5-5 5"/><path d="M12 17h8"/>'
  };
  return import_react4.default.createElement("span", {
    className: `wf-icon wf-ui-icon${kind === "chevron" ? " wf-chevron" : ""}`,
    "aria-hidden": true,
    dangerouslySetInnerHTML: { __html: `<svg viewBox="0 0 24 24">${paths[kind] ?? paths.close}</svg>` }
  });
}
function fileGlyph(name2) {
  const icon = setiFileIcon(name2, state.theme === "light");
  return import_react4.default.createElement("span", {
    className: "wf-icon wf-seti",
    "aria-hidden": true,
    style: { color: icon.color }
  }, icon.char);
}
function folderGlyph(open) {
  return import_react4.default.createElement("span", {
    className: "wf-icon wf-file-icon",
    "aria-hidden": true,
    dangerouslySetInnerHTML: { __html: folderIconSvg(open) }
  });
}
function posix(value) {
  let text = String(value || "").trim();
  text = text.replace(/^['"`]+|['"`]+$/g, "");
  if (text.startsWith("file://")) {
    try {
      text = decodeURIComponent(new URL(text).pathname);
      if (/^\/[A-Za-z]:/.test(text)) text = text.slice(1);
    } catch {
    }
  }
  text = text.replace(/\\/g, "/");
  text = text.replace(/[:#]L?\d+([:,]\d+)?$/, "");
  return text;
}
function sessionCwd(workspaces) {
  const sessions = workspaces?.sessions?.list?.getSnapshot?.();
  const current = sessions?.current;
  return current && sessions?.byId?.[current]?.cwd || "";
}
function insideRoot(root, full) {
  const base = posix(root).replace(/\/$/, "").toLowerCase();
  const path = posix(full).toLowerCase();
  return Boolean(base) && (path === base || path.startsWith(`${base}/`));
}
async function openAbsoluteInCanvas(absPath, workspaces) {
  try {
    const posixFull = posix(absPath);
    if (!posixFull) throw new Error("empty path");
    const items = workspaces?.list?.getSnapshot?.()?.items ?? [];
    const cwd = sessionCwd(workspaces);
    const looksAbsolute = /^[A-Za-z]:/.test(posixFull) || posixFull.startsWith("/");
    const match = items.find((item) => insideRoot(item.path, looksAbsolute ? posixFull : `${posix(item.path)}/${posixFull}`));
    let root = match?.path || cwd || state.root || items[0]?.path || "";
    let rel = looksAbsolute ? insideRoot(root, posixFull) ? posixFull.slice(posix(root).length).replace(/^\//, "") : posixFull : posixFull.replace(/^\.\//, "");
    if (looksAbsolute && root && !insideRoot(root, posixFull)) {
      rel = posixFull.split("/").filter(Boolean).pop() || posixFull;
      root = posixFull.slice(0, posixFull.length - rel.length).replace(/\/$/, "");
    }
    const name2 = posix(rel).split("/").filter(Boolean).pop() || rel;
    if (root) state.root = root;
    state.editorCollapsed = false;
    await openFile(root, { name: name2, path: rel || name2 });
  } catch (reason) {
    window.alert(`\u65E0\u6CD5\u5728\u753B\u677F\u4E2D\u6253\u5F00\uFF1A${reason instanceof Error ? reason.message : String(reason)}`);
    throw reason;
  }
}
async function readJson(response) {
  const text = await response.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(response.ok ? "\u76EE\u5F55\u63A5\u53E3\u8FD4\u56DE\u4E86\u7F51\u9875\u800C\u4E0D\u662F\u6587\u4EF6\u5217\u8868\uFF0C\u8BF7\u91CD\u542F dsh web" : `HTTP ${response.status}`);
  }
  if (!response.ok) throw new Error(data.error ?? `HTTP ${response.status}`);
  return data;
}
async function listDir(root, path, signal) {
  if (!root) throw new Error("\u672A\u627E\u5230\u5DE5\u4F5C\u533A\u8DEF\u5F84");
  const params = new URLSearchParams();
  params.set("root", root);
  if (path && path !== ".") params.set("path", path);
  const data = await readJson(await fetch(`${TREE}?${params}`, signal ? { signal } : void 0));
  if (!Array.isArray(data.files)) throw new Error("\u76EE\u5F55\u5217\u8868\u683C\u5F0F\u65E0\u6548");
  return data.files;
}
async function openFile(root, file) {
  const data = await readJson(await fetch(FILE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ root, path: file.path })
  }));
  const content = data.content ?? "";
  const existing = state.tabs.find((tab) => tab.path === file.path && tab.root === root);
  if (!existing) {
    state.tabs = [...state.tabs, {
      name: file.name,
      path: file.path,
      root,
      content,
      saved: content
    }];
  }
  state.activePath = file.path;
  state.editorCollapsed = false;
  notify();
}
function TreeNode({ file, depth, root }) {
  const current = useStore();
  const [open, setOpen] = (0, import_react4.useState)(false);
  const [children, setChildren] = (0, import_react4.useState)(null);
  const [error, setError] = (0, import_react4.useState)("");
  (0, import_react4.useEffect)(() => {
    if (!file.isDirectory || !open || children !== null) return;
    let cancelled = false;
    listDir(root, file.path).then((files) => {
      if (!cancelled) {
        setChildren(files);
        setError("");
      }
    }).catch((reason) => {
      if (!cancelled) setError(reason instanceof Error ? reason.message : "\u65E0\u6CD5\u8BFB\u53D6\u76EE\u5F55");
    });
    return () => {
      cancelled = true;
    };
  }, [open, file.path, file.isDirectory, root, children]);
  return import_react4.default.createElement(
    import_react4.default.Fragment,
    null,
    import_react4.default.createElement(
      "button",
      {
        type: "button",
        className: `wf-row${current.activePath === file.path ? " is-active" : ""}${open ? " is-open" : ""}`,
        style: { paddingLeft: `${10 + depth * 14}px` },
        draggable: true,
        title: "\u62D6\u5230\u8F93\u5165\u6846\u53EF\u5F15\u7528\u6B64\u8DEF\u5F84",
        onDragStart: (event) => {
          event.stopPropagation();
          writeFileDrag(event, { ...file, root });
        },
        onClick: () => {
          if (file.isDirectory) setOpen((value) => !value);
          else openFile(root, file);
        }
      },
      file.isDirectory ? import_react4.default.createElement("span", { className: `wf-turn${open ? " is-open" : ""}` }, uiIcon("chevron")) : import_react4.default.createElement("span", { className: "wf-turn" }),
      file.isDirectory ? folderGlyph(open) : fileGlyph(file.name),
      import_react4.default.createElement("span", { className: "wf-name" }, file.name)
    ),
    error ? import_react4.default.createElement("div", { className: "wf-error", style: { marginLeft: `${24 + depth * 14}px` } }, error) : null,
    open && children ? children.map((child) => import_react4.default.createElement(TreeNode, {
      key: child.path,
      file: child,
      depth: depth + 1,
      root
    })) : null
  );
}
function FileTree() {
  const current = useStore();
  const [files, setFiles] = (0, import_react4.useState)([]);
  const [error, setError] = (0, import_react4.useState)("");
  const [loading, setLoading] = (0, import_react4.useState)(true);
  (0, import_react4.useEffect)(() => {
    let cancelled = false;
    setLoading(true);
    listDir(current.root, ".").then((items) => {
      if (!cancelled) {
        setFiles(items);
        setError("");
        setLoading(false);
      }
    }).catch((reason) => {
      if (!cancelled) {
        setFiles([]);
        setError(reason instanceof Error ? reason.message : "\u65E0\u6CD5\u8BFB\u53D6\u5DE5\u4F5C\u533A");
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [current.root]);
  if (current.settingsOpen) {
    return import_react4.default.createElement(FileSettingsPage, {
      onBack: () => {
        state.settingsOpen = false;
        notify();
      },
      onChange: (next) => applyTheme(next.theme)
    });
  }
  return import_react4.default.createElement(
    "div",
    { className: "wf-tree" },
    import_react4.default.createElement(
      "div",
      { className: "wf-toolbar" },
      import_react4.default.createElement("span", { className: "wf-toolbar-title" }, "\u6587\u4EF6"),
      import_react4.default.createElement("button", {
        type: "button",
        className: `wf-icon-btn${current.terminalOpen ? " is-on" : ""}`,
        title: current.terminalOpen ? "\u5173\u95ED\u7EC8\u7AEF" : "\u6253\u5F00\u7EC8\u7AEF",
        "aria-label": current.terminalOpen ? "\u5173\u95ED\u7EC8\u7AEF" : "\u6253\u5F00\u7EC8\u7AEF",
        "aria-pressed": current.terminalOpen,
        onClick: () => current.terminalOpen ? closeTerminal() : openTerminal(current.root)
      }, uiIcon("terminal")),
      import_react4.default.createElement("button", {
        type: "button",
        className: "wf-icon-btn",
        title: "\u8BBE\u7F6E",
        onClick: () => {
          state.settingsOpen = true;
          notify();
        }
      }, uiIcon("gear")),
      import_react4.default.createElement("button", { type: "button", className: "wf-icon-btn", title: "\u5173\u95ED\u6587\u4EF6\u6811", onClick: closePanel }, uiIcon("close"))
    ),
    error ? import_react4.default.createElement("div", { className: "wf-error" }, `\u65E0\u6CD5\u8BFB\u53D6\u672C\u5730\u5DE5\u4F5C\u533A\uFF1A${error}`) : null,
    import_react4.default.createElement(
      "div",
      { className: "wf-list" },
      files.map((file) => import_react4.default.createElement(TreeNode, { key: file.path, file, depth: 0, root: current.root })),
      loading ? import_react4.default.createElement("div", { className: "wf-muted" }, "\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u533A\u2026") : null,
      !loading && !error && files.length === 0 ? import_react4.default.createElement("div", { className: "wf-muted" }, `\u6B64\u76EE\u5F55\u4E3A\u7A7A${current.root ? `\uFF08${current.root}\uFF09` : ""}`) : null
    )
  );
}
function closeTab(tab) {
  const dirty = tab.content !== tab.saved;
  if (dirty && !window.confirm(`${tab.name} \u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539\uFF0C\u786E\u5B9A\u5173\u95ED\uFF1F`)) return;
  state.tabs = state.tabs.filter((item) => item.path !== tab.path || item.root !== tab.root);
  if (state.activePath === tab.path) state.activePath = state.tabs.at(-1)?.path ?? null;
  notify();
}
function activeTab() {
  return state.tabs.find((tab) => tab.path === state.activePath) ?? null;
}
function isSaveHotkey(event) {
  if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.repeat) return false;
  return event.code === "KeyS" || String(event.key).toLowerCase() === "s";
}
function tabContent(tab) {
  const area = document.querySelector("textarea.wf-code");
  if (area && state.activePath === tab.path) return area.value;
  return tab?.content ?? "";
}
async function saveTab(tab) {
  if (!tab) return;
  if (state.agentRunning) throw new Error("\u667A\u80FD\u4F53\u751F\u6210\u4E2D\uFF0C\u6682\u4E0D\u80FD\u4FDD\u5B58");
  const content = tabContent(tab);
  const controller = typeof AbortController === "function" ? new AbortController() : null;
  const timer = controller ? window.setTimeout(() => controller.abort(), 2e4) : 0;
  try {
    const payload = JSON.stringify({ root: tab.root, path: tab.path, content });
    const headers = { "Content-Type": "application/json" };
    let response = await fetch(WRITE, { method: "POST", headers, body: payload, signal: controller?.signal });
    if (!response.ok) {
      response = await fetch(FILE, { method: "POST", headers, body: payload, signal: controller?.signal });
    }
    const data = await readJson(response);
    if (data.saved !== true) throw new Error("\u78C1\u76D8\u672A\u786E\u8BA4\u5199\u5165\uFF0C\u8BF7\u91CD\u542F dsh web \u540E\u518D\u4FDD\u5B58");
    state.tabs = state.tabs.map((item) => item.path === tab.path && item.root === tab.root ? { ...item, content, saved: content } : item);
    notify();
  } finally {
    if (timer) window.clearTimeout(timer);
  }
}
function isAddSelectionHotkey(event) {
  if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.repeat) return false;
  return event.code === "KeyL" || String(event.key).toLowerCase() === "l";
}
function saveActiveFromKeyboard(event) {
  if (isAddSelectionHotkey(event)) {
    const area = event.target?.closest?.("textarea.wf-code") || (event.target?.classList?.contains("wf-code") ? event.target : document.querySelector("textarea.wf-code"));
    const tab2 = activeTab();
    if (!tab2 || !area) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation?.();
    addCanvasSelectionToChat(tab2, area);
    return;
  }
  if (!isSaveHotkey(event)) return;
  const tab = activeTab();
  if (!tab) return;
  event.preventDefault();
  event.stopPropagation();
  event.stopImmediatePropagation?.();
  if (state.agentRunning) return;
  saveTab(tab).catch((reason) => {
    const message = reason?.name === "AbortError" ? "\u4FDD\u5B58\u8D85\u65F6" : reason instanceof Error ? reason.message : "\u4FDD\u5B58\u5931\u8D25";
    window.alert(message);
  });
}
function lineLabels(text) {
  const count = (String(text).match(/\n/g)?.length ?? 0) + 1;
  let out = "1";
  for (let index = 2; index <= count; index += 1) out += `
${index}`;
  return out;
}
function CodeEditor({ tab }) {
  const current = useStore();
  const locked = current.agentRunning;
  const preRef = (0, import_react4.useRef)(null);
  const areaRef = (0, import_react4.useRef)(null);
  const gutterRef = (0, import_react4.useRef)(null);
  function syncScroll() {
    if (preRef.current && areaRef.current) {
      preRef.current.scrollTop = areaRef.current.scrollTop;
      preRef.current.scrollLeft = areaRef.current.scrollLeft;
    }
    if (gutterRef.current && areaRef.current) {
      gutterRef.current.scrollTop = areaRef.current.scrollTop;
    }
  }
  return import_react4.default.createElement(
    "div",
    { className: `wf-code-wrap${locked ? " is-readonly" : ""}` },
    import_react4.default.createElement("pre", { ref: gutterRef, className: "wf-gutter", "aria-hidden": true }, lineLabels(tab.content ?? "")),
    import_react4.default.createElement("pre", {
      ref: preRef,
      className: "wf-code-hl",
      "aria-hidden": true,
      dangerouslySetInnerHTML: { __html: `${highlightCode(tab.content ?? "", tab.path)}
` }
    }),
    import_react4.default.createElement("textarea", {
      ref: areaRef,
      className: "wf-code",
      value: tab.content ?? "",
      spellCheck: false,
      readOnly: locked,
      title: locked ? "\u667A\u80FD\u4F53\u751F\u6210\u4E2D\uFF0C\u753B\u677F\u4E3A\u53EA\u8BFB" : "Ctrl+S \u4FDD\u5B58 \xB7 Ctrl+L \u6DFB\u52A0\u5230\u5BF9\u8BDD\u6846",
      onScroll: syncScroll,
      onKeyDown: locked ? void 0 : saveActiveFromKeyboard,
      onChange: locked ? void 0 : (event) => {
        const content = event.target.value;
        state.tabs = state.tabs.map((item) => item.path === tab.path && item.root === tab.root ? { ...item, content } : item);
        notify();
      }
    }),
    import_react4.default.createElement(SelectionBubble, { tab, areaRef })
  );
}
function Editor() {
  const current = useStore();
  const active = current.tabs.find((tab) => tab.path === current.activePath);
  if (!current.tabs.length) return null;
  const light = current.theme === "light";
  const followHarness = current.themeMode === "system";
  const themeClass = followHarness ? "" : light ? " is-light" : " is-dark";
  return import_react4.default.createElement(
    "aside",
    {
      className: `wf-editor${themeClass}`,
      "aria-label": "\u5DE5\u4F5C\u533A\u7F16\u8F91\u5668"
    },
    import_react4.default.createElement(
      "div",
      { className: "wf-tabs" },
      import_react4.default.createElement(
        "div",
        { className: "wf-tab-scroll" },
        current.tabs.map((tab) => {
          const dirty = tab.content !== tab.saved;
          return import_react4.default.createElement(
            "div",
            {
              key: `${tab.root}:${tab.path}`,
              className: `wf-tab${tab.path === current.activePath ? " is-active" : ""}${dirty ? " is-dirty" : ""}`
            },
            import_react4.default.createElement("span", { className: `wf-dirty${dirty ? " is-on" : ""}`, title: dirty ? "\u672A\u4FDD\u5B58" : "" }),
            fileGlyph(tab.name),
            import_react4.default.createElement("button", { type: "button", className: "wf-tab-title", title: tab.path, onClick: () => {
              state.activePath = tab.path;
              notify();
            } }, tab.name),
            import_react4.default.createElement("button", { type: "button", className: "wf-tab-close", title: "\u5173\u95ED", onClick: (event) => {
              event.stopPropagation();
              closeTab(tab);
            } }, uiIcon("close"))
          );
        })
      ),
      import_react4.default.createElement(
        "div",
        { className: "wf-editor-actions" },
        current.agentRunning ? import_react4.default.createElement("span", { className: "wf-readonly-chip", title: "\u667A\u80FD\u4F53\u751F\u6210\u4E2D\uFF0C\u753B\u677F\u4E3A\u53EA\u8BFB" }, "\u53EA\u8BFB") : null,
        active ? import_react4.default.createElement("button", {
          type: "button",
          className: `wf-icon-btn${active.content !== active.saved ? " is-on" : ""}`,
          title: current.agentRunning ? "\u667A\u80FD\u4F53\u751F\u6210\u4E2D\uFF0C\u6682\u4E0D\u80FD\u4FDD\u5B58" : active.content !== active.saved ? "\u4FDD\u5B58 (Ctrl+S)" : "\u6CA1\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539",
          disabled: current.agentRunning || active.content === active.saved,
          onClick: () => saveTab(active).catch((reason) => window.alert(reason instanceof Error ? reason.message : "\u4FDD\u5B58\u5931\u8D25"))
        }, uiIcon("save")) : null,
        import_react4.default.createElement("button", {
          type: "button",
          className: "wf-icon-btn",
          title: "\u6298\u53E0\u753B\u677F",
          onClick: collapseEditor
        }, uiIcon("collapse"))
      )
    ),
    active ? import_react4.default.createElement(CodeEditor, { tab: active, key: `${active.root}:${active.path}` }) : null
  );
}
function shellName(shell) {
  const base = String(shell || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "shell";
  return base.replace(/\.exe$/i, "");
}
function shortPath(path) {
  const parts = String(path || "").replace(/\\/g, "/").split("/").filter(Boolean);
  if (!parts.length) return "";
  if (parts.length <= 2) return String(path || "");
  return `\u2026/${parts.slice(-2).join("/")}`;
}
function TerminalPanel() {
  const current = useStore();
  const [status, setStatus] = (0, import_react4.useState)({ connected: false, cwd: "", shell: "" });
  const [command, setCommand] = (0, import_react4.useState)("");
  const [lines, setLines] = (0, import_react4.useState)([{ kind: "meta", text: "\u6B63\u5728\u8FDE\u63A5\u5DE5\u4F5C\u533A\u7EC8\u7AEF\u2026" }]);
  const [busy, setBusy] = (0, import_react4.useState)(false);
  const history = (0, import_react4.useRef)([]);
  const historyAt = (0, import_react4.useRef)(-1);
  const draft = (0, import_react4.useRef)("");
  const logRef = (0, import_react4.useRef)(null);
  const inputRef = (0, import_react4.useRef)(null);
  (0, import_react4.useEffect)(() => {
    let cancelled = false;
    const query = current.root ? `?root=${encodeURIComponent(current.root)}` : "";
    setLines([{ kind: "meta", text: "\u6B63\u5728\u8FDE\u63A5\u5DE5\u4F5C\u533A\u7EC8\u7AEF\u2026" }]);
    fetch(`${TERMINAL}${query}`).then(readJson).then((data) => {
      if (cancelled) return;
      setStatus(data);
      setLines([{ kind: "meta", text: `\u5DF2\u8FDE\u63A5 ${shellName(data.shell)} \xB7 \u547D\u4EE4\u5728\u5F53\u524D\u5DE5\u4F5C\u533A\u76EE\u5F55\u6267\u884C` }]);
    }).catch((reason) => {
      if (!cancelled) setLines([{ kind: "err", text: `\u7EC8\u7AEF\u8FDE\u63A5\u5931\u8D25\uFF1A${reason instanceof Error ? reason.message : String(reason)}` }]);
    });
    return () => {
      cancelled = true;
    };
  }, [current.root]);
  (0, import_react4.useEffect)(() => {
    const node = logRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines, busy]);
  (0, import_react4.useEffect)(() => {
    if (status.connected) inputRef.current?.focus();
  }, [status.connected, current.root]);
  function push(next) {
    setLines((value) => [...value, ...next]);
  }
  async function run(text) {
    if (!text || busy) return;
    history.current = [...history.current.filter((item) => item !== text), text].slice(-50);
    historyAt.current = -1;
    draft.current = "";
    setBusy(true);
    push([{ kind: "cmd", text }]);
    setCommand("");
    try {
      const data = await readJson(await fetch(TERMINAL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: text, root: current.root })
      }));
      setStatus((currentStatus) => ({ ...currentStatus, connected: true, cwd: data.cwd || currentStatus.cwd }));
      const next = [];
      const stdout = String(data.stdout || "").replace(/\s+$/, "");
      const stderr = String(data.stderr || "").replace(/\s+$/, "");
      if (stdout) next.push({ kind: "out", text: stdout });
      if (stderr) next.push({ kind: "err", text: stderr });
      if (!stdout && !stderr) next.push({ kind: "meta", text: data.exitCode ? `\u9000\u51FA\u7801 ${data.exitCode}` : "\u6CA1\u6709\u8F93\u51FA" });
      else if (data.exitCode) next.push({ kind: "meta", text: `\u9000\u51FA\u7801 ${data.exitCode}` });
      push(next);
    } catch (reason) {
      push([{ kind: "err", text: reason instanceof Error ? reason.message : String(reason) }]);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }
  function onKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      run(command.trim());
      return;
    }
    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && (event.code === "KeyL" || event.key.toLowerCase() === "l")) {
      event.preventDefault();
      setLines([]);
      return;
    }
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    const list = history.current;
    if (!list.length) return;
    event.preventDefault();
    if (event.key === "ArrowUp") {
      if (historyAt.current < 0) draft.current = command;
      const next2 = historyAt.current < 0 ? list.length - 1 : Math.max(0, historyAt.current - 1);
      historyAt.current = next2;
      setCommand(list[next2]);
      return;
    }
    if (historyAt.current < 0) return;
    const next = historyAt.current + 1;
    if (next >= list.length) {
      historyAt.current = -1;
      setCommand(draft.current);
      return;
    }
    historyAt.current = next;
    setCommand(list[next]);
  }
  const cwd = status.cwd || current.root || "";
  return import_react4.default.createElement(
    "section",
    { className: "wf-terminal", "aria-label": "\u5DE5\u4F5C\u533A\u7EC8\u7AEF" },
    import_react4.default.createElement(
      "div",
      { className: "wf-toolbar wf-terminal-head" },
      import_react4.default.createElement("span", { className: `wf-hub-dot${status.connected ? " is-on" : ""}`, "aria-hidden": true }),
      import_react4.default.createElement("span", { className: "wf-toolbar-title" }, "\u7EC8\u7AEF"),
      import_react4.default.createElement("span", { className: "wf-terminal-meta" }, status.connected ? shellName(status.shell) : "\u672A\u8FDE\u63A5"),
      import_react4.default.createElement("span", { className: "wf-terminal-cwd", title: cwd }, shortPath(cwd) || "\u5DE5\u4F5C\u533A"),
      import_react4.default.createElement("button", {
        type: "button",
        className: "wf-terminal-clear",
        onClick: () => setLines([])
      }, "\u6E05\u9664"),
      import_react4.default.createElement("button", {
        type: "button",
        className: "wf-icon-btn",
        title: "\u5173\u95ED\u7EC8\u7AEF",
        "aria-label": "\u5173\u95ED\u7EC8\u7AEF",
        onClick: closeTerminal
      }, uiIcon("close"))
    ),
    import_react4.default.createElement(
      "div",
      { ref: logRef, className: "wf-terminal-scroll", role: "log" },
      lines.length ? lines.map((line, index) => import_react4.default.createElement("div", {
        key: `${index}:${line.kind}`,
        className: `wf-term-line is-${line.kind}`
      }, line.kind === "cmd" ? import_react4.default.createElement(
        import_react4.default.Fragment,
        null,
        import_react4.default.createElement("span", { className: "wf-term-prompt", "aria-hidden": true }, "$"),
        line.text
      ) : line.text)) : import_react4.default.createElement("div", { className: "wf-term-line is-meta" }, "\u8F93\u51FA\u5DF2\u6E05\u9664\u3002\u5728\u4E0B\u65B9\u8F93\u5165\u547D\u4EE4\u540E\u56DE\u8F66\u3002")
    ),
    import_react4.default.createElement(
      "form",
      {
        className: "wf-terminal-compose",
        onSubmit: (event) => {
          event.preventDefault();
          run(command.trim());
        }
      },
      import_react4.default.createElement("span", { className: "wf-term-prompt", "aria-hidden": true }, "$"),
      import_react4.default.createElement("input", {
        ref: inputRef,
        className: "wf-terminal-input",
        value: command,
        "aria-label": "\u7EC8\u7AEF\u547D\u4EE4",
        placeholder: busy ? "\u6B63\u5728\u6267\u884C\u2026" : "\u8F93\u5165\u547D\u4EE4\u540E\u56DE\u8F66",
        disabled: busy || !status.connected,
        spellCheck: false,
        autoCapitalize: "off",
        autoCorrect: "off",
        onChange: (event) => {
          historyAt.current = -1;
          setCommand(event.target.value);
        },
        onKeyDown
      })
    )
  );
}
function IdeLayer() {
  const current = useStore();
  const treeRef = (0, import_react4.useRef)(null);
  const editorRef = (0, import_react4.useRef)(null);
  const terminalRef = (0, import_react4.useRef)(null);
  const filesOpen = current.panel === "files";
  const terminalOpen = current.terminalOpen;
  const showTree = (filesOpen || current.closing) && !current.sidebarCollapsed;
  const editorOpen = current.tabs.length > 0 && !current.editorCollapsed;
  const editorHidden = current.tabs.length > 0 && current.editorCollapsed;
  const followHarness = current.themeMode === "system";
  const themeClass = followHarness ? "" : current.theme === "light" ? " is-light" : " is-dark";
  (0, import_react4.useEffect)(() => {
    const sync = () => {
      if (getPrefs().theme !== "system") return;
      const next = resolveTheme("system");
      if (state.theme === next) return;
      state.theme = next;
      notify();
    };
    sync();
    return watchHarnessTheme(sync);
  }, []);
  (0, import_react4.useLayoutEffect)(() => {
    const sync = () => {
      const overlay2 = document.querySelector("[data-shell-overlay]");
      const frame2 = overlay2?.parentElement;
      if (!frame2) return;
      const region = frame2.querySelector('[class*="_regionArea"], [data-sidebar-scrollport]');
      const center = frame2.querySelector('[class*="_centerCol"], [data-center-col]') || frame2.children[1];
      const regionWidth = region?.getBoundingClientRect().width ?? 0;
      const collapsed = frame2.hasAttribute("data-sidebar-collapsed") || (region ? regionWidth < 88 : false);
      if (state.sidebarCollapsed !== collapsed) {
        state.sidebarCollapsed = collapsed;
        notify();
      }
      const tree = treeRef.current;
      const editor = editorRef.current;
      const terminal = terminalRef.current;
      const frameRect = frame2.getBoundingClientRect();
      if (tree && region && showTree) {
        const regionRect = region.getBoundingClientRect();
        tree.style.display = "flex";
        tree.style.top = `${Math.max(0, regionRect.top - frameRect.top)}px`;
        tree.style.left = `${Math.max(0, regionRect.left - frameRect.left)}px`;
        tree.style.width = `${regionRect.width}px`;
        tree.style.height = `${regionRect.height}px`;
      } else if (tree) tree.style.display = "none";
      const fallback = Math.round(Math.min(frameRect.width * 0.46, 760));
      const width = Math.round(Math.min(Math.max(state.editorWidth || fallback, 280), frameRect.width * 0.72));
      const terminalHeight = terminalOpen ? Math.min(Math.max(state.terminalHeight, 160), Math.round(frameRect.height * 0.6)) : 0;
      if (terminal && terminalOpen) {
        const regionRect = region?.getBoundingClientRect();
        const left = regionRect ? Math.max(0, regionRect.right - frameRect.left) : 0;
        terminal.style.display = "flex";
        terminal.style.left = `${left}px`;
        terminal.style.right = "0";
        terminal.style.bottom = "0";
        terminal.style.height = `${terminalHeight}px`;
      } else if (terminal) terminal.style.display = "none";
      if (editor && editorOpen && center) {
        editor.style.display = "flex";
        editor.style.top = "0";
        editor.style.bottom = terminalHeight ? `${terminalHeight}px` : "0";
        editor.style.width = `${width}px`;
        center.style.marginRight = `${width}px`;
        center.style.marginBottom = terminalHeight ? `${terminalHeight}px` : "";
      } else {
        if (editor) editor.style.display = "none";
        if (center) {
          center.style.marginRight = editorHidden ? "36px" : "";
          center.style.marginBottom = terminalHeight ? `${terminalHeight}px` : "";
        }
      }
    };
    sync();
    const observer = new ResizeObserver(sync);
    const overlay = document.querySelector("[data-shell-overlay]");
    const frame = overlay?.parentElement;
    if (frame) observer.observe(frame);
    const attrObserver = new MutationObserver(sync);
    if (frame) attrObserver.observe(frame, { attributes: true, attributeFilter: ["data-sidebar-collapsed"] });
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      attrObserver.disconnect();
      window.removeEventListener("resize", sync);
      const nextFrame = document.querySelector("[data-shell-overlay]")?.parentElement;
      const center = nextFrame?.querySelector('[class*="_centerCol"], [data-center-col]') || nextFrame?.children[1];
      if (center) {
        center.style.marginRight = "";
        center.style.marginBottom = "";
      }
    };
  }, [showTree, filesOpen, terminalOpen, editorOpen, editorHidden, current.closing, current.sidebarCollapsed, current.editorWidth, current.terminalHeight]);
  if (!showTree && !editorOpen && !editorHidden && !terminalOpen) return null;
  return import_react4.default.createElement(
    import_react4.default.Fragment,
    null,
    showTree ? import_react4.default.createElement("div", {
      ref: treeRef,
      className: `wf-tree-slot${current.closing ? " is-closing" : ""}`
    }, import_react4.default.createElement(FileTree)) : null,
    editorOpen ? import_react4.default.createElement(
      "div",
      {
        ref: editorRef,
        className: `wf-editor-slot${themeClass}`
      },
      import_react4.default.createElement("div", {
        className: "wf-editor-resize",
        title: "\u62D6\u52A8\u8C03\u6574\u753B\u677F\u5BBD\u5EA6",
        onPointerDown: (event) => {
          event.preventDefault();
          const slot = editorRef.current;
          const startX = event.clientX;
          const startWidth = slot?.getBoundingClientRect().width ?? current.editorWidth ?? 480;
          const move = (next) => {
            const frame = document.querySelector("[data-shell-overlay]")?.parentElement;
            const max = (frame?.getBoundingClientRect().width ?? 1200) * 0.72;
            setEditorWidth(Math.min(Math.max(startWidth + (startX - next.clientX), 280), max));
          };
          const up = () => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
          };
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
        }
      }),
      import_react4.default.createElement(Editor)
    ) : null,
    terminalOpen ? import_react4.default.createElement(
      "div",
      {
        ref: terminalRef,
        className: `wf-terminal-slot${themeClass}`
      },
      import_react4.default.createElement("div", {
        className: "wf-terminal-resize",
        title: "\u62D6\u52A8\u8C03\u6574\u7EC8\u7AEF\u9AD8\u5EA6",
        onPointerDown: (event) => {
          event.preventDefault();
          const startY = event.clientY;
          const startHeight = state.terminalHeight;
          const move = (next) => {
            const frame = document.querySelector("[data-shell-overlay]")?.parentElement;
            const max = (frame?.getBoundingClientRect().height ?? 800) * 0.6;
            setTerminalHeight(Math.min(Math.max(startHeight + (startY - next.clientY), 160), max));
          };
          const up = () => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
          };
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
        }
      }),
      import_react4.default.createElement(TerminalPanel)
    ) : null,
    editorHidden ? import_react4.default.createElement("button", {
      type: "button",
      className: `wf-editor-restore${themeClass}`,
      title: "\u5C55\u5F00\u753B\u677F",
      onClick: expandEditor
    }, uiIcon("expand"), import_react4.default.createElement("span", null, "\u5C55\u5F00\u753B\u677F")) : null
  );
}

// src/client/mention-menu.ts
var MAX_ROWS = 48;
var MAX_LAYER = 12;
var SKIP2 = /* @__PURE__ */ new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  "coverage",
  "__pycache__",
  ".venv",
  "venv",
  ".turbo",
  "out",
  ".cache",
  ".build",
  "builtinextensions",
  ".idea",
  ".vscode",
  "vscode",
  ".node-gyp",
  "node-gyp",
  ".nuxt",
  ".output",
  "bower_components",
  ".pnpm-store",
  ".yarn"
]);
var mentionCtx = null;
var suppressUntil = 0;
function bindMentionCtx(ctx) {
  mentionCtx = ctx;
  return () => {
    if (mentionCtx === ctx) mentionCtx = null;
  };
}
function matchQuery(value, query) {
  const text = String(value || "").toLowerCase();
  const q = String(query || "").trim().toLowerCase();
  return !q || text.includes(q);
}
function parentPath(path) {
  const rel = String(path || "").replace(/\\/g, "/");
  if (!rel || rel === ".") return "\u5DE5\u4F5C\u533A\u6839\u76EE\u5F55";
  const parts = rel.split("/").filter(Boolean);
  if (parts.length <= 1) return "\u5DE5\u4F5C\u533A\u6839\u76EE\u5F55";
  return parts.slice(0, -1).join("/");
}
function fileGlyph2(name2, isDirectory) {
  if (isDirectory) {
    return import_react5.default.createElement("span", {
      className: "wf-icon wf-file-icon",
      "aria-hidden": true,
      dangerouslySetInnerHTML: { __html: folderIconSvg(false) }
    });
  }
  const icon = setiFileIcon(name2, resolveTheme(getPrefs().theme) === "light");
  return import_react5.default.createElement("span", {
    className: "wf-icon wf-seti",
    "aria-hidden": true,
    style: { color: icon.color }
  }, icon.char);
}
function openTabItems(query) {
  return state.tabs.filter((tab) => matchQuery(tab.name, query) || matchQuery(tab.path, query)).map((tab) => ({
    name: tab.name,
    path: tab.path,
    isDirectory: false,
    open: true
  }));
}
function foldName(value) {
  return String(value || "").normalize("NFC").toLowerCase();
}
function appendHits(seen, files, query) {
  const extra = [];
  const q = foldName(query);
  for (const file of files) {
    const path = String(file.path || "");
    const name2 = file.name || path.split("/").filter(Boolean).pop() || path;
    if (!path || seen.has(path)) continue;
    if (q && !foldName(name2).includes(q)) continue;
    seen.add(path);
    extra.push({
      name: name2,
      path,
      isDirectory: Boolean(file.isDirectory),
      open: false
    });
  }
  return extra;
}
function shouldSkip(name2) {
  return SKIP2.has(foldName(name2));
}
async function searchWorkspace(root, query, signal, onLayer) {
  if (!root) throw new Error("\u672A\u627E\u5230\u5DE5\u4F5C\u533A\u8DEF\u5F84");
  const q = foldName(query);
  let queue = ["."];
  for (let layer = 0; layer < MAX_LAYER && queue.length; layer += 1) {
    if (signal?.aborted) return;
    const next = [];
    for (const dir of queue) {
      if (signal?.aborted) return;
      const files = await listDir(root, dir, signal);
      const hits = [];
      for (const file of files) {
        if (shouldSkip(file.name)) continue;
        if (foldName(file.name).includes(q)) hits.push(file);
        if (file.isDirectory && !String(file.name).startsWith(".")) next.push(file.path);
      }
      if (hits.length) onLayer(hits);
    }
    queue = next;
  }
}
function pickFile(path) {
  suppressUntil = Date.now() + 400;
  replaceAtQueryWithFile(path);
}
function readTrigger() {
  if (Date.now() < suppressUntil) return null;
  const area = composerTextarea();
  if (!area || document.activeElement !== area) return null;
  return detectAtQuery(area.value ?? readDraft(), area.selectionStart ?? 0);
}
function menuStyle() {
  const card = composerCard();
  const area = composerTextarea();
  const box = (card || area)?.getBoundingClientRect();
  if (!box) return { display: "none" };
  const width = Math.min(440, Math.max(280, box.width - 36));
  return {
    position: "fixed",
    left: `${Math.max(12, box.left + 18)}px`,
    bottom: `${Math.max(12, window.innerHeight - box.top + 6)}px`,
    width: `${width}px`,
    zIndex: 80
  };
}
function FileMentionMenu() {
  const [open, setOpen] = (0, import_react5.useState)(false);
  const [query, setQuery] = (0, import_react5.useState)("");
  const [items, setItems] = (0, import_react5.useState)([]);
  const [active, setActive] = (0, import_react5.useState)(0);
  const [loading, setLoading] = (0, import_react5.useState)(false);
  const [error, setError] = (0, import_react5.useState)("");
  const [style, setStyle] = (0, import_react5.useState)({ display: "none" });
  const tokenRef = (0, import_react5.useRef)(0);
  (0, import_react5.useEffect)(() => {
    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const trigger = readTrigger();
        if (!trigger) {
          setOpen(false);
          return;
        }
        setQuery(trigger.query);
        setOpen(true);
        setStyle(menuStyle());
      });
    };
    const onPointer = (event) => {
      if (!event.target?.closest?.(".wf-mention-menu, textarea")) setOpen(false);
    };
    document.addEventListener("input", sync, true);
    document.addEventListener("keyup", sync, true);
    document.addEventListener("compositionend", sync, true);
    document.addEventListener("click", onPointer, true);
    document.addEventListener("selectionchange", sync);
    window.addEventListener("resize", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("input", sync, true);
      document.removeEventListener("keyup", sync, true);
      document.removeEventListener("compositionend", sync, true);
      document.removeEventListener("click", onPointer, true);
      document.removeEventListener("selectionchange", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  (0, import_react5.useEffect)(() => {
    if (!open) return void 0;
    const token = tokenRef.current + 1;
    tokenRef.current = token;
    const abort = new AbortController();
    const opened = openTabItems(query);
    setItems(opened);
    setActive(0);
    setError("");
    if (!query.trim()) {
      setLoading(false);
      return () => abort.abort();
    }
    setLoading(true);
    const seen = new Set(opened.map((row2) => row2.path));
    (async () => {
      const root = workspaceRoot(mentionCtx);
      try {
        await searchWorkspace(root, query, abort.signal, (files) => {
          if (tokenRef.current !== token) return;
          const extra = appendHits(seen, files, query);
          if (!extra.length) return;
          setItems((prev) => {
            const have = new Set(prev.map((row2) => row2.path));
            const next = [...prev];
            for (const row2 of extra) {
              if (have.has(row2.path)) continue;
              next.push(row2);
            }
            return next.slice(0, MAX_ROWS);
          });
        });
      } catch (reason) {
        if (abort.signal.aborted || tokenRef.current !== token) return;
        setError(reason instanceof Error ? reason.message : "\u65E0\u6CD5\u8BFB\u53D6\u5DE5\u4F5C\u533A");
      } finally {
        if (tokenRef.current === token) setLoading(false);
      }
    })();
    return () => abort.abort();
  }, [open, query]);
  (0, import_react5.useEffect)(() => {
    if (!open) return void 0;
    const onKey = (event) => {
      if (!open) return;
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (!items.length) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        event.stopPropagation();
        setActive((index) => (index + 1) % items.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        event.stopPropagation();
        setActive((index) => (index - 1 + items.length) % items.length);
      } else if (event.key === "Enter" || event.key === "Tab") {
        const row2 = items[active];
        if (!row2?.path) return;
        event.preventDefault();
        event.stopPropagation();
        pickFile(row2.path);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, items, active]);
  if (!open) return null;
  const empty = !items.length && !loading;
  const searchRoot = workspaceRoot(mentionCtx);
  const emptyText = error || (query.trim() ? `\u672A\u627E\u5230\u5339\u914D\u9879${searchRoot ? `\uFF08${searchRoot}\uFF09` : ""}` : "\u6682\u65E0\u6253\u5F00\u6587\u4EF6\uFF0C\u7EE7\u7EED\u8F93\u5165\u4EE5\u641C\u7D22\u5DE5\u4F5C\u533A");
  return import_react5.default.createElement(
    "div",
    {
      className: "wf-mention-menu",
      role: "listbox",
      style
    },
    items.map((row2, index) => import_react5.default.createElement(
      "button",
      {
        key: `${row2.path}:${index}`,
        type: "button",
        role: "option",
        className: `wf-mention-row${index === active ? " is-active" : ""}`,
        onMouseEnter: () => setActive(index),
        onMouseDown: (event) => event.preventDefault(),
        onClick: () => {
          pickFile(row2.path);
          setOpen(false);
        }
      },
      fileGlyph2(row2.name, row2.isDirectory),
      import_react5.default.createElement("span", { className: "wf-mention-name" }, row2.name),
      import_react5.default.createElement("span", { className: "wf-mention-path" }, row2.open ? "\u753B\u677F\u5DF2\u6253\u5F00" : parentPath(row2.path))
    )),
    empty ? import_react5.default.createElement("div", { className: "wf-mention-empty" }, emptyText) : null,
    loading ? import_react5.default.createElement("div", { className: "wf-mention-status" }, "\u6B63\u5728\u641C\u7D22\u5B50\u6587\u4EF6\u5939\u2026") : null
  );
}

// src/client/reference-preview.ts
var CHIP_SELECTOR = '[data-wf-chip], [data-composer-card] span[class*="_chip"]';
var SKIP_SELECTOR = "[data-composer-card], [data-composer-seat], [data-wf-chip], .wf-ref-pop, .wf-chip-pop, .wf-mention-menu";
var pluginCtx2 = null;
var popover = null;
var hoverChip = null;
var pendingChip = null;
var showTimer = 0;
var hideTimer = 0;
function bindPreviewCtx(ctx) {
  pluginCtx2 = ctx;
  return () => {
    if (pluginCtx2 === ctx) pluginCtx2 = null;
  };
}
function closestChip(target) {
  const el = target instanceof Element ? target : target?.parentElement;
  if (!el?.closest) return null;
  return el.closest(CHIP_SELECTOR);
}
function recordFromDataset(dataset) {
  if (!dataset) return null;
  const kind = dataset.wfKind === "quote" ? "quote" : "file";
  const path = String(dataset.wfPath || "");
  return {
    kind: kind === "quote" ? path === "AI\u56DE\u590D" ? "reply" : "canvas" : "file",
    label: String(dataset.wfLabel || path),
    path,
    lines: String(dataset.wfLines || ""),
    preview: String(dataset.wfPreview || path)
  };
}
function recordFromComposerChip(el) {
  const chips = Array.from(document.querySelectorAll('[data-composer-card] span[class*="_chip"]'));
  const index = chips.indexOf(el);
  if (index < 0) return null;
  const occurrences = readOccurrences();
  if (!occurrences.length) return null;
  const title = el.getAttribute("title") || el.textContent || "";
  const entry = occurrences.length === chips.length ? occurrences[index] : occurrences.find((occ) => occ.label === title);
  if (!entry || entry.source !== CHIP_SOURCE) return null;
  return referenceOf(entry.ref);
}
function recordOfChip(el) {
  const tagged = el.closest?.("[data-wf-chip]");
  if (tagged) return recordFromDataset(tagged.dataset);
  return recordFromComposerChip(el);
}
function headText(record) {
  if (record.kind === "reply") return `AI \u56DE\u590D\u539F\u6587${record.lines ? ` \xB7 ${record.lines}` : ""}`;
  if (record.kind === "canvas") return `${record.path}${record.lines ? ` \xB7 ${record.lines}` : ""}`;
  return record.path || record.label || "\u5F15\u7528";
}
function ensurePopover() {
  if (popover?.isConnected) return popover;
  popover = document.createElement("div");
  popover.className = "wf-ref-pop";
  popover.hidden = true;
  popover.addEventListener("pointerenter", cancelHide);
  popover.addEventListener("pointerleave", () => scheduleHide());
  document.body.append(popover);
  return popover;
}
function placePopover(anchor) {
  const pop = ensurePopover();
  const rect = anchor.getBoundingClientRect();
  pop.hidden = false;
  pop.style.visibility = "hidden";
  pop.style.left = "0px";
  pop.style.top = "0px";
  const box = pop.getBoundingClientRect();
  const width = box.width || 340;
  const height = box.height || 96;
  const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12));
  let top = rect.top - height - 8;
  if (top < 12) top = Math.min(window.innerHeight - height - 12, rect.bottom + 8);
  pop.style.left = `${left}px`;
  pop.style.top = `${Math.max(12, top)}px`;
  pop.style.visibility = "";
}
function showPreview(anchor, record) {
  if (!record) return;
  const pop = ensurePopover();
  const head = document.createElement("div");
  head.className = "wf-chip-pop-head";
  head.textContent = headText(record);
  const body = document.createElement("pre");
  body.className = "wf-chip-pop-body";
  body.textContent = String(record.preview || record.label || "");
  const hint = document.createElement("div");
  hint.className = "wf-ref-pop-hint";
  hint.textContent = "\u70B9\u51FB\u5B9A\u4F4D\u539F\u6587";
  pop.replaceChildren(head, body, hint);
  hoverChip = anchor;
  placePopover(anchor);
}
function hidePreview() {
  window.clearTimeout(showTimer);
  window.clearTimeout(hideTimer);
  showTimer = 0;
  hideTimer = 0;
  hoverChip = null;
  pendingChip = null;
  if (popover?.isConnected) popover.hidden = true;
}
function cancelHide() {
  window.clearTimeout(hideTimer);
}
function scheduleHide() {
  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(hidePreview, 240);
}
function scheduleShow(chip) {
  if (chip === pendingChip && showTimer) return;
  pendingChip = chip;
  window.clearTimeout(showTimer);
  cancelHide();
  showTimer = window.setTimeout(() => {
    showTimer = 0;
    const record = recordOfChip(chip);
    if (pendingChip !== chip) return;
    if (record) showPreview(chip, record);
  }, 180);
}
function parseLines(lines) {
  const match = String(lines || "").match(/L?(\d+)(?:\s*-\s*L?(\d+))?/);
  if (!match) return null;
  const from = Number(match[1]) || 1;
  const to = Number(match[2] || match[1]) || from;
  return { from: Math.min(from, to), to: Math.max(from, to) };
}
function lineOffset(allLines, lineNo) {
  let offset = 0;
  for (let index = 0; index < Math.min(lineNo - 1, allLines.length); index += 1) {
    offset += allLines[index].length + 1;
  }
  return offset;
}
function selectAreaLines(area, range) {
  const allLines = String(area.value || "").split("\n");
  const start = lineOffset(allLines, range.from);
  const end = lineOffset(allLines, range.to) + (allLines[range.to - 1]?.length ?? 0);
  try {
    area.focus();
    area.setSelectionRange(start, end);
    const lineHeight = Number.parseFloat(window.getComputedStyle(area).lineHeight) || 18;
    area.scrollTop = Math.max(0, lineHeight * (range.from - 3));
  } catch {
  }
}
function selectLinesWhenReady(lines) {
  const range = parseLines(lines);
  if (!range) return;
  let tries = 0;
  const tick = () => {
    const area = document.querySelector("textarea.wf-code");
    if (!area) {
      tries += 1;
      if (tries < 90) window.requestAnimationFrame(tick);
      return;
    }
    selectAreaLines(area, range);
  };
  window.requestAnimationFrame(tick);
}
function openCanvasReference(record) {
  const target = record.abs || record.path;
  if (!target) return false;
  const workspaces = pluginCtx2?.get?.("workspaces");
  Promise.resolve(openAbsoluteInCanvas(target, workspaces)).catch(() => {
  });
  if (record.lines) selectLinesWhenReady(record.lines);
  return true;
}
function skipNode(node) {
  const el = node?.parentElement;
  return Boolean(el?.closest?.(SKIP_SELECTOR));
}
function highlightTranscript(passage) {
  const needle = String(passage || "").trim();
  if (!needle) return false;
  const scope = document.querySelector("[data-conversation-scroll]") || document.body;
  const probes = [needle.slice(0, 24), needle.slice(0, 12), needle.slice(0, 6)].filter(Boolean);
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const value = node.nodeValue || "";
    if (value.length >= 2 && !skipNode(node)) {
      for (const probe of probes) {
        const at = value.indexOf(probe);
        if (at < 0) continue;
        const range = document.createRange();
        range.setStart(node, at);
        range.setEnd(node, Math.min(value.length, at + needle.length));
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        node.parentElement?.scrollIntoView({ block: "center", behavior: "smooth" });
        return true;
      }
    }
    node = walker.nextNode();
  }
  return false;
}
function focusReference(record) {
  if (!record) return false;
  hidePreview();
  if (record.kind === "reply") return highlightTranscript(record.preview);
  if (record.kind === "canvas" || record.kind === "file") return openCanvasReference(record);
  return highlightTranscript(record.preview);
}
function openReferenceByRef(ref) {
  return focusReference(referenceOf(ref));
}
function bindReferencePreview() {
  const onOver = (event) => {
    const chip = closestChip(event.target);
    if (!chip || chip === hoverChip) return;
    scheduleShow(chip);
  };
  const onOut = (event) => {
    const chip = closestChip(event.target);
    if (!chip) return;
    const to = event.relatedTarget;
    if (to && (chip.contains(to) || popover?.contains(to))) return;
    scheduleHide();
  };
  const onClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (event.target?.closest?.(".wf-file-chip-x")) return;
    const chip = closestChip(event.target);
    if (!chip || !chip.matches("[data-wf-chip]")) return;
    const record = recordOfChip(chip);
    if (!record) return;
    event.preventDefault();
    focusReference(record);
  };
  const onScroll = () => hidePreview();
  document.addEventListener("pointerover", onOver, true);
  document.addEventListener("pointerout", onOut, true);
  document.addEventListener("click", onClick, true);
  window.addEventListener("scroll", onScroll, true);
  window.addEventListener("resize", onScroll);
  return () => {
    document.removeEventListener("pointerover", onOver, true);
    document.removeEventListener("pointerout", onOut, true);
    document.removeEventListener("click", onClick, true);
    window.removeEventListener("scroll", onScroll, true);
    window.removeEventListener("resize", onScroll);
    hidePreview();
    popover?.remove();
    popover = null;
  };
}

// src/client/plugin.ts
var FILE_ICON = '<svg viewBox="0 0 24 24"><path d="M4 5.5h6l2 2H20v11H4z"/><path d="M4 7.5h16"/></svg>';
function sessionsOf(ctx) {
  return ctx.get?.("sessions") ?? workspacesOf(ctx)?.sessions ?? ctx.sessions;
}
function isAgentRunning(ctx) {
  const list = sessionsOf(ctx)?.list?.getSnapshot?.();
  const rows = list?.byId ? Object.values(list.byId) : [];
  if (rows.some((row2) => row2?.running)) return true;
  const current = list?.current && list.byId?.[list.current];
  return Boolean(current?.running);
}
function workspacesOf(ctx) {
  return ctx.get?.("workspaces") ?? ctx.workspaces;
}
function workspacePath(row2, ctx) {
  const title = row2.querySelector('[class*="_title"]')?.textContent?.trim();
  const items = workspacesOf(ctx)?.list?.getSnapshot?.()?.items ?? [];
  if (title && items.length) {
    const exact = items.find((item) => item.title === title);
    if (exact?.path) return exact.path;
    const byBase = items.find((item) => {
      const base = String(item.path || "").replace(/\\/g, "/").split("/").filter(Boolean).pop();
      return base === title;
    });
    if (byBase?.path) return byBase.path;
  }
  const sessions = workspacesOf(ctx)?.sessions?.list?.getSnapshot?.();
  const current = sessions?.current;
  const cwd = current && sessions?.byId?.[current]?.cwd;
  if (cwd) return cwd;
  return items[0]?.path || "";
}
function makeFilesButton() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "wf-row-action";
  button.title = "\u6253\u5F00\u6587\u4EF6";
  button.setAttribute("aria-label", "\u6253\u5F00\u6587\u4EF6");
  button.dataset.workspaceFilesAction = "files";
  button.innerHTML = FILE_ICON;
  return button;
}
function injectRowActions(ctx) {
  const rows = document.querySelectorAll('[class*="_projectRow"]');
  for (const row2 of rows) {
    const actions = row2.querySelector('[class*="_rowActions"]');
    if (!actions) continue;
    let host = row2.querySelector("[data-workspace-files-row]");
    if (!host) {
      host = document.createElement("span");
      host.dataset.workspaceFilesRow = "1";
      host.style.display = "inline-flex";
      const button = makeFilesButton();
      const sample = actions.querySelector("button");
      if (sample?.className) button.className = `${sample.className} wf-row-action`;
      host.append(button);
      actions.insertBefore(host, actions.firstChild);
    }
    const filesButton = host.querySelector('[data-workspace-files-action="files"]');
    filesButton.classList.toggle("is-active", state.panel === "files" && !state.closing);
    const path = workspacePath(row2, ctx);
    filesButton.onpointerdown = (event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    filesButton.onclick = (event) => {
      event.preventDefault();
      event.stopPropagation();
      openFiles(path || workspacePath(row2, ctx));
    };
  }
}
function registerOpenFilesMenu(ctx) {
  const menus = ctx.get?.("contextMenus");
  if (!menus?.register) return null;
  try {
    const dispose = menus.register({
      id: "codereader.open-files",
      target: "workspace",
      order: 40,
      resolve: (target) => {
        const path = typeof target?.path === "string" ? target.path : "";
        if (!path) return [];
        return [
          {
            id: "open-files",
            label: "\u6253\u5F00\u6587\u4EF6",
            run: () => {
              openFiles(path);
            }
          },
          {
            id: "open-terminal",
            label: "\u6253\u5F00\u7EC8\u7AEF",
            run: () => {
              openTerminal(path);
            }
          }
        ];
      }
    });
    return typeof dispose === "function" ? dispose : () => {
    };
  } catch (error) {
    console.error("[workspace-files] \u6253\u5F00\u6587\u4EF6\u83DC\u5355\u6CE8\u518C\u5931\u8D25\uFF1A", error);
    return () => {
    };
  }
}
function assignFn(target, key, value) {
  try {
    target[key] = value;
    if (target[key] === value) return true;
  } catch {
  }
  try {
    Object.defineProperty(target, key, { configurable: true, writable: true, value });
    return target[key] === value;
  } catch {
    return false;
  }
}
function interceptOpen(path, workspaces) {
  return openAbsoluteInCanvas(path, workspaces);
}
function patchOpenPath(ctx) {
  const workspaces = workspacesOf(ctx);
  if (!workspaces) return false;
  let ok = false;
  if (typeof workspaces.openPath === "function" && !workspaces.openPath.__wfPatched) {
    const original = workspaces.openPath.bind(workspaces);
    const patched = async (path, ...rest) => {
      if (getPrefs().openWith === "canvas") {
        await interceptOpen(path, workspaces);
        return;
      }
      return original(path, ...rest);
    };
    patched.__wfPatched = true;
    ok = assignFn(workspaces, "openPath", patched) || ok;
  }
  const proto = Object.getPrototypeOf(workspaces);
  if (proto && proto !== Object.prototype && typeof proto.openPath === "function" && !proto.openPath.__wfPatched) {
    const original = proto.openPath;
    const patched = async function(path, ...rest) {
      if (getPrefs().openWith === "canvas") {
        await interceptOpen(path, this);
        return;
      }
      return original.apply(this, [path, ...rest]);
    };
    patched.__wfPatched = true;
    ok = assignFn(proto, "openPath", patched) || ok;
  }
  const hostApi = workspaces.api?.host;
  if (hostApi && typeof hostApi.openPath === "function" && !hostApi.openPath.__wfPatched) {
    const original = hostApi.openPath.bind(hostApi);
    const patched = async (payload, ...rest) => {
      const path = typeof payload === "string" ? payload : payload?.path;
      if (getPrefs().openWith === "canvas" && path) {
        await interceptOpen(path, workspaces);
        return { result: { ok: true, value: {} } };
      }
      return original(payload, ...rest);
    };
    patched.__wfPatched = true;
    ok = assignFn(hostApi, "openPath", patched) || ok;
  }
  return ok || workspaces.openPath?.__wfPatched || workspaces.api?.host?.openPath?.__wfPatched;
}
function SettingsSection() {
  return import_react6.default.createElement(FileSettingsPage, {
    onBack: null,
    onChange: (next) => applyTheme(next.theme)
  });
}
var name = "workspace-files-client";
var inject = ["slots", "sessions", "workspaces"];
function apply(ctx) {
  ctx.effect(() => {
    const style = document.createElement("style");
    style.dataset.plugin = "workspace-files";
    style.textContent = `${setiFontFaceCss()}
${WORKSPACE_FILES_CSS}`;
    document.head.appendChild(style);
    return () => style.remove();
  });
  ctx.effect(() => {
    const opts = { capture: true };
    window.addEventListener("keydown", saveActiveFromKeyboard, opts);
    document.addEventListener("keydown", saveActiveFromKeyboard, opts);
    return () => {
      window.removeEventListener("keydown", saveActiveFromKeyboard, opts);
      document.removeEventListener("keydown", saveActiveFromKeyboard, opts);
    };
  });
  ctx.effect(() => {
    const sync = () => injectRowActions(ctx);
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { childList: true, subtree: true });
    state.listeners.add(sync);
    const offWorkspaces = workspacesOf(ctx)?.list?.subscribe?.(sync);
    sync();
    return () => {
      observer.disconnect();
      state.listeners.delete(sync);
      offWorkspaces?.();
    };
  });
  ctx.effect(() => {
    let dispose = registerOpenFilesMenu(ctx);
    if (dispose) return dispose;
    const timer = window.setInterval(() => {
      dispose = registerOpenFilesMenu(ctx);
      if (dispose) window.clearInterval(timer);
    }, 300);
    const stop = window.setTimeout(() => window.clearInterval(timer), 2e4);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(stop);
      dispose?.();
    };
  });
  ctx.effect(() => {
    const sync = () => setAgentRunning(isAgentRunning(ctx));
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { childList: true, subtree: true });
    const offSessions = sessionsOf(ctx)?.list?.subscribe?.(sync);
    const timer = window.setInterval(sync, 400);
    sync();
    return () => {
      observer.disconnect();
      offSessions?.();
      window.clearInterval(timer);
    };
  });
  ctx.effect(() => {
    patchOpenPath(ctx);
    const started = Date.now();
    const timer = window.setInterval(() => {
      if (patchOpenPath(ctx) || Date.now() - started > 2e4) window.clearInterval(timer);
    }, 300);
    return () => window.clearInterval(timer);
  });
  ctx.slots.inject("settings.section", () => ctx.slots.register(
    { name: "settings.section", id: "workspace-files-settings", order: 40, label: "\u6587\u4EF6\u6811\u8BBE\u7F6E" },
    SettingsSection
  ));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register(
    { name: "shell.overlay", id: "workspace-files-ide", order: 90 },
    IdeLayer
  ));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register(
    { name: "shell.overlay", id: "workspace-files-mentions", order: 91 },
    FileMentionMenu
  ));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register(
    { name: "shell.overlay", id: "workspace-files-reply-select", order: 92 },
    ReplySelectionBubble
  ));
  ctx.slots.inject("conversation.input.dock", () => ctx.slots.register(
    { name: "conversation.input.dock", id: "workspace-files-composer-bridge", order: 5, label: "\u8F93\u5165\u6846\u5F15\u7528\u6865" },
    ComposerBridge
  ));
  ctx.effect(() => bindMentionCtx(ctx));
  ctx.effect(() => bindPluginCtx(ctx));
  ctx.effect(() => bindPreviewCtx(ctx));
  ctx.effect(() => bindReferencePreview());
  ctx.effect(() => bindConversationDecorate());
  ctx.effect(() => bindComposerDrop());
  ctx.effect(() => {
    const triggers = ctx.get?.("inputTriggers");
    if (!triggers?.registerSource) return () => {
    };
    try {
      const off = triggers.registerSource(referenceSource({
        openReference: (_session, reference) => openReferenceByRef(reference?.ref)
      }));
      const resetReady = markReferenceSourceReady(true);
      return () => {
        resetReady();
        if (typeof off === "function") off();
      };
    } catch (error) {
      console.error("[workspace-files] \u5F15\u7528 chip \u6765\u6E90\u6CE8\u518C\u5931\u8D25\uFF1A", error);
      return () => {
      };
    }
  });
}
var plugin_default = { name, inject, apply };
return module.exports; } });
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL2NsaWVudC9wbHVnaW4udHMiLCAic3JjL2NsaWVudC9kZXNpZ24tc3lzdGVtLnRzIiwgInNyYy9jbGllbnQvc2V0aS92cy1zZXRpLWljb24tdGhlbWUuanNvbiIsICJzcmMvY2xpZW50L2ZpbGUtaWNvbnMudHMiLCAic3JjL2NsaWVudC9wcmVmcy50cyIsICJzcmMvY2xpZW50L3NldHRpbmdzLXBhZ2UudHMiLCAic3JjL2NsaWVudC9jb21wb3Nlci11aS50cyIsICJzcmMvY2xpZW50L3JlZmVyZW5jZS1jb2RlYy50cyIsICJzcmMvY2xpZW50L2NvbXBvc2VyLnRzIiwgInNyYy9jbGllbnQvY29udmVyc2F0aW9uLXVpLnRzIiwgInNyYy9jbGllbnQvbWVudGlvbi1tZW51LnRzIiwgInNyYy9jbGllbnQvdmlld3MudHMiLCAic3JjL2NsaWVudC9oaWdobGlnaHQudHMiLCAic3JjL2NsaWVudC9yZWZlcmVuY2UtcHJldmlldy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLyoqXG4gKiBcdTVERTVcdTRGNUNcdTUzM0FcdTY1ODdcdTRFRjZcdTU5MzlcdTg4NENcdUZGMUFcdTU3MjhcdTMwMENcdTY1QjBcdTRGMUFcdThCRERcdTMwMERcdTYzMDlcdTk0QUVcdTVERTZcdTRGQTdcdTY1M0VcdTMwMENcdTYyNTNcdTVGMDBcdTY1ODdcdTRFRjZcdTMwMERcdTMwMDJcbiAqIFx1NjJFNlx1NjIyQVx1NEVBN1x1NzI2OVx1OERFRlx1NUY4NFx1NzY4NFx1N0NGQlx1N0VERlx1NjI1M1x1NUYwMFx1RkYwQ1x1NTNFRlx1NjUzOVx1NEUzQVx1NTcyOFx1NzUzQlx1Njc3Rlx1NEUyRFx1NjI1M1x1NUYwMFx1RkYxQlx1ODFFQVx1NUI5QVx1NEU0OSBAIFx1NjU4N1x1NEVGNlx1ODNEQ1x1NTM1NVx1MzAwMlxuICovXG4vLyBAdHMtbm9jaGVja1xuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuaW1wb3J0IHR5cGUgeyBDb250ZXh0IH0gZnJvbSAnQGRlZXBzZWVrLWFpL2NvcmRpcydcbmltcG9ydCB7IFdPUktTUEFDRV9GSUxFU19DU1MgfSBmcm9tICcuL2Rlc2lnbi1zeXN0ZW0nXG5pbXBvcnQgeyBzZXRpRm9udEZhY2VDc3MgfSBmcm9tICcuL2ZpbGUtaWNvbnMnXG5pbXBvcnQgeyBnZXRQcmVmcyB9IGZyb20gJy4vcHJlZnMnXG5pbXBvcnQgeyBGaWxlU2V0dGluZ3NQYWdlIH0gZnJvbSAnLi9zZXR0aW5ncy1wYWdlJ1xuaW1wb3J0IHsgQ29tcG9zZXJCcmlkZ2UgfSBmcm9tICcuL2NvbXBvc2VyLXVpJ1xuaW1wb3J0IHsgYmluZENvbXBvc2VyRHJvcCwgYmluZFBsdWdpbkN0eCB9IGZyb20gJy4vY29tcG9zZXInXG5pbXBvcnQgeyBiaW5kQ29udmVyc2F0aW9uRGVjb3JhdGUsIFJlcGx5U2VsZWN0aW9uQnViYmxlIH0gZnJvbSAnLi9jb252ZXJzYXRpb24tdWknXG5pbXBvcnQgeyBiaW5kTWVudGlvbkN0eCwgRmlsZU1lbnRpb25NZW51IH0gZnJvbSAnLi9tZW50aW9uLW1lbnUnXG5pbXBvcnQgeyByZWZlcmVuY2VTb3VyY2UsIG1hcmtSZWZlcmVuY2VTb3VyY2VSZWFkeSB9IGZyb20gJy4vcmVmZXJlbmNlLWNvZGVjJ1xuaW1wb3J0IHsgYmluZFByZXZpZXdDdHgsIGJpbmRSZWZlcmVuY2VQcmV2aWV3LCBvcGVuUmVmZXJlbmNlQnlSZWYgfSBmcm9tICcuL3JlZmVyZW5jZS1wcmV2aWV3J1xuaW1wb3J0IHsgYXBwbHlUaGVtZSwgSWRlTGF5ZXIsIG9wZW5BYnNvbHV0ZUluQ2FudmFzLCBvcGVuRmlsZXMsIG9wZW5UZXJtaW5hbCwgc2F2ZUFjdGl2ZUZyb21LZXlib2FyZCwgc2V0QWdlbnRSdW5uaW5nLCBzdGF0ZSB9IGZyb20gJy4vdmlld3MnXG5cbmNvbnN0IEZJTEVfSUNPTiA9ICc8c3ZnIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cGF0aCBkPVwiTTQgNS41aDZsMiAySDIwdjExSDR6XCIvPjxwYXRoIGQ9XCJNNCA3LjVoMTZcIi8+PC9zdmc+J1xuXG5mdW5jdGlvbiBzZXNzaW9uc09mKGN0eCkge1xuICByZXR1cm4gY3R4LmdldD8uKCdzZXNzaW9ucycpID8/IHdvcmtzcGFjZXNPZihjdHgpPy5zZXNzaW9ucyA/PyBjdHguc2Vzc2lvbnNcbn1cblxuZnVuY3Rpb24gaXNBZ2VudFJ1bm5pbmcoY3R4KSB7XG4gIGNvbnN0IGxpc3QgPSBzZXNzaW9uc09mKGN0eCk/Lmxpc3Q/LmdldFNuYXBzaG90Py4oKVxuICBjb25zdCByb3dzID0gbGlzdD8uYnlJZCA/IE9iamVjdC52YWx1ZXMobGlzdC5ieUlkKSA6IFtdXG4gIGlmIChyb3dzLnNvbWUoKHJvdykgPT4gcm93Py5ydW5uaW5nKSkgcmV0dXJuIHRydWVcbiAgY29uc3QgY3VycmVudCA9IGxpc3Q/LmN1cnJlbnQgJiYgbGlzdC5ieUlkPy5bbGlzdC5jdXJyZW50XVxuICByZXR1cm4gQm9vbGVhbihjdXJyZW50Py5ydW5uaW5nKVxufVxuXG5mdW5jdGlvbiB3b3Jrc3BhY2VzT2YoY3R4KSB7XG4gIHJldHVybiBjdHguZ2V0Py4oJ3dvcmtzcGFjZXMnKSA/PyBjdHgud29ya3NwYWNlc1xufVxuXG5mdW5jdGlvbiB3b3Jrc3BhY2VQYXRoKHJvdywgY3R4KSB7XG4gIGNvbnN0IHRpdGxlID0gcm93LnF1ZXJ5U2VsZWN0b3IoJ1tjbGFzcyo9XCJfdGl0bGVcIl0nKT8udGV4dENvbnRlbnQ/LnRyaW0oKVxuICBjb25zdCBpdGVtcyA9IHdvcmtzcGFjZXNPZihjdHgpPy5saXN0Py5nZXRTbmFwc2hvdD8uKCk/Lml0ZW1zID8/IFtdXG4gIGlmICh0aXRsZSAmJiBpdGVtcy5sZW5ndGgpIHtcbiAgICBjb25zdCBleGFjdCA9IGl0ZW1zLmZpbmQoKGl0ZW0pID0+IGl0ZW0udGl0bGUgPT09IHRpdGxlKVxuICAgIGlmIChleGFjdD8ucGF0aCkgcmV0dXJuIGV4YWN0LnBhdGhcbiAgICBjb25zdCBieUJhc2UgPSBpdGVtcy5maW5kKChpdGVtKSA9PiB7XG4gICAgICBjb25zdCBiYXNlID0gU3RyaW5nKGl0ZW0ucGF0aCB8fCAnJykucmVwbGFjZSgvXFxcXC9nLCAnLycpLnNwbGl0KCcvJykuZmlsdGVyKEJvb2xlYW4pLnBvcCgpXG4gICAgICByZXR1cm4gYmFzZSA9PT0gdGl0bGVcbiAgICB9KVxuICAgIGlmIChieUJhc2U/LnBhdGgpIHJldHVybiBieUJhc2UucGF0aFxuICB9XG4gIGNvbnN0IHNlc3Npb25zID0gd29ya3NwYWNlc09mKGN0eCk/LnNlc3Npb25zPy5saXN0Py5nZXRTbmFwc2hvdD8uKClcbiAgY29uc3QgY3VycmVudCA9IHNlc3Npb25zPy5jdXJyZW50XG4gIGNvbnN0IGN3ZCA9IGN1cnJlbnQgJiYgc2Vzc2lvbnM/LmJ5SWQ/LltjdXJyZW50XT8uY3dkXG4gIGlmIChjd2QpIHJldHVybiBjd2RcbiAgcmV0dXJuIGl0ZW1zWzBdPy5wYXRoIHx8ICcnXG59XG5cbmZ1bmN0aW9uIG1ha2VGaWxlc0J1dHRvbigpIHtcbiAgY29uc3QgYnV0dG9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJylcbiAgYnV0dG9uLnR5cGUgPSAnYnV0dG9uJ1xuICBidXR0b24uY2xhc3NOYW1lID0gJ3dmLXJvdy1hY3Rpb24nXG4gIGJ1dHRvbi50aXRsZSA9ICdcdTYyNTNcdTVGMDBcdTY1ODdcdTRFRjYnXG4gIGJ1dHRvbi5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCAnXHU2MjUzXHU1RjAwXHU2NTg3XHU0RUY2JylcbiAgYnV0dG9uLmRhdGFzZXQud29ya3NwYWNlRmlsZXNBY3Rpb24gPSAnZmlsZXMnXG4gIGJ1dHRvbi5pbm5lckhUTUwgPSBGSUxFX0lDT05cbiAgcmV0dXJuIGJ1dHRvblxufVxuXG5mdW5jdGlvbiBpbmplY3RSb3dBY3Rpb25zKGN0eCkge1xuICAvLyBcdTVGNTNcdTUyNERcdTRGQTdcdTY4MEZcdTg4NENcdTc2ODQgY2xhc3MgXHU0RUNEXHU2NjJGIGAqX3Byb2plY3RSb3dgXHVGRjBDXHU0RjQ2XHU0RTBEXHU1MThEXHU1RTI2IHJvbGU9XCJ0cmVlaXRlbVwiXHUzMDAyXG4gIGNvbnN0IHJvd3MgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCdbY2xhc3MqPVwiX3Byb2plY3RSb3dcIl0nKVxuICBmb3IgKGNvbnN0IHJvdyBvZiByb3dzKSB7XG4gICAgY29uc3QgYWN0aW9ucyA9IHJvdy5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwiX3Jvd0FjdGlvbnNcIl0nKVxuICAgIGlmICghYWN0aW9ucykgY29udGludWVcbiAgICBsZXQgaG9zdCA9IHJvdy5xdWVyeVNlbGVjdG9yKCdbZGF0YS13b3Jrc3BhY2UtZmlsZXMtcm93XScpXG4gICAgaWYgKCFob3N0KSB7XG4gICAgICBob3N0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpXG4gICAgICBob3N0LmRhdGFzZXQud29ya3NwYWNlRmlsZXNSb3cgPSAnMSdcbiAgICAgIGhvc3Quc3R5bGUuZGlzcGxheSA9ICdpbmxpbmUtZmxleCdcbiAgICAgIGNvbnN0IGJ1dHRvbiA9IG1ha2VGaWxlc0J1dHRvbigpXG4gICAgICBjb25zdCBzYW1wbGUgPSBhY3Rpb25zLnF1ZXJ5U2VsZWN0b3IoJ2J1dHRvbicpXG4gICAgICBpZiAoc2FtcGxlPy5jbGFzc05hbWUpIGJ1dHRvbi5jbGFzc05hbWUgPSBgJHtzYW1wbGUuY2xhc3NOYW1lfSB3Zi1yb3ctYWN0aW9uYFxuICAgICAgaG9zdC5hcHBlbmQoYnV0dG9uKVxuICAgICAgYWN0aW9ucy5pbnNlcnRCZWZvcmUoaG9zdCwgYWN0aW9ucy5maXJzdENoaWxkKVxuICAgIH1cbiAgICBjb25zdCBmaWxlc0J1dHRvbiA9IGhvc3QucXVlcnlTZWxlY3RvcignW2RhdGEtd29ya3NwYWNlLWZpbGVzLWFjdGlvbj1cImZpbGVzXCJdJylcbiAgICBmaWxlc0J1dHRvbi5jbGFzc0xpc3QudG9nZ2xlKCdpcy1hY3RpdmUnLCBzdGF0ZS5wYW5lbCA9PT0gJ2ZpbGVzJyAmJiAhc3RhdGUuY2xvc2luZylcbiAgICBjb25zdCBwYXRoID0gd29ya3NwYWNlUGF0aChyb3csIGN0eClcbiAgICBmaWxlc0J1dHRvbi5vbnBvaW50ZXJkb3duID0gKGV2ZW50KSA9PiB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKVxuICAgIH1cbiAgICBmaWxlc0J1dHRvbi5vbmNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKVxuICAgICAgb3BlbkZpbGVzKHBhdGggfHwgd29ya3NwYWNlUGF0aChyb3csIGN0eCkpXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHJlZ2lzdGVyT3BlbkZpbGVzTWVudShjdHgpIHtcbiAgY29uc3QgbWVudXMgPSBjdHguZ2V0Py4oJ2NvbnRleHRNZW51cycpXG4gIGlmICghbWVudXM/LnJlZ2lzdGVyKSByZXR1cm4gbnVsbFxuICB0cnkge1xuICAgIGNvbnN0IGRpc3Bvc2UgPSBtZW51cy5yZWdpc3Rlcih7XG4gICAgICBpZDogJ2NvZGVyZWFkZXIub3Blbi1maWxlcycsXG4gICAgICB0YXJnZXQ6ICd3b3Jrc3BhY2UnLFxuICAgICAgb3JkZXI6IDQwLFxuICAgICAgcmVzb2x2ZTogKHRhcmdldCkgPT4ge1xuICAgICAgICBjb25zdCBwYXRoID0gdHlwZW9mIHRhcmdldD8ucGF0aCA9PT0gJ3N0cmluZycgPyB0YXJnZXQucGF0aCA6ICcnXG4gICAgICAgIGlmICghcGF0aCkgcmV0dXJuIFtdXG4gICAgICAgIHJldHVybiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdvcGVuLWZpbGVzJyxcbiAgICAgICAgICAgIGxhYmVsOiAnXHU2MjUzXHU1RjAwXHU2NTg3XHU0RUY2JyxcbiAgICAgICAgICAgIHJ1bjogKCkgPT4geyBvcGVuRmlsZXMocGF0aCkgfSxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnb3Blbi10ZXJtaW5hbCcsXG4gICAgICAgICAgICBsYWJlbDogJ1x1NjI1M1x1NUYwMFx1N0VDOFx1N0FFRicsXG4gICAgICAgICAgICBydW46ICgpID0+IHsgb3BlblRlcm1pbmFsKHBhdGgpIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXVxuICAgICAgfSxcbiAgICB9KVxuICAgIHJldHVybiB0eXBlb2YgZGlzcG9zZSA9PT0gJ2Z1bmN0aW9uJyA/IGRpc3Bvc2UgOiAoKSA9PiB7fVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoJ1t3b3Jrc3BhY2UtZmlsZXNdIFx1NjI1M1x1NUYwMFx1NjU4N1x1NEVGNlx1ODNEQ1x1NTM1NVx1NkNFOFx1NTE4Q1x1NTkzMVx1OEQyNVx1RkYxQScsIGVycm9yKVxuICAgIHJldHVybiAoKSA9PiB7fVxuICB9XG59XG5cbmZ1bmN0aW9uIGFzc2lnbkZuKHRhcmdldCwga2V5LCB2YWx1ZSkge1xuICB0cnkge1xuICAgIHRhcmdldFtrZXldID0gdmFsdWVcbiAgICBpZiAodGFyZ2V0W2tleV0gPT09IHZhbHVlKSByZXR1cm4gdHJ1ZVxuICB9IGNhdGNoIHsgLyogZnJvemVuICovIH1cbiAgdHJ5IHtcbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkodGFyZ2V0LCBrZXksIHsgY29uZmlndXJhYmxlOiB0cnVlLCB3cml0YWJsZTogdHJ1ZSwgdmFsdWUgfSlcbiAgICByZXR1cm4gdGFyZ2V0W2tleV0gPT09IHZhbHVlXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZVxuICB9XG59XG5cbmZ1bmN0aW9uIGludGVyY2VwdE9wZW4ocGF0aCwgd29ya3NwYWNlcykge1xuICByZXR1cm4gb3BlbkFic29sdXRlSW5DYW52YXMocGF0aCwgd29ya3NwYWNlcylcbn1cblxuZnVuY3Rpb24gcGF0Y2hPcGVuUGF0aChjdHgpIHtcbiAgY29uc3Qgd29ya3NwYWNlcyA9IHdvcmtzcGFjZXNPZihjdHgpXG4gIGlmICghd29ya3NwYWNlcykgcmV0dXJuIGZhbHNlXG4gIGxldCBvayA9IGZhbHNlXG5cbiAgaWYgKHR5cGVvZiB3b3Jrc3BhY2VzLm9wZW5QYXRoID09PSAnZnVuY3Rpb24nICYmICF3b3Jrc3BhY2VzLm9wZW5QYXRoLl9fd2ZQYXRjaGVkKSB7XG4gICAgY29uc3Qgb3JpZ2luYWwgPSB3b3Jrc3BhY2VzLm9wZW5QYXRoLmJpbmQod29ya3NwYWNlcylcbiAgICBjb25zdCBwYXRjaGVkID0gYXN5bmMgKHBhdGgsIC4uLnJlc3QpID0+IHtcbiAgICAgIGlmIChnZXRQcmVmcygpLm9wZW5XaXRoID09PSAnY2FudmFzJykge1xuICAgICAgICBhd2FpdCBpbnRlcmNlcHRPcGVuKHBhdGgsIHdvcmtzcGFjZXMpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuICAgICAgcmV0dXJuIG9yaWdpbmFsKHBhdGgsIC4uLnJlc3QpXG4gICAgfVxuICAgIHBhdGNoZWQuX193ZlBhdGNoZWQgPSB0cnVlXG4gICAgb2sgPSBhc3NpZ25Gbih3b3Jrc3BhY2VzLCAnb3BlblBhdGgnLCBwYXRjaGVkKSB8fCBva1xuICB9XG5cbiAgY29uc3QgcHJvdG8gPSBPYmplY3QuZ2V0UHJvdG90eXBlT2Yod29ya3NwYWNlcylcbiAgaWYgKHByb3RvICYmIHByb3RvICE9PSBPYmplY3QucHJvdG90eXBlICYmIHR5cGVvZiBwcm90by5vcGVuUGF0aCA9PT0gJ2Z1bmN0aW9uJyAmJiAhcHJvdG8ub3BlblBhdGguX193ZlBhdGNoZWQpIHtcbiAgICBjb25zdCBvcmlnaW5hbCA9IHByb3RvLm9wZW5QYXRoXG4gICAgY29uc3QgcGF0Y2hlZCA9IGFzeW5jIGZ1bmN0aW9uKHBhdGgsIC4uLnJlc3QpIHtcbiAgICAgIGlmIChnZXRQcmVmcygpLm9wZW5XaXRoID09PSAnY2FudmFzJykge1xuICAgICAgICBhd2FpdCBpbnRlcmNlcHRPcGVuKHBhdGgsIHRoaXMpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuICAgICAgcmV0dXJuIG9yaWdpbmFsLmFwcGx5KHRoaXMsIFtwYXRoLCAuLi5yZXN0XSlcbiAgICB9XG4gICAgcGF0Y2hlZC5fX3dmUGF0Y2hlZCA9IHRydWVcbiAgICBvayA9IGFzc2lnbkZuKHByb3RvLCAnb3BlblBhdGgnLCBwYXRjaGVkKSB8fCBva1xuICB9XG5cbiAgY29uc3QgaG9zdEFwaSA9IHdvcmtzcGFjZXMuYXBpPy5ob3N0XG4gIGlmIChob3N0QXBpICYmIHR5cGVvZiBob3N0QXBpLm9wZW5QYXRoID09PSAnZnVuY3Rpb24nICYmICFob3N0QXBpLm9wZW5QYXRoLl9fd2ZQYXRjaGVkKSB7XG4gICAgY29uc3Qgb3JpZ2luYWwgPSBob3N0QXBpLm9wZW5QYXRoLmJpbmQoaG9zdEFwaSlcbiAgICBjb25zdCBwYXRjaGVkID0gYXN5bmMgKHBheWxvYWQsIC4uLnJlc3QpID0+IHtcbiAgICAgIGNvbnN0IHBhdGggPSB0eXBlb2YgcGF5bG9hZCA9PT0gJ3N0cmluZycgPyBwYXlsb2FkIDogcGF5bG9hZD8ucGF0aFxuICAgICAgaWYgKGdldFByZWZzKCkub3BlbldpdGggPT09ICdjYW52YXMnICYmIHBhdGgpIHtcbiAgICAgICAgYXdhaXQgaW50ZXJjZXB0T3BlbihwYXRoLCB3b3Jrc3BhY2VzKVxuICAgICAgICByZXR1cm4geyByZXN1bHQ6IHsgb2s6IHRydWUsIHZhbHVlOiB7fSB9IH1cbiAgICAgIH1cbiAgICAgIHJldHVybiBvcmlnaW5hbChwYXlsb2FkLCAuLi5yZXN0KVxuICAgIH1cbiAgICBwYXRjaGVkLl9fd2ZQYXRjaGVkID0gdHJ1ZVxuICAgIG9rID0gYXNzaWduRm4oaG9zdEFwaSwgJ29wZW5QYXRoJywgcGF0Y2hlZCkgfHwgb2tcbiAgfVxuXG4gIHJldHVybiBvayB8fCB3b3Jrc3BhY2VzLm9wZW5QYXRoPy5fX3dmUGF0Y2hlZCB8fCB3b3Jrc3BhY2VzLmFwaT8uaG9zdD8ub3BlblBhdGg/Ll9fd2ZQYXRjaGVkXG59XG5cbmZ1bmN0aW9uIFNldHRpbmdzU2VjdGlvbigpIHtcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoRmlsZVNldHRpbmdzUGFnZSwge1xuICAgIG9uQmFjazogbnVsbCxcbiAgICBvbkNoYW5nZTogKG5leHQpID0+IGFwcGx5VGhlbWUobmV4dC50aGVtZSksXG4gIH0pXG59XG5cbmV4cG9ydCBjb25zdCBuYW1lID0gJ3dvcmtzcGFjZS1maWxlcy1jbGllbnQnXG4vLyBzZXNzaW9ucy93b3Jrc3BhY2VzIG11c3QgYmUgaW5qZWN0ZWQ6IGNvcmRpcyA0LjAuNCB0aHJvd3Mgd2hlbiBwbHVnaW4gY29kZVxuLy8gcmVhZHMgYW4gdW5kZWNsYXJlZCBzZXJ2aWNlIHRocm91Z2ggYGN0eC48bmFtZT5gLlxuZXhwb3J0IGNvbnN0IGluamVjdCA9IFsnc2xvdHMnLCAnc2Vzc2lvbnMnLCAnd29ya3NwYWNlcyddXG5cbmV4cG9ydCBmdW5jdGlvbiBhcHBseShjdHg6IENvbnRleHQpIHtcbiAgY3R4LmVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3Qgc3R5bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzdHlsZScpXG4gICAgc3R5bGUuZGF0YXNldC5wbHVnaW4gPSAnd29ya3NwYWNlLWZpbGVzJ1xuICAgIHN0eWxlLnRleHRDb250ZW50ID0gYCR7c2V0aUZvbnRGYWNlQ3NzKCl9XFxuJHtXT1JLU1BBQ0VfRklMRVNfQ1NTfWBcbiAgICBkb2N1bWVudC5oZWFkLmFwcGVuZENoaWxkKHN0eWxlKVxuICAgIHJldHVybiAoKSA9PiBzdHlsZS5yZW1vdmUoKVxuICB9KVxuICBjdHguZWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBvcHRzID0geyBjYXB0dXJlOiB0cnVlIH1cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHNhdmVBY3RpdmVGcm9tS2V5Ym9hcmQsIG9wdHMpXG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHNhdmVBY3RpdmVGcm9tS2V5Ym9hcmQsIG9wdHMpXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgc2F2ZUFjdGl2ZUZyb21LZXlib2FyZCwgb3B0cylcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBzYXZlQWN0aXZlRnJvbUtleWJvYXJkLCBvcHRzKVxuICAgIH1cbiAgfSlcbiAgY3R4LmVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3Qgc3luYyA9ICgpID0+IGluamVjdFJvd0FjdGlvbnMoY3R4KVxuICAgIGNvbnN0IG9ic2VydmVyID0gbmV3IE11dGF0aW9uT2JzZXJ2ZXIoc3luYylcbiAgICBvYnNlcnZlci5vYnNlcnZlKGRvY3VtZW50LmRvY3VtZW50RWxlbWVudCwgeyBjaGlsZExpc3Q6IHRydWUsIHN1YnRyZWU6IHRydWUgfSlcbiAgICBzdGF0ZS5saXN0ZW5lcnMuYWRkKHN5bmMpXG4gICAgY29uc3Qgb2ZmV29ya3NwYWNlcyA9IHdvcmtzcGFjZXNPZihjdHgpPy5saXN0Py5zdWJzY3JpYmU/LihzeW5jKVxuICAgIHN5bmMoKVxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBvYnNlcnZlci5kaXNjb25uZWN0KClcbiAgICAgIHN0YXRlLmxpc3RlbmVycy5kZWxldGUoc3luYylcbiAgICAgIG9mZldvcmtzcGFjZXM/LigpXG4gICAgfVxuICB9KVxuICBjdHguZWZmZWN0KCgpID0+IHtcbiAgICBsZXQgZGlzcG9zZSA9IHJlZ2lzdGVyT3BlbkZpbGVzTWVudShjdHgpXG4gICAgaWYgKGRpc3Bvc2UpIHJldHVybiBkaXNwb3NlXG4gICAgY29uc3QgdGltZXIgPSB3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgICAgZGlzcG9zZSA9IHJlZ2lzdGVyT3BlbkZpbGVzTWVudShjdHgpXG4gICAgICBpZiAoZGlzcG9zZSkgd2luZG93LmNsZWFySW50ZXJ2YWwodGltZXIpXG4gICAgfSwgMzAwKVxuICAgIGNvbnN0IHN0b3AgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB3aW5kb3cuY2xlYXJJbnRlcnZhbCh0aW1lciksIDIwMDAwKVxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICB3aW5kb3cuY2xlYXJJbnRlcnZhbCh0aW1lcilcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQoc3RvcClcbiAgICAgIGRpc3Bvc2U/LigpXG4gICAgfVxuICB9KVxuICBjdHguZWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBzeW5jID0gKCkgPT4gc2V0QWdlbnRSdW5uaW5nKGlzQWdlbnRSdW5uaW5nKGN0eCkpXG4gICAgY29uc3Qgb2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcihzeW5jKVxuICAgIG9ic2VydmVyLm9ic2VydmUoZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LCB7IGNoaWxkTGlzdDogdHJ1ZSwgc3VidHJlZTogdHJ1ZSB9KVxuICAgIGNvbnN0IG9mZlNlc3Npb25zID0gc2Vzc2lvbnNPZihjdHgpPy5saXN0Py5zdWJzY3JpYmU/LihzeW5jKVxuICAgIGNvbnN0IHRpbWVyID0gd2luZG93LnNldEludGVydmFsKHN5bmMsIDQwMClcbiAgICBzeW5jKClcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgb2JzZXJ2ZXIuZGlzY29ubmVjdCgpXG4gICAgICBvZmZTZXNzaW9ucz8uKClcbiAgICAgIHdpbmRvdy5jbGVhckludGVydmFsKHRpbWVyKVxuICAgIH1cbiAgfSlcbiAgY3R4LmVmZmVjdCgoKSA9PiB7XG4gICAgcGF0Y2hPcGVuUGF0aChjdHgpXG4gICAgY29uc3Qgc3RhcnRlZCA9IERhdGUubm93KClcbiAgICBjb25zdCB0aW1lciA9IHdpbmRvdy5zZXRJbnRlcnZhbCgoKSA9PiB7XG4gICAgICBpZiAocGF0Y2hPcGVuUGF0aChjdHgpIHx8IERhdGUubm93KCkgLSBzdGFydGVkID4gMjAwMDApIHdpbmRvdy5jbGVhckludGVydmFsKHRpbWVyKVxuICAgIH0sIDMwMClcbiAgICByZXR1cm4gKCkgPT4gd2luZG93LmNsZWFySW50ZXJ2YWwodGltZXIpXG4gIH0pXG4gIGN0eC5zbG90cy5pbmplY3QoJ3NldHRpbmdzLnNlY3Rpb24nLCAoKSA9PiBjdHguc2xvdHMucmVnaXN0ZXIoXG4gICAgeyBuYW1lOiAnc2V0dGluZ3Muc2VjdGlvbicsIGlkOiAnd29ya3NwYWNlLWZpbGVzLXNldHRpbmdzJywgb3JkZXI6IDQwLCBsYWJlbDogJ1x1NjU4N1x1NEVGNlx1NjgxMVx1OEJCRVx1N0Y2RScgfSxcbiAgICBTZXR0aW5nc1NlY3Rpb24sXG4gICkpXG4gIGN0eC5zbG90cy5pbmplY3QoJ3NoZWxsLm92ZXJsYXknLCAoKSA9PiBjdHguc2xvdHMucmVnaXN0ZXIoXG4gICAgeyBuYW1lOiAnc2hlbGwub3ZlcmxheScsIGlkOiAnd29ya3NwYWNlLWZpbGVzLWlkZScsIG9yZGVyOiA5MCB9LFxuICAgIElkZUxheWVyLFxuICApKVxuICBjdHguc2xvdHMuaW5qZWN0KCdzaGVsbC5vdmVybGF5JywgKCkgPT4gY3R4LnNsb3RzLnJlZ2lzdGVyKFxuICAgIHsgbmFtZTogJ3NoZWxsLm92ZXJsYXknLCBpZDogJ3dvcmtzcGFjZS1maWxlcy1tZW50aW9ucycsIG9yZGVyOiA5MSB9LFxuICAgIEZpbGVNZW50aW9uTWVudSxcbiAgKSlcbiAgY3R4LnNsb3RzLmluamVjdCgnc2hlbGwub3ZlcmxheScsICgpID0+IGN0eC5zbG90cy5yZWdpc3RlcihcbiAgICB7IG5hbWU6ICdzaGVsbC5vdmVybGF5JywgaWQ6ICd3b3Jrc3BhY2UtZmlsZXMtcmVwbHktc2VsZWN0Jywgb3JkZXI6IDkyIH0sXG4gICAgUmVwbHlTZWxlY3Rpb25CdWJibGUsXG4gICkpXG4gIC8vIFx1NUYxNVx1NzUyOFx1NTNFQVx1NjcwOVx1NEUwMFx1NTk1NyBVSVx1RkYwOFx1OEY5M1x1NTE2NVx1Njg0Nlx1OTFDQ1x1NzY4NCBjaGlwXHVGRjA5XHVGRjFBXHU4RkQ5XHU0RTJBIGRvY2sgXHU2NzYxXHU3NkVFXHU1M0VBXHU2NjJGXHU0RTAwXHU0RTJBXHU2NUUwXHU1OEYzXHU4RjkzXHU1MTY1XHU2ODY1XHVGRjBDXHU0RTBEXHU2RTMyXHU2N0QzXHU1M0VGXHU4OUMxXHU4MjgyXHU3MEI5XG4gIGN0eC5zbG90cy5pbmplY3QoJ2NvbnZlcnNhdGlvbi5pbnB1dC5kb2NrJywgKCkgPT4gY3R4LnNsb3RzLnJlZ2lzdGVyKFxuICAgIHsgbmFtZTogJ2NvbnZlcnNhdGlvbi5pbnB1dC5kb2NrJywgaWQ6ICd3b3Jrc3BhY2UtZmlsZXMtY29tcG9zZXItYnJpZGdlJywgb3JkZXI6IDUsIGxhYmVsOiAnXHU4RjkzXHU1MTY1XHU2ODQ2XHU1RjE1XHU3NTI4XHU2ODY1JyB9LFxuICAgIENvbXBvc2VyQnJpZGdlLFxuICApKVxuICBjdHguZWZmZWN0KCgpID0+IGJpbmRNZW50aW9uQ3R4KGN0eCkpXG4gIGN0eC5lZmZlY3QoKCkgPT4gYmluZFBsdWdpbkN0eChjdHgpKVxuICBjdHguZWZmZWN0KCgpID0+IGJpbmRQcmV2aWV3Q3R4KGN0eCkpXG4gIGN0eC5lZmZlY3QoKCkgPT4gYmluZFJlZmVyZW5jZVByZXZpZXcoKSlcbiAgY3R4LmVmZmVjdCgoKSA9PiBiaW5kQ29udmVyc2F0aW9uRGVjb3JhdGUoKSlcbiAgY3R4LmVmZmVjdCgoKSA9PiBiaW5kQ29tcG9zZXJEcm9wKCkpXG4gIC8vIFx1OEY5M1x1NTE2NVx1Njg0NiBjaGlwIFx1NzY4NFx1N0YxNlx1ODlFM1x1NzgwMVx1Njc2NVx1NkU5MFx1RkYxQVx1NEUwRFx1NjNEMFx1NEY5QiBAIFx1NTAxOVx1OTAwOVx1RkYwQ1x1NTNFQVx1OEQxRlx1OEQyM1x1NjI4QSByZWYgXHU4RkQ4XHU1MzlGXHU2MjEwIDxmaWxlPi88c2VsPiBcdTY4MDdcdTdCN0VcdUZGMENcbiAgLy8gXHU0RUU1XHU1M0NBIGNoaXAgXHU4OEFCXHU3MEI5XHU1MUZCXHU2NUY2XHU2MzA5IHJlZiBcdTVCOUFcdTRGNERcdTUzOUZcdTY1ODdcdUZGMDhvcGVuUmVmZXJlbmNlXHVGRjA5XG4gIGN0eC5lZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHRyaWdnZXJzID0gY3R4LmdldD8uKCdpbnB1dFRyaWdnZXJzJylcbiAgICBpZiAoIXRyaWdnZXJzPy5yZWdpc3RlclNvdXJjZSkgcmV0dXJuICgpID0+IHt9XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IG9mZiA9IHRyaWdnZXJzLnJlZ2lzdGVyU291cmNlKHJlZmVyZW5jZVNvdXJjZSh7XG4gICAgICAgIG9wZW5SZWZlcmVuY2U6IChfc2Vzc2lvbiwgcmVmZXJlbmNlKSA9PiBvcGVuUmVmZXJlbmNlQnlSZWYocmVmZXJlbmNlPy5yZWYpLFxuICAgICAgfSkpXG4gICAgICBjb25zdCByZXNldFJlYWR5ID0gbWFya1JlZmVyZW5jZVNvdXJjZVJlYWR5KHRydWUpXG4gICAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgICByZXNldFJlYWR5KClcbiAgICAgICAgaWYgKHR5cGVvZiBvZmYgPT09ICdmdW5jdGlvbicpIG9mZigpXG4gICAgICB9XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3b3Jrc3BhY2UtZmlsZXNdIFx1NUYxNVx1NzUyOCBjaGlwIFx1Njc2NVx1NkU5MFx1NkNFOFx1NTE4Q1x1NTkzMVx1OEQyNVx1RkYxQScsIGVycm9yKVxuICAgICAgcmV0dXJuICgpID0+IHt9XG4gICAgfVxuICB9KVxufVxuXG5leHBvcnQgZGVmYXVsdCB7IG5hbWUsIGluamVjdCwgYXBwbHkgfVxuIiwgImV4cG9ydCBjb25zdCBXT1JLU1BBQ0VfRklMRVNfQ1NTID0gYFxuICAud2Ytcm93LWFjdGlvbiB7XG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIHdpZHRoOiAyOHB4OyBoZWlnaHQ6IDI4cHg7IHBhZGRpbmc6IDA7IGJvcmRlcjogbm9uZTsgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7IGN1cnNvcjogcG9pbnRlcjsgZmxleDogbm9uZTtcbiAgfVxuICAud2Ytcm93LWFjdGlvbjpob3ZlciwgLndmLXJvdy1hY3Rpb24uaXMtYWN0aXZlIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgfVxuICAud2Ytcm93LWFjdGlvbiBzdmcgeyB3aWR0aDogMTZweDsgaGVpZ2h0OiAxNnB4OyBzdHJva2U6IGN1cnJlbnRDb2xvcjsgZmlsbDogbm9uZTsgc3Ryb2tlLXdpZHRoOiAxLjg7IHN0cm9rZS1saW5lY2FwOiByb3VuZDsgc3Ryb2tlLWxpbmVqb2luOiByb3VuZDsgcG9pbnRlci1ldmVudHM6IG5vbmU7IH1cbiAgLndmLXRyZWUtc2xvdCwgLndmLWVkaXRvci1zbG90IHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7IHotaW5kZXg6IDIxOyBkaXNwbGF5OiBub25lOyBwb2ludGVyLWV2ZW50czogYXV0bzsgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctc3BlY2lmaWMtc2lkZWJhci1maWxsKTtcbiAgfVxuICAud2YtdHJlZS1zbG90IHsgYW5pbWF0aW9uOiB3Zi10cmVlLWluIDAuMnMgZWFzZTsgfVxuICAud2YtdHJlZS1zbG90LmlzLWNsb3NpbmcgeyBhbmltYXRpb246IHdmLXRyZWUtb3V0IDAuMnMgZWFzZSBmb3J3YXJkczsgfVxuICBAa2V5ZnJhbWVzIHdmLXRyZWUtaW4ge1xuICAgIGZyb20geyBvcGFjaXR5OiAwOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoOHB4KTsgfVxuICAgIHRvIHsgb3BhY2l0eTogMTsgdHJhbnNmb3JtOiBub25lOyB9XG4gIH1cbiAgQGtleWZyYW1lcyB3Zi10cmVlLW91dCB7XG4gICAgZnJvbSB7IG9wYWNpdHk6IDE7IHRyYW5zZm9ybTogbm9uZTsgfVxuICAgIHRvIHsgb3BhY2l0eTogMDsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDhweCk7IH1cbiAgfVxuICAud2YtZWRpdG9yLXNsb3QgeyB0b3A6IDA7IHJpZ2h0OiAwOyBib3R0b206IDA7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1iZy1iYXNlKTsgYm9yZGVyLWxlZnQ6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwyKTsgfVxuICAud2YtZWRpdG9yLXNsb3QuaXMtbGlnaHQgeyBiYWNrZ3JvdW5kOiAjZmZmZmZmOyBjb2xvcjogIzFlMWUxZTsgYm9yZGVyLWxlZnQtY29sb3I6ICNlNWU1ZTU7IH1cbiAgLndmLWVkaXRvci1zbG90LmlzLWRhcmssXG4gIC53Zi10ZXJtaW5hbC1zbG90LmlzLWRhcmssXG4gIC53Zi1lZGl0b3IuaXMtZGFyayxcbiAgLndmLWVkaXRvci1yZXN0b3JlLmlzLWRhcmsge1xuICAgIC0tZHN3LWFsaWFzLWJnLWJhc2U6IHJnYig0NCwgNDQsIDQ2KTtcbiAgICAtLWRzdy1hbGlhcy1iZy1sYXllci0xOiByZ2IoMzUsIDM1LCAzNik7XG4gICAgLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeTogcmdiKDI0OSwgMjUwLCAyNTEpO1xuICAgIC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeTogcmdiKDE2NywgMTcyLCAxNzgpO1xuICAgIC0tZHN3LWFsaWFzLWxhYmVsLXRlcnRpYXJ5OiByZ2IoMTIwLCAxMjUsIDEzMyk7XG4gICAgLS1kc3ctYWxpYXMtYm9yZGVyLWwxOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDYpO1xuICAgIC0tZHN3LWFsaWFzLWJvcmRlci1sMjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEyKTtcbiAgICAtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3ZlcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KTtcbiAgICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1iZy1iYXNlKTtcbiAgICBib3JkZXItY29sb3I6IHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpO1xuICB9XG4gIC53Zi1lZGl0b3Itc2xvdC5pcy1kYXJrIHsgYm9yZGVyLWxlZnQtY29sb3I6IHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpOyB9XG4gIC53Zi10cmVlLCAud2YtZWRpdG9yLCAud2YtdGVybWluYWwsIC53Zi1zZXR0aW5ncyB7XG4gICAgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgd2lkdGg6IDEwMCU7IGhlaWdodDogMTAwJTsgbWluLWhlaWdodDogMDtcbiAgfVxuICAud2YtZWRpdG9yLCAud2YtdGVybWluYWwgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSk7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCB7IGJhY2tncm91bmQ6ICNmZmZmZmY7IGNvbG9yOiAjMWUxZTFlOyB9XG4gIC53Zi10b29sYmFyIHtcbiAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDRweDsgbWluLWhlaWdodDogMzJweDsgcGFkZGluZzogMCA2cHggMCAxMnB4O1xuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwxKTsgZmxleDogbm9uZTtcbiAgfVxuICAud2YtdG9vbGJhci10aXRsZSB7IGZvbnQtc2l6ZTogMTJweDsgZm9udC13ZWlnaHQ6IDYwMDsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyBtYXJnaW4tcmlnaHQ6IGF1dG87IH1cbiAgLndmLWxpc3QgeyBmbGV4OiAxOyBtaW4taGVpZ2h0OiAwOyBvdmVyZmxvdzogYXV0bzsgcGFkZGluZzogNHB4IDZweCA4cHg7IH1cbiAgLndmLXJvdyB7XG4gICAgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA2cHg7IHdpZHRoOiBtYXgtY29udGVudDsgbWluLXdpZHRoOiAxMDAlOyBtaW4taGVpZ2h0OiAyOHB4O1xuICAgIHBhZGRpbmc6IDJweCA4cHggMnB4IDA7IGJvcmRlcjogMDsgYm9yZGVyLXJhZGl1czogNnB4OyBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyBjdXJzb3I6IHBvaW50ZXI7IHRleHQtYWxpZ246IGxlZnQ7IGZvbnQ6IGluaGVyaXQ7IGZvbnQtc2l6ZTogMTNweDtcbiAgfVxuICAud2Ytcm93OmhvdmVyLCAud2Ytcm93LmlzLWFjdGl2ZSB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3Zlcik7IH1cbiAgLndmLW5hbWUgeyB3aGl0ZS1zcGFjZTogbm93cmFwOyB9XG4gIC53Zi10dXJuIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDsgd2lkdGg6IDE0cHg7IGhlaWdodDogMTRweDsgZmxleDogbm9uZTsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIH1cbiAgLndmLXR1cm4gLndmLWNoZXZyb24geyB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4xNXMgZWFzZTsgfVxuICAud2YtdHVybi5pcy1vcGVuIC53Zi1jaGV2cm9uIHsgdHJhbnNmb3JtOiByb3RhdGUoOTBkZWcpOyB9XG4gIC53Zi1tdXRlZCB7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgZm9udC1zaXplOiAxM3B4OyBwYWRkaW5nOiA4cHg7IH1cbiAgLndmLWVycm9yIHsgbWFyZ2luOiA4cHg7IHBhZGRpbmc6IDEwcHg7IGJvcmRlci1yYWRpdXM6IDhweDsgZm9udC1zaXplOiAxMnB4OyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLXN0YXRlLWVycm9yLXByaW1hcnksICNlMjc4NzgpOyBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwyKTsgfVxuICAud2YtaWNvbiB7IGRpc3BsYXk6IGlubGluZS1mbGV4OyB3aWR0aDogMTZweDsgaGVpZ2h0OiAxNnB4OyBmbGV4OiBub25lOyBhbGlnbi1pdGVtczogY2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsgfVxuICAud2YtdWktaWNvbiBzdmcgeyB3aWR0aDogMTZweDsgaGVpZ2h0OiAxNnB4OyBzdHJva2U6IGN1cnJlbnRDb2xvcjsgZmlsbDogbm9uZTsgc3Ryb2tlLXdpZHRoOiAxLjg7IHN0cm9rZS1saW5lY2FwOiByb3VuZDsgc3Ryb2tlLWxpbmVqb2luOiByb3VuZDsgfVxuICAud2YtZmlsZS1pY29uIHN2ZyB7IHdpZHRoOiAxNnB4OyBoZWlnaHQ6IDE2cHg7IGRpc3BsYXk6IGJsb2NrOyBvdmVyZmxvdzogdmlzaWJsZTsgfVxuICAud2Ytc2V0aSB7XG4gICAgZm9udC1mYW1pbHk6IFwid2Ytc2V0aVwiLCBzYW5zLXNlcmlmOyBmb250LXNpemU6IDIxcHg7IGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgIHdpZHRoOiAxNnB4OyBoZWlnaHQ6IDE2cHg7IG92ZXJmbG93OiB2aXNpYmxlOyBzcGVhazogbm9uZTtcbiAgICAtd2Via2l0LWZvbnQtc21vb3RoaW5nOiBhbnRpYWxpYXNlZDtcbiAgfVxuICAud2YtaWNvbi1idG4ge1xuICAgIGRpc3BsYXk6IGlubGluZS1mbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICB3aWR0aDogMjhweDsgaGVpZ2h0OiAyOHB4OyBwYWRkaW5nOiAwOyBib3JkZXI6IDA7IGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IGJhY2tncm91bmQ6IHRyYW5zcGFyZW50OyBjdXJzb3I6IHBvaW50ZXI7XG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDAuMTJzIGVhc2UsIGJhY2tncm91bmQgMC4xMnMgZWFzZSwgY29sb3IgMC4xMnMgZWFzZTtcbiAgfVxuICAud2YtaWNvbi1idG46aG92ZXIgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyB9XG4gIC53Zi1pY29uLWJ0bjpmb2N1cy12aXNpYmxlLCAud2YtdGVybWluYWwtY2xlYXI6Zm9jdXMtdmlzaWJsZSB7XG4gICAgb3V0bGluZTogMnB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1wcmltYXJ5LCAjODE4Y2Y4KTsgb3V0bGluZS1vZmZzZXQ6IDFweDtcbiAgfVxuICAud2YtaWNvbi1idG46YWN0aXZlIHsgdHJhbnNmb3JtOiBzY2FsZSgwLjk0KTsgfVxuICAud2YtaWNvbi1idG46ZGlzYWJsZWQgeyBvcGFjaXR5OiAwLjM1OyBjdXJzb3I6IGRlZmF1bHQ7IHRyYW5zZm9ybTogbm9uZTsgfVxuICAud2YtaWNvbi1idG4uaXMtb24geyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyB9XG4gIC53Zi1mb2xsb3ctYnRuIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA0cHg7IGhlaWdodDogMjhweDsgcGFkZGluZzogMCA4cHg7IG1hcmdpbi1yaWdodDogMnB4O1xuICAgIGJvcmRlcjogMDsgYm9yZGVyLXJhZGl1czogOHB4OyBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDsgY3Vyc29yOiBwb2ludGVyO1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgZm9udDogaW5oZXJpdDsgZm9udC1zaXplOiAxMnB4OyB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICB9XG4gIC53Zi1mb2xsb3ctYnRuOmhvdmVyLCAud2YtZm9sbG93LWJ0bi5pcy1vbiB7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTtcbiAgfVxuICAud2YtZm9sbG93LWJ0biAud2YtaWNvbiB7IHdpZHRoOiAxNHB4OyBoZWlnaHQ6IDE0cHg7IH1cbiAgLndmLXRhYnMge1xuICAgIG92ZXJmbG93OiBoaWRkZW47IG1pbi1oZWlnaHQ6IDM2cHg7IGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDEpOyBmbGV4OiBub25lOyBwb3NpdGlvbjogcmVsYXRpdmU7IHotaW5kZXg6IDI7XG4gIH1cbiAgLndmLXRhYi1zY3JvbGwge1xuICAgIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGZsZXg6IDE7IG1pbi13aWR0aDogMDsgb3ZlcmZsb3c6IGF1dG8gaGlkZGVuO1xuICB9XG4gIC53Zi10YWIgeyBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA0cHg7IG1pbi1oZWlnaHQ6IDMycHg7IHBhZGRpbmc6IDAgNHB4IDAgOHB4OyBib3JkZXItcmlnaHQ6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwxKTsgZmxleDogbm9uZTsgfVxuICAud2YtdGFiLmlzLWFjdGl2ZSB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3Zlcik7IH1cbiAgLndmLXRhYi10aXRsZSB7IG1heC13aWR0aDogMTYwcHg7IG92ZXJmbG93OiBoaWRkZW47IHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzOyB3aGl0ZS1zcGFjZTogbm93cmFwOyBjb2xvcjogaW5oZXJpdDsgYm9yZGVyOiAwOyBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDsgY3Vyc29yOiBwb2ludGVyOyBmb250OiBpbmhlcml0OyB9XG4gIC53Zi10YWItY2xvc2UgeyBib3JkZXI6IDA7IGJhY2tncm91bmQ6IHRyYW5zcGFyZW50OyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IGN1cnNvcjogcG9pbnRlcjsgcGFkZGluZzogMnB4OyBib3JkZXItcmFkaXVzOiA4cHg7IH1cbiAgLndmLXRhYi1jbG9zZTpob3ZlciB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3Zlcik7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IH1cbiAgLndmLWVkaXRvci1hY3Rpb25zIHtcbiAgICBtYXJnaW4tbGVmdDogMDsgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGZsZXg6IG5vbmU7IHBhZGRpbmc6IDAgNnB4IDAgMTBweDtcbiAgICBiYWNrZ3JvdW5kOiBpbmhlcml0OyBib3gtc2hhZG93OiAtMTJweCAwIDEwcHggdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpO1xuICB9XG4gIC53Zi1lZGl0b3Itc2xvdCB7IGRpc3BsYXk6IGZsZXg7IGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47IH1cbiAgLndmLWVkaXRvci1yZXNpemUge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTsgbGVmdDogMDsgdG9wOiAwOyBib3R0b206IDA7IHdpZHRoOiA2cHg7IHotaW5kZXg6IDY7XG4gICAgY3Vyc29yOiBjb2wtcmVzaXplOyBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgfVxuICAud2YtZWRpdG9yLXJlc2l6ZTpob3ZlciwgLndmLWVkaXRvci1yZXNpemU6YWN0aXZlIHtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtcHJpbWFyeSwgIzgxOGNmOCk7XG4gIH1cbiAgLndmLWRpcnR5IHsgd2lkdGg6IDdweDsgaGVpZ2h0OiA3cHg7IGJvcmRlci1yYWRpdXM6IDUwJTsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7IGZsZXg6IG5vbmU7IH1cbiAgLndmLWRpcnR5LmlzLW9uIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLXByaW1hcnksICM4MThjZjgpOyB9XG4gIC53Zi1yZWFkb25seS1jaGlwIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgaGVpZ2h0OiAyMnB4OyBwYWRkaW5nOiAwIDhweDsgbWFyZ2luLXJpZ2h0OiA2cHg7XG4gICAgYm9yZGVyLXJhZGl1czogNnB4OyBmb250LXNpemU6IDExcHg7IGZvbnQtd2VpZ2h0OiA2MDA7IGxldHRlci1zcGFjaW5nOiAwLjA0ZW07XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpO1xuICAgIGZsZXg6IG5vbmU7XG4gIH1cbiAgLndmLWNvZGUtd3JhcCB7IHBvc2l0aW9uOiByZWxhdGl2ZTsgZmxleDogMTsgbWluLWhlaWdodDogMDsgb3ZlcmZsb3c6IGhpZGRlbjsgfVxuICAud2YtY29kZS13cmFwLmlzLXJlYWRvbmx5IC53Zi1jb2RlIHsgY3Vyc29yOiBkZWZhdWx0OyB9XG4gIC53Zi1ndXR0ZXIsIC53Zi1jb2RlLWhsLCAud2YtY29kZSB7XG4gICAgbWFyZ2luOiAwOyBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICAgIHBhZGRpbmc6IDE2cHggOHB4OyBib3JkZXI6IDA7IGZvbnQ6IDEzcHgvMS43IHVpLW1vbm9zcGFjZSwgQ29uc29sYXMsIG1vbm9zcGFjZTtcbiAgICB3aGl0ZS1zcGFjZTogcHJlOyB0YWItc2l6ZTogMjtcbiAgfVxuICAud2YtZ3V0dGVyIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7IGxlZnQ6IDA7IHRvcDogMDsgYm90dG9tOiAwOyB3aWR0aDogNDhweDsgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICB0ZXh0LWFsaWduOiByaWdodDsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC10ZXJ0aWFyeSwgIzZlNzY4MSk7XG4gICAgYmFja2dyb3VuZDogaW5oZXJpdDsgcG9pbnRlci1ldmVudHM6IG5vbmU7IHVzZXItc2VsZWN0OiBub25lO1xuICB9XG4gIC53Zi1jb2RlLWhsLCAud2YtY29kZSB7XG4gICAgcG9zaXRpb246IGFic29sdXRlOyB0b3A6IDA7IHJpZ2h0OiAwOyBib3R0b206IDA7IGxlZnQ6IDQ4cHg7IG92ZXJmbG93OiBhdXRvO1xuICB9XG4gIC53Zi1jb2RlLWhsIHtcbiAgICBwb2ludGVyLWV2ZW50czogbm9uZTsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSk7XG4gIH1cbiAgLndmLWNvZGUge1xuICAgIHJlc2l6ZTogbm9uZTsgb3V0bGluZTogMDsgY29sb3I6IHRyYW5zcGFyZW50OyBjYXJldC1jb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpO1xuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICB9XG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLWNvZGUtaGwgeyBiYWNrZ3JvdW5kOiAjZmZmZmZmOyBjb2xvcjogIzFlMWUxZTsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1jb2RlIHsgY2FyZXQtY29sb3I6ICMxZTFlMWU7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtZ3V0dGVyIHsgY29sb3I6ICM4NTg1ODU7IGJhY2tncm91bmQ6ICNmZmZmZmY7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdGFicywgLndmLWVkaXRvci5pcy1saWdodCAud2YtdGFiIHsgYm9yZGVyLWNvbG9yOiAjZTVlNWU1OyBjb2xvcjogIzFlMWUxZTsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10YWIuaXMtYWN0aXZlIHsgYmFja2dyb3VuZDogI2YzZjNmMzsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10b29sYmFyIHsgYm9yZGVyLWNvbG9yOiAjZTVlNWU1OyB9XG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLXRvb2xiYXItdGl0bGUsXG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLWljb24tYnRuLFxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1mb2xsb3ctYnRuLFxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10YWItY2xvc2UgeyBjb2xvcjogIzYxNjE2MTsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1pY29uLWJ0bjpob3ZlcixcbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtaWNvbi1idG4uaXMtb24sXG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLWZvbGxvdy1idG46aG92ZXIsXG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLWZvbGxvdy1idG4uaXMtb24sXG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLXRhYi1jbG9zZTpob3ZlciB7IGJhY2tncm91bmQ6ICNmM2YzZjM7IGNvbG9yOiAjMWUxZTFlOyB9XG4gIC53Zi10b2sta3cgeyBjb2xvcjogIzdhYTJmNzsgfVxuICAud2YtdG9rLXN0ciB7IGNvbG9yOiAjOWVjZTZhOyB9XG4gIC53Zi10b2stY210IHsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC10ZXJ0aWFyeSwgIzU2NWY4OSk7IH1cbiAgLndmLXRvay1udW0geyBjb2xvcjogI2ZmOWU2NDsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10b2sta3cgeyBjb2xvcjogIzAwMDBmZjsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10b2stc3RyIHsgY29sb3I6ICNhMzE1MTU7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdG9rLWNtdCB7IGNvbG9yOiAjMDA4MDAwOyB9XG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLXRvay1udW0geyBjb2xvcjogIzA5ODY1ODsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLWNvZGUtaGwgeyBiYWNrZ3JvdW5kOiByZ2IoMzUsIDM1LCAzNik7IGNvbG9yOiByZ2IoMjQ5LCAyNTAsIDI1MSk7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1jb2RlIHsgY2FyZXQtY29sb3I6IHJnYigyNDksIDI1MCwgMjUxKTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLWd1dHRlciB7IGNvbG9yOiByZ2IoMTIwLCAxMjUsIDEzMyk7IGJhY2tncm91bmQ6IHJnYigzNSwgMzUsIDM2KTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRhYnMsIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtdGFiIHsgYm9yZGVyLWNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMTIpOyBjb2xvcjogcmdiKDI0OSwgMjUwLCAyNTEpOyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtdGFiLmlzLWFjdGl2ZSB7IGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCk7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi10b29sYmFyIHsgYm9yZGVyLWNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDYpOyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtdG9vbGJhci10aXRsZSxcbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1pY29uLWJ0bixcbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1mb2xsb3ctYnRuLFxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRhYi1jbG9zZSB7IGNvbG9yOiByZ2IoMTY3LCAxNzIsIDE3OCk7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1pY29uLWJ0bjpob3ZlcixcbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1pY29uLWJ0bi5pcy1vbixcbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1mb2xsb3ctYnRuOmhvdmVyLFxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLWZvbGxvdy1idG4uaXMtb24sXG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtdGFiLWNsb3NlOmhvdmVyIHsgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KTsgY29sb3I6IHJnYigyNDksIDI1MCwgMjUxKTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRvay1rdyB7IGNvbG9yOiAjN2FhMmY3OyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtdG9rLXN0ciB7IGNvbG9yOiAjOWVjZTZhOyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtdG9rLWNtdCB7IGNvbG9yOiAjOGI5MTlhOyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtdG9rLW51bSB7IGNvbG9yOiAjZmY5ZTY0OyB9XG4gIC53Zi10ZXJtaW5hbC1zbG90IHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7IHotaW5kZXg6IDIyOyBkaXNwbGF5OiBub25lOyBwb2ludGVyLWV2ZW50czogYXV0bzsgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSk7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7XG4gICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpO1xuICB9XG4gIC53Zi10ZXJtaW5hbC1zbG90LmlzLWxpZ2h0IHtcbiAgICAtLWRzdy1hbGlhcy1iZy1iYXNlOiAjZmZmZmZmO1xuICAgIC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnk6ICMxZTFlMWU7XG4gICAgLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5OiAjNjE2MTYxO1xuICAgIC0tZHN3LWFsaWFzLWxhYmVsLXRlcnRpYXJ5OiAjODU4NTg1O1xuICAgIC0tZHN3LWFsaWFzLWJvcmRlci1sMTogI2U1ZTVlNTtcbiAgICAtLWRzdy1hbGlhcy1ib3JkZXItbDI6ICNlNWU1ZTU7XG4gICAgLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXI6ICNmM2YzZjM7XG4gICAgYmFja2dyb3VuZDogI2ZmZmZmZjsgY29sb3I6ICMxZTFlMWU7IGJvcmRlci10b3AtY29sb3I6ICNlNWU1ZTU7XG4gIH1cbiAgLndmLXRlcm1pbmFsLXJlc2l6ZSB7XG4gICAgcG9zaXRpb246IGFic29sdXRlOyBsZWZ0OiAwOyByaWdodDogMDsgdG9wOiAwOyBoZWlnaHQ6IDZweDsgei1pbmRleDogMjsgY3Vyc29yOiBucy1yZXNpemU7IGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICB9XG4gIC53Zi10ZXJtaW5hbC1yZXNpemU6YWN0aXZlIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLXByaW1hcnksICM4MThjZjgpOyB9XG4gIEBtZWRpYSAoaG92ZXI6IGhvdmVyKSB7XG4gICAgLndmLXRlcm1pbmFsLXJlc2l6ZTpob3ZlciB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1wcmltYXJ5LCAjODE4Y2Y4KTsgfVxuICAgIC53Zi10ZXJtaW5hbC1jbGVhcjpob3ZlciB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3Zlcik7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IH1cbiAgfVxuICAud2YtdGVybWluYWwtaGVhZCB7IHBhZGRpbmctcmlnaHQ6IDRweDsgfVxuICAud2YtdGVybWluYWwtaGVhZCAud2YtdG9vbGJhci10aXRsZSB7IG1hcmdpbi1yaWdodDogOHB4OyBmbGV4OiBub25lOyB9XG4gIC53Zi10ZXJtaW5hbC1tZXRhLCAud2YtdGVybWluYWwtY3dkIHtcbiAgICBtaW4td2lkdGg6IDA7IG92ZXJmbG93OiBoaWRkZW47IHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzOyB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgIGZvbnQ6IDEycHgvMSB1aS1tb25vc3BhY2UsIENvbnNvbGFzLCBtb25vc3BhY2U7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtdGVydGlhcnkpO1xuICB9XG4gIC53Zi10ZXJtaW5hbC1tZXRhIHsgZmxleDogbm9uZTsgbWFyZ2luLXJpZ2h0OiA4cHg7IH1cbiAgLndmLXRlcm1pbmFsLWN3ZCB7IGZsZXg6IDE7IG1hcmdpbi1yaWdodDogOHB4OyB9XG4gIC53Zi10ZXJtaW5hbC1jbGVhciB7XG4gICAgZmxleDogbm9uZTsgaGVpZ2h0OiAyNHB4OyBwYWRkaW5nOiAwIDhweDsgYm9yZGVyOiAwOyBib3JkZXItcmFkaXVzOiA2cHg7XG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgY3Vyc29yOiBwb2ludGVyO1xuICAgIGZvbnQ6IGluaGVyaXQ7IGZvbnQtc2l6ZTogMTJweDtcbiAgICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDE1MG1zIGVhc2UsIGNvbG9yIDE1MG1zIGVhc2UsIHRyYW5zZm9ybSAyMDBtcyBlYXNlLW91dDtcbiAgfVxuICAud2YtdGVybWluYWwtY2xlYXI6YWN0aXZlIHsgdHJhbnNmb3JtOiBzY2FsZSgwLjk4KTsgfVxuICAud2YtdGVybWluYWwtc2Nyb2xsIHtcbiAgICBmbGV4OiAxOyBtaW4taGVpZ2h0OiAwOyBvdmVyZmxvdzogYXV0bzsgcGFkZGluZzogOHB4IDE0cHggMTBweDtcbiAgICBmb250OiAxM3B4LzEuNTUgdWktbW9ub3NwYWNlLCBDb25zb2xhcywgXCJDYXNjYWRpYSBNb25vXCIsIG1vbm9zcGFjZTtcbiAgfVxuICAud2YtdGVybS1saW5lIHsgd2hpdGUtc3BhY2U6IHByZS13cmFwOyBvdmVyZmxvdy13cmFwOiBhbnl3aGVyZTsgfVxuICAud2YtdGVybS1saW5lLmlzLWNtZCB7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IH1cbiAgLndmLXRlcm0tbGluZS5pcy1vdXQgeyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyB9XG4gIC53Zi10ZXJtLWxpbmUuaXMtZXJyIHsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1zdGF0ZS1lcnJvci1wcmltYXJ5LCAjZTI3ODc4KTsgfVxuICAud2YtdGVybS1saW5lLmlzLW1ldGEgeyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXRlcnRpYXJ5KTsgfVxuICAud2YtdGVybS1wcm9tcHQgeyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXRlcnRpYXJ5KTsgbWFyZ2luLXJpZ2h0OiA4cHg7IHVzZXItc2VsZWN0OiBub25lOyB9XG4gIC53Zi10ZXJtaW5hbC1jb21wb3NlIHtcbiAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDA7IG1pbi1oZWlnaHQ6IDM2cHg7IHBhZGRpbmc6IDAgMTRweDsgZmxleDogbm9uZTtcbiAgICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMSk7XG4gICAgZm9udDogMTNweC8xLjU1IHVpLW1vbm9zcGFjZSwgQ29uc29sYXMsIFwiQ2FzY2FkaWEgTW9ub1wiLCBtb25vc3BhY2U7XG4gIH1cbiAgLndmLXRlcm1pbmFsLWNvbXBvc2U6Zm9jdXMtd2l0aGluIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgfVxuICAud2YtdGVybWluYWwtaW5wdXQge1xuICAgIGZsZXg6IDE7IG1pbi13aWR0aDogMDsgYm9yZGVyOiAwOyBwYWRkaW5nOiA4cHggMDsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgb3V0bGluZTogbm9uZTsgZm9udDogaW5oZXJpdDtcbiAgfVxuICAud2YtdGVybWluYWwtaW5wdXQ6ZGlzYWJsZWQgeyBvcGFjaXR5OiAwLjU1OyB9XG4gIC53Zi10ZXJtaW5hbC1pbnB1dDo6cGxhY2Vob2xkZXIgeyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXRlcnRpYXJ5KTsgfVxuICAud2YtaHViLWRvdCB7IHdpZHRoOiA3cHg7IGhlaWdodDogN3B4OyBib3JkZXItcmFkaXVzOiA1MCU7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyB9XG4gIC53Zi1odWItZG90LmlzLW9uIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLXN0YXRlLXN1Y2Nlc3MtcHJpbWFyeSwgIzNlY2Y4ZSk7IH1cbiAgLndmLWVkaXRvci1yZXN0b3JlIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7IHRvcDogMTA4cHg7IHJpZ2h0OiA4cHg7IHotaW5kZXg6IDIyOyBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA0cHg7XG4gICAgbWluLWhlaWdodDogMzJweDsgcGFkZGluZzogMCAxMHB4OyBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwyKTsgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1iZy1iYXNlKTsgY3Vyc29yOiBwb2ludGVyO1xuICAgIGZvbnQ6IGluaGVyaXQ7IGZvbnQtc2l6ZTogMTJweDsgcG9pbnRlci1ldmVudHM6IGF1dG87XG4gICAgYW5pbWF0aW9uOiB3Zi10cmVlLWluIDAuMnMgZWFzZTtcbiAgfVxuICAud2YtZWRpdG9yLXJlc3RvcmUuaXMtbGlnaHQgeyBjb2xvcjogIzFlMWUxZTsgYmFja2dyb3VuZDogI2ZmZmZmZjsgYm9yZGVyLWNvbG9yOiAjZTVlNWU1OyB9XG4gIC53Zi1lZGl0b3ItcmVzdG9yZS5pcy1kYXJrIHsgY29sb3I6IHJnYigyNDksIDI1MCwgMjUxKTsgYmFja2dyb3VuZDogcmdiKDQ0LCA0NCwgNDYpOyBib3JkZXItY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xMik7IH1cbiAgLndmLWVkaXRvci1yZXN0b3JlOmhvdmVyIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgfVxuICAud2YtZWRpdG9yLXJlc3RvcmUuaXMtbGlnaHQ6aG92ZXIgeyBiYWNrZ3JvdW5kOiAjZjNmM2YzOyB9XG4gIC53Zi1lZGl0b3ItcmVzdG9yZS5pcy1kYXJrOmhvdmVyIHsgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KTsgfVxuICAud2Ytc2V0dGluZ3MtYm9keSB7IHBhZGRpbmc6IDE2cHg7IG92ZXJmbG93OiBhdXRvOyB9XG4gIC53Zi1zZXR0aW5ncy1oZWFkaW5nIHsgbWFyZ2luOiAxNnB4IDAgOHB4OyBmb250LXNpemU6IDEzcHg7IGZvbnQtd2VpZ2h0OiA2MDA7IH1cbiAgLndmLXNldHRpbmdzLWhlYWRpbmc6Zmlyc3QtY2hpbGQgeyBtYXJnaW4tdG9wOiAwOyB9XG4gIC53Zi1zZXR0aW5ncy1kZXNjIHsgbWFyZ2luOiAwIDAgMTBweDsgZm9udC1zaXplOiAxMnB4OyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IGxpbmUtaGVpZ2h0OiAxLjU7IH1cbiAgLndmLXBhaXItY2FyZCB7XG4gICAgbWFyZ2luOiAwIDAgMTJweDsgcGFkZGluZzogMTJweDsgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMik7IGJvcmRlci1yYWRpdXM6IDEycHg7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWxheWVyLTEsIHZhcigtLWRzdy1hbGlhcy1iZy1iYXNlKSk7XG4gICAgYW5pbWF0aW9uOiB3Zi10cmVlLWluIDAuMThzIGVhc2U7XG4gIH1cbiAgLndmLXBhaXItcm93IHsgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA4cHg7IG1hcmdpbjogNnB4IDA7IGZvbnQtc2l6ZTogMTJweDsgfVxuICAud2YtcGFpci1sYWJlbCB7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgZmxleDogbm9uZTsgd2lkdGg6IDcycHg7IH1cbiAgLndmLXBhaXItdmFsdWUge1xuICAgIG1pbi13aWR0aDogMDsgZmxleDogMTsgb3ZlcmZsb3c6IGhpZGRlbjsgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7IHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgZm9udDogMTJweC8xLjQgdWktbW9ub3NwYWNlLCBDb25zb2xhcywgbW9ub3NwYWNlO1xuICB9XG4gIC53Zi1wYWlyLWNvcHkge1xuICAgIGhlaWdodDogMjZweDsgcGFkZGluZzogMCAxMHB4OyBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwyKTsgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50OyBjb2xvcjogaW5oZXJpdDsgY3Vyc29yOiBwb2ludGVyOyBmb250OiBpbmhlcml0OyBmb250LXNpemU6IDEycHg7XG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDAuMTJzIGVhc2UsIGJhY2tncm91bmQgMC4xMnMgZWFzZTtcbiAgfVxuICAud2YtcGFpci1jb3B5OmhvdmVyIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgfVxuICAud2YtcGFpci1jb3B5OmFjdGl2ZSB7IHRyYW5zZm9ybTogc2NhbGUoMC45Nik7IH1cbiAgLndmLXBhaXItcXIgeyBkaXNwbGF5OiBibG9jazsgd2lkdGg6IDE2MHB4OyBoZWlnaHQ6IDE2MHB4OyBtYXJnaW46IDEwcHggMDsgYm9yZGVyLXJhZGl1czogOHB4OyBiYWNrZ3JvdW5kOiAjZmZmOyB9XG4gIC53Zi1jaG9pY2Uge1xuICAgIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogMTBweDsgd2lkdGg6IDEwMCU7IG1hcmdpbjogMCAwIDhweDsgcGFkZGluZzogMTBweCAxMnB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpOyBib3JkZXItcmFkaXVzOiAxMHB4OyBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyBjdXJzb3I6IHBvaW50ZXI7IHRleHQtYWxpZ246IGxlZnQ7IGZvbnQ6IGluaGVyaXQ7IGZvbnQtc2l6ZTogMTNweDtcbiAgICB0cmFuc2l0aW9uOiBib3JkZXItY29sb3IgMC4xNXMgZWFzZSwgYmFja2dyb3VuZCAwLjE1cyBlYXNlO1xuICB9XG4gIC53Zi1jaG9pY2U6aG92ZXIsIC53Zi1jaG9pY2UuaXMtb24geyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyB9XG4gIC53Zi1jaG9pY2UuaXMtb24geyBib3JkZXItY29sb3I6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1wcmltYXJ5LCAjODE4Y2Y4KTsgfVxuICAud2YtcmFkaW8ge1xuICAgIHdpZHRoOiAxNHB4OyBoZWlnaHQ6IDE0cHg7IGJvcmRlci1yYWRpdXM6IDUwJTsgZmxleDogbm9uZTtcbiAgICBib3JkZXI6IDJweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgfVxuICAud2YtcmFkaW8uaXMtb24ge1xuICAgIGJvcmRlci1jb2xvcjogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLXByaW1hcnksICM4MThjZjgpO1xuICAgIGJveC1zaGFkb3c6IGluc2V0IDAgMCAwIDNweCB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtcHJpbWFyeSwgIzgxOGNmOCk7XG4gIH1cbiAgLndmLXJvd1tkcmFnZ2FibGU9XCJ0cnVlXCJdIHsgY3Vyc29yOiBncmFiOyB9XG4gIC53Zi1yb3dbZHJhZ2dhYmxlPVwidHJ1ZVwiXTphY3RpdmUgeyBjdXJzb3I6IGdyYWJiaW5nOyB9XG4gIC8qIFx1NkMxNFx1NkNFMVx1OTFDQ1x1NzY4NFx1NUYxNVx1NzUyOCB0YWdcdUZGMDhcdThGOTNcdTUxNjVcdTY4NDZcdTkxQ0NcdTc2ODQgY2hpcCBcdTc1MzEgRFNIIFx1ODFFQVx1NURGMVx1NkUzMlx1NjdEM1x1RkYwQ1x1OEZEOVx1OTFDQ1x1NTNFQVx1N0JBMVx1NUJGOVx1OEJERFx1NkI2M1x1NjU4N1x1OTBBM1x1NTk1N1x1RkYwOSAqL1xuICAud2YtZmlsZS1jaGlwIHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7IGRpc3BsYXk6IGlubGluZS1mbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDVweDsgbWF4LXdpZHRoOiAyNDBweDtcbiAgICBtaW4taGVpZ2h0OiAyNnB4OyBwYWRkaW5nOiAwIDZweCAwIDdweDsgYm9yZGVyLXJhZGl1czogNnB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1iZy1sYXllci0xLCB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSkpO1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IGZvbnQtc2l6ZTogMTJweDtcbiAgfVxuICAud2YtZmlsZS1jaGlwW2RhdGEtd2YtY2hpcF0geyBjdXJzb3I6IHBvaW50ZXI7IH1cbiAgLndmLWZpbGUtY2hpcFtkYXRhLXdmLWNoaXBdOmhvdmVyIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgfVxuICAud2YtZmlsZS1jaGlwLmlzLXF1b3RlIHsgYm9yZGVyLXN0eWxlOiBkYXNoZWQ7IH1cbiAgLndmLWZpbGUtY2hpcC1raW5kIHtcbiAgICBmb250LXNpemU6IDEwcHg7IGZvbnQtd2VpZ2h0OiA3MDA7IGxldHRlci1zcGFjaW5nOiAwLjAyZW07XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1wcmltYXJ5LCAjODE4Y2Y4KTtcbiAgfVxuICAud2YtZmlsZS1jaGlwLW5hbWUgeyBvdmVyZmxvdzogaGlkZGVuOyB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpczsgd2hpdGUtc3BhY2U6IG5vd3JhcDsgfVxuICAvKiBcdTVGMTVcdTc1MjhcdTk4ODRcdTg5QzhcdTZENkVcdTVDNDJcdUZGMUFcdTYwQUNcdTUwNUMgY2hpcC90YWcgXHU2NUY2XHU2NjNFXHU3OTNBXHU1MzlGXHU2NTg3XHVGRjA4XHU1QjlBXHU0RjREXHU3NTMxIHJlZmVyZW5jZS1wcmV2aWV3LnRzIFx1N0I5N1x1RkYwQ2ZpeGVkIFx1NUI5QVx1NEY0RFx1RkYwOSAqL1xuICAud2YtcmVmLXBvcCB7XG4gICAgcG9zaXRpb246IGZpeGVkOyB6LWluZGV4OiA5NTsgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICB3aWR0aDogMzQwcHg7IG1heC13aWR0aDogY2FsYygxMDB2dyAtIDI0cHgpO1xuICAgIGFuaW1hdGlvbjogd2YtYnViYmxlLWluIDAuMTJzIGVhc2U7XG4gIH1cbiAgLndmLXJlZi1wb3BbaGlkZGVuXSB7IGRpc3BsYXk6IG5vbmU7IH1cbiAgLndmLXJlZi1wb3AtaGludCB7XG4gICAgcGFkZGluZzogNHB4IDEwcHggMDsgZm9udC1zaXplOiAxMXB4OyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXRlcnRpYXJ5KTtcbiAgfVxuICAud2YtY2hpcC1wb3AtaGVhZCB7XG4gICAgcGFkZGluZzogOHB4IDEwcHggNnB4OyBmb250LXNpemU6IDExcHg7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSk7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpO1xuICAgIGJvcmRlci1ib3R0b206IDA7IGJvcmRlci1yYWRpdXM6IDhweCA4cHggMCAwO1xuICB9XG4gIC53Zi1jaGlwLXBvcC1ib2R5IHtcbiAgICBtYXJnaW46IDA7IG1heC1oZWlnaHQ6IDI0MHB4OyBvdmVyZmxvdzogYXV0byBoaWRkZW47IG92ZXJmbG93LXk6IGF1dG87XG4gICAgcGFkZGluZzogOHB4IDEwcHg7IHdpZHRoOiAxMDAlOyBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpOyBib3JkZXItcmFkaXVzOiAwIDAgOHB4IDhweDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctbGF5ZXItMSwgdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpKTtcbiAgICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyBmb250OiAxMnB4LzEuNTUgdWktbW9ub3NwYWNlLCBDb25zb2xhcywgbW9ub3NwYWNlO1xuICAgIHdoaXRlLXNwYWNlOiBwcmUtd3JhcDsgd29yZC1icmVhazogYnJlYWstd29yZDtcbiAgICBib3gtc2hhZG93OiAwIDEwcHggMjhweCByZ2JhKDAsIDAsIDAsIDAuMik7XG4gIH1cbiAgLndmLXNlbGVjdC1idWJibGUge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTsgei1pbmRleDogODsgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgaGVpZ2h0OiAyNnB4OyBwYWRkaW5nOiAwIDEwcHg7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpO1xuICAgIGJvcmRlci1yYWRpdXM6IDZweDsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSk7IGN1cnNvcjogcG9pbnRlcjsgZm9udDogaW5oZXJpdDsgZm9udC1zaXplOiAxMnB4O1xuICAgIGFuaW1hdGlvbjogd2YtYnViYmxlLWluIDAuMTZzIGVhc2U7XG4gICAgYm94LXNoYWRvdzogMCA4cHggMjBweCByZ2JhKDAsIDAsIDAsIDAuMTgpO1xuICB9XG4gIC53Zi1zZWxlY3QtYnViYmxlLmlzLWZpeGVkIHsgcG9zaXRpb246IGZpeGVkOyB6LWluZGV4OiA5MDsgfVxuICAud2Ytc2VsZWN0LWJ1YmJsZTpob3ZlciB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3Zlcik7IH1cbiAgLndmLWZpbGUtY2hpcCB7IHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IG1hcmdpbjogMCAycHg7IH1cbiAgQGtleWZyYW1lcyB3Zi1idWJibGUtaW4ge1xuICAgIGZyb20geyBvcGFjaXR5OiAwOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoNHB4KTsgfVxuICAgIHRvIHsgb3BhY2l0eTogMTsgdHJhbnNmb3JtOiBub25lOyB9XG4gIH1cbiAgW2RhdGEtY29tcG9zZXItY2FyZF0gW3JvbGU9XCJsaXN0Ym94XCJdLFxuICBbZGF0YS1jb21wb3Nlci1zZWF0XSBbcm9sZT1cImxpc3Rib3hcIl0ge1xuICAgIGxlZnQ6IHZhcigtLWRzaC1jb21wb3Nlci1zaWRlLWNsZWFyYW5jZSwgMjhweCkgIWltcG9ydGFudDtcbiAgfVxuICBbZGF0YS1jb21wb3Nlci1jYXJkXS53Zi1jb21wb3Nlci1kcm9wLFxuICBbZGF0YS1jb21wb3Nlci1zZWF0XS53Zi1jb21wb3Nlci1kcm9wIHtcbiAgICBvdXRsaW5lOiAycHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLXByaW1hcnksICM4MThjZjgpO1xuICAgIG91dGxpbmUtb2Zmc2V0OiAycHg7IGJvcmRlci1yYWRpdXM6IDE2cHg7XG4gICAgYm94LXNoYWRvdzogMCAwIDAgNnB4IGNvbG9yLW1peChpbiBzcmdiLCB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtcHJpbWFyeSwgIzgxOGNmOCkgMTglLCB0cmFuc3BhcmVudCk7XG4gIH1cbiAgLndmLW1lbnRpb24tbWVudSB7XG4gICAgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgbWF4LWhlaWdodDogbWluKDM2MHB4LCA0NnZoKTsgb3ZlcmZsb3c6IGF1dG87XG4gICAgcGFkZGluZzogNnB4OyBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwyKTsgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSk7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7XG4gICAgYm94LXNoYWRvdzogMCAxNnB4IDQwcHggcmdiYSgwLCAwLCAwLCAwLjI4KTsgYW5pbWF0aW9uOiB3Zi10cmVlLWluIDAuMTZzIGVhc2U7XG4gIH1cbiAgLndmLW1lbnRpb24tcm93IHtcbiAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDhweDsgd2lkdGg6IDEwMCU7IG1pbi1oZWlnaHQ6IDMycHg7XG4gICAgcGFkZGluZzogNHB4IDhweDsgYm9yZGVyOiAwOyBib3JkZXItcmFkaXVzOiA4cHg7IGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICAgIGNvbG9yOiBpbmhlcml0OyBjdXJzb3I6IHBvaW50ZXI7IHRleHQtYWxpZ246IGxlZnQ7IGZvbnQ6IGluaGVyaXQ7IGZvbnQtc2l6ZTogMTNweDtcbiAgfVxuICAud2YtbWVudGlvbi1yb3c6aG92ZXIsIC53Zi1tZW50aW9uLXJvdy5pcy1hY3RpdmUge1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3Zlcik7XG4gIH1cbiAgLndmLW1lbnRpb24tbmFtZSB7XG4gICAgZmxleDogbm9uZTsgbWF4LXdpZHRoOiA0NiU7IG92ZXJmbG93OiBoaWRkZW47IHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzOyB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICB9XG4gIC53Zi1tZW50aW9uLXBhdGgge1xuICAgIG1pbi13aWR0aDogMDsgZmxleDogMTsgb3ZlcmZsb3c6IGhpZGRlbjsgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7IHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyBmb250LXNpemU6IDEycHg7XG4gIH1cbiAgLndmLW1lbnRpb24tZW1wdHksIC53Zi1tZW50aW9uLXN0YXR1cyB7XG4gICAgcGFkZGluZzogOHB4IDEwcHg7IGZvbnQtc2l6ZTogMTJweDsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpO1xuICB9XG4gIGJvZHk6aGFzKC53Zi1tZW50aW9uLW1lbnUpIFtkYXRhLWNvbXBvc2VyLWNhcmRdIFtyb2xlPVwibGlzdGJveFwiXSxcbiAgYm9keTpoYXMoLndmLW1lbnRpb24tbWVudSkgW2RhdGEtY29tcG9zZXItc2VhdF0gW3JvbGU9XCJsaXN0Ym94XCJdIHtcbiAgICBkaXNwbGF5OiBub25lICFpbXBvcnRhbnQ7XG4gIH1cbmBcbiIsICJ7XG5cdFwiaW5mb3JtYXRpb25fZm9yX2NvbnRyaWJ1dG9yc1wiOiBbXG5cdFx0XCJUaGlzIGZpbGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGZyb20gZGF0YSBpbiBodHRwczovL2dpdGh1Yi5jb20vamVzc2V3ZWVkL3NldGktdWlcIixcblx0XHRcIi0gaWNvbiBkZWZpbml0aW9uczogaHR0cHM6Ly9naXRodWIuY29tL2plc3Nld2VlZC9zZXRpLXVpL2Jsb2IvbWFzdGVyL3N0eWxlcy9fZm9udHMvc2V0aS5sZXNzXCIsXG5cdFx0XCItIGljb24gY29sb3JzOiBodHRwczovL2dpdGh1Yi5jb20vamVzc2V3ZWVkL3NldGktdWkvYmxvYi9tYXN0ZXIvc3R5bGVzL3VpLXZhcmlhYmxlcy5sZXNzXCIsXG5cdFx0XCItIGZpbGUgYXNzb2NpYXRpb25zOiBodHRwczovL2dpdGh1Yi5jb20vamVzc2V3ZWVkL3NldGktdWkvYmxvYi9tYXN0ZXIvc3R5bGVzL2NvbXBvbmVudHMvaWNvbnMvbWFwcGluZy5sZXNzXCIsXG5cdFx0XCJJZiB5b3Ugd2FudCB0byBwcm92aWRlIGEgZml4IG9yIGltcHJvdmVtZW50LCBwbGVhc2UgY3JlYXRlIGEgcHVsbCByZXF1ZXN0IGFnYWluc3QgdGhlIGplc3Nld2VlZC9zZXRpLXVpIHJlcG9zaXRvcnkuXCIsXG5cdFx0XCJPbmNlIGFjY2VwdGVkIHRoZXJlLCB3ZSBhcmUgaGFwcHkgdG8gcmVjZWl2ZSBhbiB1cGRhdGUgcmVxdWVzdC5cIlxuXHRdLFxuXHRcImZvbnRzXCI6IFtcblx0XHR7XG5cdFx0XHRcImlkXCI6IFwic2V0aVwiLFxuXHRcdFx0XCJzcmNcIjogW1xuXHRcdFx0XHR7XG5cdFx0XHRcdFx0XCJwYXRoXCI6IFwiLi9zZXRpLndvZmZcIixcblx0XHRcdFx0XHRcImZvcm1hdFwiOiBcIndvZmZcIlxuXHRcdFx0XHR9XG5cdFx0XHRdLFxuXHRcdFx0XCJ3ZWlnaHRcIjogXCJub3JtYWxcIixcblx0XHRcdFwic3R5bGVcIjogXCJub3JtYWxcIixcblx0XHRcdFwic2l6ZVwiOiBcIjE1MCVcIlxuXHRcdH1cblx0XSxcblx0XCJpY29uRGVmaW5pdGlvbnNcIjoge1xuXHRcdFwiX1JfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9SXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDAxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfYXJnZG93bl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2FyZ2Rvd25cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9hc21fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9hc21cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9hdWRpb19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2F1ZGlvXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfYmFiZWxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9iYWJlbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwNlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2JhemVsX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfYmF6ZWxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9iYXplbF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0NTUxNTVcIlxuXHRcdH0sXG5cdFx0XCJfYmF6ZWxfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwN1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNGQ1YTVlXCJcblx0XHR9LFxuXHRcdFwiX2JpY2VwX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfYmljZXBcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9ib3dlcl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2Jvd2VyXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfYnNsX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfYnNsXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfY19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2NcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMENcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9jLXNoYXJwX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfYy1zaGFycFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2NfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2NfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2NfMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2NfMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2Nha2VfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMERcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9jYWtlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfY2FrZV9waHBfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMEVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9jYWtlX3BocFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwRVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2Nsb2NrX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDEyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfY2xvY2tcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9jbG9ja18xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDEyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2MjczNzlcIlxuXHRcdH0sXG5cdFx0XCJfY2xvY2tfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxMlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNmQ4MDg2XCJcblx0XHR9LFxuXHRcdFwiX2Nsb2p1cmVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9jbG9qdXJlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDEzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfY2xvanVyZV8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDEzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfY2xvanVyZV8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDEzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfY29kZS1jbGltYXRlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDE0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfY29kZS1jbGltYXRlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDE0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfY29kZS1zZWFyY2hfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9jb2RlLXNlYXJjaFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2NvZmZlZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxNlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2NvZmZlZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxNlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2NvbGRmdXNpb25fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMThcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9jb2xkZnVzaW9uXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDE4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfY29uZmlnX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDE5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2MjczNzlcIlxuXHRcdH0sXG5cdFx0XCJfY29uZmlnXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDE5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2ZDgwODZcIlxuXHRcdH0sXG5cdFx0XCJfY3BwX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfY3BwXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfY3BwXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9jcHBfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2NwcF8yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfY3BwXzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9jcnlzdGFsX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiZmMyYzFcIlxuXHRcdH0sXG5cdFx0XCJfY3J5c3RhbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZDRkN2Q2XCJcblx0XHR9LFxuXHRcdFwiX2NyeXN0YWxfZW1iZWRkZWRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2JmYzJjMVwiXG5cdFx0fSxcblx0XHRcIl9jcnlzdGFsX2VtYmVkZGVkXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkNGQ3ZDZcIlxuXHRcdH0sXG5cdFx0XCJfY3NzX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfY3NzXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfY3N2X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfY3N2XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfY3VfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9jdVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxRlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2N1XzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9jdV8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfZF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyMFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2RcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9kYXJ0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDIxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfZGFydFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyMVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2RiX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDIyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkZDRiNzhcIlxuXHRcdH0sXG5cdFx0XCJfZGJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Y1NTM4NVwiXG5cdFx0fSxcblx0XHRcIl9kYl8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDIyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfZGJfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyMlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2RlZmF1bHRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2JmYzJjMVwiXG5cdFx0fSxcblx0XHRcIl9kZWZhdWx0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDIzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkNGQ3ZDZcIlxuXHRcdH0sXG5cdFx0XCJfZG9ja2VyX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfZG9ja2VyXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfZG9ja2VyXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ1NTE1NVwiXG5cdFx0fSxcblx0XHRcIl9kb2NrZXJfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNGQ1YTVlXCJcblx0XHR9LFxuXHRcdFwiX2RvY2tlcl8yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfZG9ja2VyXzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9kb2NrZXJfM19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZGQ0Yjc4XCJcblx0XHR9LFxuXHRcdFwiX2RvY2tlcl8zXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNmNTUzODVcIlxuXHRcdH0sXG5cdFx0XCJfZWpzX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfZWpzXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfZWxpeGlyX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfZWxpeGlyXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfZWxpeGlyX3NjcmlwdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2VsaXhpcl9zY3JpcHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9lbG1fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9lbG1cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9lc2xpbnRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9lc2xpbnRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9lc2xpbnRfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDU1MTU1XCJcblx0XHR9LFxuXHRcdFwiX2VzbGludF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0ZDVhNWVcIlxuXHRcdH0sXG5cdFx0XCJfZXRoZXJldW1fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9ldGhlcmV1bVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyRFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2Ytc2hhcnBfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9mLXNoYXJwXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfZmF2aWNvbl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyRlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2Zhdmljb25cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9maXJlYmFzZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzMFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2ZpcmViYXNlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDMwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfZmlyZWZveF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzMVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2ZpcmVmb3hcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9mb250X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDMzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfZm9udFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2dpdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzNFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjM2I0YjUyXCJcblx0XHR9LFxuXHRcdFwiX2dpdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzNFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDE1MzViXCJcblx0XHR9LFxuXHRcdFwiX2dpdGh1Yl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzN1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYmZjMmMxXCJcblx0XHR9LFxuXHRcdFwiX2dpdGh1YlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzN1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZDRkN2Q2XCJcblx0XHR9LFxuXHRcdFwiX2dpdGxhYl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzOFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2dpdGxhYlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzOFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2dvX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDM5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfZ29cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9nbzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0FcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9nbzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0FcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9nb2RvdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2dvZG90XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfZ29kb3RfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2dvZG90XzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0JcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9nb2RvdF8yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfZ29kb3RfMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2dvZG90XzNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0JcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9nb2RvdF8zXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfZ3JhZGxlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfZ3JhZGxlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfZ3JhaWxzX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfZ3JhaWxzXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfZ3JhcGhxbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzRVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZGQ0Yjc4XCJcblx0XHR9LFxuXHRcdFwiX2dyYXBocWxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0VcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Y1NTM4NVwiXG5cdFx0fSxcblx0XHRcIl9ncnVudF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzRlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2dydW50XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfZ3VscF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2d1bHBcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9oYWNrbGFuZ19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2hhY2tsYW5nXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfaGFtbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2hhbWxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9oYXBwZW5pbmdzX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfaGFwcGVuaW5nc1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2hhc2tlbGxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9oYXNrZWxsXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfaGF4ZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2hheGVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9oYXhlXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9oYXhlXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9oYXhlXzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9oYXhlXzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9oYXhlXzNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9oYXhlXzNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9oZXJva3VfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9oZXJva3VcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9oZXhfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9oZXhcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9odG1sX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfaHRtbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2h0bWxfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2h0bWxfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2h0bWxfMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2h0bWxfMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2h0bWxfM19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2h0bWxfM1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2h0bWxfZXJiX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfaHRtbF9lcmJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9pZ25vcmVkX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDRBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiMzYjRiNTJcIlxuXHRcdH0sXG5cdFx0XCJfaWdub3JlZFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDE1MzViXCJcblx0XHR9LFxuXHRcdFwiX2lsbHVzdHJhdG9yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDRCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfaWxsdXN0cmF0b3JcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNEJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9pbWFnZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0Q1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2ltYWdlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDRDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfaW5mb19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2luZm9cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNERcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9pb25pY19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2lvbmljXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDRFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfamFkZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2phZGVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNEZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9qYXZhX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfamF2YVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2phdmFfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2phdmFfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2phdmFzY3JpcHRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9qYXZhc2NyaXB0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfamF2YXNjcmlwdF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfamF2YXNjcmlwdF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfamF2YXNjcmlwdF8yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfamF2YXNjcmlwdF8yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfamVua2luc19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2plbmtpbnNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9qaW5qYV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2ppbmphXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfanNvbl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2pzb25cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9qc29uXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9qc29uXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9qdWxpYV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1NlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2p1bGlhXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfa2FybWFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9rYXJtYVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2tvdGxpbl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2tvdGxpblwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2xlc3NfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9sZXNzXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfbGljZW5zZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2xpY2Vuc2VcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9saWNlbnNlXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9saWNlbnNlXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9saWNlbnNlXzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9saWNlbnNlXzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9saXF1aWRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9saXF1aWRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9saXZlc2NyaXB0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfbGl2ZXNjcmlwdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1Q1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2xvY2tfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNURcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9sb2NrXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfbHVhX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfbHVhXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfbWFrZWZpbGVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9tYWtlZmlsZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX21ha2VmaWxlXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9tYWtlZmlsZV8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfbWFrZWZpbGVfMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNjI3Mzc5XCJcblx0XHR9LFxuXHRcdFwiX21ha2VmaWxlXzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzZkODA4NlwiXG5cdFx0fSxcblx0XHRcIl9tYWtlZmlsZV8zX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfbWFrZWZpbGVfM1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX21hcmtkb3duX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDYwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfbWFya2Rvd25cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9tYXZlbl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX21hdmVuXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDYxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfbWRvX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDYyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfbWRvXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDYyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfbXVzdGFjaGVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9tdXN0YWNoZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX25pbV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX25pbVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX25vdGVib29rX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfbm90ZWJvb2tcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9ucG1fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzNiNGI1MlwiXG5cdFx0fSxcblx0XHRcIl9ucG1cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQxNTM1YlwiXG5cdFx0fSxcblx0XHRcIl9ucG1fMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX25wbV8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfbnBtX2lnbm9yZWRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzNiNGI1MlwiXG5cdFx0fSxcblx0XHRcIl9ucG1faWdub3JlZFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDE1MzViXCJcblx0XHR9LFxuXHRcdFwiX251bmp1Y2tzX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfbnVuanVja3NcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9vY2FtbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX29jYW1sXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfb2RhdGFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9vZGF0YVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3BkZGxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9wZGRsXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfcGRmX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfcGRmXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfcGVybF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3BlcmxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9waG90b3Nob3BfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9waG90b3Nob3BcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9waHBfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9waHBcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9waXBlbGluZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3BpcGVsaW5lXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDcxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfcGxhbl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX3BsYW5cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9wbGF0Zm9ybWlvX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDczXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfcGxhdGZvcm1pb1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3Bvd2Vyc2hlbGxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9wb3dlcnNoZWxsXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDc0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfcHJpc21hX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDc1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfcHJpc21hXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDc1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfcHJvbG9nX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDc3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfcHJvbG9nXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDc3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfcHVnX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDc4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfcHVnXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDc4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfcHVwcGV0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDc5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfcHVwcGV0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDc5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfcHVyZXNjcmlwdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYmZjMmMxXCJcblx0XHR9LFxuXHRcdFwiX3B1cmVzY3JpcHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0FcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Q0ZDdkNlwiXG5cdFx0fSxcblx0XHRcIl9weXRob25fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0JcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9weXRob25cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0JcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9yZWFjdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3JlYWN0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfcmVhY3RfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3JlYWN0XzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0RcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9yZWFzb25tbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX3JlYXNvbm1sXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfcmVzY3JpcHRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0ZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9yZXNjcmlwdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX3Jlc2NyaXB0XzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0ZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2RkNGI3OFwiXG5cdFx0fSxcblx0XHRcIl9yZXNjcmlwdF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNmNTUzODVcIlxuXHRcdH0sXG5cdFx0XCJfcm9sbHVwX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDgwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfcm9sbHVwXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDgwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfcnVieV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX3J1YnlcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9ydXN0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDgyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2MjczNzlcIlxuXHRcdH0sXG5cdFx0XCJfcnVzdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNmQ4MDg2XCJcblx0XHR9LFxuXHRcdFwiX3NhbGVzZm9yY2VfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9zYWxlc2ZvcmNlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDgzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfc2Fzc19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZGQ0Yjc4XCJcblx0XHR9LFxuXHRcdFwiX3Nhc3NcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Y1NTM4NVwiXG5cdFx0fSxcblx0XHRcIl9zYnRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9zYnRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9zY2FsYV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4NlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX3NjYWxhXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDg2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfc2hlbGxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9zaGVsbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX3NsaW1fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOEFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9zbGltXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfc21hcnR5X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfc21hcnR5XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfc3ByaW5nX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfc3ByaW5nXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfc3R5bGVsaW50X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiZmMyYzFcIlxuXHRcdH0sXG5cdFx0XCJfc3R5bGVsaW50XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkNGQ3ZDZcIlxuXHRcdH0sXG5cdFx0XCJfc3R5bGVsaW50XzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOERcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ1NTE1NVwiXG5cdFx0fSxcblx0XHRcIl9zdHlsZWxpbnRfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNGQ1YTVlXCJcblx0XHR9LFxuXHRcdFwiX3N0eWx1c19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX3N0eWx1c1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX3N1YmxpbWVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOEZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9zdWJsaW1lXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfc3ZlbHRlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDkwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfc3ZlbHRlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDkwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfc3ZnX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDkxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfc3ZnXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDkxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfc3ZnXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9zdmdfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3N3aWZ0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDkyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfc3dpZnRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl90ZXJyYWZvcm1fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl90ZXJyYWZvcm1cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl90ZXhfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl90ZXhcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl90ZXhfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX3RleF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfdGV4XzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl90ZXhfMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3RleF8zX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiZmMyYzFcIlxuXHRcdH0sXG5cdFx0XCJfdGV4XzNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Q0ZDdkNlwiXG5cdFx0fSxcblx0XHRcIl90b2RvXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk2XCJcblx0XHR9LFxuXHRcdFwiX3RzY29uZmlnX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfdHNjb25maWdcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl90d2lnX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfdHdpZ1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX3R5cGVzY3JpcHRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl90eXBlc2NyaXB0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfdHlwZXNjcmlwdF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfdHlwZXNjcmlwdF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfdmFsYV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNjI3Mzc5XCJcblx0XHR9LFxuXHRcdFwiX3ZhbGFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzZkODA4NlwiXG5cdFx0fSxcblx0XHRcIl92aWRlb19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZGQ0Yjc4XCJcblx0XHR9LFxuXHRcdFwiX3ZpZGVvXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNmNTUzODVcIlxuXHRcdH0sXG5cdFx0XCJfdml0ZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5Q1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX3ZpdGVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOUNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl92dWVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOURcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl92dWVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOURcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl93YXNtX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfd2FzbVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX3dhdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX3dhdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX3dlYnBhY2tfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl93ZWJwYWNrXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEEwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfd2d0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEExXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfd2d0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEExXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfd2luZG93c19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBMlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3dpbmRvd3NcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl93b3JkX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEEzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfd29yZFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3hsc19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBNFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX3hsc1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBNFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX3htbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3htbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3lhcm5fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl95YXJuXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfeW1sX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfeW1sXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfemlnX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfemlnXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfemlwX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfemlwXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfemlwXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzYyNzM3OVwiXG5cdFx0fSxcblx0XHRcIl96aXBfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNmQ4MDg2XCJcblx0XHR9XG5cdH0sXG5cdFwiZmlsZVwiOiBcIl9kZWZhdWx0XCIsXG5cdFwiZmlsZUV4dGVuc2lvbnNcIjoge1xuXHRcdFwiYnNsXCI6IFwiX2JzbFwiLFxuXHRcdFwibWRvXCI6IFwiX21kb1wiLFxuXHRcdFwiY2xzXCI6IFwiX3NhbGVzZm9yY2VcIixcblx0XHRcImFwZXhcIjogXCJfc2FsZXNmb3JjZVwiLFxuXHRcdFwiYXNtXCI6IFwiX2FzbVwiLFxuXHRcdFwic1wiOiBcIl9hc21cIixcblx0XHRcImJpY2VwXCI6IFwiX2JpY2VwXCIsXG5cdFx0XCJiemxcIjogXCJfYmF6ZWxcIixcblx0XHRcImJhemVsXCI6IFwiX2JhemVsXCIsXG5cdFx0XCJidWlsZFwiOiBcIl9iYXplbFwiLFxuXHRcdFwid29ya3NwYWNlXCI6IFwiX2JhemVsXCIsXG5cdFx0XCJiYXplbGlnbm9yZVwiOiBcIl9iYXplbFwiLFxuXHRcdFwiYmF6ZWx2ZXJzaW9uXCI6IFwiX2JhemVsXCIsXG5cdFx0XCJoXCI6IFwiX2NfMVwiLFxuXHRcdFwiYXNweFwiOiBcIl9odG1sXCIsXG5cdFx0XCJhc2N4XCI6IFwiX2h0bWxfMVwiLFxuXHRcdFwiYXNheFwiOiBcIl9odG1sXzJcIixcblx0XHRcIm1hc3RlclwiOiBcIl9odG1sXzJcIixcblx0XHRcImhoXCI6IFwiX2NwcF8xXCIsXG5cdFx0XCJocHBcIjogXCJfY3BwXzFcIixcblx0XHRcImh4eFwiOiBcIl9jcHBfMVwiLFxuXHRcdFwiaCsrXCI6IFwiX2NwcF8xXCIsXG5cdFx0XCJlZG5cIjogXCJfY2xvanVyZV8xXCIsXG5cdFx0XCJjZmNcIjogXCJfY29sZGZ1c2lvblwiLFxuXHRcdFwiY2ZtXCI6IFwiX2NvbGRmdXNpb25cIixcblx0XHRcImxpdGNvZmZlZVwiOiBcIl9jb2ZmZWVcIixcblx0XHRcImNvbmZpZ1wiOiBcIl9jb25maWdcIixcblx0XHRcImNyXCI6IFwiX2NyeXN0YWxcIixcblx0XHRcImVjclwiOiBcIl9jcnlzdGFsX2VtYmVkZGVkXCIsXG5cdFx0XCJzbGFuZ1wiOiBcIl9jcnlzdGFsX2VtYmVkZGVkXCIsXG5cdFx0XCJjc29uXCI6IFwiX2pzb25cIixcblx0XHRcImNzcy5tYXBcIjogXCJfY3NzXCIsXG5cdFx0XCJzc3NcIjogXCJfY3NzXCIsXG5cdFx0XCJjc3ZcIjogXCJfY3N2XCIsXG5cdFx0XCJ4bHNcIjogXCJfeGxzXCIsXG5cdFx0XCJ4bHN4XCI6IFwiX3hsc1wiLFxuXHRcdFwiY3VoXCI6IFwiX2N1XzFcIixcblx0XHRcImh1XCI6IFwiX2N1XzFcIixcblx0XHRcImNha2VcIjogXCJfY2FrZVwiLFxuXHRcdFwiY3RwXCI6IFwiX2Nha2VfcGhwXCIsXG5cdFx0XCJkXCI6IFwiX2RcIixcblx0XHRcImRvY1wiOiBcIl93b3JkXCIsXG5cdFx0XCJkb2N4XCI6IFwiX3dvcmRcIixcblx0XHRcImVqc1wiOiBcIl9lanNcIixcblx0XHRcImV4XCI6IFwiX2VsaXhpclwiLFxuXHRcdFwiZXhzXCI6IFwiX2VsaXhpcl9zY3JpcHRcIixcblx0XHRcImVsbVwiOiBcIl9lbG1cIixcblx0XHRcImljb1wiOiBcIl9mYXZpY29uXCIsXG5cdFx0XCJnaXRjb25maWdcIjogXCJfZ2l0XCIsXG5cdFx0XCJnaXRrZWVwXCI6IFwiX2dpdFwiLFxuXHRcdFwiZ2l0YXR0cmlidXRlc1wiOiBcIl9naXRcIixcblx0XHRcImdpdG1vZHVsZXNcIjogXCJfZ2l0XCIsXG5cdFx0XCJzbGlkZVwiOiBcIl9nb1wiLFxuXHRcdFwiYXJ0aWNsZVwiOiBcIl9nb1wiLFxuXHRcdFwiZ2RcIjogXCJfZ29kb3RcIixcblx0XHRcImdvZG90XCI6IFwiX2dvZG90XzFcIixcblx0XHRcInRyZXNcIjogXCJfZ29kb3RfMlwiLFxuXHRcdFwidHNjblwiOiBcIl9nb2RvdF8zXCIsXG5cdFx0XCJncmFkbGVcIjogXCJfZ3JhZGxlXCIsXG5cdFx0XCJnc3BcIjogXCJfZ3JhaWxzXCIsXG5cdFx0XCJncWxcIjogXCJfZ3JhcGhxbFwiLFxuXHRcdFwiZ3JhcGhxbFwiOiBcIl9ncmFwaHFsXCIsXG5cdFx0XCJncmFwaHFsc1wiOiBcIl9ncmFwaHFsXCIsXG5cdFx0XCJoYWNrXCI6IFwiX2hhY2tsYW5nXCIsXG5cdFx0XCJoYW1sXCI6IFwiX2hhbWxcIixcblx0XHRcImhzXCI6IFwiX2hhc2tlbGxcIixcblx0XHRcImxoc1wiOiBcIl9oYXNrZWxsXCIsXG5cdFx0XCJoeFwiOiBcIl9oYXhlXCIsXG5cdFx0XCJoeHNcIjogXCJfaGF4ZV8xXCIsXG5cdFx0XCJoeHBcIjogXCJfaGF4ZV8yXCIsXG5cdFx0XCJoeG1sXCI6IFwiX2hheGVfM1wiLFxuXHRcdFwiamFkZVwiOiBcIl9qYWRlXCIsXG5cdFx0XCJjbGFzc1wiOiBcIl9qYXZhXzFcIixcblx0XHRcImNsYXNzcGF0aFwiOiBcIl9qYXZhXCIsXG5cdFx0XCJqcy5tYXBcIjogXCJfamF2YXNjcmlwdFwiLFxuXHRcdFwiY2pzLm1hcFwiOiBcIl9qYXZhc2NyaXB0XCIsXG5cdFx0XCJtanMubWFwXCI6IFwiX2phdmFzY3JpcHRcIixcblx0XHRcInNwZWMuanNcIjogXCJfamF2YXNjcmlwdF8xXCIsXG5cdFx0XCJzcGVjLmNqc1wiOiBcIl9qYXZhc2NyaXB0XzFcIixcblx0XHRcInNwZWMubWpzXCI6IFwiX2phdmFzY3JpcHRfMVwiLFxuXHRcdFwidGVzdC5qc1wiOiBcIl9qYXZhc2NyaXB0XzFcIixcblx0XHRcInRlc3QuY2pzXCI6IFwiX2phdmFzY3JpcHRfMVwiLFxuXHRcdFwidGVzdC5tanNcIjogXCJfamF2YXNjcmlwdF8xXCIsXG5cdFx0XCJlc1wiOiBcIl9qYXZhc2NyaXB0XCIsXG5cdFx0XCJlczVcIjogXCJfamF2YXNjcmlwdFwiLFxuXHRcdFwiZXM3XCI6IFwiX2phdmFzY3JpcHRcIixcblx0XHRcImppbmphXCI6IFwiX2ppbmphXCIsXG5cdFx0XCJqaW5qYTJcIjogXCJfamluamFcIixcblx0XHRcImt0XCI6IFwiX2tvdGxpblwiLFxuXHRcdFwia3RzXCI6IFwiX2tvdGxpblwiLFxuXHRcdFwibGlxdWlkXCI6IFwiX2xpcXVpZFwiLFxuXHRcdFwibHNcIjogXCJfbGl2ZXNjcmlwdFwiLFxuXHRcdFwiYXJnZG93blwiOiBcIl9hcmdkb3duXCIsXG5cdFx0XCJhZFwiOiBcIl9hcmdkb3duXCIsXG5cdFx0XCJtdXN0YWNoZVwiOiBcIl9tdXN0YWNoZVwiLFxuXHRcdFwic3RhY2hlXCI6IFwiX211c3RhY2hlXCIsXG5cdFx0XCJuaW1cIjogXCJfbmltXCIsXG5cdFx0XCJuaW1zXCI6IFwiX25pbVwiLFxuXHRcdFwiZ2l0aHViLWlzc3Vlc1wiOiBcIl9naXRodWJcIixcblx0XHRcImlweW5iXCI6IFwiX25vdGVib29rXCIsXG5cdFx0XCJuamtcIjogXCJfbnVuanVja3NcIixcblx0XHRcIm51bmp1Y2tzXCI6IFwiX251bmp1Y2tzXCIsXG5cdFx0XCJudW5qc1wiOiBcIl9udW5qdWNrc1wiLFxuXHRcdFwibnVualwiOiBcIl9udW5qdWNrc1wiLFxuXHRcdFwibmpzXCI6IFwiX251bmp1Y2tzXCIsXG5cdFx0XCJualwiOiBcIl9udW5qdWNrc1wiLFxuXHRcdFwibnBtLWRlYnVnLmxvZ1wiOiBcIl9ucG1cIixcblx0XHRcIm5wbWlnbm9yZVwiOiBcIl9ucG1fMVwiLFxuXHRcdFwibnBtcmNcIjogXCJfbnBtXzFcIixcblx0XHRcIm1sXCI6IFwiX29jYW1sXCIsXG5cdFx0XCJtbGlcIjogXCJfb2NhbWxcIixcblx0XHRcImNteFwiOiBcIl9vY2FtbFwiLFxuXHRcdFwiY214YVwiOiBcIl9vY2FtbFwiLFxuXHRcdFwib2RhdGFcIjogXCJfb2RhdGFcIixcblx0XHRcInBocC5pbmNcIjogXCJfcGhwXCIsXG5cdFx0XCJwaXBlbGluZVwiOiBcIl9waXBlbGluZVwiLFxuXHRcdFwicGRkbFwiOiBcIl9wZGRsXCIsXG5cdFx0XCJwbGFuXCI6IFwiX3BsYW5cIixcblx0XHRcImhhcHBlbmluZ3NcIjogXCJfaGFwcGVuaW5nc1wiLFxuXHRcdFwicHJpc21hXCI6IFwiX3ByaXNtYVwiLFxuXHRcdFwicHBcIjogXCJfcHVwcGV0XCIsXG5cdFx0XCJlcHBcIjogXCJfcHVwcGV0XCIsXG5cdFx0XCJwdXJzXCI6IFwiX3B1cmVzY3JpcHRcIixcblx0XHRcInNwZWMuanN4XCI6IFwiX3JlYWN0XzFcIixcblx0XHRcInRlc3QuanN4XCI6IFwiX3JlYWN0XzFcIixcblx0XHRcImNqc3hcIjogXCJfcmVhY3RcIixcblx0XHRcInNwZWMudHN4XCI6IFwiX3JlYWN0XzFcIixcblx0XHRcInRlc3QudHN4XCI6IFwiX3JlYWN0XzFcIixcblx0XHRcInJlXCI6IFwiX3JlYXNvbm1sXCIsXG5cdFx0XCJyZXNcIjogXCJfcmVzY3JpcHRcIixcblx0XHRcInJlc2lcIjogXCJfcmVzY3JpcHRfMVwiLFxuXHRcdFwiclwiOiBcIl9SXCIsXG5cdFx0XCJybWRcIjogXCJfUlwiLFxuXHRcdFwiZXJiXCI6IFwiX2h0bWxfZXJiXCIsXG5cdFx0XCJlcmIuaHRtbFwiOiBcIl9odG1sX2VyYlwiLFxuXHRcdFwiaHRtbC5lcmJcIjogXCJfaHRtbF9lcmJcIixcblx0XHRcInNhc3NcIjogXCJfc2Fzc1wiLFxuXHRcdFwic3ByaW5nYmVhbnNcIjogXCJfc3ByaW5nXCIsXG5cdFx0XCJzbGltXCI6IFwiX3NsaW1cIixcblx0XHRcInNtYXJ0eS50cGxcIjogXCJfc21hcnR5XCIsXG5cdFx0XCJ0cGxcIjogXCJfc21hcnR5XCIsXG5cdFx0XCJzYnRcIjogXCJfc2J0XCIsXG5cdFx0XCJzY2FsYVwiOiBcIl9zY2FsYVwiLFxuXHRcdFwic29sXCI6IFwiX2V0aGVyZXVtXCIsXG5cdFx0XCJzdHlsXCI6IFwiX3N0eWx1c1wiLFxuXHRcdFwic3ZlbHRlXCI6IFwiX3N2ZWx0ZVwiLFxuXHRcdFwic29xbFwiOiBcIl9kYl8xXCIsXG5cdFx0XCJ0ZlwiOiBcIl90ZXJyYWZvcm1cIixcblx0XHRcInRmLmpzb25cIjogXCJfdGVycmFmb3JtXCIsXG5cdFx0XCJ0ZnZhcnNcIjogXCJfdGVycmFmb3JtXCIsXG5cdFx0XCJ0ZnZhcnMuanNvblwiOiBcIl90ZXJyYWZvcm1cIixcblx0XHRcImR0eFwiOiBcIl90ZXhfMlwiLFxuXHRcdFwiaW5zXCI6IFwiX3RleF8zXCIsXG5cdFx0XCJ0b21sXCI6IFwiX2NvbmZpZ1wiLFxuXHRcdFwidHdpZ1wiOiBcIl90d2lnXCIsXG5cdFx0XCJzcGVjLnRzXCI6IFwiX3R5cGVzY3JpcHRfMVwiLFxuXHRcdFwidGVzdC50c1wiOiBcIl90eXBlc2NyaXB0XzFcIixcblx0XHRcInZhbGFcIjogXCJfdmFsYVwiLFxuXHRcdFwidmFwaVwiOiBcIl92YWxhXCIsXG5cdFx0XCJjb21wb25lbnRcIjogXCJfaHRtbF8zXCIsXG5cdFx0XCJ2dWVcIjogXCJfdnVlXCIsXG5cdFx0XCJ3YXNtXCI6IFwiX3dhc21cIixcblx0XHRcIndhdFwiOiBcIl93YXRcIixcblx0XHRcInByb1wiOiBcIl9wcm9sb2dcIixcblx0XHRcInppZ1wiOiBcIl96aWdcIixcblx0XHRcImphclwiOiBcIl96aXBcIixcblx0XHRcInppcFwiOiBcIl96aXBfMVwiLFxuXHRcdFwid2d0XCI6IFwiX3dndFwiLFxuXHRcdFwiYWlcIjogXCJfaWxsdXN0cmF0b3JcIixcblx0XHRcInBzZFwiOiBcIl9waG90b3Nob3BcIixcblx0XHRcInBkZlwiOiBcIl9wZGZcIixcblx0XHRcImVvdFwiOiBcIl9mb250XCIsXG5cdFx0XCJ0dGZcIjogXCJfZm9udFwiLFxuXHRcdFwid29mZlwiOiBcIl9mb250XCIsXG5cdFx0XCJ3b2ZmMlwiOiBcIl9mb250XCIsXG5cdFx0XCJvdGZcIjogXCJfZm9udFwiLFxuXHRcdFwiYXZpZlwiOiBcIl9pbWFnZVwiLFxuXHRcdFwiZ2lmXCI6IFwiX2ltYWdlXCIsXG5cdFx0XCJqcGdcIjogXCJfaW1hZ2VcIixcblx0XHRcImpwZWdcIjogXCJfaW1hZ2VcIixcblx0XHRcInBuZ1wiOiBcIl9pbWFnZVwiLFxuXHRcdFwicHhtXCI6IFwiX2ltYWdlXCIsXG5cdFx0XCJzdmdcIjogXCJfc3ZnXCIsXG5cdFx0XCJzdmd4XCI6IFwiX2ltYWdlXCIsXG5cdFx0XCJ0aWZmXCI6IFwiX2ltYWdlXCIsXG5cdFx0XCJ3ZWJwXCI6IFwiX2ltYWdlXCIsXG5cdFx0XCJzdWJsaW1lLXByb2plY3RcIjogXCJfc3VibGltZVwiLFxuXHRcdFwic3VibGltZS13b3Jrc3BhY2VcIjogXCJfc3VibGltZVwiLFxuXHRcdFwibW92XCI6IFwiX3ZpZGVvXCIsXG5cdFx0XCJvZ3ZcIjogXCJfdmlkZW9cIixcblx0XHRcIndlYm1cIjogXCJfdmlkZW9cIixcblx0XHRcImF2aVwiOiBcIl92aWRlb1wiLFxuXHRcdFwibXBnXCI6IFwiX3ZpZGVvXCIsXG5cdFx0XCJtcDRcIjogXCJfdmlkZW9cIixcblx0XHRcIm1wM1wiOiBcIl9hdWRpb1wiLFxuXHRcdFwib2dnXCI6IFwiX2F1ZGlvXCIsXG5cdFx0XCJ3YXZcIjogXCJfYXVkaW9cIixcblx0XHRcImZsYWNcIjogXCJfYXVkaW9cIixcblx0XHRcIjNkc1wiOiBcIl9zdmdfMVwiLFxuXHRcdFwiM2RtXCI6IFwiX3N2Z18xXCIsXG5cdFx0XCJzdGxcIjogXCJfc3ZnXzFcIixcblx0XHRcIm9ialwiOiBcIl9zdmdfMVwiLFxuXHRcdFwiZGFlXCI6IFwiX3N2Z18xXCIsXG5cdFx0XCJiYWJlbHJjXCI6IFwiX2JhYmVsXCIsXG5cdFx0XCJiYWJlbHJjLmpzXCI6IFwiX2JhYmVsXCIsXG5cdFx0XCJiYWJlbHJjLmNqc1wiOiBcIl9iYWJlbFwiLFxuXHRcdFwiYmF6ZWxyY1wiOiBcIl9iYXplbF8xXCIsXG5cdFx0XCJib3dlcnJjXCI6IFwiX2Jvd2VyXCIsXG5cdFx0XCJkb2NrZXJpZ25vcmVcIjogXCJfZG9ja2VyXzFcIixcblx0XHRcImNvZGVjbGltYXRlLnltbFwiOiBcIl9jb2RlLWNsaW1hdGVcIixcblx0XHRcImVzbGludHJjXCI6IFwiX2VzbGludFwiLFxuXHRcdFwiZXNsaW50cmMuanNcIjogXCJfZXNsaW50XCIsXG5cdFx0XCJlc2xpbnRyYy5janNcIjogXCJfZXNsaW50XCIsXG5cdFx0XCJlc2xpbnRyYy55YW1sXCI6IFwiX2VzbGludFwiLFxuXHRcdFwiZXNsaW50cmMueW1sXCI6IFwiX2VzbGludFwiLFxuXHRcdFwiZXNsaW50cmMuanNvblwiOiBcIl9lc2xpbnRcIixcblx0XHRcImVzbGludGlnbm9yZVwiOiBcIl9lc2xpbnRfMVwiLFxuXHRcdFwiZmlyZWJhc2VyY1wiOiBcIl9maXJlYmFzZVwiLFxuXHRcdFwiZ2l0bGFiLWNpLnltbFwiOiBcIl9naXRsYWJcIixcblx0XHRcImpzaGludHJjXCI6IFwiX2phdmFzY3JpcHRfMlwiLFxuXHRcdFwianNjc3JjXCI6IFwiX2phdmFzY3JpcHRfMlwiLFxuXHRcdFwic3R5bGVsaW50cmNcIjogXCJfc3R5bGVsaW50XCIsXG5cdFx0XCJzdHlsZWxpbnRyYy5qc29uXCI6IFwiX3N0eWxlbGludFwiLFxuXHRcdFwic3R5bGVsaW50cmMueWFtbFwiOiBcIl9zdHlsZWxpbnRcIixcblx0XHRcInN0eWxlbGludHJjLnltbFwiOiBcIl9zdHlsZWxpbnRcIixcblx0XHRcInN0eWxlbGludHJjLmpzXCI6IFwiX3N0eWxlbGludFwiLFxuXHRcdFwic3R5bGVsaW50aWdub3JlXCI6IFwiX3N0eWxlbGludF8xXCIsXG5cdFx0XCJkaXJlbnZcIjogXCJfY29uZmlnXCIsXG5cdFx0XCJlbnZcIjogXCJfY29uZmlnXCIsXG5cdFx0XCJzdGF0aWNcIjogXCJfY29uZmlnXCIsXG5cdFx0XCJzbHVnaWdub3JlXCI6IFwiX2NvbmZpZ1wiLFxuXHRcdFwidG1wXCI6IFwiX2Nsb2NrXzFcIixcblx0XHRcImh0YWNjZXNzXCI6IFwiX2NvbmZpZ1wiLFxuXHRcdFwia2V5XCI6IFwiX2xvY2tcIixcblx0XHRcImNlcnRcIjogXCJfbG9ja1wiLFxuXHRcdFwiY2VyXCI6IFwiX2xvY2tcIixcblx0XHRcImNydFwiOiBcIl9sb2NrXCIsXG5cdFx0XCJwZW1cIjogXCJfbG9ja1wiLFxuXHRcdFwiZHNfc3RvcmVcIjogXCJfaWdub3JlZFwiXG5cdH0sXG5cdFwiZmlsZU5hbWVzXCI6IHtcblx0XHRcIm1peFwiOiBcIl9oZXhcIixcblx0XHRcImthcm1hLmNvbmYuanNcIjogXCJfa2FybWFcIixcblx0XHRcImthcm1hLmNvbmYuY2pzXCI6IFwiX2thcm1hXCIsXG5cdFx0XCJrYXJtYS5jb25mLm1qc1wiOiBcIl9rYXJtYVwiLFxuXHRcdFwia2FybWEuY29uZi5jb2ZmZWVcIjogXCJfa2FybWFcIixcblx0XHRcInJlYWRtZS5tZFwiOiBcIl9pbmZvXCIsXG5cdFx0XCJyZWFkbWUudHh0XCI6IFwiX2luZm9cIixcblx0XHRcInJlYWRtZVwiOiBcIl9pbmZvXCIsXG5cdFx0XCJjaGFuZ2Vsb2cubWRcIjogXCJfY2xvY2tcIixcblx0XHRcImNoYW5nZWxvZy50eHRcIjogXCJfY2xvY2tcIixcblx0XHRcImNoYW5nZWxvZ1wiOiBcIl9jbG9ja1wiLFxuXHRcdFwiY2hhbmdlcy5tZFwiOiBcIl9jbG9ja1wiLFxuXHRcdFwiY2hhbmdlcy50eHRcIjogXCJfY2xvY2tcIixcblx0XHRcImNoYW5nZXNcIjogXCJfY2xvY2tcIixcblx0XHRcInZlcnNpb24ubWRcIjogXCJfY2xvY2tcIixcblx0XHRcInZlcnNpb24udHh0XCI6IFwiX2Nsb2NrXCIsXG5cdFx0XCJ2ZXJzaW9uXCI6IFwiX2Nsb2NrXCIsXG5cdFx0XCJtdm53XCI6IFwiX21hdmVuXCIsXG5cdFx0XCJwb20ueG1sXCI6IFwiX21hdmVuXCIsXG5cdFx0XCJ0c2NvbmZpZy5qc29uXCI6IFwiX3RzY29uZmlnXCIsXG5cdFx0XCJ2aXRlLmNvbmZpZy5qc1wiOiBcIl92aXRlXCIsXG5cdFx0XCJ2aXRlLmNvbmZpZy50c1wiOiBcIl92aXRlXCIsXG5cdFx0XCJ2aXRlLmNvbmZpZy5tanNcIjogXCJfdml0ZVwiLFxuXHRcdFwidml0ZS5jb25maWcubXRzXCI6IFwiX3ZpdGVcIixcblx0XHRcInZpdGUuY29uZmlnLmNqc1wiOiBcIl92aXRlXCIsXG5cdFx0XCJ2aXRlLmNvbmZpZy5jdHNcIjogXCJfdml0ZVwiLFxuXHRcdFwic3dhZ2dlci5qc29uXCI6IFwiX2pzb25fMVwiLFxuXHRcdFwic3dhZ2dlci55bWxcIjogXCJfanNvbl8xXCIsXG5cdFx0XCJzd2FnZ2VyLnlhbWxcIjogXCJfanNvbl8xXCIsXG5cdFx0XCJtaW1lLnR5cGVzXCI6IFwiX2NvbmZpZ1wiLFxuXHRcdFwiamVua2luc2ZpbGVcIjogXCJfamVua2luc1wiLFxuXHRcdFwiYmFiZWwuY29uZmlnLmpzXCI6IFwiX2JhYmVsXCIsXG5cdFx0XCJiYWJlbC5jb25maWcuanNvblwiOiBcIl9iYWJlbFwiLFxuXHRcdFwiYmFiZWwuY29uZmlnLmNqc1wiOiBcIl9iYWJlbFwiLFxuXHRcdFwiYnVpbGRcIjogXCJfYmF6ZWxcIixcblx0XHRcImJ1aWxkLmJhemVsXCI6IFwiX2JhemVsXCIsXG5cdFx0XCJ3b3Jrc3BhY2VcIjogXCJfYmF6ZWxcIixcblx0XHRcIndvcmtzcGFjZS5iYXplbFwiOiBcIl9iYXplbFwiLFxuXHRcdFwiYm93ZXIuanNvblwiOiBcIl9ib3dlclwiLFxuXHRcdFwiZG9ja2VyLWhlYWx0aGNoZWNrXCI6IFwiX2RvY2tlcl8yXCIsXG5cdFx0XCJlc2xpbnQuY29uZmlnLmpzXCI6IFwiX2VzbGludFwiLFxuXHRcdFwiZmlyZWJhc2UuanNvblwiOiBcIl9maXJlYmFzZVwiLFxuXHRcdFwiZ2Vja29kcml2ZXJcIjogXCJfZmlyZWZveFwiLFxuXHRcdFwiZ3J1bnRmaWxlLmpzXCI6IFwiX2dydW50XCIsXG5cdFx0XCJncnVudGZpbGUuYmFiZWwuanNcIjogXCJfZ3J1bnRcIixcblx0XHRcImdydW50ZmlsZS5jb2ZmZWVcIjogXCJfZ3J1bnRcIixcblx0XHRcImd1bHBmaWxlXCI6IFwiX2d1bHBcIixcblx0XHRcImd1bHBmaWxlLmpzXCI6IFwiX2d1bHBcIixcblx0XHRcImlvbmljLmNvbmZpZy5qc29uXCI6IFwiX2lvbmljXCIsXG5cdFx0XCJpb25pYy5wcm9qZWN0XCI6IFwiX2lvbmljXCIsXG5cdFx0XCJwbGF0Zm9ybWlvLmluaVwiOiBcIl9wbGF0Zm9ybWlvXCIsXG5cdFx0XCJyb2xsdXAuY29uZmlnLmpzXCI6IFwiX3JvbGx1cFwiLFxuXHRcdFwic2Fzcy1saW50LnltbFwiOiBcIl9zYXNzXCIsXG5cdFx0XCJzdHlsZWxpbnQuY29uZmlnLmpzXCI6IFwiX3N0eWxlbGludFwiLFxuXHRcdFwic3R5bGVsaW50LmNvbmZpZy5janNcIjogXCJfc3R5bGVsaW50XCIsXG5cdFx0XCJzdHlsZWxpbnQuY29uZmlnLm1qc1wiOiBcIl9zdHlsZWxpbnRcIixcblx0XHRcInlhcm4uY2xlYW5cIjogXCJfeWFyblwiLFxuXHRcdFwieWFybi5sb2NrXCI6IFwiX3lhcm5cIixcblx0XHRcIndlYnBhY2suY29uZmlnLmpzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29uZmlnLmNqc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbmZpZy5tanNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb25maWcudHNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb25maWcuYnVpbGQuanNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb25maWcuYnVpbGQuY2pzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29uZmlnLmJ1aWxkLm1qc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbmZpZy5idWlsZC50c1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbW1vbi5qc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbW1vbi5janNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb21tb24ubWpzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29tbW9uLnRzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suZGV2LmpzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suZGV2LmNqc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmRldi5tanNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5kZXYudHNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5wcm9kLmpzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2sucHJvZC5janNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5wcm9kLm1qc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLnByb2QudHNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwibGljZW5zZVwiOiBcIl9saWNlbnNlXCIsXG5cdFx0XCJsaWNlbmNlXCI6IFwiX2xpY2Vuc2VcIixcblx0XHRcImxpY2Vuc2UudHh0XCI6IFwiX2xpY2Vuc2VcIixcblx0XHRcImxpY2VuY2UudHh0XCI6IFwiX2xpY2Vuc2VcIixcblx0XHRcImxpY2Vuc2UubWRcIjogXCJfbGljZW5zZVwiLFxuXHRcdFwibGljZW5jZS5tZFwiOiBcIl9saWNlbnNlXCIsXG5cdFx0XCJjb3B5aW5nXCI6IFwiX2xpY2Vuc2VcIixcblx0XHRcImNvcHlpbmcudHh0XCI6IFwiX2xpY2Vuc2VcIixcblx0XHRcImNvcHlpbmcubWRcIjogXCJfbGljZW5zZVwiLFxuXHRcdFwiY29tcGlsaW5nXCI6IFwiX2xpY2Vuc2VfMVwiLFxuXHRcdFwiY29tcGlsaW5nLnR4dFwiOiBcIl9saWNlbnNlXzFcIixcblx0XHRcImNvbXBpbGluZy5tZFwiOiBcIl9saWNlbnNlXzFcIixcblx0XHRcImNvbnRyaWJ1dGluZ1wiOiBcIl9saWNlbnNlXzJcIixcblx0XHRcImNvbnRyaWJ1dGluZy50eHRcIjogXCJfbGljZW5zZV8yXCIsXG5cdFx0XCJjb250cmlidXRpbmcubWRcIjogXCJfbGljZW5zZV8yXCIsXG5cdFx0XCJxbWFrZWZpbGVcIjogXCJfbWFrZWZpbGVfMVwiLFxuXHRcdFwib21ha2VmaWxlXCI6IFwiX21ha2VmaWxlXzJcIixcblx0XHRcImNtYWtlbGlzdHMudHh0XCI6IFwiX21ha2VmaWxlXzNcIixcblx0XHRcInByb2NmaWxlXCI6IFwiX2hlcm9rdVwiLFxuXHRcdFwidG9kb1wiOiBcIl90b2RvXCIsXG5cdFx0XCJ0b2RvLnR4dFwiOiBcIl90b2RvXCIsXG5cdFx0XCJ0b2RvLm1kXCI6IFwiX3RvZG9cIixcblx0XHRcIm5wbS1kZWJ1Zy5sb2dcIjogXCJfbnBtX2lnbm9yZWRcIlxuXHR9LFxuXHRcImxhbmd1YWdlSWRzXCI6IHtcblx0XHRcImJhdFwiOiBcIl93aW5kb3dzXCIsXG5cdFx0XCJjbG9qdXJlXCI6IFwiX2Nsb2p1cmVcIixcblx0XHRcImNvZmZlZXNjcmlwdFwiOiBcIl9jb2ZmZWVcIixcblx0XHRcImpzb25jXCI6IFwiX2pzb25cIixcblx0XHRcImpzb25cIjogXCJfanNvblwiLFxuXHRcdFwiY1wiOiBcIl9jXCIsXG5cdFx0XCJjcHBcIjogXCJfY3BwXCIsXG5cdFx0XCJjdWRhLWNwcFwiOiBcIl9jdVwiLFxuXHRcdFwiY3NoYXJwXCI6IFwiX2Mtc2hhcnBcIixcblx0XHRcImNzc1wiOiBcIl9jc3NcIixcblx0XHRcImRhcnRcIjogXCJfZGFydFwiLFxuXHRcdFwiZG9ja2VyZmlsZVwiOiBcIl9kb2NrZXJcIixcblx0XHRcImlnbm9yZVwiOiBcIl9naXRcIixcblx0XHRcImZzaGFycFwiOiBcIl9mLXNoYXJwXCIsXG5cdFx0XCJnaXQtY29tbWl0XCI6IFwiX2dpdFwiLFxuXHRcdFwiZ29cIjogXCJfZ28yXCIsXG5cdFx0XCJncm9vdnlcIjogXCJfZ3JhaWxzXCIsXG5cdFx0XCJoYW5kbGViYXJzXCI6IFwiX211c3RhY2hlXCIsXG5cdFx0XCJodG1sXCI6IFwiX2h0bWxfM1wiLFxuXHRcdFwicHJvcGVydGllc1wiOiBcIl9jb25maWdcIixcblx0XHRcImphdmFcIjogXCJfamF2YVwiLFxuXHRcdFwiamF2YXNjcmlwdHJlYWN0XCI6IFwiX3JlYWN0XCIsXG5cdFx0XCJqYXZhc2NyaXB0XCI6IFwiX2phdmFzY3JpcHRcIixcblx0XHRcImp1bGlhXCI6IFwiX2p1bGlhXCIsXG5cdFx0XCJ0ZXhcIjogXCJfdGV4XzFcIixcblx0XHRcImxhdGV4XCI6IFwiX3RleFwiLFxuXHRcdFwibGVzc1wiOiBcIl9sZXNzXCIsXG5cdFx0XCJsdWFcIjogXCJfbHVhXCIsXG5cdFx0XCJtYWtlZmlsZVwiOiBcIl9tYWtlZmlsZVwiLFxuXHRcdFwibWFya2Rvd25cIjogXCJfbWFya2Rvd25cIixcblx0XHRcIm9iamVjdGl2ZS1jXCI6IFwiX2NfMlwiLFxuXHRcdFwib2JqZWN0aXZlLWNwcFwiOiBcIl9jcHBfMlwiLFxuXHRcdFwicGVybFwiOiBcIl9wZXJsXCIsXG5cdFx0XCJwaHBcIjogXCJfcGhwXCIsXG5cdFx0XCJwb3dlcnNoZWxsXCI6IFwiX3Bvd2Vyc2hlbGxcIixcblx0XHRcImphZGVcIjogXCJfcHVnXCIsXG5cdFx0XCJweXRob25cIjogXCJfcHl0aG9uXCIsXG5cdFx0XCJyXCI6IFwiX1JcIixcblx0XHRcInJhem9yXCI6IFwiX2h0bWxcIixcblx0XHRcInJ1YnlcIjogXCJfcnVieVwiLFxuXHRcdFwicnVzdFwiOiBcIl9ydXN0XCIsXG5cdFx0XCJzY3NzXCI6IFwiX3Nhc3NcIixcblx0XHRcInNlYXJjaC1yZXN1bHRcIjogXCJfY29kZS1zZWFyY2hcIixcblx0XHRcInNoZWxsc2NyaXB0XCI6IFwiX3NoZWxsXCIsXG5cdFx0XCJzcWxcIjogXCJfZGJcIixcblx0XHRcInN3aWZ0XCI6IFwiX3N3aWZ0XCIsXG5cdFx0XCJ0eXBlc2NyaXB0XCI6IFwiX3R5cGVzY3JpcHRcIixcblx0XHRcInR5cGVzY3JpcHRyZWFjdFwiOiBcIl9yZWFjdFwiLFxuXHRcdFwieG1sXCI6IFwiX3htbFwiLFxuXHRcdFwiZG9ja2VyY29tcG9zZVwiOiBcIl9kb2NrZXJfM1wiLFxuXHRcdFwieWFtbFwiOiBcIl95bWxcIixcblx0XHRcImFyZ2Rvd25cIjogXCJfYXJnZG93blwiLFxuXHRcdFwiYmljZXBcIjogXCJfYmljZXBcIixcblx0XHRcImVsaXhpclwiOiBcIl9lbGl4aXJcIixcblx0XHRcImVsbVwiOiBcIl9lbG1cIixcblx0XHRcImVyYlwiOiBcIl9odG1sX2VyYlwiLFxuXHRcdFwiZ2l0aHViLWlzc3Vlc1wiOiBcIl9naXRodWJcIixcblx0XHRcImdyYWRsZVwiOiBcIl9ncmFkbGVcIixcblx0XHRcImdvZG90XCI6IFwiX2dvZG90XCIsXG5cdFx0XCJoYW1sXCI6IFwiX2hhbWxcIixcblx0XHRcImhhc2tlbGxcIjogXCJfaGFza2VsbFwiLFxuXHRcdFwiaGF4ZVwiOiBcIl9oYXhlXCIsXG5cdFx0XCJqaW5qYVwiOiBcIl9qaW5qYVwiLFxuXHRcdFwia290bGluXCI6IFwiX2tvdGxpblwiLFxuXHRcdFwibXVzdGFjaGVcIjogXCJfbXVzdGFjaGVcIixcblx0XHRcIm51bmp1Y2tzXCI6IFwiX251bmp1Y2tzXCIsXG5cdFx0XCJvY2FtbFwiOiBcIl9vY2FtbFwiLFxuXHRcdFwicmVzY3JpcHRcIjogXCJfcmVzY3JpcHRcIixcblx0XHRcInNhc3NcIjogXCJfc2Fzc1wiLFxuXHRcdFwic3R5bHVzXCI6IFwiX3N0eWx1c1wiLFxuXHRcdFwidGVycmFmb3JtXCI6IFwiX3RlcnJhZm9ybVwiLFxuXHRcdFwidG9kb1wiOiBcIl90b2RvXCIsXG5cdFx0XCJ2YWxhXCI6IFwiX3ZhbGFcIixcblx0XHRcInZ1ZVwiOiBcIl92dWVcIixcblx0XHRcImpzb25sXCI6IFwiX2pzb25cIixcblx0XHRcInBvc3Rjc3NcIjogXCJfY3NzXCIsXG5cdFx0XCJkamFuZ28taHRtbFwiOiBcIl9odG1sXzNcIixcblx0XHRcImJsYWRlXCI6IFwiX3BocFwiXG5cdH0sXG5cdFwibGlnaHRcIjoge1xuXHRcdFwiZmlsZVwiOiBcIl9kZWZhdWx0X2xpZ2h0XCIsXG5cdFx0XCJmaWxlRXh0ZW5zaW9uc1wiOiB7XG5cdFx0XHRcImJzbFwiOiBcIl9ic2xfbGlnaHRcIixcblx0XHRcdFwibWRvXCI6IFwiX21kb19saWdodFwiLFxuXHRcdFx0XCJjbHNcIjogXCJfc2FsZXNmb3JjZV9saWdodFwiLFxuXHRcdFx0XCJhcGV4XCI6IFwiX3NhbGVzZm9yY2VfbGlnaHRcIixcblx0XHRcdFwiYXNtXCI6IFwiX2FzbV9saWdodFwiLFxuXHRcdFx0XCJzXCI6IFwiX2FzbV9saWdodFwiLFxuXHRcdFx0XCJiaWNlcFwiOiBcIl9iaWNlcF9saWdodFwiLFxuXHRcdFx0XCJiemxcIjogXCJfYmF6ZWxfbGlnaHRcIixcblx0XHRcdFwiYmF6ZWxcIjogXCJfYmF6ZWxfbGlnaHRcIixcblx0XHRcdFwiYnVpbGRcIjogXCJfYmF6ZWxfbGlnaHRcIixcblx0XHRcdFwid29ya3NwYWNlXCI6IFwiX2JhemVsX2xpZ2h0XCIsXG5cdFx0XHRcImJhemVsaWdub3JlXCI6IFwiX2JhemVsX2xpZ2h0XCIsXG5cdFx0XHRcImJhemVsdmVyc2lvblwiOiBcIl9iYXplbF9saWdodFwiLFxuXHRcdFx0XCJoXCI6IFwiX2NfMV9saWdodFwiLFxuXHRcdFx0XCJhc3B4XCI6IFwiX2h0bWxfbGlnaHRcIixcblx0XHRcdFwiYXNjeFwiOiBcIl9odG1sXzFfbGlnaHRcIixcblx0XHRcdFwiYXNheFwiOiBcIl9odG1sXzJfbGlnaHRcIixcblx0XHRcdFwibWFzdGVyXCI6IFwiX2h0bWxfMl9saWdodFwiLFxuXHRcdFx0XCJoaFwiOiBcIl9jcHBfMV9saWdodFwiLFxuXHRcdFx0XCJocHBcIjogXCJfY3BwXzFfbGlnaHRcIixcblx0XHRcdFwiaHh4XCI6IFwiX2NwcF8xX2xpZ2h0XCIsXG5cdFx0XHRcImgrK1wiOiBcIl9jcHBfMV9saWdodFwiLFxuXHRcdFx0XCJlZG5cIjogXCJfY2xvanVyZV8xX2xpZ2h0XCIsXG5cdFx0XHRcImNmY1wiOiBcIl9jb2xkZnVzaW9uX2xpZ2h0XCIsXG5cdFx0XHRcImNmbVwiOiBcIl9jb2xkZnVzaW9uX2xpZ2h0XCIsXG5cdFx0XHRcImxpdGNvZmZlZVwiOiBcIl9jb2ZmZWVfbGlnaHRcIixcblx0XHRcdFwiY29uZmlnXCI6IFwiX2NvbmZpZ19saWdodFwiLFxuXHRcdFx0XCJjclwiOiBcIl9jcnlzdGFsX2xpZ2h0XCIsXG5cdFx0XHRcImVjclwiOiBcIl9jcnlzdGFsX2VtYmVkZGVkX2xpZ2h0XCIsXG5cdFx0XHRcInNsYW5nXCI6IFwiX2NyeXN0YWxfZW1iZWRkZWRfbGlnaHRcIixcblx0XHRcdFwiY3NvblwiOiBcIl9qc29uX2xpZ2h0XCIsXG5cdFx0XHRcImNzcy5tYXBcIjogXCJfY3NzX2xpZ2h0XCIsXG5cdFx0XHRcInNzc1wiOiBcIl9jc3NfbGlnaHRcIixcblx0XHRcdFwiY3N2XCI6IFwiX2Nzdl9saWdodFwiLFxuXHRcdFx0XCJ4bHNcIjogXCJfeGxzX2xpZ2h0XCIsXG5cdFx0XHRcInhsc3hcIjogXCJfeGxzX2xpZ2h0XCIsXG5cdFx0XHRcImN1aFwiOiBcIl9jdV8xX2xpZ2h0XCIsXG5cdFx0XHRcImh1XCI6IFwiX2N1XzFfbGlnaHRcIixcblx0XHRcdFwiY2FrZVwiOiBcIl9jYWtlX2xpZ2h0XCIsXG5cdFx0XHRcImN0cFwiOiBcIl9jYWtlX3BocF9saWdodFwiLFxuXHRcdFx0XCJkXCI6IFwiX2RfbGlnaHRcIixcblx0XHRcdFwiZG9jXCI6IFwiX3dvcmRfbGlnaHRcIixcblx0XHRcdFwiZG9jeFwiOiBcIl93b3JkX2xpZ2h0XCIsXG5cdFx0XHRcImVqc1wiOiBcIl9lanNfbGlnaHRcIixcblx0XHRcdFwiZXhcIjogXCJfZWxpeGlyX2xpZ2h0XCIsXG5cdFx0XHRcImV4c1wiOiBcIl9lbGl4aXJfc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcImVsbVwiOiBcIl9lbG1fbGlnaHRcIixcblx0XHRcdFwiaWNvXCI6IFwiX2Zhdmljb25fbGlnaHRcIixcblx0XHRcdFwiZ2l0Y29uZmlnXCI6IFwiX2dpdF9saWdodFwiLFxuXHRcdFx0XCJnaXRrZWVwXCI6IFwiX2dpdF9saWdodFwiLFxuXHRcdFx0XCJnaXRhdHRyaWJ1dGVzXCI6IFwiX2dpdF9saWdodFwiLFxuXHRcdFx0XCJnaXRtb2R1bGVzXCI6IFwiX2dpdF9saWdodFwiLFxuXHRcdFx0XCJzbGlkZVwiOiBcIl9nb19saWdodFwiLFxuXHRcdFx0XCJhcnRpY2xlXCI6IFwiX2dvX2xpZ2h0XCIsXG5cdFx0XHRcImdkXCI6IFwiX2dvZG90X2xpZ2h0XCIsXG5cdFx0XHRcImdvZG90XCI6IFwiX2dvZG90XzFfbGlnaHRcIixcblx0XHRcdFwidHJlc1wiOiBcIl9nb2RvdF8yX2xpZ2h0XCIsXG5cdFx0XHRcInRzY25cIjogXCJfZ29kb3RfM19saWdodFwiLFxuXHRcdFx0XCJncmFkbGVcIjogXCJfZ3JhZGxlX2xpZ2h0XCIsXG5cdFx0XHRcImdzcFwiOiBcIl9ncmFpbHNfbGlnaHRcIixcblx0XHRcdFwiZ3FsXCI6IFwiX2dyYXBocWxfbGlnaHRcIixcblx0XHRcdFwiZ3JhcGhxbFwiOiBcIl9ncmFwaHFsX2xpZ2h0XCIsXG5cdFx0XHRcImdyYXBocWxzXCI6IFwiX2dyYXBocWxfbGlnaHRcIixcblx0XHRcdFwiaGFja1wiOiBcIl9oYWNrbGFuZ19saWdodFwiLFxuXHRcdFx0XCJoYW1sXCI6IFwiX2hhbWxfbGlnaHRcIixcblx0XHRcdFwiaHNcIjogXCJfaGFza2VsbF9saWdodFwiLFxuXHRcdFx0XCJsaHNcIjogXCJfaGFza2VsbF9saWdodFwiLFxuXHRcdFx0XCJoeFwiOiBcIl9oYXhlX2xpZ2h0XCIsXG5cdFx0XHRcImh4c1wiOiBcIl9oYXhlXzFfbGlnaHRcIixcblx0XHRcdFwiaHhwXCI6IFwiX2hheGVfMl9saWdodFwiLFxuXHRcdFx0XCJoeG1sXCI6IFwiX2hheGVfM19saWdodFwiLFxuXHRcdFx0XCJqYWRlXCI6IFwiX2phZGVfbGlnaHRcIixcblx0XHRcdFwiY2xhc3NcIjogXCJfamF2YV8xX2xpZ2h0XCIsXG5cdFx0XHRcImNsYXNzcGF0aFwiOiBcIl9qYXZhX2xpZ2h0XCIsXG5cdFx0XHRcImpzLm1hcFwiOiBcIl9qYXZhc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcImNqcy5tYXBcIjogXCJfamF2YXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJtanMubWFwXCI6IFwiX2phdmFzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwic3BlYy5qc1wiOiBcIl9qYXZhc2NyaXB0XzFfbGlnaHRcIixcblx0XHRcdFwic3BlYy5janNcIjogXCJfamF2YXNjcmlwdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInNwZWMubWpzXCI6IFwiX2phdmFzY3JpcHRfMV9saWdodFwiLFxuXHRcdFx0XCJ0ZXN0LmpzXCI6IFwiX2phdmFzY3JpcHRfMV9saWdodFwiLFxuXHRcdFx0XCJ0ZXN0LmNqc1wiOiBcIl9qYXZhc2NyaXB0XzFfbGlnaHRcIixcblx0XHRcdFwidGVzdC5tanNcIjogXCJfamF2YXNjcmlwdF8xX2xpZ2h0XCIsXG5cdFx0XHRcImVzXCI6IFwiX2phdmFzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwiZXM1XCI6IFwiX2phdmFzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwiZXM3XCI6IFwiX2phdmFzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwiamluamFcIjogXCJfamluamFfbGlnaHRcIixcblx0XHRcdFwiamluamEyXCI6IFwiX2ppbmphX2xpZ2h0XCIsXG5cdFx0XHRcImt0XCI6IFwiX2tvdGxpbl9saWdodFwiLFxuXHRcdFx0XCJrdHNcIjogXCJfa290bGluX2xpZ2h0XCIsXG5cdFx0XHRcImxpcXVpZFwiOiBcIl9saXF1aWRfbGlnaHRcIixcblx0XHRcdFwibHNcIjogXCJfbGl2ZXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJhcmdkb3duXCI6IFwiX2FyZ2Rvd25fbGlnaHRcIixcblx0XHRcdFwiYWRcIjogXCJfYXJnZG93bl9saWdodFwiLFxuXHRcdFx0XCJtdXN0YWNoZVwiOiBcIl9tdXN0YWNoZV9saWdodFwiLFxuXHRcdFx0XCJzdGFjaGVcIjogXCJfbXVzdGFjaGVfbGlnaHRcIixcblx0XHRcdFwibmltXCI6IFwiX25pbV9saWdodFwiLFxuXHRcdFx0XCJuaW1zXCI6IFwiX25pbV9saWdodFwiLFxuXHRcdFx0XCJnaXRodWItaXNzdWVzXCI6IFwiX2dpdGh1Yl9saWdodFwiLFxuXHRcdFx0XCJpcHluYlwiOiBcIl9ub3RlYm9va19saWdodFwiLFxuXHRcdFx0XCJuamtcIjogXCJfbnVuanVja3NfbGlnaHRcIixcblx0XHRcdFwibnVuanVja3NcIjogXCJfbnVuanVja3NfbGlnaHRcIixcblx0XHRcdFwibnVuanNcIjogXCJfbnVuanVja3NfbGlnaHRcIixcblx0XHRcdFwibnVualwiOiBcIl9udW5qdWNrc19saWdodFwiLFxuXHRcdFx0XCJuanNcIjogXCJfbnVuanVja3NfbGlnaHRcIixcblx0XHRcdFwibmpcIjogXCJfbnVuanVja3NfbGlnaHRcIixcblx0XHRcdFwibnBtLWRlYnVnLmxvZ1wiOiBcIl9ucG1fbGlnaHRcIixcblx0XHRcdFwibnBtaWdub3JlXCI6IFwiX25wbV8xX2xpZ2h0XCIsXG5cdFx0XHRcIm5wbXJjXCI6IFwiX25wbV8xX2xpZ2h0XCIsXG5cdFx0XHRcIm1sXCI6IFwiX29jYW1sX2xpZ2h0XCIsXG5cdFx0XHRcIm1saVwiOiBcIl9vY2FtbF9saWdodFwiLFxuXHRcdFx0XCJjbXhcIjogXCJfb2NhbWxfbGlnaHRcIixcblx0XHRcdFwiY214YVwiOiBcIl9vY2FtbF9saWdodFwiLFxuXHRcdFx0XCJvZGF0YVwiOiBcIl9vZGF0YV9saWdodFwiLFxuXHRcdFx0XCJwaHAuaW5jXCI6IFwiX3BocF9saWdodFwiLFxuXHRcdFx0XCJwaXBlbGluZVwiOiBcIl9waXBlbGluZV9saWdodFwiLFxuXHRcdFx0XCJwZGRsXCI6IFwiX3BkZGxfbGlnaHRcIixcblx0XHRcdFwicGxhblwiOiBcIl9wbGFuX2xpZ2h0XCIsXG5cdFx0XHRcImhhcHBlbmluZ3NcIjogXCJfaGFwcGVuaW5nc19saWdodFwiLFxuXHRcdFx0XCJwcmlzbWFcIjogXCJfcHJpc21hX2xpZ2h0XCIsXG5cdFx0XHRcInBwXCI6IFwiX3B1cHBldF9saWdodFwiLFxuXHRcdFx0XCJlcHBcIjogXCJfcHVwcGV0X2xpZ2h0XCIsXG5cdFx0XHRcInB1cnNcIjogXCJfcHVyZXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJzcGVjLmpzeFwiOiBcIl9yZWFjdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInRlc3QuanN4XCI6IFwiX3JlYWN0XzFfbGlnaHRcIixcblx0XHRcdFwiY2pzeFwiOiBcIl9yZWFjdF9saWdodFwiLFxuXHRcdFx0XCJzcGVjLnRzeFwiOiBcIl9yZWFjdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInRlc3QudHN4XCI6IFwiX3JlYWN0XzFfbGlnaHRcIixcblx0XHRcdFwicmVcIjogXCJfcmVhc29ubWxfbGlnaHRcIixcblx0XHRcdFwicmVzXCI6IFwiX3Jlc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcInJlc2lcIjogXCJfcmVzY3JpcHRfMV9saWdodFwiLFxuXHRcdFx0XCJyXCI6IFwiX1JfbGlnaHRcIixcblx0XHRcdFwicm1kXCI6IFwiX1JfbGlnaHRcIixcblx0XHRcdFwiZXJiXCI6IFwiX2h0bWxfZXJiX2xpZ2h0XCIsXG5cdFx0XHRcImVyYi5odG1sXCI6IFwiX2h0bWxfZXJiX2xpZ2h0XCIsXG5cdFx0XHRcImh0bWwuZXJiXCI6IFwiX2h0bWxfZXJiX2xpZ2h0XCIsXG5cdFx0XHRcInNhc3NcIjogXCJfc2Fzc19saWdodFwiLFxuXHRcdFx0XCJzcHJpbmdiZWFuc1wiOiBcIl9zcHJpbmdfbGlnaHRcIixcblx0XHRcdFwic2xpbVwiOiBcIl9zbGltX2xpZ2h0XCIsXG5cdFx0XHRcInNtYXJ0eS50cGxcIjogXCJfc21hcnR5X2xpZ2h0XCIsXG5cdFx0XHRcInRwbFwiOiBcIl9zbWFydHlfbGlnaHRcIixcblx0XHRcdFwic2J0XCI6IFwiX3NidF9saWdodFwiLFxuXHRcdFx0XCJzY2FsYVwiOiBcIl9zY2FsYV9saWdodFwiLFxuXHRcdFx0XCJzb2xcIjogXCJfZXRoZXJldW1fbGlnaHRcIixcblx0XHRcdFwic3R5bFwiOiBcIl9zdHlsdXNfbGlnaHRcIixcblx0XHRcdFwic3ZlbHRlXCI6IFwiX3N2ZWx0ZV9saWdodFwiLFxuXHRcdFx0XCJzb3FsXCI6IFwiX2RiXzFfbGlnaHRcIixcblx0XHRcdFwidGZcIjogXCJfdGVycmFmb3JtX2xpZ2h0XCIsXG5cdFx0XHRcInRmLmpzb25cIjogXCJfdGVycmFmb3JtX2xpZ2h0XCIsXG5cdFx0XHRcInRmdmFyc1wiOiBcIl90ZXJyYWZvcm1fbGlnaHRcIixcblx0XHRcdFwidGZ2YXJzLmpzb25cIjogXCJfdGVycmFmb3JtX2xpZ2h0XCIsXG5cdFx0XHRcImR0eFwiOiBcIl90ZXhfMl9saWdodFwiLFxuXHRcdFx0XCJpbnNcIjogXCJfdGV4XzNfbGlnaHRcIixcblx0XHRcdFwidG9tbFwiOiBcIl9jb25maWdfbGlnaHRcIixcblx0XHRcdFwidHdpZ1wiOiBcIl90d2lnX2xpZ2h0XCIsXG5cdFx0XHRcInNwZWMudHNcIjogXCJfdHlwZXNjcmlwdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInRlc3QudHNcIjogXCJfdHlwZXNjcmlwdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInZhbGFcIjogXCJfdmFsYV9saWdodFwiLFxuXHRcdFx0XCJ2YXBpXCI6IFwiX3ZhbGFfbGlnaHRcIixcblx0XHRcdFwiY29tcG9uZW50XCI6IFwiX2h0bWxfM19saWdodFwiLFxuXHRcdFx0XCJ2dWVcIjogXCJfdnVlX2xpZ2h0XCIsXG5cdFx0XHRcIndhc21cIjogXCJfd2FzbV9saWdodFwiLFxuXHRcdFx0XCJ3YXRcIjogXCJfd2F0X2xpZ2h0XCIsXG5cdFx0XHRcInByb1wiOiBcIl9wcm9sb2dfbGlnaHRcIixcblx0XHRcdFwiemlnXCI6IFwiX3ppZ19saWdodFwiLFxuXHRcdFx0XCJqYXJcIjogXCJfemlwX2xpZ2h0XCIsXG5cdFx0XHRcInppcFwiOiBcIl96aXBfMV9saWdodFwiLFxuXHRcdFx0XCJ3Z3RcIjogXCJfd2d0X2xpZ2h0XCIsXG5cdFx0XHRcImFpXCI6IFwiX2lsbHVzdHJhdG9yX2xpZ2h0XCIsXG5cdFx0XHRcInBzZFwiOiBcIl9waG90b3Nob3BfbGlnaHRcIixcblx0XHRcdFwicGRmXCI6IFwiX3BkZl9saWdodFwiLFxuXHRcdFx0XCJlb3RcIjogXCJfZm9udF9saWdodFwiLFxuXHRcdFx0XCJ0dGZcIjogXCJfZm9udF9saWdodFwiLFxuXHRcdFx0XCJ3b2ZmXCI6IFwiX2ZvbnRfbGlnaHRcIixcblx0XHRcdFwid29mZjJcIjogXCJfZm9udF9saWdodFwiLFxuXHRcdFx0XCJvdGZcIjogXCJfZm9udF9saWdodFwiLFxuXHRcdFx0XCJhdmlmXCI6IFwiX2ltYWdlX2xpZ2h0XCIsXG5cdFx0XHRcImdpZlwiOiBcIl9pbWFnZV9saWdodFwiLFxuXHRcdFx0XCJqcGdcIjogXCJfaW1hZ2VfbGlnaHRcIixcblx0XHRcdFwianBlZ1wiOiBcIl9pbWFnZV9saWdodFwiLFxuXHRcdFx0XCJwbmdcIjogXCJfaW1hZ2VfbGlnaHRcIixcblx0XHRcdFwicHhtXCI6IFwiX2ltYWdlX2xpZ2h0XCIsXG5cdFx0XHRcInN2Z1wiOiBcIl9zdmdfbGlnaHRcIixcblx0XHRcdFwic3ZneFwiOiBcIl9pbWFnZV9saWdodFwiLFxuXHRcdFx0XCJ0aWZmXCI6IFwiX2ltYWdlX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBcIjogXCJfaW1hZ2VfbGlnaHRcIixcblx0XHRcdFwic3VibGltZS1wcm9qZWN0XCI6IFwiX3N1YmxpbWVfbGlnaHRcIixcblx0XHRcdFwic3VibGltZS13b3Jrc3BhY2VcIjogXCJfc3VibGltZV9saWdodFwiLFxuXHRcdFx0XCJtb3ZcIjogXCJfdmlkZW9fbGlnaHRcIixcblx0XHRcdFwib2d2XCI6IFwiX3ZpZGVvX2xpZ2h0XCIsXG5cdFx0XHRcIndlYm1cIjogXCJfdmlkZW9fbGlnaHRcIixcblx0XHRcdFwiYXZpXCI6IFwiX3ZpZGVvX2xpZ2h0XCIsXG5cdFx0XHRcIm1wZ1wiOiBcIl92aWRlb19saWdodFwiLFxuXHRcdFx0XCJtcDRcIjogXCJfdmlkZW9fbGlnaHRcIixcblx0XHRcdFwibXAzXCI6IFwiX2F1ZGlvX2xpZ2h0XCIsXG5cdFx0XHRcIm9nZ1wiOiBcIl9hdWRpb19saWdodFwiLFxuXHRcdFx0XCJ3YXZcIjogXCJfYXVkaW9fbGlnaHRcIixcblx0XHRcdFwiZmxhY1wiOiBcIl9hdWRpb19saWdodFwiLFxuXHRcdFx0XCIzZHNcIjogXCJfc3ZnXzFfbGlnaHRcIixcblx0XHRcdFwiM2RtXCI6IFwiX3N2Z18xX2xpZ2h0XCIsXG5cdFx0XHRcInN0bFwiOiBcIl9zdmdfMV9saWdodFwiLFxuXHRcdFx0XCJvYmpcIjogXCJfc3ZnXzFfbGlnaHRcIixcblx0XHRcdFwiZGFlXCI6IFwiX3N2Z18xX2xpZ2h0XCIsXG5cdFx0XHRcImJhYmVscmNcIjogXCJfYmFiZWxfbGlnaHRcIixcblx0XHRcdFwiYmFiZWxyYy5qc1wiOiBcIl9iYWJlbF9saWdodFwiLFxuXHRcdFx0XCJiYWJlbHJjLmNqc1wiOiBcIl9iYWJlbF9saWdodFwiLFxuXHRcdFx0XCJiYXplbHJjXCI6IFwiX2JhemVsXzFfbGlnaHRcIixcblx0XHRcdFwiYm93ZXJyY1wiOiBcIl9ib3dlcl9saWdodFwiLFxuXHRcdFx0XCJkb2NrZXJpZ25vcmVcIjogXCJfZG9ja2VyXzFfbGlnaHRcIixcblx0XHRcdFwiY29kZWNsaW1hdGUueW1sXCI6IFwiX2NvZGUtY2xpbWF0ZV9saWdodFwiLFxuXHRcdFx0XCJlc2xpbnRyY1wiOiBcIl9lc2xpbnRfbGlnaHRcIixcblx0XHRcdFwiZXNsaW50cmMuanNcIjogXCJfZXNsaW50X2xpZ2h0XCIsXG5cdFx0XHRcImVzbGludHJjLmNqc1wiOiBcIl9lc2xpbnRfbGlnaHRcIixcblx0XHRcdFwiZXNsaW50cmMueWFtbFwiOiBcIl9lc2xpbnRfbGlnaHRcIixcblx0XHRcdFwiZXNsaW50cmMueW1sXCI6IFwiX2VzbGludF9saWdodFwiLFxuXHRcdFx0XCJlc2xpbnRyYy5qc29uXCI6IFwiX2VzbGludF9saWdodFwiLFxuXHRcdFx0XCJlc2xpbnRpZ25vcmVcIjogXCJfZXNsaW50XzFfbGlnaHRcIixcblx0XHRcdFwiZmlyZWJhc2VyY1wiOiBcIl9maXJlYmFzZV9saWdodFwiLFxuXHRcdFx0XCJnaXRsYWItY2kueW1sXCI6IFwiX2dpdGxhYl9saWdodFwiLFxuXHRcdFx0XCJqc2hpbnRyY1wiOiBcIl9qYXZhc2NyaXB0XzJfbGlnaHRcIixcblx0XHRcdFwianNjc3JjXCI6IFwiX2phdmFzY3JpcHRfMl9saWdodFwiLFxuXHRcdFx0XCJzdHlsZWxpbnRyY1wiOiBcIl9zdHlsZWxpbnRfbGlnaHRcIixcblx0XHRcdFwic3R5bGVsaW50cmMuanNvblwiOiBcIl9zdHlsZWxpbnRfbGlnaHRcIixcblx0XHRcdFwic3R5bGVsaW50cmMueWFtbFwiOiBcIl9zdHlsZWxpbnRfbGlnaHRcIixcblx0XHRcdFwic3R5bGVsaW50cmMueW1sXCI6IFwiX3N0eWxlbGludF9saWdodFwiLFxuXHRcdFx0XCJzdHlsZWxpbnRyYy5qc1wiOiBcIl9zdHlsZWxpbnRfbGlnaHRcIixcblx0XHRcdFwic3R5bGVsaW50aWdub3JlXCI6IFwiX3N0eWxlbGludF8xX2xpZ2h0XCIsXG5cdFx0XHRcImRpcmVudlwiOiBcIl9jb25maWdfbGlnaHRcIixcblx0XHRcdFwiZW52XCI6IFwiX2NvbmZpZ19saWdodFwiLFxuXHRcdFx0XCJzdGF0aWNcIjogXCJfY29uZmlnX2xpZ2h0XCIsXG5cdFx0XHRcInNsdWdpZ25vcmVcIjogXCJfY29uZmlnX2xpZ2h0XCIsXG5cdFx0XHRcInRtcFwiOiBcIl9jbG9ja18xX2xpZ2h0XCIsXG5cdFx0XHRcImh0YWNjZXNzXCI6IFwiX2NvbmZpZ19saWdodFwiLFxuXHRcdFx0XCJrZXlcIjogXCJfbG9ja19saWdodFwiLFxuXHRcdFx0XCJjZXJ0XCI6IFwiX2xvY2tfbGlnaHRcIixcblx0XHRcdFwiY2VyXCI6IFwiX2xvY2tfbGlnaHRcIixcblx0XHRcdFwiY3J0XCI6IFwiX2xvY2tfbGlnaHRcIixcblx0XHRcdFwicGVtXCI6IFwiX2xvY2tfbGlnaHRcIixcblx0XHRcdFwiZHNfc3RvcmVcIjogXCJfaWdub3JlZF9saWdodFwiXG5cdFx0fSxcblx0XHRcImxhbmd1YWdlSWRzXCI6IHtcblx0XHRcdFwiYmF0XCI6IFwiX3dpbmRvd3NfbGlnaHRcIixcblx0XHRcdFwiY2xvanVyZVwiOiBcIl9jbG9qdXJlX2xpZ2h0XCIsXG5cdFx0XHRcImNvZmZlZXNjcmlwdFwiOiBcIl9jb2ZmZWVfbGlnaHRcIixcblx0XHRcdFwianNvbmNcIjogXCJfanNvbl9saWdodFwiLFxuXHRcdFx0XCJqc29uXCI6IFwiX2pzb25fbGlnaHRcIixcblx0XHRcdFwiY1wiOiBcIl9jX2xpZ2h0XCIsXG5cdFx0XHRcImNwcFwiOiBcIl9jcHBfbGlnaHRcIixcblx0XHRcdFwiY3VkYS1jcHBcIjogXCJfY3VfbGlnaHRcIixcblx0XHRcdFwiY3NoYXJwXCI6IFwiX2Mtc2hhcnBfbGlnaHRcIixcblx0XHRcdFwiY3NzXCI6IFwiX2Nzc19saWdodFwiLFxuXHRcdFx0XCJkYXJ0XCI6IFwiX2RhcnRfbGlnaHRcIixcblx0XHRcdFwiZG9ja2VyZmlsZVwiOiBcIl9kb2NrZXJfbGlnaHRcIixcblx0XHRcdFwiaWdub3JlXCI6IFwiX2dpdF9saWdodFwiLFxuXHRcdFx0XCJmc2hhcnBcIjogXCJfZi1zaGFycF9saWdodFwiLFxuXHRcdFx0XCJnaXQtY29tbWl0XCI6IFwiX2dpdF9saWdodFwiLFxuXHRcdFx0XCJnb1wiOiBcIl9nbzJfbGlnaHRcIixcblx0XHRcdFwiZ3Jvb3Z5XCI6IFwiX2dyYWlsc19saWdodFwiLFxuXHRcdFx0XCJoYW5kbGViYXJzXCI6IFwiX211c3RhY2hlX2xpZ2h0XCIsXG5cdFx0XHRcImh0bWxcIjogXCJfaHRtbF8zX2xpZ2h0XCIsXG5cdFx0XHRcInByb3BlcnRpZXNcIjogXCJfY29uZmlnX2xpZ2h0XCIsXG5cdFx0XHRcImphdmFcIjogXCJfamF2YV9saWdodFwiLFxuXHRcdFx0XCJqYXZhc2NyaXB0cmVhY3RcIjogXCJfcmVhY3RfbGlnaHRcIixcblx0XHRcdFwiamF2YXNjcmlwdFwiOiBcIl9qYXZhc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcImp1bGlhXCI6IFwiX2p1bGlhX2xpZ2h0XCIsXG5cdFx0XHRcInRleFwiOiBcIl90ZXhfMV9saWdodFwiLFxuXHRcdFx0XCJsYXRleFwiOiBcIl90ZXhfbGlnaHRcIixcblx0XHRcdFwibGVzc1wiOiBcIl9sZXNzX2xpZ2h0XCIsXG5cdFx0XHRcImx1YVwiOiBcIl9sdWFfbGlnaHRcIixcblx0XHRcdFwibWFrZWZpbGVcIjogXCJfbWFrZWZpbGVfbGlnaHRcIixcblx0XHRcdFwibWFya2Rvd25cIjogXCJfbWFya2Rvd25fbGlnaHRcIixcblx0XHRcdFwib2JqZWN0aXZlLWNcIjogXCJfY18yX2xpZ2h0XCIsXG5cdFx0XHRcIm9iamVjdGl2ZS1jcHBcIjogXCJfY3BwXzJfbGlnaHRcIixcblx0XHRcdFwicGVybFwiOiBcIl9wZXJsX2xpZ2h0XCIsXG5cdFx0XHRcInBocFwiOiBcIl9waHBfbGlnaHRcIixcblx0XHRcdFwicG93ZXJzaGVsbFwiOiBcIl9wb3dlcnNoZWxsX2xpZ2h0XCIsXG5cdFx0XHRcImphZGVcIjogXCJfcHVnX2xpZ2h0XCIsXG5cdFx0XHRcInB5dGhvblwiOiBcIl9weXRob25fbGlnaHRcIixcblx0XHRcdFwiclwiOiBcIl9SX2xpZ2h0XCIsXG5cdFx0XHRcInJhem9yXCI6IFwiX2h0bWxfbGlnaHRcIixcblx0XHRcdFwicnVieVwiOiBcIl9ydWJ5X2xpZ2h0XCIsXG5cdFx0XHRcInJ1c3RcIjogXCJfcnVzdF9saWdodFwiLFxuXHRcdFx0XCJzY3NzXCI6IFwiX3Nhc3NfbGlnaHRcIixcblx0XHRcdFwic2VhcmNoLXJlc3VsdFwiOiBcIl9jb2RlLXNlYXJjaF9saWdodFwiLFxuXHRcdFx0XCJzaGVsbHNjcmlwdFwiOiBcIl9zaGVsbF9saWdodFwiLFxuXHRcdFx0XCJzcWxcIjogXCJfZGJfbGlnaHRcIixcblx0XHRcdFwic3dpZnRcIjogXCJfc3dpZnRfbGlnaHRcIixcblx0XHRcdFwidHlwZXNjcmlwdFwiOiBcIl90eXBlc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcInR5cGVzY3JpcHRyZWFjdFwiOiBcIl9yZWFjdF9saWdodFwiLFxuXHRcdFx0XCJ4bWxcIjogXCJfeG1sX2xpZ2h0XCIsXG5cdFx0XHRcImRvY2tlcmNvbXBvc2VcIjogXCJfZG9ja2VyXzNfbGlnaHRcIixcblx0XHRcdFwieWFtbFwiOiBcIl95bWxfbGlnaHRcIixcblx0XHRcdFwiYXJnZG93blwiOiBcIl9hcmdkb3duX2xpZ2h0XCIsXG5cdFx0XHRcImJpY2VwXCI6IFwiX2JpY2VwX2xpZ2h0XCIsXG5cdFx0XHRcImVsaXhpclwiOiBcIl9lbGl4aXJfbGlnaHRcIixcblx0XHRcdFwiZWxtXCI6IFwiX2VsbV9saWdodFwiLFxuXHRcdFx0XCJlcmJcIjogXCJfaHRtbF9lcmJfbGlnaHRcIixcblx0XHRcdFwiZ2l0aHViLWlzc3Vlc1wiOiBcIl9naXRodWJfbGlnaHRcIixcblx0XHRcdFwiZ3JhZGxlXCI6IFwiX2dyYWRsZV9saWdodFwiLFxuXHRcdFx0XCJnb2RvdFwiOiBcIl9nb2RvdF9saWdodFwiLFxuXHRcdFx0XCJoYW1sXCI6IFwiX2hhbWxfbGlnaHRcIixcblx0XHRcdFwiaGFza2VsbFwiOiBcIl9oYXNrZWxsX2xpZ2h0XCIsXG5cdFx0XHRcImhheGVcIjogXCJfaGF4ZV9saWdodFwiLFxuXHRcdFx0XCJqaW5qYVwiOiBcIl9qaW5qYV9saWdodFwiLFxuXHRcdFx0XCJrb3RsaW5cIjogXCJfa290bGluX2xpZ2h0XCIsXG5cdFx0XHRcIm11c3RhY2hlXCI6IFwiX211c3RhY2hlX2xpZ2h0XCIsXG5cdFx0XHRcIm51bmp1Y2tzXCI6IFwiX251bmp1Y2tzX2xpZ2h0XCIsXG5cdFx0XHRcIm9jYW1sXCI6IFwiX29jYW1sX2xpZ2h0XCIsXG5cdFx0XHRcInJlc2NyaXB0XCI6IFwiX3Jlc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcInNhc3NcIjogXCJfc2Fzc19saWdodFwiLFxuXHRcdFx0XCJzdHlsdXNcIjogXCJfc3R5bHVzX2xpZ2h0XCIsXG5cdFx0XHRcInRlcnJhZm9ybVwiOiBcIl90ZXJyYWZvcm1fbGlnaHRcIixcblx0XHRcdFwidmFsYVwiOiBcIl92YWxhX2xpZ2h0XCIsXG5cdFx0XHRcInZ1ZVwiOiBcIl92dWVfbGlnaHRcIixcblx0XHRcdFwianNvbmxcIjogXCJfanNvbl9saWdodFwiLFxuXHRcdFx0XCJwb3N0Y3NzXCI6IFwiX2Nzc19saWdodFwiLFxuXHRcdFx0XCJkamFuZ28taHRtbFwiOiBcIl9odG1sXzNfbGlnaHRcIixcblx0XHRcdFwiYmxhZGVcIjogXCJfcGhwX2xpZ2h0XCJcblx0XHR9LFxuXHRcdFwiZmlsZU5hbWVzXCI6IHtcblx0XHRcdFwibWl4XCI6IFwiX2hleF9saWdodFwiLFxuXHRcdFx0XCJrYXJtYS5jb25mLmpzXCI6IFwiX2thcm1hX2xpZ2h0XCIsXG5cdFx0XHRcImthcm1hLmNvbmYuY2pzXCI6IFwiX2thcm1hX2xpZ2h0XCIsXG5cdFx0XHRcImthcm1hLmNvbmYubWpzXCI6IFwiX2thcm1hX2xpZ2h0XCIsXG5cdFx0XHRcImthcm1hLmNvbmYuY29mZmVlXCI6IFwiX2thcm1hX2xpZ2h0XCIsXG5cdFx0XHRcInJlYWRtZS5tZFwiOiBcIl9pbmZvX2xpZ2h0XCIsXG5cdFx0XHRcInJlYWRtZS50eHRcIjogXCJfaW5mb19saWdodFwiLFxuXHRcdFx0XCJyZWFkbWVcIjogXCJfaW5mb19saWdodFwiLFxuXHRcdFx0XCJjaGFuZ2Vsb2cubWRcIjogXCJfY2xvY2tfbGlnaHRcIixcblx0XHRcdFwiY2hhbmdlbG9nLnR4dFwiOiBcIl9jbG9ja19saWdodFwiLFxuXHRcdFx0XCJjaGFuZ2Vsb2dcIjogXCJfY2xvY2tfbGlnaHRcIixcblx0XHRcdFwiY2hhbmdlcy5tZFwiOiBcIl9jbG9ja19saWdodFwiLFxuXHRcdFx0XCJjaGFuZ2VzLnR4dFwiOiBcIl9jbG9ja19saWdodFwiLFxuXHRcdFx0XCJjaGFuZ2VzXCI6IFwiX2Nsb2NrX2xpZ2h0XCIsXG5cdFx0XHRcInZlcnNpb24ubWRcIjogXCJfY2xvY2tfbGlnaHRcIixcblx0XHRcdFwidmVyc2lvbi50eHRcIjogXCJfY2xvY2tfbGlnaHRcIixcblx0XHRcdFwidmVyc2lvblwiOiBcIl9jbG9ja19saWdodFwiLFxuXHRcdFx0XCJtdm53XCI6IFwiX21hdmVuX2xpZ2h0XCIsXG5cdFx0XHRcInBvbS54bWxcIjogXCJfbWF2ZW5fbGlnaHRcIixcblx0XHRcdFwidHNjb25maWcuanNvblwiOiBcIl90c2NvbmZpZ19saWdodFwiLFxuXHRcdFx0XCJ2aXRlLmNvbmZpZy5qc1wiOiBcIl92aXRlX2xpZ2h0XCIsXG5cdFx0XHRcInZpdGUuY29uZmlnLnRzXCI6IFwiX3ZpdGVfbGlnaHRcIixcblx0XHRcdFwidml0ZS5jb25maWcubWpzXCI6IFwiX3ZpdGVfbGlnaHRcIixcblx0XHRcdFwidml0ZS5jb25maWcubXRzXCI6IFwiX3ZpdGVfbGlnaHRcIixcblx0XHRcdFwidml0ZS5jb25maWcuY2pzXCI6IFwiX3ZpdGVfbGlnaHRcIixcblx0XHRcdFwidml0ZS5jb25maWcuY3RzXCI6IFwiX3ZpdGVfbGlnaHRcIixcblx0XHRcdFwic3dhZ2dlci5qc29uXCI6IFwiX2pzb25fMV9saWdodFwiLFxuXHRcdFx0XCJzd2FnZ2VyLnltbFwiOiBcIl9qc29uXzFfbGlnaHRcIixcblx0XHRcdFwic3dhZ2dlci55YW1sXCI6IFwiX2pzb25fMV9saWdodFwiLFxuXHRcdFx0XCJtaW1lLnR5cGVzXCI6IFwiX2NvbmZpZ19saWdodFwiLFxuXHRcdFx0XCJqZW5raW5zZmlsZVwiOiBcIl9qZW5raW5zX2xpZ2h0XCIsXG5cdFx0XHRcImJhYmVsLmNvbmZpZy5qc1wiOiBcIl9iYWJlbF9saWdodFwiLFxuXHRcdFx0XCJiYWJlbC5jb25maWcuanNvblwiOiBcIl9iYWJlbF9saWdodFwiLFxuXHRcdFx0XCJiYWJlbC5jb25maWcuY2pzXCI6IFwiX2JhYmVsX2xpZ2h0XCIsXG5cdFx0XHRcImJ1aWxkXCI6IFwiX2JhemVsX2xpZ2h0XCIsXG5cdFx0XHRcImJ1aWxkLmJhemVsXCI6IFwiX2JhemVsX2xpZ2h0XCIsXG5cdFx0XHRcIndvcmtzcGFjZVwiOiBcIl9iYXplbF9saWdodFwiLFxuXHRcdFx0XCJ3b3Jrc3BhY2UuYmF6ZWxcIjogXCJfYmF6ZWxfbGlnaHRcIixcblx0XHRcdFwiYm93ZXIuanNvblwiOiBcIl9ib3dlcl9saWdodFwiLFxuXHRcdFx0XCJkb2NrZXItaGVhbHRoY2hlY2tcIjogXCJfZG9ja2VyXzJfbGlnaHRcIixcblx0XHRcdFwiZXNsaW50LmNvbmZpZy5qc1wiOiBcIl9lc2xpbnRfbGlnaHRcIixcblx0XHRcdFwiZmlyZWJhc2UuanNvblwiOiBcIl9maXJlYmFzZV9saWdodFwiLFxuXHRcdFx0XCJnZWNrb2RyaXZlclwiOiBcIl9maXJlZm94X2xpZ2h0XCIsXG5cdFx0XHRcImdydW50ZmlsZS5qc1wiOiBcIl9ncnVudF9saWdodFwiLFxuXHRcdFx0XCJncnVudGZpbGUuYmFiZWwuanNcIjogXCJfZ3J1bnRfbGlnaHRcIixcblx0XHRcdFwiZ3J1bnRmaWxlLmNvZmZlZVwiOiBcIl9ncnVudF9saWdodFwiLFxuXHRcdFx0XCJndWxwZmlsZVwiOiBcIl9ndWxwX2xpZ2h0XCIsXG5cdFx0XHRcImd1bHBmaWxlLmpzXCI6IFwiX2d1bHBfbGlnaHRcIixcblx0XHRcdFwiaW9uaWMuY29uZmlnLmpzb25cIjogXCJfaW9uaWNfbGlnaHRcIixcblx0XHRcdFwiaW9uaWMucHJvamVjdFwiOiBcIl9pb25pY19saWdodFwiLFxuXHRcdFx0XCJwbGF0Zm9ybWlvLmluaVwiOiBcIl9wbGF0Zm9ybWlvX2xpZ2h0XCIsXG5cdFx0XHRcInJvbGx1cC5jb25maWcuanNcIjogXCJfcm9sbHVwX2xpZ2h0XCIsXG5cdFx0XHRcInNhc3MtbGludC55bWxcIjogXCJfc2Fzc19saWdodFwiLFxuXHRcdFx0XCJzdHlsZWxpbnQuY29uZmlnLmpzXCI6IFwiX3N0eWxlbGludF9saWdodFwiLFxuXHRcdFx0XCJzdHlsZWxpbnQuY29uZmlnLmNqc1wiOiBcIl9zdHlsZWxpbnRfbGlnaHRcIixcblx0XHRcdFwic3R5bGVsaW50LmNvbmZpZy5tanNcIjogXCJfc3R5bGVsaW50X2xpZ2h0XCIsXG5cdFx0XHRcInlhcm4uY2xlYW5cIjogXCJfeWFybl9saWdodFwiLFxuXHRcdFx0XCJ5YXJuLmxvY2tcIjogXCJfeWFybl9saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbmZpZy5qc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29uZmlnLmNqc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29uZmlnLm1qc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29uZmlnLnRzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb25maWcuYnVpbGQuanNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbmZpZy5idWlsZC5janNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbmZpZy5idWlsZC5tanNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbmZpZy5idWlsZC50c1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29tbW9uLmpzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb21tb24uY2pzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb21tb24ubWpzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb21tb24udHNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmRldi5qc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suZGV2LmNqc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suZGV2Lm1qc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suZGV2LnRzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5wcm9kLmpzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5wcm9kLmNqc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2sucHJvZC5tanNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLnByb2QudHNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJsaWNlbnNlXCI6IFwiX2xpY2Vuc2VfbGlnaHRcIixcblx0XHRcdFwibGljZW5jZVwiOiBcIl9saWNlbnNlX2xpZ2h0XCIsXG5cdFx0XHRcImxpY2Vuc2UudHh0XCI6IFwiX2xpY2Vuc2VfbGlnaHRcIixcblx0XHRcdFwibGljZW5jZS50eHRcIjogXCJfbGljZW5zZV9saWdodFwiLFxuXHRcdFx0XCJsaWNlbnNlLm1kXCI6IFwiX2xpY2Vuc2VfbGlnaHRcIixcblx0XHRcdFwibGljZW5jZS5tZFwiOiBcIl9saWNlbnNlX2xpZ2h0XCIsXG5cdFx0XHRcImNvcHlpbmdcIjogXCJfbGljZW5zZV9saWdodFwiLFxuXHRcdFx0XCJjb3B5aW5nLnR4dFwiOiBcIl9saWNlbnNlX2xpZ2h0XCIsXG5cdFx0XHRcImNvcHlpbmcubWRcIjogXCJfbGljZW5zZV9saWdodFwiLFxuXHRcdFx0XCJjb21waWxpbmdcIjogXCJfbGljZW5zZV8xX2xpZ2h0XCIsXG5cdFx0XHRcImNvbXBpbGluZy50eHRcIjogXCJfbGljZW5zZV8xX2xpZ2h0XCIsXG5cdFx0XHRcImNvbXBpbGluZy5tZFwiOiBcIl9saWNlbnNlXzFfbGlnaHRcIixcblx0XHRcdFwiY29udHJpYnV0aW5nXCI6IFwiX2xpY2Vuc2VfMl9saWdodFwiLFxuXHRcdFx0XCJjb250cmlidXRpbmcudHh0XCI6IFwiX2xpY2Vuc2VfMl9saWdodFwiLFxuXHRcdFx0XCJjb250cmlidXRpbmcubWRcIjogXCJfbGljZW5zZV8yX2xpZ2h0XCIsXG5cdFx0XHRcInFtYWtlZmlsZVwiOiBcIl9tYWtlZmlsZV8xX2xpZ2h0XCIsXG5cdFx0XHRcIm9tYWtlZmlsZVwiOiBcIl9tYWtlZmlsZV8yX2xpZ2h0XCIsXG5cdFx0XHRcImNtYWtlbGlzdHMudHh0XCI6IFwiX21ha2VmaWxlXzNfbGlnaHRcIixcblx0XHRcdFwicHJvY2ZpbGVcIjogXCJfaGVyb2t1X2xpZ2h0XCIsXG5cdFx0XHRcIm5wbS1kZWJ1Zy5sb2dcIjogXCJfbnBtX2lnbm9yZWRfbGlnaHRcIlxuXHRcdH1cblx0fSxcblx0XCJ2ZXJzaW9uXCI6IFwiaHR0cHM6Ly9naXRodWIuY29tL2plc3Nld2VlZC9zZXRpLXVpL2NvbW1pdC8xY2FjNGYzMGY5M2NjODk4MTAzYzYyZGRlNDE4MjNhMDliMGQ3Yjc0XCJcbn0iLCAiLyoqXG4gKiBWUyBDb2RlIFx1OEQ0NFx1NkU5MFx1N0JBMVx1NzQwNlx1NTY2OFx1OUVEOFx1OEJBNFx1NjU4N1x1NEVGNlx1NTZGRVx1NjgwN1x1RkYwOFNldGlcdUZGMDlcdTMwMDJcbiAqIFx1NEUzQlx1OTg5OFx1NjI4QVx1NUUzOFx1ODlDMVx1NTQwRVx1N0YwMFx1NTE5OVx1NTcyOCBsYW5ndWFnZUlkcyBcdTkxQ0NcdUZGMENcdTVGQzVcdTk4N0JcdTUxNDhcdTYyOEFcdTU0MEVcdTdGMDBcdTY2MjBcdTVDMDRcdTYyMTBcdThCRURcdThBMDBcdUZGMENcdTUxOERcdTY3RTVcdTU2RkVcdTY4MDdcdTMwMDJcbiAqL1xuLy8gQHRzLW5vY2hlY2tcbmltcG9ydCB0aGVtZSBmcm9tICcuL3NldGkvdnMtc2V0aS1pY29uLXRoZW1lLmpzb24nXG5pbXBvcnQgd29mZlVybCBmcm9tICcuL3NldGkvc2V0aS53b2ZmJ1xuXG4vKiogVlMgQ29kZSBcdTUxODVcdTdGNkVcdThCRURcdThBMDBcdTVCRjlcdTU0MEVcdTdGMDBcdTc2ODRcdThEMjFcdTczMkVcdUZGMENcdTU0OEMgU2V0aSBcdTc2ODQgbGFuZ3VhZ2VJZHMgXHU1QkY5XHU5RjUwXHUzMDAyICovXG5jb25zdCBFWFRfTEFOR1VBR0UgPSB7XG4gIHB5OiAncHl0aG9uJywgcHl3OiAncHl0aG9uJywgcHlpOiAncHl0aG9uJywgcHl4OiAncHl0aG9uJywgcHhkOiAncHl0aG9uJyxcbiAgbWQ6ICdtYXJrZG93bicsIG1keDogJ21hcmtkb3duJywgbWFya2Rvd246ICdtYXJrZG93bicsXG4gIHRzOiAndHlwZXNjcmlwdCcsIG10czogJ3R5cGVzY3JpcHQnLCBjdHM6ICd0eXBlc2NyaXB0JyxcbiAgdHN4OiAndHlwZXNjcmlwdHJlYWN0JyxcbiAganM6ICdqYXZhc2NyaXB0JywgbWpzOiAnamF2YXNjcmlwdCcsIGNqczogJ2phdmFzY3JpcHQnLFxuICBqc3g6ICdqYXZhc2NyaXB0cmVhY3QnLFxuICBqc29uOiAnanNvbicsIGpzb25jOiAnanNvbmMnLCBqc29ubDogJ2pzb25sJyxcbiAgaHRtbDogJ2h0bWwnLCBodG06ICdodG1sJywgeGh0bWw6ICdodG1sJyxcbiAgY3NzOiAnY3NzJywgc2NzczogJ3Njc3MnLCBzYXNzOiAnc2FzcycsIGxlc3M6ICdsZXNzJyxcbiAgdnVlOiAndnVlJywgc3ZlbHRlOiAnc3ZlbHRlJyxcbiAgcnM6ICdydXN0JywgZ286ICdnbycsXG4gIGphdmE6ICdqYXZhJywga3Q6ICdrb3RsaW4nLCBrdHM6ICdrb3RsaW4nLFxuICByYjogJ3J1YnknLCBlcmI6ICdlcmInLCBwaHA6ICdwaHAnLFxuICBjOiAnYycsIGg6ICdjJyxcbiAgY3BwOiAnY3BwJywgY2M6ICdjcHAnLCBjeHg6ICdjcHAnLCBocHA6ICdjcHAnLCBtbTogJ29iamVjdGl2ZS1jcHAnLCBtOiAnb2JqZWN0aXZlLWMnLFxuICBjczogJ2NzaGFycCcsIGZzOiAnZnNoYXJwJywgZnN4OiAnZnNoYXJwJyxcbiAgc3dpZnQ6ICdzd2lmdCcsIGRhcnQ6ICdkYXJ0JywgbHVhOiAnbHVhJywgcjogJ3InLFxuICBzaDogJ3NoZWxsc2NyaXB0JywgYmFzaDogJ3NoZWxsc2NyaXB0JywgenNoOiAnc2hlbGxzY3JpcHQnLCBmaXNoOiAnc2hlbGxzY3JpcHQnLFxuICBwczE6ICdwb3dlcnNoZWxsJywgcHNtMTogJ3Bvd2Vyc2hlbGwnLFxuICBiYXQ6ICdiYXQnLCBjbWQ6ICdiYXQnLFxuICB5bWw6ICd5YW1sJywgeWFtbDogJ3lhbWwnLFxuICB4bWw6ICd4bWwnLCB4c2Q6ICd4bWwnLCB4c2w6ICd4bWwnLCBzdmc6ICd4bWwnLFxuICBzcWw6ICdzcWwnLFxuICBkb2NrZXJmaWxlOiAnZG9ja2VyZmlsZScsXG4gIHRmOiAndGVycmFmb3JtJyxcbiAgZ3JhcGhxbDogJ2dyYXBocWwnLCBncWw6ICdncmFwaHFsJyxcbiAgdG9tbDogJ3Byb3BlcnRpZXMnLCBpbmk6ICdwcm9wZXJ0aWVzJywgY2ZnOiAncHJvcGVydGllcycsIGNvbmY6ICdwcm9wZXJ0aWVzJyxcbiAgZ2l0aWdub3JlOiAnaWdub3JlJywgZ2l0YXR0cmlidXRlczogJ2lnbm9yZScsXG4gIG1ha2VmaWxlOiAnbWFrZWZpbGUnLCBtazogJ21ha2VmaWxlJyxcbiAgY21ha2U6ICdjbWFrZScsXG4gIHBsOiAncGVybCcsIHBtOiAncGVybCcsXG4gIGhzOiAnaGFza2VsbCcsIGVsbTogJ2VsbScsIGNsajogJ2Nsb2p1cmUnLCBjbGpzOiAnY2xvanVyZScsXG4gIGV4OiAnZWxpeGlyJywgZXhzOiAnZWxpeGlyJyxcbiAgdGV4OiAnbGF0ZXgnLCBsYXRleDogJ2xhdGV4JyxcbiAgcHVnOiAnamFkZScsIGphZGU6ICdqYWRlJyxcbiAgY29mZmVlOiAnY29mZmVlc2NyaXB0Jyxcbn1cblxuY29uc3QgRVhUX0lDT04gPSB7XG4gIGxvY2s6ICdfbG9jaycsXG4gIGxvZzogJ19kZWZhdWx0JyxcbiAgdHh0OiAnX2RlZmF1bHQnLFxuICB0ZXh0OiAnX2RlZmF1bHQnLFxufVxuXG5mdW5jdGlvbiBnbHlwaENoYXIoZm9udENoYXJhY3Rlcikge1xuICBjb25zdCByYXcgPSBTdHJpbmcoZm9udENoYXJhY3RlciB8fCAnJylcbiAgaWYgKHJhdy5sZW5ndGggPT09IDEpIHJldHVybiByYXdcbiAgY29uc3QgaGV4ID0gcmF3LnJlcGxhY2UoL15cXFxcK3U/L2ksICcnKVxuICBjb25zdCBjb2RlID0gTnVtYmVyLnBhcnNlSW50KGhleCwgMTYpXG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUoY29kZSkgPyBTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlKSA6ICcnXG59XG5cbmZ1bmN0aW9uIGljb25UYWJsZShsaWdodCkge1xuICByZXR1cm4ge1xuICAgIG5hbWVzOiBsaWdodCA/IHRoZW1lLmxpZ2h0Py5maWxlTmFtZXMgOiB0aGVtZS5maWxlTmFtZXMsXG4gICAgZXh0czogbGlnaHQgPyB0aGVtZS5saWdodD8uZmlsZUV4dGVuc2lvbnMgOiB0aGVtZS5maWxlRXh0ZW5zaW9ucyxcbiAgICBsYW5nczogbGlnaHQgPyB0aGVtZS5saWdodD8ubGFuZ3VhZ2VJZHMgOiB0aGVtZS5sYW5ndWFnZUlkcyxcbiAgICBmYWxsYmFjazogbGlnaHQgPyB0aGVtZS5saWdodD8uZmlsZSB8fCAnX2RlZmF1bHRfbGlnaHQnIDogdGhlbWUuZmlsZSB8fCAnX2RlZmF1bHQnLFxuICB9XG59XG5cbmZ1bmN0aW9uIGxvb2t1cElkKG5hbWUsIGxpZ2h0KSB7XG4gIGNvbnN0IGxvd2VyID0gU3RyaW5nKG5hbWUgfHwgJycpLnRvTG93ZXJDYXNlKClcbiAgY29uc3QgdGFibGUgPSBpY29uVGFibGUobGlnaHQpXG4gIGlmICh0YWJsZS5uYW1lcz8uW2xvd2VyXSkgcmV0dXJuIHRhYmxlLm5hbWVzW2xvd2VyXVxuICBjb25zdCBwYXJ0cyA9IGxvd2VyLnNwbGl0KCcuJylcbiAgZm9yIChsZXQgaW5kZXggPSAxOyBpbmRleCA8IHBhcnRzLmxlbmd0aDsgaW5kZXggKz0gMSkge1xuICAgIGNvbnN0IGV4dCA9IHBhcnRzLnNsaWNlKGluZGV4KS5qb2luKCcuJylcbiAgICBpZiAodGFibGUuZXh0cz8uW2V4dF0pIHJldHVybiB0YWJsZS5leHRzW2V4dF1cbiAgfVxuICBjb25zdCBsYXN0ID0gcGFydHMubGVuZ3RoID4gMSA/IHBhcnRzLmF0KC0xKSA6ICcnXG4gIGNvbnN0IGxhbmd1YWdlID0gRVhUX0xBTkdVQUdFW2xhc3RdXG4gIGlmIChsYW5ndWFnZSAmJiB0YWJsZS5sYW5ncz8uW2xhbmd1YWdlXSkgcmV0dXJuIHRhYmxlLmxhbmdzW2xhbmd1YWdlXVxuICBpZiAobGFzdCAmJiB0YWJsZS5sYW5ncz8uW2xhc3RdKSByZXR1cm4gdGFibGUubGFuZ3NbbGFzdF1cbiAgaWYgKGxhc3QgJiYgRVhUX0lDT05bbGFzdF0pIHJldHVybiBFWFRfSUNPTltsYXN0XVxuICByZXR1cm4gdGFibGUuZmFsbGJhY2tcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldGlGb250RmFjZUNzcygpIHtcbiAgcmV0dXJuIGBAZm9udC1mYWNle2ZvbnQtZmFtaWx5Olwid2Ytc2V0aVwiO3NyYzp1cmwoJHtKU09OLnN0cmluZ2lmeSh3b2ZmVXJsKX0pIGZvcm1hdChcIndvZmZcIik7Zm9udC13ZWlnaHQ6bm9ybWFsO2ZvbnQtc3R5bGU6bm9ybWFsO2ZvbnQtZGlzcGxheTpibG9jazt9YFxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0aUZpbGVJY29uKG5hbWUsIGxpZ2h0ID0gZmFsc2UpIHtcbiAgY29uc3QgaWQgPSBsb29rdXBJZChuYW1lLCBsaWdodClcbiAgY29uc3QgZGVmID0gdGhlbWUuaWNvbkRlZmluaXRpb25zPy5baWRdIHx8IHRoZW1lLmljb25EZWZpbml0aW9ucz8uX2RlZmF1bHRcbiAgcmV0dXJuIHtcbiAgICBjaGFyOiBnbHlwaENoYXIoZGVmPy5mb250Q2hhcmFjdGVyKSxcbiAgICBjb2xvcjogZGVmPy5mb250Q29sb3IgfHwgJyNkNGQ3ZDYnLFxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb2xkZXJJY29uU3ZnKG9wZW4gPSBmYWxzZSkge1xuICBpZiAob3Blbikge1xuICAgIHJldHVybiAnPHN2ZyB2aWV3Qm94PVwiMCAwIDE2IDE2XCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiPjxwYXRoIGZpbGw9XCIjZGNiNjdhXCIgZD1cIk0xLjUgNGg1bDEuMiAxLjJIMTQuNWMuNSAwIDEgLjQgMSAxdjYuM2MwIC42LS41IDEtMSAxaC0xM2MtLjUgMC0xLS40LTEtMVY1YzAtLjYuNS0xIDEtMXpcIi8+PHBhdGggZmlsbD1cIiNjMDk1NTNcIiBkPVwiTTEgNi4yaDE0djYuM2MwIC40LS40LjgtLjkuOEgxLjljLS41IDAtLjktLjQtLjktLjhWNi4yelwiLz48L3N2Zz4nXG4gIH1cbiAgcmV0dXJuICc8c3ZnIHZpZXdCb3g9XCIwIDAgMTYgMTZcIiB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCI+PHBhdGggZmlsbD1cIiNkY2I2N2FcIiBkPVwiTTEuNSAzLjhoNC40bDEuMyAxLjRIMTQuNWMuNSAwIDEgLjQgMSAxdjYuNWMwIC42LS41IDEtMSAxaC0xM2MtLjUgMC0xLS40LTEtMVY0LjhjMC0uNi41LTEgMS0xelwiLz48L3N2Zz4nXG59XG4iLCAiLyoqXG4gKiBcdTY1ODdcdTRFRjZcdTYyNTNcdTVGMDBcdTY1QjlcdTVGMEZcdTMwMDFcdTdGMTZcdThGOTFcdTU2NjhcdTRFM0JcdTk4OThcdTMwMDJcdTRGRERcdTVCNThcdTU3MjhcdTZENEZcdTg5QzhcdTU2NjhcdTY3MkNcdTU3MzBcdUZGMENcdTRFMERcdTdFQ0ZcdThGQzdcdTY3MERcdTUyQTFcdTdBRUZcdTMwMDJcbiAqIHRoZW1lIFx1NUI1OFx1NTAzQyBgc3lzdGVtYCBcdTg4NjhcdTc5M0FcdThEREZcdTk2OEYgSGFybmVzcyBcdTU5MTZcdTg5QzJcdUZGMDhib2R5W2RhdGEtZHMtZGFyay10aGVtZV1cdUZGMDlcdTMwMDJcbiAqL1xuXG5leHBvcnQgdHlwZSBPcGVuV2l0aCA9ICdzeXN0ZW0nIHwgJ2NhbnZhcydcbmV4cG9ydCB0eXBlIEVkaXRvclRoZW1lID0gJ2RhcmsnIHwgJ2xpZ2h0JyB8ICdzeXN0ZW0nXG5cbmNvbnN0IEtFWSA9ICdkc2gtd29ya3NwYWNlLWZpbGVzLXByZWZzJ1xuY29uc3QgSEFSTkVTU19EQVJLX0FUVFIgPSAnZGF0YS1kcy1kYXJrLXRoZW1lJ1xuXG5leHBvcnQgdHlwZSBGaWxlUHJlZnMgPSB7XG4gIG9wZW5XaXRoOiBPcGVuV2l0aFxuICB0aGVtZTogRWRpdG9yVGhlbWVcbiAgZWRpdG9yV2lkdGg6IG51bWJlciB8IG51bGxcbn1cblxuY29uc3QgREVGQVVMVFM6IEZpbGVQcmVmcyA9IHsgb3BlbldpdGg6ICdzeXN0ZW0nLCB0aGVtZTogJ2RhcmsnLCBlZGl0b3JXaWR0aDogbnVsbCB9XG5cbmV4cG9ydCBmdW5jdGlvbiBoYXJuZXNzSXNMaWdodCgpIHtcbiAgaWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gJ3VuZGVmaW5lZCcpIHJldHVybiBmYWxzZVxuICByZXR1cm4gIWRvY3VtZW50LmJvZHk/Lmhhc0F0dHJpYnV0ZShIQVJORVNTX0RBUktfQVRUUilcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVUaGVtZSh0aGVtZTogRWRpdG9yVGhlbWUpOiAnZGFyaycgfCAnbGlnaHQnIHtcbiAgaWYgKHRoZW1lID09PSAnbGlnaHQnKSByZXR1cm4gJ2xpZ2h0J1xuICBpZiAodGhlbWUgPT09ICdzeXN0ZW0nKSByZXR1cm4gaGFybmVzc0lzTGlnaHQoKSA/ICdsaWdodCcgOiAnZGFyaydcbiAgcmV0dXJuICdkYXJrJ1xufVxuXG5leHBvcnQgZnVuY3Rpb24gd2F0Y2hIYXJuZXNzVGhlbWUob25DaGFuZ2U6ICgpID0+IHZvaWQpIHtcbiAgaWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gJ3VuZGVmaW5lZCcgfHwgIWRvY3VtZW50LmJvZHkpIHJldHVybiAoKSA9PiB7fVxuICBjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKG9uQ2hhbmdlKVxuICBvYnNlcnZlci5vYnNlcnZlKGRvY3VtZW50LmJvZHksIHsgYXR0cmlidXRlczogdHJ1ZSwgYXR0cmlidXRlRmlsdGVyOiBbSEFSTkVTU19EQVJLX0FUVFJdIH0pXG4gIHJldHVybiAoKSA9PiBvYnNlcnZlci5kaXNjb25uZWN0KClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFByZWZzKCk6IEZpbGVQcmVmcyB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbShLRVkpIHx8ICd7fScpIGFzIFBhcnRpYWw8RmlsZVByZWZzPlxuICAgIHJldHVybiB7XG4gICAgICBvcGVuV2l0aDogcmF3Lm9wZW5XaXRoID09PSAnY2FudmFzJyA/ICdjYW52YXMnIDogJ3N5c3RlbScsXG4gICAgICB0aGVtZTogcmF3LnRoZW1lID09PSAnbGlnaHQnIHx8IHJhdy50aGVtZSA9PT0gJ3N5c3RlbScgPyByYXcudGhlbWUgOiAnZGFyaycsXG4gICAgICBlZGl0b3JXaWR0aDogdHlwZW9mIHJhdy5lZGl0b3JXaWR0aCA9PT0gJ251bWJlcicgJiYgcmF3LmVkaXRvcldpZHRoID4gMCA/IHJhdy5lZGl0b3JXaWR0aCA6IG51bGwsXG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4geyAuLi5ERUZBVUxUUyB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldFByZWZzKHBhcnRpYWw6IFBhcnRpYWw8RmlsZVByZWZzPik6IEZpbGVQcmVmcyB7XG4gIGNvbnN0IG5leHQgPSB7IC4uLmdldFByZWZzKCksIC4uLnBhcnRpYWwgfVxuICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShLRVksIEpTT04uc3RyaW5naWZ5KG5leHQpKVxuICByZXR1cm4gbmV4dFxufVxuIiwgIi8qKlxuICogXHU2NTg3XHU0RUY2XHU2ODExXHU4QkJFXHU3RjZFXHU5ODc1XHVGRjFBXHU5RUQ4XHU4QkE0XHU2MjUzXHU1RjAwXHU2NUI5XHU1RjBGXHUzMDAxXHU3RjE2XHU4RjkxXHU1NjY4XHU0RTNCXHU5ODk4XHUzMDAxXHU2MjRCXHU2NzNBXHU2Mjc5XHU1MUM2XHU5MTREXHU1QkY5XHUzMDAyXG4gKi9cbi8vIEB0cy1ub2NoZWNrXG5pbXBvcnQgUmVhY3QsIHsgdXNlRWZmZWN0LCB1c2VTdGF0ZSB9IGZyb20gJ3JlYWN0J1xuaW1wb3J0IHsgZ2V0UHJlZnMsIHNldFByZWZzIH0gZnJvbSAnLi9wcmVmcydcblxuZXhwb3J0IGZ1bmN0aW9uIEZpbGVTZXR0aW5nc1BhZ2UoeyBvbkJhY2ssIG9uQ2hhbmdlIH0pIHtcbiAgY29uc3QgW3ByZWZzLCBzZXRMb2NhbF0gPSB1c2VTdGF0ZShnZXRQcmVmcygpKVxuICBmdW5jdGlvbiBhcHBseShwYXJ0aWFsKSB7XG4gICAgY29uc3QgbmV4dCA9IHNldFByZWZzKHBhcnRpYWwpXG4gICAgc2V0TG9jYWwobmV4dClcbiAgICBvbkNoYW5nZT8uKG5leHQpXG4gIH1cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2Ytc2V0dGluZ3MnIH0sXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi10b29sYmFyJyB9LFxuICAgICAgb25CYWNrID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywge1xuICAgICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgICAgY2xhc3NOYW1lOiAnd2YtaWNvbi1idG4nLFxuICAgICAgICB0aXRsZTogJ1x1OEZENFx1NTZERScsXG4gICAgICAgIG9uQ2xpY2s6IG9uQmFjayxcbiAgICAgIH0sICdcdTIxOTAnKSA6IG51bGwsXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6ICd3Zi10b29sYmFyLXRpdGxlJyB9LCAnXHU2NTg3XHU0RUY2XHU2ODExXHU4QkJFXHU3RjZFJyksXG4gICAgKSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLXNldHRpbmdzLWJvZHknIH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdoMycsIHsgY2xhc3NOYW1lOiAnd2Ytc2V0dGluZ3MtaGVhZGluZycgfSwgJ1x1OUVEOFx1OEJBNFx1NjI1M1x1NUYwMFx1NjVCOVx1NUYwRicpLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgncCcsIHsgY2xhc3NOYW1lOiAnd2Ytc2V0dGluZ3MtZGVzYycgfSwgJ1x1NjY3QVx1ODBGRFx1NEY1M1x1NEVBN1x1NTFGQVx1NzY4NFx1NjU4N1x1NEVGNlx1OERFRlx1NUY4NFx1NjIxNlx1MzAwQ1x1NEVBN1x1NzI2OVx1MzAwRFx1ODhBQlx1NzBCOVx1NTFGQlx1NjVGNlx1RkYwQ1x1NzUyOFx1NTRFQVx1NzlDRFx1NjVCOVx1NUYwRlx1NjI1M1x1NUYwMFx1MzAwMicpLFxuICAgICAgb3B0aW9uKCdcdTRGN0ZcdTc1MjhcdTdDRkJcdTdFREZcdTlFRDhcdThCQTRcdThGNkZcdTRFRjZcdTYyNTNcdTVGMDAnLCBwcmVmcy5vcGVuV2l0aCA9PT0gJ3N5c3RlbScsICgpID0+IGFwcGx5KHsgb3BlbldpdGg6ICdzeXN0ZW0nIH0pKSxcbiAgICAgIG9wdGlvbignXHU1NzI4XHU1REU1XHU0RjVDXHU1MzNBXHU3NTNCXHU2NzdGXHU0RTJEXHU2MjUzXHU1RjAwJywgcHJlZnMub3BlbldpdGggPT09ICdjYW52YXMnLCAoKSA9PiBhcHBseSh7IG9wZW5XaXRoOiAnY2FudmFzJyB9KSksXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdoMycsIHsgY2xhc3NOYW1lOiAnd2Ytc2V0dGluZ3MtaGVhZGluZycgfSwgJ1x1N0YxNlx1OEY5MVx1NTY2OFx1NEUzQlx1OTg5OCcpLFxuICAgICAgb3B0aW9uKCdcdThEREZcdTk2OEZIYXJuZXNzJywgcHJlZnMudGhlbWUgPT09ICdzeXN0ZW0nLCAoKSA9PiBhcHBseSh7IHRoZW1lOiAnc3lzdGVtJyB9KSksXG4gICAgICBvcHRpb24oJ1x1NkRGMVx1ODI3MicsIHByZWZzLnRoZW1lID09PSAnZGFyaycsICgpID0+IGFwcGx5KHsgdGhlbWU6ICdkYXJrJyB9KSksXG4gICAgICBvcHRpb24oJ1x1NkQ0NVx1ODI3MicsIHByZWZzLnRoZW1lID09PSAnbGlnaHQnLCAoKSA9PiBhcHBseSh7IHRoZW1lOiAnbGlnaHQnIH0pKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoUGhvbmVQYWlyUGFuZWwsIG51bGwpLFxuICAgICksXG4gIClcbn1cblxuZnVuY3Rpb24gUGhvbmVQYWlyUGFuZWwoKSB7XG4gIGNvbnN0IFtpbmZvLCBzZXRJbmZvXSA9IHVzZVN0YXRlKG51bGwpXG4gIGNvbnN0IFtlcnJvciwgc2V0RXJyb3JdID0gdXNlU3RhdGUoJycpXG4gIGNvbnN0IGxvYWQgPSAoKSA9PiB7XG4gICAgZmV0Y2goJy9kc2gtZmlsZXMvYXBwcm92ZScpXG4gICAgICAudGhlbigocmVzKSA9PiByZXMub2sgPyByZXMuanNvbigpIDogUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdcdTY1RTBcdTZDRDVcdThCRkJcdTUzRDZcdTkxNERcdTVCRjlcdTRGRTFcdTYwNkYnKSkpXG4gICAgICAudGhlbigoZGF0YSkgPT4ge1xuICAgICAgICBzZXRJbmZvKGRhdGEpXG4gICAgICAgIHNldEVycm9yKCcnKVxuICAgICAgfSlcbiAgICAgIC5jYXRjaCgoZXJyKSA9PiBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogJ1x1OTE0RFx1NUJGOVx1NjcwRFx1NTJBMVx1NjcyQVx1NTQyRlx1NTJBOCcpKVxuICB9XG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgbG9hZCgpXG4gIH0sIFtdKVxuICBjb25zdCB1cmwgPSBpbmZvPy51cmxzPy5bMF0gfHwgKGluZm8/LnBvcnQgPyBgaHR0cDovLzEyNy4wLjAuMToke2luZm8ucG9ydH1gIDogJycpXG4gIGNvbnN0IHBheWxvYWQgPSB1cmwgJiYgaW5mbz8udG9rZW4gPyBgZHNoYXBwcm92ZToke3VybH0jJHtpbmZvLnRva2VufWAgOiAnJ1xuICBjb25zdCBxciA9IHBheWxvYWQgPyBgaHR0cHM6Ly9hcGkucXJzZXJ2ZXIuY29tL3YxL2NyZWF0ZS1xci1jb2RlLz9zaXplPTE2MHgxNjAmZGF0YT0ke2VuY29kZVVSSUNvbXBvbmVudChwYXlsb2FkKX1gIDogJydcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoUmVhY3QuRnJhZ21lbnQsIG51bGwsXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnaDMnLCB7IGNsYXNzTmFtZTogJ3dmLXNldHRpbmdzLWhlYWRpbmcnIH0sICdcdTYyNEJcdTY3M0FcdTYyNzlcdTUxQzYnKSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdwJywgeyBjbGFzc05hbWU6ICd3Zi1zZXR0aW5ncy1kZXNjJyB9LCAnXHU1NDBDXHU0RTAwXHU1QzQwXHU1N0RGXHU3RjUxXHU1MTg1XHU3Njg0XHU3MkVDXHU3QUNCXHU1Qjg5XHU1MzUzXHU1QzBGXHU1RTk0XHU3NTI4XHU1M0VGXHU2M0E1XHU2NTM2XHU1NDdEXHU0RUU0XHU2Mjc5XHU1MUM2XHU5MDFBXHU3N0U1XHUzMDAyXHU2MjUzXHU1RjAwXHUzMDBDRFNIIFx1NjI3OVx1NTFDNlx1MzAwRFx1NTQwRVx1NTg2Qlx1NTE2NVx1NTczMFx1NTc0MFx1NEUwRVx1OTE0RFx1NUJGOVx1NUJDNlx1OTRBNVx1RkYwQ1x1NjIxNlx1NjI2Qlx1NjNDRlx1NEUwQlx1NjVCOVx1NEU4Q1x1N0VGNFx1NzgwMVx1MzAwMicpLFxuICAgIGVycm9yID8gUmVhY3QuY3JlYXRlRWxlbWVudCgncCcsIHsgY2xhc3NOYW1lOiAnd2YtZXJyb3InIH0sIGVycm9yKSA6IG51bGwsXG4gICAgaW5mbyA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtcGFpci1jYXJkJyB9LFxuICAgICAgcm93KCdcdTU3MzBcdTU3NDAnLCB1cmwsIHVybCksXG4gICAgICByb3coJ1x1NUJDNlx1OTRBNScsIGluZm8udG9rZW4sIGluZm8udG9rZW4pLFxuICAgICAgcXIgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdpbWcnLCB7IGNsYXNzTmFtZTogJ3dmLXBhaXItcXInLCBzcmM6IHFyLCBhbHQ6ICdcdTYyNEJcdTY3M0FcdTkxNERcdTVCRjlcdTRFOENcdTdFRjRcdTc4MDEnIH0pIDogbnVsbCxcbiAgICApIDogbnVsbCxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7IHR5cGU6ICdidXR0b24nLCBjbGFzc05hbWU6ICd3Zi1jaG9pY2UnLCBvbkNsaWNrOiBsb2FkIH0sICdcdTUyMzdcdTY1QjBcdTkxNERcdTVCRjlcdTRGRTFcdTYwNkYnKSxcbiAgKVxufVxuXG5mdW5jdGlvbiByb3cobGFiZWwsIHZhbHVlLCBjb3B5VGV4dCkge1xuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1wYWlyLXJvdycgfSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6ICd3Zi1wYWlyLWxhYmVsJyB9LCBsYWJlbCksXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiAnd2YtcGFpci12YWx1ZScsIHRpdGxlOiB2YWx1ZSB9LCB2YWx1ZSB8fCAnXHUyMDE0JyksXG4gICAgY29weVRleHQgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgIGNsYXNzTmFtZTogJ3dmLXBhaXItY29weScsXG4gICAgICBvbkNsaWNrOiAoKSA9PiBuYXZpZ2F0b3IuY2xpcGJvYXJkPy53cml0ZVRleHQoY29weVRleHQpLFxuICAgIH0sICdcdTU5MERcdTUyMzYnKSA6IG51bGwsXG4gIClcbn1cblxuZnVuY3Rpb24gb3B0aW9uKGxhYmVsLCBjaGVja2VkLCBvblNlbGVjdCkge1xuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywge1xuICAgIHR5cGU6ICdidXR0b24nLFxuICAgIGNsYXNzTmFtZTogYHdmLWNob2ljZSR7Y2hlY2tlZCA/ICcgaXMtb24nIDogJyd9YCxcbiAgICBvbkNsaWNrOiBvblNlbGVjdCxcbiAgfSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6IGB3Zi1yYWRpbyR7Y2hlY2tlZCA/ICcgaXMtb24nIDogJyd9YCB9KSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgbnVsbCwgbGFiZWwpLFxuICApXG59XG4iLCAiLyoqXG4gKiBcdThGOTNcdTUxNjVcdTY4NDZcdTk2QzZcdTYyMTBcdUZGMUFcdTRGMUFcdThCRERcdThGOTNcdTUxNjVcdTY4NjUgKyBcdTc1M0JcdTY3N0ZcdTkwMDlcdTUzM0FcdTMwMENcdTZERkJcdTUyQTBcdTUyMzBcdTVCRjlcdThCRERcdTY4NDZcdTMwMERcdTYzMDlcdTk0QUVcdTMwMDJcbiAqXG4gKiBcdTVGMTVcdTc1MjhcdTUzRUFcdTY3MDlcdTRFMDBcdTU5NTcgVUlcdTIwMTRcdTIwMTRcdThGOTNcdTUxNjVcdTY4NDZcdTkxQ0NcdTc2ODQgY2hpcFx1RkYwOFx1NzUzMSBEU0ggXHU2RTMyXHU2N0QzXHVGRjA5XHUzMDAyXHU4RkQ5XHU5MUNDXHU0RTBEXHU1MThEXHU2RTMyXHU2N0QzXHU4RjkzXHU1MTY1XHU2ODQ2XHU0RTBBXHU2NUI5XHU3Njg0XHU2ODA3XHU3QjdFXHU2ODBGXHVGRjBDXG4gKiBcdTYzMDJcdThGREIgYGNvbnZlcnNhdGlvbi5pbnB1dC5kb2NrYCBcdTc2ODRcdTUzRUFcdTY2MkZcdTRFMkFcdTY1RTBcdTU4RjNcdTdFQzRcdTRFRjZcdUZGMUFcdTYyOEEgYGlucHV0YCAvIGBpbnB1dEFjdGlvbnNgXG4gKiBcdTdFRDFcdTYyMTAgY29tcG9zZXJCcmlkZ2VcdUZGMENcdTVFNzZcdTU3MjhcdTRGMUFcdThCRERcdTUyMDdcdTU2REVcdTY3NjVcdTMwMDFcdTgzNDlcdTdBM0ZcdTg4QUJcdTYyQ0RcdTVFNzNcdTYyMTBcdTY1ODdcdTY3MkNcdTY1RjZcdTYyOEFcdTY4MDdcdTdCN0VcdTkxQ0RcdTY1QjBcdTUzRDhcdTU2REUgY2hpcFx1MzAwMlxuICovXG4vLyBAdHMtbm9jaGVja1xuaW1wb3J0IFJlYWN0LCB7IHVzZUVmZmVjdCwgdXNlTGF5b3V0RWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnXG5pbXBvcnQgeyBiaW5kQ29tcG9zZXJCcmlkZ2UsIGluc2VydFNlbGVjdGlvbk1lbnRpb24sIHJlY2hpcENvbXBvc2VyVGFncyB9IGZyb20gJy4vY29tcG9zZXInXG5cbi8qKiBcdTc1M0JcdTY3N0ZcdTRFRTNcdTc4MDFcdTUzM0FcdTkwMDlcdTUzM0EgLT4gXHU4RjkzXHU1MTY1XHU2ODQ2XHU1RjE1XHU3NTI4XHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gYWRkQ2FudmFzU2VsZWN0aW9uVG9DaGF0KHRhYiwgYXJlYSkge1xuICBpZiAoIXRhYiB8fCAhYXJlYSkgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IHN0YXJ0ID0gYXJlYS5zZWxlY3Rpb25TdGFydCA/PyAwXG4gIGNvbnN0IGVuZCA9IGFyZWEuc2VsZWN0aW9uRW5kID8/IDBcbiAgY29uc3QgZnJvbSA9IE1hdGgubWluKHN0YXJ0LCBlbmQpXG4gIGNvbnN0IHRvID0gTWF0aC5tYXgoc3RhcnQsIGVuZClcbiAgaWYgKGZyb20gPT09IHRvKSByZXR1cm4gZmFsc2VcbiAgY29uc3QgdGV4dCA9IGFyZWEudmFsdWUuc2xpY2UoZnJvbSwgdG8pXG4gIGlmICghdGV4dC50cmltKCkpIHJldHVybiBmYWxzZVxuICByZXR1cm4gaW5zZXJ0U2VsZWN0aW9uTWVudGlvbih0YWIsIHRleHQsIGZyb20sIHRvKVxufVxuXG4vKipcbiAqIFx1NjVFMFx1NThGM1x1NzY4NFx1OEY5M1x1NTE2NVx1Njg2NVx1RkYwOFx1NjMwMlx1NTcyOCBjb252ZXJzYXRpb24uaW5wdXQuZG9ja1x1RkYwQ1x1NEUwRFx1NkUzMlx1NjdEM1x1NEVGQlx1NEY1NVx1NTNFRlx1ODlDMVx1ODI4Mlx1NzBCOVx1RkYwOVx1MzAwMlxuICogXHU2QkNGXHU0RTJBXHU0RjFBXHU4QkREXHU1NDA0XHU2MzAyXHU0RTAwXHU0RUZEXHVGRjBDXHU1MjA3XHU0RjFBXHU4QkREXHU2NUY2XHU0RjFBXHU5MUNEXHU2NUIwXHU3RUQxXHU1QjlBXHU2MjEwXHU2NUIwXHU0RjFBXHU4QkREXHU3Njg0IGlucHV0IC8gaW5wdXRBY3Rpb25zXHUzMDAyXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBDb21wb3NlckJyaWRnZShwcm9wcykge1xuICBjb25zdCBpbnB1dCA9IHByb3BzLmlucHV0XG4gIGNvbnN0IGFjdGlvbnMgPSBwcm9wcy5pbnB1dEFjdGlvbnNcbiAgY29uc3Qgc2Vzc2lvbklkID0gcHJvcHMuc2Vzc2lvbj8uc2Vzc2lvbklkXG4gIGNvbnN0IGRyYWZ0ID0gaW5wdXQ/LmRyYWZ0ID8/ICcnXG4gIGNvbnN0IG9jY3VycmVuY2VzID0gaW5wdXQ/Lm9jY3VycmVuY2VzXG4gIC8vIFx1Njg2NVx1OTFDQ1x1NkJDRlx1NkIyMVx1OEJGQlx1NzY4NFx1OTBGRFx1NjYyRlx1NjcwMFx1NjVCMFx1NEUwMFx1NkIyMVx1NkUzMlx1NjdEM1x1NzY4NFx1NUZFQlx1NzE2N1xuICBjb25zdCBkcmFmdFJlZiA9IHVzZVJlZihkcmFmdClcbiAgZHJhZnRSZWYuY3VycmVudCA9IGRyYWZ0XG4gIGNvbnN0IG9jY3VycmVuY2VzUmVmID0gdXNlUmVmKG9jY3VycmVuY2VzKVxuICBvY2N1cnJlbmNlc1JlZi5jdXJyZW50ID0gb2NjdXJyZW5jZXNcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWFjdGlvbnMpIHJldHVybiB1bmRlZmluZWRcbiAgICByZXR1cm4gYmluZENvbXBvc2VyQnJpZGdlKHtcbiAgICAgIHNlc3Npb25JZCxcbiAgICAgIHJlYWREcmFmdDogKCkgPT4gZHJhZnRSZWYuY3VycmVudCxcbiAgICAgIHJlYWRPY2N1cnJlbmNlczogKCkgPT4gb2NjdXJyZW5jZXNSZWYuY3VycmVudCxcbiAgICAgIHNldERyYWZ0OiAodGV4dCkgPT4gYWN0aW9ucy5zZXREcmFmdD8uKHRleHQpLFxuICAgICAgY2FwdHVyZUluc2VydGlvbjogKCkgPT4gYWN0aW9ucy5jYXB0dXJlSW5zZXJ0aW9uPy4oKSxcbiAgICB9KVxuICB9LCBbYWN0aW9ucywgc2Vzc2lvbklkXSlcbiAgLy8gXHU0RjFBXHU4QkREXHU1MjA3XHU4RDcwXHU1MThEXHU1MjA3XHU1NkRFXHU2NzY1XHU2NUY2IERTSCBcdTc1MjhcdTgzNDlcdTdBM0ZcdTYyOTVcdTVGNzFcdTkxQ0RcdTY1QjAgc2V0RHJhZnRcdUZGMENjaGlwIFx1NTNEOFx1NjIxMFx1NEU4NiA8c2VsIFx1MjAyNj4gXHU2NTg3XHU2NzJDXHVGRjFBXG4gIC8vIFx1OEZEOVx1OTFDQ1x1NjI4QVx1NjgwN1x1N0I3RVx1OTFDRFx1NjVCMFx1NTNEOFx1NTZERSBjaGlwXHVGRjBDXHU1NDI2XHU1MjE5XHU2ODA3XHU3QjdFIFVJIFx1NTZERVx1NjYzRVx1NEUwRFx1NTFGQVx1Njc2NVx1MzAwMlxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghYWN0aW9ucyB8fCAhZHJhZnQuaW5jbHVkZXMoJzwnKSkgcmV0dXJuIHVuZGVmaW5lZFxuICAgIGlmICgob2NjdXJyZW5jZXM/Lmxlbmd0aCA/PyAwKSA+IDApIHJldHVybiB1bmRlZmluZWRcbiAgICBjb25zdCB0aW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHsgcmVjaGlwQ29tcG9zZXJUYWdzKCkgfSwgMClcbiAgICByZXR1cm4gKCkgPT4gd2luZG93LmNsZWFyVGltZW91dCh0aW1lcilcbiAgfSwgW2FjdGlvbnMsIHNlc3Npb25JZCwgZHJhZnQsIG9jY3VycmVuY2VzXSlcbiAgcmV0dXJuIG51bGxcbn1cblxuLyoqIFx1NzUzQlx1Njc3Rlx1NEVFM1x1NzgwMVx1NTMzQVx1NTE4NVx1NzY4NFx1OTAwOVx1NTMzQVx1NkQ2RVx1NUM0Mlx1NjMwOVx1OTRBRVx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIFNlbGVjdGlvbkJ1YmJsZSh7IHRhYiwgYXJlYVJlZiB9KSB7XG4gIGNvbnN0IFtidWJibGUsIHNldEJ1YmJsZV0gPSB1c2VTdGF0ZShudWxsKVxuICB1c2VMYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGFyZWEgPSBhcmVhUmVmPy5jdXJyZW50XG4gICAgaWYgKCFhcmVhIHx8ICF0YWIpIHJldHVybiB1bmRlZmluZWRcbiAgICBjb25zdCBoaWRlID0gKCkgPT4gc2V0QnViYmxlKG51bGwpXG4gICAgY29uc3QgcGxhY2UgPSAoY2xpZW50WCwgY2xpZW50WSkgPT4ge1xuICAgICAgY29uc3Qgc3RhcnQgPSBhcmVhLnNlbGVjdGlvblN0YXJ0ID8/IDBcbiAgICAgIGNvbnN0IGVuZCA9IGFyZWEuc2VsZWN0aW9uRW5kID8/IDBcbiAgICAgIGlmIChzdGFydCA9PT0gZW5kKSB7XG4gICAgICAgIGhpZGUoKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICAgIGNvbnN0IHRleHQgPSBhcmVhLnZhbHVlLnNsaWNlKE1hdGgubWluKHN0YXJ0LCBlbmQpLCBNYXRoLm1heChzdGFydCwgZW5kKSlcbiAgICAgIGlmICghdGV4dC50cmltKCkpIHtcbiAgICAgICAgaGlkZSgpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuICAgICAgY29uc3QgaG9zdCA9IChhcmVhLmNsb3Nlc3QoJy53Zi1jb2RlLXdyYXAnKSB8fCBhcmVhKS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICAgICAgY29uc3QgeCA9IHR5cGVvZiBjbGllbnRYID09PSAnbnVtYmVyJyA/IGNsaWVudFggOiBob3N0LmxlZnQgKyBNYXRoLm1pbigxMjAsIGhvc3Qud2lkdGggLyAyKVxuICAgICAgY29uc3QgeSA9IHR5cGVvZiBjbGllbnRZID09PSAnbnVtYmVyJyA/IGNsaWVudFkgOiBob3N0LnRvcCArIDI0XG4gICAgICBjb25zdCBhYm92ZSA9IHkgLSA0MFxuICAgICAgY29uc3QgdG9wID0gYWJvdmUgPCBob3N0LnRvcCArIDQgPyB5ICsgMTIgOiBhYm92ZVxuICAgICAgc2V0QnViYmxlKHtcbiAgICAgICAgdGV4dCxcbiAgICAgICAgc3RhcnQ6IE1hdGgubWluKHN0YXJ0LCBlbmQpLFxuICAgICAgICBlbmQ6IE1hdGgubWF4KHN0YXJ0LCBlbmQpLFxuICAgICAgICB0b3AsXG4gICAgICAgIGxlZnQ6IE1hdGgubWluKHdpbmRvdy5pbm5lcldpZHRoIC0gMTYwLCBNYXRoLm1heCgxMiwgeCAtIDI0KSksXG4gICAgICB9KVxuICAgIH1cbiAgICBjb25zdCBvbk1vdXNlVXAgPSAoZXZlbnQpID0+IHtcbiAgICAgIGlmIChldmVudC5idXR0b24gIT09IDApIHJldHVyblxuICAgICAgaWYgKGV2ZW50LnRhcmdldD8uY2xvc2VzdD8uKCcud2Ytc2VsZWN0LWJ1YmJsZScpKSByZXR1cm5cbiAgICAgIHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4gcGxhY2UoZXZlbnQuY2xpZW50WCwgZXZlbnQuY2xpZW50WSkpXG4gICAgfVxuICAgIGNvbnN0IG9uS2V5VXAgPSAoZXZlbnQpID0+IHtcbiAgICAgIGlmIChldmVudC5zaGlmdEtleSB8fCBldmVudC5rZXkuc3RhcnRzV2l0aCgnQXJyb3cnKSkgd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiBwbGFjZSgpKVxuICAgIH1cbiAgICBjb25zdCBvblNlbGVjdCA9ICgpID0+IHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4gcGxhY2UoKSlcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignbW91c2V1cCcsIG9uTW91c2VVcCwgdHJ1ZSlcbiAgICBhcmVhLmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgb25LZXlVcClcbiAgICBhcmVhLmFkZEV2ZW50TGlzdGVuZXIoJ3NlbGVjdCcsIG9uU2VsZWN0KVxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignbW91c2V1cCcsIG9uTW91c2VVcCwgdHJ1ZSlcbiAgICAgIGFyZWEucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5dXAnLCBvbktleVVwKVxuICAgICAgYXJlYS5yZW1vdmVFdmVudExpc3RlbmVyKCdzZWxlY3QnLCBvblNlbGVjdClcbiAgICB9XG4gIH0sIFt0YWIsIGFyZWFSZWZdKVxuICBpZiAoIWJ1YmJsZSkgcmV0dXJuIG51bGxcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcbiAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICBjbGFzc05hbWU6ICd3Zi1zZWxlY3QtYnViYmxlIGlzLWZpeGVkJyxcbiAgICBzdHlsZTogeyB0b3A6IGAke2J1YmJsZS50b3B9cHhgLCBsZWZ0OiBgJHtidWJibGUubGVmdH1weGAgfSxcbiAgICBvbk1vdXNlRG93bjogKGV2ZW50KSA9PiBldmVudC5wcmV2ZW50RGVmYXVsdCgpLFxuICAgIG9uQ2xpY2s6ICgpID0+IHtcbiAgICAgIGFkZENhbnZhc1NlbGVjdGlvblRvQ2hhdCh0YWIsIGFyZWFSZWY/LmN1cnJlbnQpXG4gICAgICBzZXRCdWJibGUobnVsbClcbiAgICB9LFxuICB9LCAnXHU2REZCXHU1MkEwXHU1MjMwXHU1QkY5XHU4QkREXHU2ODQ2Jylcbn1cbiIsICIvKipcbiAqIFx1OEY5M1x1NTE2NVx1Njg0Nlx1NUYxNVx1NzUyOCBjaGlwIFx1NzY4NFx1N0YxNlx1ODlFM1x1NzgwMVx1NEUwRVx1NUYxNVx1NzUyOFx1NzY3Qlx1OEJCMFx1ODg2OFx1MzAwMlxuICpcbiAqIERTSCBcdTc2ODRcdThGOTNcdTUxNjVcdTY4NDZcdTY2MkYgTGV4aWNhbCBcdTVCQ0NcdTY1ODdcdTY3MkNcdUZGMUFcdTVGMTVcdTc1MjhcdTRFRTUgY2hpcCBcdTgyODJcdTcwQjlcdTVCNThcdTU3MjhcdUZGMENcdTdGMTZcdThGOTFcdTU2NjhcdTkxQ0NcdTUzRUFcdTY2M0VcdTc5M0FcdTY4MDdcdTk4OThcdUZGMENcbiAqIFx1NjNEMFx1NEVBNFx1NjVGNlx1NzUzMSBjaGlwIFx1NzY4NCBjb2RlYy5zZXJpYWxpemUgXHU4RkQ4XHU1MzlGXHU2MjEwXHU2QTIxXHU1NzhCXHU2NTg3XHU2NzJDXHVGRjA4PGZpbGU+LzxzZWw+IFx1NjgwN1x1N0I3RVx1RkYwOVx1RkYwQ1xuICogXHU1MjZBXHU4RDM0XHU0RTBFXHU4MzQ5XHU3QTNGXHU2MzAxXHU0RTQ1XHU1MzE2XHU3NTI4IGNvZGVjLmNsaXBib2FyZFRleHRcdTMwMDJcbiAqXG4gKiBcdTc2N0JcdThCQjBcdTg4NjhcdTk2NjRcdTRFODZcdTZBMjFcdTU3OEJcdTY1ODdcdTY3MkNcdUZGMENcdThGRDhcdThCQjBcdTRFMEJcdTMwMENcdThGRDlcdTY3NjFcdTVGMTVcdTc1MjhcdTY2MkZcdTRFQ0VcdTU0RUFcdTY3NjVcdTc2ODRcdTMwMERcdUZGMDhBSSBcdTU2REVcdTU5MERcdTkwMDlcdTUzM0EgLyBcdTc1M0JcdTY3N0ZcdTkwMDlcdTUzM0EgLyBcdTY1ODdcdTRFRjZcdUZGMDlcdUZGMENcbiAqIFx1NjBBQ1x1NTA1Q1x1OTg4NFx1ODlDOFx1NTQ4Q1x1NzBCOVx1NTFGQlx1NUI5QVx1NEY0RFx1OTBGRFx1OTc2MFx1NUI4M1x1RkYxQlx1OEY5M1x1NTE2NVx1Njg0NiBjaGlwIFx1NTNFQVx1ODBGRFx1NjJGRlx1NTIzMCByZWZcdUZGMENcdTZDMTRcdTZDRTFcdTkxQ0NcdTc2ODQgdGFnIFx1NzZGNFx1NjNBNVx1NUUyNiBkYXRhLSogXHU1QzVFXHU2MDI3XHUzMDAyXG4gKi9cbi8vIEB0cy1ub2NoZWNrXG5cbi8qKiBcdTVGMTVcdTc1MjhcdTY3NjVcdTZFOTBcdTU0MERcdUZGMUFjaGlwIFx1NzY4NCBzb3VyY2UgLyBvY2N1cnJlbmNlc1tdLnNvdXJjZSBcdTkwRkRcdTYzMDdcdTU0MTFcdTVCODNcdTMwMDIgKi9cbmV4cG9ydCBjb25zdCBDSElQX1NPVVJDRSA9ICd3b3Jrc3BhY2UtZmlsZXMnXG5cbi8qKiByZWYgaWQgLT4gXHU1RjE1XHU3NTI4XHU4QkIwXHU1RjU1IGB7IHRleHQsIGtpbmQsIGxhYmVsLCBwYXRoLCBsaW5lcywgcHJldmlldywgYWJzIH1gXHUzMDAyICovXG5jb25zdCByZWZzID0gbmV3IE1hcCgpXG5cbmxldCBzZXEgPSAwXG5cbi8qKlxuICogXHU3RjE2XHU4OUUzXHU3ODAxXHU2NzY1XHU2RTkwXHU2NjJGXHU1NDI2XHU1REYyXHU2Q0U4XHU1MThDXHU4RkRCIERTSCBcdTg5RTZcdTUzRDFcdTdCQTFcdTkwNTNcdTMwMDJcbiAqIFx1NTNFQVx1NjcwOVx1NkNFOFx1NTE4Q1x1NjIxMFx1NTI5Rlx1NjI0RFx1NTE0MVx1OEJCOFx1NjNEMiBjaGlwXHVGRjFBY2hpcCBcdTVCNThcdTU3MjhcdTRGNDZcdTZDQTFcdTY3MDlcdTVFOEZcdTUyMTdcdTUzMTZcdTY3NjVcdTZFOTBcdUZGMENcdTYzRDBcdTRFQTRcdTRGMUFcdTg4QUIgRFNIIFx1NjJEMlx1N0VERFx1RkYwOFx1NkQ4OFx1NjA2Rlx1NTNEMVx1NEUwRFx1NTFGQVx1NTNCQlx1RkYwOVx1MzAwMlxuICovXG5sZXQgc291cmNlUmVhZHkgPSBmYWxzZVxuXG4vKipcbiAqIFx1NjgwN1x1OEJCMFx1N0YxNlx1ODlFM1x1NzgwMVx1Njc2NVx1NkU5MFx1NzY4NFx1NkNFOFx1NTE4Q1x1NzJCNlx1NjAwMVx1MzAwMlxuICogQHBhcmFtIHZhbHVlIFx1NkNFOFx1NTE4Q1x1NjIxMFx1NTI5Rlx1NEUzQSB0cnVlXHUzMDAyXG4gKiBAcmV0dXJucyBcdTU5MERcdTRGNERcdTUxRkRcdTY1NzBcdTMwMDJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1hcmtSZWZlcmVuY2VTb3VyY2VSZWFkeSh2YWx1ZSkge1xuICBzb3VyY2VSZWFkeSA9IEJvb2xlYW4odmFsdWUpXG4gIHJldHVybiAoKSA9PiB7IHNvdXJjZVJlYWR5ID0gZmFsc2UgfVxufVxuXG4vKiogXHU3M0IwXHU1NzI4XHU4MEZEXHU0RTBEXHU4MEZEXHU1Qjg5XHU1MTY4XHU1NzMwXHU2M0QyIGNoaXBcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBpc1JlZmVyZW5jZVNvdXJjZVJlYWR5KCkge1xuICByZXR1cm4gc291cmNlUmVhZHlcbn1cblxuLyoqXG4gKiBcdTc2N0JcdThCQjBcdTRFMDBcdTY3NjFcdTVGMTVcdTc1MjhcdTMwMDJcbiAqIEBwYXJhbSB0ZXh0IFx1NkEyMVx1NTc4Qlx1ODk4MVx1NjUzNlx1NTIzMFx1NzY4NFx1NjgwN1x1N0I3RVx1NjU4N1x1NjcyQ1x1MzAwMlxuICogQHBhcmFtIG1ldGEgXHU2NzY1XHU2RTkwXHU0RkUxXHU2MDZGXHVGRjFBYHsga2luZCwgbGFiZWwsIHBhdGgsIGxpbmVzLCBwcmV2aWV3LCBhYnMgfWBcdTMwMDJcbiAqIEByZXR1cm5zIGNoaXAgXHU3Njg0IHJlZiBpZFx1RkYxQlx1N0E3QVx1NjU4N1x1NjcyQ1x1OEZENFx1NTZERVx1N0E3QVx1NEUzMlx1RkYwOFx1OEMwM1x1NzUyOFx1NjVCOVx1NjM2RVx1NkI2NFx1OTAwMFx1NTZERVx1N0VBRlx1NjU4N1x1NjcyQ1x1NjNEMlx1NTE2NVx1RkYwOVx1MzAwMlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVtZW1iZXJSZWZlcmVuY2UodGV4dCwgbWV0YSA9IHt9KSB7XG4gIGNvbnN0IGJvZHkgPSBTdHJpbmcodGV4dCB8fCAnJylcbiAgaWYgKCFib2R5KSByZXR1cm4gJydcbiAgc2VxICs9IDFcbiAgY29uc3QgcmVmID0gYHdmJHtzZXF9YFxuICByZWZzLnNldChyZWYsIHtcbiAgICB0ZXh0OiBib2R5LFxuICAgIGtpbmQ6IFN0cmluZyhtZXRhLmtpbmQgfHwgJ2ZpbGUnKSxcbiAgICBsYWJlbDogU3RyaW5nKG1ldGEubGFiZWwgfHwgYm9keSksXG4gICAgcGF0aDogU3RyaW5nKG1ldGEucGF0aCB8fCAnJyksXG4gICAgbGluZXM6IFN0cmluZyhtZXRhLmxpbmVzIHx8ICcnKSxcbiAgICBwcmV2aWV3OiBTdHJpbmcobWV0YS5wcmV2aWV3IHx8ICcnKSxcbiAgICBhYnM6IFN0cmluZyhtZXRhLmFicyB8fCAnJyksXG4gIH0pXG4gIHJldHVybiByZWZcbn1cblxuLyoqXG4gKiByZWYgLT4gXHU1RjE1XHU3NTI4XHU4QkIwXHU1RjU1XHUzMDAyXG4gKiBjaGlwIFx1ODhBQlx1NTIyMFx1OTY2NFx1NTQwRVx1NEU1Rlx1NEUwRFx1NTZERVx1NjUzNlx1RkYxQVx1NjNEMFx1NEVBNFx1NjVGNlx1NUU4Rlx1NTIxN1x1NTMxNlx1ODk4MVx1ODBGRFx1NjJGRlx1NTIzMFx1NTM5Rlx1NjU4N1x1NjcyQ1x1MzAwMlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVmZXJlbmNlT2YocmVmKSB7XG4gIHJldHVybiByZWZzLmdldChTdHJpbmcocmVmIHx8ICcnKSkgfHwgbnVsbFxufVxuXG4vKiogcmVmIC0+IFx1NjgwN1x1N0I3RVx1NjU4N1x1NjcyQ1x1RkYxQlx1NEUwRFx1NUI1OFx1NTcyOFx1NjVGNlx1OEZENFx1NTZERVx1N0E3QVx1NEUzMlx1RkYwOFx1NUU4Rlx1NTIxN1x1NTMxNlx1NjIxMFx1N0E3QVx1NjU4N1x1NjcyQ1x1RkYwQ1x1NkMzOFx1OEZEQ1x1NEUwRFx1NjI5Qlx1OTUxOVx1NjMyMVx1NEY0Rlx1NTNEMVx1OTAwMVx1RkYwOVx1MzAwMiAqL1xuZnVuY3Rpb24gdGV4dE9mKHJlZikge1xuICByZXR1cm4gcmVmZXJlbmNlT2YocmVmKT8udGV4dCB8fCAnJ1xufVxuXG4vKiogY2hpcCBcdTdGMTZcdTg5RTNcdTc4MDFcdUZGMUFcdTUyNkFcdThEMzRcdTY3N0ZcdTYyOTVcdTVGNzFcdTRFMEVcdTZBMjFcdTU3OEJcdTVFOEZcdTUyMTdcdTUzMTZcdTc1MjhcdTU0MENcdTRFMDBcdTY3NjFcdTY4MDdcdTdCN0VcdTY1ODdcdTY3MkNcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiByZWZlcmVuY2VDb2RlYygpIHtcbiAgcmV0dXJuIHtcbiAgICBjbGlwYm9hcmRUZXh0OiAocmVmKSA9PiB0ZXh0T2YocmVmKSxcbiAgICBzZXJpYWxpemU6IGFzeW5jIChyZWYpID0+IHRleHRPZihyZWYpLFxuICB9XG59XG5cbi8qKlxuICogXHU2Q0U4XHU1MThDXHU1MjMwIERTSCBcdTg5RTZcdTUzRDFcdTdCQTFcdTkwNTNcdUZGMDhjdHguaW5wdXRUcmlnZ2Vyc1x1RkYwOVx1NzY4NFx1Njc2NVx1NkU5MFx1NThGMFx1NjYwRVx1MzAwMlxuICogXHU1M0VBXHU2MjdGXHU2MkM1XHU3RjE2XHU4OUUzXHU3ODAxXHU0RTBFIGNoaXAgXHU3MEI5XHU1MUZCXHVGRjA4b3BlblJlZmVyZW5jZVx1RkYwOVx1RkYwQ1x1NEUwRFx1NjNEMFx1NEY5Qlx1NEVGQlx1NEY1NSBAIFx1NTAxOVx1OTAwOVx1RkYwQ1x1NTZFMFx1NkI2NFx1ODNEQ1x1NTM1NVx1OTFDQ1x1NEUwRFx1NEYxQVx1NTFGQVx1NzNCMFx1N0E3QVx1NTIwNlx1N0VDNFx1MzAwMlxuICogQHBhcmFtIGhhbmRsZXJzIGB7IG9wZW5SZWZlcmVuY2UgfWBcdUZGMUFjaGlwIFx1ODhBQlx1NzBCOVx1NTFGQlx1NjVGNlx1NzY4NFx1NTZERVx1OEMwM1x1RkYwQ2Aoc2Vzc2lvbiwgeyByZWYsIGFwcGVhcmFuY2UgfSlgXHUzMDAyXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWZlcmVuY2VTb3VyY2UoaGFuZGxlcnMgPSB7fSkge1xuICBjb25zdCBvcGVuUmVmZXJlbmNlID0gdHlwZW9mIGhhbmRsZXJzLm9wZW5SZWZlcmVuY2UgPT09ICdmdW5jdGlvbicgPyBoYW5kbGVycy5vcGVuUmVmZXJlbmNlIDogbnVsbFxuICByZXR1cm4ge1xuICAgIHRyaWdnZXI6ICdAJyxcbiAgICBuYW1lOiBDSElQX1NPVVJDRSxcbiAgICBvcmRlcjogOTAsXG4gICAgc2hvd0dyb3VwVGl0bGU6IGZhbHNlLFxuICAgIGNhbmRpZGF0ZXM6IGFzeW5jICgpID0+IFtdLFxuICAgIG9uUGljazogKCkgPT4gdW5kZWZpbmVkLFxuICAgIC4uLm9wZW5SZWZlcmVuY2UgPyB7IG9wZW5SZWZlcmVuY2UgfSA6IHt9LFxuICAgIGNvZGVjOiByZWZlcmVuY2VDb2RlYygpLFxuICB9XG59XG4iLCAiLyoqXG4gKiBcdTVGODAgRFNIIFx1OEY5M1x1NTE2NVx1Njg0Nlx1NTE5OVx1OERFRlx1NUY4NFx1NEUwRVx1OTAwOVx1NTMzQVx1MzAwMlxuICpcbiAqIFx1OEY5M1x1NTE2NVx1Njg0Nlx1NjYyRiBMZXhpY2FsIFx1NUJDQ1x1NjU4N1x1NjcyQ1x1RkYwOGBbZGF0YS1jb21wb3Nlci1pbnB1dF1gXHVGRjA5XHVGRjBDXHU2NUUyXHU2Q0ExXHU2NzA5IHRleHRhcmVhIFx1NEU1Rlx1NjJGRlx1NEUwRFx1NTIzMFxuICogXHU1MTQ5XHU2ODA3IERPTVx1RkYxQlx1ODM0OVx1N0EzRlx1NzY4NFx1OEJGQlx1NTE5OVx1NTNFQVx1NjcwOVx1NEUwMFx1Njc2MVx1OTAxQVx1OTA1M1x1RkYxQWBjb252ZXJzYXRpb24uaW5wdXQuZG9ja2AgXHU3RUQ5XHU1MjMwXHU3Njg0XG4gKiBgaW5wdXQuZHJhZnRgICsgYGlucHV0QWN0aW9ucy5zZXREcmFmdGBcdUZGMENcdTc1MzEgQ29tcG9zZXJCcmlkZ2UgXHU3RUQxXHU1QjlBXHU2MjEwIGNvbXBvc2VyQnJpZGdlXHUzMDAyXG4gKiBcdTVGMTVcdTc1MjhcdTUzRUFcdTg0M0RcdTYyMTBcdThGOTNcdTUxNjVcdTY4NDZcdTkxQ0NcdTc2ODRcdTc3MUYgY2hpcFx1RkYwOFx1NEUwRFx1NTE4RFx1NjcwOVx1N0IyQ1x1NEU4Q1x1NTk1N1x1NjgwN1x1N0I3RVx1NjgwRlx1RkYwOVx1RkYwQ2NoaXAgXHU2M0QyXHU0RTBEXHU4RkRCXHU1M0JCXHU2NUY2XHU2MjREXHU5MDAwXHU1NkRFXHU3RUFGXHU2NTg3XHU2NzJDXHU2ODA3XHU3QjdFXHUzMDAyXG4gKiBcdTRGMUFcdThCRERcdTUyMDdcdThENzBcdTUxOERcdTUyMDdcdTU2REVcdTY3NjVcdTY1RjYgRFNIIFx1NEYxQVx1NjI4QVx1ODM0OVx1N0EzRlx1NjMwOVx1NjU4N1x1NjcyQ1x1OTFDRFx1NjVCMFx1NTg1RVx1NTZERVx1NTNCQlx1RkYwOGNoaXAgXHU4OEFCXHU2MkNEXHU1RTczXHVGRjA5XHVGRjBDcmVjaGlwQ29tcG9zZXJUYWdzKClcbiAqIFx1OEQxRlx1OEQyM1x1NjI4QVx1ODM0OVx1N0EzRlx1OTFDQ1x1NzY4NFx1NjgwN1x1N0I3RVx1OTFDRFx1NjVCMFx1NTNEOFx1NTZERSBjaGlwXHVGRjBDXHU1NDI2XHU1MjE5XHU1NkRFXHU2NjNFXHU0RTBEXHU1MUZBXHU2NzY1XHUzMDAyXG4gKi9cbi8vIEB0cy1ub2NoZWNrXG5pbXBvcnQgeyBDSElQX1NPVVJDRSwgaXNSZWZlcmVuY2VTb3VyY2VSZWFkeSwgcmVtZW1iZXJSZWZlcmVuY2UgfSBmcm9tICcuL3JlZmVyZW5jZS1jb2RlYydcblxuY29uc3QgRklMRV9NSU1FID0gJ2FwcGxpY2F0aW9uL3gtY29kZXJlYWRlci1maWxlJ1xuXG4vKiogQUkgXHU1NkRFXHU1OTBEXHU5MDA5XHU1MzNBXHU3Njg0XHU0RjJBXHU4REVGXHU1Rjg0XHVGRjFBYDxzZWwgZmlsZT1cIkFJXHU1NkRFXHU1OTBEXCIgXHUyMDI2PmBcdTMwMDIgKi9cbmV4cG9ydCBjb25zdCBSRVBMWV9PUklHSU4gPSAnQUlcdTU2REVcdTU5MEQnXG5cbi8qKiBcdTVGNTNcdTUyNERcdTRGMUFcdThCRERcdThGOTNcdTUxNjVcdTUzM0FcdTc2ODRcdThCRkJcdTUxOTlcdTY4NjVcdUZGMUFcdTgzNDlcdTdBM0ZcdTVGRUJcdTcxNjcgKyBvY2N1cnJlbmNlcyArIHNldERyYWZ0ICsgY2FwdHVyZUluc2VydGlvblx1MzAwMiAqL1xuY29uc3QgYnJpZGdlcyA9IG5ldyBNYXAoKVxuXG4vKiogXHU2NzAwXHU4RkQxXHU3RUQxXHU1QjlBXHU3Njg0XHU0RTAwXHU0RUZEXHU2ODY1XHVGRjA4XHU1RjUzXHU1MjREXHU0RjFBXHU4QkREIGlkIFx1OEZEOFx1NkNBMVx1NTQwQ1x1NkI2NVx1NjVGNlx1NzY4NFx1NTE1Q1x1NUU5NVx1RkYwOVx1MzAwMiAqL1xubGV0IGxhdGVzdEJyaWRnZSA9IG51bGxcblxuLyoqIFx1NjNEMlx1NEVGNlx1NjgzOSBjdHhcdUZGMENcdTc1MjhcdTY3NjVcdTg5RTNcdTY3OTBcdTVGNTNcdTUyNERcdTRGMUFcdThCRERcdTRGNUNcdTc1MjhcdTU3REZcdTVFNzZcdTZEM0VcdTUzRDEgY2hpcCBcdTYzRDJcdTUxNjVcdTRFOEJcdTRFRjZcdTMwMDIgKi9cbmxldCBwbHVnaW5DdHggPSBudWxsXG5cbi8qKlxuICogXHU3RUQxXHU1QjlBXHU2M0QyXHU0RUY2XHU2ODM5IGN0eFx1RkYwOHBsdWdpbi50cyBcdTc2ODQgYXBwbHkgXHU5MUNDXHU4QzAzXHU3NTI4XHVGRjA5XHUzMDAyXG4gKiBAcmV0dXJucyBcdTg5RTNcdTdFRDFcdTUxRkRcdTY1NzBcdTMwMDJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJpbmRQbHVnaW5DdHgoY3R4KSB7XG4gIHBsdWdpbkN0eCA9IGN0eFxuICByZXR1cm4gKCkgPT4ge1xuICAgIGlmIChwbHVnaW5DdHggPT09IGN0eCkgcGx1Z2luQ3R4ID0gbnVsbFxuICB9XG59XG5cbi8qKlxuICogXHU3RUQxXHU1QjlBXHU1RjUzXHU1MjREXHU0RjFBXHU4QkREXHU3Njg0XHU4RjkzXHU1MTY1XHU2ODY1XHVGRjA4Q29tcG9zZXJCcmlkZ2UgXHU2QkNGXHU2QjIxXHU2MkZGXHU1MjMwXHU2NUIwXHU3Njg0IGlucHV0QWN0aW9ucyBcdTY1RjZcdThDMDNcdTc1MjhcdUZGMDlcdTMwMDJcbiAqIEBwYXJhbSBuZXh0IGB7IHNlc3Npb25JZCwgcmVhZERyYWZ0LCByZWFkT2NjdXJyZW5jZXMsIHNldERyYWZ0LCBjYXB0dXJlSW5zZXJ0aW9uIH1gXHVGRjFCXHU3RjNBIHNldERyYWZ0IFx1ODlDNlx1NEUzQVx1NjVFMFx1NjU0OFx1MzAwMlxuICogQHJldHVybnMgXHU4OUUzXHU3RUQxXHU1MUZEXHU2NTcwXHUzMDAyXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBiaW5kQ29tcG9zZXJCcmlkZ2UobmV4dCkge1xuICBjb25zdCBjYW5kaWRhdGUgPSBuZXh0ICYmIHR5cGVvZiBuZXh0LnNldERyYWZ0ID09PSAnZnVuY3Rpb24nID8gbmV4dCA6IG51bGxcbiAgaWYgKCFjYW5kaWRhdGUpIHtcbiAgICBsYXRlc3RCcmlkZ2UgPSBudWxsXG4gICAgcmV0dXJuICgpID0+IHt9XG4gIH1cbiAgY29uc3QgaWQgPSBTdHJpbmcoY2FuZGlkYXRlLnNlc3Npb25JZCB8fCAnJylcbiAgYnJpZGdlcy5zZXQoaWQsIGNhbmRpZGF0ZSlcbiAgbGF0ZXN0QnJpZGdlID0gY2FuZGlkYXRlXG4gIHJldHVybiAoKSA9PiB7XG4gICAgaWYgKGJyaWRnZXMuZ2V0KGlkKSA9PT0gY2FuZGlkYXRlKSBicmlkZ2VzLmRlbGV0ZShpZClcbiAgICBpZiAobGF0ZXN0QnJpZGdlID09PSBjYW5kaWRhdGUpIGxhdGVzdEJyaWRnZSA9IG51bGxcbiAgfVxufVxuXG4vKiogXHU1RjUzXHU1MjREXHU0RjFBXHU4QkREXHU3Njg0XHU4RjkzXHU1MTY1XHU2ODY1XHVGRjFBXHU2MzA5XHU1RjUzXHU1MjREXHU0RjFBXHU4QkREIGlkIFx1NTNENlx1RkYwQ1x1NTNENlx1NEUwRFx1NTIzMFx1NjI0RFx1OTAwMFx1NTZERVx1NjcwMFx1OEZEMVx1N0VEMVx1NUI5QVx1NzY4NFx1OTBBM1x1NEVGRFx1MzAwMiAqL1xuZnVuY3Rpb24gYWN0aXZlQnJpZGdlKCkge1xuICBjb25zdCBjdXJyZW50ID0gY3VycmVudFNlc3Npb25JZCgpXG4gIGlmIChjdXJyZW50ICYmIGJyaWRnZXMuaGFzKGN1cnJlbnQpKSByZXR1cm4gYnJpZGdlcy5nZXQoY3VycmVudClcbiAgcmV0dXJuIGxhdGVzdEJyaWRnZVxufVxuXG4vKiogXHU1RjUzXHU1MjREXHU0RjFBXHU4QkREIGlkXHVGRjA4RFNIIHNlc3Npb25zIFx1NjcwRFx1NTJBMVx1NzY4NCBsaXN0IFx1NUZFQlx1NzE2N1x1RkYwOVx1MzAwMiAqL1xuZnVuY3Rpb24gY3VycmVudFNlc3Npb25JZCgpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gcGx1Z2luQ3R4Py5nZXQ/Lignc2Vzc2lvbnMnKT8ubGlzdD8uZ2V0U25hcHNob3Q/LigpPy5jdXJyZW50IHx8ICcnXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiAnJ1xuICB9XG59XG5cbi8qKiBcdTY1ODdcdTRFRjZcdThERUZcdTVGODQgLT4gYDxmaWxlPmAgXHU2ODA3XHU3QjdFXHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gZmlsZVRhZyhwYXRoKSB7XG4gIGNvbnN0IHJlbCA9IFN0cmluZyhwYXRoIHx8ICcnKS5yZXBsYWNlKC9cXFxcL2csICcvJykucmVwbGFjZSgvXlxcLlxcLy8sICcnKVxuICByZXR1cm4gcmVsID8gYDxmaWxlPiR7cmVsfTwvZmlsZT5gIDogJydcbn1cblxuLyoqXG4gKiBcdTc1M0JcdTY3N0ZcdTkwMDlcdTUzM0EgLT4gXHU4ODRDXHU1M0Y3XHU4MzAzXHU1NkY0XHU0RTBFXHU2QjYzXHU2NTg3XHVGRjFCXHU2ODA3XHU3QjdFXHU2NTg3XHU2NzJDXHU1NDhDIGNoaXAgXHU2ODA3XHU5ODk4XHU1MTcxXHU3NTI4XHU4RkQ5XHU1OTU3XHU4QkExXHU3Qjk3XHUzMDAyXG4gKiBAcmV0dXJucyBcdTkwMDlcdTUzM0FcdTY1RTBcdTY1NDhcdUZGMDhcdTY1RTBcdTZCNjNcdTY1ODdcdTYyMTZcdTY1RTBcdTY4MDdcdTdCN0VcdTk4NzVcdUZGMDlcdTY1RjZcdTRFM0EgbnVsbFx1MzAwMlxuICovXG5mdW5jdGlvbiBzZWxlY3Rpb25JbmZvKHRhYiwgdGV4dCwgc3RhcnQsIGVuZCkge1xuICBjb25zdCBib2R5ID0gU3RyaW5nKHRleHQgfHwgJycpLnJlcGxhY2UoL1xccyskLywgJycpXG4gIGlmICghYm9keSB8fCAhdGFiKSByZXR1cm4gbnVsbFxuICBjb25zdCBmcm9tT2ZmID0gTWF0aC5taW4oTnVtYmVyKHN0YXJ0KSB8fCAwLCBOdW1iZXIoZW5kKSB8fCAwKVxuICBjb25zdCBiZWZvcmUgPSBTdHJpbmcodGFiLmNvbnRlbnQgfHwgJycpLnNsaWNlKDAsIGZyb21PZmYpXG4gIGNvbnN0IGZyb20gPSAoYmVmb3JlLm1hdGNoKC9cXG4vZyk/Lmxlbmd0aCA/PyAwKSArIDFcbiAgY29uc3QgdG8gPSBmcm9tICsgKGJvZHkubWF0Y2goL1xcbi9nKT8ubGVuZ3RoID8/IDApXG4gIHJldHVybiB7XG4gICAgYm9keSxcbiAgICBsaW5lczogZnJvbSA9PT0gdG8gPyBgTCR7ZnJvbX1gIDogYEwke2Zyb219LUwke3RvfWAsXG4gICAgcGF0aDogU3RyaW5nKHRhYi5wYXRoIHx8ICcnKS5yZXBsYWNlKC9cIi9nLCAnJyksXG4gIH1cbn1cblxuLyoqIFx1NkEyMVx1NTc4Qlx1NEZBN1x1NzcwQlx1NTIzMFx1NzY4NFx1OTAwOVx1NTMzQVx1NjgwN1x1N0I3RVx1NjU4N1x1NjcyQ1x1MzAwMiAqL1xuZnVuY3Rpb24gc2VsZWN0aW9uVGFnKGluZm8pIHtcbiAgcmV0dXJuIGA8c2VsIGZpbGU9XCIke2luZm8ucGF0aH1cIiBsaW5lcz1cIiR7aW5mby5saW5lc31cIj5cXG4ke2luZm8uYm9keX1cXG48L3NlbD5gXG59XG5cbi8qKiBcdTYyOEFcdTgzNDlcdTdBM0ZcdTkxQ0NcdTc2ODQgPGZpbGU+LzxzZWw+IFx1NjgwN1x1N0I3RVx1ODlFM1x1Njc5MFx1NjIxMCBjaGlwIFx1NjNDRlx1OEZGMFx1RkYwOGRvY2sgXHU0RTBFXHU1QkY5XHU4QkREXHU2QzE0XHU2Q0UxXHU1MTcxXHU3NTI4XHVGRjA5XHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gcGFyc2VNZW50aW9ucyhkcmFmdCkge1xuICBjb25zdCB0ZXh0ID0gU3RyaW5nKGRyYWZ0IHx8ICcnKVxuICBjb25zdCBmb3VuZCA9IFtdXG4gIGNvbnN0IHNlZW4gPSBuZXcgU2V0KClcbiAgY29uc3QgZmlsZVJlID0gLzxmaWxlPihbXjxdKyk8XFwvZmlsZT4vZ1xuICBsZXQgbWF0Y2hcbiAgd2hpbGUgKChtYXRjaCA9IGZpbGVSZS5leGVjKHRleHQpKSAhPT0gbnVsbCkge1xuICAgIGNvbnN0IHBhdGggPSBtYXRjaFsxXS50cmltKClcbiAgICBpZiAoIXBhdGggfHwgc2Vlbi5oYXMoYGZpbGU6JHtwYXRofWApKSBjb250aW51ZVxuICAgIHNlZW4uYWRkKGBmaWxlOiR7cGF0aH1gKVxuICAgIGZvdW5kLnB1c2goe1xuICAgICAga2luZDogJ2ZpbGUnLFxuICAgICAgaWQ6IGBmaWxlOiR7cGF0aH1gLFxuICAgICAgcGF0aCxcbiAgICAgIG5hbWU6IHBhdGguc3BsaXQoJy8nKS5maWx0ZXIoQm9vbGVhbikucG9wKCkgfHwgcGF0aCxcbiAgICAgIHByZXZpZXc6IHBhdGgsXG4gICAgICBzdGFydDogbWF0Y2guaW5kZXgsXG4gICAgICBlbmQ6IG1hdGNoLmluZGV4ICsgbWF0Y2hbMF0ubGVuZ3RoLFxuICAgIH0pXG4gIH1cbiAgY29uc3Qgc2VsUmUgPSAvPHNlbFxccytmaWxlPVwiKFteXCJdKilcIlxccytsaW5lcz1cIihbXlwiXSopXCI+KFtcXHNcXFNdKj8pPFxcL3NlbD4vZ1xuICB3aGlsZSAoKG1hdGNoID0gc2VsUmUuZXhlYyh0ZXh0KSkgIT09IG51bGwpIHtcbiAgICBjb25zdCBwYXRoID0gbWF0Y2hbMV1cbiAgICBjb25zdCBsaW5lcyA9IG1hdGNoWzJdXG4gICAgY29uc3QgYm9keSA9IFN0cmluZyhtYXRjaFszXSB8fCAnJykucmVwbGFjZSgvXlxcbi8sICcnKS5yZXBsYWNlKC9cXG4kLywgJycpXG4gICAgZm91bmQucHVzaCh7XG4gICAgICBraW5kOiAncXVvdGUnLFxuICAgICAgaWQ6IGBzZWw6JHtwYXRofToke2xpbmVzfToke21hdGNoLmluZGV4fWAsXG4gICAgICBwYXRoLFxuICAgICAgbmFtZTogcGF0aC5zcGxpdCgnLycpLmZpbHRlcihCb29sZWFuKS5wb3AoKSB8fCBwYXRoLFxuICAgICAgbGluZXMsXG4gICAgICBwcmV2aWV3OiBib2R5LFxuICAgICAgc3RhcnQ6IG1hdGNoLmluZGV4LFxuICAgICAgZW5kOiBtYXRjaC5pbmRleCArIG1hdGNoWzBdLmxlbmd0aCxcbiAgICB9KVxuICB9XG4gIGNvbnN0IGF0UmUgPSAvKF58XFxzKUAoW15cXHNAPF0rKS9nXG4gIHdoaWxlICgobWF0Y2ggPSBhdFJlLmV4ZWModGV4dCkpICE9PSBudWxsKSB7XG4gICAgY29uc3QgcGF0aCA9IG1hdGNoWzJdXG4gICAgaWYgKCFwYXRoIHx8IHNlZW4uaGFzKGBmaWxlOiR7cGF0aH1gKSkgY29udGludWVcbiAgICBzZWVuLmFkZChgZmlsZToke3BhdGh9YClcbiAgICBmb3VuZC5wdXNoKHtcbiAgICAgIGtpbmQ6ICdmaWxlJyxcbiAgICAgIGlkOiBgZmlsZToke3BhdGh9YCxcbiAgICAgIHBhdGgsXG4gICAgICBuYW1lOiBwYXRoLnNwbGl0KCcvJykuZmlsdGVyKEJvb2xlYW4pLnBvcCgpIHx8IHBhdGgsXG4gICAgICBwcmV2aWV3OiBwYXRoLFxuICAgICAgc3RhcnQ6IG1hdGNoLmluZGV4ICsgKG1hdGNoWzFdPy5sZW5ndGggPz8gMCksXG4gICAgICBlbmQ6IG1hdGNoLmluZGV4ICsgbWF0Y2hbMF0ubGVuZ3RoLFxuICAgIH0pXG4gIH1cbiAgcmV0dXJuIGZvdW5kXG59XG5cbi8qKlxuICogXHU2NUU3XHU3MjQ4XHU3RUFGIHRleHRhcmVhIFx1OEY5M1x1NTE2NVx1Njg0Nlx1NzY4NFx1NjNBMlx1NkQ0Qlx1RkYwQ1x1NTNFQVx1N0VEOVx1ODFFQVx1NUI5QVx1NEU0OSBAIFx1ODNEQ1x1NTM1NVx1RkYwOG1lbnRpb24tbWVudS50c1x1RkYwOVx1NzUyOFx1MzAwMlxuICogXHU3M0IwXHU1NzI4XHU4RkQ5XHU2NzYxXHU4REVGXHU1Rjg0XHU2MkZGXHU0RTBEXHU1MjMwXHU1MTQzXHU3RDIwXHVGRjBDQCBcdTgzRENcdTUzNTVcdTk3MDBcdTg5ODFcdTY1MzlcdTc1MjggaW5wdXQuY2FwdHVyZUluc2VydGlvbiBcdThGQzFcdTc5RkJcdTMwMDJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbXBvc2VyVGV4dGFyZWEoKSB7XG4gIHJldHVybiBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdbZGF0YS1jb21wb3Nlci1jYXJkXSB0ZXh0YXJlYScpXG4gICAgfHwgZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtY29tcG9zZXItc2VhdF0gdGV4dGFyZWEnKVxufVxuXG4vKiogXHU4RjkzXHU1MTY1XHU2ODQ2XHU1MzYxXHU3MjQ3XHU1MTQzXHU3RDIwXHVGRjA4XHU2NUU3XHU3MjQ4IEAgXHU4M0RDXHU1MzU1XHU1QjlBXHU0RjREXHUzMDAxXHU2MkQ2XHU2NTNFXHU5QUQ4XHU0RUFFXHU3NTI4XHVGRjA5XHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gY29tcG9zZXJDYXJkKCkge1xuICByZXR1cm4gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtY29tcG9zZXItY2FyZF0nKVxuICAgIHx8IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLWNvbXBvc2VyLXNlYXRdJylcbn1cblxuLyoqXG4gKiBcdThCRkJcdTVGNTNcdTUyNERcdTgzNDlcdTdBM0ZcdTMwMDJcbiAqIEByZXR1cm5zIFx1OEQ3MFx1OEY5M1x1NTE2NVx1Njg2NVx1NzY4NCBpbnB1dC5kcmFmdCBcdTVGRUJcdTcxNjdcdUZGMUJcdTY3MkFcdTdFRDFcdTVCOUFcdTY1RjZcdTdBN0FcdTRFMzJcdTMwMDJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlYWREcmFmdCgpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gU3RyaW5nKGFjdGl2ZUJyaWRnZSgpPy5yZWFkRHJhZnQ/LigpID8/ICcnKVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gJydcbiAgfVxufVxuXG4vKiogXHU4QkZCXHU1RjUzXHU1MjREXHU4MzQ5XHU3QTNGXHU5MUNDXHU3Njg0IGNoaXAgXHU1MzNBXHU5NUY0XHVGRjA4YGlucHV0Lm9jY3VycmVuY2VzYFx1RkYwOVx1RkYwQ1x1NzUyOFx1Njc2NVx1OEJBNFx1NTFGQVx1MzAwQ1x1NURGMlx1N0VDRlx1NjYyRiBjaGlwXHUzMDBEXHU3Njg0XHU1RjE1XHU3NTI4XHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gcmVhZE9jY3VycmVuY2VzKCkge1xuICB0cnkge1xuICAgIGNvbnN0IGxpc3QgPSBhY3RpdmVCcmlkZ2UoKT8ucmVhZE9jY3VycmVuY2VzPy4oKVxuICAgIHJldHVybiBBcnJheS5pc0FycmF5KGxpc3QpID8gbGlzdCA6IFtdXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBbXVxuICB9XG59XG5cbi8qKiBcdTgzNDlcdTdBM0ZcdTkxQ0NcdThGRDhcdTZDQTFcdTg4QUIgY2hpcCBcdTg5ODZcdTc2RDZcdTc2ODRcdTY4MDdcdTdCN0VcdUZGMDhcdTRGMUFcdThCRERcdTUyMDdcdTU2REVcdTY3NjVcdTU0MEVcdTg4QUJcdTYyQ0RcdTVFNzNcdTc2ODRcdTkwQTNcdTYyNzlcdUZGMDlcdTMwMDIgKi9cbmZ1bmN0aW9uIGZsYXRUYWdzKGRyYWZ0KSB7XG4gIGNvbnN0IG9jY3VycmVuY2VzID0gcmVhZE9jY3VycmVuY2VzKClcbiAgcmV0dXJuIHBhcnNlTWVudGlvbnMoZHJhZnQpLmZpbHRlcigobWFyaykgPT4gIW9jY3VycmVuY2VzLnNvbWUoKG9jYykgPT4gKFxuICAgIG1hcmsuc3RhcnQgPCBvY2Mub2Zmc2V0ICsgb2NjLmxlbmd0aCAmJiBvY2Mub2Zmc2V0IDwgbWFyay5lbmRcbiAgKSkpXG59XG5cbi8qKiBcdTY1NzRcdTRFMzJcdTY2RkZcdTYzNjJcdTgzNDlcdTdBM0ZcdUZGMDhcdTU1MkZcdTRFMDBcdTUxOTlcdTUxNjVcdTUzRTNcdUZGMDlcdUZGMUJcdThGOTNcdTUxNjVcdTY4NjVcdTZDQTFcdTdFRDFcdTVCOUFcdTY1RjZcdTRFMERcdTUxOTlcdTVFNzZcdThGRDRcdTU2REUgZmFsc2VcdTMwMDIgKi9cbmZ1bmN0aW9uIHdyaXRlRHJhZnQobmV4dCkge1xuICBjb25zdCB0ZXh0ID0gU3RyaW5nKG5leHQgfHwgJycpXG4gIGNvbnN0IGN1cnJlbnQgPSBhY3RpdmVCcmlkZ2UoKVxuICBpZiAodHlwZW9mIGN1cnJlbnQ/LnNldERyYWZ0ICE9PSAnZnVuY3Rpb24nKSByZXR1cm4gZmFsc2VcbiAgY3VycmVudC5zZXREcmFmdCh0ZXh0KVxuICByZXR1cm4gdHJ1ZVxufVxuXG4vKiogXHU2MkZDXHU2M0E1XHU0RTI0XHU2QkI1XHU4MzQ5XHU3QTNGXHVGRjBDXHU5MDdGXHU1MTREXHU2ODA3XHU3QjdFXHU0RTBFXHU2QjYzXHU2NTg3XHU3Qzk4XHU1NzI4XHU0RTAwXHU4RDc3XHUzMDAyICovXG5mdW5jdGlvbiBqb2luRHJhZnQoY3VycmVudCwgcGllY2UpIHtcbiAgY29uc3QgdGV4dCA9IFN0cmluZyhjdXJyZW50IHx8ICcnKVxuICBjb25zdCBhZGQgPSBTdHJpbmcocGllY2UgfHwgJycpXG4gIGlmICghYWRkKSByZXR1cm4gdGV4dFxuICBpZiAoIXRleHQpIHJldHVybiBhZGRcbiAgY29uc3QgZ2FwID0gL1xccyQvLnRlc3QodGV4dCkgPyAnJyA6IChhZGQuc3RhcnRzV2l0aCgnXFxuJykgPyAnJyA6ICcgJylcbiAgcmV0dXJuIGAke3RleHR9JHtnYXB9JHthZGR9YFxufVxuXG4vKiogXHU1RjUzXHU1MjREXHU0RjFBXHU4QkREXHU0RjVDXHU3NTI4XHU1N0RGXHU3Njg0IGN0eFx1RkYwOFx1NkQzRVx1NTNEMSBjaGlwIFx1NjNEMlx1NTE2NVx1NEU4Qlx1NEVGNlx1ODk4MVx1NzUyOFx1RkYwOVx1MzAwMiAqL1xuZnVuY3Rpb24gY3VycmVudFNlc3Npb25DdHgoKSB7XG4gIGNvbnN0IGlkID0gYWN0aXZlQnJpZGdlKCk/LnNlc3Npb25JZFxuICBpZiAoIWlkKSByZXR1cm4gdW5kZWZpbmVkXG4gIHJldHVybiBwbHVnaW5DdHg/LmdldD8uKCdzZXNzaW9ucycpPy5zY29wZT8uKGlkKVxufVxuXG4vKiogXHU1RjE1XHU3NTI4XHU2M0NGXHU4RkYwIC0+IFx1NzY3Qlx1OEJCMFx1ODg2OFx1OEJCMFx1NUY1NVx1RkYwOFx1NjBBQ1x1NTA1Q1x1OTg4NFx1ODlDOFx1NEUwRVx1NzBCOVx1NTFGQlx1NUI5QVx1NEY0RFx1NzUyOFx1RkYwOVx1MzAwMiAqL1xuZnVuY3Rpb24gcmVmZXJlbmNlTWV0YShyZWZlcmVuY2UsIHRhZykge1xuICByZXR1cm4ge1xuICAgIGtpbmQ6IFN0cmluZyhyZWZlcmVuY2Uua2luZCB8fCAnZmlsZScpLFxuICAgIGxhYmVsOiBTdHJpbmcocmVmZXJlbmNlLmxhYmVsIHx8IHRhZyksXG4gICAgcGF0aDogU3RyaW5nKHJlZmVyZW5jZS5wYXRoIHx8ICcnKSxcbiAgICBsaW5lczogU3RyaW5nKHJlZmVyZW5jZS5saW5lcyB8fCAnJyksXG4gICAgcHJldmlldzogU3RyaW5nKHJlZmVyZW5jZS5wcmV2aWV3IHx8ICcnKSxcbiAgICBhYnM6IFN0cmluZyhyZWZlcmVuY2UuYWJzIHx8ICcnKSxcbiAgfVxufVxuXG4vKiogXHU2RDNFXHU1M0QxXHU0RTAwXHU2QjIxIGNoaXAgXHU2M0QyXHU1MTY1XHVGRjA4c3BhbiBcdTRFMEVcdTc2N0JcdThCQjBcdTc1MzFcdThDMDNcdTc1MjhcdTY1QjlcdTUxQzZcdTU5MDdcdUZGMDlcdTMwMDIgKi9cbmZ1bmN0aW9uIGRpc3BhdGNoQ2hpcChzZXNzaW9uQ3R4LCBzcGFuLCByZWYsIHJlZmVyZW5jZSwgdGFnKSB7XG4gIHJldHVybiBzZXNzaW9uQ3R4LmJhaWwoc2Vzc2lvbkN0eCwgJ3NsYXNoL2lucHV0LWluc2VydC1yZWZlcmVuY2UnLCB7XG4gICAgcmVmZXJlbmNlOiB7XG4gICAgICBzb3VyY2U6IENISVBfU09VUkNFLFxuICAgICAgcmVmLFxuICAgICAgbGFiZWw6IFN0cmluZyhyZWZlcmVuY2UubGFiZWwgfHwgdGFnKSxcbiAgICAgIGFwcGVhcmFuY2U6IHJlZmVyZW5jZS5hcHBlYXJhbmNlIHx8ICdmaWxlJyxcbiAgICAgIGNsaXBib2FyZFRleHQ6IHRhZyxcbiAgICB9LFxuICAgIHNwYW4sXG4gIH0pID09PSB0cnVlXG59XG5cbi8qKlxuICogXHU0RjVDXHU0RTNBXHU3NzFGIGNoaXAgXHU2M0QyXHU1MTY1XHU0RTAwXHU2NzYxXHU1RjE1XHU3NTI4XHUzMDAyXG4gKiBjaGlwIFx1NTNFQVx1NTM2MFx1NEUwMFx1NEUyQVx1ODI4Mlx1NzBCOVx1RkYwQ1x1N0YxNlx1OEY5MVx1NTY2OFx1OTFDQ1x1NEUwRFx1NTE4RFx1NTFGQVx1NzNCMCA8ZmlsZT4vPHNlbD4gXHU1MzlGXHU2NTg3XHVGRjFCXHU2M0QwXHU0RUE0XHU2NUY2XHU3NTMxIGNvZGVjIFx1OEZEOFx1NTM5Rlx1NjgwN1x1N0I3RVx1MzAwMlxuICogQHJldHVybnMgXHU4RjkzXHU1MTY1XHU2ODQ2XHU2NjJGXHU1NDI2XHU3NzFGXHU3Njg0XHU2M0QyXHU1MTY1XHU0RTg2IGNoaXBcdTMwMDJcbiAqL1xuZnVuY3Rpb24gaW5zZXJ0UmVmZXJlbmNlQ2hpcChyZWZlcmVuY2UpIHtcbiAgY29uc3QgdGFnID0gU3RyaW5nKHJlZmVyZW5jZT8udGFnIHx8ICcnKVxuICBpZiAoIXRhZykgcmV0dXJuIGZhbHNlXG4gIC8vIFx1NkNBMVx1NjcwOVx1NUU4Rlx1NTIxN1x1NTMxNlx1Njc2NVx1NkU5MFx1NjVGNlx1NjNEMiBjaGlwIFx1NEYxQVx1OEJBOVx1NjNEMFx1NEVBNFx1ODhBQiBEU0ggXHU2MkQyXHU3RUREXHVGRjBDXHU1QjgxXHU1M0VGXHU5MDAwXHU1NkRFXHU2NTg3XHU2NzJDXHU2ODA3XHU3QjdFXG4gIGlmICghaXNSZWZlcmVuY2VTb3VyY2VSZWFkeSgpKSByZXR1cm4gZmFsc2VcbiAgY29uc3Qgc2Vzc2lvbkN0eCA9IGN1cnJlbnRTZXNzaW9uQ3R4KClcbiAgY29uc3QgY3VycmVudCA9IGFjdGl2ZUJyaWRnZSgpXG4gIGlmICghc2Vzc2lvbkN0eD8uYmFpbCB8fCB0eXBlb2YgY3VycmVudD8uY2FwdHVyZUluc2VydGlvbiAhPT0gJ2Z1bmN0aW9uJykgcmV0dXJuIGZhbHNlXG4gIGxldCBzcGFuXG4gIHRyeSB7XG4gICAgc3BhbiA9IGN1cnJlbnQuY2FwdHVyZUluc2VydGlvbigpXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZVxuICB9XG4gIGlmICghc3BhbikgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IHJlZiA9IHJlbWVtYmVyUmVmZXJlbmNlKHRhZywgcmVmZXJlbmNlTWV0YShyZWZlcmVuY2UsIHRhZykpXG4gIGlmICghcmVmKSByZXR1cm4gZmFsc2VcbiAgdHJ5IHtcbiAgICByZXR1cm4gZGlzcGF0Y2hDaGlwKHNlc3Npb25DdHgsIHNwYW4sIHJlZiwgcmVmZXJlbmNlLCB0YWcpXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZVxuICB9XG59XG5cbi8qKlxuICogXHU2M0QyXHU1MTY1XHU0RTAwXHU2NzYxXHU1RjE1XHU3NTI4XHVGRjFBXHU1MTQ4XHU4QkQ1IGNoaXBcdUZGMENcdTU5MzFcdThEMjVcdTkwMDBcdTU2REVcdTdFQUZcdTY1ODdcdTY3MkNcdTY4MDdcdTdCN0VcdTMwMDJcbiAqIEBwYXJhbSByZWZlcmVuY2UgYHsgbGFiZWwsIHRhZywgYXBwZWFyYW5jZSwga2luZCwgcGF0aCwgbGluZXMsIHByZXZpZXcsIGFicyB9YFx1MzAwMlxuICogQHJldHVybnMgXHU2NjJGXHU1NDI2XHU1MTk5XHU1MTY1XHU2MjEwXHU1MjlGXHUzMDAyXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpbnNlcnRDb21wb3NlclJlZmVyZW5jZShyZWZlcmVuY2UpIHtcbiAgY29uc3QgdGFnID0gU3RyaW5nKHJlZmVyZW5jZT8udGFnIHx8ICcnKVxuICBpZiAoIXRhZykgcmV0dXJuIGZhbHNlXG4gIGlmIChpbnNlcnRSZWZlcmVuY2VDaGlwKHJlZmVyZW5jZSkpIHJldHVybiB0cnVlXG4gIHJldHVybiBpbnNlcnRDb21wb3NlclRleHQodGFnLmVuZHNXaXRoKCdcXG4nKSA/IHRhZyA6IGAke3RhZ30gYClcbn1cblxuLyoqIFx1OEZGRFx1NTJBMFx1NEUwMFx1NkJCNVx1N0VBRlx1NjU4N1x1NjcyQ1x1NTIzMFx1ODM0OVx1N0EzRlx1NjcyQlx1NUMzRVx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGluc2VydENvbXBvc2VyVGV4dChwaWVjZSkge1xuICBjb25zdCBhZGQgPSBTdHJpbmcocGllY2UgfHwgJycpXG4gIGlmICghYWRkKSByZXR1cm4gZmFsc2VcbiAgcmV0dXJuIHdyaXRlRHJhZnQoam9pbkRyYWZ0KHJlYWREcmFmdCgpLCBhZGQuZW5kc1dpdGgoJ1xcbicpID8gYWRkIDogYCR7YWRkfSBgKSlcbn1cblxuLyoqIFx1NjNEMlx1NTE2NVx1NEUwMFx1NEUyQVx1NjU4N1x1NEVGNi9cdTc2RUVcdTVGNTVcdTVGMTVcdTc1MjhcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBpbnNlcnRGaWxlTWVudGlvbihwYXRoKSB7XG4gIGNvbnN0IHRhZyA9IGZpbGVUYWcocGF0aClcbiAgaWYgKCF0YWcpIHJldHVybiBmYWxzZVxuICBjb25zdCByZWwgPSBTdHJpbmcocGF0aCB8fCAnJykucmVwbGFjZSgvXFxcXC9nLCAnLycpLnJlcGxhY2UoL1xcLyQvLCAnJylcbiAgY29uc3QgbmFtZSA9IHJlbC5zcGxpdCgnLycpLmZpbHRlcihCb29sZWFuKS5wb3AoKSB8fCByZWxcbiAgY29uc3QgaXNEaXJlY3RvcnkgPSBTdHJpbmcocGF0aCB8fCAnJykucmVwbGFjZSgvXFxcXC9nLCAnLycpLmVuZHNXaXRoKCcvJylcbiAgcmV0dXJuIGluc2VydENvbXBvc2VyUmVmZXJlbmNlKHtcbiAgICBraW5kOiAnZmlsZScsXG4gICAgbGFiZWw6IGlzRGlyZWN0b3J5ID8gYCR7bmFtZX0vYCA6IG5hbWUsXG4gICAgdGFnLFxuICAgIHBhdGg6IHJlbCxcbiAgICBwcmV2aWV3OiByZWwsXG4gICAgYXBwZWFyYW5jZTogaXNEaXJlY3RvcnkgPyAnZm9sZGVyJyA6ICdmaWxlJyxcbiAgfSlcbn1cblxuLyoqXG4gKiBcdTYyOEFcdTgzNDlcdTdBM0ZcdTkxQ0NcdTg4QUJcdTYyQ0RcdTVFNzNcdTYyMTBcdTY1ODdcdTY3MkNcdTc2ODRcdTVGMTVcdTc1MjhcdTkxQ0RcdTY1QjBcdTUzRDhcdTU2REUgY2hpcFx1MzAwMlxuICpcbiAqIFx1NEYxQVx1OEJERFx1NTIwN1x1OEQ3MFx1NTE4RFx1NTIwN1x1NTZERVx1Njc2NVx1NjVGNlx1RkYwQ0RTSCBcdTc1MjhcdTgzNDlcdTdBM0ZcdTYyOTVcdTVGNzFcdUZGMDhjaGlwIFx1NURGMlx1NjYyRlx1NjU4N1x1NjcyQ1x1RkYwOVx1OTFDRFx1NjVCMCBzZXREcmFmdFx1RkYwQ2NoaXAgXHU1QzMxXHU2Q0ExXHU0RTg2XHVGRjFCXG4gKiBcdThGRDlcdTkxQ0NcdTYyOEFcdTZCQ0ZcdTRFMkFcdTY4MDdcdTdCN0VcdTUzM0FcdTk1RjRcdTYzNjJcdTU2REUgY2hpcFx1MzAwMlx1NEVDRVx1NTNGM1x1NUY4MFx1NURFNlx1NjZGRlx1NjM2Mlx1RkYxQVx1NTNGM1x1NEZBN1x1NzY4NFx1NjUzOVx1NTJBOFx1NEUwRFx1NUY3MVx1NTRDRFx1NURFNlx1NEZBN1x1NTA0Rlx1NzlGQlx1MzAwMlxuICogXHU1M0VBXHU1NzI4XHUzMDBDXHU2NTc0XHU0RUZEXHU4MzQ5XHU3QTNGXHU2Q0ExXHU2NzA5IGNoaXBcdTMwMERcdTY1RjZcdTUwNUFcdUZGMENcdTZCNjRcdTY1RjZcdTY4QzBcdTZENEJcdTU3NTBcdTY4MDdcdTRFMEVcdTY1ODdcdTY3MkNcdTU3NTBcdTY4MDdcdTRFMDBcdTgxRjRcdUZGMENcdTUwNEZcdTc5RkJcdTYyNERcdTUzRUZcdTk3NjBcdTMwMDJcbiAqIEByZXR1cm5zIFx1NjYyRlx1NTQyNlx1NjM2Mlx1NTZERVx1NEU4Nlx1ODFGM1x1NUMxMVx1NEUwMFx1Njc2MVx1MzAwMlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVjaGlwQ29tcG9zZXJUYWdzKCkge1xuICBpZiAoIWlzUmVmZXJlbmNlU291cmNlUmVhZHkoKSkgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IHNlc3Npb25DdHggPSBjdXJyZW50U2Vzc2lvbkN0eCgpXG4gIGNvbnN0IGN1cnJlbnQgPSBhY3RpdmVCcmlkZ2UoKVxuICBpZiAoIXNlc3Npb25DdHg/LmJhaWwgfHwgdHlwZW9mIGN1cnJlbnQ/LmNhcHR1cmVJbnNlcnRpb24gIT09ICdmdW5jdGlvbicpIHJldHVybiBmYWxzZVxuICBjb25zdCBkcmFmdCA9IHJlYWREcmFmdCgpXG4gIGlmICghZHJhZnQuaW5jbHVkZXMoJzwnKSB8fCByZWFkT2NjdXJyZW5jZXMoKS5sZW5ndGggPiAwKSByZXR1cm4gZmFsc2VcbiAgY29uc3QgbWFya3MgPSBmbGF0VGFncyhkcmFmdClcbiAgaWYgKCFtYXJrcy5sZW5ndGgpIHJldHVybiBmYWxzZVxuICBsZXQgYXBwbGllZCA9IDBcbiAgZm9yIChsZXQgaW5kZXggPSBtYXJrcy5sZW5ndGggLSAxOyBpbmRleCA+PSAwOyBpbmRleCAtPSAxKSB7XG4gICAgY29uc3QgbWFyayA9IG1hcmtzW2luZGV4XVxuICAgIGNvbnN0IHRhZyA9IGRyYWZ0LnNsaWNlKG1hcmsuc3RhcnQsIG1hcmsuZW5kKVxuICAgIGlmICghdGFnKSBjb250aW51ZVxuICAgIGxldCByZXZcbiAgICB0cnkge1xuICAgICAgcmV2ID0gY3VycmVudC5jYXB0dXJlSW5zZXJ0aW9uKCk/LmRyYWZ0UmV2XG4gICAgfSBjYXRjaCB7XG4gICAgICBicmVha1xuICAgIH1cbiAgICBpZiAodHlwZW9mIHJldiAhPT0gJ251bWJlcicpIGJyZWFrXG4gICAgY29uc3QgcmVmZXJlbmNlID0gbWFya1JlZmVyZW5jZShtYXJrLCB0YWcpXG4gICAgY29uc3QgcmVmID0gcmVtZW1iZXJSZWZlcmVuY2UodGFnLCByZWZlcmVuY2VNZXRhKHJlZmVyZW5jZSwgdGFnKSlcbiAgICBpZiAoIXJlZikgYnJlYWtcbiAgICBsZXQgb2sgPSBmYWxzZVxuICAgIHRyeSB7XG4gICAgICBvayA9IGRpc3BhdGNoQ2hpcChzZXNzaW9uQ3R4LCB7IHN0YXJ0OiBtYXJrLnN0YXJ0LCBlbmQ6IG1hcmsuZW5kLCBkcmFmdFJldjogcmV2IH0sIHJlZiwgcmVmZXJlbmNlLCB0YWcpXG4gICAgfSBjYXRjaCB7XG4gICAgICBvayA9IGZhbHNlXG4gICAgfVxuICAgIGlmICghb2spIGJyZWFrXG4gICAgYXBwbGllZCArPSAxXG4gIH1cbiAgcmV0dXJuIGFwcGxpZWQgPiAwXG59XG5cbi8qKiBcdTgzNDlcdTdBM0ZcdTkxQ0NcdTg4QUJcdTYyQ0RcdTVFNzNcdTc2ODRcdTY4MDdcdTdCN0VcdTUzM0FcdTk1RjQgLT4gXHU1RjE1XHU3NTI4XHU2M0NGXHU4RkYwXHVGRjA4XHU5ODg0XHU4OUM4L1x1NUI5QVx1NEY0RFx1OTcwMFx1ODk4MVx1NzY4NFx1Njc2NVx1NkU5MFx1NEZFMVx1NjA2Rlx1RkYwOVx1MzAwMiAqL1xuZnVuY3Rpb24gbWFya1JlZmVyZW5jZShtYXJrLCB0YWcpIHtcbiAgaWYgKG1hcmsua2luZCA9PT0gJ3F1b3RlJykge1xuICAgIGNvbnN0IHJlcGx5ID0gbWFyay5wYXRoID09PSBSRVBMWV9PUklHSU5cbiAgICBjb25zdCBuYW1lID0gcmVwbHkgPyBSRVBMWV9PUklHSU4gOiAobWFyay5uYW1lIHx8IG1hcmsucGF0aClcbiAgICByZXR1cm4ge1xuICAgICAga2luZDogcmVwbHkgPyAncmVwbHknIDogJ2NhbnZhcycsXG4gICAgICBsYWJlbDogYCR7bmFtZX0gJHttYXJrLmxpbmVzfWAudHJpbSgpLFxuICAgICAgcGF0aDogbWFyay5wYXRoLFxuICAgICAgbGluZXM6IG1hcmsubGluZXMsXG4gICAgICBwcmV2aWV3OiBtYXJrLnByZXZpZXcsXG4gICAgICB0YWcsXG4gICAgICBhcHBlYXJhbmNlOiAnZmlsZScsXG4gICAgfVxuICB9XG4gIGNvbnN0IGlzRGlyZWN0b3J5ID0gU3RyaW5nKG1hcmsucGF0aCB8fCAnJykuZW5kc1dpdGgoJy8nKVxuICByZXR1cm4ge1xuICAgIGtpbmQ6ICdmaWxlJyxcbiAgICBsYWJlbDogbWFyay5uYW1lID8gKGlzRGlyZWN0b3J5ID8gYCR7bWFyay5uYW1lfS9gIDogbWFyay5uYW1lKSA6IG1hcmsucGF0aCxcbiAgICBwYXRoOiBtYXJrLnBhdGgsXG4gICAgcHJldmlldzogbWFyay5wYXRoLFxuICAgIHRhZyxcbiAgICBhcHBlYXJhbmNlOiBpc0RpcmVjdG9yeSA/ICdmb2xkZXInIDogJ2ZpbGUnLFxuICB9XG59XG5cbi8qKiBcdTY4QzBcdTZENEJcdTUxNDlcdTY4MDdcdTUyNERcdTVDMUFcdTY3MkFcdTk1RURcdTU0MDhcdTc2ODQgQFx1NjdFNVx1OEJFMlx1RkYwOFx1N0E3QVx1NzY3RFx1NjIxNlx1ODg0Q1x1OTk5Nlx1NTQwRVx1NzY4NCBAXHVGRjA5XHUzMDAyXHU2NUU3XHU3MjQ4IEAgXHU4M0RDXHU1MzU1XHU3NTI4XHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gZGV0ZWN0QXRRdWVyeSh0ZXh0LCBjYXJldCkge1xuICBjb25zdCBiZWZvcmUgPSBTdHJpbmcodGV4dCB8fCAnJykuc2xpY2UoMCwgTWF0aC5tYXgoMCwgY2FyZXQgPz8gMCkpXG4gIGNvbnN0IG1hdGNoID0gYmVmb3JlLm1hdGNoKC8oXnxbXFxzXFxuXSlAKFteXFxzQDxdKikkLylcbiAgaWYgKCFtYXRjaCB8fCBtYXRjaC5pbmRleCA9PSBudWxsKSByZXR1cm4gbnVsbFxuICBjb25zdCBwcmVmaXggPSBtYXRjaFsxXSB8fCAnJ1xuICBjb25zdCBzdGFydCA9IG1hdGNoLmluZGV4ICsgcHJlZml4Lmxlbmd0aFxuICByZXR1cm4geyBzdGFydCwgcXVlcnk6IG1hdGNoWzJdIHx8ICcnLCBlbmQ6IGNhcmV0ID8/IGJlZm9yZS5sZW5ndGggfVxufVxuXG4vKiogXHU3NTI4XHU2NTg3XHU0RUY2XHU2ODA3XHU3QjdFXHU2NkZGXHU2MzYyXHU1RjUzXHU1MjREIEBcdTY3RTVcdThCRTJcdUZGMENcdTkwN0ZcdTUxNERcdTUxOERcdThGRkRcdTUyQTBcdTRFMDBcdTRFRkRcdThERUZcdTVGODRcdTMwMDJcdTY1RTdcdTcyNDggQCBcdTgzRENcdTUzNTVcdTc1MjhcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiByZXBsYWNlQXRRdWVyeVdpdGhGaWxlKHBhdGgpIHtcbiAgY29uc3QgdG9rZW4gPSBgJHtmaWxlVGFnKHBhdGgpfSBgXG4gIGlmICghdG9rZW4udHJpbSgpKSByZXR1cm4gZmFsc2VcbiAgY29uc3QgYXJlYSA9IGNvbXBvc2VyVGV4dGFyZWEoKVxuICBjb25zdCBjdXJyZW50ID0gcmVhZERyYWZ0KClcbiAgY29uc3QgY2FyZXQgPSBhcmVhPy5zZWxlY3Rpb25TdGFydCA/PyBjdXJyZW50Lmxlbmd0aFxuICBjb25zdCBmb3VuZCA9IGRldGVjdEF0UXVlcnkoY3VycmVudCwgY2FyZXQpXG4gIGlmICghZm91bmQpIHJldHVybiBpbnNlcnRGaWxlTWVudGlvbihwYXRoKVxuICB3cml0ZURyYWZ0KGAke2N1cnJlbnQuc2xpY2UoMCwgZm91bmQuc3RhcnQpfSR7dG9rZW59JHtjdXJyZW50LnNsaWNlKGZvdW5kLmVuZCl9YClcbiAgcmV0dXJuIHRydWVcbn1cblxuLyoqIFx1NjI4QVx1NzUzQlx1Njc3Rlx1NEVFM1x1NzgwMVx1NTMzQVx1OTAwOVx1NTMzQVx1NTE5OVx1NjIxMFx1NUYxNVx1NzUyOFx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGluc2VydFNlbGVjdGlvbk1lbnRpb24odGFiLCB0ZXh0LCBzdGFydCwgZW5kKSB7XG4gIGNvbnN0IGZyb20gPSBNYXRoLm1pbihOdW1iZXIoc3RhcnQpIHx8IDAsIE51bWJlcihlbmQpIHx8IDApXG4gIGNvbnN0IHRvID0gTWF0aC5tYXgoTnVtYmVyKHN0YXJ0KSB8fCAwLCBOdW1iZXIoZW5kKSB8fCAwKVxuICBjb25zdCBpbmZvID0gc2VsZWN0aW9uSW5mbyh0YWIsIHRleHQsIGZyb20sIHRvKVxuICBpZiAoIWluZm8pIHJldHVybiBmYWxzZVxuICBjb25zdCBuYW1lID0gaW5mby5wYXRoLnNwbGl0KCcvJykuZmlsdGVyKEJvb2xlYW4pLnBvcCgpIHx8ICdcdTkwMDlcdTRFMkQnXG4gIGNvbnN0IHJvb3QgPSBTdHJpbmcodGFiLnJvb3QgfHwgJycpLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5yZXBsYWNlKC9cXC8kLywgJycpXG4gIHJldHVybiBpbnNlcnRDb21wb3NlclJlZmVyZW5jZSh7XG4gICAga2luZDogJ2NhbnZhcycsXG4gICAgbGFiZWw6IGAke25hbWV9ICR7aW5mby5saW5lc31gLFxuICAgIHRhZzogc2VsZWN0aW9uVGFnKGluZm8pLFxuICAgIHBhdGg6IGluZm8ucGF0aCxcbiAgICBsaW5lczogaW5mby5saW5lcyxcbiAgICBwcmV2aWV3OiBpbmZvLmJvZHksXG4gICAgYWJzOiByb290ID8gYCR7cm9vdH0vJHtpbmZvLnBhdGh9YCA6IGluZm8ucGF0aCxcbiAgICBhcHBlYXJhbmNlOiAnZmlsZScsXG4gIH0pXG59XG5cbi8qKiBcdTYyOEEgQUkgXHU1NkRFXHU1OTBEXHU5MUNDXHU3Njg0XHU5MDA5XHU1MzNBXHU1MTk5XHU2MjEwXHU1RjE1XHU3NTI4XHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gaW5zZXJ0UmVwbHlRdW90ZSh0ZXh0KSB7XG4gIGNvbnN0IGJvZHkgPSBTdHJpbmcodGV4dCB8fCAnJykucmVwbGFjZSgvXFxzKyQvLCAnJylcbiAgaWYgKCFib2R5LnRyaW0oKSkgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IGxpbmVzID0gYm9keS5zcGxpdCgnXFxuJykubGVuZ3RoXG4gIGNvbnN0IHJhbmdlID0gbGluZXMgPiAxID8gYEwxLUwke2xpbmVzfWAgOiAnTDEnXG4gIHJldHVybiBpbnNlcnRDb21wb3NlclJlZmVyZW5jZSh7XG4gICAga2luZDogJ3JlcGx5JyxcbiAgICBsYWJlbDogYCR7UkVQTFlfT1JJR0lOfSAke3JhbmdlfWAsXG4gICAgdGFnOiBgPHNlbCBmaWxlPVwiJHtSRVBMWV9PUklHSU59XCIgbGluZXM9XCIke3JhbmdlfVwiPlxcbiR7Ym9keX1cXG48L3NlbD5gLFxuICAgIHBhdGg6IFJFUExZX09SSUdJTixcbiAgICBsaW5lczogcmFuZ2UsXG4gICAgcHJldmlldzogYm9keSxcbiAgICBhcHBlYXJhbmNlOiAnZmlsZScsXG4gIH0pXG59XG5cbi8qKiBcdTYyRDZcdTYyRkRcdThGN0RcdTgzNzdcdUZGMUFcdTYyOEFcdTY1ODdcdTRFRjZcdTYzQ0ZcdThGRjBcdTU4NUVcdThGREJcdTgxRUFcdTVCOUFcdTRFNDkgTUlNRVx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGZpbGVEcmFnUGF5bG9hZChmaWxlKSB7XG4gIHJldHVybiB7XG4gICAgbmFtZTogZmlsZS5uYW1lLFxuICAgIHBhdGg6IGZpbGUucGF0aCxcbiAgICBpc0RpcmVjdG9yeTogQm9vbGVhbihmaWxlLmlzRGlyZWN0b3J5KSxcbiAgICByb290OiBmaWxlLnJvb3QgfHwgJycsXG4gIH1cbn1cblxuLyoqIFx1NUYwMFx1NTlDQlx1NjJENlx1NjJGRFx1NjVGNlx1NTE5OVx1NTE2NVx1ODFFQVx1NUI5QVx1NEU0OSBNSU1FIFx1NEUwRVx1N0VBRlx1NjU4N1x1NjcyQ1x1NjgwN1x1N0I3RVx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHdyaXRlRmlsZURyYWcoZXZlbnQsIGZpbGUpIHtcbiAgY29uc3QgcGF5bG9hZCA9IGZpbGVEcmFnUGF5bG9hZChmaWxlKVxuICBjb25zdCB0b2tlbiA9IGZpbGVUYWcocGF5bG9hZC5wYXRoKVxuICBldmVudC5kYXRhVHJhbnNmZXIuZWZmZWN0QWxsb3dlZCA9ICdjb3B5J1xuICBldmVudC5kYXRhVHJhbnNmZXIuc2V0RGF0YShGSUxFX01JTUUsIEpTT04uc3RyaW5naWZ5KHBheWxvYWQpKVxuICBldmVudC5kYXRhVHJhbnNmZXIuc2V0RGF0YSgndGV4dC9wbGFpbicsIGAke3Rva2VufSBgKVxufVxuXG4vKiogXHU4QkZCXHU1M0Q2XHU2MkQ2XHU2MkZEXHU4RjdEXHU4Mzc3XHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gcmVhZEZpbGVEcmFnKGV2ZW50KSB7XG4gIGNvbnN0IHJhdyA9IGV2ZW50LmRhdGFUcmFuc2Zlcj8uZ2V0RGF0YShGSUxFX01JTUUpXG4gIGlmICghcmF3KSByZXR1cm4gbnVsbFxuICB0cnkge1xuICAgIGNvbnN0IGRhdGEgPSBKU09OLnBhcnNlKHJhdylcbiAgICByZXR1cm4gZGF0YT8ucGF0aCA/IGRhdGEgOiBudWxsXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBudWxsXG4gIH1cbn1cblxuLyoqIFx1NjYyRlx1NTQyNlx1NjcyQ1x1NjNEMlx1NEVGNlx1NTNEMVx1OEQ3N1x1NzY4NFx1NjU4N1x1NEVGNlx1NjJENlx1NjJGRFx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGlzRmlsZURyYWcoZXZlbnQpIHtcbiAgcmV0dXJuIEFycmF5LmZyb20oZXZlbnQuZGF0YVRyYW5zZmVyPy50eXBlcyB8fCBbXSkuaW5jbHVkZXMoRklMRV9NSU1FKVxufVxuXG4vKiogXHU2MzA3XHU5NDg4XHU2NjJGXHU1NDI2XHU4NDNEXHU1NzI4XHU4RjkzXHU1MTY1XHU2ODQ2XHU1MzYxXHU3MjQ3XHU1MTg1XHUzMDAyICovXG5mdW5jdGlvbiBvdmVyQ29tcG9zZXIoZXZlbnQpIHtcbiAgY29uc3QgY2FyZCA9IGNvbXBvc2VyQ2FyZCgpXG4gIHJldHVybiBCb29sZWFuKGNhcmQgJiYgKGNhcmQgPT09IGV2ZW50LnRhcmdldCB8fCBjYXJkLmNvbnRhaW5zKGV2ZW50LnRhcmdldCkpKVxufVxuXG4vKiogXHU3RUQxXHU1QjlBXHU2NTg3XHU0RUY2XHU2MkQ2XHU1MTY1XHU4RjkzXHU1MTY1XHU2ODQ2XHVGRjA4XHU2NTc0XHU1MzYxXHU3MjQ3XHU0RTNBXHU4NDNEXHU3MEI5XHVGRjA5XHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gYmluZENvbXBvc2VyRHJvcCgpIHtcbiAgY29uc3Qgb25PdmVyID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKCFpc0ZpbGVEcmFnKGV2ZW50KSB8fCAhb3ZlckNvbXBvc2VyKGV2ZW50KSkgcmV0dXJuXG4gICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgIGV2ZW50LmRhdGFUcmFuc2Zlci5kcm9wRWZmZWN0ID0gJ2NvcHknXG4gICAgY29tcG9zZXJDYXJkKCk/LmNsYXNzTGlzdC5hZGQoJ3dmLWNvbXBvc2VyLWRyb3AnKVxuICB9XG4gIGNvbnN0IG9uTGVhdmUgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoIWlzRmlsZURyYWcoZXZlbnQpKSByZXR1cm5cbiAgICBjb25zdCBjYXJkID0gY29tcG9zZXJDYXJkKClcbiAgICBpZiAoIWNhcmQpIHJldHVyblxuICAgIGlmIChldmVudC5yZWxhdGVkVGFyZ2V0ICYmIGNhcmQuY29udGFpbnMoZXZlbnQucmVsYXRlZFRhcmdldCkpIHJldHVyblxuICAgIGNhcmQuY2xhc3NMaXN0LnJlbW92ZSgnd2YtY29tcG9zZXItZHJvcCcpXG4gIH1cbiAgY29uc3Qgb25Ecm9wID0gKGV2ZW50KSA9PiB7XG4gICAgY29uc3QgY2FyZCA9IGNvbXBvc2VyQ2FyZCgpXG4gICAgY2FyZD8uY2xhc3NMaXN0LnJlbW92ZSgnd2YtY29tcG9zZXItZHJvcCcpXG4gICAgaWYgKCFvdmVyQ29tcG9zZXIoZXZlbnQpKSByZXR1cm5cbiAgICBjb25zdCBmaWxlID0gcmVhZEZpbGVEcmFnKGV2ZW50KVxuICAgIGlmICghZmlsZSkgcmV0dXJuXG4gICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXG4gICAgaW5zZXJ0RmlsZU1lbnRpb24oZmlsZS5wYXRoKVxuICB9XG4gIGNvbnN0IG9wdHMgPSB7IGNhcHR1cmU6IHRydWUgfVxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdkcmFnb3ZlcicsIG9uT3Zlciwgb3B0cylcbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignZHJhZ2xlYXZlJywgb25MZWF2ZSwgb3B0cylcbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignZHJvcCcsIG9uRHJvcCwgb3B0cylcbiAgcmV0dXJuICgpID0+IHtcbiAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdkcmFnb3ZlcicsIG9uT3Zlciwgb3B0cylcbiAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdkcmFnbGVhdmUnLCBvbkxlYXZlLCBvcHRzKVxuICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2Ryb3AnLCBvbkRyb3AsIG9wdHMpXG4gICAgY29tcG9zZXJDYXJkKCk/LmNsYXNzTGlzdC5yZW1vdmUoJ3dmLWNvbXBvc2VyLWRyb3AnKVxuICB9XG59XG4iLCAiLyoqXHJcbiAqIFx1NjI4QVx1NUJGOVx1OEJERFx1NkMxNFx1NkNFMVx1OTFDQ1x1NzY4NCA8ZmlsZT4vPHNlbD4gXHU2MzYyXHU2MjEwXHU2ODA3XHU3QjdFXHVGRjBDXHU1RTc2XHU3RUQ5IEFJIFx1NTZERVx1NTkwRFx1OTAwOVx1NTMzQVx1NTJBMFx1NEUwQVx1MzAwQ1x1NkRGQlx1NTJBMFx1NTIzMFx1NUJGOVx1OEJERFx1Njg0Nlx1MzAwRFx1MzAwMlxyXG4gKi9cclxuLy8gQHRzLW5vY2hlY2tcclxuaW1wb3J0IFJlYWN0LCB7IHVzZUVmZmVjdCwgdXNlU3RhdGUgfSBmcm9tICdyZWFjdCdcclxuaW1wb3J0IHsgaW5zZXJ0UmVwbHlRdW90ZSwgcGFyc2VNZW50aW9ucyB9IGZyb20gJy4vY29tcG9zZXInXHJcbmltcG9ydCB7IGZvbGRlckljb25TdmcsIHNldGlGaWxlSWNvbiB9IGZyb20gJy4vZmlsZS1pY29ucydcclxuaW1wb3J0IHsgZ2V0UHJlZnMsIHJlc29sdmVUaGVtZSB9IGZyb20gJy4vcHJlZnMnXHJcblxyXG5jb25zdCBTS0lQID0gJy53Zi1lZGl0b3IsIC53Zi10cmVlLCAud2YtdGVybWluYWwsIC53Zi1tZW50aW9uLW1lbnUsIC53Zi1zZWxlY3QtYnViYmxlLCAud2YtZmlsZS1jaGlwLCBbZGF0YS1jb21wb3Nlci1jYXJkXSwgW2RhdGEtY29tcG9zZXItc2VhdF0sIHRleHRhcmVhLCBpbnB1dCdcclxuXHJcbmZ1bmN0aW9uIGZpbGVHbHlwaE5vZGUobmFtZSwgaXNEaXJlY3RvcnkpIHtcclxuICBjb25zdCB3cmFwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpXHJcbiAgd3JhcC5jbGFzc05hbWUgPSBpc0RpcmVjdG9yeSA/ICd3Zi1pY29uIHdmLWZpbGUtaWNvbicgOiAnd2YtaWNvbiB3Zi1zZXRpJ1xyXG4gIHdyYXAuc2V0QXR0cmlidXRlKCdhcmlhLWhpZGRlbicsICd0cnVlJylcclxuICBpZiAoaXNEaXJlY3RvcnkpIHtcclxuICAgIHdyYXAuaW5uZXJIVE1MID0gZm9sZGVySWNvblN2ZyhmYWxzZSlcclxuICAgIHJldHVybiB3cmFwXHJcbiAgfVxyXG4gIGNvbnN0IGljb24gPSBzZXRpRmlsZUljb24obmFtZSwgcmVzb2x2ZVRoZW1lKGdldFByZWZzKCkudGhlbWUpID09PSAnbGlnaHQnKVxyXG4gIHdyYXAuc3R5bGUuY29sb3IgPSBpY29uLmNvbG9yXHJcbiAgd3JhcC50ZXh0Q29udGVudCA9IGljb24uY2hhclxyXG4gIHJldHVybiB3cmFwXHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBtZW50aW9uQ2hpcEVsZW1lbnQoY2hpcCkge1xyXG4gIGNvbnN0IHF1b3RlID0gY2hpcC5raW5kID09PSAncXVvdGUnXHJcbiAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJylcclxuICBlbC5jbGFzc05hbWUgPSBgd2YtZmlsZS1jaGlwJHtxdW90ZSA/ICcgaXMtcXVvdGUnIDogJyd9YFxyXG4gIGVsLmRhdGFzZXQud2ZDaGlwID0gJzEnXHJcbiAgZWwudGl0bGUgPSBxdW90ZSA/IChjaGlwLnByZXZpZXcgfHwgY2hpcC5wYXRoKSA6IGNoaXAucGF0aFxyXG4gIC8vIFx1NjBBQ1x1NTA1Q1x1OTg4NFx1ODlDOCAvIFx1NzBCOVx1NTFGQlx1NUI5QVx1NEY0RFx1RkYwOHJlZmVyZW5jZS1wcmV2aWV3LnRzXHVGRjA5XHU0RUNFXHU4RkQ5XHU0RTlCIGRhdGEtKiBcdThCRkJcdTVGMTVcdTc1MjhcdTY3NjVcdTZFOTBcclxuICBlbC5kYXRhc2V0LndmS2luZCA9IHF1b3RlID8gJ3F1b3RlJyA6ICdmaWxlJ1xyXG4gIGVsLmRhdGFzZXQud2ZQYXRoID0gU3RyaW5nKGNoaXAucGF0aCB8fCAnJylcclxuICBlbC5kYXRhc2V0LndmTGluZXMgPSBTdHJpbmcoY2hpcC5saW5lcyB8fCAnJylcclxuICBlbC5kYXRhc2V0LndmUHJldmlldyA9IFN0cmluZyhjaGlwLnByZXZpZXcgfHwgJycpXHJcbiAgZWwuZGF0YXNldC53ZkxhYmVsID0gcXVvdGUgPyBgJHtjaGlwLm5hbWV9ICR7Y2hpcC5saW5lcyB8fCAnJ31gLnRyaW0oKSA6IFN0cmluZyhjaGlwLm5hbWUgfHwgY2hpcC5wYXRoIHx8ICcnKVxyXG4gIGVsLmFwcGVuZChmaWxlR2x5cGhOb2RlKGNoaXAubmFtZSwgQm9vbGVhbihjaGlwLnBhdGg/LmVuZHNXaXRoKCcvJykpKSlcclxuICBjb25zdCBraW5kID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpXHJcbiAga2luZC5jbGFzc05hbWUgPSAnd2YtZmlsZS1jaGlwLWtpbmQnXHJcbiAga2luZC50ZXh0Q29udGVudCA9IHF1b3RlID8gJ1x1OTAwOVx1NEUyRCcgOiAnQCdcclxuICBjb25zdCBsYWJlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKVxyXG4gIGxhYmVsLmNsYXNzTmFtZSA9ICd3Zi1maWxlLWNoaXAtbmFtZSdcclxuICBsYWJlbC50ZXh0Q29udGVudCA9IHF1b3RlID8gYCR7Y2hpcC5uYW1lfSAke2NoaXAubGluZXMgfHwgJyd9YC50cmltKCkgOiBjaGlwLm5hbWVcclxuICBlbC5hcHBlbmQoa2luZCwgbGFiZWwpXHJcbiAgcmV0dXJuIGVsXHJcbn1cclxuXHJcbmZ1bmN0aW9uIHNraXBwZWQobm9kZSkge1xyXG4gIGNvbnN0IGVsID0gbm9kZS5ub2RlVHlwZSA9PT0gMSA/IG5vZGUgOiBub2RlLnBhcmVudEVsZW1lbnRcclxuICByZXR1cm4gQm9vbGVhbihlbD8uY2xvc2VzdD8uKFNLSVApKVxyXG59XHJcblxyXG5mdW5jdGlvbiBkZWNvcmF0ZUN1c3RvbVRhZ3Mocm9vdCkge1xyXG4gIGNvbnN0IHRhZ3MgPSByb290LnF1ZXJ5U2VsZWN0b3JBbGwoJ2ZpbGUsIHNlbCcpXHJcbiAgZm9yIChjb25zdCB0YWcgb2YgdGFncykge1xyXG4gICAgaWYgKHNraXBwZWQodGFnKSB8fCB0YWcuY2xvc2VzdCgnW2RhdGEtd2YtY2hpcF0nKSkgY29udGludWVcclxuICAgIGNvbnN0IG5hbWUgPSB0YWcudGFnTmFtZS50b0xvd2VyQ2FzZSgpXHJcbiAgICBpZiAobmFtZSA9PT0gJ2ZpbGUnKSB7XHJcbiAgICAgIGNvbnN0IHBhdGggPSBTdHJpbmcodGFnLnRleHRDb250ZW50IHx8ICcnKS50cmltKClcclxuICAgICAgaWYgKCFwYXRoKSBjb250aW51ZVxyXG4gICAgICB0YWcucmVwbGFjZVdpdGgobWVudGlvbkNoaXBFbGVtZW50KHtcclxuICAgICAgICBraW5kOiAnZmlsZScsXHJcbiAgICAgICAgcGF0aCxcclxuICAgICAgICBuYW1lOiBwYXRoLnNwbGl0KCcvJykuZmlsdGVyKEJvb2xlYW4pLnBvcCgpIHx8IHBhdGgsXHJcbiAgICAgIH0pKVxyXG4gICAgICBjb250aW51ZVxyXG4gICAgfVxyXG4gICAgY29uc3QgcGF0aCA9IHRhZy5nZXRBdHRyaWJ1dGUoJ2ZpbGUnKSB8fCAnXHU5MDA5XHU0RTJEJ1xyXG4gICAgY29uc3QgbGluZXMgPSB0YWcuZ2V0QXR0cmlidXRlKCdsaW5lcycpIHx8ICcnXHJcbiAgICBjb25zdCBwcmV2aWV3ID0gU3RyaW5nKHRhZy50ZXh0Q29udGVudCB8fCAnJykudHJpbSgpXHJcbiAgICB0YWcucmVwbGFjZVdpdGgobWVudGlvbkNoaXBFbGVtZW50KHtcclxuICAgICAga2luZDogJ3F1b3RlJyxcclxuICAgICAgcGF0aCxcclxuICAgICAgbmFtZTogcGF0aC5zcGxpdCgnLycpLmZpbHRlcihCb29sZWFuKS5wb3AoKSB8fCBwYXRoLFxyXG4gICAgICBsaW5lcyxcclxuICAgICAgcHJldmlldyxcclxuICAgIH0pKVxyXG4gIH1cclxufVxyXG5cclxuZnVuY3Rpb24gZGVjb3JhdGVUZXh0Tm9kZShub2RlKSB7XHJcbiAgY29uc3QgdGV4dCA9IG5vZGUubm9kZVZhbHVlIHx8ICcnXHJcbiAgaWYgKCF0ZXh0LmluY2x1ZGVzKCc8ZmlsZT4nKSAmJiAhdGV4dC5pbmNsdWRlcygnPHNlbCcpKSByZXR1cm5cclxuICBjb25zdCBwYXJ0cyA9IFtdXHJcbiAgY29uc3QgbWFya3MgPSBwYXJzZU1lbnRpb25zKHRleHQpLnNvcnQoKGxlZnQsIHJpZ2h0KSA9PiBsZWZ0LnN0YXJ0IC0gcmlnaHQuc3RhcnQpXHJcbiAgaWYgKCFtYXJrcy5sZW5ndGgpIHJldHVyblxyXG4gIGxldCBjdXJzb3IgPSAwXHJcbiAgZm9yIChjb25zdCBtYXJrIG9mIG1hcmtzKSB7XHJcbiAgICBpZiAobWFyay5zdGFydCA+IGN1cnNvcikgcGFydHMucHVzaChkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZSh0ZXh0LnNsaWNlKGN1cnNvciwgbWFyay5zdGFydCkpKVxyXG4gICAgcGFydHMucHVzaChtZW50aW9uQ2hpcEVsZW1lbnQobWFyaykpXHJcbiAgICBjdXJzb3IgPSBtYXJrLmVuZFxyXG4gIH1cclxuICBpZiAoY3Vyc29yIDwgdGV4dC5sZW5ndGgpIHBhcnRzLnB1c2goZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUodGV4dC5zbGljZShjdXJzb3IpKSlcclxuICBjb25zdCBmcmFnID0gZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpXHJcbiAgZm9yIChjb25zdCBwYXJ0IG9mIHBhcnRzKSBmcmFnLmFwcGVuZChwYXJ0KVxyXG4gIG5vZGUucGFyZW50Tm9kZT8ucmVwbGFjZUNoaWxkKGZyYWcsIG5vZGUpXHJcbn1cclxuXHJcbmZ1bmN0aW9uIGRlY29yYXRlVHJlZShyb290KSB7XHJcbiAgaWYgKCFyb290IHx8IHJvb3Qubm9kZVR5cGUgIT09IDEpIHJldHVyblxyXG4gIGRlY29yYXRlQ3VzdG9tVGFncyhyb290KVxyXG4gIGNvbnN0IHdhbGtlciA9IGRvY3VtZW50LmNyZWF0ZVRyZWVXYWxrZXIocm9vdCwgTm9kZUZpbHRlci5TSE9XX1RFWFQpXHJcbiAgY29uc3Qgbm9kZXMgPSBbXVxyXG4gIHdoaWxlICh3YWxrZXIubmV4dE5vZGUoKSkge1xyXG4gICAgY29uc3QgY3VycmVudCA9IHdhbGtlci5jdXJyZW50Tm9kZVxyXG4gICAgaWYgKHNraXBwZWQoY3VycmVudCkgfHwgY3VycmVudC5wYXJlbnRFbGVtZW50Py5jbG9zZXN0KCdbZGF0YS13Zi1jaGlwXScpKSBjb250aW51ZVxyXG4gICAgY29uc3QgdmFsdWUgPSBjdXJyZW50Lm5vZGVWYWx1ZSB8fCAnJ1xyXG4gICAgaWYgKHZhbHVlLmluY2x1ZGVzKCc8ZmlsZT4nKSB8fCB2YWx1ZS5pbmNsdWRlcygnPHNlbCcpKSBub2Rlcy5wdXNoKGN1cnJlbnQpXHJcbiAgfVxyXG4gIGZvciAoY29uc3Qgbm9kZSBvZiBub2RlcykgZGVjb3JhdGVUZXh0Tm9kZShub2RlKVxyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gYmluZENvbnZlcnNhdGlvbkRlY29yYXRlKCkge1xyXG4gIGxldCBmcmFtZSA9IDBcclxuICBjb25zdCBzeW5jID0gKCkgPT4ge1xyXG4gICAgd2luZG93LmNhbmNlbEFuaW1hdGlvbkZyYW1lKGZyYW1lKVxyXG4gICAgZnJhbWUgPSB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IGRlY29yYXRlVHJlZShkb2N1bWVudC5ib2R5KSlcclxuICB9XHJcbiAgY29uc3Qgb2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcihzeW5jKVxyXG4gIG9ic2VydmVyLm9ic2VydmUoZG9jdW1lbnQuYm9keSwgeyBjaGlsZExpc3Q6IHRydWUsIHN1YnRyZWU6IHRydWUgfSlcclxuICBzeW5jKClcclxuICByZXR1cm4gKCkgPT4ge1xyXG4gICAgb2JzZXJ2ZXIuZGlzY29ubmVjdCgpXHJcbiAgICB3aW5kb3cuY2FuY2VsQW5pbWF0aW9uRnJhbWUoZnJhbWUpXHJcbiAgfVxyXG59XHJcblxyXG5mdW5jdGlvbiBibG9ja2VkVGFyZ2V0KG5vZGUpIHtcclxuICBjb25zdCBlbCA9IG5vZGU/Lm5vZGVUeXBlID09PSAxID8gbm9kZSA6IG5vZGU/LnBhcmVudEVsZW1lbnRcclxuICByZXR1cm4gQm9vbGVhbihlbD8uY2xvc2VzdD8uKFNLSVAgKyAnLCAud2YtY29kZS13cmFwJykpXHJcbn1cclxuXHJcbmZ1bmN0aW9uIGFzc2lzdGFudFNlbGVjdGlvbigpIHtcclxuICBjb25zdCBzZWwgPSB3aW5kb3cuZ2V0U2VsZWN0aW9uKClcclxuICBpZiAoIXNlbCB8fCBzZWwuaXNDb2xsYXBzZWQgfHwgc2VsLnJhbmdlQ291bnQgPT09IDApIHJldHVybiBudWxsXHJcbiAgY29uc3QgcmFuZ2UgPSBzZWwuZ2V0UmFuZ2VBdCgwKVxyXG4gIGNvbnN0IHRleHQgPSBTdHJpbmcoc2VsLnRvU3RyaW5nKCkgfHwgJycpXHJcbiAgaWYgKCF0ZXh0LnRyaW0oKSkgcmV0dXJuIG51bGxcclxuICBjb25zdCBub2RlID0gcmFuZ2UuY29tbW9uQW5jZXN0b3JDb250YWluZXJcclxuICBpZiAoYmxvY2tlZFRhcmdldChub2RlKSkgcmV0dXJuIG51bGxcclxuICBjb25zdCBlbCA9IG5vZGUubm9kZVR5cGUgPT09IDEgPyBub2RlIDogbm9kZS5wYXJlbnRFbGVtZW50XHJcbiAgaWYgKGVsPy5jbG9zZXN0Py4oJ1tkYXRhLWNvbXBvc2VyLWNhcmRdLCBbZGF0YS1jb21wb3Nlci1zZWF0XSwgW2NsYXNzKj1cIl9wcm9qZWN0Um93XCJdLCAud2YtdHJlZS1zbG90JykpIHJldHVybiBudWxsXHJcbiAgY29uc3QgcmVjdCA9IHJhbmdlLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXHJcbiAgaWYgKCFyZWN0IHx8IChyZWN0LndpZHRoID09PSAwICYmIHJlY3QuaGVpZ2h0ID09PSAwKSkgcmV0dXJuIG51bGxcclxuICByZXR1cm4geyB0ZXh0LCByZWN0IH1cclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIFJlcGx5U2VsZWN0aW9uQnViYmxlKCkge1xyXG4gIGNvbnN0IFtidWJibGUsIHNldEJ1YmJsZV0gPSB1c2VTdGF0ZShudWxsKVxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBjb25zdCBoaWRlID0gKCkgPT4gc2V0QnViYmxlKG51bGwpXHJcbiAgICBjb25zdCBwbGFjZSA9ICgpID0+IHtcclxuICAgICAgY29uc3QgbmV4dCA9IGFzc2lzdGFudFNlbGVjdGlvbigpXHJcbiAgICAgIGlmICghbmV4dCkge1xyXG4gICAgICAgIGhpZGUoKVxyXG4gICAgICAgIHJldHVyblxyXG4gICAgICB9XHJcbiAgICAgIGNvbnN0IHRvcCA9IG5leHQucmVjdC50b3AgPCA0OCA/IG5leHQucmVjdC5ib3R0b20gKyA4IDogbmV4dC5yZWN0LnRvcCAtIDM2XHJcbiAgICAgIHNldEJ1YmJsZSh7XHJcbiAgICAgICAgdGV4dDogbmV4dC50ZXh0LFxyXG4gICAgICAgIHRvcCxcclxuICAgICAgICBsZWZ0OiBNYXRoLm1pbih3aW5kb3cuaW5uZXJXaWR0aCAtIDE2MCwgTWF0aC5tYXgoMTIsIG5leHQucmVjdC5sZWZ0KSksXHJcbiAgICAgIH0pXHJcbiAgICB9XHJcbiAgICBjb25zdCBvblVwID0gKGV2ZW50KSA9PiB7XHJcbiAgICAgIGlmIChldmVudC50YXJnZXQ/LmNsb3Nlc3Q/LignLndmLXNlbGVjdC1idWJibGUnKSkgcmV0dXJuXHJcbiAgICAgIHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUocGxhY2UpXHJcbiAgICB9XHJcbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdtb3VzZXVwJywgb25VcCwgdHJ1ZSlcclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgcGxhY2UsIHRydWUpXHJcbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdzY3JvbGwnLCBoaWRlLCB0cnVlKVxyXG4gICAgcmV0dXJuICgpID0+IHtcclxuICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignbW91c2V1cCcsIG9uVXAsIHRydWUpXHJcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleXVwJywgcGxhY2UsIHRydWUpXHJcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3Njcm9sbCcsIGhpZGUsIHRydWUpXHJcbiAgICB9XHJcbiAgfSwgW10pXHJcbiAgaWYgKCFidWJibGUpIHJldHVybiBudWxsXHJcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcclxuICAgIHR5cGU6ICdidXR0b24nLFxyXG4gICAgY2xhc3NOYW1lOiAnd2Ytc2VsZWN0LWJ1YmJsZSBpcy1maXhlZCcsXHJcbiAgICBzdHlsZTogeyB0b3A6IGAke2J1YmJsZS50b3B9cHhgLCBsZWZ0OiBgJHtidWJibGUubGVmdH1weGAgfSxcclxuICAgIG9uTW91c2VEb3duOiAoZXZlbnQpID0+IGV2ZW50LnByZXZlbnREZWZhdWx0KCksXHJcbiAgICBvbkNsaWNrOiAoKSA9PiB7XHJcbiAgICAgIGluc2VydFJlcGx5UXVvdGUoYnViYmxlLnRleHQpXHJcbiAgICAgIHdpbmRvdy5nZXRTZWxlY3Rpb24oKT8ucmVtb3ZlQWxsUmFuZ2VzKClcclxuICAgICAgc2V0QnViYmxlKG51bGwpXHJcbiAgICB9LFxyXG4gIH0sICdcdTZERkJcdTUyQTBcdTUyMzBcdTVCRjlcdThCRERcdTY4NDYnKVxyXG59XHJcbiIsICIvKipcclxuICogXHU4MUVBXHU1QjlBXHU0RTQ5IEAgXHU2NTg3XHU0RUY2XHU4M0RDXHU1MzU1XHVGRjFBXHU2MzA5XHU3NkVFXHU1RjU1XHU1QzQyXHU3RUE3XHU1RjAyXHU2QjY1XHU4RkZEXHU1MkEwXHU3RUQzXHU2NzlDXHVGRjBDXHU1RTc2XHU3NTI4XHU1NkZFXHU2ODA3XHU1MzNBXHU1MjA2XHU2NTg3XHU0RUY2XHU0RTBFXHU2NTg3XHU0RUY2XHU1OTM5XHUzMDAyXHJcbiAqL1xyXG4vLyBAdHMtbm9jaGVja1xyXG5pbXBvcnQgUmVhY3QsIHsgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnXHJcbmltcG9ydCB7XHJcbiAgY29tcG9zZXJDYXJkLFxyXG4gIGNvbXBvc2VyVGV4dGFyZWEsXHJcbiAgZGV0ZWN0QXRRdWVyeSxcclxuICByZWFkRHJhZnQsXHJcbiAgcmVwbGFjZUF0UXVlcnlXaXRoRmlsZSxcclxufSBmcm9tICcuL2NvbXBvc2VyJ1xyXG5pbXBvcnQgeyBmb2xkZXJJY29uU3ZnLCBzZXRpRmlsZUljb24gfSBmcm9tICcuL2ZpbGUtaWNvbnMnXHJcbmltcG9ydCB7IGdldFByZWZzLCByZXNvbHZlVGhlbWUgfSBmcm9tICcuL3ByZWZzJ1xyXG5pbXBvcnQgeyBsaXN0RGlyLCBzdGF0ZSwgd29ya3NwYWNlUm9vdCB9IGZyb20gJy4vdmlld3MnXHJcblxyXG5jb25zdCBNQVhfUk9XUyA9IDQ4XHJcbmNvbnN0IE1BWF9MQVlFUiA9IDEyXHJcbmNvbnN0IFNLSVAgPSBuZXcgU2V0KFtcclxuICAnbm9kZV9tb2R1bGVzJywgJy5naXQnLCAnZGlzdCcsICdidWlsZCcsICcubmV4dCcsICdjb3ZlcmFnZScsXHJcbiAgJ19fcHljYWNoZV9fJywgJy52ZW52JywgJ3ZlbnYnLCAnLnR1cmJvJywgJ291dCcsICcuY2FjaGUnLFxyXG4gICcuYnVpbGQnLCAnYnVpbHRpbmV4dGVuc2lvbnMnLCAnLmlkZWEnLCAnLnZzY29kZScsICd2c2NvZGUnLCAnLm5vZGUtZ3lwJywgJ25vZGUtZ3lwJyxcclxuICAnLm51eHQnLCAnLm91dHB1dCcsICdib3dlcl9jb21wb25lbnRzJywgJy5wbnBtLXN0b3JlJywgJy55YXJuJyxcclxuXSlcclxuXHJcbmxldCBtZW50aW9uQ3R4ID0gbnVsbFxyXG5sZXQgc3VwcHJlc3NVbnRpbCA9IDBcclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBiaW5kTWVudGlvbkN0eChjdHgpIHtcclxuICBtZW50aW9uQ3R4ID0gY3R4XHJcbiAgcmV0dXJuICgpID0+IHtcclxuICAgIGlmIChtZW50aW9uQ3R4ID09PSBjdHgpIG1lbnRpb25DdHggPSBudWxsXHJcbiAgfVxyXG59XHJcblxyXG5mdW5jdGlvbiBtYXRjaFF1ZXJ5KHZhbHVlLCBxdWVyeSkge1xyXG4gIGNvbnN0IHRleHQgPSBTdHJpbmcodmFsdWUgfHwgJycpLnRvTG93ZXJDYXNlKClcclxuICBjb25zdCBxID0gU3RyaW5nKHF1ZXJ5IHx8ICcnKS50cmltKCkudG9Mb3dlckNhc2UoKVxyXG4gIHJldHVybiAhcSB8fCB0ZXh0LmluY2x1ZGVzKHEpXHJcbn1cclxuXHJcbmZ1bmN0aW9uIHBhcmVudFBhdGgocGF0aCkge1xyXG4gIGNvbnN0IHJlbCA9IFN0cmluZyhwYXRoIHx8ICcnKS5yZXBsYWNlKC9cXFxcL2csICcvJylcclxuICBpZiAoIXJlbCB8fCByZWwgPT09ICcuJykgcmV0dXJuICdcdTVERTVcdTRGNUNcdTUzM0FcdTY4MzlcdTc2RUVcdTVGNTUnXHJcbiAgY29uc3QgcGFydHMgPSByZWwuc3BsaXQoJy8nKS5maWx0ZXIoQm9vbGVhbilcclxuICBpZiAocGFydHMubGVuZ3RoIDw9IDEpIHJldHVybiAnXHU1REU1XHU0RjVDXHU1MzNBXHU2ODM5XHU3NkVFXHU1RjU1J1xyXG4gIHJldHVybiBwYXJ0cy5zbGljZSgwLCAtMSkuam9pbignLycpXHJcbn1cclxuXHJcbmZ1bmN0aW9uIGZpbGVHbHlwaChuYW1lLCBpc0RpcmVjdG9yeSkge1xyXG4gIGlmIChpc0RpcmVjdG9yeSkge1xyXG4gICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7XHJcbiAgICAgIGNsYXNzTmFtZTogJ3dmLWljb24gd2YtZmlsZS1pY29uJyxcclxuICAgICAgJ2FyaWEtaGlkZGVuJzogdHJ1ZSxcclxuICAgICAgZGFuZ2Vyb3VzbHlTZXRJbm5lckhUTUw6IHsgX19odG1sOiBmb2xkZXJJY29uU3ZnKGZhbHNlKSB9LFxyXG4gICAgfSlcclxuICB9XHJcbiAgY29uc3QgaWNvbiA9IHNldGlGaWxlSWNvbihuYW1lLCByZXNvbHZlVGhlbWUoZ2V0UHJlZnMoKS50aGVtZSkgPT09ICdsaWdodCcpXHJcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7XHJcbiAgICBjbGFzc05hbWU6ICd3Zi1pY29uIHdmLXNldGknLFxyXG4gICAgJ2FyaWEtaGlkZGVuJzogdHJ1ZSxcclxuICAgIHN0eWxlOiB7IGNvbG9yOiBpY29uLmNvbG9yIH0sXHJcbiAgfSwgaWNvbi5jaGFyKVxyXG59XHJcblxyXG5mdW5jdGlvbiBvcGVuVGFiSXRlbXMocXVlcnkpIHtcclxuICByZXR1cm4gc3RhdGUudGFic1xyXG4gICAgLmZpbHRlcigodGFiKSA9PiBtYXRjaFF1ZXJ5KHRhYi5uYW1lLCBxdWVyeSkgfHwgbWF0Y2hRdWVyeSh0YWIucGF0aCwgcXVlcnkpKVxyXG4gICAgLm1hcCgodGFiKSA9PiAoe1xyXG4gICAgICBuYW1lOiB0YWIubmFtZSxcclxuICAgICAgcGF0aDogdGFiLnBhdGgsXHJcbiAgICAgIGlzRGlyZWN0b3J5OiBmYWxzZSxcclxuICAgICAgb3BlbjogdHJ1ZSxcclxuICAgIH0pKVxyXG59XHJcblxyXG5mdW5jdGlvbiBmb2xkTmFtZSh2YWx1ZSkge1xyXG4gIHJldHVybiBTdHJpbmcodmFsdWUgfHwgJycpLm5vcm1hbGl6ZSgnTkZDJykudG9Mb3dlckNhc2UoKVxyXG59XHJcblxyXG5mdW5jdGlvbiBhcHBlbmRIaXRzKHNlZW4sIGZpbGVzLCBxdWVyeSkge1xyXG4gIGNvbnN0IGV4dHJhID0gW11cclxuICBjb25zdCBxID0gZm9sZE5hbWUocXVlcnkpXHJcbiAgZm9yIChjb25zdCBmaWxlIG9mIGZpbGVzKSB7XHJcbiAgICBjb25zdCBwYXRoID0gU3RyaW5nKGZpbGUucGF0aCB8fCAnJylcclxuICAgIGNvbnN0IG5hbWUgPSBmaWxlLm5hbWUgfHwgcGF0aC5zcGxpdCgnLycpLmZpbHRlcihCb29sZWFuKS5wb3AoKSB8fCBwYXRoXHJcbiAgICBpZiAoIXBhdGggfHwgc2Vlbi5oYXMocGF0aCkpIGNvbnRpbnVlXHJcbiAgICBpZiAocSAmJiAhZm9sZE5hbWUobmFtZSkuaW5jbHVkZXMocSkpIGNvbnRpbnVlXHJcbiAgICBzZWVuLmFkZChwYXRoKVxyXG4gICAgZXh0cmEucHVzaCh7XHJcbiAgICAgIG5hbWUsXHJcbiAgICAgIHBhdGgsXHJcbiAgICAgIGlzRGlyZWN0b3J5OiBCb29sZWFuKGZpbGUuaXNEaXJlY3RvcnkpLFxyXG4gICAgICBvcGVuOiBmYWxzZSxcclxuICAgIH0pXHJcbiAgfVxyXG4gIHJldHVybiBleHRyYVxyXG59XHJcblxyXG5mdW5jdGlvbiBzaG91bGRTa2lwKG5hbWUpIHtcclxuICByZXR1cm4gU0tJUC5oYXMoZm9sZE5hbWUobmFtZSkpXHJcbn1cclxuXHJcbi8qKiBcdTRFMEVcdTY1ODdcdTRFRjZcdTY4MTFcdTU0MENcdTRFMDBcdTYzQTVcdTUzRTNcdUZGMUFcdTUxNDhcdThCRkJcdTY4MzlcdTc2RUVcdTVGNTVcdTUxOERcdThCRkJcdTVCNTBcdTY1ODdcdTRFRjZcdTU5MzlcdUZGMENcdTYzMDlcdTY1ODdcdTRFRjZcdTU0MERcdThGQzdcdTZFRTRcdTMwMDIgKi9cclxuYXN5bmMgZnVuY3Rpb24gc2VhcmNoV29ya3NwYWNlKHJvb3QsIHF1ZXJ5LCBzaWduYWwsIG9uTGF5ZXIpIHtcclxuICBpZiAoIXJvb3QpIHRocm93IG5ldyBFcnJvcignXHU2NzJBXHU2MjdFXHU1MjMwXHU1REU1XHU0RjVDXHU1MzNBXHU4REVGXHU1Rjg0JylcclxuICBjb25zdCBxID0gZm9sZE5hbWUocXVlcnkpXHJcbiAgbGV0IHF1ZXVlID0gWycuJ11cclxuICBmb3IgKGxldCBsYXllciA9IDA7IGxheWVyIDwgTUFYX0xBWUVSICYmIHF1ZXVlLmxlbmd0aDsgbGF5ZXIgKz0gMSkge1xyXG4gICAgaWYgKHNpZ25hbD8uYWJvcnRlZCkgcmV0dXJuXHJcbiAgICBjb25zdCBuZXh0ID0gW11cclxuICAgIGZvciAoY29uc3QgZGlyIG9mIHF1ZXVlKSB7XHJcbiAgICAgIGlmIChzaWduYWw/LmFib3J0ZWQpIHJldHVyblxyXG4gICAgICBjb25zdCBmaWxlcyA9IGF3YWl0IGxpc3REaXIocm9vdCwgZGlyLCBzaWduYWwpXHJcbiAgICAgIGNvbnN0IGhpdHMgPSBbXVxyXG4gICAgICBmb3IgKGNvbnN0IGZpbGUgb2YgZmlsZXMpIHtcclxuICAgICAgICBpZiAoc2hvdWxkU2tpcChmaWxlLm5hbWUpKSBjb250aW51ZVxyXG4gICAgICAgIGlmIChmb2xkTmFtZShmaWxlLm5hbWUpLmluY2x1ZGVzKHEpKSBoaXRzLnB1c2goZmlsZSlcclxuICAgICAgICBpZiAoZmlsZS5pc0RpcmVjdG9yeSAmJiAhU3RyaW5nKGZpbGUubmFtZSkuc3RhcnRzV2l0aCgnLicpKSBuZXh0LnB1c2goZmlsZS5wYXRoKVxyXG4gICAgICB9XHJcbiAgICAgIGlmIChoaXRzLmxlbmd0aCkgb25MYXllcihoaXRzKVxyXG4gICAgfVxyXG4gICAgcXVldWUgPSBuZXh0XHJcbiAgfVxyXG59XHJcblxyXG5mdW5jdGlvbiBwaWNrRmlsZShwYXRoKSB7XHJcbiAgc3VwcHJlc3NVbnRpbCA9IERhdGUubm93KCkgKyA0MDBcclxuICByZXBsYWNlQXRRdWVyeVdpdGhGaWxlKHBhdGgpXHJcbn1cclxuXHJcbmZ1bmN0aW9uIHJlYWRUcmlnZ2VyKCkge1xyXG4gIGlmIChEYXRlLm5vdygpIDwgc3VwcHJlc3NVbnRpbCkgcmV0dXJuIG51bGxcclxuICBjb25zdCBhcmVhID0gY29tcG9zZXJUZXh0YXJlYSgpXHJcbiAgaWYgKCFhcmVhIHx8IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgIT09IGFyZWEpIHJldHVybiBudWxsXHJcbiAgcmV0dXJuIGRldGVjdEF0UXVlcnkoYXJlYS52YWx1ZSA/PyByZWFkRHJhZnQoKSwgYXJlYS5zZWxlY3Rpb25TdGFydCA/PyAwKVxyXG59XHJcblxyXG5mdW5jdGlvbiBtZW51U3R5bGUoKSB7XHJcbiAgY29uc3QgY2FyZCA9IGNvbXBvc2VyQ2FyZCgpXHJcbiAgY29uc3QgYXJlYSA9IGNvbXBvc2VyVGV4dGFyZWEoKVxyXG4gIGNvbnN0IGJveCA9IChjYXJkIHx8IGFyZWEpPy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxyXG4gIGlmICghYm94KSByZXR1cm4geyBkaXNwbGF5OiAnbm9uZScgfVxyXG4gIGNvbnN0IHdpZHRoID0gTWF0aC5taW4oNDQwLCBNYXRoLm1heCgyODAsIGJveC53aWR0aCAtIDM2KSlcclxuICByZXR1cm4ge1xyXG4gICAgcG9zaXRpb246ICdmaXhlZCcsXHJcbiAgICBsZWZ0OiBgJHtNYXRoLm1heCgxMiwgYm94LmxlZnQgKyAxOCl9cHhgLFxyXG4gICAgYm90dG9tOiBgJHtNYXRoLm1heCgxMiwgd2luZG93LmlubmVySGVpZ2h0IC0gYm94LnRvcCArIDYpfXB4YCxcclxuICAgIHdpZHRoOiBgJHt3aWR0aH1weGAsXHJcbiAgICB6SW5kZXg6IDgwLFxyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIEZpbGVNZW50aW9uTWVudSgpIHtcclxuICBjb25zdCBbb3Blbiwgc2V0T3Blbl0gPSB1c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbcXVlcnksIHNldFF1ZXJ5XSA9IHVzZVN0YXRlKCcnKVxyXG4gIGNvbnN0IFtpdGVtcywgc2V0SXRlbXNdID0gdXNlU3RhdGUoW10pXHJcbiAgY29uc3QgW2FjdGl2ZSwgc2V0QWN0aXZlXSA9IHVzZVN0YXRlKDApXHJcbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUoZmFsc2UpXHJcbiAgY29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSB1c2VTdGF0ZSgnJylcclxuICBjb25zdCBbc3R5bGUsIHNldFN0eWxlXSA9IHVzZVN0YXRlKHsgZGlzcGxheTogJ25vbmUnIH0pXHJcbiAgY29uc3QgdG9rZW5SZWYgPSB1c2VSZWYoMClcclxuXHJcbiAgdXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGxldCBmcmFtZSA9IDBcclxuICAgIGNvbnN0IHN5bmMgPSAoKSA9PiB7XHJcbiAgICAgIGNhbmNlbEFuaW1hdGlvbkZyYW1lKGZyYW1lKVxyXG4gICAgICBmcmFtZSA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XHJcbiAgICAgICAgY29uc3QgdHJpZ2dlciA9IHJlYWRUcmlnZ2VyKClcclxuICAgICAgICBpZiAoIXRyaWdnZXIpIHtcclxuICAgICAgICAgIHNldE9wZW4oZmFsc2UpXHJcbiAgICAgICAgICByZXR1cm5cclxuICAgICAgICB9XHJcbiAgICAgICAgc2V0UXVlcnkodHJpZ2dlci5xdWVyeSlcclxuICAgICAgICBzZXRPcGVuKHRydWUpXHJcbiAgICAgICAgc2V0U3R5bGUobWVudVN0eWxlKCkpXHJcbiAgICAgIH0pXHJcbiAgICB9XHJcbiAgICBjb25zdCBvblBvaW50ZXIgPSAoZXZlbnQpID0+IHtcclxuICAgICAgaWYgKCFldmVudC50YXJnZXQ/LmNsb3Nlc3Q/LignLndmLW1lbnRpb24tbWVudSwgdGV4dGFyZWEnKSkgc2V0T3BlbihmYWxzZSlcclxuICAgIH1cclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0Jywgc3luYywgdHJ1ZSlcclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgc3luYywgdHJ1ZSlcclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NvbXBvc2l0aW9uZW5kJywgc3luYywgdHJ1ZSlcclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgb25Qb2ludGVyLCB0cnVlKVxyXG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignc2VsZWN0aW9uY2hhbmdlJywgc3luYylcclxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jKVxyXG4gICAgc3luYygpXHJcbiAgICByZXR1cm4gKCkgPT4ge1xyXG4gICAgICBjYW5jZWxBbmltYXRpb25GcmFtZShmcmFtZSlcclxuICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignaW5wdXQnLCBzeW5jLCB0cnVlKVxyXG4gICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXl1cCcsIHN5bmMsIHRydWUpXHJcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2NvbXBvc2l0aW9uZW5kJywgc3luYywgdHJ1ZSlcclxuICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvblBvaW50ZXIsIHRydWUpXHJcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3NlbGVjdGlvbmNoYW5nZScsIHN5bmMpXHJcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jKVxyXG4gICAgfVxyXG4gIH0sIFtdKVxyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKCFvcGVuKSByZXR1cm4gdW5kZWZpbmVkXHJcbiAgICBjb25zdCB0b2tlbiA9IHRva2VuUmVmLmN1cnJlbnQgKyAxXHJcbiAgICB0b2tlblJlZi5jdXJyZW50ID0gdG9rZW5cclxuICAgIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpXHJcbiAgICBjb25zdCBvcGVuZWQgPSBvcGVuVGFiSXRlbXMocXVlcnkpXHJcbiAgICBzZXRJdGVtcyhvcGVuZWQpXHJcbiAgICBzZXRBY3RpdmUoMClcclxuICAgIHNldEVycm9yKCcnKVxyXG4gICAgaWYgKCFxdWVyeS50cmltKCkpIHtcclxuICAgICAgc2V0TG9hZGluZyhmYWxzZSlcclxuICAgICAgcmV0dXJuICgpID0+IGFib3J0LmFib3J0KClcclxuICAgIH1cclxuICAgIHNldExvYWRpbmcodHJ1ZSlcclxuICAgIGNvbnN0IHNlZW4gPSBuZXcgU2V0KG9wZW5lZC5tYXAoKHJvdykgPT4gcm93LnBhdGgpKVxyXG4gICAgOyhhc3luYyAoKSA9PiB7XHJcbiAgICAgIGNvbnN0IHJvb3QgPSB3b3Jrc3BhY2VSb290KG1lbnRpb25DdHgpXHJcbiAgICAgIHRyeSB7XHJcbiAgICAgICAgYXdhaXQgc2VhcmNoV29ya3NwYWNlKHJvb3QsIHF1ZXJ5LCBhYm9ydC5zaWduYWwsIChmaWxlcykgPT4ge1xyXG4gICAgICAgICAgaWYgKHRva2VuUmVmLmN1cnJlbnQgIT09IHRva2VuKSByZXR1cm5cclxuICAgICAgICAgIGNvbnN0IGV4dHJhID0gYXBwZW5kSGl0cyhzZWVuLCBmaWxlcywgcXVlcnkpXHJcbiAgICAgICAgICBpZiAoIWV4dHJhLmxlbmd0aCkgcmV0dXJuXHJcbiAgICAgICAgICBzZXRJdGVtcygocHJldikgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCBoYXZlID0gbmV3IFNldChwcmV2Lm1hcCgocm93KSA9PiByb3cucGF0aCkpXHJcbiAgICAgICAgICAgIGNvbnN0IG5leHQgPSBbLi4ucHJldl1cclxuICAgICAgICAgICAgZm9yIChjb25zdCByb3cgb2YgZXh0cmEpIHtcclxuICAgICAgICAgICAgICBpZiAoaGF2ZS5oYXMocm93LnBhdGgpKSBjb250aW51ZVxyXG4gICAgICAgICAgICAgIG5leHQucHVzaChyb3cpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgcmV0dXJuIG5leHQuc2xpY2UoMCwgTUFYX1JPV1MpXHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIH0pXHJcbiAgICAgIH0gY2F0Y2ggKHJlYXNvbikge1xyXG4gICAgICAgIGlmIChhYm9ydC5zaWduYWwuYWJvcnRlZCB8fCB0b2tlblJlZi5jdXJyZW50ICE9PSB0b2tlbikgcmV0dXJuXHJcbiAgICAgICAgc2V0RXJyb3IocmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6ICdcdTY1RTBcdTZDRDVcdThCRkJcdTUzRDZcdTVERTVcdTRGNUNcdTUzM0EnKVxyXG4gICAgICB9IGZpbmFsbHkge1xyXG4gICAgICAgIGlmICh0b2tlblJlZi5jdXJyZW50ID09PSB0b2tlbikgc2V0TG9hZGluZyhmYWxzZSlcclxuICAgICAgfVxyXG4gICAgfSkoKVxyXG4gICAgcmV0dXJuICgpID0+IGFib3J0LmFib3J0KClcclxuICB9LCBbb3BlbiwgcXVlcnldKVxyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKCFvcGVuKSByZXR1cm4gdW5kZWZpbmVkXHJcbiAgICBjb25zdCBvbktleSA9IChldmVudCkgPT4ge1xyXG4gICAgICBpZiAoIW9wZW4pIHJldHVyblxyXG4gICAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xyXG4gICAgICAgIHNldE9wZW4oZmFsc2UpXHJcbiAgICAgICAgcmV0dXJuXHJcbiAgICAgIH1cclxuICAgICAgaWYgKCFpdGVtcy5sZW5ndGgpIHJldHVyblxyXG4gICAgICBpZiAoZXZlbnQua2V5ID09PSAnQXJyb3dEb3duJykge1xyXG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcclxuICAgICAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKVxyXG4gICAgICAgIHNldEFjdGl2ZSgoaW5kZXgpID0+IChpbmRleCArIDEpICUgaXRlbXMubGVuZ3RoKVxyXG4gICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleSA9PT0gJ0Fycm93VXAnKSB7XHJcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxyXG4gICAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXHJcbiAgICAgICAgc2V0QWN0aXZlKChpbmRleCkgPT4gKGluZGV4IC0gMSArIGl0ZW1zLmxlbmd0aCkgJSBpdGVtcy5sZW5ndGgpXHJcbiAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5ID09PSAnRW50ZXInIHx8IGV2ZW50LmtleSA9PT0gJ1RhYicpIHtcclxuICAgICAgICBjb25zdCByb3cgPSBpdGVtc1thY3RpdmVdXHJcbiAgICAgICAgaWYgKCFyb3c/LnBhdGgpIHJldHVyblxyXG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcclxuICAgICAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKVxyXG4gICAgICAgIHBpY2tGaWxlKHJvdy5wYXRoKVxyXG4gICAgICAgIHNldE9wZW4oZmFsc2UpXHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25LZXksIHRydWUpXHJcbiAgICByZXR1cm4gKCkgPT4gd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbktleSwgdHJ1ZSlcclxuICB9LCBbb3BlbiwgaXRlbXMsIGFjdGl2ZV0pXHJcblxyXG4gIGlmICghb3BlbikgcmV0dXJuIG51bGxcclxuICBjb25zdCBlbXB0eSA9ICFpdGVtcy5sZW5ndGggJiYgIWxvYWRpbmdcclxuICBjb25zdCBzZWFyY2hSb290ID0gd29ya3NwYWNlUm9vdChtZW50aW9uQ3R4KVxyXG4gIGNvbnN0IGVtcHR5VGV4dCA9IGVycm9yXHJcbiAgICB8fCAocXVlcnkudHJpbSgpXHJcbiAgICAgID8gYFx1NjcyQVx1NjI3RVx1NTIzMFx1NTMzOVx1OTE0RFx1OTg3OSR7c2VhcmNoUm9vdCA/IGBcdUZGMDgke3NlYXJjaFJvb3R9XHVGRjA5YCA6ICcnfWBcclxuICAgICAgOiAnXHU2NjgyXHU2NUUwXHU2MjUzXHU1RjAwXHU2NTg3XHU0RUY2XHVGRjBDXHU3RUU3XHU3RUVEXHU4RjkzXHU1MTY1XHU0RUU1XHU2NDFDXHU3RDIyXHU1REU1XHU0RjVDXHU1MzNBJylcclxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xyXG4gICAgY2xhc3NOYW1lOiAnd2YtbWVudGlvbi1tZW51JyxcclxuICAgIHJvbGU6ICdsaXN0Ym94JyxcclxuICAgIHN0eWxlLFxyXG4gIH0sXHJcbiAgICBpdGVtcy5tYXAoKHJvdywgaW5kZXgpID0+IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcclxuICAgICAga2V5OiBgJHtyb3cucGF0aH06JHtpbmRleH1gLFxyXG4gICAgICB0eXBlOiAnYnV0dG9uJyxcclxuICAgICAgcm9sZTogJ29wdGlvbicsXHJcbiAgICAgIGNsYXNzTmFtZTogYHdmLW1lbnRpb24tcm93JHtpbmRleCA9PT0gYWN0aXZlID8gJyBpcy1hY3RpdmUnIDogJyd9YCxcclxuICAgICAgb25Nb3VzZUVudGVyOiAoKSA9PiBzZXRBY3RpdmUoaW5kZXgpLFxyXG4gICAgICBvbk1vdXNlRG93bjogKGV2ZW50KSA9PiBldmVudC5wcmV2ZW50RGVmYXVsdCgpLFxyXG4gICAgICBvbkNsaWNrOiAoKSA9PiB7XHJcbiAgICAgICAgcGlja0ZpbGUocm93LnBhdGgpXHJcbiAgICAgICAgc2V0T3BlbihmYWxzZSlcclxuICAgICAgfSxcclxuICAgIH0sXHJcbiAgICAgIGZpbGVHbHlwaChyb3cubmFtZSwgcm93LmlzRGlyZWN0b3J5KSxcclxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiAnd2YtbWVudGlvbi1uYW1lJyB9LCByb3cubmFtZSksXHJcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLW1lbnRpb24tcGF0aCcgfSwgcm93Lm9wZW4gPyAnXHU3NTNCXHU2NzdGXHU1REYyXHU2MjUzXHU1RjAwJyA6IHBhcmVudFBhdGgocm93LnBhdGgpKSxcclxuICAgICkpLFxyXG4gICAgZW1wdHkgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLW1lbnRpb24tZW1wdHknIH0sIGVtcHR5VGV4dCkgOiBudWxsLFxyXG4gICAgbG9hZGluZyA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtbWVudGlvbi1zdGF0dXMnIH0sICdcdTZCNjNcdTU3MjhcdTY0MUNcdTdEMjJcdTVCNTBcdTY1ODdcdTRFRjZcdTU5MzlcdTIwMjYnKSA6IG51bGwsXHJcbiAgKVxyXG59XHJcbiIsICIvKipcbiAqIFx1NTNFRlx1NUM1NVx1NUYwMFx1NjU4N1x1NEVGNlx1NjgxMVx1MzAwMVx1NUUyNlx1NjcyQVx1NEZERFx1NUI1OFx1NzJCNlx1NjAwMVx1NzY4NFx1OUFEOFx1NEVBRVx1N0YxNlx1OEY5MVx1NTY2OFx1MzAwMVx1N0VDOFx1N0FFRlx1MzAwMlxuICovXG4vLyBAdHMtbm9jaGVja1xuaW1wb3J0IFJlYWN0LCB7IHVzZUVmZmVjdCwgdXNlTGF5b3V0RWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnXG5pbXBvcnQgeyBmb2xkZXJJY29uU3ZnLCBzZXRpRmlsZUljb24gfSBmcm9tICcuL2ZpbGUtaWNvbnMnXG5pbXBvcnQgeyBoaWdobGlnaHRDb2RlIH0gZnJvbSAnLi9oaWdobGlnaHQnXG5pbXBvcnQgeyBnZXRQcmVmcywgcmVzb2x2ZVRoZW1lLCBzZXRQcmVmcywgd2F0Y2hIYXJuZXNzVGhlbWUgfSBmcm9tICcuL3ByZWZzJ1xuaW1wb3J0IHsgd3JpdGVGaWxlRHJhZyB9IGZyb20gJy4vY29tcG9zZXInXG5pbXBvcnQgeyBhZGRDYW52YXNTZWxlY3Rpb25Ub0NoYXQsIFNlbGVjdGlvbkJ1YmJsZSB9IGZyb20gJy4vY29tcG9zZXItdWknXG5pbXBvcnQgeyBGaWxlU2V0dGluZ3NQYWdlIH0gZnJvbSAnLi9zZXR0aW5ncy1wYWdlJ1xuXG5jb25zdCBUUkVFID0gJy9kc2gtZmlsZXMvdHJlZSdcbmNvbnN0IEZJTEUgPSAnL2RzaC1maWxlcy9maWxlJ1xuY29uc3QgV1JJVEUgPSAnL2RzaC1maWxlcy93cml0ZSdcbmNvbnN0IE9QRU5fU1lTVEVNID0gJy9kc2gtZmlsZXMvb3Blbi1zeXN0ZW0nXG5jb25zdCBURVJNSU5BTCA9ICcvZHNoLWZpbGVzL3Rlcm1pbmFsJ1xuXG5jb25zdCBwcmVmcyA9IGdldFByZWZzKClcblxuZXhwb3J0IGNvbnN0IHN0YXRlID0ge1xuICBwYW5lbDogbnVsbCxcbiAgcm9vdDogJycsXG4gIHRhYnM6IFtdLFxuICBhY3RpdmVQYXRoOiBudWxsLFxuICBjbG9zaW5nOiBmYWxzZSxcbiAgZWRpdG9yQ29sbGFwc2VkOiBmYWxzZSxcbiAgc2V0dGluZ3NPcGVuOiBmYWxzZSxcbiAgdGhlbWVNb2RlOiBwcmVmcy50aGVtZSxcbiAgdGhlbWU6IHJlc29sdmVUaGVtZShwcmVmcy50aGVtZSksXG4gIGFnZW50UnVubmluZzogZmFsc2UsXG4gIHNpZGViYXJDb2xsYXBzZWQ6IGZhbHNlLFxuICBlZGl0b3JXaWR0aDogcHJlZnMuZWRpdG9yV2lkdGgsXG4gIHRlcm1pbmFsT3BlbjogZmFsc2UsXG4gIHRlcm1pbmFsSGVpZ2h0OiAyNDAsXG4gIHdvcmtzcGFjZVJvb3Q6ICcnLFxuICBsaXN0ZW5lcnM6IG5ldyBTZXQoKSxcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlbWVtYmVyV29ya3NwYWNlUm9vdChyb290KSB7XG4gIGNvbnN0IG5leHQgPSBTdHJpbmcocm9vdCB8fCAnJykudHJpbSgpXG4gIGlmICghbmV4dCB8fCBzdGF0ZS53b3Jrc3BhY2VSb290ID09PSBuZXh0KSByZXR1cm5cbiAgc3RhdGUud29ya3NwYWNlUm9vdCA9IG5leHRcbn1cblxuZnVuY3Rpb24gc2FtZURpcihsZWZ0LCByaWdodCkge1xuICBjb25zdCBhID0gU3RyaW5nKGxlZnQgfHwgJycpLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5yZXBsYWNlKC9cXC8rJC8sICcnKS50b0xvd2VyQ2FzZSgpXG4gIGNvbnN0IGIgPSBTdHJpbmcocmlnaHQgfHwgJycpLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5yZXBsYWNlKC9cXC8rJC8sICcnKS50b0xvd2VyQ2FzZSgpXG4gIHJldHVybiBCb29sZWFuKGEpICYmIGEgPT09IGJcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVBY3RpdmVXb3Jrc3BhY2VQYXRoKGN0eCkge1xuICBjb25zdCB3b3Jrc3BhY2VzID0gY3R4Py5nZXQ/Lignd29ya3NwYWNlcycpID8/IGN0eD8ud29ya3NwYWNlc1xuICBjb25zdCBzbmFwID0gd29ya3NwYWNlcz8ubGlzdD8uZ2V0U25hcHNob3Q/LigpID8/IHt9XG4gIGNvbnN0IGl0ZW1zID0gc25hcC5pdGVtcyA/PyBbXVxuICBjb25zdCBzZXNzaW9ucyA9IHdvcmtzcGFjZXM/LnNlc3Npb25zPy5saXN0Py5nZXRTbmFwc2hvdD8uKClcbiAgICA/PyBjdHg/LmdldD8uKCdzZXNzaW9ucycpPy5saXN0Py5nZXRTbmFwc2hvdD8uKClcbiAgY29uc3QgY3VycmVudElkID0gc2Vzc2lvbnM/LmN1cnJlbnRcbiAgY29uc3QgY3VycmVudCA9IGN1cnJlbnRJZCA/IHNlc3Npb25zPy5ieUlkPy5bY3VycmVudElkXSA6IG51bGxcbiAgY29uc3Qgb3duZXIgPSBjdXJyZW50SWQgJiYgaXRlbXMuZmluZCgoaXRlbSkgPT4gaXRlbS5zZXNzaW9uSWRzPy5pbmNsdWRlcyhjdXJyZW50SWQpKVxuICBpZiAob3duZXI/LnBhdGgpIHJldHVybiBvd25lci5wYXRoXG4gIGlmIChjdXJyZW50Py5jd2QpIHtcbiAgICBjb25zdCBieUN3ZCA9IGl0ZW1zLmZpbmQoKGl0ZW0pID0+IHNhbWVEaXIoaXRlbS5wYXRoLCBjdXJyZW50LmN3ZCkpXG4gICAgaWYgKGJ5Q3dkPy5wYXRoKSByZXR1cm4gYnlDd2QucGF0aFxuICAgIHJldHVybiBjdXJyZW50LmN3ZFxuICB9XG4gIGNvbnN0IHJlY2VudCA9IGl0ZW1zLmZpbmQoKGl0ZW0pID0+IGl0ZW0ud29ya3NwYWNlSWQgPT09IHNuYXAucmVjZW50V29ya3NwYWNlSWQpXG4gIGlmIChyZWNlbnQ/LnBhdGgpIHJldHVybiByZWNlbnQucGF0aFxuICBpZiAoc3RhdGUucGFuZWwgPT09ICdmaWxlcycgJiYgc3RhdGUucm9vdCkgcmV0dXJuIHN0YXRlLnJvb3RcbiAgcmV0dXJuIHN0YXRlLnRhYnNbMF0/LnJvb3QgfHwgJydcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHdvcmtzcGFjZVJvb3QoY3R4KSB7XG4gIGlmIChzdGF0ZS5yb290KSByZXR1cm4gc3RhdGUucm9vdFxuICByZXR1cm4gcmVzb2x2ZUFjdGl2ZVdvcmtzcGFjZVBhdGgoY3R4KSB8fCBzdGF0ZS53b3Jrc3BhY2VSb290IHx8ICcnXG59XG5cbmxldCBjbG9zZVRpbWVyID0gMFxuXG5leHBvcnQgZnVuY3Rpb24gbm90aWZ5KCkge1xuICBmb3IgKGNvbnN0IGxpc3RlbmVyIG9mIHN0YXRlLmxpc3RlbmVycykgbGlzdGVuZXIoKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0QWdlbnRSdW5uaW5nKHJ1bm5pbmcpIHtcbiAgY29uc3QgbmV4dCA9IEJvb2xlYW4ocnVubmluZylcbiAgaWYgKHN0YXRlLmFnZW50UnVubmluZyA9PT0gbmV4dCkgcmV0dXJuXG4gIHN0YXRlLmFnZW50UnVubmluZyA9IG5leHRcbiAgbm90aWZ5KClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5VGhlbWUodGhlbWUpIHtcbiAgY29uc3QgbmV4dCA9IHRoZW1lID09PSAnbGlnaHQnIHx8IHRoZW1lID09PSAnc3lzdGVtJyA/IHRoZW1lIDogJ2RhcmsnXG4gIHNldFByZWZzKHsgdGhlbWU6IG5leHQgfSlcbiAgc3RhdGUudGhlbWVNb2RlID0gbmV4dFxuICBzdGF0ZS50aGVtZSA9IHJlc29sdmVUaGVtZShuZXh0KVxuICBub3RpZnkoKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkZpbGVzKHJvb3QpIHtcbiAgd2luZG93LmNsZWFyVGltZW91dChjbG9zZVRpbWVyKVxuICBpZiAoc3RhdGUucGFuZWwgPT09ICdmaWxlcycgJiYgc3RhdGUucm9vdCA9PT0gcm9vdCAmJiAhc3RhdGUuY2xvc2luZykge1xuICAgIGNsb3NlUGFuZWwoKVxuICAgIHJldHVyblxuICB9XG4gIHN0YXRlLmNsb3NpbmcgPSBmYWxzZVxuICBzdGF0ZS5zZXR0aW5nc09wZW4gPSBmYWxzZVxuICBzdGF0ZS5yb290ID0gcm9vdFxuICByZW1lbWJlcldvcmtzcGFjZVJvb3Qocm9vdClcbiAgc3RhdGUucGFuZWwgPSAnZmlsZXMnXG4gIG5vdGlmeSgpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuVGVybWluYWwocm9vdCkge1xuICBjb25zdCBuZXh0ID0gU3RyaW5nKHJvb3QgfHwgc3RhdGUucm9vdCB8fCAnJykudHJpbSgpXG4gIGlmIChuZXh0KSB7XG4gICAgc3RhdGUucm9vdCA9IG5leHRcbiAgICByZW1lbWJlcldvcmtzcGFjZVJvb3QobmV4dClcbiAgfVxuICBzdGF0ZS50ZXJtaW5hbE9wZW4gPSB0cnVlXG4gIG5vdGlmeSgpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjbG9zZVRlcm1pbmFsKCkge1xuICBpZiAoIXN0YXRlLnRlcm1pbmFsT3BlbikgcmV0dXJuXG4gIHN0YXRlLnRlcm1pbmFsT3BlbiA9IGZhbHNlXG4gIG5vdGlmeSgpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRUZXJtaW5hbEhlaWdodChoZWlnaHQpIHtcbiAgY29uc3QgbmV4dCA9IE1hdGgucm91bmQoTnVtYmVyKGhlaWdodCkgfHwgMClcbiAgaWYgKG5leHQgPCAxNjApIHJldHVyblxuICBzdGF0ZS50ZXJtaW5hbEhlaWdodCA9IG5leHRcbiAgbm90aWZ5KClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsb3NlUGFuZWwoKSB7XG4gIGlmICghc3RhdGUucGFuZWwpIHJldHVyblxuICB3aW5kb3cuY2xlYXJUaW1lb3V0KGNsb3NlVGltZXIpXG4gIHN0YXRlLmNsb3NpbmcgPSB0cnVlXG4gIHN0YXRlLnNldHRpbmdzT3BlbiA9IGZhbHNlXG4gIG5vdGlmeSgpXG4gIGNsb3NlVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgc3RhdGUucGFuZWwgPSBudWxsXG4gICAgc3RhdGUuY2xvc2luZyA9IGZhbHNlXG4gICAgbm90aWZ5KClcbiAgfSwgMjAwKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0RWRpdG9yV2lkdGgod2lkdGgpIHtcbiAgY29uc3QgbmV4dCA9IE1hdGgucm91bmQoTnVtYmVyKHdpZHRoKSB8fCAwKVxuICBpZiAobmV4dCA8PSAwIHx8IHN0YXRlLmVkaXRvcldpZHRoID09PSBuZXh0KSB7XG4gICAgaWYgKG5leHQgPiAwKSBzZXRQcmVmcyh7IGVkaXRvcldpZHRoOiBuZXh0IH0pXG4gICAgcmV0dXJuXG4gIH1cbiAgc3RhdGUuZWRpdG9yV2lkdGggPSBuZXh0XG4gIHNldFByZWZzKHsgZWRpdG9yV2lkdGg6IG5leHQgfSlcbiAgbm90aWZ5KClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbGxhcHNlRWRpdG9yKCkge1xuICBzdGF0ZS5lZGl0b3JDb2xsYXBzZWQgPSB0cnVlXG4gIG5vdGlmeSgpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBleHBhbmRFZGl0b3IoKSB7XG4gIHN0YXRlLmVkaXRvckNvbGxhcHNlZCA9IGZhbHNlXG4gIG5vdGlmeSgpXG59XG5cbmZ1bmN0aW9uIHVzZVN0b3JlKCkge1xuICBjb25zdCBbLCByZWRyYXddID0gdXNlU3RhdGUoMClcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBsaXN0ZW5lciA9ICgpID0+IHJlZHJhdygodmFsdWUpID0+IHZhbHVlICsgMSlcbiAgICBzdGF0ZS5saXN0ZW5lcnMuYWRkKGxpc3RlbmVyKVxuICAgIHJldHVybiAoKSA9PiBzdGF0ZS5saXN0ZW5lcnMuZGVsZXRlKGxpc3RlbmVyKVxuICB9LCBbXSlcbiAgcmV0dXJuIHN0YXRlXG59XG5cbmZ1bmN0aW9uIHVpSWNvbihraW5kKSB7XG4gIGNvbnN0IHBhdGhzID0ge1xuICAgIGNsb3NlOiAnPHBhdGggZD1cIm02IDYgMTIgMTJNMTggNiA2IDE4XCIvPicsXG4gICAgY2hldnJvbjogJzxwYXRoIGQ9XCJtOSA3IDUgNS01IDVcIi8+JyxcbiAgICBjb2xsYXBzZTogJzxwYXRoIGQ9XCJtOSA2IDYgNi02IDZNMTUgNmw2IDYtNiA2XCIvPicsXG4gICAgZXhwYW5kOiAnPHBhdGggZD1cIk0xNSA2IDkgMTJsNiA2TTkgNiAzIDEybDYgNlwiLz4nLFxuICAgIGdlYXI6ICc8Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjNcIi8+PHBhdGggZD1cIk0xMiAzLjV2Mi4yTTEyIDE4LjNWMjAuNU00LjkgNi41bDEuNiAxLjZNMTcuNSAxNS45bDEuNiAxLjZNMy41IDEyaDIuMk0xOC4zIDEySDIwLjVNNC45IDE3LjVsMS42LTEuNk0xNy41IDguMWwxLjYtMS42XCIvPicsXG4gICAgZXh0ZXJuYWw6ICc8cGF0aCBkPVwiTTE0IDVoNXY1TTE5IDVsLTggOE0xMCA1SDYuNUExLjUgMS41IDAgMCAwIDUgNi41djExQTEuNSAxLjUgMCAwIDAgNi41IDE5aDExYTEuNSAxLjUgMCAwIDAgMS41LTEuNVYxNFwiLz4nLFxuICAgIHN1bjogJzxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiNFwiLz48cGF0aCBkPVwiTTEyIDN2Mk0xMiAxOXYyTTQuMiA0LjJsMS40IDEuNE0xOC40IDE4LjRsMS40IDEuNE0zIDEyaDJNMTkgMTJoMk00LjIgMTkuOGwxLjQtMS40TTE4LjQgNS42bDEuNC0xLjRcIi8+JyxcbiAgICBtb29uOiAnPHBhdGggZD1cIk0xNiA0LjVBNy41IDcuNSAwIDEgMCAyMCAxNCA2IDYgMCAwIDEgMTYgNC41elwiLz4nLFxuICAgIGRpc3BsYXk6ICc8cmVjdCB4PVwiM1wiIHk9XCI1XCIgd2lkdGg9XCIxOFwiIGhlaWdodD1cIjEyXCIgcng9XCIxLjVcIi8+PHBhdGggZD1cIk04IDE5aDhNMTIgMTd2MlwiLz4nLFxuICAgIHNhdmU6ICc8cGF0aCBkPVwiTTUgNWgxMWwzIDN2MTFINXpcIi8+PHBhdGggZD1cIk04IDV2NWg3VjVNOCAxOXYtNmg4djZcIi8+JyxcbiAgICB0ZXJtaW5hbDogJzxwYXRoIGQ9XCJtNCA3IDUgNS01IDVcIi8+PHBhdGggZD1cIk0xMiAxN2g4XCIvPicsXG4gIH1cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7XG4gICAgY2xhc3NOYW1lOiBgd2YtaWNvbiB3Zi11aS1pY29uJHtraW5kID09PSAnY2hldnJvbicgPyAnIHdmLWNoZXZyb24nIDogJyd9YCxcbiAgICAnYXJpYS1oaWRkZW4nOiB0cnVlLFxuICAgIGRhbmdlcm91c2x5U2V0SW5uZXJIVE1MOiB7IF9faHRtbDogYDxzdmcgdmlld0JveD1cIjAgMCAyNCAyNFwiPiR7cGF0aHNba2luZF0gPz8gcGF0aHMuY2xvc2V9PC9zdmc+YCB9LFxuICB9KVxufVxuXG5mdW5jdGlvbiBmaWxlR2x5cGgobmFtZSkge1xuICBjb25zdCBpY29uID0gc2V0aUZpbGVJY29uKG5hbWUsIHN0YXRlLnRoZW1lID09PSAnbGlnaHQnKVxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHtcbiAgICBjbGFzc05hbWU6ICd3Zi1pY29uIHdmLXNldGknLFxuICAgICdhcmlhLWhpZGRlbic6IHRydWUsXG4gICAgc3R5bGU6IHsgY29sb3I6IGljb24uY29sb3IgfSxcbiAgfSwgaWNvbi5jaGFyKVxufVxuXG5mdW5jdGlvbiBmb2xkZXJHbHlwaChvcGVuKSB7XG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywge1xuICAgIGNsYXNzTmFtZTogJ3dmLWljb24gd2YtZmlsZS1pY29uJyxcbiAgICAnYXJpYS1oaWRkZW4nOiB0cnVlLFxuICAgIGRhbmdlcm91c2x5U2V0SW5uZXJIVE1MOiB7IF9faHRtbDogZm9sZGVySWNvblN2ZyhvcGVuKSB9LFxuICB9KVxufVxuXG5mdW5jdGlvbiBwb3NpeCh2YWx1ZSkge1xuICBsZXQgdGV4dCA9IFN0cmluZyh2YWx1ZSB8fCAnJykudHJpbSgpXG4gIHRleHQgPSB0ZXh0LnJlcGxhY2UoL15bJ1wiYF0rfFsnXCJgXSskL2csICcnKVxuICBpZiAodGV4dC5zdGFydHNXaXRoKCdmaWxlOi8vJykpIHtcbiAgICB0cnkge1xuICAgICAgdGV4dCA9IGRlY29kZVVSSUNvbXBvbmVudChuZXcgVVJMKHRleHQpLnBhdGhuYW1lKVxuICAgICAgaWYgKC9eXFwvW0EtWmEtel06Ly50ZXN0KHRleHQpKSB0ZXh0ID0gdGV4dC5zbGljZSgxKVxuICAgIH0gY2F0Y2ggeyAvKiBrZWVwIG9yaWdpbmFsICovIH1cbiAgfVxuICB0ZXh0ID0gdGV4dC5yZXBsYWNlKC9cXFxcL2csICcvJylcbiAgdGV4dCA9IHRleHQucmVwbGFjZSgvWzojXUw/XFxkKyhbOixdXFxkKyk/JC8sICcnKVxuICByZXR1cm4gdGV4dFxufVxuXG5mdW5jdGlvbiBzZXNzaW9uQ3dkKHdvcmtzcGFjZXMpIHtcbiAgY29uc3Qgc2Vzc2lvbnMgPSB3b3Jrc3BhY2VzPy5zZXNzaW9ucz8ubGlzdD8uZ2V0U25hcHNob3Q/LigpXG4gIGNvbnN0IGN1cnJlbnQgPSBzZXNzaW9ucz8uY3VycmVudFxuICByZXR1cm4gKGN1cnJlbnQgJiYgc2Vzc2lvbnM/LmJ5SWQ/LltjdXJyZW50XT8uY3dkKSB8fCAnJ1xufVxuXG5mdW5jdGlvbiBpbnNpZGVSb290KHJvb3QsIGZ1bGwpIHtcbiAgY29uc3QgYmFzZSA9IHBvc2l4KHJvb3QpLnJlcGxhY2UoL1xcLyQvLCAnJykudG9Mb3dlckNhc2UoKVxuICBjb25zdCBwYXRoID0gcG9zaXgoZnVsbCkudG9Mb3dlckNhc2UoKVxuICByZXR1cm4gQm9vbGVhbihiYXNlKSAmJiAocGF0aCA9PT0gYmFzZSB8fCBwYXRoLnN0YXJ0c1dpdGgoYCR7YmFzZX0vYCkpXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBvcGVuQWJzb2x1dGVJbkNhbnZhcyhhYnNQYXRoLCB3b3Jrc3BhY2VzKSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcG9zaXhGdWxsID0gcG9zaXgoYWJzUGF0aClcbiAgICBpZiAoIXBvc2l4RnVsbCkgdGhyb3cgbmV3IEVycm9yKCdlbXB0eSBwYXRoJylcbiAgICBjb25zdCBpdGVtcyA9IHdvcmtzcGFjZXM/Lmxpc3Q/LmdldFNuYXBzaG90Py4oKT8uaXRlbXMgPz8gW11cbiAgICBjb25zdCBjd2QgPSBzZXNzaW9uQ3dkKHdvcmtzcGFjZXMpXG4gICAgY29uc3QgbG9va3NBYnNvbHV0ZSA9IC9eW0EtWmEtel06Ly50ZXN0KHBvc2l4RnVsbCkgfHwgcG9zaXhGdWxsLnN0YXJ0c1dpdGgoJy8nKVxuICAgIGNvbnN0IG1hdGNoID0gaXRlbXMuZmluZCgoaXRlbSkgPT4gaW5zaWRlUm9vdChpdGVtLnBhdGgsIGxvb2tzQWJzb2x1dGUgPyBwb3NpeEZ1bGwgOiBgJHtwb3NpeChpdGVtLnBhdGgpfS8ke3Bvc2l4RnVsbH1gKSlcbiAgICBsZXQgcm9vdCA9IG1hdGNoPy5wYXRoIHx8IGN3ZCB8fCBzdGF0ZS5yb290IHx8IGl0ZW1zWzBdPy5wYXRoIHx8ICcnXG4gICAgbGV0IHJlbCA9IGxvb2tzQWJzb2x1dGVcbiAgICAgID8gKGluc2lkZVJvb3Qocm9vdCwgcG9zaXhGdWxsKSA/IHBvc2l4RnVsbC5zbGljZShwb3NpeChyb290KS5sZW5ndGgpLnJlcGxhY2UoL15cXC8vLCAnJykgOiBwb3NpeEZ1bGwpXG4gICAgICA6IHBvc2l4RnVsbC5yZXBsYWNlKC9eXFwuXFwvLywgJycpXG4gICAgaWYgKGxvb2tzQWJzb2x1dGUgJiYgcm9vdCAmJiAhaW5zaWRlUm9vdChyb290LCBwb3NpeEZ1bGwpKSB7XG4gICAgICByZWwgPSBwb3NpeEZ1bGwuc3BsaXQoJy8nKS5maWx0ZXIoQm9vbGVhbikucG9wKCkgfHwgcG9zaXhGdWxsXG4gICAgICByb290ID0gcG9zaXhGdWxsLnNsaWNlKDAsIHBvc2l4RnVsbC5sZW5ndGggLSByZWwubGVuZ3RoKS5yZXBsYWNlKC9cXC8kLywgJycpXG4gICAgfVxuICAgIGNvbnN0IG5hbWUgPSBwb3NpeChyZWwpLnNwbGl0KCcvJykuZmlsdGVyKEJvb2xlYW4pLnBvcCgpIHx8IHJlbFxuICAgIGlmIChyb290KSBzdGF0ZS5yb290ID0gcm9vdFxuICAgIHN0YXRlLmVkaXRvckNvbGxhcHNlZCA9IGZhbHNlXG4gICAgYXdhaXQgb3BlbkZpbGUocm9vdCwgeyBuYW1lLCBwYXRoOiByZWwgfHwgbmFtZSB9KVxuICB9IGNhdGNoIChyZWFzb24pIHtcbiAgICB3aW5kb3cuYWxlcnQoYFx1NjVFMFx1NkNENVx1NTcyOFx1NzUzQlx1Njc3Rlx1NEUyRFx1NjI1M1x1NUYwMFx1RkYxQSR7cmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6IFN0cmluZyhyZWFzb24pfWApXG4gICAgdGhyb3cgcmVhc29uXG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZEpzb24ocmVzcG9uc2UpIHtcbiAgY29uc3QgdGV4dCA9IGF3YWl0IHJlc3BvbnNlLnRleHQoKVxuICBsZXQgZGF0YSA9IHt9XG4gIHRyeSB7XG4gICAgZGF0YSA9IHRleHQgPyBKU09OLnBhcnNlKHRleHQpIDoge31cbiAgfSBjYXRjaCB7XG4gICAgdGhyb3cgbmV3IEVycm9yKHJlc3BvbnNlLm9rID8gJ1x1NzZFRVx1NUY1NVx1NjNBNVx1NTNFM1x1OEZENFx1NTZERVx1NEU4Nlx1N0Y1MVx1OTg3NVx1ODAwQ1x1NEUwRFx1NjYyRlx1NjU4N1x1NEVGNlx1NTIxN1x1ODg2OFx1RkYwQ1x1OEJGN1x1OTFDRFx1NTQyRiBkc2ggd2ViJyA6IGBIVFRQICR7cmVzcG9uc2Uuc3RhdHVzfWApXG4gIH1cbiAgaWYgKCFyZXNwb25zZS5vaykgdGhyb3cgbmV3IEVycm9yKGRhdGEuZXJyb3IgPz8gYEhUVFAgJHtyZXNwb25zZS5zdGF0dXN9YClcbiAgcmV0dXJuIGRhdGFcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxpc3REaXIocm9vdCwgcGF0aCwgc2lnbmFsKSB7XG4gIGlmICghcm9vdCkgdGhyb3cgbmV3IEVycm9yKCdcdTY3MkFcdTYyN0VcdTUyMzBcdTVERTVcdTRGNUNcdTUzM0FcdThERUZcdTVGODQnKVxuICBjb25zdCBwYXJhbXMgPSBuZXcgVVJMU2VhcmNoUGFyYW1zKClcbiAgcGFyYW1zLnNldCgncm9vdCcsIHJvb3QpXG4gIGlmIChwYXRoICYmIHBhdGggIT09ICcuJykgcGFyYW1zLnNldCgncGF0aCcsIHBhdGgpXG4gIGNvbnN0IGRhdGEgPSBhd2FpdCByZWFkSnNvbihhd2FpdCBmZXRjaChgJHtUUkVFfT8ke3BhcmFtc31gLCBzaWduYWwgPyB7IHNpZ25hbCB9IDogdW5kZWZpbmVkKSlcbiAgaWYgKCFBcnJheS5pc0FycmF5KGRhdGEuZmlsZXMpKSB0aHJvdyBuZXcgRXJyb3IoJ1x1NzZFRVx1NUY1NVx1NTIxN1x1ODg2OFx1NjgzQ1x1NUYwRlx1NjVFMFx1NjU0OCcpXG4gIHJldHVybiBkYXRhLmZpbGVzXG59XG5cbmFzeW5jIGZ1bmN0aW9uIG9wZW5GaWxlKHJvb3QsIGZpbGUpIHtcbiAgY29uc3QgZGF0YSA9IGF3YWl0IHJlYWRKc29uKGF3YWl0IGZldGNoKEZJTEUsIHtcbiAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICBoZWFkZXJzOiB7ICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicgfSxcbiAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHJvb3QsIHBhdGg6IGZpbGUucGF0aCB9KSxcbiAgfSkpXG4gIGNvbnN0IGNvbnRlbnQgPSBkYXRhLmNvbnRlbnQgPz8gJydcbiAgY29uc3QgZXhpc3RpbmcgPSBzdGF0ZS50YWJzLmZpbmQoKHRhYikgPT4gdGFiLnBhdGggPT09IGZpbGUucGF0aCAmJiB0YWIucm9vdCA9PT0gcm9vdClcbiAgaWYgKCFleGlzdGluZykge1xuICAgIHN0YXRlLnRhYnMgPSBbLi4uc3RhdGUudGFicywge1xuICAgICAgbmFtZTogZmlsZS5uYW1lLFxuICAgICAgcGF0aDogZmlsZS5wYXRoLFxuICAgICAgcm9vdCxcbiAgICAgIGNvbnRlbnQsXG4gICAgICBzYXZlZDogY29udGVudCxcbiAgICB9XVxuICB9XG4gIHN0YXRlLmFjdGl2ZVBhdGggPSBmaWxlLnBhdGhcbiAgc3RhdGUuZWRpdG9yQ29sbGFwc2VkID0gZmFsc2VcbiAgbm90aWZ5KClcbn1cblxuYXN5bmMgZnVuY3Rpb24gb3BlbkluU3lzdGVtKHRhYikge1xuICBhd2FpdCByZWFkSnNvbihhd2FpdCBmZXRjaChPUEVOX1NZU1RFTSwge1xuICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgIGhlYWRlcnM6IHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9LFxuICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcm9vdDogdGFiLnJvb3QsIHBhdGg6IHRhYi5wYXRoIH0pLFxuICB9KSlcbn1cblxuZnVuY3Rpb24gVHJlZU5vZGUoeyBmaWxlLCBkZXB0aCwgcm9vdCB9KSB7XG4gIGNvbnN0IGN1cnJlbnQgPSB1c2VTdG9yZSgpXG4gIGNvbnN0IFtvcGVuLCBzZXRPcGVuXSA9IHVzZVN0YXRlKGZhbHNlKVxuICBjb25zdCBbY2hpbGRyZW4sIHNldENoaWxkcmVuXSA9IHVzZVN0YXRlKG51bGwpXG4gIGNvbnN0IFtlcnJvciwgc2V0RXJyb3JdID0gdXNlU3RhdGUoJycpXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFmaWxlLmlzRGlyZWN0b3J5IHx8ICFvcGVuIHx8IGNoaWxkcmVuICE9PSBudWxsKSByZXR1cm5cbiAgICBsZXQgY2FuY2VsbGVkID0gZmFsc2VcbiAgICBsaXN0RGlyKHJvb3QsIGZpbGUucGF0aCkudGhlbigoZmlsZXMpID0+IHtcbiAgICAgIGlmICghY2FuY2VsbGVkKSB7IHNldENoaWxkcmVuKGZpbGVzKTsgc2V0RXJyb3IoJycpIH1cbiAgICB9KS5jYXRjaCgocmVhc29uKSA9PiB7XG4gICAgICBpZiAoIWNhbmNlbGxlZCkgc2V0RXJyb3IocmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6ICdcdTY1RTBcdTZDRDVcdThCRkJcdTUzRDZcdTc2RUVcdTVGNTUnKVxuICAgIH0pXG4gICAgcmV0dXJuICgpID0+IHsgY2FuY2VsbGVkID0gdHJ1ZSB9XG4gIH0sIFtvcGVuLCBmaWxlLnBhdGgsIGZpbGUuaXNEaXJlY3RvcnksIHJvb3QsIGNoaWxkcmVuXSlcblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChSZWFjdC5GcmFnbWVudCwgbnVsbCxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgIGNsYXNzTmFtZTogYHdmLXJvdyR7Y3VycmVudC5hY3RpdmVQYXRoID09PSBmaWxlLnBhdGggPyAnIGlzLWFjdGl2ZScgOiAnJ30ke29wZW4gPyAnIGlzLW9wZW4nIDogJyd9YCxcbiAgICAgIHN0eWxlOiB7IHBhZGRpbmdMZWZ0OiBgJHsxMCArIGRlcHRoICogMTR9cHhgIH0sXG4gICAgICBkcmFnZ2FibGU6IHRydWUsXG4gICAgICB0aXRsZTogJ1x1NjJENlx1NTIzMFx1OEY5M1x1NTE2NVx1Njg0Nlx1NTNFRlx1NUYxNVx1NzUyOFx1NkI2NFx1OERFRlx1NUY4NCcsXG4gICAgICBvbkRyYWdTdGFydDogKGV2ZW50KSA9PiB7XG4gICAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXG4gICAgICAgIHdyaXRlRmlsZURyYWcoZXZlbnQsIHsgLi4uZmlsZSwgcm9vdCB9KVxuICAgICAgfSxcbiAgICAgIG9uQ2xpY2s6ICgpID0+IHtcbiAgICAgICAgaWYgKGZpbGUuaXNEaXJlY3RvcnkpIHNldE9wZW4oKHZhbHVlKSA9PiAhdmFsdWUpXG4gICAgICAgIGVsc2Ugb3BlbkZpbGUocm9vdCwgZmlsZSlcbiAgICAgIH0sXG4gICAgfSxcbiAgICAgIGZpbGUuaXNEaXJlY3RvcnlcbiAgICAgICAgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6IGB3Zi10dXJuJHtvcGVuID8gJyBpcy1vcGVuJyA6ICcnfWAgfSwgdWlJY29uKCdjaGV2cm9uJykpXG4gICAgICAgIDogUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiAnd2YtdHVybicgfSksXG4gICAgICBmaWxlLmlzRGlyZWN0b3J5ID8gZm9sZGVyR2x5cGgob3BlbikgOiBmaWxlR2x5cGgoZmlsZS5uYW1lKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLW5hbWUnIH0sIGZpbGUubmFtZSksXG4gICAgKSxcbiAgICBlcnJvciA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtZXJyb3InLCBzdHlsZTogeyBtYXJnaW5MZWZ0OiBgJHsyNCArIGRlcHRoICogMTR9cHhgIH0gfSwgZXJyb3IpIDogbnVsbCxcbiAgICBvcGVuICYmIGNoaWxkcmVuID8gY2hpbGRyZW4ubWFwKChjaGlsZCkgPT4gUmVhY3QuY3JlYXRlRWxlbWVudChUcmVlTm9kZSwge1xuICAgICAga2V5OiBjaGlsZC5wYXRoLFxuICAgICAgZmlsZTogY2hpbGQsXG4gICAgICBkZXB0aDogZGVwdGggKyAxLFxuICAgICAgcm9vdCxcbiAgICB9KSkgOiBudWxsLFxuICApXG59XG5cbmZ1bmN0aW9uIEZpbGVUcmVlKCkge1xuICBjb25zdCBjdXJyZW50ID0gdXNlU3RvcmUoKVxuICBjb25zdCBbZmlsZXMsIHNldEZpbGVzXSA9IHVzZVN0YXRlKFtdKVxuICBjb25zdCBbZXJyb3IsIHNldEVycm9yXSA9IHVzZVN0YXRlKCcnKVxuICBjb25zdCBbbG9hZGluZywgc2V0TG9hZGluZ10gPSB1c2VTdGF0ZSh0cnVlKVxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGxldCBjYW5jZWxsZWQgPSBmYWxzZVxuICAgIHNldExvYWRpbmcodHJ1ZSlcbiAgICBsaXN0RGlyKGN1cnJlbnQucm9vdCwgJy4nKS50aGVuKChpdGVtcykgPT4ge1xuICAgICAgaWYgKCFjYW5jZWxsZWQpIHsgc2V0RmlsZXMoaXRlbXMpOyBzZXRFcnJvcignJyk7IHNldExvYWRpbmcoZmFsc2UpIH1cbiAgICB9KS5jYXRjaCgocmVhc29uKSA9PiB7XG4gICAgICBpZiAoIWNhbmNlbGxlZCkge1xuICAgICAgICBzZXRGaWxlcyhbXSlcbiAgICAgICAgc2V0RXJyb3IocmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6ICdcdTY1RTBcdTZDRDVcdThCRkJcdTUzRDZcdTVERTVcdTRGNUNcdTUzM0EnKVxuICAgICAgICBzZXRMb2FkaW5nKGZhbHNlKVxuICAgICAgfVxuICAgIH0pXG4gICAgcmV0dXJuICgpID0+IHsgY2FuY2VsbGVkID0gdHJ1ZSB9XG4gIH0sIFtjdXJyZW50LnJvb3RdKVxuXG4gIGlmIChjdXJyZW50LnNldHRpbmdzT3Blbikge1xuICAgIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KEZpbGVTZXR0aW5nc1BhZ2UsIHtcbiAgICAgIG9uQmFjazogKCkgPT4geyBzdGF0ZS5zZXR0aW5nc09wZW4gPSBmYWxzZTsgbm90aWZ5KCkgfSxcbiAgICAgIG9uQ2hhbmdlOiAobmV4dCkgPT4gYXBwbHlUaGVtZShuZXh0LnRoZW1lKSxcbiAgICB9KVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtdHJlZScgfSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLXRvb2xiYXInIH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6ICd3Zi10b29sYmFyLXRpdGxlJyB9LCAnXHU2NTg3XHU0RUY2JyksXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICAgIHR5cGU6ICdidXR0b24nLFxuICAgICAgICBjbGFzc05hbWU6IGB3Zi1pY29uLWJ0biR7Y3VycmVudC50ZXJtaW5hbE9wZW4gPyAnIGlzLW9uJyA6ICcnfWAsXG4gICAgICAgIHRpdGxlOiBjdXJyZW50LnRlcm1pbmFsT3BlbiA/ICdcdTUxNzNcdTk1RURcdTdFQzhcdTdBRUYnIDogJ1x1NjI1M1x1NUYwMFx1N0VDOFx1N0FFRicsXG4gICAgICAgICdhcmlhLWxhYmVsJzogY3VycmVudC50ZXJtaW5hbE9wZW4gPyAnXHU1MTczXHU5NUVEXHU3RUM4XHU3QUVGJyA6ICdcdTYyNTNcdTVGMDBcdTdFQzhcdTdBRUYnLFxuICAgICAgICAnYXJpYS1wcmVzc2VkJzogY3VycmVudC50ZXJtaW5hbE9wZW4sXG4gICAgICAgIG9uQ2xpY2s6ICgpID0+IChjdXJyZW50LnRlcm1pbmFsT3BlbiA/IGNsb3NlVGVybWluYWwoKSA6IG9wZW5UZXJtaW5hbChjdXJyZW50LnJvb3QpKSxcbiAgICAgIH0sIHVpSWNvbigndGVybWluYWwnKSksXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICAgIHR5cGU6ICdidXR0b24nLFxuICAgICAgICBjbGFzc05hbWU6ICd3Zi1pY29uLWJ0bicsXG4gICAgICAgIHRpdGxlOiAnXHU4QkJFXHU3RjZFJyxcbiAgICAgICAgb25DbGljazogKCkgPT4geyBzdGF0ZS5zZXR0aW5nc09wZW4gPSB0cnVlOyBub3RpZnkoKSB9LFxuICAgICAgfSwgdWlJY29uKCdnZWFyJykpLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywgeyB0eXBlOiAnYnV0dG9uJywgY2xhc3NOYW1lOiAnd2YtaWNvbi1idG4nLCB0aXRsZTogJ1x1NTE3M1x1OTVFRFx1NjU4N1x1NEVGNlx1NjgxMScsIG9uQ2xpY2s6IGNsb3NlUGFuZWwgfSwgdWlJY29uKCdjbG9zZScpKSxcbiAgICApLFxuICAgIGVycm9yID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1lcnJvcicgfSwgYFx1NjVFMFx1NkNENVx1OEJGQlx1NTNENlx1NjcyQ1x1NTczMFx1NURFNVx1NEY1Q1x1NTMzQVx1RkYxQSR7ZXJyb3J9YCkgOiBudWxsLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtbGlzdCcgfSxcbiAgICAgIGZpbGVzLm1hcCgoZmlsZSkgPT4gUmVhY3QuY3JlYXRlRWxlbWVudChUcmVlTm9kZSwgeyBrZXk6IGZpbGUucGF0aCwgZmlsZSwgZGVwdGg6IDAsIHJvb3Q6IGN1cnJlbnQucm9vdCB9KSksXG4gICAgICBsb2FkaW5nID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1tdXRlZCcgfSwgJ1x1NkI2M1x1NTcyOFx1OEJGQlx1NTNENlx1NURFNVx1NEY1Q1x1NTMzQVx1MjAyNicpIDogbnVsbCxcbiAgICAgICFsb2FkaW5nICYmICFlcnJvciAmJiBmaWxlcy5sZW5ndGggPT09IDAgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLW11dGVkJyB9LCBgXHU2QjY0XHU3NkVFXHU1RjU1XHU0RTNBXHU3QTdBJHtjdXJyZW50LnJvb3QgPyBgXHVGRjA4JHtjdXJyZW50LnJvb3R9XHVGRjA5YCA6ICcnfWApIDogbnVsbCxcbiAgICApLFxuICApXG59XG5cbmZ1bmN0aW9uIGNsb3NlVGFiKHRhYikge1xuICBjb25zdCBkaXJ0eSA9IHRhYi5jb250ZW50ICE9PSB0YWIuc2F2ZWRcbiAgaWYgKGRpcnR5ICYmICF3aW5kb3cuY29uZmlybShgJHt0YWIubmFtZX0gXHU2NzA5XHU2NzJBXHU0RkREXHU1QjU4XHU3Njg0XHU2NkY0XHU2NTM5XHVGRjBDXHU3ODZFXHU1QjlBXHU1MTczXHU5NUVEXHVGRjFGYCkpIHJldHVyblxuICBzdGF0ZS50YWJzID0gc3RhdGUudGFicy5maWx0ZXIoKGl0ZW0pID0+IGl0ZW0ucGF0aCAhPT0gdGFiLnBhdGggfHwgaXRlbS5yb290ICE9PSB0YWIucm9vdClcbiAgaWYgKHN0YXRlLmFjdGl2ZVBhdGggPT09IHRhYi5wYXRoKSBzdGF0ZS5hY3RpdmVQYXRoID0gc3RhdGUudGFicy5hdCgtMSk/LnBhdGggPz8gbnVsbFxuICBub3RpZnkoKVxufVxuXG5mdW5jdGlvbiBhY3RpdmVUYWIoKSB7XG4gIHJldHVybiBzdGF0ZS50YWJzLmZpbmQoKHRhYikgPT4gdGFiLnBhdGggPT09IHN0YXRlLmFjdGl2ZVBhdGgpID8/IG51bGxcbn1cblxuZnVuY3Rpb24gaXNTYXZlSG90a2V5KGV2ZW50KSB7XG4gIGlmICghKGV2ZW50LmN0cmxLZXkgfHwgZXZlbnQubWV0YUtleSkgfHwgZXZlbnQuYWx0S2V5IHx8IGV2ZW50LnNoaWZ0S2V5IHx8IGV2ZW50LnJlcGVhdCkgcmV0dXJuIGZhbHNlXG4gIHJldHVybiBldmVudC5jb2RlID09PSAnS2V5UycgfHwgU3RyaW5nKGV2ZW50LmtleSkudG9Mb3dlckNhc2UoKSA9PT0gJ3MnXG59XG5cbmZ1bmN0aW9uIHRhYkNvbnRlbnQodGFiKSB7XG4gIGNvbnN0IGFyZWEgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCd0ZXh0YXJlYS53Zi1jb2RlJylcbiAgaWYgKGFyZWEgJiYgc3RhdGUuYWN0aXZlUGF0aCA9PT0gdGFiLnBhdGgpIHJldHVybiBhcmVhLnZhbHVlXG4gIHJldHVybiB0YWI/LmNvbnRlbnQgPz8gJydcbn1cblxuYXN5bmMgZnVuY3Rpb24gc2F2ZVRhYih0YWIpIHtcbiAgaWYgKCF0YWIpIHJldHVyblxuICBpZiAoc3RhdGUuYWdlbnRSdW5uaW5nKSB0aHJvdyBuZXcgRXJyb3IoJ1x1NjY3QVx1ODBGRFx1NEY1M1x1NzUxRlx1NjIxMFx1NEUyRFx1RkYwQ1x1NjY4Mlx1NEUwRFx1ODBGRFx1NEZERFx1NUI1OCcpXG4gIGNvbnN0IGNvbnRlbnQgPSB0YWJDb250ZW50KHRhYilcbiAgY29uc3QgY29udHJvbGxlciA9IHR5cGVvZiBBYm9ydENvbnRyb2xsZXIgPT09ICdmdW5jdGlvbicgPyBuZXcgQWJvcnRDb250cm9sbGVyKCkgOiBudWxsXG4gIGNvbnN0IHRpbWVyID0gY29udHJvbGxlciA/IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IGNvbnRyb2xsZXIuYWJvcnQoKSwgMjAwMDApIDogMFxuICB0cnkge1xuICAgIGNvbnN0IHBheWxvYWQgPSBKU09OLnN0cmluZ2lmeSh7IHJvb3Q6IHRhYi5yb290LCBwYXRoOiB0YWIucGF0aCwgY29udGVudCB9KVxuICAgIGNvbnN0IGhlYWRlcnMgPSB7ICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicgfVxuICAgIGxldCByZXNwb25zZSA9IGF3YWl0IGZldGNoKFdSSVRFLCB7IG1ldGhvZDogJ1BPU1QnLCBoZWFkZXJzLCBib2R5OiBwYXlsb2FkLCBzaWduYWw6IGNvbnRyb2xsZXI/LnNpZ25hbCB9KVxuICAgIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICAgIHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goRklMRSwgeyBtZXRob2Q6ICdQT1NUJywgaGVhZGVycywgYm9keTogcGF5bG9hZCwgc2lnbmFsOiBjb250cm9sbGVyPy5zaWduYWwgfSlcbiAgICB9XG4gICAgY29uc3QgZGF0YSA9IGF3YWl0IHJlYWRKc29uKHJlc3BvbnNlKVxuICAgIGlmIChkYXRhLnNhdmVkICE9PSB0cnVlKSB0aHJvdyBuZXcgRXJyb3IoJ1x1NzhDMVx1NzZEOFx1NjcyQVx1Nzg2RVx1OEJBNFx1NTE5OVx1NTE2NVx1RkYwQ1x1OEJGN1x1OTFDRFx1NTQyRiBkc2ggd2ViIFx1NTQwRVx1NTE4RFx1NEZERFx1NUI1OCcpXG4gICAgc3RhdGUudGFicyA9IHN0YXRlLnRhYnMubWFwKChpdGVtKSA9PiAoXG4gICAgICBpdGVtLnBhdGggPT09IHRhYi5wYXRoICYmIGl0ZW0ucm9vdCA9PT0gdGFiLnJvb3RcbiAgICAgICAgPyB7IC4uLml0ZW0sIGNvbnRlbnQsIHNhdmVkOiBjb250ZW50IH1cbiAgICAgICAgOiBpdGVtXG4gICAgKSlcbiAgICBub3RpZnkoKVxuICB9IGZpbmFsbHkge1xuICAgIGlmICh0aW1lcikgd2luZG93LmNsZWFyVGltZW91dCh0aW1lcilcbiAgfVxufVxuXG5mdW5jdGlvbiBpc0FkZFNlbGVjdGlvbkhvdGtleShldmVudCkge1xuICBpZiAoIShldmVudC5jdHJsS2V5IHx8IGV2ZW50Lm1ldGFLZXkpIHx8IGV2ZW50LmFsdEtleSB8fCBldmVudC5zaGlmdEtleSB8fCBldmVudC5yZXBlYXQpIHJldHVybiBmYWxzZVxuICByZXR1cm4gZXZlbnQuY29kZSA9PT0gJ0tleUwnIHx8IFN0cmluZyhldmVudC5rZXkpLnRvTG93ZXJDYXNlKCkgPT09ICdsJ1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZUFjdGl2ZUZyb21LZXlib2FyZChldmVudCkge1xuICBpZiAoaXNBZGRTZWxlY3Rpb25Ib3RrZXkoZXZlbnQpKSB7XG4gICAgY29uc3QgYXJlYSA9IGV2ZW50LnRhcmdldD8uY2xvc2VzdD8uKCd0ZXh0YXJlYS53Zi1jb2RlJykgfHwgKGV2ZW50LnRhcmdldD8uY2xhc3NMaXN0Py5jb250YWlucygnd2YtY29kZScpID8gZXZlbnQudGFyZ2V0IDogZG9jdW1lbnQucXVlcnlTZWxlY3RvcigndGV4dGFyZWEud2YtY29kZScpKVxuICAgIGNvbnN0IHRhYiA9IGFjdGl2ZVRhYigpXG4gICAgaWYgKCF0YWIgfHwgIWFyZWEpIHJldHVyblxuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKVxuICAgIGV2ZW50LnN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbj8uKClcbiAgICBhZGRDYW52YXNTZWxlY3Rpb25Ub0NoYXQodGFiLCBhcmVhKVxuICAgIHJldHVyblxuICB9XG4gIGlmICghaXNTYXZlSG90a2V5KGV2ZW50KSkgcmV0dXJuXG4gIGNvbnN0IHRhYiA9IGFjdGl2ZVRhYigpXG4gIGlmICghdGFiKSByZXR1cm5cbiAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICBldmVudC5zdG9wUHJvcGFnYXRpb24oKVxuICBldmVudC5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24/LigpXG4gIGlmIChzdGF0ZS5hZ2VudFJ1bm5pbmcpIHJldHVyblxuICBzYXZlVGFiKHRhYikuY2F0Y2goKHJlYXNvbikgPT4ge1xuICAgIGNvbnN0IG1lc3NhZ2UgPSByZWFzb24/Lm5hbWUgPT09ICdBYm9ydEVycm9yJyA/ICdcdTRGRERcdTVCNThcdThEODVcdTY1RjYnIDogKHJlYXNvbiBpbnN0YW5jZW9mIEVycm9yID8gcmVhc29uLm1lc3NhZ2UgOiAnXHU0RkREXHU1QjU4XHU1OTMxXHU4RDI1JylcbiAgICB3aW5kb3cuYWxlcnQobWVzc2FnZSlcbiAgfSlcbn1cblxuZnVuY3Rpb24gbGluZUxhYmVscyh0ZXh0KSB7XG4gIGNvbnN0IGNvdW50ID0gKFN0cmluZyh0ZXh0KS5tYXRjaCgvXFxuL2cpPy5sZW5ndGggPz8gMCkgKyAxXG4gIGxldCBvdXQgPSAnMSdcbiAgZm9yIChsZXQgaW5kZXggPSAyOyBpbmRleCA8PSBjb3VudDsgaW5kZXggKz0gMSkgb3V0ICs9IGBcXG4ke2luZGV4fWBcbiAgcmV0dXJuIG91dFxufVxuXG5mdW5jdGlvbiBDb2RlRWRpdG9yKHsgdGFiIH0pIHtcbiAgY29uc3QgY3VycmVudCA9IHVzZVN0b3JlKClcbiAgY29uc3QgbG9ja2VkID0gY3VycmVudC5hZ2VudFJ1bm5pbmdcbiAgY29uc3QgcHJlUmVmID0gdXNlUmVmKG51bGwpXG4gIGNvbnN0IGFyZWFSZWYgPSB1c2VSZWYobnVsbClcbiAgY29uc3QgZ3V0dGVyUmVmID0gdXNlUmVmKG51bGwpXG4gIGZ1bmN0aW9uIHN5bmNTY3JvbGwoKSB7XG4gICAgaWYgKHByZVJlZi5jdXJyZW50ICYmIGFyZWFSZWYuY3VycmVudCkge1xuICAgICAgcHJlUmVmLmN1cnJlbnQuc2Nyb2xsVG9wID0gYXJlYVJlZi5jdXJyZW50LnNjcm9sbFRvcFxuICAgICAgcHJlUmVmLmN1cnJlbnQuc2Nyb2xsTGVmdCA9IGFyZWFSZWYuY3VycmVudC5zY3JvbGxMZWZ0XG4gICAgfVxuICAgIGlmIChndXR0ZXJSZWYuY3VycmVudCAmJiBhcmVhUmVmLmN1cnJlbnQpIHtcbiAgICAgIGd1dHRlclJlZi5jdXJyZW50LnNjcm9sbFRvcCA9IGFyZWFSZWYuY3VycmVudC5zY3JvbGxUb3BcbiAgICB9XG4gIH1cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiBgd2YtY29kZS13cmFwJHtsb2NrZWQgPyAnIGlzLXJlYWRvbmx5JyA6ICcnfWAgfSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdwcmUnLCB7IHJlZjogZ3V0dGVyUmVmLCBjbGFzc05hbWU6ICd3Zi1ndXR0ZXInLCAnYXJpYS1oaWRkZW4nOiB0cnVlIH0sIGxpbmVMYWJlbHModGFiLmNvbnRlbnQgPz8gJycpKSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdwcmUnLCB7XG4gICAgICByZWY6IHByZVJlZixcbiAgICAgIGNsYXNzTmFtZTogJ3dmLWNvZGUtaGwnLFxuICAgICAgJ2FyaWEtaGlkZGVuJzogdHJ1ZSxcbiAgICAgIGRhbmdlcm91c2x5U2V0SW5uZXJIVE1MOiB7IF9faHRtbDogYCR7aGlnaGxpZ2h0Q29kZSh0YWIuY29udGVudCA/PyAnJywgdGFiLnBhdGgpfVxcbmAgfSxcbiAgICB9KSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCd0ZXh0YXJlYScsIHtcbiAgICAgIHJlZjogYXJlYVJlZixcbiAgICAgIGNsYXNzTmFtZTogJ3dmLWNvZGUnLFxuICAgICAgdmFsdWU6IHRhYi5jb250ZW50ID8/ICcnLFxuICAgICAgc3BlbGxDaGVjazogZmFsc2UsXG4gICAgICByZWFkT25seTogbG9ja2VkLFxuICAgICAgdGl0bGU6IGxvY2tlZCA/ICdcdTY2N0FcdTgwRkRcdTRGNTNcdTc1MUZcdTYyMTBcdTRFMkRcdUZGMENcdTc1M0JcdTY3N0ZcdTRFM0FcdTUzRUFcdThCRkInIDogJ0N0cmwrUyBcdTRGRERcdTVCNTggXHUwMEI3IEN0cmwrTCBcdTZERkJcdTUyQTBcdTUyMzBcdTVCRjlcdThCRERcdTY4NDYnLFxuICAgICAgb25TY3JvbGw6IHN5bmNTY3JvbGwsXG4gICAgICBvbktleURvd246IGxvY2tlZCA/IHVuZGVmaW5lZCA6IHNhdmVBY3RpdmVGcm9tS2V5Ym9hcmQsXG4gICAgICBvbkNoYW5nZTogbG9ja2VkID8gdW5kZWZpbmVkIDogKGV2ZW50KSA9PiB7XG4gICAgICAgIGNvbnN0IGNvbnRlbnQgPSBldmVudC50YXJnZXQudmFsdWVcbiAgICAgICAgc3RhdGUudGFicyA9IHN0YXRlLnRhYnMubWFwKChpdGVtKSA9PiAoXG4gICAgICAgICAgaXRlbS5wYXRoID09PSB0YWIucGF0aCAmJiBpdGVtLnJvb3QgPT09IHRhYi5yb290ID8geyAuLi5pdGVtLCBjb250ZW50IH0gOiBpdGVtXG4gICAgICAgICkpXG4gICAgICAgIG5vdGlmeSgpXG4gICAgICB9LFxuICAgIH0pLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoU2VsZWN0aW9uQnViYmxlLCB7IHRhYiwgYXJlYVJlZiB9KSxcbiAgKVxufVxuXG5mdW5jdGlvbiBFZGl0b3IoKSB7XG4gIGNvbnN0IGN1cnJlbnQgPSB1c2VTdG9yZSgpXG4gIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnQudGFicy5maW5kKCh0YWIpID0+IHRhYi5wYXRoID09PSBjdXJyZW50LmFjdGl2ZVBhdGgpXG4gIGlmICghY3VycmVudC50YWJzLmxlbmd0aCkgcmV0dXJuIG51bGxcbiAgY29uc3QgbGlnaHQgPSBjdXJyZW50LnRoZW1lID09PSAnbGlnaHQnXG4gIGNvbnN0IGZvbGxvd0hhcm5lc3MgPSBjdXJyZW50LnRoZW1lTW9kZSA9PT0gJ3N5c3RlbSdcbiAgY29uc3QgdGhlbWVDbGFzcyA9IGZvbGxvd0hhcm5lc3MgPyAnJyA6IChsaWdodCA/ICcgaXMtbGlnaHQnIDogJyBpcy1kYXJrJylcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2FzaWRlJywge1xuICAgIGNsYXNzTmFtZTogYHdmLWVkaXRvciR7dGhlbWVDbGFzc31gLFxuICAgICdhcmlhLWxhYmVsJzogJ1x1NURFNVx1NEY1Q1x1NTMzQVx1N0YxNlx1OEY5MVx1NTY2OCcsXG4gIH0sXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi10YWJzJyB9LFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi10YWItc2Nyb2xsJyB9LFxuICAgICAgICBjdXJyZW50LnRhYnMubWFwKCh0YWIpID0+IHtcbiAgICAgICAgICBjb25zdCBkaXJ0eSA9IHRhYi5jb250ZW50ICE9PSB0YWIuc2F2ZWRcbiAgICAgICAgICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgICAgICAga2V5OiBgJHt0YWIucm9vdH06JHt0YWIucGF0aH1gLFxuICAgICAgICAgICAgY2xhc3NOYW1lOiBgd2YtdGFiJHt0YWIucGF0aCA9PT0gY3VycmVudC5hY3RpdmVQYXRoID8gJyBpcy1hY3RpdmUnIDogJyd9JHtkaXJ0eSA/ICcgaXMtZGlydHknIDogJyd9YCxcbiAgICAgICAgICB9LFxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiBgd2YtZGlydHkke2RpcnR5ID8gJyBpcy1vbicgOiAnJ31gLCB0aXRsZTogZGlydHkgPyAnXHU2NzJBXHU0RkREXHU1QjU4JyA6ICcnIH0pLFxuICAgICAgICAgICAgZmlsZUdseXBoKHRhYi5uYW1lKSxcbiAgICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHsgdHlwZTogJ2J1dHRvbicsIGNsYXNzTmFtZTogJ3dmLXRhYi10aXRsZScsIHRpdGxlOiB0YWIucGF0aCwgb25DbGljazogKCkgPT4geyBzdGF0ZS5hY3RpdmVQYXRoID0gdGFiLnBhdGg7IG5vdGlmeSgpIH0gfSwgdGFiLm5hbWUpLFxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywgeyB0eXBlOiAnYnV0dG9uJywgY2xhc3NOYW1lOiAnd2YtdGFiLWNsb3NlJywgdGl0bGU6ICdcdTUxNzNcdTk1RUQnLCBvbkNsaWNrOiAoZXZlbnQpID0+IHsgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7IGNsb3NlVGFiKHRhYikgfSB9LCB1aUljb24oJ2Nsb3NlJykpLFxuICAgICAgICAgIClcbiAgICAgICAgfSksXG4gICAgICApLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1lZGl0b3ItYWN0aW9ucycgfSxcbiAgICAgICAgY3VycmVudC5hZ2VudFJ1bm5pbmcgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6ICd3Zi1yZWFkb25seS1jaGlwJywgdGl0bGU6ICdcdTY2N0FcdTgwRkRcdTRGNTNcdTc1MUZcdTYyMTBcdTRFMkRcdUZGMENcdTc1M0JcdTY3N0ZcdTRFM0FcdTUzRUFcdThCRkInIH0sICdcdTUzRUFcdThCRkInKSA6IG51bGwsXG4gICAgICAgIGFjdGl2ZSA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcbiAgICAgICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgICAgICBjbGFzc05hbWU6IGB3Zi1pY29uLWJ0biR7YWN0aXZlLmNvbnRlbnQgIT09IGFjdGl2ZS5zYXZlZCA/ICcgaXMtb24nIDogJyd9YCxcbiAgICAgICAgICB0aXRsZTogY3VycmVudC5hZ2VudFJ1bm5pbmcgPyAnXHU2NjdBXHU4MEZEXHU0RjUzXHU3NTFGXHU2MjEwXHU0RTJEXHVGRjBDXHU2NjgyXHU0RTBEXHU4MEZEXHU0RkREXHU1QjU4JyA6IChhY3RpdmUuY29udGVudCAhPT0gYWN0aXZlLnNhdmVkID8gJ1x1NEZERFx1NUI1OCAoQ3RybCtTKScgOiAnXHU2Q0ExXHU2NzA5XHU2NzJBXHU0RkREXHU1QjU4XHU3Njg0XHU0RkVFXHU2NTM5JyksXG4gICAgICAgICAgZGlzYWJsZWQ6IGN1cnJlbnQuYWdlbnRSdW5uaW5nIHx8IGFjdGl2ZS5jb250ZW50ID09PSBhY3RpdmUuc2F2ZWQsXG4gICAgICAgICAgb25DbGljazogKCkgPT4gc2F2ZVRhYihhY3RpdmUpLmNhdGNoKChyZWFzb24pID0+IHdpbmRvdy5hbGVydChyZWFzb24gaW5zdGFuY2VvZiBFcnJvciA/IHJlYXNvbi5tZXNzYWdlIDogJ1x1NEZERFx1NUI1OFx1NTkzMVx1OEQyNScpKSxcbiAgICAgICAgfSwgdWlJY29uKCdzYXZlJykpIDogbnVsbCxcbiAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywge1xuICAgICAgICAgIHR5cGU6ICdidXR0b24nLFxuICAgICAgICAgIGNsYXNzTmFtZTogJ3dmLWljb24tYnRuJyxcbiAgICAgICAgICB0aXRsZTogJ1x1NjI5OFx1NTNFMFx1NzUzQlx1Njc3RicsXG4gICAgICAgICAgb25DbGljazogY29sbGFwc2VFZGl0b3IsXG4gICAgICAgIH0sIHVpSWNvbignY29sbGFwc2UnKSksXG4gICAgICApLFxuICAgICksXG4gICAgYWN0aXZlID8gUmVhY3QuY3JlYXRlRWxlbWVudChDb2RlRWRpdG9yLCB7IHRhYjogYWN0aXZlLCBrZXk6IGAke2FjdGl2ZS5yb290fToke2FjdGl2ZS5wYXRofWAgfSkgOiBudWxsLFxuICApXG59XG5cbmZ1bmN0aW9uIHNoZWxsTmFtZShzaGVsbCkge1xuICBjb25zdCBiYXNlID0gU3RyaW5nKHNoZWxsIHx8ICcnKS5yZXBsYWNlKC9cXFxcL2csICcvJykuc3BsaXQoJy8nKS5maWx0ZXIoQm9vbGVhbikucG9wKCkgfHwgJ3NoZWxsJ1xuICByZXR1cm4gYmFzZS5yZXBsYWNlKC9cXC5leGUkL2ksICcnKVxufVxuXG5mdW5jdGlvbiBzaG9ydFBhdGgocGF0aCkge1xuICBjb25zdCBwYXJ0cyA9IFN0cmluZyhwYXRoIHx8ICcnKS5yZXBsYWNlKC9cXFxcL2csICcvJykuc3BsaXQoJy8nKS5maWx0ZXIoQm9vbGVhbilcbiAgaWYgKCFwYXJ0cy5sZW5ndGgpIHJldHVybiAnJ1xuICBpZiAocGFydHMubGVuZ3RoIDw9IDIpIHJldHVybiBTdHJpbmcocGF0aCB8fCAnJylcbiAgcmV0dXJuIGBcdTIwMjYvJHtwYXJ0cy5zbGljZSgtMikuam9pbignLycpfWBcbn1cblxuZnVuY3Rpb24gVGVybWluYWxQYW5lbCgpIHtcbiAgY29uc3QgY3VycmVudCA9IHVzZVN0b3JlKClcbiAgY29uc3QgW3N0YXR1cywgc2V0U3RhdHVzXSA9IHVzZVN0YXRlKHsgY29ubmVjdGVkOiBmYWxzZSwgY3dkOiAnJywgc2hlbGw6ICcnIH0pXG4gIGNvbnN0IFtjb21tYW5kLCBzZXRDb21tYW5kXSA9IHVzZVN0YXRlKCcnKVxuICBjb25zdCBbbGluZXMsIHNldExpbmVzXSA9IHVzZVN0YXRlKFt7IGtpbmQ6ICdtZXRhJywgdGV4dDogJ1x1NkI2M1x1NTcyOFx1OEZERVx1NjNBNVx1NURFNVx1NEY1Q1x1NTMzQVx1N0VDOFx1N0FFRlx1MjAyNicgfV0pXG4gIGNvbnN0IFtidXN5LCBzZXRCdXN5XSA9IHVzZVN0YXRlKGZhbHNlKVxuICBjb25zdCBoaXN0b3J5ID0gdXNlUmVmKFtdKVxuICBjb25zdCBoaXN0b3J5QXQgPSB1c2VSZWYoLTEpXG4gIGNvbnN0IGRyYWZ0ID0gdXNlUmVmKCcnKVxuICBjb25zdCBsb2dSZWYgPSB1c2VSZWYobnVsbClcbiAgY29uc3QgaW5wdXRSZWYgPSB1c2VSZWYobnVsbClcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBsZXQgY2FuY2VsbGVkID0gZmFsc2VcbiAgICBjb25zdCBxdWVyeSA9IGN1cnJlbnQucm9vdCA/IGA/cm9vdD0ke2VuY29kZVVSSUNvbXBvbmVudChjdXJyZW50LnJvb3QpfWAgOiAnJ1xuICAgIHNldExpbmVzKFt7IGtpbmQ6ICdtZXRhJywgdGV4dDogJ1x1NkI2M1x1NTcyOFx1OEZERVx1NjNBNVx1NURFNVx1NEY1Q1x1NTMzQVx1N0VDOFx1N0FFRlx1MjAyNicgfV0pXG4gICAgZmV0Y2goYCR7VEVSTUlOQUx9JHtxdWVyeX1gKVxuICAgICAgLnRoZW4ocmVhZEpzb24pXG4gICAgICAudGhlbigoZGF0YSkgPT4ge1xuICAgICAgICBpZiAoY2FuY2VsbGVkKSByZXR1cm5cbiAgICAgICAgc2V0U3RhdHVzKGRhdGEpXG4gICAgICAgIHNldExpbmVzKFt7IGtpbmQ6ICdtZXRhJywgdGV4dDogYFx1NURGMlx1OEZERVx1NjNBNSAke3NoZWxsTmFtZShkYXRhLnNoZWxsKX0gXHUwMEI3IFx1NTQ3RFx1NEVFNFx1NTcyOFx1NUY1M1x1NTI0RFx1NURFNVx1NEY1Q1x1NTMzQVx1NzZFRVx1NUY1NVx1NjI2N1x1ODg0Q2AgfV0pXG4gICAgICB9KVxuICAgICAgLmNhdGNoKChyZWFzb24pID0+IHtcbiAgICAgICAgaWYgKCFjYW5jZWxsZWQpIHNldExpbmVzKFt7IGtpbmQ6ICdlcnInLCB0ZXh0OiBgXHU3RUM4XHU3QUVGXHU4RkRFXHU2M0E1XHU1OTMxXHU4RDI1XHVGRjFBJHtyZWFzb24gaW5zdGFuY2VvZiBFcnJvciA/IHJlYXNvbi5tZXNzYWdlIDogU3RyaW5nKHJlYXNvbil9YCB9XSlcbiAgICAgIH0pXG4gICAgcmV0dXJuICgpID0+IHsgY2FuY2VsbGVkID0gdHJ1ZSB9XG4gIH0sIFtjdXJyZW50LnJvb3RdKVxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IG5vZGUgPSBsb2dSZWYuY3VycmVudFxuICAgIGlmIChub2RlKSBub2RlLnNjcm9sbFRvcCA9IG5vZGUuc2Nyb2xsSGVpZ2h0XG4gIH0sIFtsaW5lcywgYnVzeV0pXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKHN0YXR1cy5jb25uZWN0ZWQpIGlucHV0UmVmLmN1cnJlbnQ/LmZvY3VzKClcbiAgfSwgW3N0YXR1cy5jb25uZWN0ZWQsIGN1cnJlbnQucm9vdF0pXG4gIGZ1bmN0aW9uIHB1c2gobmV4dCkge1xuICAgIHNldExpbmVzKCh2YWx1ZSkgPT4gWy4uLnZhbHVlLCAuLi5uZXh0XSlcbiAgfVxuICBhc3luYyBmdW5jdGlvbiBydW4odGV4dCkge1xuICAgIGlmICghdGV4dCB8fCBidXN5KSByZXR1cm5cbiAgICBoaXN0b3J5LmN1cnJlbnQgPSBbLi4uaGlzdG9yeS5jdXJyZW50LmZpbHRlcigoaXRlbSkgPT4gaXRlbSAhPT0gdGV4dCksIHRleHRdLnNsaWNlKC01MClcbiAgICBoaXN0b3J5QXQuY3VycmVudCA9IC0xXG4gICAgZHJhZnQuY3VycmVudCA9ICcnXG4gICAgc2V0QnVzeSh0cnVlKVxuICAgIHB1c2goW3sga2luZDogJ2NtZCcsIHRleHQgfV0pXG4gICAgc2V0Q29tbWFuZCgnJylcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IHJlYWRKc29uKGF3YWl0IGZldGNoKFRFUk1JTkFMLCB7XG4gICAgICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgICAgICBoZWFkZXJzOiB7ICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBjb21tYW5kOiB0ZXh0LCByb290OiBjdXJyZW50LnJvb3QgfSksXG4gICAgICB9KSlcbiAgICAgIHNldFN0YXR1cygoY3VycmVudFN0YXR1cykgPT4gKHsgLi4uY3VycmVudFN0YXR1cywgY29ubmVjdGVkOiB0cnVlLCBjd2Q6IGRhdGEuY3dkIHx8IGN1cnJlbnRTdGF0dXMuY3dkIH0pKVxuICAgICAgY29uc3QgbmV4dCA9IFtdXG4gICAgICBjb25zdCBzdGRvdXQgPSBTdHJpbmcoZGF0YS5zdGRvdXQgfHwgJycpLnJlcGxhY2UoL1xccyskLywgJycpXG4gICAgICBjb25zdCBzdGRlcnIgPSBTdHJpbmcoZGF0YS5zdGRlcnIgfHwgJycpLnJlcGxhY2UoL1xccyskLywgJycpXG4gICAgICBpZiAoc3Rkb3V0KSBuZXh0LnB1c2goeyBraW5kOiAnb3V0JywgdGV4dDogc3Rkb3V0IH0pXG4gICAgICBpZiAoc3RkZXJyKSBuZXh0LnB1c2goeyBraW5kOiAnZXJyJywgdGV4dDogc3RkZXJyIH0pXG4gICAgICBpZiAoIXN0ZG91dCAmJiAhc3RkZXJyKSBuZXh0LnB1c2goeyBraW5kOiAnbWV0YScsIHRleHQ6IGRhdGEuZXhpdENvZGUgPyBgXHU5MDAwXHU1MUZBXHU3ODAxICR7ZGF0YS5leGl0Q29kZX1gIDogJ1x1NkNBMVx1NjcwOVx1OEY5M1x1NTFGQScgfSlcbiAgICAgIGVsc2UgaWYgKGRhdGEuZXhpdENvZGUpIG5leHQucHVzaCh7IGtpbmQ6ICdtZXRhJywgdGV4dDogYFx1OTAwMFx1NTFGQVx1NzgwMSAke2RhdGEuZXhpdENvZGV9YCB9KVxuICAgICAgcHVzaChuZXh0KVxuICAgIH0gY2F0Y2ggKHJlYXNvbikge1xuICAgICAgcHVzaChbeyBraW5kOiAnZXJyJywgdGV4dDogcmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6IFN0cmluZyhyZWFzb24pIH1dKVxuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRCdXN5KGZhbHNlKVxuICAgICAgaW5wdXRSZWYuY3VycmVudD8uZm9jdXMoKVxuICAgIH1cbiAgfVxuICBmdW5jdGlvbiBvbktleURvd24oZXZlbnQpIHtcbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRW50ZXInKSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICBydW4oY29tbWFuZC50cmltKCkpXG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgaWYgKChldmVudC5jdHJsS2V5IHx8IGV2ZW50Lm1ldGFLZXkpICYmICFldmVudC5hbHRLZXkgJiYgIWV2ZW50LnNoaWZ0S2V5ICYmIChldmVudC5jb2RlID09PSAnS2V5TCcgfHwgZXZlbnQua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdsJykpIHtcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgICAgIHNldExpbmVzKFtdKVxuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGlmIChldmVudC5rZXkgIT09ICdBcnJvd1VwJyAmJiBldmVudC5rZXkgIT09ICdBcnJvd0Rvd24nKSByZXR1cm5cbiAgICBjb25zdCBsaXN0ID0gaGlzdG9yeS5jdXJyZW50XG4gICAgaWYgKCFsaXN0Lmxlbmd0aCkgcmV0dXJuXG4gICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgIGlmIChldmVudC5rZXkgPT09ICdBcnJvd1VwJykge1xuICAgICAgaWYgKGhpc3RvcnlBdC5jdXJyZW50IDwgMCkgZHJhZnQuY3VycmVudCA9IGNvbW1hbmRcbiAgICAgIGNvbnN0IG5leHQgPSBoaXN0b3J5QXQuY3VycmVudCA8IDAgPyBsaXN0Lmxlbmd0aCAtIDEgOiBNYXRoLm1heCgwLCBoaXN0b3J5QXQuY3VycmVudCAtIDEpXG4gICAgICBoaXN0b3J5QXQuY3VycmVudCA9IG5leHRcbiAgICAgIHNldENvbW1hbmQobGlzdFtuZXh0XSlcbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBpZiAoaGlzdG9yeUF0LmN1cnJlbnQgPCAwKSByZXR1cm5cbiAgICBjb25zdCBuZXh0ID0gaGlzdG9yeUF0LmN1cnJlbnQgKyAxXG4gICAgaWYgKG5leHQgPj0gbGlzdC5sZW5ndGgpIHtcbiAgICAgIGhpc3RvcnlBdC5jdXJyZW50ID0gLTFcbiAgICAgIHNldENvbW1hbmQoZHJhZnQuY3VycmVudClcbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBoaXN0b3J5QXQuY3VycmVudCA9IG5leHRcbiAgICBzZXRDb21tYW5kKGxpc3RbbmV4dF0pXG4gIH1cbiAgY29uc3QgY3dkID0gc3RhdHVzLmN3ZCB8fCBjdXJyZW50LnJvb3QgfHwgJydcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NlY3Rpb24nLCB7IGNsYXNzTmFtZTogJ3dmLXRlcm1pbmFsJywgJ2FyaWEtbGFiZWwnOiAnXHU1REU1XHU0RjVDXHU1MzNBXHU3RUM4XHU3QUVGJyB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtdG9vbGJhciB3Zi10ZXJtaW5hbC1oZWFkJyB9LFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiBgd2YtaHViLWRvdCR7c3RhdHVzLmNvbm5lY3RlZCA/ICcgaXMtb24nIDogJyd9YCwgJ2FyaWEtaGlkZGVuJzogdHJ1ZSB9KSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXRvb2xiYXItdGl0bGUnIH0sICdcdTdFQzhcdTdBRUYnKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXRlcm1pbmFsLW1ldGEnIH0sIHN0YXR1cy5jb25uZWN0ZWQgPyBzaGVsbE5hbWUoc3RhdHVzLnNoZWxsKSA6ICdcdTY3MkFcdThGREVcdTYzQTUnKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXRlcm1pbmFsLWN3ZCcsIHRpdGxlOiBjd2QgfSwgc2hvcnRQYXRoKGN3ZCkgfHwgJ1x1NURFNVx1NEY1Q1x1NTMzQScpLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywge1xuICAgICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgICAgY2xhc3NOYW1lOiAnd2YtdGVybWluYWwtY2xlYXInLFxuICAgICAgICBvbkNsaWNrOiAoKSA9PiBzZXRMaW5lcyhbXSksXG4gICAgICB9LCAnXHU2RTA1XHU5NjY0JyksXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICAgIHR5cGU6ICdidXR0b24nLFxuICAgICAgICBjbGFzc05hbWU6ICd3Zi1pY29uLWJ0bicsXG4gICAgICAgIHRpdGxlOiAnXHU1MTczXHU5NUVEXHU3RUM4XHU3QUVGJyxcbiAgICAgICAgJ2FyaWEtbGFiZWwnOiAnXHU1MTczXHU5NUVEXHU3RUM4XHU3QUVGJyxcbiAgICAgICAgb25DbGljazogY2xvc2VUZXJtaW5hbCxcbiAgICAgIH0sIHVpSWNvbignY2xvc2UnKSksXG4gICAgKSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHJlZjogbG9nUmVmLCBjbGFzc05hbWU6ICd3Zi10ZXJtaW5hbC1zY3JvbGwnLCByb2xlOiAnbG9nJyB9LFxuICAgICAgbGluZXMubGVuZ3RoID8gbGluZXMubWFwKChsaW5lLCBpbmRleCkgPT4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgICBrZXk6IGAke2luZGV4fToke2xpbmUua2luZH1gLFxuICAgICAgICBjbGFzc05hbWU6IGB3Zi10ZXJtLWxpbmUgaXMtJHtsaW5lLmtpbmR9YCxcbiAgICAgIH0sIGxpbmUua2luZCA9PT0gJ2NtZCdcbiAgICAgICAgPyBSZWFjdC5jcmVhdGVFbGVtZW50KFJlYWN0LkZyYWdtZW50LCBudWxsLFxuICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXRlcm0tcHJvbXB0JywgJ2FyaWEtaGlkZGVuJzogdHJ1ZSB9LCAnJCcpLFxuICAgICAgICAgIGxpbmUudGV4dCxcbiAgICAgICAgKVxuICAgICAgICA6IGxpbmUudGV4dCkpIDogUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi10ZXJtLWxpbmUgaXMtbWV0YScgfSwgJ1x1OEY5M1x1NTFGQVx1NURGMlx1NkUwNVx1OTY2NFx1MzAwMlx1NTcyOFx1NEUwQlx1NjVCOVx1OEY5M1x1NTE2NVx1NTQ3RFx1NEVFNFx1NTQwRVx1NTZERVx1OEY2Nlx1MzAwMicpLFxuICAgICksXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZm9ybScsIHtcbiAgICAgIGNsYXNzTmFtZTogJ3dmLXRlcm1pbmFsLWNvbXBvc2UnLFxuICAgICAgb25TdWJtaXQ6IChldmVudCkgPT4geyBldmVudC5wcmV2ZW50RGVmYXVsdCgpOyBydW4oY29tbWFuZC50cmltKCkpIH0sXG4gICAgfSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXRlcm0tcHJvbXB0JywgJ2FyaWEtaGlkZGVuJzogdHJ1ZSB9LCAnJCcpLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnaW5wdXQnLCB7XG4gICAgICAgIHJlZjogaW5wdXRSZWYsXG4gICAgICAgIGNsYXNzTmFtZTogJ3dmLXRlcm1pbmFsLWlucHV0JyxcbiAgICAgICAgdmFsdWU6IGNvbW1hbmQsXG4gICAgICAgICdhcmlhLWxhYmVsJzogJ1x1N0VDOFx1N0FFRlx1NTQ3RFx1NEVFNCcsXG4gICAgICAgIHBsYWNlaG9sZGVyOiBidXN5ID8gJ1x1NkI2M1x1NTcyOFx1NjI2N1x1ODg0Q1x1MjAyNicgOiAnXHU4RjkzXHU1MTY1XHU1NDdEXHU0RUU0XHU1NDBFXHU1NkRFXHU4RjY2JyxcbiAgICAgICAgZGlzYWJsZWQ6IGJ1c3kgfHwgIXN0YXR1cy5jb25uZWN0ZWQsXG4gICAgICAgIHNwZWxsQ2hlY2s6IGZhbHNlLFxuICAgICAgICBhdXRvQ2FwaXRhbGl6ZTogJ29mZicsXG4gICAgICAgIGF1dG9Db3JyZWN0OiAnb2ZmJyxcbiAgICAgICAgb25DaGFuZ2U6IChldmVudCkgPT4ge1xuICAgICAgICAgIGhpc3RvcnlBdC5jdXJyZW50ID0gLTFcbiAgICAgICAgICBzZXRDb21tYW5kKGV2ZW50LnRhcmdldC52YWx1ZSlcbiAgICAgICAgfSxcbiAgICAgICAgb25LZXlEb3duLFxuICAgICAgfSksXG4gICAgKSxcbiAgKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gSWRlTGF5ZXIoKSB7XG4gIGNvbnN0IGN1cnJlbnQgPSB1c2VTdG9yZSgpXG4gIGNvbnN0IHRyZWVSZWYgPSB1c2VSZWYobnVsbClcbiAgY29uc3QgZWRpdG9yUmVmID0gdXNlUmVmKG51bGwpXG4gIGNvbnN0IHRlcm1pbmFsUmVmID0gdXNlUmVmKG51bGwpXG4gIGNvbnN0IGZpbGVzT3BlbiA9IGN1cnJlbnQucGFuZWwgPT09ICdmaWxlcydcbiAgY29uc3QgdGVybWluYWxPcGVuID0gY3VycmVudC50ZXJtaW5hbE9wZW5cbiAgY29uc3Qgc2hvd1RyZWUgPSAoZmlsZXNPcGVuIHx8IGN1cnJlbnQuY2xvc2luZykgJiYgIWN1cnJlbnQuc2lkZWJhckNvbGxhcHNlZFxuICBjb25zdCBlZGl0b3JPcGVuID0gY3VycmVudC50YWJzLmxlbmd0aCA+IDAgJiYgIWN1cnJlbnQuZWRpdG9yQ29sbGFwc2VkXG4gIGNvbnN0IGVkaXRvckhpZGRlbiA9IGN1cnJlbnQudGFicy5sZW5ndGggPiAwICYmIGN1cnJlbnQuZWRpdG9yQ29sbGFwc2VkXG4gIGNvbnN0IGZvbGxvd0hhcm5lc3MgPSBjdXJyZW50LnRoZW1lTW9kZSA9PT0gJ3N5c3RlbSdcbiAgY29uc3QgdGhlbWVDbGFzcyA9IGZvbGxvd0hhcm5lc3MgPyAnJyA6IChjdXJyZW50LnRoZW1lID09PSAnbGlnaHQnID8gJyBpcy1saWdodCcgOiAnIGlzLWRhcmsnKVxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHN5bmMgPSAoKSA9PiB7XG4gICAgICBpZiAoZ2V0UHJlZnMoKS50aGVtZSAhPT0gJ3N5c3RlbScpIHJldHVyblxuICAgICAgY29uc3QgbmV4dCA9IHJlc29sdmVUaGVtZSgnc3lzdGVtJylcbiAgICAgIGlmIChzdGF0ZS50aGVtZSA9PT0gbmV4dCkgcmV0dXJuXG4gICAgICBzdGF0ZS50aGVtZSA9IG5leHRcbiAgICAgIG5vdGlmeSgpXG4gICAgfVxuICAgIHN5bmMoKVxuICAgIHJldHVybiB3YXRjaEhhcm5lc3NUaGVtZShzeW5jKVxuICB9LCBbXSlcbiAgdXNlTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBzeW5jID0gKCkgPT4ge1xuICAgICAgY29uc3Qgb3ZlcmxheSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLXNoZWxsLW92ZXJsYXldJylcbiAgICAgIGNvbnN0IGZyYW1lID0gb3ZlcmxheT8ucGFyZW50RWxlbWVudFxuICAgICAgaWYgKCFmcmFtZSkgcmV0dXJuXG4gICAgICBjb25zdCByZWdpb24gPSBmcmFtZS5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwiX3JlZ2lvbkFyZWFcIl0sIFtkYXRhLXNpZGViYXItc2Nyb2xscG9ydF0nKVxuICAgICAgY29uc3QgY2VudGVyID0gZnJhbWUucXVlcnlTZWxlY3RvcignW2NsYXNzKj1cIl9jZW50ZXJDb2xcIl0sIFtkYXRhLWNlbnRlci1jb2xdJykgfHwgZnJhbWUuY2hpbGRyZW5bMV1cbiAgICAgIGNvbnN0IHJlZ2lvbldpZHRoID0gcmVnaW9uPy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS53aWR0aCA/PyAwXG4gICAgICBjb25zdCBjb2xsYXBzZWQgPSBmcmFtZS5oYXNBdHRyaWJ1dGUoJ2RhdGEtc2lkZWJhci1jb2xsYXBzZWQnKSB8fCAocmVnaW9uID8gcmVnaW9uV2lkdGggPCA4OCA6IGZhbHNlKVxuICAgICAgaWYgKHN0YXRlLnNpZGViYXJDb2xsYXBzZWQgIT09IGNvbGxhcHNlZCkge1xuICAgICAgICBzdGF0ZS5zaWRlYmFyQ29sbGFwc2VkID0gY29sbGFwc2VkXG4gICAgICAgIG5vdGlmeSgpXG4gICAgICB9XG4gICAgICBjb25zdCB0cmVlID0gdHJlZVJlZi5jdXJyZW50XG4gICAgICBjb25zdCBlZGl0b3IgPSBlZGl0b3JSZWYuY3VycmVudFxuICAgICAgY29uc3QgdGVybWluYWwgPSB0ZXJtaW5hbFJlZi5jdXJyZW50XG4gICAgICBjb25zdCBmcmFtZVJlY3QgPSBmcmFtZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICAgICAgaWYgKHRyZWUgJiYgcmVnaW9uICYmIHNob3dUcmVlKSB7XG4gICAgICAgIGNvbnN0IHJlZ2lvblJlY3QgPSByZWdpb24uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgICAgICAgdHJlZS5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnXG4gICAgICAgIHRyZWUuc3R5bGUudG9wID0gYCR7TWF0aC5tYXgoMCwgcmVnaW9uUmVjdC50b3AgLSBmcmFtZVJlY3QudG9wKX1weGBcbiAgICAgICAgdHJlZS5zdHlsZS5sZWZ0ID0gYCR7TWF0aC5tYXgoMCwgcmVnaW9uUmVjdC5sZWZ0IC0gZnJhbWVSZWN0LmxlZnQpfXB4YFxuICAgICAgICB0cmVlLnN0eWxlLndpZHRoID0gYCR7cmVnaW9uUmVjdC53aWR0aH1weGBcbiAgICAgICAgdHJlZS5zdHlsZS5oZWlnaHQgPSBgJHtyZWdpb25SZWN0LmhlaWdodH1weGBcbiAgICAgIH0gZWxzZSBpZiAodHJlZSkgdHJlZS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnXG4gICAgICBjb25zdCBmYWxsYmFjayA9IE1hdGgucm91bmQoTWF0aC5taW4oZnJhbWVSZWN0LndpZHRoICogMC40NiwgNzYwKSlcbiAgICAgIGNvbnN0IHdpZHRoID0gTWF0aC5yb3VuZChNYXRoLm1pbihNYXRoLm1heChzdGF0ZS5lZGl0b3JXaWR0aCB8fCBmYWxsYmFjaywgMjgwKSwgZnJhbWVSZWN0LndpZHRoICogMC43MikpXG4gICAgICBjb25zdCB0ZXJtaW5hbEhlaWdodCA9IHRlcm1pbmFsT3BlblxuICAgICAgICA/IE1hdGgubWluKE1hdGgubWF4KHN0YXRlLnRlcm1pbmFsSGVpZ2h0LCAxNjApLCBNYXRoLnJvdW5kKGZyYW1lUmVjdC5oZWlnaHQgKiAwLjYpKVxuICAgICAgICA6IDBcbiAgICAgIGlmICh0ZXJtaW5hbCAmJiB0ZXJtaW5hbE9wZW4pIHtcbiAgICAgICAgY29uc3QgcmVnaW9uUmVjdCA9IHJlZ2lvbj8uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgICAgICAgY29uc3QgbGVmdCA9IHJlZ2lvblJlY3QgPyBNYXRoLm1heCgwLCByZWdpb25SZWN0LnJpZ2h0IC0gZnJhbWVSZWN0LmxlZnQpIDogMFxuICAgICAgICB0ZXJtaW5hbC5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnXG4gICAgICAgIHRlcm1pbmFsLnN0eWxlLmxlZnQgPSBgJHtsZWZ0fXB4YFxuICAgICAgICB0ZXJtaW5hbC5zdHlsZS5yaWdodCA9ICcwJ1xuICAgICAgICB0ZXJtaW5hbC5zdHlsZS5ib3R0b20gPSAnMCdcbiAgICAgICAgdGVybWluYWwuc3R5bGUuaGVpZ2h0ID0gYCR7dGVybWluYWxIZWlnaHR9cHhgXG4gICAgICB9IGVsc2UgaWYgKHRlcm1pbmFsKSB0ZXJtaW5hbC5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnXG4gICAgICBpZiAoZWRpdG9yICYmIGVkaXRvck9wZW4gJiYgY2VudGVyKSB7XG4gICAgICAgIGVkaXRvci5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnXG4gICAgICAgIGVkaXRvci5zdHlsZS50b3AgPSAnMCdcbiAgICAgICAgZWRpdG9yLnN0eWxlLmJvdHRvbSA9IHRlcm1pbmFsSGVpZ2h0ID8gYCR7dGVybWluYWxIZWlnaHR9cHhgIDogJzAnXG4gICAgICAgIGVkaXRvci5zdHlsZS53aWR0aCA9IGAke3dpZHRofXB4YFxuICAgICAgICBjZW50ZXIuc3R5bGUubWFyZ2luUmlnaHQgPSBgJHt3aWR0aH1weGBcbiAgICAgICAgY2VudGVyLnN0eWxlLm1hcmdpbkJvdHRvbSA9IHRlcm1pbmFsSGVpZ2h0ID8gYCR7dGVybWluYWxIZWlnaHR9cHhgIDogJydcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmIChlZGl0b3IpIGVkaXRvci5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnXG4gICAgICAgIGlmIChjZW50ZXIpIHtcbiAgICAgICAgICBjZW50ZXIuc3R5bGUubWFyZ2luUmlnaHQgPSBlZGl0b3JIaWRkZW4gPyAnMzZweCcgOiAnJ1xuICAgICAgICAgIGNlbnRlci5zdHlsZS5tYXJnaW5Cb3R0b20gPSB0ZXJtaW5hbEhlaWdodCA/IGAke3Rlcm1pbmFsSGVpZ2h0fXB4YCA6ICcnXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgc3luYygpXG4gICAgY29uc3Qgb2JzZXJ2ZXIgPSBuZXcgUmVzaXplT2JzZXJ2ZXIoc3luYylcbiAgICBjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtc2hlbGwtb3ZlcmxheV0nKVxuICAgIGNvbnN0IGZyYW1lID0gb3ZlcmxheT8ucGFyZW50RWxlbWVudFxuICAgIGlmIChmcmFtZSkgb2JzZXJ2ZXIub2JzZXJ2ZShmcmFtZSlcbiAgICBjb25zdCBhdHRyT2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcihzeW5jKVxuICAgIGlmIChmcmFtZSkgYXR0ck9ic2VydmVyLm9ic2VydmUoZnJhbWUsIHsgYXR0cmlidXRlczogdHJ1ZSwgYXR0cmlidXRlRmlsdGVyOiBbJ2RhdGEtc2lkZWJhci1jb2xsYXBzZWQnXSB9KVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jKVxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBvYnNlcnZlci5kaXNjb25uZWN0KClcbiAgICAgIGF0dHJPYnNlcnZlci5kaXNjb25uZWN0KClcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jKVxuICAgICAgY29uc3QgbmV4dEZyYW1lID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtc2hlbGwtb3ZlcmxheV0nKT8ucGFyZW50RWxlbWVudFxuICAgICAgY29uc3QgY2VudGVyID0gbmV4dEZyYW1lPy5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwiX2NlbnRlckNvbFwiXSwgW2RhdGEtY2VudGVyLWNvbF0nKSB8fCBuZXh0RnJhbWU/LmNoaWxkcmVuWzFdXG4gICAgICBpZiAoY2VudGVyKSB7XG4gICAgICAgIGNlbnRlci5zdHlsZS5tYXJnaW5SaWdodCA9ICcnXG4gICAgICAgIGNlbnRlci5zdHlsZS5tYXJnaW5Cb3R0b20gPSAnJ1xuICAgICAgfVxuICAgIH1cbiAgfSwgW3Nob3dUcmVlLCBmaWxlc09wZW4sIHRlcm1pbmFsT3BlbiwgZWRpdG9yT3BlbiwgZWRpdG9ySGlkZGVuLCBjdXJyZW50LmNsb3NpbmcsIGN1cnJlbnQuc2lkZWJhckNvbGxhcHNlZCwgY3VycmVudC5lZGl0b3JXaWR0aCwgY3VycmVudC50ZXJtaW5hbEhlaWdodF0pXG4gIGlmICghc2hvd1RyZWUgJiYgIWVkaXRvck9wZW4gJiYgIWVkaXRvckhpZGRlbiAmJiAhdGVybWluYWxPcGVuKSByZXR1cm4gbnVsbFxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChSZWFjdC5GcmFnbWVudCwgbnVsbCxcbiAgICBzaG93VHJlZSA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgIHJlZjogdHJlZVJlZixcbiAgICAgIGNsYXNzTmFtZTogYHdmLXRyZWUtc2xvdCR7Y3VycmVudC5jbG9zaW5nID8gJyBpcy1jbG9zaW5nJyA6ICcnfWAsXG4gICAgfSwgUmVhY3QuY3JlYXRlRWxlbWVudChGaWxlVHJlZSkpIDogbnVsbCxcbiAgICBlZGl0b3JPcGVuID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgcmVmOiBlZGl0b3JSZWYsXG4gICAgICBjbGFzc05hbWU6IGB3Zi1lZGl0b3Itc2xvdCR7dGhlbWVDbGFzc31gLFxuICAgIH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgIGNsYXNzTmFtZTogJ3dmLWVkaXRvci1yZXNpemUnLFxuICAgICAgICB0aXRsZTogJ1x1NjJENlx1NTJBOFx1OEMwM1x1NjU3NFx1NzUzQlx1Njc3Rlx1NUJCRFx1NUVBNicsXG4gICAgICAgIG9uUG9pbnRlckRvd246IChldmVudCkgPT4ge1xuICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgICAgICAgICBjb25zdCBzbG90ID0gZWRpdG9yUmVmLmN1cnJlbnRcbiAgICAgICAgICBjb25zdCBzdGFydFggPSBldmVudC5jbGllbnRYXG4gICAgICAgICAgY29uc3Qgc3RhcnRXaWR0aCA9IHNsb3Q/LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLndpZHRoID8/IGN1cnJlbnQuZWRpdG9yV2lkdGggPz8gNDgwXG4gICAgICAgICAgY29uc3QgbW92ZSA9IChuZXh0KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBmcmFtZSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLXNoZWxsLW92ZXJsYXldJyk/LnBhcmVudEVsZW1lbnRcbiAgICAgICAgICAgIGNvbnN0IG1heCA9IChmcmFtZT8uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkud2lkdGggPz8gMTIwMCkgKiAwLjcyXG4gICAgICAgICAgICBzZXRFZGl0b3JXaWR0aChNYXRoLm1pbihNYXRoLm1heChzdGFydFdpZHRoICsgKHN0YXJ0WCAtIG5leHQuY2xpZW50WCksIDI4MCksIG1heCkpXG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHVwID0gKCkgPT4ge1xuICAgICAgICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgbW92ZSlcbiAgICAgICAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCB1cClcbiAgICAgICAgICB9XG4gICAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgbW92ZSlcbiAgICAgICAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJywgdXApXG4gICAgICAgIH0sXG4gICAgICB9KSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoRWRpdG9yKSxcbiAgICApIDogbnVsbCxcbiAgICB0ZXJtaW5hbE9wZW4gPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICByZWY6IHRlcm1pbmFsUmVmLFxuICAgICAgY2xhc3NOYW1lOiBgd2YtdGVybWluYWwtc2xvdCR7dGhlbWVDbGFzc31gLFxuICAgIH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgIGNsYXNzTmFtZTogJ3dmLXRlcm1pbmFsLXJlc2l6ZScsXG4gICAgICAgIHRpdGxlOiAnXHU2MkQ2XHU1MkE4XHU4QzAzXHU2NTc0XHU3RUM4XHU3QUVGXHU5QUQ4XHU1RUE2JyxcbiAgICAgICAgb25Qb2ludGVyRG93bjogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgICAgIGNvbnN0IHN0YXJ0WSA9IGV2ZW50LmNsaWVudFlcbiAgICAgICAgICBjb25zdCBzdGFydEhlaWdodCA9IHN0YXRlLnRlcm1pbmFsSGVpZ2h0XG4gICAgICAgICAgY29uc3QgbW92ZSA9IChuZXh0KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBmcmFtZSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLXNoZWxsLW92ZXJsYXldJyk/LnBhcmVudEVsZW1lbnRcbiAgICAgICAgICAgIGNvbnN0IG1heCA9IChmcmFtZT8uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkuaGVpZ2h0ID8/IDgwMCkgKiAwLjZcbiAgICAgICAgICAgIHNldFRlcm1pbmFsSGVpZ2h0KE1hdGgubWluKE1hdGgubWF4KHN0YXJ0SGVpZ2h0ICsgKHN0YXJ0WSAtIG5leHQuY2xpZW50WSksIDE2MCksIG1heCkpXG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHVwID0gKCkgPT4ge1xuICAgICAgICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgbW92ZSlcbiAgICAgICAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCB1cClcbiAgICAgICAgICB9XG4gICAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgbW92ZSlcbiAgICAgICAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJywgdXApXG4gICAgICAgIH0sXG4gICAgICB9KSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoVGVybWluYWxQYW5lbCksXG4gICAgKSA6IG51bGwsXG4gICAgZWRpdG9ySGlkZGVuID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywge1xuICAgICAgdHlwZTogJ2J1dHRvbicsXG4gICAgICBjbGFzc05hbWU6IGB3Zi1lZGl0b3ItcmVzdG9yZSR7dGhlbWVDbGFzc31gLFxuICAgICAgdGl0bGU6ICdcdTVDNTVcdTVGMDBcdTc1M0JcdTY3N0YnLFxuICAgICAgb25DbGljazogZXhwYW5kRWRpdG9yLFxuICAgIH0sIHVpSWNvbignZXhwYW5kJyksIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCBudWxsLCAnXHU1QzU1XHU1RjAwXHU3NTNCXHU2NzdGJykpIDogbnVsbCxcbiAgKVxufVxuIiwgIi8qKlxuICogXHU4RjdCXHU5MUNGXHU4QkVEXHU2Q0Q1XHU5QUQ4XHU0RUFFXHVGRjFBXHU2MzA5XHU2MjY5XHU1QzU1XHU1NDBEXHU3NzQwXHU4MjcyXHVGRjBDXHU5MDdGXHU1MTREXHU1RjE1XHU1MTY1XHU1OTI3XHU1NzhCXHU3RjE2XHU4RjkxXHU1NjY4XHU0RjlEXHU4RDU2XHUzMDAyXG4gKi9cblxuY29uc3QgRVNDQVBFOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0geyAnJic6ICcmYW1wOycsICc8JzogJyZsdDsnLCAnPic6ICcmZ3Q7JyB9XG5cbmZ1bmN0aW9uIGVzY2FwZUh0bWwodGV4dDogc3RyaW5nKSB7XG4gIHJldHVybiB0ZXh0LnJlcGxhY2UoL1smPD5dL2csIChjaGFyKSA9PiBFU0NBUEVbY2hhcl0gPz8gY2hhcilcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhpZ2hsaWdodENvZGUoY29kZTogc3RyaW5nLCBwYXRoOiBzdHJpbmcpIHtcbiAgY29uc3QgZXNjYXBlZCA9IGVzY2FwZUh0bWwoY29kZSlcbiAgY29uc3QgZXh0ID0gcGF0aC5zcGxpdCgnLicpLnBvcCgpPy50b0xvd2VyQ2FzZSgpID8/ICcnXG4gIGlmIChbJ21kJywgJ21keCddLmluY2x1ZGVzKGV4dCkpIHtcbiAgICByZXR1cm4gZXNjYXBlZFxuICAgICAgLnJlcGxhY2UoL14jezEsNn0gLiskL2dtLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1rd1wiPiR7bWF0Y2h9PC9zcGFuPmApXG4gICAgICAucmVwbGFjZSgvYFteYF0rYC9nLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1zdHJcIj4ke21hdGNofTwvc3Bhbj5gKVxuICB9XG4gIGxldCBvdXQgPSBlc2NhcGVkXG4gICAgLnJlcGxhY2UoL1xcL1xcKltcXHNcXFNdKj9cXCpcXC8vZywgKG1hdGNoKSA9PiBgPHNwYW4gY2xhc3M9XCJ3Zi10b2stY210XCI+JHttYXRjaH08L3NwYW4+YClcbiAgICAucmVwbGFjZSgvXFwvXFwvW15cXG5dKi9nLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1jbXRcIj4ke21hdGNofTwvc3Bhbj5gKVxuICAgIC5yZXBsYWNlKC8jKD8hW1xce0EtRmEtZjAtOV0pLiokL2dtLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1jbXRcIj4ke21hdGNofTwvc3Bhbj5gKVxuICAgIC5yZXBsYWNlKC8oXCIoPzpcXFxcLnxbXlwiXFxcXF0pKlwifCcoPzpcXFxcLnxbXidcXFxcXSkqJ3xgKD86XFxcXC58W15gXFxcXF0pKmApL2csIChtYXRjaCkgPT4gYDxzcGFuIGNsYXNzPVwid2YtdG9rLXN0clwiPiR7bWF0Y2h9PC9zcGFuPmApXG4gICAgLnJlcGxhY2UoL1xcYigweFtcXGRhLWZBLUZdK3xcXGQrKD86XFwuXFxkKyk/KVxcYi9nLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1udW1cIj4ke21hdGNofTwvc3Bhbj5gKVxuICAgIC5yZXBsYWNlKC9cXGIoYWJzdHJhY3R8YXN5bmN8YXdhaXR8YnJlYWt8Y2FzZXxjYXRjaHxjbGFzc3xjb25zdHxjb250aW51ZXxkZWZ8ZWxpZnxlbHNlfGVudW18ZXhwb3J0fGV4dGVuZHN8ZmluYWxseXxmb3J8ZnJvbXxmdW5jdGlvbnxpZnxpbXBsZW1lbnRzfGltcG9ydHxpbnxpbnRlcmZhY2V8bGV0fG5ld3xudWxsfHBhc3N8cHJpdmF0ZXxwcm90ZWN0ZWR8cHVibGljfHJldHVybnxzdGF0aWN8c3dpdGNofHRocm93fHRyeXx0eXBlfHR5cGVvZnx1bmRlZmluZWR8dmFyfHZvaWR8d2hpbGV8d2l0aHx5aWVsZHx0cnVlfGZhbHNlfE5vbmV8VHJ1ZXxGYWxzZXxmbnxtb2R8cHVifHVzZXxtYXRjaHxpbXBsfHN0cnVjdHx0cmFpdHxzZWxmfHBhY2thZ2V8ZnVuYylcXGIvZywgKG1hdGNoKSA9PiBgPHNwYW4gY2xhc3M9XCJ3Zi10b2sta3dcIj4ke21hdGNofTwvc3Bhbj5gKVxuICByZXR1cm4gb3V0XG59XG4iLCAiLyoqXG4gKiBcdTVGMTVcdTc1MjggY2hpcCBcdTc2ODRcdTYwQUNcdTUwNUNcdTk4ODRcdTg5QzhcdTRFMEVcdTcwQjlcdTUxRkJcdTVCOUFcdTRGNERcdTMwMDJcbiAqXG4gKiBcdTVGMTVcdTc1MjhcdTUzRUFcdTY3MDlcdTRFMDBcdTU5NTcgVUlcdUZGMDhcdThGOTNcdTUxNjVcdTY4NDZcdTkxQ0NcdTc2ODQgY2hpcFx1RkYwOVx1RkYwQ1x1NEY0Nlx1NTQwQ1x1NEUwMFx1Njc2MVx1NUYxNVx1NzUyOFx1NTcyOFx1NEUyNFx1NTkwNFx1NTFGQVx1NzNCMFx1RkYxQVxuICogLSBcdThGOTNcdTUxNjVcdTY4NDZcdUZGMUFjaGlwIFx1NzUzMSBEU0ggXHU3Njg0IExleGljYWwgXHU4OEM1XHU5OTcwXHU4MjgyXHU3MEI5XHU2RTMyXHU2N0QzXHVGRjBDXHU2ODA3XHU3QjdFXHU1M0VBXHU2NjJGXHU2ODA3XHU5ODk4XHVGRjBDXHU2MkZGXHU0RTBEXHU1MjMwXHU1MzlGXHU2NTg3XHVGRjFCXG4gKiAtIFx1NUJGOVx1OEJERFx1NkMxNFx1NkNFMVx1RkYxQVx1NjcyQ1x1NjNEMlx1NEVGNlx1NjI4QSA8ZmlsZT4vPHNlbD4gXHU2ODA3XHU3QjdFXHU2RTMyXHU2N0QzXHU2MjEwIHRhZ1x1MzAwMlxuICogXHU0RTI0XHU1OTA0XHU5MEZEXHU4OUUzXHU2NzkwXHU2MjEwXHU1NDBDXHU0RTAwXHU2NzYxXHUzMDBDXHU1RjE1XHU3NTI4XHU4QkIwXHU1RjU1XHUzMDBEXHVGRjA4a2luZCAvIGxhYmVsIC8gcGF0aCAvIGxpbmVzIC8gcHJldmlld1x1RkYwOVx1RkYwQ1xuICogXHU1MTcxXHU3NTI4XHU4RkQ5XHU1OTU3XHU2RDZFXHU1QzQyXHU0RTBFXHU1QjlBXHU0RjREXHU5MDNCXHU4RjkxXHVGRjFBXHU2MEFDXHU1MDVDXHU3NzBCXHU1MzlGXHU2NTg3XHVGRjBDXHU3MEI5XHU1MUZCXHU1QjlBXHU0RjREXHVGRjA4QUkgXHU1NkRFXHU1OTBEIC0+IFx1OUFEOFx1NEVBRVx1NTM5Rlx1NjU4N1x1NkJCNVx1ODQzRFx1RkYwQ1xuICogXHU3NTNCXHU2NzdGL1x1NjU4N1x1NEVGNiAtPiBcdTU3MjhcdTc1M0JcdTY3N0ZcdTkxQ0NcdTYyNTNcdTVGMDBcdTVFNzZcdTkwMDlcdTRFMkRcdTg4NENcdUZGMDlcdTMwMDJcbiAqL1xuLy8gQHRzLW5vY2hlY2tcbmltcG9ydCB7IENISVBfU09VUkNFLCByZWZlcmVuY2VPZiB9IGZyb20gJy4vcmVmZXJlbmNlLWNvZGVjJ1xuaW1wb3J0IHsgcmVhZE9jY3VycmVuY2VzIH0gZnJvbSAnLi9jb21wb3NlcidcbmltcG9ydCB7IG9wZW5BYnNvbHV0ZUluQ2FudmFzIH0gZnJvbSAnLi92aWV3cydcblxuLyoqIERTSCBcdThGOTNcdTUxNjVcdTY4NDYgY2hpcCBcdTRFMEVcdTZDMTRcdTZDRTEgdGFnIFx1NzY4NFx1N0VERlx1NEUwMFx1OTAwOVx1NjJFOVx1NTY2OFx1MzAwMiAqL1xuY29uc3QgQ0hJUF9TRUxFQ1RPUiA9ICdbZGF0YS13Zi1jaGlwXSwgW2RhdGEtY29tcG9zZXItY2FyZF0gc3BhbltjbGFzcyo9XCJfY2hpcFwiXSdcblxuLyoqIFx1OUFEOFx1NEVBRVx1NTM5Rlx1NjU4N1x1NjVGNlx1OERGM1x1OEZDN1x1NzY4NFx1NTMzQVx1NTdERlx1RkYxQVx1OEY5M1x1NTE2NVx1Njg0Nlx1MzAwMVx1NkMxNFx1NkNFMSB0YWcgXHU4MUVBXHU4RUFCXHUzMDAxXHU1NDA0XHU3OUNEXHU2RDZFXHU1QzQyXHUzMDAyICovXG5jb25zdCBTS0lQX1NFTEVDVE9SID0gJ1tkYXRhLWNvbXBvc2VyLWNhcmRdLCBbZGF0YS1jb21wb3Nlci1zZWF0XSwgW2RhdGEtd2YtY2hpcF0sIC53Zi1yZWYtcG9wLCAud2YtY2hpcC1wb3AsIC53Zi1tZW50aW9uLW1lbnUnXG5cbi8qKiBcdTYzRDJcdTRFRjZcdTY4MzkgY3R4XHVGRjBDXHU3NTI4XHU2NzY1XHU2MkZGIHdvcmtzcGFjZXNcdUZGMDhcdTU3MjhcdTc1M0JcdTY3N0ZcdTkxQ0NcdTYyNTNcdTVGMDBcdTY1ODdcdTRFRjZcdUZGMDlcdTMwMDIgKi9cbmxldCBwbHVnaW5DdHggPSBudWxsXG5cbi8qKiBcdTk4ODRcdTg5QzhcdTZENkVcdTVDNDJcdUZGMDhcdTUzNTVcdTRGOEJcdUZGMDlcdTMwMDIgKi9cbmxldCBwb3BvdmVyID0gbnVsbFxuXG4vKiogXHU1RjUzXHU1MjREXHU2RDZFXHU1QzQyXHU1QkY5XHU1RTk0XHU3Njg0IGNoaXAgXHU1MTQzXHU3RDIwXHUzMDAyICovXG5sZXQgaG92ZXJDaGlwID0gbnVsbFxuXG4vKiogXHU3QjQ5XHU1Rjg1XHU1QzU1XHU1RjAwXHU3Njg0IGNoaXBcdUZGMDhcdTYzMDdcdTk0ODhcdTU3MjhcdTU0MENcdTRFMDBcdTRFMkEgY2hpcCBcdTUxODVcdTc5RkJcdTUyQThcdTY1RjZcdTRFMERcdTkxQ0RcdTU5MERcdThCQTFcdTY1RjZcdUZGMDlcdTMwMDIgKi9cbmxldCBwZW5kaW5nQ2hpcCA9IG51bGxcblxubGV0IHNob3dUaW1lciA9IDBcbmxldCBoaWRlVGltZXIgPSAwXG5cbi8qKlxuICogXHU3RUQxXHU1QjlBXHU2M0QyXHU0RUY2XHU2ODM5IGN0eFx1MzAwMlxuICogQHBhcmFtIGN0eCBcdTYzRDJcdTRFRjZcdTY4MzkgY29udGV4dFx1MzAwMlxuICogQHJldHVybnMgXHU4OUUzXHU3RUQxXHU1MUZEXHU2NTcwXHUzMDAyXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBiaW5kUHJldmlld0N0eChjdHgpIHtcbiAgcGx1Z2luQ3R4ID0gY3R4XG4gIHJldHVybiAoKSA9PiB7XG4gICAgaWYgKHBsdWdpbkN0eCA9PT0gY3R4KSBwbHVnaW5DdHggPSBudWxsXG4gIH1cbn1cblxuLyoqIFx1NjMwN1x1OTQ4OFx1NEU4Qlx1NEVGNiAtPiBcdTU0N0RcdTRFMkRcdTc2ODQgY2hpcCBcdTUxNDNcdTdEMjBcdTMwMDIgKi9cbmZ1bmN0aW9uIGNsb3Nlc3RDaGlwKHRhcmdldCkge1xuICBjb25zdCBlbCA9IHRhcmdldCBpbnN0YW5jZW9mIEVsZW1lbnQgPyB0YXJnZXQgOiB0YXJnZXQ/LnBhcmVudEVsZW1lbnRcbiAgaWYgKCFlbD8uY2xvc2VzdCkgcmV0dXJuIG51bGxcbiAgcmV0dXJuIGVsLmNsb3Nlc3QoQ0hJUF9TRUxFQ1RPUilcbn1cblxuLyoqIFx1NkMxNFx1NkNFMSB0YWcgXHU3Njg0IGRhdGEtKiAtPiBcdTVGMTVcdTc1MjhcdThCQjBcdTVGNTVcdTMwMDIgKi9cbmZ1bmN0aW9uIHJlY29yZEZyb21EYXRhc2V0KGRhdGFzZXQpIHtcbiAgaWYgKCFkYXRhc2V0KSByZXR1cm4gbnVsbFxuICBjb25zdCBraW5kID0gZGF0YXNldC53ZktpbmQgPT09ICdxdW90ZScgPyAncXVvdGUnIDogJ2ZpbGUnXG4gIGNvbnN0IHBhdGggPSBTdHJpbmcoZGF0YXNldC53ZlBhdGggfHwgJycpXG4gIHJldHVybiB7XG4gICAga2luZDoga2luZCA9PT0gJ3F1b3RlJyA/IChwYXRoID09PSAnQUlcdTU2REVcdTU5MEQnID8gJ3JlcGx5JyA6ICdjYW52YXMnKSA6ICdmaWxlJyxcbiAgICBsYWJlbDogU3RyaW5nKGRhdGFzZXQud2ZMYWJlbCB8fCBwYXRoKSxcbiAgICBwYXRoLFxuICAgIGxpbmVzOiBTdHJpbmcoZGF0YXNldC53ZkxpbmVzIHx8ICcnKSxcbiAgICBwcmV2aWV3OiBTdHJpbmcoZGF0YXNldC53ZlByZXZpZXcgfHwgcGF0aCksXG4gIH1cbn1cblxuLyoqXG4gKiBcdThGOTNcdTUxNjVcdTY4NDYgY2hpcCAtPiBcdTVGMTVcdTc1MjhcdThCQjBcdTVGNTVcdTMwMDJcbiAqIFx1N0YxNlx1OEY5MVx1NTY2OFx1OTFDQ1x1NzY4NCBjaGlwIFx1ODI4Mlx1NzBCOVx1NEUwRSBgaW5wdXQub2NjdXJyZW5jZXNgIFx1OTBGRFx1NjYyRlx1NjU4N1x1Njg2M1x1OTg3QVx1NUU4Rlx1RkYwQ1x1NEUwQlx1NjgwN1x1NEUwMFx1NEUwMFx1NUJGOVx1NUU5NFx1RkYxQlxuICogXHU0RTA3XHU0RTAwXHU2NTcwXHU5MUNGXHU1QkY5XHU0RTBEXHU0RTBBXHVGRjA4XHU1MjJCXHU3Njg0XHU2M0QyXHU0RUY2XHU0RTVGXHU2M0QyXHU0RTg2IGNoaXBcdUZGMDlcdUZGMENcdTkwMDBcdTU2REVcdTYzMDlcdTY4MDdcdTk4OThcdTUzMzlcdTkxNERcdTMwMDJcbiAqL1xuZnVuY3Rpb24gcmVjb3JkRnJvbUNvbXBvc2VyQ2hpcChlbCkge1xuICBjb25zdCBjaGlwcyA9IEFycmF5LmZyb20oZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnW2RhdGEtY29tcG9zZXItY2FyZF0gc3BhbltjbGFzcyo9XCJfY2hpcFwiXScpKVxuICBjb25zdCBpbmRleCA9IGNoaXBzLmluZGV4T2YoZWwpXG4gIGlmIChpbmRleCA8IDApIHJldHVybiBudWxsXG4gIGNvbnN0IG9jY3VycmVuY2VzID0gcmVhZE9jY3VycmVuY2VzKClcbiAgaWYgKCFvY2N1cnJlbmNlcy5sZW5ndGgpIHJldHVybiBudWxsXG4gIGNvbnN0IHRpdGxlID0gZWwuZ2V0QXR0cmlidXRlKCd0aXRsZScpIHx8IGVsLnRleHRDb250ZW50IHx8ICcnXG4gIGNvbnN0IGVudHJ5ID0gb2NjdXJyZW5jZXMubGVuZ3RoID09PSBjaGlwcy5sZW5ndGhcbiAgICA/IG9jY3VycmVuY2VzW2luZGV4XVxuICAgIDogb2NjdXJyZW5jZXMuZmluZCgob2NjKSA9PiBvY2MubGFiZWwgPT09IHRpdGxlKVxuICBpZiAoIWVudHJ5IHx8IGVudHJ5LnNvdXJjZSAhPT0gQ0hJUF9TT1VSQ0UpIHJldHVybiBudWxsXG4gIHJldHVybiByZWZlcmVuY2VPZihlbnRyeS5yZWYpXG59XG5cbi8qKiBjaGlwIFx1NTE0M1x1N0QyMCAtPiBcdTVGMTVcdTc1MjhcdThCQjBcdTVGNTVcdTMwMDIgKi9cbmZ1bmN0aW9uIHJlY29yZE9mQ2hpcChlbCkge1xuICBjb25zdCB0YWdnZWQgPSBlbC5jbG9zZXN0Py4oJ1tkYXRhLXdmLWNoaXBdJylcbiAgaWYgKHRhZ2dlZCkgcmV0dXJuIHJlY29yZEZyb21EYXRhc2V0KHRhZ2dlZC5kYXRhc2V0KVxuICByZXR1cm4gcmVjb3JkRnJvbUNvbXBvc2VyQ2hpcChlbClcbn1cblxuLyoqIFx1NkQ2RVx1NUM0Mlx1N0IyQ1x1NEUwMFx1ODg0Q1x1RkYxQVx1OEJGNFx1NjYwRVx1OEZEOVx1Njc2MVx1NUYxNVx1NzUyOFx1NjYyRlx1NEVDMFx1NEU0OFx1MzAwMiAqL1xuZnVuY3Rpb24gaGVhZFRleHQocmVjb3JkKSB7XG4gIGlmIChyZWNvcmQua2luZCA9PT0gJ3JlcGx5JykgcmV0dXJuIGBBSSBcdTU2REVcdTU5MERcdTUzOUZcdTY1ODcke3JlY29yZC5saW5lcyA/IGAgXHUwMEI3ICR7cmVjb3JkLmxpbmVzfWAgOiAnJ31gXG4gIGlmIChyZWNvcmQua2luZCA9PT0gJ2NhbnZhcycpIHJldHVybiBgJHtyZWNvcmQucGF0aH0ke3JlY29yZC5saW5lcyA/IGAgXHUwMEI3ICR7cmVjb3JkLmxpbmVzfWAgOiAnJ31gXG4gIHJldHVybiByZWNvcmQucGF0aCB8fCByZWNvcmQubGFiZWwgfHwgJ1x1NUYxNVx1NzUyOCdcbn1cblxuLyoqIFx1NUVGQS9cdTUzRDZcdTk4ODRcdTg5QzhcdTZENkVcdTVDNDJcdTMwMDIgKi9cbmZ1bmN0aW9uIGVuc3VyZVBvcG92ZXIoKSB7XG4gIGlmIChwb3BvdmVyPy5pc0Nvbm5lY3RlZCkgcmV0dXJuIHBvcG92ZXJcbiAgcG9wb3ZlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpXG4gIHBvcG92ZXIuY2xhc3NOYW1lID0gJ3dmLXJlZi1wb3AnXG4gIHBvcG92ZXIuaGlkZGVuID0gdHJ1ZVxuICBwb3BvdmVyLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJlbnRlcicsIGNhbmNlbEhpZGUpXG4gIHBvcG92ZXIuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmxlYXZlJywgKCkgPT4gc2NoZWR1bGVIaWRlKCkpXG4gIGRvY3VtZW50LmJvZHkuYXBwZW5kKHBvcG92ZXIpXG4gIHJldHVybiBwb3BvdmVyXG59XG5cbi8qKiBcdTYyOEFcdTZENkVcdTVDNDJcdTVCOUFcdTRGNERcdTUyMzAgY2hpcCBcdTRFMEFcdTY1QjlcdUZGMDhcdTY1M0VcdTRFMERcdTRFMEJcdTVDMzFcdTY1M0VcdTRFMEJcdTY1QjlcdUZGMDlcdTMwMDIgKi9cbmZ1bmN0aW9uIHBsYWNlUG9wb3ZlcihhbmNob3IpIHtcbiAgY29uc3QgcG9wID0gZW5zdXJlUG9wb3ZlcigpXG4gIGNvbnN0IHJlY3QgPSBhbmNob3IuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgcG9wLmhpZGRlbiA9IGZhbHNlXG4gIHBvcC5zdHlsZS52aXNpYmlsaXR5ID0gJ2hpZGRlbidcbiAgcG9wLnN0eWxlLmxlZnQgPSAnMHB4J1xuICBwb3Auc3R5bGUudG9wID0gJzBweCdcbiAgY29uc3QgYm94ID0gcG9wLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gIGNvbnN0IHdpZHRoID0gYm94LndpZHRoIHx8IDM0MFxuICBjb25zdCBoZWlnaHQgPSBib3guaGVpZ2h0IHx8IDk2XG4gIGNvbnN0IGxlZnQgPSBNYXRoLm1heCgxMiwgTWF0aC5taW4ocmVjdC5sZWZ0LCB3aW5kb3cuaW5uZXJXaWR0aCAtIHdpZHRoIC0gMTIpKVxuICBsZXQgdG9wID0gcmVjdC50b3AgLSBoZWlnaHQgLSA4XG4gIGlmICh0b3AgPCAxMikgdG9wID0gTWF0aC5taW4od2luZG93LmlubmVySGVpZ2h0IC0gaGVpZ2h0IC0gMTIsIHJlY3QuYm90dG9tICsgOClcbiAgcG9wLnN0eWxlLmxlZnQgPSBgJHtsZWZ0fXB4YFxuICBwb3Auc3R5bGUudG9wID0gYCR7TWF0aC5tYXgoMTIsIHRvcCl9cHhgXG4gIHBvcC5zdHlsZS52aXNpYmlsaXR5ID0gJydcbn1cblxuLyoqIFx1NkUzMlx1NjdEM1x1NkQ2RVx1NUM0Mlx1NTE4NVx1NUJCOVx1NUU3Nlx1NUI5QVx1NEY0RFx1MzAwMiAqL1xuZnVuY3Rpb24gc2hvd1ByZXZpZXcoYW5jaG9yLCByZWNvcmQpIHtcbiAgaWYgKCFyZWNvcmQpIHJldHVyblxuICBjb25zdCBwb3AgPSBlbnN1cmVQb3BvdmVyKClcbiAgY29uc3QgaGVhZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpXG4gIGhlYWQuY2xhc3NOYW1lID0gJ3dmLWNoaXAtcG9wLWhlYWQnXG4gIGhlYWQudGV4dENvbnRlbnQgPSBoZWFkVGV4dChyZWNvcmQpXG4gIGNvbnN0IGJvZHkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdwcmUnKVxuICBib2R5LmNsYXNzTmFtZSA9ICd3Zi1jaGlwLXBvcC1ib2R5J1xuICBib2R5LnRleHRDb250ZW50ID0gU3RyaW5nKHJlY29yZC5wcmV2aWV3IHx8IHJlY29yZC5sYWJlbCB8fCAnJylcbiAgY29uc3QgaGludCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpXG4gIGhpbnQuY2xhc3NOYW1lID0gJ3dmLXJlZi1wb3AtaGludCdcbiAgaGludC50ZXh0Q29udGVudCA9ICdcdTcwQjlcdTUxRkJcdTVCOUFcdTRGNERcdTUzOUZcdTY1ODcnXG4gIHBvcC5yZXBsYWNlQ2hpbGRyZW4oaGVhZCwgYm9keSwgaGludClcbiAgaG92ZXJDaGlwID0gYW5jaG9yXG4gIHBsYWNlUG9wb3ZlcihhbmNob3IpXG59XG5cbi8qKiBcdTdBQ0JcdTUzNzNcdTY1MzZcdThENzdcdTZENkVcdTVDNDJcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBoaWRlUHJldmlldygpIHtcbiAgd2luZG93LmNsZWFyVGltZW91dChzaG93VGltZXIpXG4gIHdpbmRvdy5jbGVhclRpbWVvdXQoaGlkZVRpbWVyKVxuICBzaG93VGltZXIgPSAwXG4gIGhpZGVUaW1lciA9IDBcbiAgaG92ZXJDaGlwID0gbnVsbFxuICBwZW5kaW5nQ2hpcCA9IG51bGxcbiAgaWYgKHBvcG92ZXI/LmlzQ29ubmVjdGVkKSBwb3BvdmVyLmhpZGRlbiA9IHRydWVcbn1cblxuZnVuY3Rpb24gY2FuY2VsSGlkZSgpIHtcbiAgd2luZG93LmNsZWFyVGltZW91dChoaWRlVGltZXIpXG59XG5cbi8qKiBcdTVFRjZcdTY1RjZcdTY1MzZcdThENzdcdUZGMUFcdTc1NTlcdTUxRkFcdTRFQ0UgY2hpcCBcdTc5RkJcdTUyMzBcdTZENkVcdTVDNDJcdTc2ODRcdTY1RjZcdTk1RjRcdTMwMDIgKi9cbmZ1bmN0aW9uIHNjaGVkdWxlSGlkZSgpIHtcbiAgd2luZG93LmNsZWFyVGltZW91dChoaWRlVGltZXIpXG4gIGhpZGVUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KGhpZGVQcmV2aWV3LCAyNDApXG59XG5cbi8qKiBcdTVFRjZcdTY1RjZcdTVDNTVcdTVGMDBcdUZGMUFcdTYyNkJcdThGQzcgY2hpcCBcdTY1RjZcdTRFMERcdTg5ODFcdTk1RUFcdUZGMUJcdTU0MENcdTRFMDBcdTRFMkEgY2hpcCBcdTUxODVcdTc5RkJcdTUyQThcdTRFMERcdTkxQ0RcdTU5MERcdThCQTFcdTY1RjZcdTMwMDIgKi9cbmZ1bmN0aW9uIHNjaGVkdWxlU2hvdyhjaGlwKSB7XG4gIGlmIChjaGlwID09PSBwZW5kaW5nQ2hpcCAmJiBzaG93VGltZXIpIHJldHVyblxuICBwZW5kaW5nQ2hpcCA9IGNoaXBcbiAgd2luZG93LmNsZWFyVGltZW91dChzaG93VGltZXIpXG4gIGNhbmNlbEhpZGUoKVxuICBzaG93VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgc2hvd1RpbWVyID0gMFxuICAgIGNvbnN0IHJlY29yZCA9IHJlY29yZE9mQ2hpcChjaGlwKVxuICAgIGlmIChwZW5kaW5nQ2hpcCAhPT0gY2hpcCkgcmV0dXJuXG4gICAgaWYgKHJlY29yZCkgc2hvd1ByZXZpZXcoY2hpcCwgcmVjb3JkKVxuICB9LCAxODApXG59XG5cbi8qKiBcdTg4NENcdTUzRjdcdTgzMDNcdTU2RjQgYEwzLUw3YCAtPiBgeyBmcm9tLCB0byB9YFx1MzAwMiAqL1xuZnVuY3Rpb24gcGFyc2VMaW5lcyhsaW5lcykge1xuICBjb25zdCBtYXRjaCA9IFN0cmluZyhsaW5lcyB8fCAnJykubWF0Y2goL0w/KFxcZCspKD86XFxzKi1cXHMqTD8oXFxkKykpPy8pXG4gIGlmICghbWF0Y2gpIHJldHVybiBudWxsXG4gIGNvbnN0IGZyb20gPSBOdW1iZXIobWF0Y2hbMV0pIHx8IDFcbiAgY29uc3QgdG8gPSBOdW1iZXIobWF0Y2hbMl0gfHwgbWF0Y2hbMV0pIHx8IGZyb21cbiAgcmV0dXJuIHsgZnJvbTogTWF0aC5taW4oZnJvbSwgdG8pLCB0bzogTWF0aC5tYXgoZnJvbSwgdG8pIH1cbn1cblxuLyoqIFx1N0IyQyBsaW5lTm8gXHU4ODRDXHVGRjA4MSBcdThENzdcdUZGMDlcdTU3MjhcdTY1NzRcdTZCQjVcdTY1ODdcdTY3MkNcdTkxQ0NcdTc2ODRcdThENzdcdTU5Q0JcdTUwNEZcdTc5RkJcdTMwMDIgKi9cbmZ1bmN0aW9uIGxpbmVPZmZzZXQoYWxsTGluZXMsIGxpbmVObykge1xuICBsZXQgb2Zmc2V0ID0gMFxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgTWF0aC5taW4obGluZU5vIC0gMSwgYWxsTGluZXMubGVuZ3RoKTsgaW5kZXggKz0gMSkge1xuICAgIG9mZnNldCArPSBhbGxMaW5lc1tpbmRleF0ubGVuZ3RoICsgMVxuICB9XG4gIHJldHVybiBvZmZzZXRcbn1cblxuLyoqIFx1NTcyOFx1NzUzQlx1Njc3Rlx1NEVFM1x1NzgwMVx1NTMzQVx1OTAwOVx1NEUyRFx1ODg0Q1x1ODMwM1x1NTZGNFx1MzAwMiAqL1xuZnVuY3Rpb24gc2VsZWN0QXJlYUxpbmVzKGFyZWEsIHJhbmdlKSB7XG4gIGNvbnN0IGFsbExpbmVzID0gU3RyaW5nKGFyZWEudmFsdWUgfHwgJycpLnNwbGl0KCdcXG4nKVxuICBjb25zdCBzdGFydCA9IGxpbmVPZmZzZXQoYWxsTGluZXMsIHJhbmdlLmZyb20pXG4gIGNvbnN0IGVuZCA9IGxpbmVPZmZzZXQoYWxsTGluZXMsIHJhbmdlLnRvKSArIChhbGxMaW5lc1tyYW5nZS50byAtIDFdPy5sZW5ndGggPz8gMClcbiAgdHJ5IHtcbiAgICBhcmVhLmZvY3VzKClcbiAgICBhcmVhLnNldFNlbGVjdGlvblJhbmdlKHN0YXJ0LCBlbmQpXG4gICAgY29uc3QgbGluZUhlaWdodCA9IE51bWJlci5wYXJzZUZsb2F0KHdpbmRvdy5nZXRDb21wdXRlZFN0eWxlKGFyZWEpLmxpbmVIZWlnaHQpIHx8IDE4XG4gICAgYXJlYS5zY3JvbGxUb3AgPSBNYXRoLm1heCgwLCBsaW5lSGVpZ2h0ICogKHJhbmdlLmZyb20gLSAzKSlcbiAgfSBjYXRjaCB7IC8qIFx1OTAwOVx1NTMzQVx1NTkzMVx1OEQyNVx1NEUwRFx1NUY3MVx1NTRDRFx1NjI1M1x1NUYwMFx1NjU4N1x1NEVGNiAqLyB9XG59XG5cbi8qKiBcdTc1M0JcdTY3N0ZcdTVGMDJcdTZCNjVcdTUyQTBcdThGN0RcdUZGMUFcdTdCNDlcdTRFRTNcdTc4MDFcdTUzM0FcdTUxRkFcdTczQjBcdTU0MEVcdTUxOERcdTkwMDlcdTRFMkRcdTg4NENcdTMwMDIgKi9cbmZ1bmN0aW9uIHNlbGVjdExpbmVzV2hlblJlYWR5KGxpbmVzKSB7XG4gIGNvbnN0IHJhbmdlID0gcGFyc2VMaW5lcyhsaW5lcylcbiAgaWYgKCFyYW5nZSkgcmV0dXJuXG4gIGxldCB0cmllcyA9IDBcbiAgY29uc3QgdGljayA9ICgpID0+IHtcbiAgICBjb25zdCBhcmVhID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcigndGV4dGFyZWEud2YtY29kZScpXG4gICAgaWYgKCFhcmVhKSB7XG4gICAgICB0cmllcyArPSAxXG4gICAgICBpZiAodHJpZXMgPCA5MCkgd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKVxuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIHNlbGVjdEFyZWFMaW5lcyhhcmVhLCByYW5nZSlcbiAgfVxuICB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spXG59XG5cbi8qKiBcdTU3MjhcdTc1M0JcdTY3N0ZcdTkxQ0NcdTYyNTNcdTVGMDBcdTY1ODdcdTRFRjZcdUZGMDhcdTVFMjZcdTg4NENcdTUzRjdcdTY1RjZcdTk4N0FcdTVFMjZcdTkwMDlcdTRFMkRcdUZGMDlcdTMwMDIgKi9cbmZ1bmN0aW9uIG9wZW5DYW52YXNSZWZlcmVuY2UocmVjb3JkKSB7XG4gIGNvbnN0IHRhcmdldCA9IHJlY29yZC5hYnMgfHwgcmVjb3JkLnBhdGhcbiAgaWYgKCF0YXJnZXQpIHJldHVybiBmYWxzZVxuICBjb25zdCB3b3Jrc3BhY2VzID0gcGx1Z2luQ3R4Py5nZXQ/Lignd29ya3NwYWNlcycpXG4gIFByb21pc2UucmVzb2x2ZShvcGVuQWJzb2x1dGVJbkNhbnZhcyh0YXJnZXQsIHdvcmtzcGFjZXMpKS5jYXRjaCgoKSA9PiB7fSlcbiAgaWYgKHJlY29yZC5saW5lcykgc2VsZWN0TGluZXNXaGVuUmVhZHkocmVjb3JkLmxpbmVzKVxuICByZXR1cm4gdHJ1ZVxufVxuXG4vKiogXHU4QkU1XHU2NTg3XHU2NzJDXHU4MjgyXHU3MEI5XHU2NjJGXHU1NDI2XHU1QzVFXHU0RThFXHU0RTBEXHU4QkU1XHU4OEFCXHU5QUQ4XHU0RUFFXHU3Njg0XHU1MzNBXHU1N0RGXHUzMDAyICovXG5mdW5jdGlvbiBza2lwTm9kZShub2RlKSB7XG4gIGNvbnN0IGVsID0gbm9kZT8ucGFyZW50RWxlbWVudFxuICByZXR1cm4gQm9vbGVhbihlbD8uY2xvc2VzdD8uKFNLSVBfU0VMRUNUT1IpKVxufVxuXG4vKipcbiAqIFx1NTcyOFx1NUJGOVx1OEJERFx1OTFDQ1x1OUFEOFx1NEVBRVx1NEUwMFx1NkJCNVx1NTM5Rlx1NjU4N1x1RkYwOFx1NzUyOFx1NkQ0Rlx1ODlDOFx1NTY2OFx1OTAwOVx1NTMzQVx1OUFEOFx1NEVBRVx1RkYwQ1x1NEUwRFx1NjUzOSBSZWFjdCBcdTdCQTFcdTc0MDZcdTc2ODQgRE9NXHVGRjA5XHUzMDAyXG4gKiBAcGFyYW0gcGFzc2FnZSBcdTVGMTVcdTc1MjhcdTUzOUZcdTY1ODdcdTMwMDJcbiAqIEByZXR1cm5zIFx1NjYyRlx1NTQyNlx1NjI3RVx1NTIzMFx1NUU3Nlx1OUFEOFx1NEVBRVx1MzAwMlxuICovXG5mdW5jdGlvbiBoaWdobGlnaHRUcmFuc2NyaXB0KHBhc3NhZ2UpIHtcbiAgY29uc3QgbmVlZGxlID0gU3RyaW5nKHBhc3NhZ2UgfHwgJycpLnRyaW0oKVxuICBpZiAoIW5lZWRsZSkgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IHNjb3BlID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtY29udmVyc2F0aW9uLXNjcm9sbF0nKSB8fCBkb2N1bWVudC5ib2R5XG4gIGNvbnN0IHByb2JlcyA9IFtuZWVkbGUuc2xpY2UoMCwgMjQpLCBuZWVkbGUuc2xpY2UoMCwgMTIpLCBuZWVkbGUuc2xpY2UoMCwgNildLmZpbHRlcihCb29sZWFuKVxuICBjb25zdCB3YWxrZXIgPSBkb2N1bWVudC5jcmVhdGVUcmVlV2Fsa2VyKHNjb3BlLCBOb2RlRmlsdGVyLlNIT1dfVEVYVClcbiAgbGV0IG5vZGUgPSB3YWxrZXIubmV4dE5vZGUoKVxuICB3aGlsZSAobm9kZSkge1xuICAgIGNvbnN0IHZhbHVlID0gbm9kZS5ub2RlVmFsdWUgfHwgJydcbiAgICBpZiAodmFsdWUubGVuZ3RoID49IDIgJiYgIXNraXBOb2RlKG5vZGUpKSB7XG4gICAgICBmb3IgKGNvbnN0IHByb2JlIG9mIHByb2Jlcykge1xuICAgICAgICBjb25zdCBhdCA9IHZhbHVlLmluZGV4T2YocHJvYmUpXG4gICAgICAgIGlmIChhdCA8IDApIGNvbnRpbnVlXG4gICAgICAgIGNvbnN0IHJhbmdlID0gZG9jdW1lbnQuY3JlYXRlUmFuZ2UoKVxuICAgICAgICByYW5nZS5zZXRTdGFydChub2RlLCBhdClcbiAgICAgICAgcmFuZ2Uuc2V0RW5kKG5vZGUsIE1hdGgubWluKHZhbHVlLmxlbmd0aCwgYXQgKyBuZWVkbGUubGVuZ3RoKSlcbiAgICAgICAgY29uc3Qgc2VsZWN0aW9uID0gd2luZG93LmdldFNlbGVjdGlvbigpXG4gICAgICAgIHNlbGVjdGlvbj8ucmVtb3ZlQWxsUmFuZ2VzKClcbiAgICAgICAgc2VsZWN0aW9uPy5hZGRSYW5nZShyYW5nZSlcbiAgICAgICAgbm9kZS5wYXJlbnRFbGVtZW50Py5zY3JvbGxJbnRvVmlldyh7IGJsb2NrOiAnY2VudGVyJywgYmVoYXZpb3I6ICdzbW9vdGgnIH0pXG4gICAgICAgIHJldHVybiB0cnVlXG4gICAgICB9XG4gICAgfVxuICAgIG5vZGUgPSB3YWxrZXIubmV4dE5vZGUoKVxuICB9XG4gIHJldHVybiBmYWxzZVxufVxuXG4vKipcbiAqIFx1NUI5QVx1NEY0RFx1NEUwMFx1Njc2MVx1NUYxNVx1NzUyOFx1NzY4NFx1Njc2NVx1NkU5MFx1MzAwMlxuICogQHBhcmFtIHJlY29yZCBcdTVGMTVcdTc1MjhcdThCQjBcdTVGNTVcdTMwMDJcbiAqIEByZXR1cm5zIFx1NjYyRlx1NTQyNlx1NjI2N1x1ODg0Q1x1NEU4Nlx1NUI5QVx1NEY0RFx1MzAwMlxuICovXG5leHBvcnQgZnVuY3Rpb24gZm9jdXNSZWZlcmVuY2UocmVjb3JkKSB7XG4gIGlmICghcmVjb3JkKSByZXR1cm4gZmFsc2VcbiAgaGlkZVByZXZpZXcoKVxuICBpZiAocmVjb3JkLmtpbmQgPT09ICdyZXBseScpIHJldHVybiBoaWdobGlnaHRUcmFuc2NyaXB0KHJlY29yZC5wcmV2aWV3KVxuICBpZiAocmVjb3JkLmtpbmQgPT09ICdjYW52YXMnIHx8IHJlY29yZC5raW5kID09PSAnZmlsZScpIHJldHVybiBvcGVuQ2FudmFzUmVmZXJlbmNlKHJlY29yZClcbiAgcmV0dXJuIGhpZ2hsaWdodFRyYW5zY3JpcHQocmVjb3JkLnByZXZpZXcpXG59XG5cbi8qKiBcdThGOTNcdTUxNjVcdTY4NDYgY2hpcCBcdTc2ODRcdTcwQjlcdTUxRkJcdUZGMDhEU0ggXHU3Njg0IG9wZW5SZWZlcmVuY2UgXHU5NEE5XHU1QjUwXHVGRjA5LT4gXHU2MzA5IHJlZiBcdTVCOUFcdTRGNERcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBvcGVuUmVmZXJlbmNlQnlSZWYocmVmKSB7XG4gIHJldHVybiBmb2N1c1JlZmVyZW5jZShyZWZlcmVuY2VPZihyZWYpKVxufVxuXG4vKipcbiAqIFx1N0VEMVx1NUI5QVx1NjBBQ1x1NTA1Q1x1OTg4NFx1ODlDOFx1NEUwRVx1NzBCOVx1NTFGQlx1NUI5QVx1NEY0RFx1MzAwMlxuICogQHJldHVybnMgXHU4OUUzXHU3RUQxXHU1MUZEXHU2NTcwXHUzMDAyXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBiaW5kUmVmZXJlbmNlUHJldmlldygpIHtcbiAgY29uc3Qgb25PdmVyID0gKGV2ZW50KSA9PiB7XG4gICAgY29uc3QgY2hpcCA9IGNsb3Nlc3RDaGlwKGV2ZW50LnRhcmdldClcbiAgICBpZiAoIWNoaXAgfHwgY2hpcCA9PT0gaG92ZXJDaGlwKSByZXR1cm5cbiAgICBzY2hlZHVsZVNob3coY2hpcClcbiAgfVxuICBjb25zdCBvbk91dCA9IChldmVudCkgPT4ge1xuICAgIGNvbnN0IGNoaXAgPSBjbG9zZXN0Q2hpcChldmVudC50YXJnZXQpXG4gICAgaWYgKCFjaGlwKSByZXR1cm5cbiAgICBjb25zdCB0byA9IGV2ZW50LnJlbGF0ZWRUYXJnZXRcbiAgICBpZiAodG8gJiYgKGNoaXAuY29udGFpbnModG8pIHx8IHBvcG92ZXI/LmNvbnRhaW5zKHRvKSkpIHJldHVyblxuICAgIHNjaGVkdWxlSGlkZSgpXG4gIH1cbiAgY29uc3Qgb25DbGljayA9IChldmVudCkgPT4ge1xuICAgIGlmIChldmVudC5idXR0b24gIT09IDAgfHwgZXZlbnQubWV0YUtleSB8fCBldmVudC5jdHJsS2V5IHx8IGV2ZW50LnNoaWZ0S2V5KSByZXR1cm5cbiAgICBpZiAoZXZlbnQudGFyZ2V0Py5jbG9zZXN0Py4oJy53Zi1maWxlLWNoaXAteCcpKSByZXR1cm5cbiAgICBjb25zdCBjaGlwID0gY2xvc2VzdENoaXAoZXZlbnQudGFyZ2V0KVxuICAgIC8vIFx1OEY5M1x1NTE2NVx1Njg0NiBjaGlwIFx1NzY4NFx1NzBCOVx1NTFGQlx1NzUzMSBEU0ggXHU2RDNFXHU1M0QxXHU3RUQ5IG9wZW5SZWZlcmVuY2VcdUZGMENcdThGRDlcdTkxQ0NcdTUzRUFcdTU5MDRcdTc0MDZcdTZDMTRcdTZDRTEgdGFnXG4gICAgaWYgKCFjaGlwIHx8ICFjaGlwLm1hdGNoZXMoJ1tkYXRhLXdmLWNoaXBdJykpIHJldHVyblxuICAgIGNvbnN0IHJlY29yZCA9IHJlY29yZE9mQ2hpcChjaGlwKVxuICAgIGlmICghcmVjb3JkKSByZXR1cm5cbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgZm9jdXNSZWZlcmVuY2UocmVjb3JkKVxuICB9XG4gIGNvbnN0IG9uU2Nyb2xsID0gKCkgPT4gaGlkZVByZXZpZXcoKVxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyb3ZlcicsIG9uT3ZlciwgdHJ1ZSlcbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm91dCcsIG9uT3V0LCB0cnVlKVxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIG9uQ2xpY2ssIHRydWUpXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdzY3JvbGwnLCBvblNjcm9sbCwgdHJ1ZSlcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsIG9uU2Nyb2xsKVxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJvdmVyJywgb25PdmVyLCB0cnVlKVxuICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJvdXQnLCBvbk91dCwgdHJ1ZSlcbiAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdjbGljaycsIG9uQ2xpY2ssIHRydWUpXG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3Njcm9sbCcsIG9uU2Nyb2xsLCB0cnVlKVxuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdyZXNpemUnLCBvblNjcm9sbClcbiAgICBoaWRlUHJldmlldygpXG4gICAgcG9wb3Zlcj8ucmVtb3ZlKClcbiAgICBwb3BvdmVyID0gbnVsbFxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFLQSxJQUFBQSxnQkFBa0I7OztBQ0xYLElBQU0sc0JBQXNCO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFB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QUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxPQUFTO0FBQUEsTUFDUixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxVQUFZO0FBQUEsTUFDWCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxJQUFNO0FBQUEsTUFDTCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxhQUFlO0FBQUEsTUFDZCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxPQUFTO0FBQUEsTUFDUixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxXQUFhO0FBQUEsTUFDWixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxLQUFPO0FBQUEsTUFDTixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxhQUFlO0FBQUEsTUFDZCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxPQUFTO0FBQUEsTUFDUixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxnQkFBa0I7QUFBQSxNQUNqQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxVQUFZO0FBQUEsTUFDWCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxlQUFpQjtBQUFBLE1BQ2hCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFNBQVc7QUFBQSxNQUNWLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlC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QSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGtCQUFvQjtBQUFBLE1BQ25CLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG1CQUFxQjtBQUFBLE1BQ3BCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG1CQUFxQjtBQUFBLE1BQ3BCLGVBQWlCO0FBQUEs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QUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGNBQWdCO0FBQUEsTUFDZixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxRQUFVO0FBQUEsTUFDVCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsRUFDRDtBQUFBLEVBQ0EsTUFBUTtBQUFBLEVBQ1IsZ0JBQWtCO0FBQUEsSUFDakIsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsS0FBTztBQUFBLElBQ1AsR0FBSztBQUFBLElBQ0wsT0FBUztBQUFBLElBQ1QsS0FBTztBQUFBLElBQ1AsT0FBUztBQUFBLElBQ1QsT0FBUztBQUFBLElBQ1QsV0FBYTtBQUFBLElBQ2IsYUFBZTtBQUFBLElBQ2YsY0FBZ0I7QUFBQSxJQUNoQixHQUFLO0FBQUEsSUFDTCxNQUFRO0FBQUEsSUFDUixNQUFRO0FBQUEsSUFDUixNQUFRO0FBQUEsSUFDUixRQUFVO0FBQUEsSUFDVixJQUFNO0FBQUEsSUFDTixLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxPQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxXQUFhO0FBQUEsSUFDYixRQUFVO0FBQUEsSUFDVixJQUFNO0FBQUEsSUFDTixLQUFPO0FBQUEsSUFDUCxPQUFTO0FBQUEsSUFDVCxNQUFRO0FBQUEsSUFDUixXQUFXO0FBQUEsSUFDWCxLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxNQUFRO0FBQUEsSUFDUixLQUFPO0FBQUEsSUFDUCxJQUFNO0FBQUEsSUFDTixNQUFRO0FBQUEsSUFDUixLQUFPO0FBQUEsSUFDUCxHQUFLO0FBQUEsSUFDTCxLQUFPO0FBQUEsSUFDUCxNQUFRO0FBQUEsSUFDUixLQUFPO0FBQUEsSUFDUCxJQUFNO0FBQUEsSUFDTixLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxXQUFhO0FBQUEsSUFDYixTQUFXO0FBQUEsSUFDWCxlQUFpQjtBQUFBLElBQ2pCLFlBQWM7QUFBQSxJQUNkLE9BQVM7QUFBQSxJQUNULFNBQVc7QUFBQSxJQUNYLElBQU07QUFBQSxJQUNOLE9BQVM7QUFBQSxJQUNULE1BQVE7QUFBQSxJQUNSLE1BQVE7QUFBQSxJQUNSLFFBQVU7QUFBQSxJQUNWLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLFNBQVc7QUFBQSxJQUNYLFVBQVk7QUFBQSxJQUNaLE1BQVE7QUFBQSxJQUNSLE1BQVE7QUFBQSxJQUNSLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLE1BQVE7QUFBQSxJQUNSLE9BQVM7QUFBQSxJQUNULFdBQWE7QUFBQSxJQUNiLFVBQVU7QUFBQSxJQUNWLFdBQVc7QUFBQSxJQUNYLFdBQVc7QUFBQSxJQUNYLFdBQVc7QUFBQSxJQUNYLFlBQVk7QUFBQSxJQUNaLFlBQVk7QUFBQSxJQUNaLFdBQVc7QUFBQSxJQUNYLFlBQVk7QUFBQSxJQUNaLFlBQVk7QUFBQSxJQUNaLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLE9BQVM7QUFBQSxJQUNULFFBQVU7QUFBQSxJQUNWLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLFFBQVU7QUFBQSxJQUNWLElBQU07QUFBQSxJQUNOLFNBQVc7QUFBQSxJQUNYLElBQU07QUFBQSxJQUNOLFVBQVk7QUFBQSxJQUNaLFFBQVU7QUFBQSxJQUNWLEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLGlCQUFpQjtBQUFBLElBQ2pCLE9BQVM7QUFBQSxJQUNULEtBQU87QUFBQSxJQUNQLFVBQVk7QUFBQSxJQUNaLE9BQVM7QUFBQSxJQUNULE1BQVE7QUFBQSxJQUNSLEtBQU87QUFBQSxJQUNQLElBQU07QUFBQSxJQUNOLGlCQUFpQjtBQUFBLElBQ2pCLFdBQWE7QUFBQSxJQUNiLE9BQVM7QUFBQSxJQUNULElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLE9BQVM7QUFBQSxJQUNULFdBQVc7QUFBQSxJQUNYLFVBQVk7QUFBQSxJQUNaLE1BQVE7QUFBQSxJQUNSLE1BQVE7QUFBQSxJQUNSLFlBQWM7QUFBQSxJQUNkLFFBQVU7QUFBQSxJQUNWLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLFlBQVk7QUFBQSxJQUNaLFlBQVk7QUFBQSxJQUNaLE1BQVE7QUFBQSxJQUNSLFlBQVk7QUFBQSxJQUNaLFlBQVk7QUFBQSxJQUNaLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLEdBQUs7QUFBQSxJQUNMLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLFlBQVk7QUFBQSxJQUNaLFlBQVk7QUFBQSxJQUNaLE1BQVE7QUFBQSxJQUNSLGFBQWU7QUFBQSxJQUNmLE1BQVE7QUFBQSxJQUNSLGNBQWM7QUFBQSxJQUNkLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLE9BQVM7QUFBQSxJQUNULEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLFFBQVU7QUFBQSxJQUNWLE1BQVE7QUFBQSxJQUNSLElBQU07QUFBQSxJQUNOLFdBQVc7QUFBQSxJQUNYLFFBQVU7QUFBQSxJQUNWLGVBQWU7QUFBQSxJQUNmLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLE1BQVE7QUFBQSxJQUNSLFdBQVc7QUFBQSxJQUNYLFdBQVc7QUFBQSxJQUNYLE1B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LElBQ2YsbUJBQW1CO0FBQUEsSUFDbkIscUJBQXFCO0FBQUEsSUFDckIsb0JBQW9CO0FBQUEsSUFDcEIsT0FBUztBQUFBLElBQ1QsZUFBZTtBQUFBLElBQ2YsV0FBYTtBQUFBLElBQ2IsbUJBQW1CO0FBQUEsSUFDbkIsY0FBYztBQUFBLElBQ2Qsc0JBQXNCO0FBQUEsSUFDdEIsb0JBQW9CO0FBQUEsSUFDcEIsaUJBQWlCO0FBQUEsSUFDakIsYUFBZTtBQUFBLElBQ2YsZ0JBQWdCO0FBQUEsSUFDaEIsc0JBQXNCO0FBQUEsSUFDdEIsb0JBQW9CO0FBQUEsSUFDcEIsVUFBWTtBQUFBLElBQ1osZUFBZTtBQUFBLElBQ2YscUJBQXFCO0FBQUEsSUFDckIsaUJBQWlCO0FBQUEsSUFDakIsa0JBQWtCO0FBQUEsSUFDbEIsb0JBQW9CO0FBQUEsSUFDcEIsaUJBQWlCO0FBQUEsSUFDakIsdUJBQXVCO0FBQUEsSUFDdkIsd0JBQXdCO0FBQUEsSUFDeEIsd0JBQXdCO0FBQUEsSUFDeEIsY0FBYztBQUFBLElBQ2QsYUFBYTtBQUFBLElBQ2IscUJBQXFCO0FBQUEsSUFDckIsc0JBQXNCO0FBQUEsSUFDdEIsc0JBQXNCO0FBQUEsSUFDdEIscUJBQXFCO0FBQUEsSUFDckIsMkJBQTJCO0FBQUEsSUFDM0IsNEJBQTRCO0FBQUEsSUFDNUIsNEJBQTRCO0FBQUEsSUFDNUIsMkJBQTJCO0FBQUEsSUFDM0IscUJBQXFCO0FBQUEsSUFDckIsc0JBQXNCO0FBQUEsSUFDdEIsc0JBQXNCO0FBQUEsSUFDdEIscUJBQXFCO0FBQUEsSUFDckIsa0JBQWtCO0FBQUEsSUFDbEIsbUJBQW1CO0FBQUEsSUFDbkIsbUJBQW1CO0FBQUEsSUFDbkIsa0JBQWtCO0FBQUEsSUFDbEIsbUJBQW1CO0FBQUEsSUFDbkIsb0JBQW9CO0FBQUEsSUFDcEIsb0JBQW9CO0FBQUEsSUFDcEIsbUJBQW1CO0FBQUEsSUFDbkIsU0FBVztBQUFBLElBQ1gsU0FBVztBQUFBLElBQ1gsZUFBZTtBQUFBLElBQ2YsZUFBZTtBQUFBLElBQ2YsY0FBYztBQUFBLElBQ2Qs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QUNSLE1BQVE7QUFBQSxNQUNSLFFBQVU7QUFBQSxNQUNWLElBQU07QUFBQSxNQUNOLEtBQU87QUFBQSxNQUNQLEtBQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLEtBQU87QUFBQSxNQUNQLEtBQU87QUFBQSxNQUNQLEtBQU87QUFBQSxNQUNQLFdBQWE7QUFBQSxNQUNiLFFBQVU7QUFBQSxNQUNWLElBQU07QUFBQSxNQUNOLEtBQU87QUFBQSxNQUNQLE9BQVM7QUFBQSxNQUNULE1BQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLEtBQU87QUFBQSxNQUNQLEtBQU87QUFBQSxNQUNQLEtBQU87QUFBQSxNQUNQLE1BQVE7QUFBQSxNQUNSLEtBQU87QUFBQSxNQUNQLElBQU07QUFBQSxNQUNOLE1BQVE7QUFBQSxNQUNSLEtBQU87QUFBQSxNQUNQLEdBQUs7QUFBQSxNQUNMLEtBQU87QUFBQSxNQUNQLE1BQVE7QUFBQSxNQUNSLEtBQU87QUFBQSxNQUNQLElBQU07QUFBQSxNQUNOLEtBQU87QUFBQSxNQUNQLEtBQU87QUFBQSxNQUNQLEtBQU87QUFBQSxNQUNQLFdBQWE7QUFBQSxNQUNiLFNBQVc7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsWUFBYztBQUFBLE1BQ2QsT0FBUztBQUFBLE1BQ1QsU0FBVztBQUFBLE1BQ1gsSUFBTTtBQUFBLE1BQ04sT0FBUztBQUFBLE1BQ1QsTUFBUTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsUUFBVTtBQUFBLE1BQ1YsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsU0FBVztBQUFBLE1BQ1gsVUFBWTtBQUFBLE1BQ1osTUFBUTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLE1BQ1AsSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsT0FBUztBQUFBLE1BQ1QsV0FBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLE1BQ1YsV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLE1BQ1gsWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLE1BQ1gsWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLE1BQ1osSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsT0FBUztBQUFBLE1BQ1QsUUFBVTtBQUFBLE1BQ1YsSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLE1BQ1AsUUFBVTtBQUFBLE1BQ1YsSUFBTTtBQUFBLE1BQ04sU0FBVztBQUFBLE1BQ1gsSUFBTTtBQUFBLE1BQ04sVUFBWTtBQUFBLE1BQ1osUUFBVTtBQUFBLE1BQ1YsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsaUJBQWlCO0FBQUEsTUFDakIsT0FBUztBQUFBLE1BQ1QsS0FBTztBQUFBLE1BQ1AsVUFBWTtBQUFBLE1BQ1osT0FBUztBQUFBLE1BQ1QsTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsSUFBTTtBQUFBLE1BQ04saUJBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLE1BQ2IsT0FBUztBQUFBLE1BQ1QsSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsT0FBUztBQUFBLE1BQ1QsV0FBVztBQUFBLE1BQ1gsVUFBWTtBQUFBLE1BQ1osTUFBUTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsWUFBYztBQUFBLE1BQ2QsUUFBVTtBQUFBLE1BQ1YsSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLE1BQ1osTUFBUTtBQUFBLE1BQ1IsWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLE1BQ1osSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsR0FBSztBQUFBLE1BQ0wsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLE1BQ1osTUFBUTtBQUFBLE1BQ1IsYUFBZTtBQUFBLE1BQ2YsTUFBUTtBQUFBLE1BQ1IsY0FBYztBQUFBLE1BQ2QsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsT0FBUztBQUFBLE1BQ1QsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsUUFBVTtBQUFBLE1BQ1YsTUFBUTtBQUFBLE1BQ1IsSUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsUUFBVTtBQUFBLE1BQ1YsZUFBZTtBQUFBLE1BQ2YsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLE1BQ1gsTUFBUTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsV0FBYTtBQUFBLE1BQ2IsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsT0FBUztBQUFBLE1BQ1QsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsbUJBQW1CO0FBQUEsTUFDbkIscUJBQXFCO0FBQUEsTUFDckIsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1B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LE1BQU0sT0FBTyxpQkFBaUIsTUFBTSxJQUFJLE1BQU07QUFBQSxJQUNoRCxFQUFFLE1BQU0saUJBQWlCLElBQUksZ0NBQWdDLE9BQU8sR0FBRztBQUFBLElBQ3ZFO0FBQUEsRUFDRixDQUFDO0FBRUQsTUFBSSxNQUFNLE9BQU8sMkJBQTJCLE1BQU0sSUFBSSxNQUFNO0FBQUEsSUFDMUQsRUFBRSxNQUFNLDJCQUEyQixJQUFJLG1DQUFtQyxPQUFPLEdBQUcsT0FBTyx1Q0FBUztBQUFBLElBQ3BHO0FBQUEsRUFDRixDQUFDO0FBQ0QsTUFBSSxPQUFPLE1BQU0sZUFBZSxHQUFHLENBQUM7QUFDcEMsTUFBSSxPQUFPLE1BQU0sY0FBYyxHQUFHLENBQUM7QUFDbkMsTUFBSSxPQUFPLE1BQU0sZUFBZSxHQUFHLENBQUM7QUFDcEMsTUFBSSxPQUFPLE1BQU0scUJBQXFCLENBQUM7QUFDdkMsTUFBSSxPQUFPLE1BQU0seUJBQXlCLENBQUM7QUFDM0MsTUFBSSxPQUFPLE1BQU0saUJBQWlCLENBQUM7QUFHbkMsTUFBSSxPQUFPLE1BQU07QUFDZixVQUFNLFdBQVcsSUFBSSxNQUFNLGVBQWU7QUFDMUMsUUFBSSxDQUFDLFVBQVUsZUFBZ0IsUUFBTyxNQUFNO0FBQUEsSUFBQztBQUM3QyxRQUFJO0FBQ0YsWUFBTSxNQUFNLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxRQUNsRCxlQUFlLENBQUMsVUFBVSxjQUFjLG1CQUFtQixXQUFXLEdBQUc7QUFBQSxNQUMzRSxDQUFDLENBQUM7QUFDRixZQUFNLGFBQWEseUJBQXlCLElBQUk7QUFDaEQsYUFBTyxNQUFNO0FBQ1gsbUJBQVc7QUFDWCxZQUFJLE9BQU8sUUFBUSxXQUFZLEtBQUk7QUFBQSxNQUNyQztBQUFBLElBQ0YsU0FBUyxPQUFPO0FBQ2QsY0FBUSxNQUFNLGtGQUFxQyxLQUFLO0FBQ3hELGFBQU8sTUFBTTtBQUFBLE1BQUM7QUFBQSxJQUNoQjtBQUFBLEVBQ0YsQ0FBQztBQUNIO0FBRUEsSUFBTyxpQkFBUSxFQUFFLE1BQU0sUUFBUSxNQUFNOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcmVhY3QiLCAibmFtZSIsICJwcmVmcyIsICJhcHBseSIsICJSZWFjdCIsICJpbXBvcnRfcmVhY3QiLCAibmFtZSIsICJSZWFjdCIsICJpbXBvcnRfcmVhY3QiLCAibmFtZSIsICJwYXRoIiwgIlJlYWN0IiwgImltcG9ydF9yZWFjdCIsICJpbXBvcnRfcmVhY3QiLCAiUmVhY3QiLCAibmFtZSIsICJSZWFjdCIsICJ0YWIiLCAibmV4dCIsICJvdmVybGF5IiwgImZyYW1lIiwgIlNLSVAiLCAiZmlsZUdseXBoIiwgIm5hbWUiLCAiUmVhY3QiLCAicm93IiwgInBsdWdpbkN0eCIsICJyb3ciLCAiUmVhY3QiXQp9Cg==

//# sourceMappingURL=client.js.map
