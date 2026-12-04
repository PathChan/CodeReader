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
  .wf-terminal-log {
    flex: 1; min-height: 0; margin: 0; padding: 16px; overflow: auto; white-space: pre-wrap;
    color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-base);
    font: 12px/1.6 ui-monospace, Consolas, monospace;
  }
  .wf-terminal-input {
    box-sizing: border-box; width: 100%; padding: 8px 10px; border: 0;
    border-top: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-primary);
    background: var(--dsw-alias-bg-base); outline: none; font: 12px ui-monospace, Consolas, monospace;
  }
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
var SKIP = ".wf-editor, .wf-tree, .wf-mention-menu, .wf-select-bubble, .wf-file-chip, [data-composer-card], [data-composer-seat], textarea, input";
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
    save: '<path d="M5 5h11l3 3v11H5z"/><path d="M8 5v5h7V5M8 19v-6h8v6"/>'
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
function TerminalPanel() {
  const current = useStore();
  const [status, setStatus] = (0, import_react4.useState)({ connected: false, cwd: "", shell: "" });
  const [command, setCommand] = (0, import_react4.useState)("");
  const [log, setLog] = (0, import_react4.useState)("\u6B63\u5728\u8FDE\u63A5\u5DE5\u4F5C\u533A\u7EC8\u7AEF\u2026");
  const [busy, setBusy] = (0, import_react4.useState)(false);
  (0, import_react4.useEffect)(() => {
    const query = current.root ? `?root=${encodeURIComponent(current.root)}` : "";
    fetch(`${TERMINAL}${query}`).then(readJson).then((data) => {
      setStatus(data);
      setLog(`\u5DF2\u8FDE\u63A5\u5230 ${data.cwd}
\u4F7F\u7528 ${data.shell}
`);
    }).catch((reason) => setLog(`\u7EC8\u7AEF\u8FDE\u63A5\u5931\u8D25\uFF1A${reason instanceof Error ? reason.message : String(reason)}`));
  }, [current.root]);
  async function run() {
    const text = command.trim();
    if (!text || busy) return;
    setBusy(true);
    setLog((value) => `${value}
$ ${text}
`);
    setCommand("");
    try {
      const data = await readJson(await fetch(TERMINAL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: text, root: current.root })
      }));
      setStatus((currentStatus) => ({ ...currentStatus, connected: true, cwd: data.cwd || currentStatus.cwd }));
      setLog((value) => `${value}${data.stdout || ""}${data.stderr || ""}`);
    } catch (reason) {
      setLog((value) => `${value}${reason instanceof Error ? reason.message : String(reason)}
`);
    } finally {
      setBusy(false);
    }
  }
  return import_react4.default.createElement(
    "div",
    { className: "wf-terminal" },
    import_react4.default.createElement(
      "div",
      { className: "wf-toolbar" },
      import_react4.default.createElement("span", { className: `wf-hub-dot${status.connected ? " is-on" : ""}` }),
      import_react4.default.createElement("span", { className: "wf-toolbar-title" }, "\u7EC8\u7AEF"),
      import_react4.default.createElement("button", { type: "button", className: "wf-icon-btn", title: "\u5173\u95ED", onClick: closePanel }, uiIcon("close"))
    ),
    import_react4.default.createElement("pre", { className: "wf-terminal-log" }, log),
    import_react4.default.createElement("input", {
      className: "wf-terminal-input",
      value: command,
      placeholder: busy ? "\u6B63\u5728\u6267\u884C\u2026" : "\u8F93\u5165\u547D\u4EE4\u540E\u56DE\u8F66",
      disabled: busy || !status.connected,
      onChange: (event) => setCommand(event.target.value),
      onKeyDown: (event) => {
        if (event.key === "Enter") run();
      }
    })
  );
}
function IdeLayer() {
  const current = useStore();
  const treeRef = (0, import_react4.useRef)(null);
  const editorRef = (0, import_react4.useRef)(null);
  const filesOpen = current.panel === "files";
  const terminalOpen = current.panel === "terminal";
  const showTree = (filesOpen || terminalOpen || current.closing) && !current.sidebarCollapsed;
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
      if (tree && region && showTree) {
        const frameRect2 = frame2.getBoundingClientRect();
        const regionRect = region.getBoundingClientRect();
        tree.style.display = "flex";
        tree.style.top = `${Math.max(0, regionRect.top - frameRect2.top)}px`;
        tree.style.left = `${Math.max(0, regionRect.left - frameRect2.left)}px`;
        tree.style.width = `${regionRect.width}px`;
        tree.style.height = `${regionRect.height}px`;
      } else if (tree) tree.style.display = "none";
      const frameRect = frame2.getBoundingClientRect();
      const fallback = Math.round(Math.min(frameRect.width * 0.46, 760));
      const width = Math.round(Math.min(Math.max(state.editorWidth || fallback, 280), frameRect.width * 0.72));
      if (editor && editorOpen && center) {
        editor.style.display = "flex";
        editor.style.top = "0";
        editor.style.width = `${width}px`;
        center.style.marginRight = `${width}px`;
      } else {
        if (editor) editor.style.display = "none";
        if (center) center.style.marginRight = editorHidden ? "36px" : "";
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
      if (center) center.style.marginRight = "";
    };
  }, [showTree, filesOpen, terminalOpen, editorOpen, editorHidden, current.closing, current.sidebarCollapsed, current.editorWidth]);
  if (!showTree && !editorOpen && !editorHidden) return null;
  return import_react4.default.createElement(
    import_react4.default.Fragment,
    null,
    showTree ? import_react4.default.createElement("div", {
      ref: treeRef,
      className: `wf-tree-slot${current.closing ? " is-closing" : ""}`
    }, filesOpen || current.closing && current.panel !== "terminal" ? import_react4.default.createElement(FileTree) : import_react4.default.createElement(TerminalPanel)) : null,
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
        return [{
          id: "open-files",
          label: "\u6253\u5F00\u6587\u4EF6",
          run: () => {
            openFiles(path);
          }
        }];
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL2NsaWVudC9wbHVnaW4udHMiLCAic3JjL2NsaWVudC9kZXNpZ24tc3lzdGVtLnRzIiwgInNyYy9jbGllbnQvc2V0aS92cy1zZXRpLWljb24tdGhlbWUuanNvbiIsICJzcmMvY2xpZW50L2ZpbGUtaWNvbnMudHMiLCAic3JjL2NsaWVudC9wcmVmcy50cyIsICJzcmMvY2xpZW50L3NldHRpbmdzLXBhZ2UudHMiLCAic3JjL2NsaWVudC9jb21wb3Nlci11aS50cyIsICJzcmMvY2xpZW50L3JlZmVyZW5jZS1jb2RlYy50cyIsICJzcmMvY2xpZW50L2NvbXBvc2VyLnRzIiwgInNyYy9jbGllbnQvY29udmVyc2F0aW9uLXVpLnRzIiwgInNyYy9jbGllbnQvbWVudGlvbi1tZW51LnRzIiwgInNyYy9jbGllbnQvdmlld3MudHMiLCAic3JjL2NsaWVudC9oaWdobGlnaHQudHMiLCAic3JjL2NsaWVudC9yZWZlcmVuY2UtcHJldmlldy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLyoqXG4gKiBcdTVERTVcdTRGNUNcdTUzM0FcdTY1ODdcdTRFRjZcdTU5MzlcdTg4NENcdUZGMUFcdTU3MjhcdTMwMENcdTY1QjBcdTRGMUFcdThCRERcdTMwMERcdTYzMDlcdTk0QUVcdTVERTZcdTRGQTdcdTY1M0VcdTMwMENcdTYyNTNcdTVGMDBcdTY1ODdcdTRFRjZcdTMwMERcdTMwMDJcbiAqIFx1NjJFNlx1NjIyQVx1NEVBN1x1NzI2OVx1OERFRlx1NUY4NFx1NzY4NFx1N0NGQlx1N0VERlx1NjI1M1x1NUYwMFx1RkYwQ1x1NTNFRlx1NjUzOVx1NEUzQVx1NTcyOFx1NzUzQlx1Njc3Rlx1NEUyRFx1NjI1M1x1NUYwMFx1RkYxQlx1ODFFQVx1NUI5QVx1NEU0OSBAIFx1NjU4N1x1NEVGNlx1ODNEQ1x1NTM1NVx1MzAwMlxuICovXG4vLyBAdHMtbm9jaGVja1xuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuaW1wb3J0IHR5cGUgeyBDb250ZXh0IH0gZnJvbSAnQGRlZXBzZWVrLWFpL2NvcmRpcydcbmltcG9ydCB7IFdPUktTUEFDRV9GSUxFU19DU1MgfSBmcm9tICcuL2Rlc2lnbi1zeXN0ZW0nXG5pbXBvcnQgeyBzZXRpRm9udEZhY2VDc3MgfSBmcm9tICcuL2ZpbGUtaWNvbnMnXG5pbXBvcnQgeyBnZXRQcmVmcyB9IGZyb20gJy4vcHJlZnMnXG5pbXBvcnQgeyBGaWxlU2V0dGluZ3NQYWdlIH0gZnJvbSAnLi9zZXR0aW5ncy1wYWdlJ1xuaW1wb3J0IHsgQ29tcG9zZXJCcmlkZ2UgfSBmcm9tICcuL2NvbXBvc2VyLXVpJ1xuaW1wb3J0IHsgYmluZENvbXBvc2VyRHJvcCwgYmluZFBsdWdpbkN0eCB9IGZyb20gJy4vY29tcG9zZXInXG5pbXBvcnQgeyBiaW5kQ29udmVyc2F0aW9uRGVjb3JhdGUsIFJlcGx5U2VsZWN0aW9uQnViYmxlIH0gZnJvbSAnLi9jb252ZXJzYXRpb24tdWknXG5pbXBvcnQgeyBiaW5kTWVudGlvbkN0eCwgRmlsZU1lbnRpb25NZW51IH0gZnJvbSAnLi9tZW50aW9uLW1lbnUnXG5pbXBvcnQgeyByZWZlcmVuY2VTb3VyY2UsIG1hcmtSZWZlcmVuY2VTb3VyY2VSZWFkeSB9IGZyb20gJy4vcmVmZXJlbmNlLWNvZGVjJ1xuaW1wb3J0IHsgYmluZFByZXZpZXdDdHgsIGJpbmRSZWZlcmVuY2VQcmV2aWV3LCBvcGVuUmVmZXJlbmNlQnlSZWYgfSBmcm9tICcuL3JlZmVyZW5jZS1wcmV2aWV3J1xuaW1wb3J0IHsgYXBwbHlUaGVtZSwgSWRlTGF5ZXIsIG9wZW5BYnNvbHV0ZUluQ2FudmFzLCBvcGVuRmlsZXMsIHNhdmVBY3RpdmVGcm9tS2V5Ym9hcmQsIHNldEFnZW50UnVubmluZywgc3RhdGUgfSBmcm9tICcuL3ZpZXdzJ1xuXG5jb25zdCBGSUxFX0lDT04gPSAnPHN2ZyB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHBhdGggZD1cIk00IDUuNWg2bDIgMkgyMHYxMUg0elwiLz48cGF0aCBkPVwiTTQgNy41aDE2XCIvPjwvc3ZnPidcblxuZnVuY3Rpb24gc2Vzc2lvbnNPZihjdHgpIHtcbiAgcmV0dXJuIGN0eC5nZXQ/Lignc2Vzc2lvbnMnKSA/PyB3b3Jrc3BhY2VzT2YoY3R4KT8uc2Vzc2lvbnMgPz8gY3R4LnNlc3Npb25zXG59XG5cbmZ1bmN0aW9uIGlzQWdlbnRSdW5uaW5nKGN0eCkge1xuICBjb25zdCBsaXN0ID0gc2Vzc2lvbnNPZihjdHgpPy5saXN0Py5nZXRTbmFwc2hvdD8uKClcbiAgY29uc3Qgcm93cyA9IGxpc3Q/LmJ5SWQgPyBPYmplY3QudmFsdWVzKGxpc3QuYnlJZCkgOiBbXVxuICBpZiAocm93cy5zb21lKChyb3cpID0+IHJvdz8ucnVubmluZykpIHJldHVybiB0cnVlXG4gIGNvbnN0IGN1cnJlbnQgPSBsaXN0Py5jdXJyZW50ICYmIGxpc3QuYnlJZD8uW2xpc3QuY3VycmVudF1cbiAgcmV0dXJuIEJvb2xlYW4oY3VycmVudD8ucnVubmluZylcbn1cblxuZnVuY3Rpb24gd29ya3NwYWNlc09mKGN0eCkge1xuICByZXR1cm4gY3R4LmdldD8uKCd3b3Jrc3BhY2VzJykgPz8gY3R4LndvcmtzcGFjZXNcbn1cblxuZnVuY3Rpb24gd29ya3NwYWNlUGF0aChyb3csIGN0eCkge1xuICBjb25zdCB0aXRsZSA9IHJvdy5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwiX3RpdGxlXCJdJyk/LnRleHRDb250ZW50Py50cmltKClcbiAgY29uc3QgaXRlbXMgPSB3b3Jrc3BhY2VzT2YoY3R4KT8ubGlzdD8uZ2V0U25hcHNob3Q/LigpPy5pdGVtcyA/PyBbXVxuICBpZiAodGl0bGUgJiYgaXRlbXMubGVuZ3RoKSB7XG4gICAgY29uc3QgZXhhY3QgPSBpdGVtcy5maW5kKChpdGVtKSA9PiBpdGVtLnRpdGxlID09PSB0aXRsZSlcbiAgICBpZiAoZXhhY3Q/LnBhdGgpIHJldHVybiBleGFjdC5wYXRoXG4gICAgY29uc3QgYnlCYXNlID0gaXRlbXMuZmluZCgoaXRlbSkgPT4ge1xuICAgICAgY29uc3QgYmFzZSA9IFN0cmluZyhpdGVtLnBhdGggfHwgJycpLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5zcGxpdCgnLycpLmZpbHRlcihCb29sZWFuKS5wb3AoKVxuICAgICAgcmV0dXJuIGJhc2UgPT09IHRpdGxlXG4gICAgfSlcbiAgICBpZiAoYnlCYXNlPy5wYXRoKSByZXR1cm4gYnlCYXNlLnBhdGhcbiAgfVxuICBjb25zdCBzZXNzaW9ucyA9IHdvcmtzcGFjZXNPZihjdHgpPy5zZXNzaW9ucz8ubGlzdD8uZ2V0U25hcHNob3Q/LigpXG4gIGNvbnN0IGN1cnJlbnQgPSBzZXNzaW9ucz8uY3VycmVudFxuICBjb25zdCBjd2QgPSBjdXJyZW50ICYmIHNlc3Npb25zPy5ieUlkPy5bY3VycmVudF0/LmN3ZFxuICBpZiAoY3dkKSByZXR1cm4gY3dkXG4gIHJldHVybiBpdGVtc1swXT8ucGF0aCB8fCAnJ1xufVxuXG5mdW5jdGlvbiBtYWtlRmlsZXNCdXR0b24oKSB7XG4gIGNvbnN0IGJ1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpXG4gIGJ1dHRvbi50eXBlID0gJ2J1dHRvbidcbiAgYnV0dG9uLmNsYXNzTmFtZSA9ICd3Zi1yb3ctYWN0aW9uJ1xuICBidXR0b24udGl0bGUgPSAnXHU2MjUzXHU1RjAwXHU2NTg3XHU0RUY2J1xuICBidXR0b24uc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgJ1x1NjI1M1x1NUYwMFx1NjU4N1x1NEVGNicpXG4gIGJ1dHRvbi5kYXRhc2V0LndvcmtzcGFjZUZpbGVzQWN0aW9uID0gJ2ZpbGVzJ1xuICBidXR0b24uaW5uZXJIVE1MID0gRklMRV9JQ09OXG4gIHJldHVybiBidXR0b25cbn1cblxuZnVuY3Rpb24gaW5qZWN0Um93QWN0aW9ucyhjdHgpIHtcbiAgLy8gXHU1RjUzXHU1MjREXHU0RkE3XHU2ODBGXHU4ODRDXHU3Njg0IGNsYXNzIFx1NEVDRFx1NjYyRiBgKl9wcm9qZWN0Um93YFx1RkYwQ1x1NEY0Nlx1NEUwRFx1NTE4RFx1NUUyNiByb2xlPVwidHJlZWl0ZW1cIlx1MzAwMlxuICBjb25zdCByb3dzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnW2NsYXNzKj1cIl9wcm9qZWN0Um93XCJdJylcbiAgZm9yIChjb25zdCByb3cgb2Ygcm93cykge1xuICAgIGNvbnN0IGFjdGlvbnMgPSByb3cucXVlcnlTZWxlY3RvcignW2NsYXNzKj1cIl9yb3dBY3Rpb25zXCJdJylcbiAgICBpZiAoIWFjdGlvbnMpIGNvbnRpbnVlXG4gICAgbGV0IGhvc3QgPSByb3cucXVlcnlTZWxlY3RvcignW2RhdGEtd29ya3NwYWNlLWZpbGVzLXJvd10nKVxuICAgIGlmICghaG9zdCkge1xuICAgICAgaG9zdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKVxuICAgICAgaG9zdC5kYXRhc2V0LndvcmtzcGFjZUZpbGVzUm93ID0gJzEnXG4gICAgICBob3N0LnN0eWxlLmRpc3BsYXkgPSAnaW5saW5lLWZsZXgnXG4gICAgICBjb25zdCBidXR0b24gPSBtYWtlRmlsZXNCdXR0b24oKVxuICAgICAgY29uc3Qgc2FtcGxlID0gYWN0aW9ucy5xdWVyeVNlbGVjdG9yKCdidXR0b24nKVxuICAgICAgaWYgKHNhbXBsZT8uY2xhc3NOYW1lKSBidXR0b24uY2xhc3NOYW1lID0gYCR7c2FtcGxlLmNsYXNzTmFtZX0gd2Ytcm93LWFjdGlvbmBcbiAgICAgIGhvc3QuYXBwZW5kKGJ1dHRvbilcbiAgICAgIGFjdGlvbnMuaW5zZXJ0QmVmb3JlKGhvc3QsIGFjdGlvbnMuZmlyc3RDaGlsZClcbiAgICB9XG4gICAgY29uc3QgZmlsZXNCdXR0b24gPSBob3N0LnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLXdvcmtzcGFjZS1maWxlcy1hY3Rpb249XCJmaWxlc1wiXScpXG4gICAgZmlsZXNCdXR0b24uY2xhc3NMaXN0LnRvZ2dsZSgnaXMtYWN0aXZlJywgc3RhdGUucGFuZWwgPT09ICdmaWxlcycgJiYgIXN0YXRlLmNsb3NpbmcpXG4gICAgY29uc3QgcGF0aCA9IHdvcmtzcGFjZVBhdGgocm93LCBjdHgpXG4gICAgZmlsZXNCdXR0b24ub25wb2ludGVyZG93biA9IChldmVudCkgPT4ge1xuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKClcbiAgICB9XG4gICAgZmlsZXNCdXR0b24ub25jbGljayA9IChldmVudCkgPT4ge1xuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKClcbiAgICAgIG9wZW5GaWxlcyhwYXRoIHx8IHdvcmtzcGFjZVBhdGgocm93LCBjdHgpKVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiByZWdpc3Rlck9wZW5GaWxlc01lbnUoY3R4KSB7XG4gIGNvbnN0IG1lbnVzID0gY3R4LmdldD8uKCdjb250ZXh0TWVudXMnKVxuICBpZiAoIW1lbnVzPy5yZWdpc3RlcikgcmV0dXJuIG51bGxcbiAgdHJ5IHtcbiAgICBjb25zdCBkaXNwb3NlID0gbWVudXMucmVnaXN0ZXIoe1xuICAgICAgaWQ6ICdjb2RlcmVhZGVyLm9wZW4tZmlsZXMnLFxuICAgICAgdGFyZ2V0OiAnd29ya3NwYWNlJyxcbiAgICAgIG9yZGVyOiA0MCxcbiAgICAgIHJlc29sdmU6ICh0YXJnZXQpID0+IHtcbiAgICAgICAgY29uc3QgcGF0aCA9IHR5cGVvZiB0YXJnZXQ/LnBhdGggPT09ICdzdHJpbmcnID8gdGFyZ2V0LnBhdGggOiAnJ1xuICAgICAgICBpZiAoIXBhdGgpIHJldHVybiBbXVxuICAgICAgICByZXR1cm4gW3tcbiAgICAgICAgICBpZDogJ29wZW4tZmlsZXMnLFxuICAgICAgICAgIGxhYmVsOiAnXHU2MjUzXHU1RjAwXHU2NTg3XHU0RUY2JyxcbiAgICAgICAgICBydW46ICgpID0+IHsgb3BlbkZpbGVzKHBhdGgpIH0sXG4gICAgICAgIH1dXG4gICAgICB9LFxuICAgIH0pXG4gICAgcmV0dXJuIHR5cGVvZiBkaXNwb3NlID09PSAnZnVuY3Rpb24nID8gZGlzcG9zZSA6ICgpID0+IHt9XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcignW3dvcmtzcGFjZS1maWxlc10gXHU2MjUzXHU1RjAwXHU2NTg3XHU0RUY2XHU4M0RDXHU1MzU1XHU2Q0U4XHU1MThDXHU1OTMxXHU4RDI1XHVGRjFBJywgZXJyb3IpXG4gICAgcmV0dXJuICgpID0+IHt9XG4gIH1cbn1cblxuZnVuY3Rpb24gYXNzaWduRm4odGFyZ2V0LCBrZXksIHZhbHVlKSB7XG4gIHRyeSB7XG4gICAgdGFyZ2V0W2tleV0gPSB2YWx1ZVxuICAgIGlmICh0YXJnZXRba2V5XSA9PT0gdmFsdWUpIHJldHVybiB0cnVlXG4gIH0gY2F0Y2ggeyAvKiBmcm96ZW4gKi8gfVxuICB0cnkge1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSh0YXJnZXQsIGtleSwgeyBjb25maWd1cmFibGU6IHRydWUsIHdyaXRhYmxlOiB0cnVlLCB2YWx1ZSB9KVxuICAgIHJldHVybiB0YXJnZXRba2V5XSA9PT0gdmFsdWVcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cbn1cblxuZnVuY3Rpb24gaW50ZXJjZXB0T3BlbihwYXRoLCB3b3Jrc3BhY2VzKSB7XG4gIHJldHVybiBvcGVuQWJzb2x1dGVJbkNhbnZhcyhwYXRoLCB3b3Jrc3BhY2VzKVxufVxuXG5mdW5jdGlvbiBwYXRjaE9wZW5QYXRoKGN0eCkge1xuICBjb25zdCB3b3Jrc3BhY2VzID0gd29ya3NwYWNlc09mKGN0eClcbiAgaWYgKCF3b3Jrc3BhY2VzKSByZXR1cm4gZmFsc2VcbiAgbGV0IG9rID0gZmFsc2VcblxuICBpZiAodHlwZW9mIHdvcmtzcGFjZXMub3BlblBhdGggPT09ICdmdW5jdGlvbicgJiYgIXdvcmtzcGFjZXMub3BlblBhdGguX193ZlBhdGNoZWQpIHtcbiAgICBjb25zdCBvcmlnaW5hbCA9IHdvcmtzcGFjZXMub3BlblBhdGguYmluZCh3b3Jrc3BhY2VzKVxuICAgIGNvbnN0IHBhdGNoZWQgPSBhc3luYyAocGF0aCwgLi4ucmVzdCkgPT4ge1xuICAgICAgaWYgKGdldFByZWZzKCkub3BlbldpdGggPT09ICdjYW52YXMnKSB7XG4gICAgICAgIGF3YWl0IGludGVyY2VwdE9wZW4ocGF0aCwgd29ya3NwYWNlcylcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICByZXR1cm4gb3JpZ2luYWwocGF0aCwgLi4ucmVzdClcbiAgICB9XG4gICAgcGF0Y2hlZC5fX3dmUGF0Y2hlZCA9IHRydWVcbiAgICBvayA9IGFzc2lnbkZuKHdvcmtzcGFjZXMsICdvcGVuUGF0aCcsIHBhdGNoZWQpIHx8IG9rXG4gIH1cblxuICBjb25zdCBwcm90byA9IE9iamVjdC5nZXRQcm90b3R5cGVPZih3b3Jrc3BhY2VzKVxuICBpZiAocHJvdG8gJiYgcHJvdG8gIT09IE9iamVjdC5wcm90b3R5cGUgJiYgdHlwZW9mIHByb3RvLm9wZW5QYXRoID09PSAnZnVuY3Rpb24nICYmICFwcm90by5vcGVuUGF0aC5fX3dmUGF0Y2hlZCkge1xuICAgIGNvbnN0IG9yaWdpbmFsID0gcHJvdG8ub3BlblBhdGhcbiAgICBjb25zdCBwYXRjaGVkID0gYXN5bmMgZnVuY3Rpb24ocGF0aCwgLi4ucmVzdCkge1xuICAgICAgaWYgKGdldFByZWZzKCkub3BlbldpdGggPT09ICdjYW52YXMnKSB7XG4gICAgICAgIGF3YWl0IGludGVyY2VwdE9wZW4ocGF0aCwgdGhpcylcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICByZXR1cm4gb3JpZ2luYWwuYXBwbHkodGhpcywgW3BhdGgsIC4uLnJlc3RdKVxuICAgIH1cbiAgICBwYXRjaGVkLl9fd2ZQYXRjaGVkID0gdHJ1ZVxuICAgIG9rID0gYXNzaWduRm4ocHJvdG8sICdvcGVuUGF0aCcsIHBhdGNoZWQpIHx8IG9rXG4gIH1cblxuICBjb25zdCBob3N0QXBpID0gd29ya3NwYWNlcy5hcGk/Lmhvc3RcbiAgaWYgKGhvc3RBcGkgJiYgdHlwZW9mIGhvc3RBcGkub3BlblBhdGggPT09ICdmdW5jdGlvbicgJiYgIWhvc3RBcGkub3BlblBhdGguX193ZlBhdGNoZWQpIHtcbiAgICBjb25zdCBvcmlnaW5hbCA9IGhvc3RBcGkub3BlblBhdGguYmluZChob3N0QXBpKVxuICAgIGNvbnN0IHBhdGNoZWQgPSBhc3luYyAocGF5bG9hZCwgLi4ucmVzdCkgPT4ge1xuICAgICAgY29uc3QgcGF0aCA9IHR5cGVvZiBwYXlsb2FkID09PSAnc3RyaW5nJyA/IHBheWxvYWQgOiBwYXlsb2FkPy5wYXRoXG4gICAgICBpZiAoZ2V0UHJlZnMoKS5vcGVuV2l0aCA9PT0gJ2NhbnZhcycgJiYgcGF0aCkge1xuICAgICAgICBhd2FpdCBpbnRlcmNlcHRPcGVuKHBhdGgsIHdvcmtzcGFjZXMpXG4gICAgICAgIHJldHVybiB7IHJlc3VsdDogeyBvazogdHJ1ZSwgdmFsdWU6IHt9IH0gfVxuICAgICAgfVxuICAgICAgcmV0dXJuIG9yaWdpbmFsKHBheWxvYWQsIC4uLnJlc3QpXG4gICAgfVxuICAgIHBhdGNoZWQuX193ZlBhdGNoZWQgPSB0cnVlXG4gICAgb2sgPSBhc3NpZ25Gbihob3N0QXBpLCAnb3BlblBhdGgnLCBwYXRjaGVkKSB8fCBva1xuICB9XG5cbiAgcmV0dXJuIG9rIHx8IHdvcmtzcGFjZXMub3BlblBhdGg/Ll9fd2ZQYXRjaGVkIHx8IHdvcmtzcGFjZXMuYXBpPy5ob3N0Py5vcGVuUGF0aD8uX193ZlBhdGNoZWRcbn1cblxuZnVuY3Rpb24gU2V0dGluZ3NTZWN0aW9uKCkge1xuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChGaWxlU2V0dGluZ3NQYWdlLCB7XG4gICAgb25CYWNrOiBudWxsLFxuICAgIG9uQ2hhbmdlOiAobmV4dCkgPT4gYXBwbHlUaGVtZShuZXh0LnRoZW1lKSxcbiAgfSlcbn1cblxuZXhwb3J0IGNvbnN0IG5hbWUgPSAnd29ya3NwYWNlLWZpbGVzLWNsaWVudCdcbi8vIHNlc3Npb25zL3dvcmtzcGFjZXMgbXVzdCBiZSBpbmplY3RlZDogY29yZGlzIDQuMC40IHRocm93cyB3aGVuIHBsdWdpbiBjb2RlXG4vLyByZWFkcyBhbiB1bmRlY2xhcmVkIHNlcnZpY2UgdGhyb3VnaCBgY3R4LjxuYW1lPmAuXG5leHBvcnQgY29uc3QgaW5qZWN0ID0gWydzbG90cycsICdzZXNzaW9ucycsICd3b3Jrc3BhY2VzJ11cblxuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5KGN0eDogQ29udGV4dCkge1xuICBjdHguZWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBzdHlsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3N0eWxlJylcbiAgICBzdHlsZS5kYXRhc2V0LnBsdWdpbiA9ICd3b3Jrc3BhY2UtZmlsZXMnXG4gICAgc3R5bGUudGV4dENvbnRlbnQgPSBgJHtzZXRpRm9udEZhY2VDc3MoKX1cXG4ke1dPUktTUEFDRV9GSUxFU19DU1N9YFxuICAgIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQoc3R5bGUpXG4gICAgcmV0dXJuICgpID0+IHN0eWxlLnJlbW92ZSgpXG4gIH0pXG4gIGN0eC5lZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IG9wdHMgPSB7IGNhcHR1cmU6IHRydWUgfVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgc2F2ZUFjdGl2ZUZyb21LZXlib2FyZCwgb3B0cylcbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgc2F2ZUFjdGl2ZUZyb21LZXlib2FyZCwgb3B0cylcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBzYXZlQWN0aXZlRnJvbUtleWJvYXJkLCBvcHRzKVxuICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHNhdmVBY3RpdmVGcm9tS2V5Ym9hcmQsIG9wdHMpXG4gICAgfVxuICB9KVxuICBjdHguZWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBzeW5jID0gKCkgPT4gaW5qZWN0Um93QWN0aW9ucyhjdHgpXG4gICAgY29uc3Qgb2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcihzeW5jKVxuICAgIG9ic2VydmVyLm9ic2VydmUoZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LCB7IGNoaWxkTGlzdDogdHJ1ZSwgc3VidHJlZTogdHJ1ZSB9KVxuICAgIHN0YXRlLmxpc3RlbmVycy5hZGQoc3luYylcbiAgICBjb25zdCBvZmZXb3Jrc3BhY2VzID0gd29ya3NwYWNlc09mKGN0eCk/Lmxpc3Q/LnN1YnNjcmliZT8uKHN5bmMpXG4gICAgc3luYygpXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIG9ic2VydmVyLmRpc2Nvbm5lY3QoKVxuICAgICAgc3RhdGUubGlzdGVuZXJzLmRlbGV0ZShzeW5jKVxuICAgICAgb2ZmV29ya3NwYWNlcz8uKClcbiAgICB9XG4gIH0pXG4gIGN0eC5lZmZlY3QoKCkgPT4ge1xuICAgIGxldCBkaXNwb3NlID0gcmVnaXN0ZXJPcGVuRmlsZXNNZW51KGN0eClcbiAgICBpZiAoZGlzcG9zZSkgcmV0dXJuIGRpc3Bvc2VcbiAgICBjb25zdCB0aW1lciA9IHdpbmRvdy5zZXRJbnRlcnZhbCgoKSA9PiB7XG4gICAgICBkaXNwb3NlID0gcmVnaXN0ZXJPcGVuRmlsZXNNZW51KGN0eClcbiAgICAgIGlmIChkaXNwb3NlKSB3aW5kb3cuY2xlYXJJbnRlcnZhbCh0aW1lcilcbiAgICB9LCAzMDApXG4gICAgY29uc3Qgc3RvcCA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHdpbmRvdy5jbGVhckludGVydmFsKHRpbWVyKSwgMjAwMDApXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHdpbmRvdy5jbGVhckludGVydmFsKHRpbWVyKVxuICAgICAgd2luZG93LmNsZWFyVGltZW91dChzdG9wKVxuICAgICAgZGlzcG9zZT8uKClcbiAgICB9XG4gIH0pXG4gIGN0eC5lZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHN5bmMgPSAoKSA9PiBzZXRBZ2VudFJ1bm5pbmcoaXNBZ2VudFJ1bm5pbmcoY3R4KSlcbiAgICBjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKHN5bmMpXG4gICAgb2JzZXJ2ZXIub2JzZXJ2ZShkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQsIHsgY2hpbGRMaXN0OiB0cnVlLCBzdWJ0cmVlOiB0cnVlIH0pXG4gICAgY29uc3Qgb2ZmU2Vzc2lvbnMgPSBzZXNzaW9uc09mKGN0eCk/Lmxpc3Q/LnN1YnNjcmliZT8uKHN5bmMpXG4gICAgY29uc3QgdGltZXIgPSB3aW5kb3cuc2V0SW50ZXJ2YWwoc3luYywgNDAwKVxuICAgIHN5bmMoKVxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBvYnNlcnZlci5kaXNjb25uZWN0KClcbiAgICAgIG9mZlNlc3Npb25zPy4oKVxuICAgICAgd2luZG93LmNsZWFySW50ZXJ2YWwodGltZXIpXG4gICAgfVxuICB9KVxuICBjdHguZWZmZWN0KCgpID0+IHtcbiAgICBwYXRjaE9wZW5QYXRoKGN0eClcbiAgICBjb25zdCBzdGFydGVkID0gRGF0ZS5ub3coKVxuICAgIGNvbnN0IHRpbWVyID0gd2luZG93LnNldEludGVydmFsKCgpID0+IHtcbiAgICAgIGlmIChwYXRjaE9wZW5QYXRoKGN0eCkgfHwgRGF0ZS5ub3coKSAtIHN0YXJ0ZWQgPiAyMDAwMCkgd2luZG93LmNsZWFySW50ZXJ2YWwodGltZXIpXG4gICAgfSwgMzAwKVxuICAgIHJldHVybiAoKSA9PiB3aW5kb3cuY2xlYXJJbnRlcnZhbCh0aW1lcilcbiAgfSlcbiAgY3R4LnNsb3RzLmluamVjdCgnc2V0dGluZ3Muc2VjdGlvbicsICgpID0+IGN0eC5zbG90cy5yZWdpc3RlcihcbiAgICB7IG5hbWU6ICdzZXR0aW5ncy5zZWN0aW9uJywgaWQ6ICd3b3Jrc3BhY2UtZmlsZXMtc2V0dGluZ3MnLCBvcmRlcjogNDAsIGxhYmVsOiAnXHU2NTg3XHU0RUY2XHU2ODExXHU4QkJFXHU3RjZFJyB9LFxuICAgIFNldHRpbmdzU2VjdGlvbixcbiAgKSlcbiAgY3R4LnNsb3RzLmluamVjdCgnc2hlbGwub3ZlcmxheScsICgpID0+IGN0eC5zbG90cy5yZWdpc3RlcihcbiAgICB7IG5hbWU6ICdzaGVsbC5vdmVybGF5JywgaWQ6ICd3b3Jrc3BhY2UtZmlsZXMtaWRlJywgb3JkZXI6IDkwIH0sXG4gICAgSWRlTGF5ZXIsXG4gICkpXG4gIGN0eC5zbG90cy5pbmplY3QoJ3NoZWxsLm92ZXJsYXknLCAoKSA9PiBjdHguc2xvdHMucmVnaXN0ZXIoXG4gICAgeyBuYW1lOiAnc2hlbGwub3ZlcmxheScsIGlkOiAnd29ya3NwYWNlLWZpbGVzLW1lbnRpb25zJywgb3JkZXI6IDkxIH0sXG4gICAgRmlsZU1lbnRpb25NZW51LFxuICApKVxuICBjdHguc2xvdHMuaW5qZWN0KCdzaGVsbC5vdmVybGF5JywgKCkgPT4gY3R4LnNsb3RzLnJlZ2lzdGVyKFxuICAgIHsgbmFtZTogJ3NoZWxsLm92ZXJsYXknLCBpZDogJ3dvcmtzcGFjZS1maWxlcy1yZXBseS1zZWxlY3QnLCBvcmRlcjogOTIgfSxcbiAgICBSZXBseVNlbGVjdGlvbkJ1YmJsZSxcbiAgKSlcbiAgLy8gXHU1RjE1XHU3NTI4XHU1M0VBXHU2NzA5XHU0RTAwXHU1OTU3IFVJXHVGRjA4XHU4RjkzXHU1MTY1XHU2ODQ2XHU5MUNDXHU3Njg0IGNoaXBcdUZGMDlcdUZGMUFcdThGRDlcdTRFMkEgZG9jayBcdTY3NjFcdTc2RUVcdTUzRUFcdTY2MkZcdTRFMDBcdTRFMkFcdTY1RTBcdTU4RjNcdThGOTNcdTUxNjVcdTY4NjVcdUZGMENcdTRFMERcdTZFMzJcdTY3RDNcdTUzRUZcdTg5QzFcdTgyODJcdTcwQjlcbiAgY3R4LnNsb3RzLmluamVjdCgnY29udmVyc2F0aW9uLmlucHV0LmRvY2snLCAoKSA9PiBjdHguc2xvdHMucmVnaXN0ZXIoXG4gICAgeyBuYW1lOiAnY29udmVyc2F0aW9uLmlucHV0LmRvY2snLCBpZDogJ3dvcmtzcGFjZS1maWxlcy1jb21wb3Nlci1icmlkZ2UnLCBvcmRlcjogNSwgbGFiZWw6ICdcdThGOTNcdTUxNjVcdTY4NDZcdTVGMTVcdTc1MjhcdTY4NjUnIH0sXG4gICAgQ29tcG9zZXJCcmlkZ2UsXG4gICkpXG4gIGN0eC5lZmZlY3QoKCkgPT4gYmluZE1lbnRpb25DdHgoY3R4KSlcbiAgY3R4LmVmZmVjdCgoKSA9PiBiaW5kUGx1Z2luQ3R4KGN0eCkpXG4gIGN0eC5lZmZlY3QoKCkgPT4gYmluZFByZXZpZXdDdHgoY3R4KSlcbiAgY3R4LmVmZmVjdCgoKSA9PiBiaW5kUmVmZXJlbmNlUHJldmlldygpKVxuICBjdHguZWZmZWN0KCgpID0+IGJpbmRDb252ZXJzYXRpb25EZWNvcmF0ZSgpKVxuICBjdHguZWZmZWN0KCgpID0+IGJpbmRDb21wb3NlckRyb3AoKSlcbiAgLy8gXHU4RjkzXHU1MTY1XHU2ODQ2IGNoaXAgXHU3Njg0XHU3RjE2XHU4OUUzXHU3ODAxXHU2NzY1XHU2RTkwXHVGRjFBXHU0RTBEXHU2M0QwXHU0RjlCIEAgXHU1MDE5XHU5MDA5XHVGRjBDXHU1M0VBXHU4RDFGXHU4RDIzXHU2MjhBIHJlZiBcdThGRDhcdTUzOUZcdTYyMTAgPGZpbGU+LzxzZWw+IFx1NjgwN1x1N0I3RVx1RkYwQ1xuICAvLyBcdTRFRTVcdTUzQ0EgY2hpcCBcdTg4QUJcdTcwQjlcdTUxRkJcdTY1RjZcdTYzMDkgcmVmIFx1NUI5QVx1NEY0RFx1NTM5Rlx1NjU4N1x1RkYwOG9wZW5SZWZlcmVuY2VcdUZGMDlcbiAgY3R4LmVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgdHJpZ2dlcnMgPSBjdHguZ2V0Py4oJ2lucHV0VHJpZ2dlcnMnKVxuICAgIGlmICghdHJpZ2dlcnM/LnJlZ2lzdGVyU291cmNlKSByZXR1cm4gKCkgPT4ge31cbiAgICB0cnkge1xuICAgICAgY29uc3Qgb2ZmID0gdHJpZ2dlcnMucmVnaXN0ZXJTb3VyY2UocmVmZXJlbmNlU291cmNlKHtcbiAgICAgICAgb3BlblJlZmVyZW5jZTogKF9zZXNzaW9uLCByZWZlcmVuY2UpID0+IG9wZW5SZWZlcmVuY2VCeVJlZihyZWZlcmVuY2U/LnJlZiksXG4gICAgICB9KSlcbiAgICAgIGNvbnN0IHJlc2V0UmVhZHkgPSBtYXJrUmVmZXJlbmNlU291cmNlUmVhZHkodHJ1ZSlcbiAgICAgIHJldHVybiAoKSA9PiB7XG4gICAgICAgIHJlc2V0UmVhZHkoKVxuICAgICAgICBpZiAodHlwZW9mIG9mZiA9PT0gJ2Z1bmN0aW9uJykgb2ZmKClcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dvcmtzcGFjZS1maWxlc10gXHU1RjE1XHU3NTI4IGNoaXAgXHU2NzY1XHU2RTkwXHU2Q0U4XHU1MThDXHU1OTMxXHU4RDI1XHVGRjFBJywgZXJyb3IpXG4gICAgICByZXR1cm4gKCkgPT4ge31cbiAgICB9XG4gIH0pXG59XG5cbmV4cG9ydCBkZWZhdWx0IHsgbmFtZSwgaW5qZWN0LCBhcHBseSB9XG4iLCAiZXhwb3J0IGNvbnN0IFdPUktTUEFDRV9GSUxFU19DU1MgPSBgXG4gIC53Zi1yb3ctYWN0aW9uIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgd2lkdGg6IDI4cHg7IGhlaWdodDogMjhweDsgcGFkZGluZzogMDsgYm9yZGVyOiBub25lOyBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDsgY3Vyc29yOiBwb2ludGVyOyBmbGV4OiBub25lO1xuICB9XG4gIC53Zi1yb3ctYWN0aW9uOmhvdmVyLCAud2Ytcm93LWFjdGlvbi5pcy1hY3RpdmUgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyB9XG4gIC53Zi1yb3ctYWN0aW9uIHN2ZyB7IHdpZHRoOiAxNnB4OyBoZWlnaHQ6IDE2cHg7IHN0cm9rZTogY3VycmVudENvbG9yOyBmaWxsOiBub25lOyBzdHJva2Utd2lkdGg6IDEuODsgc3Ryb2tlLWxpbmVjYXA6IHJvdW5kOyBzdHJva2UtbGluZWpvaW46IHJvdW5kOyBwb2ludGVyLWV2ZW50czogbm9uZTsgfVxuICAud2YtdHJlZS1zbG90LCAud2YtZWRpdG9yLXNsb3Qge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTsgei1pbmRleDogMjE7IGRpc3BsYXk6IG5vbmU7IHBvaW50ZXItZXZlbnRzOiBhdXRvOyBvdmVyZmxvdzogaGlkZGVuO1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1zcGVjaWZpYy1zaWRlYmFyLWZpbGwpO1xuICB9XG4gIC53Zi10cmVlLXNsb3QgeyBhbmltYXRpb246IHdmLXRyZWUtaW4gMC4ycyBlYXNlOyB9XG4gIC53Zi10cmVlLXNsb3QuaXMtY2xvc2luZyB7IGFuaW1hdGlvbjogd2YtdHJlZS1vdXQgMC4ycyBlYXNlIGZvcndhcmRzOyB9XG4gIEBrZXlmcmFtZXMgd2YtdHJlZS1pbiB7XG4gICAgZnJvbSB7IG9wYWNpdHk6IDA7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSg4cHgpOyB9XG4gICAgdG8geyBvcGFjaXR5OiAxOyB0cmFuc2Zvcm06IG5vbmU7IH1cbiAgfVxuICBAa2V5ZnJhbWVzIHdmLXRyZWUtb3V0IHtcbiAgICBmcm9tIHsgb3BhY2l0eTogMTsgdHJhbnNmb3JtOiBub25lOyB9XG4gICAgdG8geyBvcGFjaXR5OiAwOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoOHB4KTsgfVxuICB9XG4gIC53Zi1lZGl0b3Itc2xvdCB7IHRvcDogMDsgcmlnaHQ6IDA7IGJvdHRvbTogMDsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpOyBib3JkZXItbGVmdDogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpOyB9XG4gIC53Zi1lZGl0b3Itc2xvdC5pcy1saWdodCB7IGJhY2tncm91bmQ6ICNmZmZmZmY7IGNvbG9yOiAjMWUxZTFlOyBib3JkZXItbGVmdC1jb2xvcjogI2U1ZTVlNTsgfVxuICAud2YtZWRpdG9yLXNsb3QuaXMtZGFyayxcbiAgLndmLWVkaXRvci5pcy1kYXJrLFxuICAud2YtZWRpdG9yLXJlc3RvcmUuaXMtZGFyayB7XG4gICAgLS1kc3ctYWxpYXMtYmctYmFzZTogcmdiKDQ0LCA0NCwgNDYpO1xuICAgIC0tZHN3LWFsaWFzLWJnLWxheWVyLTE6IHJnYigzNSwgMzUsIDM2KTtcbiAgICAtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5OiByZ2IoMjQ5LCAyNTAsIDI1MSk7XG4gICAgLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5OiByZ2IoMTY3LCAxNzIsIDE3OCk7XG4gICAgLS1kc3ctYWxpYXMtbGFiZWwtdGVydGlhcnk6IHJnYigxMjAsIDEyNSwgMTMzKTtcbiAgICAtLWRzdy1hbGlhcy1ib3JkZXItbDE6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNik7XG4gICAgLS1kc3ctYWxpYXMtYm9yZGVyLWwyOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMTIpO1xuICAgIC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpO1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpO1xuICAgIGJvcmRlci1jb2xvcjogdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMik7XG4gIH1cbiAgLndmLWVkaXRvci1zbG90LmlzLWRhcmsgeyBib3JkZXItbGVmdC1jb2xvcjogdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMik7IH1cbiAgLndmLXRyZWUsIC53Zi1lZGl0b3IsIC53Zi10ZXJtaW5hbCwgLndmLXNldHRpbmdzIHtcbiAgICBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyB3aWR0aDogMTAwJTsgaGVpZ2h0OiAxMDAlOyBtaW4taGVpZ2h0OiAwO1xuICB9XG4gIC53Zi1lZGl0b3IsIC53Zi10ZXJtaW5hbCB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1iZy1iYXNlKTsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IHsgYmFja2dyb3VuZDogI2ZmZmZmZjsgY29sb3I6ICMxZTFlMWU7IH1cbiAgLndmLXRvb2xiYXIge1xuICAgIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogNHB4OyBtaW4taGVpZ2h0OiAzMnB4OyBwYWRkaW5nOiAwIDZweCAwIDEycHg7XG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDEpOyBmbGV4OiBub25lO1xuICB9XG4gIC53Zi10b29sYmFyLXRpdGxlIHsgZm9udC1zaXplOiAxMnB4OyBmb250LXdlaWdodDogNjAwOyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IG1hcmdpbi1yaWdodDogYXV0bzsgfVxuICAud2YtbGlzdCB7IGZsZXg6IDE7IG1pbi1oZWlnaHQ6IDA7IG92ZXJmbG93OiBhdXRvOyBwYWRkaW5nOiA0cHggNnB4IDhweDsgfVxuICAud2Ytcm93IHtcbiAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDZweDsgd2lkdGg6IG1heC1jb250ZW50OyBtaW4td2lkdGg6IDEwMCU7IG1pbi1oZWlnaHQ6IDI4cHg7XG4gICAgcGFkZGluZzogMnB4IDhweCAycHggMDsgYm9yZGVyOiAwOyBib3JkZXItcmFkaXVzOiA2cHg7IGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IGN1cnNvcjogcG9pbnRlcjsgdGV4dC1hbGlnbjogbGVmdDsgZm9udDogaW5oZXJpdDsgZm9udC1zaXplOiAxM3B4O1xuICB9XG4gIC53Zi1yb3c6aG92ZXIsIC53Zi1yb3cuaXMtYWN0aXZlIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgfVxuICAud2YtbmFtZSB7IHdoaXRlLXNwYWNlOiBub3dyYXA7IH1cbiAgLndmLXR1cm4ge1xuICAgIGRpc3BsYXk6IGlubGluZS1mbGV4OyB3aWR0aDogMTRweDsgaGVpZ2h0OiAxNHB4OyBmbGV4OiBub25lOyBhbGlnbi1pdGVtczogY2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgfVxuICAud2YtdHVybiAud2YtY2hldnJvbiB7IHRyYW5zaXRpb246IHRyYW5zZm9ybSAwLjE1cyBlYXNlOyB9XG4gIC53Zi10dXJuLmlzLW9wZW4gLndmLWNoZXZyb24geyB0cmFuc2Zvcm06IHJvdGF0ZSg5MGRlZyk7IH1cbiAgLndmLW11dGVkIHsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyBmb250LXNpemU6IDEzcHg7IHBhZGRpbmc6IDhweDsgfVxuICAud2YtZXJyb3IgeyBtYXJnaW46IDhweDsgcGFkZGluZzogMTBweDsgYm9yZGVyLXJhZGl1czogOHB4OyBmb250LXNpemU6IDEycHg7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtc3RhdGUtZXJyb3ItcHJpbWFyeSwgI2UyNzg3OCk7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpOyB9XG4gIC53Zi1pY29uIHsgZGlzcGxheTogaW5saW5lLWZsZXg7IHdpZHRoOiAxNnB4OyBoZWlnaHQ6IDE2cHg7IGZsZXg6IG5vbmU7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGp1c3RpZnktY29udGVudDogY2VudGVyOyB9XG4gIC53Zi11aS1pY29uIHN2ZyB7IHdpZHRoOiAxNnB4OyBoZWlnaHQ6IDE2cHg7IHN0cm9rZTogY3VycmVudENvbG9yOyBmaWxsOiBub25lOyBzdHJva2Utd2lkdGg6IDEuODsgc3Ryb2tlLWxpbmVjYXA6IHJvdW5kOyBzdHJva2UtbGluZWpvaW46IHJvdW5kOyB9XG4gIC53Zi1maWxlLWljb24gc3ZnIHsgd2lkdGg6IDE2cHg7IGhlaWdodDogMTZweDsgZGlzcGxheTogYmxvY2s7IG92ZXJmbG93OiB2aXNpYmxlOyB9XG4gIC53Zi1zZXRpIHtcbiAgICBmb250LWZhbWlseTogXCJ3Zi1zZXRpXCIsIHNhbnMtc2VyaWY7IGZvbnQtc2l6ZTogMjFweDsgbGluZS1oZWlnaHQ6IDE2cHg7XG4gICAgd2lkdGg6IDE2cHg7IGhlaWdodDogMTZweDsgb3ZlcmZsb3c6IHZpc2libGU7IHNwZWFrOiBub25lO1xuICAgIC13ZWJraXQtZm9udC1zbW9vdGhpbmc6IGFudGlhbGlhc2VkO1xuICB9XG4gIC53Zi1pY29uLWJ0biB7XG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIHdpZHRoOiAyOHB4OyBoZWlnaHQ6IDI4cHg7IHBhZGRpbmc6IDA7IGJvcmRlcjogMDsgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7IGN1cnNvcjogcG9pbnRlcjtcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4xMnMgZWFzZSwgYmFja2dyb3VuZCAwLjEycyBlYXNlLCBjb2xvciAwLjEycyBlYXNlO1xuICB9XG4gIC53Zi1pY29uLWJ0bjpob3ZlciB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3Zlcik7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IH1cbiAgLndmLWljb24tYnRuOmFjdGl2ZSB7IHRyYW5zZm9ybTogc2NhbGUoMC45NCk7IH1cbiAgLndmLWljb24tYnRuOmRpc2FibGVkIHsgb3BhY2l0eTogMC4zNTsgY3Vyc29yOiBkZWZhdWx0OyB0cmFuc2Zvcm06IG5vbmU7IH1cbiAgLndmLWljb24tYnRuLmlzLW9uIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgfVxuICAud2YtZm9sbG93LWJ0biB7XG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogNHB4OyBoZWlnaHQ6IDI4cHg7IHBhZGRpbmc6IDAgOHB4OyBtYXJnaW4tcmlnaHQ6IDJweDtcbiAgICBib3JkZXI6IDA7IGJvcmRlci1yYWRpdXM6IDhweDsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7IGN1cnNvcjogcG9pbnRlcjtcbiAgICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IGZvbnQ6IGluaGVyaXQ7IGZvbnQtc2l6ZTogMTJweDsgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgfVxuICAud2YtZm9sbG93LWJ0bjpob3ZlciwgLndmLWZvbGxvdy1idG4uaXMtb24ge1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3Zlcik7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7XG4gIH1cbiAgLndmLWZvbGxvdy1idG4gLndmLWljb24geyB3aWR0aDogMTRweDsgaGVpZ2h0OiAxNHB4OyB9XG4gIC53Zi10YWJzIHtcbiAgICBvdmVyZmxvdzogaGlkZGVuOyBtaW4taGVpZ2h0OiAzNnB4OyBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwxKTsgZmxleDogbm9uZTsgcG9zaXRpb246IHJlbGF0aXZlOyB6LWluZGV4OiAyO1xuICB9XG4gIC53Zi10YWItc2Nyb2xsIHtcbiAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBmbGV4OiAxOyBtaW4td2lkdGg6IDA7IG92ZXJmbG93OiBhdXRvIGhpZGRlbjtcbiAgfVxuICAud2YtdGFiIHsgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogNHB4OyBtaW4taGVpZ2h0OiAzMnB4OyBwYWRkaW5nOiAwIDRweCAwIDhweDsgYm9yZGVyLXJpZ2h0OiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMSk7IGZsZXg6IG5vbmU7IH1cbiAgLndmLXRhYi5pcy1hY3RpdmUgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyB9XG4gIC53Zi10YWItdGl0bGUgeyBtYXgtd2lkdGg6IDE2MHB4OyBvdmVyZmxvdzogaGlkZGVuOyB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpczsgd2hpdGUtc3BhY2U6IG5vd3JhcDsgY29sb3I6IGluaGVyaXQ7IGJvcmRlcjogMDsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7IGN1cnNvcjogcG9pbnRlcjsgZm9udDogaW5oZXJpdDsgfVxuICAud2YtdGFiLWNsb3NlIHsgYm9yZGVyOiAwOyBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyBjdXJzb3I6IHBvaW50ZXI7IHBhZGRpbmc6IDJweDsgYm9yZGVyLXJhZGl1czogOHB4OyB9XG4gIC53Zi10YWItY2xvc2U6aG92ZXIgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyB9XG4gIC53Zi1lZGl0b3ItYWN0aW9ucyB7XG4gICAgbWFyZ2luLWxlZnQ6IDA7IGRpc3BsYXk6IGlubGluZS1mbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBmbGV4OiBub25lOyBwYWRkaW5nOiAwIDZweCAwIDEwcHg7XG4gICAgYmFja2dyb3VuZDogaW5oZXJpdDsgYm94LXNoYWRvdzogLTEycHggMCAxMHB4IHZhcigtLWRzdy1hbGlhcy1iZy1iYXNlKTtcbiAgfVxuICAud2YtZWRpdG9yLXNsb3QgeyBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyB9XG4gIC53Zi1lZGl0b3ItcmVzaXplIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7IGxlZnQ6IDA7IHRvcDogMDsgYm90dG9tOiAwOyB3aWR0aDogNnB4OyB6LWluZGV4OiA2O1xuICAgIGN1cnNvcjogY29sLXJlc2l6ZTsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gIH1cbiAgLndmLWVkaXRvci1yZXNpemU6aG92ZXIsIC53Zi1lZGl0b3ItcmVzaXplOmFjdGl2ZSB7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLXByaW1hcnksICM4MThjZjgpO1xuICB9XG4gIC53Zi1kaXJ0eSB7IHdpZHRoOiA3cHg7IGhlaWdodDogN3B4OyBib3JkZXItcmFkaXVzOiA1MCU7IGJhY2tncm91bmQ6IHRyYW5zcGFyZW50OyBmbGV4OiBub25lOyB9XG4gIC53Zi1kaXJ0eS5pcy1vbiB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1wcmltYXJ5LCAjODE4Y2Y4KTsgfVxuICAud2YtcmVhZG9ubHktY2hpcCB7XG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGhlaWdodDogMjJweDsgcGFkZGluZzogMCA4cHg7IG1hcmdpbi1yaWdodDogNnB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDZweDsgZm9udC1zaXplOiAxMXB4OyBmb250LXdlaWdodDogNjAwOyBsZXR0ZXItc3BhY2luZzogMC4wNGVtO1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTtcbiAgICBmbGV4OiBub25lO1xuICB9XG4gIC53Zi1jb2RlLXdyYXAgeyBwb3NpdGlvbjogcmVsYXRpdmU7IGZsZXg6IDE7IG1pbi1oZWlnaHQ6IDA7IG92ZXJmbG93OiBoaWRkZW47IH1cbiAgLndmLWNvZGUtd3JhcC5pcy1yZWFkb25seSAud2YtY29kZSB7IGN1cnNvcjogZGVmYXVsdDsgfVxuICAud2YtZ3V0dGVyLCAud2YtY29kZS1obCwgLndmLWNvZGUge1xuICAgIG1hcmdpbjogMDsgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICBwYWRkaW5nOiAxNnB4IDhweDsgYm9yZGVyOiAwOyBmb250OiAxM3B4LzEuNyB1aS1tb25vc3BhY2UsIENvbnNvbGFzLCBtb25vc3BhY2U7XG4gICAgd2hpdGUtc3BhY2U6IHByZTsgdGFiLXNpemU6IDI7XG4gIH1cbiAgLndmLWd1dHRlciB7XG4gICAgcG9zaXRpb246IGFic29sdXRlOyBsZWZ0OiAwOyB0b3A6IDA7IGJvdHRvbTogMDsgd2lkdGg6IDQ4cHg7IG92ZXJmbG93OiBoaWRkZW47XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtdGVydGlhcnksICM2ZTc2ODEpO1xuICAgIGJhY2tncm91bmQ6IGluaGVyaXQ7IHBvaW50ZXItZXZlbnRzOiBub25lOyB1c2VyLXNlbGVjdDogbm9uZTtcbiAgfVxuICAud2YtY29kZS1obCwgLndmLWNvZGUge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTsgdG9wOiAwOyByaWdodDogMDsgYm90dG9tOiAwOyBsZWZ0OiA0OHB4OyBvdmVyZmxvdzogYXV0bztcbiAgfVxuICAud2YtY29kZS1obCB7XG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpO1xuICB9XG4gIC53Zi1jb2RlIHtcbiAgICByZXNpemU6IG5vbmU7IG91dGxpbmU6IDA7IGNvbG9yOiB0cmFuc3BhcmVudDsgY2FyZXQtY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTtcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1jb2RlLWhsIHsgYmFja2dyb3VuZDogI2ZmZmZmZjsgY29sb3I6ICMxZTFlMWU7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtY29kZSB7IGNhcmV0LWNvbG9yOiAjMWUxZTFlOyB9XG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLWd1dHRlciB7IGNvbG9yOiAjODU4NTg1OyBiYWNrZ3JvdW5kOiAjZmZmZmZmOyB9XG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLXRhYnMsIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLXRhYiB7IGJvcmRlci1jb2xvcjogI2U1ZTVlNTsgY29sb3I6ICMxZTFlMWU7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdGFiLmlzLWFjdGl2ZSB7IGJhY2tncm91bmQ6ICNmM2YzZjM7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdG9vbGJhciB7IGJvcmRlci1jb2xvcjogI2U1ZTVlNTsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10b29sYmFyLXRpdGxlLFxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1pY29uLWJ0bixcbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtZm9sbG93LWJ0bixcbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdGFiLWNsb3NlIHsgY29sb3I6ICM2MTYxNjE7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtaWNvbi1idG46aG92ZXIsXG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLWljb24tYnRuLmlzLW9uLFxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1mb2xsb3ctYnRuOmhvdmVyLFxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1mb2xsb3ctYnRuLmlzLW9uLFxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10YWItY2xvc2U6aG92ZXIgeyBiYWNrZ3JvdW5kOiAjZjNmM2YzOyBjb2xvcjogIzFlMWUxZTsgfVxuICAud2YtdG9rLWt3IHsgY29sb3I6ICM3YWEyZjc7IH1cbiAgLndmLXRvay1zdHIgeyBjb2xvcjogIzllY2U2YTsgfVxuICAud2YtdG9rLWNtdCB7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtdGVydGlhcnksICM1NjVmODkpOyB9XG4gIC53Zi10b2stbnVtIHsgY29sb3I6ICNmZjllNjQ7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdG9rLWt3IHsgY29sb3I6ICMwMDAwZmY7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdG9rLXN0ciB7IGNvbG9yOiAjYTMxNTE1OyB9XG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLXRvay1jbXQgeyBjb2xvcjogIzAwODAwMDsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10b2stbnVtIHsgY29sb3I6ICMwOTg2NTg7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1jb2RlLWhsIHsgYmFja2dyb3VuZDogcmdiKDM1LCAzNSwgMzYpOyBjb2xvcjogcmdiKDI0OSwgMjUwLCAyNTEpOyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtY29kZSB7IGNhcmV0LWNvbG9yOiByZ2IoMjQ5LCAyNTAsIDI1MSk7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1ndXR0ZXIgeyBjb2xvcjogcmdiKDEyMCwgMTI1LCAxMzMpOyBiYWNrZ3JvdW5kOiByZ2IoMzUsIDM1LCAzNik7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi10YWJzLCAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRhYiB7IGJvcmRlci1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEyKTsgY29sb3I6IHJnYigyNDksIDI1MCwgMjUxKTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRhYi5pcy1hY3RpdmUgeyBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpOyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtdG9vbGJhciB7IGJvcmRlci1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA2KTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRvb2xiYXItdGl0bGUsXG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtaWNvbi1idG4sXG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtZm9sbG93LWJ0bixcbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi10YWItY2xvc2UgeyBjb2xvcjogcmdiKDE2NywgMTcyLCAxNzgpOyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtaWNvbi1idG46aG92ZXIsXG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtaWNvbi1idG4uaXMtb24sXG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtZm9sbG93LWJ0bjpob3ZlcixcbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1mb2xsb3ctYnRuLmlzLW9uLFxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRhYi1jbG9zZTpob3ZlciB7IGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCk7IGNvbG9yOiByZ2IoMjQ5LCAyNTAsIDI1MSk7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi10b2sta3cgeyBjb2xvcjogIzdhYTJmNzsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRvay1zdHIgeyBjb2xvcjogIzllY2U2YTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRvay1jbXQgeyBjb2xvcjogIzhiOTE5YTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRvay1udW0geyBjb2xvcjogI2ZmOWU2NDsgfVxuICAud2YtdGVybWluYWwtbG9nIHtcbiAgICBmbGV4OiAxOyBtaW4taGVpZ2h0OiAwOyBtYXJnaW46IDA7IHBhZGRpbmc6IDE2cHg7IG92ZXJmbG93OiBhdXRvOyB3aGl0ZS1zcGFjZTogcHJlLXdyYXA7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpO1xuICAgIGZvbnQ6IDEycHgvMS42IHVpLW1vbm9zcGFjZSwgQ29uc29sYXMsIG1vbm9zcGFjZTtcbiAgfVxuICAud2YtdGVybWluYWwtaW5wdXQge1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7IHdpZHRoOiAxMDAlOyBwYWRkaW5nOiA4cHggMTBweDsgYm9yZGVyOiAwO1xuICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwxKTsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSk7IG91dGxpbmU6IG5vbmU7IGZvbnQ6IDEycHggdWktbW9ub3NwYWNlLCBDb25zb2xhcywgbW9ub3NwYWNlO1xuICB9XG4gIC53Zi1odWItZG90IHsgd2lkdGg6IDdweDsgaGVpZ2h0OiA3cHg7IGJvcmRlci1yYWRpdXM6IDUwJTsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IH1cbiAgLndmLWh1Yi1kb3QuaXMtb24geyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtc3RhdGUtc3VjY2Vzcy1wcmltYXJ5LCAjM2VjZjhlKTsgfVxuICAud2YtZWRpdG9yLXJlc3RvcmUge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTsgdG9wOiAxMDhweDsgcmlnaHQ6IDhweDsgei1pbmRleDogMjI7IGRpc3BsYXk6IGlubGluZS1mbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDRweDtcbiAgICBtaW4taGVpZ2h0OiAzMnB4OyBwYWRkaW5nOiAwIDEwcHg7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpOyBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpOyBjdXJzb3I6IHBvaW50ZXI7XG4gICAgZm9udDogaW5oZXJpdDsgZm9udC1zaXplOiAxMnB4OyBwb2ludGVyLWV2ZW50czogYXV0bztcbiAgICBhbmltYXRpb246IHdmLXRyZWUtaW4gMC4ycyBlYXNlO1xuICB9XG4gIC53Zi1lZGl0b3ItcmVzdG9yZS5pcy1saWdodCB7IGNvbG9yOiAjMWUxZTFlOyBiYWNrZ3JvdW5kOiAjZmZmZmZmOyBib3JkZXItY29sb3I6ICNlNWU1ZTU7IH1cbiAgLndmLWVkaXRvci1yZXN0b3JlLmlzLWRhcmsgeyBjb2xvcjogcmdiKDI0OSwgMjUwLCAyNTEpOyBiYWNrZ3JvdW5kOiByZ2IoNDQsIDQ0LCA0Nik7IGJvcmRlci1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEyKTsgfVxuICAud2YtZWRpdG9yLXJlc3RvcmU6aG92ZXIgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyB9XG4gIC53Zi1lZGl0b3ItcmVzdG9yZS5pcy1saWdodDpob3ZlciB7IGJhY2tncm91bmQ6ICNmM2YzZjM7IH1cbiAgLndmLWVkaXRvci1yZXN0b3JlLmlzLWRhcms6aG92ZXIgeyBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpOyB9XG4gIC53Zi1zZXR0aW5ncy1ib2R5IHsgcGFkZGluZzogMTZweDsgb3ZlcmZsb3c6IGF1dG87IH1cbiAgLndmLXNldHRpbmdzLWhlYWRpbmcgeyBtYXJnaW46IDE2cHggMCA4cHg7IGZvbnQtc2l6ZTogMTNweDsgZm9udC13ZWlnaHQ6IDYwMDsgfVxuICAud2Ytc2V0dGluZ3MtaGVhZGluZzpmaXJzdC1jaGlsZCB7IG1hcmdpbi10b3A6IDA7IH1cbiAgLndmLXNldHRpbmdzLWRlc2MgeyBtYXJnaW46IDAgMCAxMHB4OyBmb250LXNpemU6IDEycHg7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgbGluZS1oZWlnaHQ6IDEuNTsgfVxuICAud2YtcGFpci1jYXJkIHtcbiAgICBtYXJnaW46IDAgMCAxMnB4OyBwYWRkaW5nOiAxMnB4OyBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwyKTsgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctbGF5ZXItMSwgdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpKTtcbiAgICBhbmltYXRpb246IHdmLXRyZWUtaW4gMC4xOHMgZWFzZTtcbiAgfVxuICAud2YtcGFpci1yb3cgeyBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDhweDsgbWFyZ2luOiA2cHggMDsgZm9udC1zaXplOiAxMnB4OyB9XG4gIC53Zi1wYWlyLWxhYmVsIHsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyBmbGV4OiBub25lOyB3aWR0aDogNzJweDsgfVxuICAud2YtcGFpci12YWx1ZSB7XG4gICAgbWluLXdpZHRoOiAwOyBmbGV4OiAxOyBvdmVyZmxvdzogaGlkZGVuOyB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpczsgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBmb250OiAxMnB4LzEuNCB1aS1tb25vc3BhY2UsIENvbnNvbGFzLCBtb25vc3BhY2U7XG4gIH1cbiAgLndmLXBhaXItY29weSB7XG4gICAgaGVpZ2h0OiAyNnB4OyBwYWRkaW5nOiAwIDEwcHg7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpOyBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7IGNvbG9yOiBpbmhlcml0OyBjdXJzb3I6IHBvaW50ZXI7IGZvbnQ6IGluaGVyaXQ7IGZvbnQtc2l6ZTogMTJweDtcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4xMnMgZWFzZSwgYmFja2dyb3VuZCAwLjEycyBlYXNlO1xuICB9XG4gIC53Zi1wYWlyLWNvcHk6aG92ZXIgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyB9XG4gIC53Zi1wYWlyLWNvcHk6YWN0aXZlIHsgdHJhbnNmb3JtOiBzY2FsZSgwLjk2KTsgfVxuICAud2YtcGFpci1xciB7IGRpc3BsYXk6IGJsb2NrOyB3aWR0aDogMTYwcHg7IGhlaWdodDogMTYwcHg7IG1hcmdpbjogMTBweCAwOyBib3JkZXItcmFkaXVzOiA4cHg7IGJhY2tncm91bmQ6ICNmZmY7IH1cbiAgLndmLWNob2ljZSB7XG4gICAgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiAxMHB4OyB3aWR0aDogMTAwJTsgbWFyZ2luOiAwIDAgOHB4OyBwYWRkaW5nOiAxMHB4IDEycHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMik7IGJvcmRlci1yYWRpdXM6IDEwcHg7IGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IGN1cnNvcjogcG9pbnRlcjsgdGV4dC1hbGlnbjogbGVmdDsgZm9udDogaW5oZXJpdDsgZm9udC1zaXplOiAxM3B4O1xuICAgIHRyYW5zaXRpb246IGJvcmRlci1jb2xvciAwLjE1cyBlYXNlLCBiYWNrZ3JvdW5kIDAuMTVzIGVhc2U7XG4gIH1cbiAgLndmLWNob2ljZTpob3ZlciwgLndmLWNob2ljZS5pcy1vbiB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3Zlcik7IH1cbiAgLndmLWNob2ljZS5pcy1vbiB7IGJvcmRlci1jb2xvcjogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLXByaW1hcnksICM4MThjZjgpOyB9XG4gIC53Zi1yYWRpbyB7XG4gICAgd2lkdGg6IDE0cHg7IGhlaWdodDogMTRweDsgYm9yZGVyLXJhZGl1czogNTAlOyBmbGV4OiBub25lO1xuICAgIGJvcmRlcjogMnB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICB9XG4gIC53Zi1yYWRpby5pcy1vbiB7XG4gICAgYm9yZGVyLWNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtcHJpbWFyeSwgIzgxOGNmOCk7XG4gICAgYm94LXNoYWRvdzogaW5zZXQgMCAwIDAgM3B4IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1wcmltYXJ5LCAjODE4Y2Y4KTtcbiAgfVxuICAud2Ytcm93W2RyYWdnYWJsZT1cInRydWVcIl0geyBjdXJzb3I6IGdyYWI7IH1cbiAgLndmLXJvd1tkcmFnZ2FibGU9XCJ0cnVlXCJdOmFjdGl2ZSB7IGN1cnNvcjogZ3JhYmJpbmc7IH1cbiAgLyogXHU2QzE0XHU2Q0UxXHU5MUNDXHU3Njg0XHU1RjE1XHU3NTI4IHRhZ1x1RkYwOFx1OEY5M1x1NTE2NVx1Njg0Nlx1OTFDQ1x1NzY4NCBjaGlwIFx1NzUzMSBEU0ggXHU4MUVBXHU1REYxXHU2RTMyXHU2N0QzXHVGRjBDXHU4RkQ5XHU5MUNDXHU1M0VBXHU3QkExXHU1QkY5XHU4QkREXHU2QjYzXHU2NTg3XHU5MEEzXHU1OTU3XHVGRjA5ICovXG4gIC53Zi1maWxlLWNoaXAge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTsgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogNXB4OyBtYXgtd2lkdGg6IDI0MHB4O1xuICAgIG1pbi1oZWlnaHQ6IDI2cHg7IHBhZGRpbmc6IDAgNnB4IDAgN3B4OyBib3JkZXItcmFkaXVzOiA2cHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMik7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWxheWVyLTEsIHZhcigtLWRzdy1hbGlhcy1iZy1iYXNlKSk7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgZm9udC1zaXplOiAxMnB4O1xuICB9XG4gIC53Zi1maWxlLWNoaXBbZGF0YS13Zi1jaGlwXSB7IGN1cnNvcjogcG9pbnRlcjsgfVxuICAud2YtZmlsZS1jaGlwW2RhdGEtd2YtY2hpcF06aG92ZXIgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyB9XG4gIC53Zi1maWxlLWNoaXAuaXMtcXVvdGUgeyBib3JkZXItc3R5bGU6IGRhc2hlZDsgfVxuICAud2YtZmlsZS1jaGlwLWtpbmQge1xuICAgIGZvbnQtc2l6ZTogMTBweDsgZm9udC13ZWlnaHQ6IDcwMDsgbGV0dGVyLXNwYWNpbmc6IDAuMDJlbTtcbiAgICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLXByaW1hcnksICM4MThjZjgpO1xuICB9XG4gIC53Zi1maWxlLWNoaXAtbmFtZSB7IG92ZXJmbG93OiBoaWRkZW47IHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzOyB3aGl0ZS1zcGFjZTogbm93cmFwOyB9XG4gIC8qIFx1NUYxNVx1NzUyOFx1OTg4NFx1ODlDOFx1NkQ2RVx1NUM0Mlx1RkYxQVx1NjBBQ1x1NTA1QyBjaGlwL3RhZyBcdTY1RjZcdTY2M0VcdTc5M0FcdTUzOUZcdTY1ODdcdUZGMDhcdTVCOUFcdTRGNERcdTc1MzEgcmVmZXJlbmNlLXByZXZpZXcudHMgXHU3Qjk3XHVGRjBDZml4ZWQgXHU1QjlBXHU0RjREXHVGRjA5ICovXG4gIC53Zi1yZWYtcG9wIHtcbiAgICBwb3NpdGlvbjogZml4ZWQ7IHotaW5kZXg6IDk1OyBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIHdpZHRoOiAzNDBweDsgbWF4LXdpZHRoOiBjYWxjKDEwMHZ3IC0gMjRweCk7XG4gICAgYW5pbWF0aW9uOiB3Zi1idWJibGUtaW4gMC4xMnMgZWFzZTtcbiAgfVxuICAud2YtcmVmLXBvcFtoaWRkZW5dIHsgZGlzcGxheTogbm9uZTsgfVxuICAud2YtcmVmLXBvcC1oaW50IHtcbiAgICBwYWRkaW5nOiA0cHggMTBweCAwOyBmb250LXNpemU6IDExcHg7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtdGVydGlhcnkpO1xuICB9XG4gIC53Zi1jaGlwLXBvcC1oZWFkIHtcbiAgICBwYWRkaW5nOiA4cHggMTBweCA2cHg7IGZvbnQtc2l6ZTogMTFweDsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1iZy1iYXNlKTsgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMik7XG4gICAgYm9yZGVyLWJvdHRvbTogMDsgYm9yZGVyLXJhZGl1czogOHB4IDhweCAwIDA7XG4gIH1cbiAgLndmLWNoaXAtcG9wLWJvZHkge1xuICAgIG1hcmdpbjogMDsgbWF4LWhlaWdodDogMjQwcHg7IG92ZXJmbG93OiBhdXRvIGhpZGRlbjsgb3ZlcmZsb3cteTogYXV0bztcbiAgICBwYWRkaW5nOiA4cHggMTBweDsgd2lkdGg6IDEwMCU7IGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMik7IGJvcmRlci1yYWRpdXM6IDAgMCA4cHggOHB4O1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1iZy1sYXllci0xLCB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSkpO1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IGZvbnQ6IDEycHgvMS41NSB1aS1tb25vc3BhY2UsIENvbnNvbGFzLCBtb25vc3BhY2U7XG4gICAgd2hpdGUtc3BhY2U6IHByZS13cmFwOyB3b3JkLWJyZWFrOiBicmVhay13b3JkO1xuICAgIGJveC1zaGFkb3c6IDAgMTBweCAyOHB4IHJnYmEoMCwgMCwgMCwgMC4yKTtcbiAgfVxuICAud2Ytc2VsZWN0LWJ1YmJsZSB7XG4gICAgcG9zaXRpb246IGFic29sdXRlOyB6LWluZGV4OiA4OyBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBoZWlnaHQ6IDI2cHg7IHBhZGRpbmc6IDAgMTBweDsgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMik7XG4gICAgYm9yZGVyLXJhZGl1czogNnB4OyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1iZy1iYXNlKTsgY3Vyc29yOiBwb2ludGVyOyBmb250OiBpbmhlcml0OyBmb250LXNpemU6IDEycHg7XG4gICAgYW5pbWF0aW9uOiB3Zi1idWJibGUtaW4gMC4xNnMgZWFzZTtcbiAgICBib3gtc2hhZG93OiAwIDhweCAyMHB4IHJnYmEoMCwgMCwgMCwgMC4xOCk7XG4gIH1cbiAgLndmLXNlbGVjdC1idWJibGUuaXMtZml4ZWQgeyBwb3NpdGlvbjogZml4ZWQ7IHotaW5kZXg6IDkwOyB9XG4gIC53Zi1zZWxlY3QtYnViYmxlOmhvdmVyIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgfVxuICAud2YtZmlsZS1jaGlwIHsgdmVydGljYWwtYWxpZ246IG1pZGRsZTsgbWFyZ2luOiAwIDJweDsgfVxuICBAa2V5ZnJhbWVzIHdmLWJ1YmJsZS1pbiB7XG4gICAgZnJvbSB7IG9wYWNpdHk6IDA7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSg0cHgpOyB9XG4gICAgdG8geyBvcGFjaXR5OiAxOyB0cmFuc2Zvcm06IG5vbmU7IH1cbiAgfVxuICBbZGF0YS1jb21wb3Nlci1jYXJkXSBbcm9sZT1cImxpc3Rib3hcIl0sXG4gIFtkYXRhLWNvbXBvc2VyLXNlYXRdIFtyb2xlPVwibGlzdGJveFwiXSB7XG4gICAgbGVmdDogdmFyKC0tZHNoLWNvbXBvc2VyLXNpZGUtY2xlYXJhbmNlLCAyOHB4KSAhaW1wb3J0YW50O1xuICB9XG4gIFtkYXRhLWNvbXBvc2VyLWNhcmRdLndmLWNvbXBvc2VyLWRyb3AsXG4gIFtkYXRhLWNvbXBvc2VyLXNlYXRdLndmLWNvbXBvc2VyLWRyb3Age1xuICAgIG91dGxpbmU6IDJweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtcHJpbWFyeSwgIzgxOGNmOCk7XG4gICAgb3V0bGluZS1vZmZzZXQ6IDJweDsgYm9yZGVyLXJhZGl1czogMTZweDtcbiAgICBib3gtc2hhZG93OiAwIDAgMCA2cHggY29sb3ItbWl4KGluIHNyZ2IsIHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1wcmltYXJ5LCAjODE4Y2Y4KSAxOCUsIHRyYW5zcGFyZW50KTtcbiAgfVxuICAud2YtbWVudGlvbi1tZW51IHtcbiAgICBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyBtYXgtaGVpZ2h0OiBtaW4oMzYwcHgsIDQ2dmgpOyBvdmVyZmxvdzogYXV0bztcbiAgICBwYWRkaW5nOiA2cHg7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpOyBib3JkZXItcmFkaXVzOiAxMnB4O1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1iZy1iYXNlKTsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTtcbiAgICBib3gtc2hhZG93OiAwIDE2cHggNDBweCByZ2JhKDAsIDAsIDAsIDAuMjgpOyBhbmltYXRpb246IHdmLXRyZWUtaW4gMC4xNnMgZWFzZTtcbiAgfVxuICAud2YtbWVudGlvbi1yb3cge1xuICAgIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogOHB4OyB3aWR0aDogMTAwJTsgbWluLWhlaWdodDogMzJweDtcbiAgICBwYWRkaW5nOiA0cHggOHB4OyBib3JkZXI6IDA7IGJvcmRlci1yYWRpdXM6IDhweDsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgY29sb3I6IGluaGVyaXQ7IGN1cnNvcjogcG9pbnRlcjsgdGV4dC1hbGlnbjogbGVmdDsgZm9udDogaW5oZXJpdDsgZm9udC1zaXplOiAxM3B4O1xuICB9XG4gIC53Zi1tZW50aW9uLXJvdzpob3ZlciwgLndmLW1lbnRpb24tcm93LmlzLWFjdGl2ZSB7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTtcbiAgfVxuICAud2YtbWVudGlvbi1uYW1lIHtcbiAgICBmbGV4OiBub25lOyBtYXgtd2lkdGg6IDQ2JTsgb3ZlcmZsb3c6IGhpZGRlbjsgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7IHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gIH1cbiAgLndmLW1lbnRpb24tcGF0aCB7XG4gICAgbWluLXdpZHRoOiAwOyBmbGV4OiAxOyBvdmVyZmxvdzogaGlkZGVuOyB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpczsgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IGZvbnQtc2l6ZTogMTJweDtcbiAgfVxuICAud2YtbWVudGlvbi1lbXB0eSwgLndmLW1lbnRpb24tc3RhdHVzIHtcbiAgICBwYWRkaW5nOiA4cHggMTBweDsgZm9udC1zaXplOiAxMnB4OyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7XG4gIH1cbiAgYm9keTpoYXMoLndmLW1lbnRpb24tbWVudSkgW2RhdGEtY29tcG9zZXItY2FyZF0gW3JvbGU9XCJsaXN0Ym94XCJdLFxuICBib2R5Omhhcygud2YtbWVudGlvbi1tZW51KSBbZGF0YS1jb21wb3Nlci1zZWF0XSBbcm9sZT1cImxpc3Rib3hcIl0ge1xuICAgIGRpc3BsYXk6IG5vbmUgIWltcG9ydGFudDtcbiAgfVxuYFxuIiwgIntcblx0XCJpbmZvcm1hdGlvbl9mb3JfY29udHJpYnV0b3JzXCI6IFtcblx0XHRcIlRoaXMgZmlsZSBoYXMgYmVlbiBnZW5lcmF0ZWQgZnJvbSBkYXRhIGluIGh0dHBzOi8vZ2l0aHViLmNvbS9qZXNzZXdlZWQvc2V0aS11aVwiLFxuXHRcdFwiLSBpY29uIGRlZmluaXRpb25zOiBodHRwczovL2dpdGh1Yi5jb20vamVzc2V3ZWVkL3NldGktdWkvYmxvYi9tYXN0ZXIvc3R5bGVzL19mb250cy9zZXRpLmxlc3NcIixcblx0XHRcIi0gaWNvbiBjb2xvcnM6IGh0dHBzOi8vZ2l0aHViLmNvbS9qZXNzZXdlZWQvc2V0aS11aS9ibG9iL21hc3Rlci9zdHlsZXMvdWktdmFyaWFibGVzLmxlc3NcIixcblx0XHRcIi0gZmlsZSBhc3NvY2lhdGlvbnM6IGh0dHBzOi8vZ2l0aHViLmNvbS9qZXNzZXdlZWQvc2V0aS11aS9ibG9iL21hc3Rlci9zdHlsZXMvY29tcG9uZW50cy9pY29ucy9tYXBwaW5nLmxlc3NcIixcblx0XHRcIklmIHlvdSB3YW50IHRvIHByb3ZpZGUgYSBmaXggb3IgaW1wcm92ZW1lbnQsIHBsZWFzZSBjcmVhdGUgYSBwdWxsIHJlcXVlc3QgYWdhaW5zdCB0aGUgamVzc2V3ZWVkL3NldGktdWkgcmVwb3NpdG9yeS5cIixcblx0XHRcIk9uY2UgYWNjZXB0ZWQgdGhlcmUsIHdlIGFyZSBoYXBweSB0byByZWNlaXZlIGFuIHVwZGF0ZSByZXF1ZXN0LlwiXG5cdF0sXG5cdFwiZm9udHNcIjogW1xuXHRcdHtcblx0XHRcdFwiaWRcIjogXCJzZXRpXCIsXG5cdFx0XHRcInNyY1wiOiBbXG5cdFx0XHRcdHtcblx0XHRcdFx0XHRcInBhdGhcIjogXCIuL3NldGkud29mZlwiLFxuXHRcdFx0XHRcdFwiZm9ybWF0XCI6IFwid29mZlwiXG5cdFx0XHRcdH1cblx0XHRcdF0sXG5cdFx0XHRcIndlaWdodFwiOiBcIm5vcm1hbFwiLFxuXHRcdFx0XCJzdHlsZVwiOiBcIm5vcm1hbFwiLFxuXHRcdFx0XCJzaXplXCI6IFwiMTUwJVwiXG5cdFx0fVxuXHRdLFxuXHRcImljb25EZWZpbml0aW9uc1wiOiB7XG5cdFx0XCJfUl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwMVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX1JcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9hcmdkb3duX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDAzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfYXJnZG93blwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2FzbV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwNFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2FzbVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwNFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2F1ZGlvX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfYXVkaW9cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9iYWJlbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwNlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2JhYmVsXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfYmF6ZWxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9iYXplbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwN1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2JhemVsXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ1NTE1NVwiXG5cdFx0fSxcblx0XHRcIl9iYXplbF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0ZDVhNWVcIlxuXHRcdH0sXG5cdFx0XCJfYmljZXBfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9iaWNlcFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwOFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2Jvd2VyX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfYm93ZXJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9ic2xfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMEFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9ic2xcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMEFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9jX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfY1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2Mtc2hhcnBfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMEJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9jLXNoYXJwXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfY18xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfY18xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfY18yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfY18yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfY2FrZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwRFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2Nha2VcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMERcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9jYWtlX3BocF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwRVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2Nha2VfcGhwXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfY2xvY2tfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9jbG9ja1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxMlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2Nsb2NrXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzYyNzM3OVwiXG5cdFx0fSxcblx0XHRcIl9jbG9ja18xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDEyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2ZDgwODZcIlxuXHRcdH0sXG5cdFx0XCJfY2xvanVyZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2Nsb2p1cmVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9jbG9qdXJlXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9jbG9qdXJlXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9jb2RlLWNsaW1hdGVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9jb2RlLWNsaW1hdGVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9jb2RlLXNlYXJjaF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2NvZGUtc2VhcmNoXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDE1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfY29mZmVlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDE2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfY29mZmVlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDE2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfY29sZGZ1c2lvbl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxOFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2NvbGRmdXNpb25cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMThcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9jb25maWdfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzYyNzM3OVwiXG5cdFx0fSxcblx0XHRcIl9jb25maWdcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzZkODA4NlwiXG5cdFx0fSxcblx0XHRcIl9jcHBfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9jcHBcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9jcHBfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2NwcF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfY3BwXzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9jcHBfMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2NyeXN0YWxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2JmYzJjMVwiXG5cdFx0fSxcblx0XHRcIl9jcnlzdGFsXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkNGQ3ZDZcIlxuXHRcdH0sXG5cdFx0XCJfY3J5c3RhbF9lbWJlZGRlZF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYmZjMmMxXCJcblx0XHR9LFxuXHRcdFwiX2NyeXN0YWxfZW1iZWRkZWRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Q0ZDdkNlwiXG5cdFx0fSxcblx0XHRcIl9jc3NfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMURcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9jc3NcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMURcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9jc3ZfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9jc3ZcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9jdV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxRlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2N1XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfY3VfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxRlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2N1XzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9kX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDIwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfZFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyMFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2RhcnRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9kYXJ0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDIxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfZGJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2RkNGI3OFwiXG5cdFx0fSxcblx0XHRcIl9kYlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyMlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZjU1Mzg1XCJcblx0XHR9LFxuXHRcdFwiX2RiXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9kYl8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDIyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfZGVmYXVsdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYmZjMmMxXCJcblx0XHR9LFxuXHRcdFwiX2RlZmF1bHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Q0ZDdkNlwiXG5cdFx0fSxcblx0XHRcIl9kb2NrZXJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9kb2NrZXJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9kb2NrZXJfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDU1MTU1XCJcblx0XHR9LFxuXHRcdFwiX2RvY2tlcl8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0ZDVhNWVcIlxuXHRcdH0sXG5cdFx0XCJfZG9ja2VyXzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9kb2NrZXJfMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2RvY2tlcl8zX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkZDRiNzhcIlxuXHRcdH0sXG5cdFx0XCJfZG9ja2VyXzNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Y1NTM4NVwiXG5cdFx0fSxcblx0XHRcIl9lanNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9lanNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9lbGl4aXJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9lbGl4aXJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9lbGl4aXJfc2NyaXB0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfZWxpeGlyX3NjcmlwdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2VsbV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2VsbVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2VzbGludF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2VzbGludFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2VzbGludF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0NTUxNTVcIlxuXHRcdH0sXG5cdFx0XCJfZXNsaW50XzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzRkNWE1ZVwiXG5cdFx0fSxcblx0XHRcIl9ldGhlcmV1bV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyRFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2V0aGVyZXVtXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfZi1zaGFycF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyRVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2Ytc2hhcnBcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9mYXZpY29uX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfZmF2aWNvblwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyRlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2ZpcmViYXNlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDMwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfZmlyZWJhc2VcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9maXJlZm94X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDMxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfZmlyZWZveFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzMVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2ZvbnRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9mb250XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDMzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfZ2l0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDM0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiMzYjRiNTJcIlxuXHRcdH0sXG5cdFx0XCJfZ2l0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDM0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0MTUzNWJcIlxuXHRcdH0sXG5cdFx0XCJfZ2l0aHViX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDM3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiZmMyYzFcIlxuXHRcdH0sXG5cdFx0XCJfZ2l0aHViXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDM3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkNGQ3ZDZcIlxuXHRcdH0sXG5cdFx0XCJfZ2l0bGFiX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDM4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfZ2l0bGFiXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDM4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfZ29fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9nb1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2dvMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2dvMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2dvZG90X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfZ29kb3RcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0JcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9nb2RvdF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfZ29kb3RfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2dvZG90XzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0JcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9nb2RvdF8yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfZ29kb3RfM19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2dvZG90XzNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0JcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9ncmFkbGVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0NcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9ncmFkbGVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0NcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9ncmFpbHNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0RcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9ncmFpbHNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0RcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9ncmFwaHFsX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkZDRiNzhcIlxuXHRcdH0sXG5cdFx0XCJfZ3JhcGhxbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzRVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZjU1Mzg1XCJcblx0XHR9LFxuXHRcdFwiX2dydW50X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfZ3J1bnRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0ZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9ndWxwX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfZ3VscFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2hhY2tsYW5nX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfaGFja2xhbmdcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9oYW1sX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfaGFtbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2hhcHBlbmluZ3NfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9oYXBwZW5pbmdzXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfaGFza2VsbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2hhc2tlbGxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9oYXhlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfaGF4ZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2hheGVfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2hheGVfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2hheGVfMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2hheGVfMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2hheGVfM19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2hheGVfM1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2hlcm9rdV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2hlcm9rdVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2hleF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2hleFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2h0bWxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9odG1sXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfaHRtbF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfaHRtbF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfaHRtbF8yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfaHRtbF8yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfaHRtbF8zX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfaHRtbF8zXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfaHRtbF9lcmJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9odG1sX2VyYlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2lnbm9yZWRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNEFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzNiNGI1MlwiXG5cdFx0fSxcblx0XHRcIl9pZ25vcmVkXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDRBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0MTUzNWJcIlxuXHRcdH0sXG5cdFx0XCJfaWxsdXN0cmF0b3JfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNEJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9pbGx1c3RyYXRvclwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2ltYWdlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDRDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfaW1hZ2VcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNENcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9pbmZvX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDREXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfaW5mb1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2lvbmljX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDRFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfaW9uaWNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNEVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9qYWRlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDRGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfamFkZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2phdmFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9qYXZhXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfamF2YV8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfamF2YV8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfamF2YXNjcmlwdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2phdmFzY3JpcHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9qYXZhc2NyaXB0XzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9qYXZhc2NyaXB0XzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9qYXZhc2NyaXB0XzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9qYXZhc2NyaXB0XzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9qZW5raW5zX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfamVua2luc1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2ppbmphX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfamluamFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9qc29uX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfanNvblwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2pzb25fMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2pzb25fMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2p1bGlhX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfanVsaWFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9rYXJtYV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2thcm1hXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfa290bGluX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfa290bGluXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfbGVzc19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2xlc3NcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9saWNlbnNlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfbGljZW5zZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2xpY2Vuc2VfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2xpY2Vuc2VfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2xpY2Vuc2VfMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2xpY2Vuc2VfMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2xpcXVpZF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2xpcXVpZFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2xpdmVzY3JpcHRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9saXZlc2NyaXB0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfbG9ja19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2xvY2tcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNURcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9sdWFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9sdWFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9tYWtlZmlsZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX21ha2VmaWxlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfbWFrZWZpbGVfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX21ha2VmaWxlXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9tYWtlZmlsZV8yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2MjczNzlcIlxuXHRcdH0sXG5cdFx0XCJfbWFrZWZpbGVfMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNmQ4MDg2XCJcblx0XHR9LFxuXHRcdFwiX21ha2VmaWxlXzNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9tYWtlZmlsZV8zXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfbWFya2Rvd25fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9tYXJrZG93blwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX21hdmVuX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDYxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfbWF2ZW5cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9tZG9fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9tZG9cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9tdXN0YWNoZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX211c3RhY2hlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDYzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfbmltX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfbmltXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfbm90ZWJvb2tfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9ub3RlYm9va1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2NlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX25wbV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjM2I0YjUyXCJcblx0XHR9LFxuXHRcdFwiX25wbVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDE1MzViXCJcblx0XHR9LFxuXHRcdFwiX25wbV8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfbnBtXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9ucG1faWdub3JlZF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjM2I0YjUyXCJcblx0XHR9LFxuXHRcdFwiX25wbV9pZ25vcmVkXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0MTUzNWJcIlxuXHRcdH0sXG5cdFx0XCJfbnVuanVja3NfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9udW5qdWNrc1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX29jYW1sX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfb2NhbWxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9vZGF0YV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX29kYXRhXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfcGRkbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2Q1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX3BkZGxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9wZGZfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9wZGZcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9wZXJsX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfcGVybFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3Bob3Rvc2hvcF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3Bob3Rvc2hvcFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3BocF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX3BocFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX3BpcGVsaW5lX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDcxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfcGlwZWxpbmVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9wbGFuX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDcyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfcGxhblwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX3BsYXRmb3JtaW9fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9wbGF0Zm9ybWlvXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDczXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfcG93ZXJzaGVsbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3Bvd2Vyc2hlbGxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9wcmlzbWFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9wcmlzbWFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9wcm9sb2dfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9wcm9sb2dcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9wdWdfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9wdWdcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9wdXBwZXRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9wdXBwZXRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9wdXJlc2NyaXB0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiZmMyYzFcIlxuXHRcdH0sXG5cdFx0XCJfcHVyZXNjcmlwdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZDRkN2Q2XCJcblx0XHR9LFxuXHRcdFwiX3B5dGhvbl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3B5dGhvblwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3JlYWN0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfcmVhY3RcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0RcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9yZWFjdF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfcmVhY3RfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3JlYXNvbm1sX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfcmVhc29ubWxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0VcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9yZXNjcmlwdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX3Jlc2NyaXB0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfcmVzY3JpcHRfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZGQ0Yjc4XCJcblx0XHR9LFxuXHRcdFwiX3Jlc2NyaXB0XzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0ZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Y1NTM4NVwiXG5cdFx0fSxcblx0XHRcIl9yb2xsdXBfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9yb2xsdXBcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9ydWJ5X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDgxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfcnVieVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX3J1c3RfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzYyNzM3OVwiXG5cdFx0fSxcblx0XHRcIl9ydXN0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDgyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2ZDgwODZcIlxuXHRcdH0sXG5cdFx0XCJfc2FsZXNmb3JjZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3NhbGVzZm9yY2VcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9zYXNzX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDg0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkZDRiNzhcIlxuXHRcdH0sXG5cdFx0XCJfc2Fzc1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZjU1Mzg1XCJcblx0XHR9LFxuXHRcdFwiX3NidF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3NidFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3NjYWxhX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDg2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfc2NhbGFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9zaGVsbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX3NoZWxsXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDg5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfc2xpbV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3NsaW1cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOEFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9zbWFydHlfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOEJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9zbWFydHlcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOEJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9zcHJpbmdfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOENcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9zcHJpbmdcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOENcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9zdHlsZWxpbnRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOERcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2JmYzJjMVwiXG5cdFx0fSxcblx0XHRcIl9zdHlsZWxpbnRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOERcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Q0ZDdkNlwiXG5cdFx0fSxcblx0XHRcIl9zdHlsZWxpbnRfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDU1MTU1XCJcblx0XHR9LFxuXHRcdFwiX3N0eWxlbGludF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0ZDVhNWVcIlxuXHRcdH0sXG5cdFx0XCJfc3R5bHVzX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfc3R5bHVzXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfc3VibGltZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3N1YmxpbWVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOEZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9zdmVsdGVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9zdmVsdGVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9zdmdfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9zdmdcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9zdmdfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3N2Z18xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDkxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfc3dpZnRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9zd2lmdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3RlcnJhZm9ybV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX3RlcnJhZm9ybVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX3RleF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3RleFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3RleF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfdGV4XzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl90ZXhfMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3RleF8yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfdGV4XzNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2JmYzJjMVwiXG5cdFx0fSxcblx0XHRcIl90ZXhfM1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZDRkN2Q2XCJcblx0XHR9LFxuXHRcdFwiX3RvZG9cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTZcIlxuXHRcdH0sXG5cdFx0XCJfdHNjb25maWdfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl90c2NvbmZpZ1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3R3aWdfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOThcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl90d2lnXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfdHlwZXNjcmlwdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3R5cGVzY3JpcHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl90eXBlc2NyaXB0XzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl90eXBlc2NyaXB0XzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl92YWxhX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2MjczNzlcIlxuXHRcdH0sXG5cdFx0XCJfdmFsYVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNmQ4MDg2XCJcblx0XHR9LFxuXHRcdFwiX3ZpZGVvX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkZDRiNzhcIlxuXHRcdH0sXG5cdFx0XCJfdmlkZW9cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOUJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Y1NTM4NVwiXG5cdFx0fSxcblx0XHRcIl92aXRlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfdml0ZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5Q1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX3Z1ZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX3Z1ZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX3dhc21fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOUVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl93YXNtXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfd2F0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfd2F0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfd2VicGFja19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBMFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3dlYnBhY2tcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl93Z3RfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl93Z3RcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl93aW5kb3dzX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEEyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfd2luZG93c1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBMlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3dvcmRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl93b3JkXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEEzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfeGxzX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfeGxzXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfeG1sX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfeG1sXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfeWFybl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBNlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3lhcm5cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl95bWxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl95bWxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl96aWdfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQThcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl96aWdcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQThcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl96aXBfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl96aXBcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl96aXBfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNjI3Mzc5XCJcblx0XHR9LFxuXHRcdFwiX3ppcF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2ZDgwODZcIlxuXHRcdH1cblx0fSxcblx0XCJmaWxlXCI6IFwiX2RlZmF1bHRcIixcblx0XCJmaWxlRXh0ZW5zaW9uc1wiOiB7XG5cdFx0XCJic2xcIjogXCJfYnNsXCIsXG5cdFx0XCJtZG9cIjogXCJfbWRvXCIsXG5cdFx0XCJjbHNcIjogXCJfc2FsZXNmb3JjZVwiLFxuXHRcdFwiYXBleFwiOiBcIl9zYWxlc2ZvcmNlXCIsXG5cdFx0XCJhc21cIjogXCJfYXNtXCIsXG5cdFx0XCJzXCI6IFwiX2FzbVwiLFxuXHRcdFwiYmljZXBcIjogXCJfYmljZXBcIixcblx0XHRcImJ6bFwiOiBcIl9iYXplbFwiLFxuXHRcdFwiYmF6ZWxcIjogXCJfYmF6ZWxcIixcblx0XHRcImJ1aWxkXCI6IFwiX2JhemVsXCIsXG5cdFx0XCJ3b3Jrc3BhY2VcIjogXCJfYmF6ZWxcIixcblx0XHRcImJhemVsaWdub3JlXCI6IFwiX2JhemVsXCIsXG5cdFx0XCJiYXplbHZlcnNpb25cIjogXCJfYmF6ZWxcIixcblx0XHRcImhcIjogXCJfY18xXCIsXG5cdFx0XCJhc3B4XCI6IFwiX2h0bWxcIixcblx0XHRcImFzY3hcIjogXCJfaHRtbF8xXCIsXG5cdFx0XCJhc2F4XCI6IFwiX2h0bWxfMlwiLFxuXHRcdFwibWFzdGVyXCI6IFwiX2h0bWxfMlwiLFxuXHRcdFwiaGhcIjogXCJfY3BwXzFcIixcblx0XHRcImhwcFwiOiBcIl9jcHBfMVwiLFxuXHRcdFwiaHh4XCI6IFwiX2NwcF8xXCIsXG5cdFx0XCJoKytcIjogXCJfY3BwXzFcIixcblx0XHRcImVkblwiOiBcIl9jbG9qdXJlXzFcIixcblx0XHRcImNmY1wiOiBcIl9jb2xkZnVzaW9uXCIsXG5cdFx0XCJjZm1cIjogXCJfY29sZGZ1c2lvblwiLFxuXHRcdFwibGl0Y29mZmVlXCI6IFwiX2NvZmZlZVwiLFxuXHRcdFwiY29uZmlnXCI6IFwiX2NvbmZpZ1wiLFxuXHRcdFwiY3JcIjogXCJfY3J5c3RhbFwiLFxuXHRcdFwiZWNyXCI6IFwiX2NyeXN0YWxfZW1iZWRkZWRcIixcblx0XHRcInNsYW5nXCI6IFwiX2NyeXN0YWxfZW1iZWRkZWRcIixcblx0XHRcImNzb25cIjogXCJfanNvblwiLFxuXHRcdFwiY3NzLm1hcFwiOiBcIl9jc3NcIixcblx0XHRcInNzc1wiOiBcIl9jc3NcIixcblx0XHRcImNzdlwiOiBcIl9jc3ZcIixcblx0XHRcInhsc1wiOiBcIl94bHNcIixcblx0XHRcInhsc3hcIjogXCJfeGxzXCIsXG5cdFx0XCJjdWhcIjogXCJfY3VfMVwiLFxuXHRcdFwiaHVcIjogXCJfY3VfMVwiLFxuXHRcdFwiY2FrZVwiOiBcIl9jYWtlXCIsXG5cdFx0XCJjdHBcIjogXCJfY2FrZV9waHBcIixcblx0XHRcImRcIjogXCJfZFwiLFxuXHRcdFwiZG9jXCI6IFwiX3dvcmRcIixcblx0XHRcImRvY3hcIjogXCJfd29yZFwiLFxuXHRcdFwiZWpzXCI6IFwiX2Vqc1wiLFxuXHRcdFwiZXhcIjogXCJfZWxpeGlyXCIsXG5cdFx0XCJleHNcIjogXCJfZWxpeGlyX3NjcmlwdFwiLFxuXHRcdFwiZWxtXCI6IFwiX2VsbVwiLFxuXHRcdFwiaWNvXCI6IFwiX2Zhdmljb25cIixcblx0XHRcImdpdGNvbmZpZ1wiOiBcIl9naXRcIixcblx0XHRcImdpdGtlZXBcIjogXCJfZ2l0XCIsXG5cdFx0XCJnaXRhdHRyaWJ1dGVzXCI6IFwiX2dpdFwiLFxuXHRcdFwiZ2l0bW9kdWxlc1wiOiBcIl9naXRcIixcblx0XHRcInNsaWRlXCI6IFwiX2dvXCIsXG5cdFx0XCJhcnRpY2xlXCI6IFwiX2dvXCIsXG5cdFx0XCJnZFwiOiBcIl9nb2RvdFwiLFxuXHRcdFwiZ29kb3RcIjogXCJfZ29kb3RfMVwiLFxuXHRcdFwidHJlc1wiOiBcIl9nb2RvdF8yXCIsXG5cdFx0XCJ0c2NuXCI6IFwiX2dvZG90XzNcIixcblx0XHRcImdyYWRsZVwiOiBcIl9ncmFkbGVcIixcblx0XHRcImdzcFwiOiBcIl9ncmFpbHNcIixcblx0XHRcImdxbFwiOiBcIl9ncmFwaHFsXCIsXG5cdFx0XCJncmFwaHFsXCI6IFwiX2dyYXBocWxcIixcblx0XHRcImdyYXBocWxzXCI6IFwiX2dyYXBocWxcIixcblx0XHRcImhhY2tcIjogXCJfaGFja2xhbmdcIixcblx0XHRcImhhbWxcIjogXCJfaGFtbFwiLFxuXHRcdFwiaHNcIjogXCJfaGFza2VsbFwiLFxuXHRcdFwibGhzXCI6IFwiX2hhc2tlbGxcIixcblx0XHRcImh4XCI6IFwiX2hheGVcIixcblx0XHRcImh4c1wiOiBcIl9oYXhlXzFcIixcblx0XHRcImh4cFwiOiBcIl9oYXhlXzJcIixcblx0XHRcImh4bWxcIjogXCJfaGF4ZV8zXCIsXG5cdFx0XCJqYWRlXCI6IFwiX2phZGVcIixcblx0XHRcImNsYXNzXCI6IFwiX2phdmFfMVwiLFxuXHRcdFwiY2xhc3NwYXRoXCI6IFwiX2phdmFcIixcblx0XHRcImpzLm1hcFwiOiBcIl9qYXZhc2NyaXB0XCIsXG5cdFx0XCJjanMubWFwXCI6IFwiX2phdmFzY3JpcHRcIixcblx0XHRcIm1qcy5tYXBcIjogXCJfamF2YXNjcmlwdFwiLFxuXHRcdFwic3BlYy5qc1wiOiBcIl9qYXZhc2NyaXB0XzFcIixcblx0XHRcInNwZWMuY2pzXCI6IFwiX2phdmFzY3JpcHRfMVwiLFxuXHRcdFwic3BlYy5tanNcIjogXCJfamF2YXNjcmlwdF8xXCIsXG5cdFx0XCJ0ZXN0LmpzXCI6IFwiX2phdmFzY3JpcHRfMVwiLFxuXHRcdFwidGVzdC5janNcIjogXCJfamF2YXNjcmlwdF8xXCIsXG5cdFx0XCJ0ZXN0Lm1qc1wiOiBcIl9qYXZhc2NyaXB0XzFcIixcblx0XHRcImVzXCI6IFwiX2phdmFzY3JpcHRcIixcblx0XHRcImVzNVwiOiBcIl9qYXZhc2NyaXB0XCIsXG5cdFx0XCJlczdcIjogXCJfamF2YXNjcmlwdFwiLFxuXHRcdFwiamluamFcIjogXCJfamluamFcIixcblx0XHRcImppbmphMlwiOiBcIl9qaW5qYVwiLFxuXHRcdFwia3RcIjogXCJfa290bGluXCIsXG5cdFx0XCJrdHNcIjogXCJfa290bGluXCIsXG5cdFx0XCJsaXF1aWRcIjogXCJfbGlxdWlkXCIsXG5cdFx0XCJsc1wiOiBcIl9saXZlc2NyaXB0XCIsXG5cdFx0XCJhcmdkb3duXCI6IFwiX2FyZ2Rvd25cIixcblx0XHRcImFkXCI6IFwiX2FyZ2Rvd25cIixcblx0XHRcIm11c3RhY2hlXCI6IFwiX211c3RhY2hlXCIsXG5cdFx0XCJzdGFjaGVcIjogXCJfbXVzdGFjaGVcIixcblx0XHRcIm5pbVwiOiBcIl9uaW1cIixcblx0XHRcIm5pbXNcIjogXCJfbmltXCIsXG5cdFx0XCJnaXRodWItaXNzdWVzXCI6IFwiX2dpdGh1YlwiLFxuXHRcdFwiaXB5bmJcIjogXCJfbm90ZWJvb2tcIixcblx0XHRcIm5qa1wiOiBcIl9udW5qdWNrc1wiLFxuXHRcdFwibnVuanVja3NcIjogXCJfbnVuanVja3NcIixcblx0XHRcIm51bmpzXCI6IFwiX251bmp1Y2tzXCIsXG5cdFx0XCJudW5qXCI6IFwiX251bmp1Y2tzXCIsXG5cdFx0XCJuanNcIjogXCJfbnVuanVja3NcIixcblx0XHRcIm5qXCI6IFwiX251bmp1Y2tzXCIsXG5cdFx0XCJucG0tZGVidWcubG9nXCI6IFwiX25wbVwiLFxuXHRcdFwibnBtaWdub3JlXCI6IFwiX25wbV8xXCIsXG5cdFx0XCJucG1yY1wiOiBcIl9ucG1fMVwiLFxuXHRcdFwibWxcIjogXCJfb2NhbWxcIixcblx0XHRcIm1saVwiOiBcIl9vY2FtbFwiLFxuXHRcdFwiY214XCI6IFwiX29jYW1sXCIsXG5cdFx0XCJjbXhhXCI6IFwiX29jYW1sXCIsXG5cdFx0XCJvZGF0YVwiOiBcIl9vZGF0YVwiLFxuXHRcdFwicGhwLmluY1wiOiBcIl9waHBcIixcblx0XHRcInBpcGVsaW5lXCI6IFwiX3BpcGVsaW5lXCIsXG5cdFx0XCJwZGRsXCI6IFwiX3BkZGxcIixcblx0XHRcInBsYW5cIjogXCJfcGxhblwiLFxuXHRcdFwiaGFwcGVuaW5nc1wiOiBcIl9oYXBwZW5pbmdzXCIsXG5cdFx0XCJwcmlzbWFcIjogXCJfcHJpc21hXCIsXG5cdFx0XCJwcFwiOiBcIl9wdXBwZXRcIixcblx0XHRcImVwcFwiOiBcIl9wdXBwZXRcIixcblx0XHRcInB1cnNcIjogXCJfcHVyZXNjcmlwdFwiLFxuXHRcdFwic3BlYy5qc3hcIjogXCJfcmVhY3RfMVwiLFxuXHRcdFwidGVzdC5qc3hcIjogXCJfcmVhY3RfMVwiLFxuXHRcdFwiY2pzeFwiOiBcIl9yZWFjdFwiLFxuXHRcdFwic3BlYy50c3hcIjogXCJfcmVhY3RfMVwiLFxuXHRcdFwidGVzdC50c3hcIjogXCJfcmVhY3RfMVwiLFxuXHRcdFwicmVcIjogXCJfcmVhc29ubWxcIixcblx0XHRcInJlc1wiOiBcIl9yZXNjcmlwdFwiLFxuXHRcdFwicmVzaVwiOiBcIl9yZXNjcmlwdF8xXCIsXG5cdFx0XCJyXCI6IFwiX1JcIixcblx0XHRcInJtZFwiOiBcIl9SXCIsXG5cdFx0XCJlcmJcIjogXCJfaHRtbF9lcmJcIixcblx0XHRcImVyYi5odG1sXCI6IFwiX2h0bWxfZXJiXCIsXG5cdFx0XCJodG1sLmVyYlwiOiBcIl9odG1sX2VyYlwiLFxuXHRcdFwic2Fzc1wiOiBcIl9zYXNzXCIsXG5cdFx0XCJzcHJpbmdiZWFuc1wiOiBcIl9zcHJpbmdcIixcblx0XHRcInNsaW1cIjogXCJfc2xpbVwiLFxuXHRcdFwic21hcnR5LnRwbFwiOiBcIl9zbWFydHlcIixcblx0XHRcInRwbFwiOiBcIl9zbWFydHlcIixcblx0XHRcInNidFwiOiBcIl9zYnRcIixcblx0XHRcInNjYWxhXCI6IFwiX3NjYWxhXCIsXG5cdFx0XCJzb2xcIjogXCJfZXRoZXJldW1cIixcblx0XHRcInN0eWxcIjogXCJfc3R5bHVzXCIsXG5cdFx0XCJzdmVsdGVcIjogXCJfc3ZlbHRlXCIsXG5cdFx0XCJzb3FsXCI6IFwiX2RiXzFcIixcblx0XHRcInRmXCI6IFwiX3RlcnJhZm9ybVwiLFxuXHRcdFwidGYuanNvblwiOiBcIl90ZXJyYWZvcm1cIixcblx0XHRcInRmdmFyc1wiOiBcIl90ZXJyYWZvcm1cIixcblx0XHRcInRmdmFycy5qc29uXCI6IFwiX3RlcnJhZm9ybVwiLFxuXHRcdFwiZHR4XCI6IFwiX3RleF8yXCIsXG5cdFx0XCJpbnNcIjogXCJfdGV4XzNcIixcblx0XHRcInRvbWxcIjogXCJfY29uZmlnXCIsXG5cdFx0XCJ0d2lnXCI6IFwiX3R3aWdcIixcblx0XHRcInNwZWMudHNcIjogXCJfdHlwZXNjcmlwdF8xXCIsXG5cdFx0XCJ0ZXN0LnRzXCI6IFwiX3R5cGVzY3JpcHRfMVwiLFxuXHRcdFwidmFsYVwiOiBcIl92YWxhXCIsXG5cdFx0XCJ2YXBpXCI6IFwiX3ZhbGFcIixcblx0XHRcImNvbXBvbmVudFwiOiBcIl9odG1sXzNcIixcblx0XHRcInZ1ZVwiOiBcIl92dWVcIixcblx0XHRcIndhc21cIjogXCJfd2FzbVwiLFxuXHRcdFwid2F0XCI6IFwiX3dhdFwiLFxuXHRcdFwicHJvXCI6IFwiX3Byb2xvZ1wiLFxuXHRcdFwiemlnXCI6IFwiX3ppZ1wiLFxuXHRcdFwiamFyXCI6IFwiX3ppcFwiLFxuXHRcdFwiemlwXCI6IFwiX3ppcF8xXCIsXG5cdFx0XCJ3Z3RcIjogXCJfd2d0XCIsXG5cdFx0XCJhaVwiOiBcIl9pbGx1c3RyYXRvclwiLFxuXHRcdFwicHNkXCI6IFwiX3Bob3Rvc2hvcFwiLFxuXHRcdFwicGRmXCI6IFwiX3BkZlwiLFxuXHRcdFwiZW90XCI6IFwiX2ZvbnRcIixcblx0XHRcInR0ZlwiOiBcIl9mb250XCIsXG5cdFx0XCJ3b2ZmXCI6IFwiX2ZvbnRcIixcblx0XHRcIndvZmYyXCI6IFwiX2ZvbnRcIixcblx0XHRcIm90ZlwiOiBcIl9mb250XCIsXG5cdFx0XCJhdmlmXCI6IFwiX2ltYWdlXCIsXG5cdFx0XCJnaWZcIjogXCJfaW1hZ2VcIixcblx0XHRcImpwZ1wiOiBcIl9pbWFnZVwiLFxuXHRcdFwianBlZ1wiOiBcIl9pbWFnZVwiLFxuXHRcdFwicG5nXCI6IFwiX2ltYWdlXCIsXG5cdFx0XCJweG1cIjogXCJfaW1hZ2VcIixcblx0XHRcInN2Z1wiOiBcIl9zdmdcIixcblx0XHRcInN2Z3hcIjogXCJfaW1hZ2VcIixcblx0XHRcInRpZmZcIjogXCJfaW1hZ2VcIixcblx0XHRcIndlYnBcIjogXCJfaW1hZ2VcIixcblx0XHRcInN1YmxpbWUtcHJvamVjdFwiOiBcIl9zdWJsaW1lXCIsXG5cdFx0XCJzdWJsaW1lLXdvcmtzcGFjZVwiOiBcIl9zdWJsaW1lXCIsXG5cdFx0XCJtb3ZcIjogXCJfdmlkZW9cIixcblx0XHRcIm9ndlwiOiBcIl92aWRlb1wiLFxuXHRcdFwid2VibVwiOiBcIl92aWRlb1wiLFxuXHRcdFwiYXZpXCI6IFwiX3ZpZGVvXCIsXG5cdFx0XCJtcGdcIjogXCJfdmlkZW9cIixcblx0XHRcIm1wNFwiOiBcIl92aWRlb1wiLFxuXHRcdFwibXAzXCI6IFwiX2F1ZGlvXCIsXG5cdFx0XCJvZ2dcIjogXCJfYXVkaW9cIixcblx0XHRcIndhdlwiOiBcIl9hdWRpb1wiLFxuXHRcdFwiZmxhY1wiOiBcIl9hdWRpb1wiLFxuXHRcdFwiM2RzXCI6IFwiX3N2Z18xXCIsXG5cdFx0XCIzZG1cIjogXCJfc3ZnXzFcIixcblx0XHRcInN0bFwiOiBcIl9zdmdfMVwiLFxuXHRcdFwib2JqXCI6IFwiX3N2Z18xXCIsXG5cdFx0XCJkYWVcIjogXCJfc3ZnXzFcIixcblx0XHRcImJhYmVscmNcIjogXCJfYmFiZWxcIixcblx0XHRcImJhYmVscmMuanNcIjogXCJfYmFiZWxcIixcblx0XHRcImJhYmVscmMuY2pzXCI6IFwiX2JhYmVsXCIsXG5cdFx0XCJiYXplbHJjXCI6IFwiX2JhemVsXzFcIixcblx0XHRcImJvd2VycmNcIjogXCJfYm93ZXJcIixcblx0XHRcImRvY2tlcmlnbm9yZVwiOiBcIl9kb2NrZXJfMVwiLFxuXHRcdFwiY29kZWNsaW1hdGUueW1sXCI6IFwiX2NvZGUtY2xpbWF0ZVwiLFxuXHRcdFwiZXNsaW50cmNcIjogXCJfZXNsaW50XCIsXG5cdFx0XCJlc2xpbnRyYy5qc1wiOiBcIl9lc2xpbnRcIixcblx0XHRcImVzbGludHJjLmNqc1wiOiBcIl9lc2xpbnRcIixcblx0XHRcImVzbGludHJjLnlhbWxcIjogXCJfZXNsaW50XCIsXG5cdFx0XCJlc2xpbnRyYy55bWxcIjogXCJfZXNsaW50XCIsXG5cdFx0XCJlc2xpbnRyYy5qc29uXCI6IFwiX2VzbGludFwiLFxuXHRcdFwiZXNsaW50aWdub3JlXCI6IFwiX2VzbGludF8xXCIsXG5cdFx0XCJmaXJlYmFzZXJjXCI6IFwiX2ZpcmViYXNlXCIsXG5cdFx0XCJnaXRsYWItY2kueW1sXCI6IFwiX2dpdGxhYlwiLFxuXHRcdFwianNoaW50cmNcIjogXCJfamF2YXNjcmlwdF8yXCIsXG5cdFx0XCJqc2NzcmNcIjogXCJfamF2YXNjcmlwdF8yXCIsXG5cdFx0XCJzdHlsZWxpbnRyY1wiOiBcIl9zdHlsZWxpbnRcIixcblx0XHRcInN0eWxlbGludHJjLmpzb25cIjogXCJfc3R5bGVsaW50XCIsXG5cdFx0XCJzdHlsZWxpbnRyYy55YW1sXCI6IFwiX3N0eWxlbGludFwiLFxuXHRcdFwic3R5bGVsaW50cmMueW1sXCI6IFwiX3N0eWxlbGludFwiLFxuXHRcdFwic3R5bGVsaW50cmMuanNcIjogXCJfc3R5bGVsaW50XCIsXG5cdFx0XCJzdHlsZWxpbnRpZ25vcmVcIjogXCJfc3R5bGVsaW50XzFcIixcblx0XHRcImRpcmVudlwiOiBcIl9jb25maWdcIixcblx0XHRcImVudlwiOiBcIl9jb25maWdcIixcblx0XHRcInN0YXRpY1wiOiBcIl9jb25maWdcIixcblx0XHRcInNsdWdpZ25vcmVcIjogXCJfY29uZmlnXCIsXG5cdFx0XCJ0bXBcIjogXCJfY2xvY2tfMVwiLFxuXHRcdFwiaHRhY2Nlc3NcIjogXCJfY29uZmlnXCIsXG5cdFx0XCJrZXlcIjogXCJfbG9ja1wiLFxuXHRcdFwiY2VydFwiOiBcIl9sb2NrXCIsXG5cdFx0XCJjZXJcIjogXCJfbG9ja1wiLFxuXHRcdFwiY3J0XCI6IFwiX2xvY2tcIixcblx0XHRcInBlbVwiOiBcIl9sb2NrXCIsXG5cdFx0XCJkc19zdG9yZVwiOiBcIl9pZ25vcmVkXCJcblx0fSxcblx0XCJmaWxlTmFtZXNcIjoge1xuXHRcdFwibWl4XCI6IFwiX2hleFwiLFxuXHRcdFwia2FybWEuY29uZi5qc1wiOiBcIl9rYXJtYVwiLFxuXHRcdFwia2FybWEuY29uZi5janNcIjogXCJfa2FybWFcIixcblx0XHRcImthcm1hLmNvbmYubWpzXCI6IFwiX2thcm1hXCIsXG5cdFx0XCJrYXJtYS5jb25mLmNvZmZlZVwiOiBcIl9rYXJtYVwiLFxuXHRcdFwicmVhZG1lLm1kXCI6IFwiX2luZm9cIixcblx0XHRcInJlYWRtZS50eHRcIjogXCJfaW5mb1wiLFxuXHRcdFwicmVhZG1lXCI6IFwiX2luZm9cIixcblx0XHRcImNoYW5nZWxvZy5tZFwiOiBcIl9jbG9ja1wiLFxuXHRcdFwiY2hhbmdlbG9nLnR4dFwiOiBcIl9jbG9ja1wiLFxuXHRcdFwiY2hhbmdlbG9nXCI6IFwiX2Nsb2NrXCIsXG5cdFx0XCJjaGFuZ2VzLm1kXCI6IFwiX2Nsb2NrXCIsXG5cdFx0XCJjaGFuZ2VzLnR4dFwiOiBcIl9jbG9ja1wiLFxuXHRcdFwiY2hhbmdlc1wiOiBcIl9jbG9ja1wiLFxuXHRcdFwidmVyc2lvbi5tZFwiOiBcIl9jbG9ja1wiLFxuXHRcdFwidmVyc2lvbi50eHRcIjogXCJfY2xvY2tcIixcblx0XHRcInZlcnNpb25cIjogXCJfY2xvY2tcIixcblx0XHRcIm12bndcIjogXCJfbWF2ZW5cIixcblx0XHRcInBvbS54bWxcIjogXCJfbWF2ZW5cIixcblx0XHRcInRzY29uZmlnLmpzb25cIjogXCJfdHNjb25maWdcIixcblx0XHRcInZpdGUuY29uZmlnLmpzXCI6IFwiX3ZpdGVcIixcblx0XHRcInZpdGUuY29uZmlnLnRzXCI6IFwiX3ZpdGVcIixcblx0XHRcInZpdGUuY29uZmlnLm1qc1wiOiBcIl92aXRlXCIsXG5cdFx0XCJ2aXRlLmNvbmZpZy5tdHNcIjogXCJfdml0ZVwiLFxuXHRcdFwidml0ZS5jb25maWcuY2pzXCI6IFwiX3ZpdGVcIixcblx0XHRcInZpdGUuY29uZmlnLmN0c1wiOiBcIl92aXRlXCIsXG5cdFx0XCJzd2FnZ2VyLmpzb25cIjogXCJfanNvbl8xXCIsXG5cdFx0XCJzd2FnZ2VyLnltbFwiOiBcIl9qc29uXzFcIixcblx0XHRcInN3YWdnZXIueWFtbFwiOiBcIl9qc29uXzFcIixcblx0XHRcIm1pbWUudHlwZXNcIjogXCJfY29uZmlnXCIsXG5cdFx0XCJqZW5raW5zZmlsZVwiOiBcIl9qZW5raW5zXCIsXG5cdFx0XCJiYWJlbC5jb25maWcuanNcIjogXCJfYmFiZWxcIixcblx0XHRcImJhYmVsLmNvbmZpZy5qc29uXCI6IFwiX2JhYmVsXCIsXG5cdFx0XCJiYWJlbC5jb25maWcuY2pzXCI6IFwiX2JhYmVsXCIsXG5cdFx0XCJidWlsZFwiOiBcIl9iYXplbFwiLFxuXHRcdFwiYnVpbGQuYmF6ZWxcIjogXCJfYmF6ZWxcIixcblx0XHRcIndvcmtzcGFjZVwiOiBcIl9iYXplbFwiLFxuXHRcdFwid29ya3NwYWNlLmJhemVsXCI6IFwiX2JhemVsXCIsXG5cdFx0XCJib3dlci5qc29uXCI6IFwiX2Jvd2VyXCIsXG5cdFx0XCJkb2NrZXItaGVhbHRoY2hlY2tcIjogXCJfZG9ja2VyXzJcIixcblx0XHRcImVzbGludC5jb25maWcuanNcIjogXCJfZXNsaW50XCIsXG5cdFx0XCJmaXJlYmFzZS5qc29uXCI6IFwiX2ZpcmViYXNlXCIsXG5cdFx0XCJnZWNrb2RyaXZlclwiOiBcIl9maXJlZm94XCIsXG5cdFx0XCJncnVudGZpbGUuanNcIjogXCJfZ3J1bnRcIixcblx0XHRcImdydW50ZmlsZS5iYWJlbC5qc1wiOiBcIl9ncnVudFwiLFxuXHRcdFwiZ3J1bnRmaWxlLmNvZmZlZVwiOiBcIl9ncnVudFwiLFxuXHRcdFwiZ3VscGZpbGVcIjogXCJfZ3VscFwiLFxuXHRcdFwiZ3VscGZpbGUuanNcIjogXCJfZ3VscFwiLFxuXHRcdFwiaW9uaWMuY29uZmlnLmpzb25cIjogXCJfaW9uaWNcIixcblx0XHRcImlvbmljLnByb2plY3RcIjogXCJfaW9uaWNcIixcblx0XHRcInBsYXRmb3JtaW8uaW5pXCI6IFwiX3BsYXRmb3JtaW9cIixcblx0XHRcInJvbGx1cC5jb25maWcuanNcIjogXCJfcm9sbHVwXCIsXG5cdFx0XCJzYXNzLWxpbnQueW1sXCI6IFwiX3Nhc3NcIixcblx0XHRcInN0eWxlbGludC5jb25maWcuanNcIjogXCJfc3R5bGVsaW50XCIsXG5cdFx0XCJzdHlsZWxpbnQuY29uZmlnLmNqc1wiOiBcIl9zdHlsZWxpbnRcIixcblx0XHRcInN0eWxlbGludC5jb25maWcubWpzXCI6IFwiX3N0eWxlbGludFwiLFxuXHRcdFwieWFybi5jbGVhblwiOiBcIl95YXJuXCIsXG5cdFx0XCJ5YXJuLmxvY2tcIjogXCJfeWFyblwiLFxuXHRcdFwid2VicGFjay5jb25maWcuanNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb25maWcuY2pzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29uZmlnLm1qc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbmZpZy50c1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbmZpZy5idWlsZC5qc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbmZpZy5idWlsZC5janNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb25maWcuYnVpbGQubWpzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29uZmlnLmJ1aWxkLnRzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29tbW9uLmpzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29tbW9uLmNqc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbW1vbi5tanNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb21tb24udHNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5kZXYuanNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5kZXYuY2pzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suZGV2Lm1qc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmRldi50c1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLnByb2QuanNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5wcm9kLmNqc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLnByb2QubWpzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2sucHJvZC50c1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJsaWNlbnNlXCI6IFwiX2xpY2Vuc2VcIixcblx0XHRcImxpY2VuY2VcIjogXCJfbGljZW5zZVwiLFxuXHRcdFwibGljZW5zZS50eHRcIjogXCJfbGljZW5zZVwiLFxuXHRcdFwibGljZW5jZS50eHRcIjogXCJfbGljZW5zZVwiLFxuXHRcdFwibGljZW5zZS5tZFwiOiBcIl9saWNlbnNlXCIsXG5cdFx0XCJsaWNlbmNlLm1kXCI6IFwiX2xpY2Vuc2VcIixcblx0XHRcImNvcHlpbmdcIjogXCJfbGljZW5zZVwiLFxuXHRcdFwiY29weWluZy50eHRcIjogXCJfbGljZW5zZVwiLFxuXHRcdFwiY29weWluZy5tZFwiOiBcIl9saWNlbnNlXCIsXG5cdFx0XCJjb21waWxpbmdcIjogXCJfbGljZW5zZV8xXCIsXG5cdFx0XCJjb21waWxpbmcudHh0XCI6IFwiX2xpY2Vuc2VfMVwiLFxuXHRcdFwiY29tcGlsaW5nLm1kXCI6IFwiX2xpY2Vuc2VfMVwiLFxuXHRcdFwiY29udHJpYnV0aW5nXCI6IFwiX2xpY2Vuc2VfMlwiLFxuXHRcdFwiY29udHJpYnV0aW5nLnR4dFwiOiBcIl9saWNlbnNlXzJcIixcblx0XHRcImNvbnRyaWJ1dGluZy5tZFwiOiBcIl9saWNlbnNlXzJcIixcblx0XHRcInFtYWtlZmlsZVwiOiBcIl9tYWtlZmlsZV8xXCIsXG5cdFx0XCJvbWFrZWZpbGVcIjogXCJfbWFrZWZpbGVfMlwiLFxuXHRcdFwiY21ha2VsaXN0cy50eHRcIjogXCJfbWFrZWZpbGVfM1wiLFxuXHRcdFwicHJvY2ZpbGVcIjogXCJfaGVyb2t1XCIsXG5cdFx0XCJ0b2RvXCI6IFwiX3RvZG9cIixcblx0XHRcInRvZG8udHh0XCI6IFwiX3RvZG9cIixcblx0XHRcInRvZG8ubWRcIjogXCJfdG9kb1wiLFxuXHRcdFwibnBtLWRlYnVnLmxvZ1wiOiBcIl9ucG1faWdub3JlZFwiXG5cdH0sXG5cdFwibGFuZ3VhZ2VJZHNcIjoge1xuXHRcdFwiYmF0XCI6IFwiX3dpbmRvd3NcIixcblx0XHRcImNsb2p1cmVcIjogXCJfY2xvanVyZVwiLFxuXHRcdFwiY29mZmVlc2NyaXB0XCI6IFwiX2NvZmZlZVwiLFxuXHRcdFwianNvbmNcIjogXCJfanNvblwiLFxuXHRcdFwianNvblwiOiBcIl9qc29uXCIsXG5cdFx0XCJjXCI6IFwiX2NcIixcblx0XHRcImNwcFwiOiBcIl9jcHBcIixcblx0XHRcImN1ZGEtY3BwXCI6IFwiX2N1XCIsXG5cdFx0XCJjc2hhcnBcIjogXCJfYy1zaGFycFwiLFxuXHRcdFwiY3NzXCI6IFwiX2Nzc1wiLFxuXHRcdFwiZGFydFwiOiBcIl9kYXJ0XCIsXG5cdFx0XCJkb2NrZXJmaWxlXCI6IFwiX2RvY2tlclwiLFxuXHRcdFwiaWdub3JlXCI6IFwiX2dpdFwiLFxuXHRcdFwiZnNoYXJwXCI6IFwiX2Ytc2hhcnBcIixcblx0XHRcImdpdC1jb21taXRcIjogXCJfZ2l0XCIsXG5cdFx0XCJnb1wiOiBcIl9nbzJcIixcblx0XHRcImdyb292eVwiOiBcIl9ncmFpbHNcIixcblx0XHRcImhhbmRsZWJhcnNcIjogXCJfbXVzdGFjaGVcIixcblx0XHRcImh0bWxcIjogXCJfaHRtbF8zXCIsXG5cdFx0XCJwcm9wZXJ0aWVzXCI6IFwiX2NvbmZpZ1wiLFxuXHRcdFwiamF2YVwiOiBcIl9qYXZhXCIsXG5cdFx0XCJqYXZhc2NyaXB0cmVhY3RcIjogXCJfcmVhY3RcIixcblx0XHRcImphdmFzY3JpcHRcIjogXCJfamF2YXNjcmlwdFwiLFxuXHRcdFwianVsaWFcIjogXCJfanVsaWFcIixcblx0XHRcInRleFwiOiBcIl90ZXhfMVwiLFxuXHRcdFwibGF0ZXhcIjogXCJfdGV4XCIsXG5cdFx0XCJsZXNzXCI6IFwiX2xlc3NcIixcblx0XHRcImx1YVwiOiBcIl9sdWFcIixcblx0XHRcIm1ha2VmaWxlXCI6IFwiX21ha2VmaWxlXCIsXG5cdFx0XCJtYXJrZG93blwiOiBcIl9tYXJrZG93blwiLFxuXHRcdFwib2JqZWN0aXZlLWNcIjogXCJfY18yXCIsXG5cdFx0XCJvYmplY3RpdmUtY3BwXCI6IFwiX2NwcF8yXCIsXG5cdFx0XCJwZXJsXCI6IFwiX3BlcmxcIixcblx0XHRcInBocFwiOiBcIl9waHBcIixcblx0XHRcInBvd2Vyc2hlbGxcIjogXCJfcG93ZXJzaGVsbFwiLFxuXHRcdFwiamFkZVwiOiBcIl9wdWdcIixcblx0XHRcInB5dGhvblwiOiBcIl9weXRob25cIixcblx0XHRcInJcIjogXCJfUlwiLFxuXHRcdFwicmF6b3JcIjogXCJfaHRtbFwiLFxuXHRcdFwicnVieVwiOiBcIl9ydWJ5XCIsXG5cdFx0XCJydXN0XCI6IFwiX3J1c3RcIixcblx0XHRcInNjc3NcIjogXCJfc2Fzc1wiLFxuXHRcdFwic2VhcmNoLXJlc3VsdFwiOiBcIl9jb2RlLXNlYXJjaFwiLFxuXHRcdFwic2hlbGxzY3JpcHRcIjogXCJfc2hlbGxcIixcblx0XHRcInNxbFwiOiBcIl9kYlwiLFxuXHRcdFwic3dpZnRcIjogXCJfc3dpZnRcIixcblx0XHRcInR5cGVzY3JpcHRcIjogXCJfdHlwZXNjcmlwdFwiLFxuXHRcdFwidHlwZXNjcmlwdHJlYWN0XCI6IFwiX3JlYWN0XCIsXG5cdFx0XCJ4bWxcIjogXCJfeG1sXCIsXG5cdFx0XCJkb2NrZXJjb21wb3NlXCI6IFwiX2RvY2tlcl8zXCIsXG5cdFx0XCJ5YW1sXCI6IFwiX3ltbFwiLFxuXHRcdFwiYXJnZG93blwiOiBcIl9hcmdkb3duXCIsXG5cdFx0XCJiaWNlcFwiOiBcIl9iaWNlcFwiLFxuXHRcdFwiZWxpeGlyXCI6IFwiX2VsaXhpclwiLFxuXHRcdFwiZWxtXCI6IFwiX2VsbVwiLFxuXHRcdFwiZXJiXCI6IFwiX2h0bWxfZXJiXCIsXG5cdFx0XCJnaXRodWItaXNzdWVzXCI6IFwiX2dpdGh1YlwiLFxuXHRcdFwiZ3JhZGxlXCI6IFwiX2dyYWRsZVwiLFxuXHRcdFwiZ29kb3RcIjogXCJfZ29kb3RcIixcblx0XHRcImhhbWxcIjogXCJfaGFtbFwiLFxuXHRcdFwiaGFza2VsbFwiOiBcIl9oYXNrZWxsXCIsXG5cdFx0XCJoYXhlXCI6IFwiX2hheGVcIixcblx0XHRcImppbmphXCI6IFwiX2ppbmphXCIsXG5cdFx0XCJrb3RsaW5cIjogXCJfa290bGluXCIsXG5cdFx0XCJtdXN0YWNoZVwiOiBcIl9tdXN0YWNoZVwiLFxuXHRcdFwibnVuanVja3NcIjogXCJfbnVuanVja3NcIixcblx0XHRcIm9jYW1sXCI6IFwiX29jYW1sXCIsXG5cdFx0XCJyZXNjcmlwdFwiOiBcIl9yZXNjcmlwdFwiLFxuXHRcdFwic2Fzc1wiOiBcIl9zYXNzXCIsXG5cdFx0XCJzdHlsdXNcIjogXCJfc3R5bHVzXCIsXG5cdFx0XCJ0ZXJyYWZvcm1cIjogXCJfdGVycmFmb3JtXCIsXG5cdFx0XCJ0b2RvXCI6IFwiX3RvZG9cIixcblx0XHRcInZhbGFcIjogXCJfdmFsYVwiLFxuXHRcdFwidnVlXCI6IFwiX3Z1ZVwiLFxuXHRcdFwianNvbmxcIjogXCJfanNvblwiLFxuXHRcdFwicG9zdGNzc1wiOiBcIl9jc3NcIixcblx0XHRcImRqYW5nby1odG1sXCI6IFwiX2h0bWxfM1wiLFxuXHRcdFwiYmxhZGVcIjogXCJfcGhwXCJcblx0fSxcblx0XCJsaWdodFwiOiB7XG5cdFx0XCJmaWxlXCI6IFwiX2RlZmF1bHRfbGlnaHRcIixcblx0XHRcImZpbGVFeHRlbnNpb25zXCI6IHtcblx0XHRcdFwiYnNsXCI6IFwiX2JzbF9saWdodFwiLFxuXHRcdFx0XCJtZG9cIjogXCJfbWRvX2xpZ2h0XCIsXG5cdFx0XHRcImNsc1wiOiBcIl9zYWxlc2ZvcmNlX2xpZ2h0XCIsXG5cdFx0XHRcImFwZXhcIjogXCJfc2FsZXNmb3JjZV9saWdodFwiLFxuXHRcdFx0XCJhc21cIjogXCJfYXNtX2xpZ2h0XCIsXG5cdFx0XHRcInNcIjogXCJfYXNtX2xpZ2h0XCIsXG5cdFx0XHRcImJpY2VwXCI6IFwiX2JpY2VwX2xpZ2h0XCIsXG5cdFx0XHRcImJ6bFwiOiBcIl9iYXplbF9saWdodFwiLFxuXHRcdFx0XCJiYXplbFwiOiBcIl9iYXplbF9saWdodFwiLFxuXHRcdFx0XCJidWlsZFwiOiBcIl9iYXplbF9saWdodFwiLFxuXHRcdFx0XCJ3b3Jrc3BhY2VcIjogXCJfYmF6ZWxfbGlnaHRcIixcblx0XHRcdFwiYmF6ZWxpZ25vcmVcIjogXCJfYmF6ZWxfbGlnaHRcIixcblx0XHRcdFwiYmF6ZWx2ZXJzaW9uXCI6IFwiX2JhemVsX2xpZ2h0XCIsXG5cdFx0XHRcImhcIjogXCJfY18xX2xpZ2h0XCIsXG5cdFx0XHRcImFzcHhcIjogXCJfaHRtbF9saWdodFwiLFxuXHRcdFx0XCJhc2N4XCI6IFwiX2h0bWxfMV9saWdodFwiLFxuXHRcdFx0XCJhc2F4XCI6IFwiX2h0bWxfMl9saWdodFwiLFxuXHRcdFx0XCJtYXN0ZXJcIjogXCJfaHRtbF8yX2xpZ2h0XCIsXG5cdFx0XHRcImhoXCI6IFwiX2NwcF8xX2xpZ2h0XCIsXG5cdFx0XHRcImhwcFwiOiBcIl9jcHBfMV9saWdodFwiLFxuXHRcdFx0XCJoeHhcIjogXCJfY3BwXzFfbGlnaHRcIixcblx0XHRcdFwiaCsrXCI6IFwiX2NwcF8xX2xpZ2h0XCIsXG5cdFx0XHRcImVkblwiOiBcIl9jbG9qdXJlXzFfbGlnaHRcIixcblx0XHRcdFwiY2ZjXCI6IFwiX2NvbGRmdXNpb25fbGlnaHRcIixcblx0XHRcdFwiY2ZtXCI6IFwiX2NvbGRmdXNpb25fbGlnaHRcIixcblx0XHRcdFwibGl0Y29mZmVlXCI6IFwiX2NvZmZlZV9saWdodFwiLFxuXHRcdFx0XCJjb25maWdcIjogXCJfY29uZmlnX2xpZ2h0XCIsXG5cdFx0XHRcImNyXCI6IFwiX2NyeXN0YWxfbGlnaHRcIixcblx0XHRcdFwiZWNyXCI6IFwiX2NyeXN0YWxfZW1iZWRkZWRfbGlnaHRcIixcblx0XHRcdFwic2xhbmdcIjogXCJfY3J5c3RhbF9lbWJlZGRlZF9saWdodFwiLFxuXHRcdFx0XCJjc29uXCI6IFwiX2pzb25fbGlnaHRcIixcblx0XHRcdFwiY3NzLm1hcFwiOiBcIl9jc3NfbGlnaHRcIixcblx0XHRcdFwic3NzXCI6IFwiX2Nzc19saWdodFwiLFxuXHRcdFx0XCJjc3ZcIjogXCJfY3N2X2xpZ2h0XCIsXG5cdFx0XHRcInhsc1wiOiBcIl94bHNfbGlnaHRcIixcblx0XHRcdFwieGxzeFwiOiBcIl94bHNfbGlnaHRcIixcblx0XHRcdFwiY3VoXCI6IFwiX2N1XzFfbGlnaHRcIixcblx0XHRcdFwiaHVcIjogXCJfY3VfMV9saWdodFwiLFxuXHRcdFx0XCJjYWtlXCI6IFwiX2Nha2VfbGlnaHRcIixcblx0XHRcdFwiY3RwXCI6IFwiX2Nha2VfcGhwX2xpZ2h0XCIsXG5cdFx0XHRcImRcIjogXCJfZF9saWdodFwiLFxuXHRcdFx0XCJkb2NcIjogXCJfd29yZF9saWdodFwiLFxuXHRcdFx0XCJkb2N4XCI6IFwiX3dvcmRfbGlnaHRcIixcblx0XHRcdFwiZWpzXCI6IFwiX2Vqc19saWdodFwiLFxuXHRcdFx0XCJleFwiOiBcIl9lbGl4aXJfbGlnaHRcIixcblx0XHRcdFwiZXhzXCI6IFwiX2VsaXhpcl9zY3JpcHRfbGlnaHRcIixcblx0XHRcdFwiZWxtXCI6IFwiX2VsbV9saWdodFwiLFxuXHRcdFx0XCJpY29cIjogXCJfZmF2aWNvbl9saWdodFwiLFxuXHRcdFx0XCJnaXRjb25maWdcIjogXCJfZ2l0X2xpZ2h0XCIsXG5cdFx0XHRcImdpdGtlZXBcIjogXCJfZ2l0X2xpZ2h0XCIsXG5cdFx0XHRcImdpdGF0dHJpYnV0ZXNcIjogXCJfZ2l0X2xpZ2h0XCIsXG5cdFx0XHRcImdpdG1vZHVsZXNcIjogXCJfZ2l0X2xpZ2h0XCIsXG5cdFx0XHRcInNsaWRlXCI6IFwiX2dvX2xpZ2h0XCIsXG5cdFx0XHRcImFydGljbGVcIjogXCJfZ29fbGlnaHRcIixcblx0XHRcdFwiZ2RcIjogXCJfZ29kb3RfbGlnaHRcIixcblx0XHRcdFwiZ29kb3RcIjogXCJfZ29kb3RfMV9saWdodFwiLFxuXHRcdFx0XCJ0cmVzXCI6IFwiX2dvZG90XzJfbGlnaHRcIixcblx0XHRcdFwidHNjblwiOiBcIl9nb2RvdF8zX2xpZ2h0XCIsXG5cdFx0XHRcImdyYWRsZVwiOiBcIl9ncmFkbGVfbGlnaHRcIixcblx0XHRcdFwiZ3NwXCI6IFwiX2dyYWlsc19saWdodFwiLFxuXHRcdFx0XCJncWxcIjogXCJfZ3JhcGhxbF9saWdodFwiLFxuXHRcdFx0XCJncmFwaHFsXCI6IFwiX2dyYXBocWxfbGlnaHRcIixcblx0XHRcdFwiZ3JhcGhxbHNcIjogXCJfZ3JhcGhxbF9saWdodFwiLFxuXHRcdFx0XCJoYWNrXCI6IFwiX2hhY2tsYW5nX2xpZ2h0XCIsXG5cdFx0XHRcImhhbWxcIjogXCJfaGFtbF9saWdodFwiLFxuXHRcdFx0XCJoc1wiOiBcIl9oYXNrZWxsX2xpZ2h0XCIsXG5cdFx0XHRcImxoc1wiOiBcIl9oYXNrZWxsX2xpZ2h0XCIsXG5cdFx0XHRcImh4XCI6IFwiX2hheGVfbGlnaHRcIixcblx0XHRcdFwiaHhzXCI6IFwiX2hheGVfMV9saWdodFwiLFxuXHRcdFx0XCJoeHBcIjogXCJfaGF4ZV8yX2xpZ2h0XCIsXG5cdFx0XHRcImh4bWxcIjogXCJfaGF4ZV8zX2xpZ2h0XCIsXG5cdFx0XHRcImphZGVcIjogXCJfamFkZV9saWdodFwiLFxuXHRcdFx0XCJjbGFzc1wiOiBcIl9qYXZhXzFfbGlnaHRcIixcblx0XHRcdFwiY2xhc3NwYXRoXCI6IFwiX2phdmFfbGlnaHRcIixcblx0XHRcdFwianMubWFwXCI6IFwiX2phdmFzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwiY2pzLm1hcFwiOiBcIl9qYXZhc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcIm1qcy5tYXBcIjogXCJfamF2YXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJzcGVjLmpzXCI6IFwiX2phdmFzY3JpcHRfMV9saWdodFwiLFxuXHRcdFx0XCJzcGVjLmNqc1wiOiBcIl9qYXZhc2NyaXB0XzFfbGlnaHRcIixcblx0XHRcdFwic3BlYy5tanNcIjogXCJfamF2YXNjcmlwdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInRlc3QuanNcIjogXCJfamF2YXNjcmlwdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInRlc3QuY2pzXCI6IFwiX2phdmFzY3JpcHRfMV9saWdodFwiLFxuXHRcdFx0XCJ0ZXN0Lm1qc1wiOiBcIl9qYXZhc2NyaXB0XzFfbGlnaHRcIixcblx0XHRcdFwiZXNcIjogXCJfamF2YXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJlczVcIjogXCJfamF2YXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJlczdcIjogXCJfamF2YXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJqaW5qYVwiOiBcIl9qaW5qYV9saWdodFwiLFxuXHRcdFx0XCJqaW5qYTJcIjogXCJfamluamFfbGlnaHRcIixcblx0XHRcdFwia3RcIjogXCJfa290bGluX2xpZ2h0XCIsXG5cdFx0XHRcImt0c1wiOiBcIl9rb3RsaW5fbGlnaHRcIixcblx0XHRcdFwibGlxdWlkXCI6IFwiX2xpcXVpZF9saWdodFwiLFxuXHRcdFx0XCJsc1wiOiBcIl9saXZlc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcImFyZ2Rvd25cIjogXCJfYXJnZG93bl9saWdodFwiLFxuXHRcdFx0XCJhZFwiOiBcIl9hcmdkb3duX2xpZ2h0XCIsXG5cdFx0XHRcIm11c3RhY2hlXCI6IFwiX211c3RhY2hlX2xpZ2h0XCIsXG5cdFx0XHRcInN0YWNoZVwiOiBcIl9tdXN0YWNoZV9saWdodFwiLFxuXHRcdFx0XCJuaW1cIjogXCJfbmltX2xpZ2h0XCIsXG5cdFx0XHRcIm5pbXNcIjogXCJfbmltX2xpZ2h0XCIsXG5cdFx0XHRcImdpdGh1Yi1pc3N1ZXNcIjogXCJfZ2l0aHViX2xpZ2h0XCIsXG5cdFx0XHRcImlweW5iXCI6IFwiX25vdGVib29rX2xpZ2h0XCIsXG5cdFx0XHRcIm5qa1wiOiBcIl9udW5qdWNrc19saWdodFwiLFxuXHRcdFx0XCJudW5qdWNrc1wiOiBcIl9udW5qdWNrc19saWdodFwiLFxuXHRcdFx0XCJudW5qc1wiOiBcIl9udW5qdWNrc19saWdodFwiLFxuXHRcdFx0XCJudW5qXCI6IFwiX251bmp1Y2tzX2xpZ2h0XCIsXG5cdFx0XHRcIm5qc1wiOiBcIl9udW5qdWNrc19saWdodFwiLFxuXHRcdFx0XCJualwiOiBcIl9udW5qdWNrc19saWdodFwiLFxuXHRcdFx0XCJucG0tZGVidWcubG9nXCI6IFwiX25wbV9saWdodFwiLFxuXHRcdFx0XCJucG1pZ25vcmVcIjogXCJfbnBtXzFfbGlnaHRcIixcblx0XHRcdFwibnBtcmNcIjogXCJfbnBtXzFfbGlnaHRcIixcblx0XHRcdFwibWxcIjogXCJfb2NhbWxfbGlnaHRcIixcblx0XHRcdFwibWxpXCI6IFwiX29jYW1sX2xpZ2h0XCIsXG5cdFx0XHRcImNteFwiOiBcIl9vY2FtbF9saWdodFwiLFxuXHRcdFx0XCJjbXhhXCI6IFwiX29jYW1sX2xpZ2h0XCIsXG5cdFx0XHRcIm9kYXRhXCI6IFwiX29kYXRhX2xpZ2h0XCIsXG5cdFx0XHRcInBocC5pbmNcIjogXCJfcGhwX2xpZ2h0XCIsXG5cdFx0XHRcInBpcGVsaW5lXCI6IFwiX3BpcGVsaW5lX2xpZ2h0XCIsXG5cdFx0XHRcInBkZGxcIjogXCJfcGRkbF9saWdodFwiLFxuXHRcdFx0XCJwbGFuXCI6IFwiX3BsYW5fbGlnaHRcIixcblx0XHRcdFwiaGFwcGVuaW5nc1wiOiBcIl9oYXBwZW5pbmdzX2xpZ2h0XCIsXG5cdFx0XHRcInByaXNtYVwiOiBcIl9wcmlzbWFfbGlnaHRcIixcblx0XHRcdFwicHBcIjogXCJfcHVwcGV0X2xpZ2h0XCIsXG5cdFx0XHRcImVwcFwiOiBcIl9wdXBwZXRfbGlnaHRcIixcblx0XHRcdFwicHVyc1wiOiBcIl9wdXJlc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcInNwZWMuanN4XCI6IFwiX3JlYWN0XzFfbGlnaHRcIixcblx0XHRcdFwidGVzdC5qc3hcIjogXCJfcmVhY3RfMV9saWdodFwiLFxuXHRcdFx0XCJjanN4XCI6IFwiX3JlYWN0X2xpZ2h0XCIsXG5cdFx0XHRcInNwZWMudHN4XCI6IFwiX3JlYWN0XzFfbGlnaHRcIixcblx0XHRcdFwidGVzdC50c3hcIjogXCJfcmVhY3RfMV9saWdodFwiLFxuXHRcdFx0XCJyZVwiOiBcIl9yZWFzb25tbF9saWdodFwiLFxuXHRcdFx0XCJyZXNcIjogXCJfcmVzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwicmVzaVwiOiBcIl9yZXNjcmlwdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInJcIjogXCJfUl9saWdodFwiLFxuXHRcdFx0XCJybWRcIjogXCJfUl9saWdodFwiLFxuXHRcdFx0XCJlcmJcIjogXCJfaHRtbF9lcmJfbGlnaHRcIixcblx0XHRcdFwiZXJiLmh0bWxcIjogXCJfaHRtbF9lcmJfbGlnaHRcIixcblx0XHRcdFwiaHRtbC5lcmJcIjogXCJfaHRtbF9lcmJfbGlnaHRcIixcblx0XHRcdFwic2Fzc1wiOiBcIl9zYXNzX2xpZ2h0XCIsXG5cdFx0XHRcInNwcmluZ2JlYW5zXCI6IFwiX3NwcmluZ19saWdodFwiLFxuXHRcdFx0XCJzbGltXCI6IFwiX3NsaW1fbGlnaHRcIixcblx0XHRcdFwic21hcnR5LnRwbFwiOiBcIl9zbWFydHlfbGlnaHRcIixcblx0XHRcdFwidHBsXCI6IFwiX3NtYXJ0eV9saWdodFwiLFxuXHRcdFx0XCJzYnRcIjogXCJfc2J0X2xpZ2h0XCIsXG5cdFx0XHRcInNjYWxhXCI6IFwiX3NjYWxhX2xpZ2h0XCIsXG5cdFx0XHRcInNvbFwiOiBcIl9ldGhlcmV1bV9saWdodFwiLFxuXHRcdFx0XCJzdHlsXCI6IFwiX3N0eWx1c19saWdodFwiLFxuXHRcdFx0XCJzdmVsdGVcIjogXCJfc3ZlbHRlX2xpZ2h0XCIsXG5cdFx0XHRcInNvcWxcIjogXCJfZGJfMV9saWdodFwiLFxuXHRcdFx0XCJ0ZlwiOiBcIl90ZXJyYWZvcm1fbGlnaHRcIixcblx0XHRcdFwidGYuanNvblwiOiBcIl90ZXJyYWZvcm1fbGlnaHRcIixcblx0XHRcdFwidGZ2YXJzXCI6IFwiX3RlcnJhZm9ybV9saWdodFwiLFxuXHRcdFx0XCJ0ZnZhcnMuanNvblwiOiBcIl90ZXJyYWZvcm1fbGlnaHRcIixcblx0XHRcdFwiZHR4XCI6IFwiX3RleF8yX2xpZ2h0XCIsXG5cdFx0XHRcImluc1wiOiBcIl90ZXhfM19saWdodFwiLFxuXHRcdFx0XCJ0b21sXCI6IFwiX2NvbmZpZ19saWdodFwiLFxuXHRcdFx0XCJ0d2lnXCI6IFwiX3R3aWdfbGlnaHRcIixcblx0XHRcdFwic3BlYy50c1wiOiBcIl90eXBlc2NyaXB0XzFfbGlnaHRcIixcblx0XHRcdFwidGVzdC50c1wiOiBcIl90eXBlc2NyaXB0XzFfbGlnaHRcIixcblx0XHRcdFwidmFsYVwiOiBcIl92YWxhX2xpZ2h0XCIsXG5cdFx0XHRcInZhcGlcIjogXCJfdmFsYV9saWdodFwiLFxuXHRcdFx0XCJjb21wb25lbnRcIjogXCJfaHRtbF8zX2xpZ2h0XCIsXG5cdFx0XHRcInZ1ZVwiOiBcIl92dWVfbGlnaHRcIixcblx0XHRcdFwid2FzbVwiOiBcIl93YXNtX2xpZ2h0XCIsXG5cdFx0XHRcIndhdFwiOiBcIl93YXRfbGlnaHRcIixcblx0XHRcdFwicHJvXCI6IFwiX3Byb2xvZ19saWdodFwiLFxuXHRcdFx0XCJ6aWdcIjogXCJfemlnX2xpZ2h0XCIsXG5cdFx0XHRcImphclwiOiBcIl96aXBfbGlnaHRcIixcblx0XHRcdFwiemlwXCI6IFwiX3ppcF8xX2xpZ2h0XCIsXG5cdFx0XHRcIndndFwiOiBcIl93Z3RfbGlnaHRcIixcblx0XHRcdFwiYWlcIjogXCJfaWxsdXN0cmF0b3JfbGlnaHRcIixcblx0XHRcdFwicHNkXCI6IFwiX3Bob3Rvc2hvcF9saWdodFwiLFxuXHRcdFx0XCJwZGZcIjogXCJfcGRmX2xpZ2h0XCIsXG5cdFx0XHRcImVvdFwiOiBcIl9mb250X2xpZ2h0XCIsXG5cdFx0XHRcInR0ZlwiOiBcIl9mb250X2xpZ2h0XCIsXG5cdFx0XHRcIndvZmZcIjogXCJfZm9udF9saWdodFwiLFxuXHRcdFx0XCJ3b2ZmMlwiOiBcIl9mb250X2xpZ2h0XCIsXG5cdFx0XHRcIm90ZlwiOiBcIl9mb250X2xpZ2h0XCIsXG5cdFx0XHRcImF2aWZcIjogXCJfaW1hZ2VfbGlnaHRcIixcblx0XHRcdFwiZ2lmXCI6IFwiX2ltYWdlX2xpZ2h0XCIsXG5cdFx0XHRcImpwZ1wiOiBcIl9pbWFnZV9saWdodFwiLFxuXHRcdFx0XCJqcGVnXCI6IFwiX2ltYWdlX2xpZ2h0XCIsXG5cdFx0XHRcInBuZ1wiOiBcIl9pbWFnZV9saWdodFwiLFxuXHRcdFx0XCJweG1cIjogXCJfaW1hZ2VfbGlnaHRcIixcblx0XHRcdFwic3ZnXCI6IFwiX3N2Z19saWdodFwiLFxuXHRcdFx0XCJzdmd4XCI6IFwiX2ltYWdlX2xpZ2h0XCIsXG5cdFx0XHRcInRpZmZcIjogXCJfaW1hZ2VfbGlnaHRcIixcblx0XHRcdFwid2VicFwiOiBcIl9pbWFnZV9saWdodFwiLFxuXHRcdFx0XCJzdWJsaW1lLXByb2plY3RcIjogXCJfc3VibGltZV9saWdodFwiLFxuXHRcdFx0XCJzdWJsaW1lLXdvcmtzcGFjZVwiOiBcIl9zdWJsaW1lX2xpZ2h0XCIsXG5cdFx0XHRcIm1vdlwiOiBcIl92aWRlb19saWdodFwiLFxuXHRcdFx0XCJvZ3ZcIjogXCJfdmlkZW9fbGlnaHRcIixcblx0XHRcdFwid2VibVwiOiBcIl92aWRlb19saWdodFwiLFxuXHRcdFx0XCJhdmlcIjogXCJfdmlkZW9fbGlnaHRcIixcblx0XHRcdFwibXBnXCI6IFwiX3ZpZGVvX2xpZ2h0XCIsXG5cdFx0XHRcIm1wNFwiOiBcIl92aWRlb19saWdodFwiLFxuXHRcdFx0XCJtcDNcIjogXCJfYXVkaW9fbGlnaHRcIixcblx0XHRcdFwib2dnXCI6IFwiX2F1ZGlvX2xpZ2h0XCIsXG5cdFx0XHRcIndhdlwiOiBcIl9hdWRpb19saWdodFwiLFxuXHRcdFx0XCJmbGFjXCI6IFwiX2F1ZGlvX2xpZ2h0XCIsXG5cdFx0XHRcIjNkc1wiOiBcIl9zdmdfMV9saWdodFwiLFxuXHRcdFx0XCIzZG1cIjogXCJfc3ZnXzFfbGlnaHRcIixcblx0XHRcdFwic3RsXCI6IFwiX3N2Z18xX2xpZ2h0XCIsXG5cdFx0XHRcIm9ialwiOiBcIl9zdmdfMV9saWdodFwiLFxuXHRcdFx0XCJkYWVcIjogXCJfc3ZnXzFfbGlnaHRcIixcblx0XHRcdFwiYmFiZWxyY1wiOiBcIl9iYWJlbF9saWdodFwiLFxuXHRcdFx0XCJiYWJlbHJjLmpzXCI6IFwiX2JhYmVsX2xpZ2h0XCIsXG5cdFx0XHRcImJhYmVscmMuY2pzXCI6IFwiX2JhYmVsX2xpZ2h0XCIsXG5cdFx0XHRcImJhemVscmNcIjogXCJfYmF6ZWxfMV9saWdodFwiLFxuXHRcdFx0XCJib3dlcnJjXCI6IFwiX2Jvd2VyX2xpZ2h0XCIsXG5cdFx0XHRcImRvY2tlcmlnbm9yZVwiOiBcIl9kb2NrZXJfMV9saWdodFwiLFxuXHRcdFx0XCJjb2RlY2xpbWF0ZS55bWxcIjogXCJfY29kZS1jbGltYXRlX2xpZ2h0XCIsXG5cdFx0XHRcImVzbGludHJjXCI6IFwiX2VzbGludF9saWdodFwiLFxuXHRcdFx0XCJlc2xpbnRyYy5qc1wiOiBcIl9lc2xpbnRfbGlnaHRcIixcblx0XHRcdFwiZXNsaW50cmMuY2pzXCI6IFwiX2VzbGludF9saWdodFwiLFxuXHRcdFx0XCJlc2xpbnRyYy55YW1sXCI6IFwiX2VzbGludF9saWdodFwiLFxuXHRcdFx0XCJlc2xpbnRyYy55bWxcIjogXCJfZXNsaW50X2xpZ2h0XCIsXG5cdFx0XHRcImVzbGludHJjLmpzb25cIjogXCJfZXNsaW50X2xpZ2h0XCIsXG5cdFx0XHRcImVzbGludGlnbm9yZVwiOiBcIl9lc2xpbnRfMV9saWdodFwiLFxuXHRcdFx0XCJmaXJlYmFzZXJjXCI6IFwiX2ZpcmViYXNlX2xpZ2h0XCIsXG5cdFx0XHRcImdpdGxhYi1jaS55bWxcIjogXCJfZ2l0bGFiX2xpZ2h0XCIsXG5cdFx0XHRcImpzaGludHJjXCI6IFwiX2phdmFzY3JpcHRfMl9saWdodFwiLFxuXHRcdFx0XCJqc2NzcmNcIjogXCJfamF2YXNjcmlwdF8yX2xpZ2h0XCIsXG5cdFx0XHRcInN0eWxlbGludHJjXCI6IFwiX3N0eWxlbGludF9saWdodFwiLFxuXHRcdFx0XCJzdHlsZWxpbnRyYy5qc29uXCI6IFwiX3N0eWxlbGludF9saWdodFwiLFxuXHRcdFx0XCJzdHlsZWxpbnRyYy55YW1sXCI6IFwiX3N0eWxlbGludF9saWdodFwiLFxuXHRcdFx0XCJzdHlsZWxpbnRyYy55bWxcIjogXCJfc3R5bGVsaW50X2xpZ2h0XCIsXG5cdFx0XHRcInN0eWxlbGludHJjLmpzXCI6IFwiX3N0eWxlbGludF9saWdodFwiLFxuXHRcdFx0XCJzdHlsZWxpbnRpZ25vcmVcIjogXCJfc3R5bGVsaW50XzFfbGlnaHRcIixcblx0XHRcdFwiZGlyZW52XCI6IFwiX2NvbmZpZ19saWdodFwiLFxuXHRcdFx0XCJlbnZcIjogXCJfY29uZmlnX2xpZ2h0XCIsXG5cdFx0XHRcInN0YXRpY1wiOiBcIl9jb25maWdfbGlnaHRcIixcblx0XHRcdFwic2x1Z2lnbm9yZVwiOiBcIl9jb25maWdfbGlnaHRcIixcblx0XHRcdFwidG1wXCI6IFwiX2Nsb2NrXzFfbGlnaHRcIixcblx0XHRcdFwiaHRhY2Nlc3NcIjogXCJfY29uZmlnX2xpZ2h0XCIsXG5cdFx0XHRcImtleVwiOiBcIl9sb2NrX2xpZ2h0XCIsXG5cdFx0XHRcImNlcnRcIjogXCJfbG9ja19saWdodFwiLFxuXHRcdFx0XCJjZXJcIjogXCJfbG9ja19saWdodFwiLFxuXHRcdFx0XCJjcnRcIjogXCJfbG9ja19saWdodFwiLFxuXHRcdFx0XCJwZW1cIjogXCJfbG9ja19saWdodFwiLFxuXHRcdFx0XCJkc19zdG9yZVwiOiBcIl9pZ25vcmVkX2xpZ2h0XCJcblx0XHR9LFxuXHRcdFwibGFuZ3VhZ2VJZHNcIjoge1xuXHRcdFx0XCJiYXRcIjogXCJfd2luZG93c19saWdodFwiLFxuXHRcdFx0XCJjbG9qdXJlXCI6IFwiX2Nsb2p1cmVfbGlnaHRcIixcblx0XHRcdFwiY29mZmVlc2NyaXB0XCI6IFwiX2NvZmZlZV9saWdodFwiLFxuXHRcdFx0XCJqc29uY1wiOiBcIl9qc29uX2xpZ2h0XCIsXG5cdFx0XHRcImpzb25cIjogXCJfanNvbl9saWdodFwiLFxuXHRcdFx0XCJjXCI6IFwiX2NfbGlnaHRcIixcblx0XHRcdFwiY3BwXCI6IFwiX2NwcF9saWdodFwiLFxuXHRcdFx0XCJjdWRhLWNwcFwiOiBcIl9jdV9saWdodFwiLFxuXHRcdFx0XCJjc2hhcnBcIjogXCJfYy1zaGFycF9saWdodFwiLFxuXHRcdFx0XCJjc3NcIjogXCJfY3NzX2xpZ2h0XCIsXG5cdFx0XHRcImRhcnRcIjogXCJfZGFydF9saWdodFwiLFxuXHRcdFx0XCJkb2NrZXJmaWxlXCI6IFwiX2RvY2tlcl9saWdodFwiLFxuXHRcdFx0XCJpZ25vcmVcIjogXCJfZ2l0X2xpZ2h0XCIsXG5cdFx0XHRcImZzaGFycFwiOiBcIl9mLXNoYXJwX2xpZ2h0XCIsXG5cdFx0XHRcImdpdC1jb21taXRcIjogXCJfZ2l0X2xpZ2h0XCIsXG5cdFx0XHRcImdvXCI6IFwiX2dvMl9saWdodFwiLFxuXHRcdFx0XCJncm9vdnlcIjogXCJfZ3JhaWxzX2xpZ2h0XCIsXG5cdFx0XHRcImhhbmRsZWJhcnNcIjogXCJfbXVzdGFjaGVfbGlnaHRcIixcblx0XHRcdFwiaHRtbFwiOiBcIl9odG1sXzNfbGlnaHRcIixcblx0XHRcdFwicHJvcGVydGllc1wiOiBcIl9jb25maWdfbGlnaHRcIixcblx0XHRcdFwiamF2YVwiOiBcIl9qYXZhX2xpZ2h0XCIsXG5cdFx0XHRcImphdmFzY3JpcHRyZWFjdFwiOiBcIl9yZWFjdF9saWdodFwiLFxuXHRcdFx0XCJqYXZhc2NyaXB0XCI6IFwiX2phdmFzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwianVsaWFcIjogXCJfanVsaWFfbGlnaHRcIixcblx0XHRcdFwidGV4XCI6IFwiX3RleF8xX2xpZ2h0XCIsXG5cdFx0XHRcImxhdGV4XCI6IFwiX3RleF9saWdodFwiLFxuXHRcdFx0XCJsZXNzXCI6IFwiX2xlc3NfbGlnaHRcIixcblx0XHRcdFwibHVhXCI6IFwiX2x1YV9saWdodFwiLFxuXHRcdFx0XCJtYWtlZmlsZVwiOiBcIl9tYWtlZmlsZV9saWdodFwiLFxuXHRcdFx0XCJtYXJrZG93blwiOiBcIl9tYXJrZG93bl9saWdodFwiLFxuXHRcdFx0XCJvYmplY3RpdmUtY1wiOiBcIl9jXzJfbGlnaHRcIixcblx0XHRcdFwib2JqZWN0aXZlLWNwcFwiOiBcIl9jcHBfMl9saWdodFwiLFxuXHRcdFx0XCJwZXJsXCI6IFwiX3BlcmxfbGlnaHRcIixcblx0XHRcdFwicGhwXCI6IFwiX3BocF9saWdodFwiLFxuXHRcdFx0XCJwb3dlcnNoZWxsXCI6IFwiX3Bvd2Vyc2hlbGxfbGlnaHRcIixcblx0XHRcdFwiamFkZVwiOiBcIl9wdWdfbGlnaHRcIixcblx0XHRcdFwicHl0aG9uXCI6IFwiX3B5dGhvbl9saWdodFwiLFxuXHRcdFx0XCJyXCI6IFwiX1JfbGlnaHRcIixcblx0XHRcdFwicmF6b3JcIjogXCJfaHRtbF9saWdodFwiLFxuXHRcdFx0XCJydWJ5XCI6IFwiX3J1YnlfbGlnaHRcIixcblx0XHRcdFwicnVzdFwiOiBcIl9ydXN0X2xpZ2h0XCIsXG5cdFx0XHRcInNjc3NcIjogXCJfc2Fzc19saWdodFwiLFxuXHRcdFx0XCJzZWFyY2gtcmVzdWx0XCI6IFwiX2NvZGUtc2VhcmNoX2xpZ2h0XCIsXG5cdFx0XHRcInNoZWxsc2NyaXB0XCI6IFwiX3NoZWxsX2xpZ2h0XCIsXG5cdFx0XHRcInNxbFwiOiBcIl9kYl9saWdodFwiLFxuXHRcdFx0XCJzd2lmdFwiOiBcIl9zd2lmdF9saWdodFwiLFxuXHRcdFx0XCJ0eXBlc2NyaXB0XCI6IFwiX3R5cGVzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwidHlwZXNjcmlwdHJlYWN0XCI6IFwiX3JlYWN0X2xpZ2h0XCIsXG5cdFx0XHRcInhtbFwiOiBcIl94bWxfbGlnaHRcIixcblx0XHRcdFwiZG9ja2VyY29tcG9zZVwiOiBcIl9kb2NrZXJfM19saWdodFwiLFxuXHRcdFx0XCJ5YW1sXCI6IFwiX3ltbF9saWdodFwiLFxuXHRcdFx0XCJhcmdkb3duXCI6IFwiX2FyZ2Rvd25fbGlnaHRcIixcblx0XHRcdFwiYmljZXBcIjogXCJfYmljZXBfbGlnaHRcIixcblx0XHRcdFwiZWxpeGlyXCI6IFwiX2VsaXhpcl9saWdodFwiLFxuXHRcdFx0XCJlbG1cIjogXCJfZWxtX2xpZ2h0XCIsXG5cdFx0XHRcImVyYlwiOiBcIl9odG1sX2VyYl9saWdodFwiLFxuXHRcdFx0XCJnaXRodWItaXNzdWVzXCI6IFwiX2dpdGh1Yl9saWdodFwiLFxuXHRcdFx0XCJncmFkbGVcIjogXCJfZ3JhZGxlX2xpZ2h0XCIsXG5cdFx0XHRcImdvZG90XCI6IFwiX2dvZG90X2xpZ2h0XCIsXG5cdFx0XHRcImhhbWxcIjogXCJfaGFtbF9saWdodFwiLFxuXHRcdFx0XCJoYXNrZWxsXCI6IFwiX2hhc2tlbGxfbGlnaHRcIixcblx0XHRcdFwiaGF4ZVwiOiBcIl9oYXhlX2xpZ2h0XCIsXG5cdFx0XHRcImppbmphXCI6IFwiX2ppbmphX2xpZ2h0XCIsXG5cdFx0XHRcImtvdGxpblwiOiBcIl9rb3RsaW5fbGlnaHRcIixcblx0XHRcdFwibXVzdGFjaGVcIjogXCJfbXVzdGFjaGVfbGlnaHRcIixcblx0XHRcdFwibnVuanVja3NcIjogXCJfbnVuanVja3NfbGlnaHRcIixcblx0XHRcdFwib2NhbWxcIjogXCJfb2NhbWxfbGlnaHRcIixcblx0XHRcdFwicmVzY3JpcHRcIjogXCJfcmVzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwic2Fzc1wiOiBcIl9zYXNzX2xpZ2h0XCIsXG5cdFx0XHRcInN0eWx1c1wiOiBcIl9zdHlsdXNfbGlnaHRcIixcblx0XHRcdFwidGVycmFmb3JtXCI6IFwiX3RlcnJhZm9ybV9saWdodFwiLFxuXHRcdFx0XCJ2YWxhXCI6IFwiX3ZhbGFfbGlnaHRcIixcblx0XHRcdFwidnVlXCI6IFwiX3Z1ZV9saWdodFwiLFxuXHRcdFx0XCJqc29ubFwiOiBcIl9qc29uX2xpZ2h0XCIsXG5cdFx0XHRcInBvc3Rjc3NcIjogXCJfY3NzX2xpZ2h0XCIsXG5cdFx0XHRcImRqYW5nby1odG1sXCI6IFwiX2h0bWxfM19saWdodFwiLFxuXHRcdFx0XCJibGFkZVwiOiBcIl9waHBfbGlnaHRcIlxuXHRcdH0sXG5cdFx0XCJmaWxlTmFtZXNcIjoge1xuXHRcdFx0XCJtaXhcIjogXCJfaGV4X2xpZ2h0XCIsXG5cdFx0XHRcImthcm1hLmNvbmYuanNcIjogXCJfa2FybWFfbGlnaHRcIixcblx0XHRcdFwia2FybWEuY29uZi5janNcIjogXCJfa2FybWFfbGlnaHRcIixcblx0XHRcdFwia2FybWEuY29uZi5tanNcIjogXCJfa2FybWFfbGlnaHRcIixcblx0XHRcdFwia2FybWEuY29uZi5jb2ZmZWVcIjogXCJfa2FybWFfbGlnaHRcIixcblx0XHRcdFwicmVhZG1lLm1kXCI6IFwiX2luZm9fbGlnaHRcIixcblx0XHRcdFwicmVhZG1lLnR4dFwiOiBcIl9pbmZvX2xpZ2h0XCIsXG5cdFx0XHRcInJlYWRtZVwiOiBcIl9pbmZvX2xpZ2h0XCIsXG5cdFx0XHRcImNoYW5nZWxvZy5tZFwiOiBcIl9jbG9ja19saWdodFwiLFxuXHRcdFx0XCJjaGFuZ2Vsb2cudHh0XCI6IFwiX2Nsb2NrX2xpZ2h0XCIsXG5cdFx0XHRcImNoYW5nZWxvZ1wiOiBcIl9jbG9ja19saWdodFwiLFxuXHRcdFx0XCJjaGFuZ2VzLm1kXCI6IFwiX2Nsb2NrX2xpZ2h0XCIsXG5cdFx0XHRcImNoYW5nZXMudHh0XCI6IFwiX2Nsb2NrX2xpZ2h0XCIsXG5cdFx0XHRcImNoYW5nZXNcIjogXCJfY2xvY2tfbGlnaHRcIixcblx0XHRcdFwidmVyc2lvbi5tZFwiOiBcIl9jbG9ja19saWdodFwiLFxuXHRcdFx0XCJ2ZXJzaW9uLnR4dFwiOiBcIl9jbG9ja19saWdodFwiLFxuXHRcdFx0XCJ2ZXJzaW9uXCI6IFwiX2Nsb2NrX2xpZ2h0XCIsXG5cdFx0XHRcIm12bndcIjogXCJfbWF2ZW5fbGlnaHRcIixcblx0XHRcdFwicG9tLnhtbFwiOiBcIl9tYXZlbl9saWdodFwiLFxuXHRcdFx0XCJ0c2NvbmZpZy5qc29uXCI6IFwiX3RzY29uZmlnX2xpZ2h0XCIsXG5cdFx0XHRcInZpdGUuY29uZmlnLmpzXCI6IFwiX3ZpdGVfbGlnaHRcIixcblx0XHRcdFwidml0ZS5jb25maWcudHNcIjogXCJfdml0ZV9saWdodFwiLFxuXHRcdFx0XCJ2aXRlLmNvbmZpZy5tanNcIjogXCJfdml0ZV9saWdodFwiLFxuXHRcdFx0XCJ2aXRlLmNvbmZpZy5tdHNcIjogXCJfdml0ZV9saWdodFwiLFxuXHRcdFx0XCJ2aXRlLmNvbmZpZy5janNcIjogXCJfdml0ZV9saWdodFwiLFxuXHRcdFx0XCJ2aXRlLmNvbmZpZy5jdHNcIjogXCJfdml0ZV9saWdodFwiLFxuXHRcdFx0XCJzd2FnZ2VyLmpzb25cIjogXCJfanNvbl8xX2xpZ2h0XCIsXG5cdFx0XHRcInN3YWdnZXIueW1sXCI6IFwiX2pzb25fMV9saWdodFwiLFxuXHRcdFx0XCJzd2FnZ2VyLnlhbWxcIjogXCJfanNvbl8xX2xpZ2h0XCIsXG5cdFx0XHRcIm1pbWUudHlwZXNcIjogXCJfY29uZmlnX2xpZ2h0XCIsXG5cdFx0XHRcImplbmtpbnNmaWxlXCI6IFwiX2plbmtpbnNfbGlnaHRcIixcblx0XHRcdFwiYmFiZWwuY29uZmlnLmpzXCI6IFwiX2JhYmVsX2xpZ2h0XCIsXG5cdFx0XHRcImJhYmVsLmNvbmZpZy5qc29uXCI6IFwiX2JhYmVsX2xpZ2h0XCIsXG5cdFx0XHRcImJhYmVsLmNvbmZpZy5janNcIjogXCJfYmFiZWxfbGlnaHRcIixcblx0XHRcdFwiYnVpbGRcIjogXCJfYmF6ZWxfbGlnaHRcIixcblx0XHRcdFwiYnVpbGQuYmF6ZWxcIjogXCJfYmF6ZWxfbGlnaHRcIixcblx0XHRcdFwid29ya3NwYWNlXCI6IFwiX2JhemVsX2xpZ2h0XCIsXG5cdFx0XHRcIndvcmtzcGFjZS5iYXplbFwiOiBcIl9iYXplbF9saWdodFwiLFxuXHRcdFx0XCJib3dlci5qc29uXCI6IFwiX2Jvd2VyX2xpZ2h0XCIsXG5cdFx0XHRcImRvY2tlci1oZWFsdGhjaGVja1wiOiBcIl9kb2NrZXJfMl9saWdodFwiLFxuXHRcdFx0XCJlc2xpbnQuY29uZmlnLmpzXCI6IFwiX2VzbGludF9saWdodFwiLFxuXHRcdFx0XCJmaXJlYmFzZS5qc29uXCI6IFwiX2ZpcmViYXNlX2xpZ2h0XCIsXG5cdFx0XHRcImdlY2tvZHJpdmVyXCI6IFwiX2ZpcmVmb3hfbGlnaHRcIixcblx0XHRcdFwiZ3J1bnRmaWxlLmpzXCI6IFwiX2dydW50X2xpZ2h0XCIsXG5cdFx0XHRcImdydW50ZmlsZS5iYWJlbC5qc1wiOiBcIl9ncnVudF9saWdodFwiLFxuXHRcdFx0XCJncnVudGZpbGUuY29mZmVlXCI6IFwiX2dydW50X2xpZ2h0XCIsXG5cdFx0XHRcImd1bHBmaWxlXCI6IFwiX2d1bHBfbGlnaHRcIixcblx0XHRcdFwiZ3VscGZpbGUuanNcIjogXCJfZ3VscF9saWdodFwiLFxuXHRcdFx0XCJpb25pYy5jb25maWcuanNvblwiOiBcIl9pb25pY19saWdodFwiLFxuXHRcdFx0XCJpb25pYy5wcm9qZWN0XCI6IFwiX2lvbmljX2xpZ2h0XCIsXG5cdFx0XHRcInBsYXRmb3JtaW8uaW5pXCI6IFwiX3BsYXRmb3JtaW9fbGlnaHRcIixcblx0XHRcdFwicm9sbHVwLmNvbmZpZy5qc1wiOiBcIl9yb2xsdXBfbGlnaHRcIixcblx0XHRcdFwic2Fzcy1saW50LnltbFwiOiBcIl9zYXNzX2xpZ2h0XCIsXG5cdFx0XHRcInN0eWxlbGludC5jb25maWcuanNcIjogXCJfc3R5bGVsaW50X2xpZ2h0XCIsXG5cdFx0XHRcInN0eWxlbGludC5jb25maWcuY2pzXCI6IFwiX3N0eWxlbGludF9saWdodFwiLFxuXHRcdFx0XCJzdHlsZWxpbnQuY29uZmlnLm1qc1wiOiBcIl9zdHlsZWxpbnRfbGlnaHRcIixcblx0XHRcdFwieWFybi5jbGVhblwiOiBcIl95YXJuX2xpZ2h0XCIsXG5cdFx0XHRcInlhcm4ubG9ja1wiOiBcIl95YXJuX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29uZmlnLmpzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb25maWcuY2pzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb25maWcubWpzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb25maWcudHNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbmZpZy5idWlsZC5qc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29uZmlnLmJ1aWxkLmNqc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29uZmlnLmJ1aWxkLm1qc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29uZmlnLmJ1aWxkLnRzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb21tb24uanNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbW1vbi5janNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbW1vbi5tanNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbW1vbi50c1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suZGV2LmpzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5kZXYuY2pzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5kZXYubWpzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5kZXYudHNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLnByb2QuanNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLnByb2QuY2pzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5wcm9kLm1qc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2sucHJvZC50c1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcImxpY2Vuc2VcIjogXCJfbGljZW5zZV9saWdodFwiLFxuXHRcdFx0XCJsaWNlbmNlXCI6IFwiX2xpY2Vuc2VfbGlnaHRcIixcblx0XHRcdFwibGljZW5zZS50eHRcIjogXCJfbGljZW5zZV9saWdodFwiLFxuXHRcdFx0XCJsaWNlbmNlLnR4dFwiOiBcIl9saWNlbnNlX2xpZ2h0XCIsXG5cdFx0XHRcImxpY2Vuc2UubWRcIjogXCJfbGljZW5zZV9saWdodFwiLFxuXHRcdFx0XCJsaWNlbmNlLm1kXCI6IFwiX2xpY2Vuc2VfbGlnaHRcIixcblx0XHRcdFwiY29weWluZ1wiOiBcIl9saWNlbnNlX2xpZ2h0XCIsXG5cdFx0XHRcImNvcHlpbmcudHh0XCI6IFwiX2xpY2Vuc2VfbGlnaHRcIixcblx0XHRcdFwiY29weWluZy5tZFwiOiBcIl9saWNlbnNlX2xpZ2h0XCIsXG5cdFx0XHRcImNvbXBpbGluZ1wiOiBcIl9saWNlbnNlXzFfbGlnaHRcIixcblx0XHRcdFwiY29tcGlsaW5nLnR4dFwiOiBcIl9saWNlbnNlXzFfbGlnaHRcIixcblx0XHRcdFwiY29tcGlsaW5nLm1kXCI6IFwiX2xpY2Vuc2VfMV9saWdodFwiLFxuXHRcdFx0XCJjb250cmlidXRpbmdcIjogXCJfbGljZW5zZV8yX2xpZ2h0XCIsXG5cdFx0XHRcImNvbnRyaWJ1dGluZy50eHRcIjogXCJfbGljZW5zZV8yX2xpZ2h0XCIsXG5cdFx0XHRcImNvbnRyaWJ1dGluZy5tZFwiOiBcIl9saWNlbnNlXzJfbGlnaHRcIixcblx0XHRcdFwicW1ha2VmaWxlXCI6IFwiX21ha2VmaWxlXzFfbGlnaHRcIixcblx0XHRcdFwib21ha2VmaWxlXCI6IFwiX21ha2VmaWxlXzJfbGlnaHRcIixcblx0XHRcdFwiY21ha2VsaXN0cy50eHRcIjogXCJfbWFrZWZpbGVfM19saWdodFwiLFxuXHRcdFx0XCJwcm9jZmlsZVwiOiBcIl9oZXJva3VfbGlnaHRcIixcblx0XHRcdFwibnBtLWRlYnVnLmxvZ1wiOiBcIl9ucG1faWdub3JlZF9saWdodFwiXG5cdFx0fVxuXHR9LFxuXHRcInZlcnNpb25cIjogXCJodHRwczovL2dpdGh1Yi5jb20vamVzc2V3ZWVkL3NldGktdWkvY29tbWl0LzFjYWM0ZjMwZjkzY2M4OTgxMDNjNjJkZGU0MTgyM2EwOWIwZDdiNzRcIlxufSIsICIvKipcbiAqIFZTIENvZGUgXHU4RDQ0XHU2RTkwXHU3QkExXHU3NDA2XHU1NjY4XHU5RUQ4XHU4QkE0XHU2NTg3XHU0RUY2XHU1NkZFXHU2ODA3XHVGRjA4U2V0aVx1RkYwOVx1MzAwMlxuICogXHU0RTNCXHU5ODk4XHU2MjhBXHU1RTM4XHU4OUMxXHU1NDBFXHU3RjAwXHU1MTk5XHU1NzI4IGxhbmd1YWdlSWRzIFx1OTFDQ1x1RkYwQ1x1NUZDNVx1OTg3Qlx1NTE0OFx1NjI4QVx1NTQwRVx1N0YwMFx1NjYyMFx1NUMwNFx1NjIxMFx1OEJFRFx1OEEwMFx1RkYwQ1x1NTE4RFx1NjdFNVx1NTZGRVx1NjgwN1x1MzAwMlxuICovXG4vLyBAdHMtbm9jaGVja1xuaW1wb3J0IHRoZW1lIGZyb20gJy4vc2V0aS92cy1zZXRpLWljb24tdGhlbWUuanNvbidcbmltcG9ydCB3b2ZmVXJsIGZyb20gJy4vc2V0aS9zZXRpLndvZmYnXG5cbi8qKiBWUyBDb2RlIFx1NTE4NVx1N0Y2RVx1OEJFRFx1OEEwMFx1NUJGOVx1NTQwRVx1N0YwMFx1NzY4NFx1OEQyMVx1NzMyRVx1RkYwQ1x1NTQ4QyBTZXRpIFx1NzY4NCBsYW5ndWFnZUlkcyBcdTVCRjlcdTlGNTBcdTMwMDIgKi9cbmNvbnN0IEVYVF9MQU5HVUFHRSA9IHtcbiAgcHk6ICdweXRob24nLCBweXc6ICdweXRob24nLCBweWk6ICdweXRob24nLCBweXg6ICdweXRob24nLCBweGQ6ICdweXRob24nLFxuICBtZDogJ21hcmtkb3duJywgbWR4OiAnbWFya2Rvd24nLCBtYXJrZG93bjogJ21hcmtkb3duJyxcbiAgdHM6ICd0eXBlc2NyaXB0JywgbXRzOiAndHlwZXNjcmlwdCcsIGN0czogJ3R5cGVzY3JpcHQnLFxuICB0c3g6ICd0eXBlc2NyaXB0cmVhY3QnLFxuICBqczogJ2phdmFzY3JpcHQnLCBtanM6ICdqYXZhc2NyaXB0JywgY2pzOiAnamF2YXNjcmlwdCcsXG4gIGpzeDogJ2phdmFzY3JpcHRyZWFjdCcsXG4gIGpzb246ICdqc29uJywganNvbmM6ICdqc29uYycsIGpzb25sOiAnanNvbmwnLFxuICBodG1sOiAnaHRtbCcsIGh0bTogJ2h0bWwnLCB4aHRtbDogJ2h0bWwnLFxuICBjc3M6ICdjc3MnLCBzY3NzOiAnc2NzcycsIHNhc3M6ICdzYXNzJywgbGVzczogJ2xlc3MnLFxuICB2dWU6ICd2dWUnLCBzdmVsdGU6ICdzdmVsdGUnLFxuICByczogJ3J1c3QnLCBnbzogJ2dvJyxcbiAgamF2YTogJ2phdmEnLCBrdDogJ2tvdGxpbicsIGt0czogJ2tvdGxpbicsXG4gIHJiOiAncnVieScsIGVyYjogJ2VyYicsIHBocDogJ3BocCcsXG4gIGM6ICdjJywgaDogJ2MnLFxuICBjcHA6ICdjcHAnLCBjYzogJ2NwcCcsIGN4eDogJ2NwcCcsIGhwcDogJ2NwcCcsIG1tOiAnb2JqZWN0aXZlLWNwcCcsIG06ICdvYmplY3RpdmUtYycsXG4gIGNzOiAnY3NoYXJwJywgZnM6ICdmc2hhcnAnLCBmc3g6ICdmc2hhcnAnLFxuICBzd2lmdDogJ3N3aWZ0JywgZGFydDogJ2RhcnQnLCBsdWE6ICdsdWEnLCByOiAncicsXG4gIHNoOiAnc2hlbGxzY3JpcHQnLCBiYXNoOiAnc2hlbGxzY3JpcHQnLCB6c2g6ICdzaGVsbHNjcmlwdCcsIGZpc2g6ICdzaGVsbHNjcmlwdCcsXG4gIHBzMTogJ3Bvd2Vyc2hlbGwnLCBwc20xOiAncG93ZXJzaGVsbCcsXG4gIGJhdDogJ2JhdCcsIGNtZDogJ2JhdCcsXG4gIHltbDogJ3lhbWwnLCB5YW1sOiAneWFtbCcsXG4gIHhtbDogJ3htbCcsIHhzZDogJ3htbCcsIHhzbDogJ3htbCcsIHN2ZzogJ3htbCcsXG4gIHNxbDogJ3NxbCcsXG4gIGRvY2tlcmZpbGU6ICdkb2NrZXJmaWxlJyxcbiAgdGY6ICd0ZXJyYWZvcm0nLFxuICBncmFwaHFsOiAnZ3JhcGhxbCcsIGdxbDogJ2dyYXBocWwnLFxuICB0b21sOiAncHJvcGVydGllcycsIGluaTogJ3Byb3BlcnRpZXMnLCBjZmc6ICdwcm9wZXJ0aWVzJywgY29uZjogJ3Byb3BlcnRpZXMnLFxuICBnaXRpZ25vcmU6ICdpZ25vcmUnLCBnaXRhdHRyaWJ1dGVzOiAnaWdub3JlJyxcbiAgbWFrZWZpbGU6ICdtYWtlZmlsZScsIG1rOiAnbWFrZWZpbGUnLFxuICBjbWFrZTogJ2NtYWtlJyxcbiAgcGw6ICdwZXJsJywgcG06ICdwZXJsJyxcbiAgaHM6ICdoYXNrZWxsJywgZWxtOiAnZWxtJywgY2xqOiAnY2xvanVyZScsIGNsanM6ICdjbG9qdXJlJyxcbiAgZXg6ICdlbGl4aXInLCBleHM6ICdlbGl4aXInLFxuICB0ZXg6ICdsYXRleCcsIGxhdGV4OiAnbGF0ZXgnLFxuICBwdWc6ICdqYWRlJywgamFkZTogJ2phZGUnLFxuICBjb2ZmZWU6ICdjb2ZmZWVzY3JpcHQnLFxufVxuXG5jb25zdCBFWFRfSUNPTiA9IHtcbiAgbG9jazogJ19sb2NrJyxcbiAgbG9nOiAnX2RlZmF1bHQnLFxuICB0eHQ6ICdfZGVmYXVsdCcsXG4gIHRleHQ6ICdfZGVmYXVsdCcsXG59XG5cbmZ1bmN0aW9uIGdseXBoQ2hhcihmb250Q2hhcmFjdGVyKSB7XG4gIGNvbnN0IHJhdyA9IFN0cmluZyhmb250Q2hhcmFjdGVyIHx8ICcnKVxuICBpZiAocmF3Lmxlbmd0aCA9PT0gMSkgcmV0dXJuIHJhd1xuICBjb25zdCBoZXggPSByYXcucmVwbGFjZSgvXlxcXFwrdT8vaSwgJycpXG4gIGNvbnN0IGNvZGUgPSBOdW1iZXIucGFyc2VJbnQoaGV4LCAxNilcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZShjb2RlKSA/IFN0cmluZy5mcm9tQ29kZVBvaW50KGNvZGUpIDogJydcbn1cblxuZnVuY3Rpb24gaWNvblRhYmxlKGxpZ2h0KSB7XG4gIHJldHVybiB7XG4gICAgbmFtZXM6IGxpZ2h0ID8gdGhlbWUubGlnaHQ/LmZpbGVOYW1lcyA6IHRoZW1lLmZpbGVOYW1lcyxcbiAgICBleHRzOiBsaWdodCA/IHRoZW1lLmxpZ2h0Py5maWxlRXh0ZW5zaW9ucyA6IHRoZW1lLmZpbGVFeHRlbnNpb25zLFxuICAgIGxhbmdzOiBsaWdodCA/IHRoZW1lLmxpZ2h0Py5sYW5ndWFnZUlkcyA6IHRoZW1lLmxhbmd1YWdlSWRzLFxuICAgIGZhbGxiYWNrOiBsaWdodCA/IHRoZW1lLmxpZ2h0Py5maWxlIHx8ICdfZGVmYXVsdF9saWdodCcgOiB0aGVtZS5maWxlIHx8ICdfZGVmYXVsdCcsXG4gIH1cbn1cblxuZnVuY3Rpb24gbG9va3VwSWQobmFtZSwgbGlnaHQpIHtcbiAgY29uc3QgbG93ZXIgPSBTdHJpbmcobmFtZSB8fCAnJykudG9Mb3dlckNhc2UoKVxuICBjb25zdCB0YWJsZSA9IGljb25UYWJsZShsaWdodClcbiAgaWYgKHRhYmxlLm5hbWVzPy5bbG93ZXJdKSByZXR1cm4gdGFibGUubmFtZXNbbG93ZXJdXG4gIGNvbnN0IHBhcnRzID0gbG93ZXIuc3BsaXQoJy4nKVxuICBmb3IgKGxldCBpbmRleCA9IDE7IGluZGV4IDwgcGFydHMubGVuZ3RoOyBpbmRleCArPSAxKSB7XG4gICAgY29uc3QgZXh0ID0gcGFydHMuc2xpY2UoaW5kZXgpLmpvaW4oJy4nKVxuICAgIGlmICh0YWJsZS5leHRzPy5bZXh0XSkgcmV0dXJuIHRhYmxlLmV4dHNbZXh0XVxuICB9XG4gIGNvbnN0IGxhc3QgPSBwYXJ0cy5sZW5ndGggPiAxID8gcGFydHMuYXQoLTEpIDogJydcbiAgY29uc3QgbGFuZ3VhZ2UgPSBFWFRfTEFOR1VBR0VbbGFzdF1cbiAgaWYgKGxhbmd1YWdlICYmIHRhYmxlLmxhbmdzPy5bbGFuZ3VhZ2VdKSByZXR1cm4gdGFibGUubGFuZ3NbbGFuZ3VhZ2VdXG4gIGlmIChsYXN0ICYmIHRhYmxlLmxhbmdzPy5bbGFzdF0pIHJldHVybiB0YWJsZS5sYW5nc1tsYXN0XVxuICBpZiAobGFzdCAmJiBFWFRfSUNPTltsYXN0XSkgcmV0dXJuIEVYVF9JQ09OW2xhc3RdXG4gIHJldHVybiB0YWJsZS5mYWxsYmFja1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0aUZvbnRGYWNlQ3NzKCkge1xuICByZXR1cm4gYEBmb250LWZhY2V7Zm9udC1mYW1pbHk6XCJ3Zi1zZXRpXCI7c3JjOnVybCgke0pTT04uc3RyaW5naWZ5KHdvZmZVcmwpfSkgZm9ybWF0KFwid29mZlwiKTtmb250LXdlaWdodDpub3JtYWw7Zm9udC1zdHlsZTpub3JtYWw7Zm9udC1kaXNwbGF5OmJsb2NrO31gXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRpRmlsZUljb24obmFtZSwgbGlnaHQgPSBmYWxzZSkge1xuICBjb25zdCBpZCA9IGxvb2t1cElkKG5hbWUsIGxpZ2h0KVxuICBjb25zdCBkZWYgPSB0aGVtZS5pY29uRGVmaW5pdGlvbnM/LltpZF0gfHwgdGhlbWUuaWNvbkRlZmluaXRpb25zPy5fZGVmYXVsdFxuICByZXR1cm4ge1xuICAgIGNoYXI6IGdseXBoQ2hhcihkZWY/LmZvbnRDaGFyYWN0ZXIpLFxuICAgIGNvbG9yOiBkZWY/LmZvbnRDb2xvciB8fCAnI2Q0ZDdkNicsXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZvbGRlckljb25Tdmcob3BlbiA9IGZhbHNlKSB7XG4gIGlmIChvcGVuKSB7XG4gICAgcmV0dXJuICc8c3ZnIHZpZXdCb3g9XCIwIDAgMTYgMTZcIiB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCI+PHBhdGggZmlsbD1cIiNkY2I2N2FcIiBkPVwiTTEuNSA0aDVsMS4yIDEuMkgxNC41Yy41IDAgMSAuNCAxIDF2Ni4zYzAgLjYtLjUgMS0xIDFoLTEzYy0uNSAwLTEtLjQtMS0xVjVjMC0uNi41LTEgMS0xelwiLz48cGF0aCBmaWxsPVwiI2MwOTU1M1wiIGQ9XCJNMSA2LjJoMTR2Ni4zYzAgLjQtLjQuOC0uOS44SDEuOWMtLjUgMC0uOS0uNC0uOS0uOFY2LjJ6XCIvPjwvc3ZnPidcbiAgfVxuICByZXR1cm4gJzxzdmcgdmlld0JveD1cIjAgMCAxNiAxNlwiIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIj48cGF0aCBmaWxsPVwiI2RjYjY3YVwiIGQ9XCJNMS41IDMuOGg0LjRsMS4zIDEuNEgxNC41Yy41IDAgMSAuNCAxIDF2Ni41YzAgLjYtLjUgMS0xIDFoLTEzYy0uNSAwLTEtLjQtMS0xVjQuOGMwLS42LjUtMSAxLTF6XCIvPjwvc3ZnPidcbn1cbiIsICIvKipcbiAqIFx1NjU4N1x1NEVGNlx1NjI1M1x1NUYwMFx1NjVCOVx1NUYwRlx1MzAwMVx1N0YxNlx1OEY5MVx1NTY2OFx1NEUzQlx1OTg5OFx1MzAwMlx1NEZERFx1NUI1OFx1NTcyOFx1NkQ0Rlx1ODlDOFx1NTY2OFx1NjcyQ1x1NTczMFx1RkYwQ1x1NEUwRFx1N0VDRlx1OEZDN1x1NjcwRFx1NTJBMVx1N0FFRlx1MzAwMlxuICogdGhlbWUgXHU1QjU4XHU1MDNDIGBzeXN0ZW1gIFx1ODg2OFx1NzkzQVx1OERERlx1OTY4RiBIYXJuZXNzIFx1NTkxNlx1ODlDMlx1RkYwOGJvZHlbZGF0YS1kcy1kYXJrLXRoZW1lXVx1RkYwOVx1MzAwMlxuICovXG5cbmV4cG9ydCB0eXBlIE9wZW5XaXRoID0gJ3N5c3RlbScgfCAnY2FudmFzJ1xuZXhwb3J0IHR5cGUgRWRpdG9yVGhlbWUgPSAnZGFyaycgfCAnbGlnaHQnIHwgJ3N5c3RlbSdcblxuY29uc3QgS0VZID0gJ2RzaC13b3Jrc3BhY2UtZmlsZXMtcHJlZnMnXG5jb25zdCBIQVJORVNTX0RBUktfQVRUUiA9ICdkYXRhLWRzLWRhcmstdGhlbWUnXG5cbmV4cG9ydCB0eXBlIEZpbGVQcmVmcyA9IHtcbiAgb3BlbldpdGg6IE9wZW5XaXRoXG4gIHRoZW1lOiBFZGl0b3JUaGVtZVxuICBlZGl0b3JXaWR0aDogbnVtYmVyIHwgbnVsbFxufVxuXG5jb25zdCBERUZBVUxUUzogRmlsZVByZWZzID0geyBvcGVuV2l0aDogJ3N5c3RlbScsIHRoZW1lOiAnZGFyaycsIGVkaXRvcldpZHRoOiBudWxsIH1cblxuZXhwb3J0IGZ1bmN0aW9uIGhhcm5lc3NJc0xpZ2h0KCkge1xuICBpZiAodHlwZW9mIGRvY3VtZW50ID09PSAndW5kZWZpbmVkJykgcmV0dXJuIGZhbHNlXG4gIHJldHVybiAhZG9jdW1lbnQuYm9keT8uaGFzQXR0cmlidXRlKEhBUk5FU1NfREFSS19BVFRSKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x2ZVRoZW1lKHRoZW1lOiBFZGl0b3JUaGVtZSk6ICdkYXJrJyB8ICdsaWdodCcge1xuICBpZiAodGhlbWUgPT09ICdsaWdodCcpIHJldHVybiAnbGlnaHQnXG4gIGlmICh0aGVtZSA9PT0gJ3N5c3RlbScpIHJldHVybiBoYXJuZXNzSXNMaWdodCgpID8gJ2xpZ2h0JyA6ICdkYXJrJ1xuICByZXR1cm4gJ2RhcmsnXG59XG5cbmV4cG9ydCBmdW5jdGlvbiB3YXRjaEhhcm5lc3NUaGVtZShvbkNoYW5nZTogKCkgPT4gdm9pZCkge1xuICBpZiAodHlwZW9mIGRvY3VtZW50ID09PSAndW5kZWZpbmVkJyB8fCAhZG9jdW1lbnQuYm9keSkgcmV0dXJuICgpID0+IHt9XG4gIGNvbnN0IG9ic2VydmVyID0gbmV3IE11dGF0aW9uT2JzZXJ2ZXIob25DaGFuZ2UpXG4gIG9ic2VydmVyLm9ic2VydmUoZG9jdW1lbnQuYm9keSwgeyBhdHRyaWJ1dGVzOiB0cnVlLCBhdHRyaWJ1dGVGaWx0ZXI6IFtIQVJORVNTX0RBUktfQVRUUl0gfSlcbiAgcmV0dXJuICgpID0+IG9ic2VydmVyLmRpc2Nvbm5lY3QoKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0UHJlZnMoKTogRmlsZVByZWZzIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBKU09OLnBhcnNlKGxvY2FsU3RvcmFnZS5nZXRJdGVtKEtFWSkgfHwgJ3t9JykgYXMgUGFydGlhbDxGaWxlUHJlZnM+XG4gICAgcmV0dXJuIHtcbiAgICAgIG9wZW5XaXRoOiByYXcub3BlbldpdGggPT09ICdjYW52YXMnID8gJ2NhbnZhcycgOiAnc3lzdGVtJyxcbiAgICAgIHRoZW1lOiByYXcudGhlbWUgPT09ICdsaWdodCcgfHwgcmF3LnRoZW1lID09PSAnc3lzdGVtJyA/IHJhdy50aGVtZSA6ICdkYXJrJyxcbiAgICAgIGVkaXRvcldpZHRoOiB0eXBlb2YgcmF3LmVkaXRvcldpZHRoID09PSAnbnVtYmVyJyAmJiByYXcuZWRpdG9yV2lkdGggPiAwID8gcmF3LmVkaXRvcldpZHRoIDogbnVsbCxcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB7IC4uLkRFRkFVTFRTIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0UHJlZnMocGFydGlhbDogUGFydGlhbDxGaWxlUHJlZnM+KTogRmlsZVByZWZzIHtcbiAgY29uc3QgbmV4dCA9IHsgLi4uZ2V0UHJlZnMoKSwgLi4ucGFydGlhbCB9XG4gIGxvY2FsU3RvcmFnZS5zZXRJdGVtKEtFWSwgSlNPTi5zdHJpbmdpZnkobmV4dCkpXG4gIHJldHVybiBuZXh0XG59XG4iLCAiLyoqXG4gKiBcdTY1ODdcdTRFRjZcdTY4MTFcdThCQkVcdTdGNkVcdTk4NzVcdUZGMUFcdTlFRDhcdThCQTRcdTYyNTNcdTVGMDBcdTY1QjlcdTVGMEZcdTMwMDFcdTdGMTZcdThGOTFcdTU2NjhcdTRFM0JcdTk4OThcdTMwMDFcdTYyNEJcdTY3M0FcdTYyNzlcdTUxQzZcdTkxNERcdTVCRjlcdTMwMDJcbiAqL1xuLy8gQHRzLW5vY2hlY2tcbmltcG9ydCBSZWFjdCwgeyB1c2VFZmZlY3QsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnXG5pbXBvcnQgeyBnZXRQcmVmcywgc2V0UHJlZnMgfSBmcm9tICcuL3ByZWZzJ1xuXG5leHBvcnQgZnVuY3Rpb24gRmlsZVNldHRpbmdzUGFnZSh7IG9uQmFjaywgb25DaGFuZ2UgfSkge1xuICBjb25zdCBbcHJlZnMsIHNldExvY2FsXSA9IHVzZVN0YXRlKGdldFByZWZzKCkpXG4gIGZ1bmN0aW9uIGFwcGx5KHBhcnRpYWwpIHtcbiAgICBjb25zdCBuZXh0ID0gc2V0UHJlZnMocGFydGlhbClcbiAgICBzZXRMb2NhbChuZXh0KVxuICAgIG9uQ2hhbmdlPy4obmV4dClcbiAgfVxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1zZXR0aW5ncycgfSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLXRvb2xiYXInIH0sXG4gICAgICBvbkJhY2sgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICAgIHR5cGU6ICdidXR0b24nLFxuICAgICAgICBjbGFzc05hbWU6ICd3Zi1pY29uLWJ0bicsXG4gICAgICAgIHRpdGxlOiAnXHU4RkQ0XHU1NkRFJyxcbiAgICAgICAgb25DbGljazogb25CYWNrLFxuICAgICAgfSwgJ1x1MjE5MCcpIDogbnVsbCxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXRvb2xiYXItdGl0bGUnIH0sICdcdTY1ODdcdTRFRjZcdTY4MTFcdThCQkVcdTdGNkUnKSxcbiAgICApLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2Ytc2V0dGluZ3MtYm9keScgfSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2gzJywgeyBjbGFzc05hbWU6ICd3Zi1zZXR0aW5ncy1oZWFkaW5nJyB9LCAnXHU5RUQ4XHU4QkE0XHU2MjUzXHU1RjAwXHU2NUI5XHU1RjBGJyksXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdwJywgeyBjbGFzc05hbWU6ICd3Zi1zZXR0aW5ncy1kZXNjJyB9LCAnXHU2NjdBXHU4MEZEXHU0RjUzXHU0RUE3XHU1MUZBXHU3Njg0XHU2NTg3XHU0RUY2XHU4REVGXHU1Rjg0XHU2MjE2XHUzMDBDXHU0RUE3XHU3MjY5XHUzMDBEXHU4OEFCXHU3MEI5XHU1MUZCXHU2NUY2XHVGRjBDXHU3NTI4XHU1NEVBXHU3OUNEXHU2NUI5XHU1RjBGXHU2MjUzXHU1RjAwXHUzMDAyJyksXG4gICAgICBvcHRpb24oJ1x1NEY3Rlx1NzUyOFx1N0NGQlx1N0VERlx1OUVEOFx1OEJBNFx1OEY2Rlx1NEVGNlx1NjI1M1x1NUYwMCcsIHByZWZzLm9wZW5XaXRoID09PSAnc3lzdGVtJywgKCkgPT4gYXBwbHkoeyBvcGVuV2l0aDogJ3N5c3RlbScgfSkpLFxuICAgICAgb3B0aW9uKCdcdTU3MjhcdTVERTVcdTRGNUNcdTUzM0FcdTc1M0JcdTY3N0ZcdTRFMkRcdTYyNTNcdTVGMDAnLCBwcmVmcy5vcGVuV2l0aCA9PT0gJ2NhbnZhcycsICgpID0+IGFwcGx5KHsgb3BlbldpdGg6ICdjYW52YXMnIH0pKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2gzJywgeyBjbGFzc05hbWU6ICd3Zi1zZXR0aW5ncy1oZWFkaW5nJyB9LCAnXHU3RjE2XHU4RjkxXHU1NjY4XHU0RTNCXHU5ODk4JyksXG4gICAgICBvcHRpb24oJ1x1OERERlx1OTY4Rkhhcm5lc3MnLCBwcmVmcy50aGVtZSA9PT0gJ3N5c3RlbScsICgpID0+IGFwcGx5KHsgdGhlbWU6ICdzeXN0ZW0nIH0pKSxcbiAgICAgIG9wdGlvbignXHU2REYxXHU4MjcyJywgcHJlZnMudGhlbWUgPT09ICdkYXJrJywgKCkgPT4gYXBwbHkoeyB0aGVtZTogJ2RhcmsnIH0pKSxcbiAgICAgIG9wdGlvbignXHU2RDQ1XHU4MjcyJywgcHJlZnMudGhlbWUgPT09ICdsaWdodCcsICgpID0+IGFwcGx5KHsgdGhlbWU6ICdsaWdodCcgfSkpLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChQaG9uZVBhaXJQYW5lbCwgbnVsbCksXG4gICAgKSxcbiAgKVxufVxuXG5mdW5jdGlvbiBQaG9uZVBhaXJQYW5lbCgpIHtcbiAgY29uc3QgW2luZm8sIHNldEluZm9dID0gdXNlU3RhdGUobnVsbClcbiAgY29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSB1c2VTdGF0ZSgnJylcbiAgY29uc3QgbG9hZCA9ICgpID0+IHtcbiAgICBmZXRjaCgnL2RzaC1maWxlcy9hcHByb3ZlJylcbiAgICAgIC50aGVuKChyZXMpID0+IHJlcy5vayA/IHJlcy5qc29uKCkgOiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ1x1NjVFMFx1NkNENVx1OEJGQlx1NTNENlx1OTE0RFx1NUJGOVx1NEZFMVx1NjA2RicpKSlcbiAgICAgIC50aGVuKChkYXRhKSA9PiB7XG4gICAgICAgIHNldEluZm8oZGF0YSlcbiAgICAgICAgc2V0RXJyb3IoJycpXG4gICAgICB9KVxuICAgICAgLmNhdGNoKChlcnIpID0+IHNldEVycm9yKGVyciBpbnN0YW5jZW9mIEVycm9yID8gZXJyLm1lc3NhZ2UgOiAnXHU5MTREXHU1QkY5XHU2NzBEXHU1MkExXHU2NzJBXHU1NDJGXHU1MkE4JykpXG4gIH1cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBsb2FkKClcbiAgfSwgW10pXG4gIGNvbnN0IHVybCA9IGluZm8/LnVybHM/LlswXSB8fCAoaW5mbz8ucG9ydCA/IGBodHRwOi8vMTI3LjAuMC4xOiR7aW5mby5wb3J0fWAgOiAnJylcbiAgY29uc3QgcGF5bG9hZCA9IHVybCAmJiBpbmZvPy50b2tlbiA/IGBkc2hhcHByb3ZlOiR7dXJsfSMke2luZm8udG9rZW59YCA6ICcnXG4gIGNvbnN0IHFyID0gcGF5bG9hZCA/IGBodHRwczovL2FwaS5xcnNlcnZlci5jb20vdjEvY3JlYXRlLXFyLWNvZGUvP3NpemU9MTYweDE2MCZkYXRhPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHBheWxvYWQpfWAgOiAnJ1xuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChSZWFjdC5GcmFnbWVudCwgbnVsbCxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdoMycsIHsgY2xhc3NOYW1lOiAnd2Ytc2V0dGluZ3MtaGVhZGluZycgfSwgJ1x1NjI0Qlx1NjczQVx1NjI3OVx1NTFDNicpLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3AnLCB7IGNsYXNzTmFtZTogJ3dmLXNldHRpbmdzLWRlc2MnIH0sICdcdTU0MENcdTRFMDBcdTVDNDBcdTU3REZcdTdGNTFcdTUxODVcdTc2ODRcdTcyRUNcdTdBQ0JcdTVCODlcdTUzNTNcdTVDMEZcdTVFOTRcdTc1MjhcdTUzRUZcdTYzQTVcdTY1MzZcdTU0N0RcdTRFRTRcdTYyNzlcdTUxQzZcdTkwMUFcdTc3RTVcdTMwMDJcdTYyNTNcdTVGMDBcdTMwMENEU0ggXHU2Mjc5XHU1MUM2XHUzMDBEXHU1NDBFXHU1ODZCXHU1MTY1XHU1NzMwXHU1NzQwXHU0RTBFXHU5MTREXHU1QkY5XHU1QkM2XHU5NEE1XHVGRjBDXHU2MjE2XHU2MjZCXHU2M0NGXHU0RTBCXHU2NUI5XHU0RThDXHU3RUY0XHU3ODAxXHUzMDAyJyksXG4gICAgZXJyb3IgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdwJywgeyBjbGFzc05hbWU6ICd3Zi1lcnJvcicgfSwgZXJyb3IpIDogbnVsbCxcbiAgICBpbmZvID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1wYWlyLWNhcmQnIH0sXG4gICAgICByb3coJ1x1NTczMFx1NTc0MCcsIHVybCwgdXJsKSxcbiAgICAgIHJvdygnXHU1QkM2XHU5NEE1JywgaW5mby50b2tlbiwgaW5mby50b2tlbiksXG4gICAgICBxciA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2ltZycsIHsgY2xhc3NOYW1lOiAnd2YtcGFpci1xcicsIHNyYzogcXIsIGFsdDogJ1x1NjI0Qlx1NjczQVx1OTE0RFx1NUJGOVx1NEU4Q1x1N0VGNFx1NzgwMScgfSkgOiBudWxsLFxuICAgICkgOiBudWxsLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHsgdHlwZTogJ2J1dHRvbicsIGNsYXNzTmFtZTogJ3dmLWNob2ljZScsIG9uQ2xpY2s6IGxvYWQgfSwgJ1x1NTIzN1x1NjVCMFx1OTE0RFx1NUJGOVx1NEZFMVx1NjA2RicpLFxuICApXG59XG5cbmZ1bmN0aW9uIHJvdyhsYWJlbCwgdmFsdWUsIGNvcHlUZXh0KSB7XG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLXBhaXItcm93JyB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXBhaXItbGFiZWwnIH0sIGxhYmVsKSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6ICd3Zi1wYWlyLXZhbHVlJywgdGl0bGU6IHZhbHVlIH0sIHZhbHVlIHx8ICdcdTIwMTQnKSxcbiAgICBjb3B5VGV4dCA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcbiAgICAgIHR5cGU6ICdidXR0b24nLFxuICAgICAgY2xhc3NOYW1lOiAnd2YtcGFpci1jb3B5JyxcbiAgICAgIG9uQ2xpY2s6ICgpID0+IG5hdmlnYXRvci5jbGlwYm9hcmQ/LndyaXRlVGV4dChjb3B5VGV4dCksXG4gICAgfSwgJ1x1NTkwRFx1NTIzNicpIDogbnVsbCxcbiAgKVxufVxuXG5mdW5jdGlvbiBvcHRpb24obGFiZWwsIGNoZWNrZWQsIG9uU2VsZWN0KSB7XG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgdHlwZTogJ2J1dHRvbicsXG4gICAgY2xhc3NOYW1lOiBgd2YtY2hvaWNlJHtjaGVja2VkID8gJyBpcy1vbicgOiAnJ31gLFxuICAgIG9uQ2xpY2s6IG9uU2VsZWN0LFxuICB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogYHdmLXJhZGlvJHtjaGVja2VkID8gJyBpcy1vbicgOiAnJ31gIH0pLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCBudWxsLCBsYWJlbCksXG4gIClcbn1cbiIsICIvKipcbiAqIFx1OEY5M1x1NTE2NVx1Njg0Nlx1OTZDNlx1NjIxMFx1RkYxQVx1NEYxQVx1OEJERFx1OEY5M1x1NTE2NVx1Njg2NSArIFx1NzUzQlx1Njc3Rlx1OTAwOVx1NTMzQVx1MzAwQ1x1NkRGQlx1NTJBMFx1NTIzMFx1NUJGOVx1OEJERFx1Njg0Nlx1MzAwRFx1NjMwOVx1OTRBRVx1MzAwMlxuICpcbiAqIFx1NUYxNVx1NzUyOFx1NTNFQVx1NjcwOVx1NEUwMFx1NTk1NyBVSVx1MjAxNFx1MjAxNFx1OEY5M1x1NTE2NVx1Njg0Nlx1OTFDQ1x1NzY4NCBjaGlwXHVGRjA4XHU3NTMxIERTSCBcdTZFMzJcdTY3RDNcdUZGMDlcdTMwMDJcdThGRDlcdTkxQ0NcdTRFMERcdTUxOERcdTZFMzJcdTY3RDNcdThGOTNcdTUxNjVcdTY4NDZcdTRFMEFcdTY1QjlcdTc2ODRcdTY4MDdcdTdCN0VcdTY4MEZcdUZGMENcbiAqIFx1NjMwMlx1OEZEQiBgY29udmVyc2F0aW9uLmlucHV0LmRvY2tgIFx1NzY4NFx1NTNFQVx1NjYyRlx1NEUyQVx1NjVFMFx1NThGM1x1N0VDNFx1NEVGNlx1RkYxQVx1NjI4QSBgaW5wdXRgIC8gYGlucHV0QWN0aW9uc2BcbiAqIFx1N0VEMVx1NjIxMCBjb21wb3NlckJyaWRnZVx1RkYwQ1x1NUU3Nlx1NTcyOFx1NEYxQVx1OEJERFx1NTIwN1x1NTZERVx1Njc2NVx1MzAwMVx1ODM0OVx1N0EzRlx1ODhBQlx1NjJDRFx1NUU3M1x1NjIxMFx1NjU4N1x1NjcyQ1x1NjVGNlx1NjI4QVx1NjgwN1x1N0I3RVx1OTFDRFx1NjVCMFx1NTNEOFx1NTZERSBjaGlwXHUzMDAyXG4gKi9cbi8vIEB0cy1ub2NoZWNrXG5pbXBvcnQgUmVhY3QsIHsgdXNlRWZmZWN0LCB1c2VMYXlvdXRFZmZlY3QsIHVzZVJlZiwgdXNlU3RhdGUgfSBmcm9tICdyZWFjdCdcbmltcG9ydCB7IGJpbmRDb21wb3NlckJyaWRnZSwgaW5zZXJ0U2VsZWN0aW9uTWVudGlvbiwgcmVjaGlwQ29tcG9zZXJUYWdzIH0gZnJvbSAnLi9jb21wb3NlcidcblxuLyoqIFx1NzUzQlx1Njc3Rlx1NEVFM1x1NzgwMVx1NTMzQVx1OTAwOVx1NTMzQSAtPiBcdThGOTNcdTUxNjVcdTY4NDZcdTVGMTVcdTc1MjhcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBhZGRDYW52YXNTZWxlY3Rpb25Ub0NoYXQodGFiLCBhcmVhKSB7XG4gIGlmICghdGFiIHx8ICFhcmVhKSByZXR1cm4gZmFsc2VcbiAgY29uc3Qgc3RhcnQgPSBhcmVhLnNlbGVjdGlvblN0YXJ0ID8/IDBcbiAgY29uc3QgZW5kID0gYXJlYS5zZWxlY3Rpb25FbmQgPz8gMFxuICBjb25zdCBmcm9tID0gTWF0aC5taW4oc3RhcnQsIGVuZClcbiAgY29uc3QgdG8gPSBNYXRoLm1heChzdGFydCwgZW5kKVxuICBpZiAoZnJvbSA9PT0gdG8pIHJldHVybiBmYWxzZVxuICBjb25zdCB0ZXh0ID0gYXJlYS52YWx1ZS5zbGljZShmcm9tLCB0bylcbiAgaWYgKCF0ZXh0LnRyaW0oKSkgcmV0dXJuIGZhbHNlXG4gIHJldHVybiBpbnNlcnRTZWxlY3Rpb25NZW50aW9uKHRhYiwgdGV4dCwgZnJvbSwgdG8pXG59XG5cbi8qKlxuICogXHU2NUUwXHU1OEYzXHU3Njg0XHU4RjkzXHU1MTY1XHU2ODY1XHVGRjA4XHU2MzAyXHU1NzI4IGNvbnZlcnNhdGlvbi5pbnB1dC5kb2NrXHVGRjBDXHU0RTBEXHU2RTMyXHU2N0QzXHU0RUZCXHU0RjU1XHU1M0VGXHU4OUMxXHU4MjgyXHU3MEI5XHVGRjA5XHUzMDAyXG4gKiBcdTZCQ0ZcdTRFMkFcdTRGMUFcdThCRERcdTU0MDRcdTYzMDJcdTRFMDBcdTRFRkRcdUZGMENcdTUyMDdcdTRGMUFcdThCRERcdTY1RjZcdTRGMUFcdTkxQ0RcdTY1QjBcdTdFRDFcdTVCOUFcdTYyMTBcdTY1QjBcdTRGMUFcdThCRERcdTc2ODQgaW5wdXQgLyBpbnB1dEFjdGlvbnNcdTMwMDJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIENvbXBvc2VyQnJpZGdlKHByb3BzKSB7XG4gIGNvbnN0IGlucHV0ID0gcHJvcHMuaW5wdXRcbiAgY29uc3QgYWN0aW9ucyA9IHByb3BzLmlucHV0QWN0aW9uc1xuICBjb25zdCBzZXNzaW9uSWQgPSBwcm9wcy5zZXNzaW9uPy5zZXNzaW9uSWRcbiAgY29uc3QgZHJhZnQgPSBpbnB1dD8uZHJhZnQgPz8gJydcbiAgY29uc3Qgb2NjdXJyZW5jZXMgPSBpbnB1dD8ub2NjdXJyZW5jZXNcbiAgLy8gXHU2ODY1XHU5MUNDXHU2QkNGXHU2QjIxXHU4QkZCXHU3Njg0XHU5MEZEXHU2NjJGXHU2NzAwXHU2NUIwXHU0RTAwXHU2QjIxXHU2RTMyXHU2N0QzXHU3Njg0XHU1RkVCXHU3MTY3XG4gIGNvbnN0IGRyYWZ0UmVmID0gdXNlUmVmKGRyYWZ0KVxuICBkcmFmdFJlZi5jdXJyZW50ID0gZHJhZnRcbiAgY29uc3Qgb2NjdXJyZW5jZXNSZWYgPSB1c2VSZWYob2NjdXJyZW5jZXMpXG4gIG9jY3VycmVuY2VzUmVmLmN1cnJlbnQgPSBvY2N1cnJlbmNlc1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghYWN0aW9ucykgcmV0dXJuIHVuZGVmaW5lZFxuICAgIHJldHVybiBiaW5kQ29tcG9zZXJCcmlkZ2Uoe1xuICAgICAgc2Vzc2lvbklkLFxuICAgICAgcmVhZERyYWZ0OiAoKSA9PiBkcmFmdFJlZi5jdXJyZW50LFxuICAgICAgcmVhZE9jY3VycmVuY2VzOiAoKSA9PiBvY2N1cnJlbmNlc1JlZi5jdXJyZW50LFxuICAgICAgc2V0RHJhZnQ6ICh0ZXh0KSA9PiBhY3Rpb25zLnNldERyYWZ0Py4odGV4dCksXG4gICAgICBjYXB0dXJlSW5zZXJ0aW9uOiAoKSA9PiBhY3Rpb25zLmNhcHR1cmVJbnNlcnRpb24/LigpLFxuICAgIH0pXG4gIH0sIFthY3Rpb25zLCBzZXNzaW9uSWRdKVxuICAvLyBcdTRGMUFcdThCRERcdTUyMDdcdThENzBcdTUxOERcdTUyMDdcdTU2REVcdTY3NjVcdTY1RjYgRFNIIFx1NzUyOFx1ODM0OVx1N0EzRlx1NjI5NVx1NUY3MVx1OTFDRFx1NjVCMCBzZXREcmFmdFx1RkYwQ2NoaXAgXHU1M0Q4XHU2MjEwXHU0RTg2IDxzZWwgXHUyMDI2PiBcdTY1ODdcdTY3MkNcdUZGMUFcbiAgLy8gXHU4RkQ5XHU5MUNDXHU2MjhBXHU2ODA3XHU3QjdFXHU5MUNEXHU2NUIwXHU1M0Q4XHU1NkRFIGNoaXBcdUZGMENcdTU0MjZcdTUyMTlcdTY4MDdcdTdCN0UgVUkgXHU1NkRFXHU2NjNFXHU0RTBEXHU1MUZBXHU2NzY1XHUzMDAyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFhY3Rpb25zIHx8ICFkcmFmdC5pbmNsdWRlcygnPCcpKSByZXR1cm4gdW5kZWZpbmVkXG4gICAgaWYgKChvY2N1cnJlbmNlcz8ubGVuZ3RoID8/IDApID4gMCkgcmV0dXJuIHVuZGVmaW5lZFxuICAgIGNvbnN0IHRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4geyByZWNoaXBDb21wb3NlclRhZ3MoKSB9LCAwKVxuICAgIHJldHVybiAoKSA9PiB3aW5kb3cuY2xlYXJUaW1lb3V0KHRpbWVyKVxuICB9LCBbYWN0aW9ucywgc2Vzc2lvbklkLCBkcmFmdCwgb2NjdXJyZW5jZXNdKVxuICByZXR1cm4gbnVsbFxufVxuXG4vKiogXHU3NTNCXHU2NzdGXHU0RUUzXHU3ODAxXHU1MzNBXHU1MTg1XHU3Njg0XHU5MDA5XHU1MzNBXHU2RDZFXHU1QzQyXHU2MzA5XHU5NEFFXHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gU2VsZWN0aW9uQnViYmxlKHsgdGFiLCBhcmVhUmVmIH0pIHtcbiAgY29uc3QgW2J1YmJsZSwgc2V0QnViYmxlXSA9IHVzZVN0YXRlKG51bGwpXG4gIHVzZUxheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgYXJlYSA9IGFyZWFSZWY/LmN1cnJlbnRcbiAgICBpZiAoIWFyZWEgfHwgIXRhYikgcmV0dXJuIHVuZGVmaW5lZFxuICAgIGNvbnN0IGhpZGUgPSAoKSA9PiBzZXRCdWJibGUobnVsbClcbiAgICBjb25zdCBwbGFjZSA9IChjbGllbnRYLCBjbGllbnRZKSA9PiB7XG4gICAgICBjb25zdCBzdGFydCA9IGFyZWEuc2VsZWN0aW9uU3RhcnQgPz8gMFxuICAgICAgY29uc3QgZW5kID0gYXJlYS5zZWxlY3Rpb25FbmQgPz8gMFxuICAgICAgaWYgKHN0YXJ0ID09PSBlbmQpIHtcbiAgICAgICAgaGlkZSgpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuICAgICAgY29uc3QgdGV4dCA9IGFyZWEudmFsdWUuc2xpY2UoTWF0aC5taW4oc3RhcnQsIGVuZCksIE1hdGgubWF4KHN0YXJ0LCBlbmQpKVxuICAgICAgaWYgKCF0ZXh0LnRyaW0oKSkge1xuICAgICAgICBoaWRlKClcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICBjb25zdCBob3N0ID0gKGFyZWEuY2xvc2VzdCgnLndmLWNvZGUtd3JhcCcpIHx8IGFyZWEpLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gICAgICBjb25zdCB4ID0gdHlwZW9mIGNsaWVudFggPT09ICdudW1iZXInID8gY2xpZW50WCA6IGhvc3QubGVmdCArIE1hdGgubWluKDEyMCwgaG9zdC53aWR0aCAvIDIpXG4gICAgICBjb25zdCB5ID0gdHlwZW9mIGNsaWVudFkgPT09ICdudW1iZXInID8gY2xpZW50WSA6IGhvc3QudG9wICsgMjRcbiAgICAgIGNvbnN0IGFib3ZlID0geSAtIDQwXG4gICAgICBjb25zdCB0b3AgPSBhYm92ZSA8IGhvc3QudG9wICsgNCA/IHkgKyAxMiA6IGFib3ZlXG4gICAgICBzZXRCdWJibGUoe1xuICAgICAgICB0ZXh0LFxuICAgICAgICBzdGFydDogTWF0aC5taW4oc3RhcnQsIGVuZCksXG4gICAgICAgIGVuZDogTWF0aC5tYXgoc3RhcnQsIGVuZCksXG4gICAgICAgIHRvcCxcbiAgICAgICAgbGVmdDogTWF0aC5taW4od2luZG93LmlubmVyV2lkdGggLSAxNjAsIE1hdGgubWF4KDEyLCB4IC0gMjQpKSxcbiAgICAgIH0pXG4gICAgfVxuICAgIGNvbnN0IG9uTW91c2VVcCA9IChldmVudCkgPT4ge1xuICAgICAgaWYgKGV2ZW50LmJ1dHRvbiAhPT0gMCkgcmV0dXJuXG4gICAgICBpZiAoZXZlbnQudGFyZ2V0Py5jbG9zZXN0Py4oJy53Zi1zZWxlY3QtYnViYmxlJykpIHJldHVyblxuICAgICAgd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiBwbGFjZShldmVudC5jbGllbnRYLCBldmVudC5jbGllbnRZKSlcbiAgICB9XG4gICAgY29uc3Qgb25LZXlVcCA9IChldmVudCkgPT4ge1xuICAgICAgaWYgKGV2ZW50LnNoaWZ0S2V5IHx8IGV2ZW50LmtleS5zdGFydHNXaXRoKCdBcnJvdycpKSB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHBsYWNlKCkpXG4gICAgfVxuICAgIGNvbnN0IG9uU2VsZWN0ID0gKCkgPT4gd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiBwbGFjZSgpKVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdtb3VzZXVwJywgb25Nb3VzZVVwLCB0cnVlKVxuICAgIGFyZWEuYWRkRXZlbnRMaXN0ZW5lcigna2V5dXAnLCBvbktleVVwKVxuICAgIGFyZWEuYWRkRXZlbnRMaXN0ZW5lcignc2VsZWN0Jywgb25TZWxlY3QpXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdtb3VzZXVwJywgb25Nb3VzZVVwLCB0cnVlKVxuICAgICAgYXJlYS5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXl1cCcsIG9uS2V5VXApXG4gICAgICBhcmVhLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3NlbGVjdCcsIG9uU2VsZWN0KVxuICAgIH1cbiAgfSwgW3RhYiwgYXJlYVJlZl0pXG4gIGlmICghYnViYmxlKSByZXR1cm4gbnVsbFxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywge1xuICAgIHR5cGU6ICdidXR0b24nLFxuICAgIGNsYXNzTmFtZTogJ3dmLXNlbGVjdC1idWJibGUgaXMtZml4ZWQnLFxuICAgIHN0eWxlOiB7IHRvcDogYCR7YnViYmxlLnRvcH1weGAsIGxlZnQ6IGAke2J1YmJsZS5sZWZ0fXB4YCB9LFxuICAgIG9uTW91c2VEb3duOiAoZXZlbnQpID0+IGV2ZW50LnByZXZlbnREZWZhdWx0KCksXG4gICAgb25DbGljazogKCkgPT4ge1xuICAgICAgYWRkQ2FudmFzU2VsZWN0aW9uVG9DaGF0KHRhYiwgYXJlYVJlZj8uY3VycmVudClcbiAgICAgIHNldEJ1YmJsZShudWxsKVxuICAgIH0sXG4gIH0sICdcdTZERkJcdTUyQTBcdTUyMzBcdTVCRjlcdThCRERcdTY4NDYnKVxufVxuIiwgIi8qKlxuICogXHU4RjkzXHU1MTY1XHU2ODQ2XHU1RjE1XHU3NTI4IGNoaXAgXHU3Njg0XHU3RjE2XHU4OUUzXHU3ODAxXHU0RTBFXHU1RjE1XHU3NTI4XHU3NjdCXHU4QkIwXHU4ODY4XHUzMDAyXG4gKlxuICogRFNIIFx1NzY4NFx1OEY5M1x1NTE2NVx1Njg0Nlx1NjYyRiBMZXhpY2FsIFx1NUJDQ1x1NjU4N1x1NjcyQ1x1RkYxQVx1NUYxNVx1NzUyOFx1NEVFNSBjaGlwIFx1ODI4Mlx1NzBCOVx1NUI1OFx1NTcyOFx1RkYwQ1x1N0YxNlx1OEY5MVx1NTY2OFx1OTFDQ1x1NTNFQVx1NjYzRVx1NzkzQVx1NjgwN1x1OTg5OFx1RkYwQ1xuICogXHU2M0QwXHU0RUE0XHU2NUY2XHU3NTMxIGNoaXAgXHU3Njg0IGNvZGVjLnNlcmlhbGl6ZSBcdThGRDhcdTUzOUZcdTYyMTBcdTZBMjFcdTU3OEJcdTY1ODdcdTY3MkNcdUZGMDg8ZmlsZT4vPHNlbD4gXHU2ODA3XHU3QjdFXHVGRjA5XHVGRjBDXG4gKiBcdTUyNkFcdThEMzRcdTRFMEVcdTgzNDlcdTdBM0ZcdTYzMDFcdTRFNDVcdTUzMTZcdTc1MjggY29kZWMuY2xpcGJvYXJkVGV4dFx1MzAwMlxuICpcbiAqIFx1NzY3Qlx1OEJCMFx1ODg2OFx1OTY2NFx1NEU4Nlx1NkEyMVx1NTc4Qlx1NjU4N1x1NjcyQ1x1RkYwQ1x1OEZEOFx1OEJCMFx1NEUwQlx1MzAwQ1x1OEZEOVx1Njc2MVx1NUYxNVx1NzUyOFx1NjYyRlx1NEVDRVx1NTRFQVx1Njc2NVx1NzY4NFx1MzAwRFx1RkYwOEFJIFx1NTZERVx1NTkwRFx1OTAwOVx1NTMzQSAvIFx1NzUzQlx1Njc3Rlx1OTAwOVx1NTMzQSAvIFx1NjU4N1x1NEVGNlx1RkYwOVx1RkYwQ1xuICogXHU2MEFDXHU1MDVDXHU5ODg0XHU4OUM4XHU1NDhDXHU3MEI5XHU1MUZCXHU1QjlBXHU0RjREXHU5MEZEXHU5NzYwXHU1QjgzXHVGRjFCXHU4RjkzXHU1MTY1XHU2ODQ2IGNoaXAgXHU1M0VBXHU4MEZEXHU2MkZGXHU1MjMwIHJlZlx1RkYwQ1x1NkMxNFx1NkNFMVx1OTFDQ1x1NzY4NCB0YWcgXHU3NkY0XHU2M0E1XHU1RTI2IGRhdGEtKiBcdTVDNUVcdTYwMjdcdTMwMDJcbiAqL1xuLy8gQHRzLW5vY2hlY2tcblxuLyoqIFx1NUYxNVx1NzUyOFx1Njc2NVx1NkU5MFx1NTQwRFx1RkYxQWNoaXAgXHU3Njg0IHNvdXJjZSAvIG9jY3VycmVuY2VzW10uc291cmNlIFx1OTBGRFx1NjMwN1x1NTQxMVx1NUI4M1x1MzAwMiAqL1xuZXhwb3J0IGNvbnN0IENISVBfU09VUkNFID0gJ3dvcmtzcGFjZS1maWxlcydcblxuLyoqIHJlZiBpZCAtPiBcdTVGMTVcdTc1MjhcdThCQjBcdTVGNTUgYHsgdGV4dCwga2luZCwgbGFiZWwsIHBhdGgsIGxpbmVzLCBwcmV2aWV3LCBhYnMgfWBcdTMwMDIgKi9cbmNvbnN0IHJlZnMgPSBuZXcgTWFwKClcblxubGV0IHNlcSA9IDBcblxuLyoqXG4gKiBcdTdGMTZcdTg5RTNcdTc4MDFcdTY3NjVcdTZFOTBcdTY2MkZcdTU0MjZcdTVERjJcdTZDRThcdTUxOENcdThGREIgRFNIIFx1ODlFNlx1NTNEMVx1N0JBMVx1OTA1M1x1MzAwMlxuICogXHU1M0VBXHU2NzA5XHU2Q0U4XHU1MThDXHU2MjEwXHU1MjlGXHU2MjREXHU1MTQxXHU4QkI4XHU2M0QyIGNoaXBcdUZGMUFjaGlwIFx1NUI1OFx1NTcyOFx1NEY0Nlx1NkNBMVx1NjcwOVx1NUU4Rlx1NTIxN1x1NTMxNlx1Njc2NVx1NkU5MFx1RkYwQ1x1NjNEMFx1NEVBNFx1NEYxQVx1ODhBQiBEU0ggXHU2MkQyXHU3RUREXHVGRjA4XHU2RDg4XHU2MDZGXHU1M0QxXHU0RTBEXHU1MUZBXHU1M0JCXHVGRjA5XHUzMDAyXG4gKi9cbmxldCBzb3VyY2VSZWFkeSA9IGZhbHNlXG5cbi8qKlxuICogXHU2ODA3XHU4QkIwXHU3RjE2XHU4OUUzXHU3ODAxXHU2NzY1XHU2RTkwXHU3Njg0XHU2Q0U4XHU1MThDXHU3MkI2XHU2MDAxXHUzMDAyXG4gKiBAcGFyYW0gdmFsdWUgXHU2Q0U4XHU1MThDXHU2MjEwXHU1MjlGXHU0RTNBIHRydWVcdTMwMDJcbiAqIEByZXR1cm5zIFx1NTkwRFx1NEY0RFx1NTFGRFx1NjU3MFx1MzAwMlxuICovXG5leHBvcnQgZnVuY3Rpb24gbWFya1JlZmVyZW5jZVNvdXJjZVJlYWR5KHZhbHVlKSB7XG4gIHNvdXJjZVJlYWR5ID0gQm9vbGVhbih2YWx1ZSlcbiAgcmV0dXJuICgpID0+IHsgc291cmNlUmVhZHkgPSBmYWxzZSB9XG59XG5cbi8qKiBcdTczQjBcdTU3MjhcdTgwRkRcdTRFMERcdTgwRkRcdTVCODlcdTUxNjhcdTU3MzBcdTYzRDIgY2hpcFx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGlzUmVmZXJlbmNlU291cmNlUmVhZHkoKSB7XG4gIHJldHVybiBzb3VyY2VSZWFkeVxufVxuXG4vKipcbiAqIFx1NzY3Qlx1OEJCMFx1NEUwMFx1Njc2MVx1NUYxNVx1NzUyOFx1MzAwMlxuICogQHBhcmFtIHRleHQgXHU2QTIxXHU1NzhCXHU4OTgxXHU2NTM2XHU1MjMwXHU3Njg0XHU2ODA3XHU3QjdFXHU2NTg3XHU2NzJDXHUzMDAyXG4gKiBAcGFyYW0gbWV0YSBcdTY3NjVcdTZFOTBcdTRGRTFcdTYwNkZcdUZGMUFgeyBraW5kLCBsYWJlbCwgcGF0aCwgbGluZXMsIHByZXZpZXcsIGFicyB9YFx1MzAwMlxuICogQHJldHVybnMgY2hpcCBcdTc2ODQgcmVmIGlkXHVGRjFCXHU3QTdBXHU2NTg3XHU2NzJDXHU4RkQ0XHU1NkRFXHU3QTdBXHU0RTMyXHVGRjA4XHU4QzAzXHU3NTI4XHU2NUI5XHU2MzZFXHU2QjY0XHU5MDAwXHU1NkRFXHU3RUFGXHU2NTg3XHU2NzJDXHU2M0QyXHU1MTY1XHVGRjA5XHUzMDAyXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZW1lbWJlclJlZmVyZW5jZSh0ZXh0LCBtZXRhID0ge30pIHtcbiAgY29uc3QgYm9keSA9IFN0cmluZyh0ZXh0IHx8ICcnKVxuICBpZiAoIWJvZHkpIHJldHVybiAnJ1xuICBzZXEgKz0gMVxuICBjb25zdCByZWYgPSBgd2Yke3NlcX1gXG4gIHJlZnMuc2V0KHJlZiwge1xuICAgIHRleHQ6IGJvZHksXG4gICAga2luZDogU3RyaW5nKG1ldGEua2luZCB8fCAnZmlsZScpLFxuICAgIGxhYmVsOiBTdHJpbmcobWV0YS5sYWJlbCB8fCBib2R5KSxcbiAgICBwYXRoOiBTdHJpbmcobWV0YS5wYXRoIHx8ICcnKSxcbiAgICBsaW5lczogU3RyaW5nKG1ldGEubGluZXMgfHwgJycpLFxuICAgIHByZXZpZXc6IFN0cmluZyhtZXRhLnByZXZpZXcgfHwgJycpLFxuICAgIGFiczogU3RyaW5nKG1ldGEuYWJzIHx8ICcnKSxcbiAgfSlcbiAgcmV0dXJuIHJlZlxufVxuXG4vKipcbiAqIHJlZiAtPiBcdTVGMTVcdTc1MjhcdThCQjBcdTVGNTVcdTMwMDJcbiAqIGNoaXAgXHU4OEFCXHU1MjIwXHU5NjY0XHU1NDBFXHU0RTVGXHU0RTBEXHU1NkRFXHU2NTM2XHVGRjFBXHU2M0QwXHU0RUE0XHU2NUY2XHU1RThGXHU1MjE3XHU1MzE2XHU4OTgxXHU4MEZEXHU2MkZGXHU1MjMwXHU1MzlGXHU2NTg3XHU2NzJDXHUzMDAyXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWZlcmVuY2VPZihyZWYpIHtcbiAgcmV0dXJuIHJlZnMuZ2V0KFN0cmluZyhyZWYgfHwgJycpKSB8fCBudWxsXG59XG5cbi8qKiByZWYgLT4gXHU2ODA3XHU3QjdFXHU2NTg3XHU2NzJDXHVGRjFCXHU0RTBEXHU1QjU4XHU1NzI4XHU2NUY2XHU4RkQ0XHU1NkRFXHU3QTdBXHU0RTMyXHVGRjA4XHU1RThGXHU1MjE3XHU1MzE2XHU2MjEwXHU3QTdBXHU2NTg3XHU2NzJDXHVGRjBDXHU2QzM4XHU4RkRDXHU0RTBEXHU2MjlCXHU5NTE5XHU2MzIxXHU0RjRGXHU1M0QxXHU5MDAxXHVGRjA5XHUzMDAyICovXG5mdW5jdGlvbiB0ZXh0T2YocmVmKSB7XG4gIHJldHVybiByZWZlcmVuY2VPZihyZWYpPy50ZXh0IHx8ICcnXG59XG5cbi8qKiBjaGlwIFx1N0YxNlx1ODlFM1x1NzgwMVx1RkYxQVx1NTI2QVx1OEQzNFx1Njc3Rlx1NjI5NVx1NUY3MVx1NEUwRVx1NkEyMVx1NTc4Qlx1NUU4Rlx1NTIxN1x1NTMxNlx1NzUyOFx1NTQwQ1x1NEUwMFx1Njc2MVx1NjgwN1x1N0I3RVx1NjU4N1x1NjcyQ1x1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZmVyZW5jZUNvZGVjKCkge1xuICByZXR1cm4ge1xuICAgIGNsaXBib2FyZFRleHQ6IChyZWYpID0+IHRleHRPZihyZWYpLFxuICAgIHNlcmlhbGl6ZTogYXN5bmMgKHJlZikgPT4gdGV4dE9mKHJlZiksXG4gIH1cbn1cblxuLyoqXG4gKiBcdTZDRThcdTUxOENcdTUyMzAgRFNIIFx1ODlFNlx1NTNEMVx1N0JBMVx1OTA1M1x1RkYwOGN0eC5pbnB1dFRyaWdnZXJzXHVGRjA5XHU3Njg0XHU2NzY1XHU2RTkwXHU1OEYwXHU2NjBFXHUzMDAyXG4gKiBcdTUzRUFcdTYyN0ZcdTYyQzVcdTdGMTZcdTg5RTNcdTc4MDFcdTRFMEUgY2hpcCBcdTcwQjlcdTUxRkJcdUZGMDhvcGVuUmVmZXJlbmNlXHVGRjA5XHVGRjBDXHU0RTBEXHU2M0QwXHU0RjlCXHU0RUZCXHU0RjU1IEAgXHU1MDE5XHU5MDA5XHVGRjBDXHU1NkUwXHU2QjY0XHU4M0RDXHU1MzU1XHU5MUNDXHU0RTBEXHU0RjFBXHU1MUZBXHU3M0IwXHU3QTdBXHU1MjA2XHU3RUM0XHUzMDAyXG4gKiBAcGFyYW0gaGFuZGxlcnMgYHsgb3BlblJlZmVyZW5jZSB9YFx1RkYxQWNoaXAgXHU4OEFCXHU3MEI5XHU1MUZCXHU2NUY2XHU3Njg0XHU1NkRFXHU4QzAzXHVGRjBDYChzZXNzaW9uLCB7IHJlZiwgYXBwZWFyYW5jZSB9KWBcdTMwMDJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZmVyZW5jZVNvdXJjZShoYW5kbGVycyA9IHt9KSB7XG4gIGNvbnN0IG9wZW5SZWZlcmVuY2UgPSB0eXBlb2YgaGFuZGxlcnMub3BlblJlZmVyZW5jZSA9PT0gJ2Z1bmN0aW9uJyA/IGhhbmRsZXJzLm9wZW5SZWZlcmVuY2UgOiBudWxsXG4gIHJldHVybiB7XG4gICAgdHJpZ2dlcjogJ0AnLFxuICAgIG5hbWU6IENISVBfU09VUkNFLFxuICAgIG9yZGVyOiA5MCxcbiAgICBzaG93R3JvdXBUaXRsZTogZmFsc2UsXG4gICAgY2FuZGlkYXRlczogYXN5bmMgKCkgPT4gW10sXG4gICAgb25QaWNrOiAoKSA9PiB1bmRlZmluZWQsXG4gICAgLi4ub3BlblJlZmVyZW5jZSA/IHsgb3BlblJlZmVyZW5jZSB9IDoge30sXG4gICAgY29kZWM6IHJlZmVyZW5jZUNvZGVjKCksXG4gIH1cbn1cbiIsICIvKipcbiAqIFx1NUY4MCBEU0ggXHU4RjkzXHU1MTY1XHU2ODQ2XHU1MTk5XHU4REVGXHU1Rjg0XHU0RTBFXHU5MDA5XHU1MzNBXHUzMDAyXG4gKlxuICogXHU4RjkzXHU1MTY1XHU2ODQ2XHU2NjJGIExleGljYWwgXHU1QkNDXHU2NTg3XHU2NzJDXHVGRjA4YFtkYXRhLWNvbXBvc2VyLWlucHV0XWBcdUZGMDlcdUZGMENcdTY1RTJcdTZDQTFcdTY3MDkgdGV4dGFyZWEgXHU0RTVGXHU2MkZGXHU0RTBEXHU1MjMwXG4gKiBcdTUxNDlcdTY4MDcgRE9NXHVGRjFCXHU4MzQ5XHU3QTNGXHU3Njg0XHU4QkZCXHU1MTk5XHU1M0VBXHU2NzA5XHU0RTAwXHU2NzYxXHU5MDFBXHU5MDUzXHVGRjFBYGNvbnZlcnNhdGlvbi5pbnB1dC5kb2NrYCBcdTdFRDlcdTUyMzBcdTc2ODRcbiAqIGBpbnB1dC5kcmFmdGAgKyBgaW5wdXRBY3Rpb25zLnNldERyYWZ0YFx1RkYwQ1x1NzUzMSBDb21wb3NlckJyaWRnZSBcdTdFRDFcdTVCOUFcdTYyMTAgY29tcG9zZXJCcmlkZ2VcdTMwMDJcbiAqIFx1NUYxNVx1NzUyOFx1NTNFQVx1ODQzRFx1NjIxMFx1OEY5M1x1NTE2NVx1Njg0Nlx1OTFDQ1x1NzY4NFx1NzcxRiBjaGlwXHVGRjA4XHU0RTBEXHU1MThEXHU2NzA5XHU3QjJDXHU0RThDXHU1OTU3XHU2ODA3XHU3QjdFXHU2ODBGXHVGRjA5XHVGRjBDY2hpcCBcdTYzRDJcdTRFMERcdThGREJcdTUzQkJcdTY1RjZcdTYyNERcdTkwMDBcdTU2REVcdTdFQUZcdTY1ODdcdTY3MkNcdTY4MDdcdTdCN0VcdTMwMDJcbiAqIFx1NEYxQVx1OEJERFx1NTIwN1x1OEQ3MFx1NTE4RFx1NTIwN1x1NTZERVx1Njc2NVx1NjVGNiBEU0ggXHU0RjFBXHU2MjhBXHU4MzQ5XHU3QTNGXHU2MzA5XHU2NTg3XHU2NzJDXHU5MUNEXHU2NUIwXHU1ODVFXHU1NkRFXHU1M0JCXHVGRjA4Y2hpcCBcdTg4QUJcdTYyQ0RcdTVFNzNcdUZGMDlcdUZGMENyZWNoaXBDb21wb3NlclRhZ3MoKVxuICogXHU4RDFGXHU4RDIzXHU2MjhBXHU4MzQ5XHU3QTNGXHU5MUNDXHU3Njg0XHU2ODA3XHU3QjdFXHU5MUNEXHU2NUIwXHU1M0Q4XHU1NkRFIGNoaXBcdUZGMENcdTU0MjZcdTUyMTlcdTU2REVcdTY2M0VcdTRFMERcdTUxRkFcdTY3NjVcdTMwMDJcbiAqL1xuLy8gQHRzLW5vY2hlY2tcbmltcG9ydCB7IENISVBfU09VUkNFLCBpc1JlZmVyZW5jZVNvdXJjZVJlYWR5LCByZW1lbWJlclJlZmVyZW5jZSB9IGZyb20gJy4vcmVmZXJlbmNlLWNvZGVjJ1xuXG5jb25zdCBGSUxFX01JTUUgPSAnYXBwbGljYXRpb24veC1jb2RlcmVhZGVyLWZpbGUnXG5cbi8qKiBBSSBcdTU2REVcdTU5MERcdTkwMDlcdTUzM0FcdTc2ODRcdTRGMkFcdThERUZcdTVGODRcdUZGMUFgPHNlbCBmaWxlPVwiQUlcdTU2REVcdTU5MERcIiBcdTIwMjY+YFx1MzAwMiAqL1xuZXhwb3J0IGNvbnN0IFJFUExZX09SSUdJTiA9ICdBSVx1NTZERVx1NTkwRCdcblxuLyoqIFx1NUY1M1x1NTI0RFx1NEYxQVx1OEJERFx1OEY5M1x1NTE2NVx1NTMzQVx1NzY4NFx1OEJGQlx1NTE5OVx1Njg2NVx1RkYxQVx1ODM0OVx1N0EzRlx1NUZFQlx1NzE2NyArIG9jY3VycmVuY2VzICsgc2V0RHJhZnQgKyBjYXB0dXJlSW5zZXJ0aW9uXHUzMDAyICovXG5jb25zdCBicmlkZ2VzID0gbmV3IE1hcCgpXG5cbi8qKiBcdTY3MDBcdThGRDFcdTdFRDFcdTVCOUFcdTc2ODRcdTRFMDBcdTRFRkRcdTY4NjVcdUZGMDhcdTVGNTNcdTUyNERcdTRGMUFcdThCREQgaWQgXHU4RkQ4XHU2Q0ExXHU1NDBDXHU2QjY1XHU2NUY2XHU3Njg0XHU1MTVDXHU1RTk1XHVGRjA5XHUzMDAyICovXG5sZXQgbGF0ZXN0QnJpZGdlID0gbnVsbFxuXG4vKiogXHU2M0QyXHU0RUY2XHU2ODM5IGN0eFx1RkYwQ1x1NzUyOFx1Njc2NVx1ODlFM1x1Njc5MFx1NUY1M1x1NTI0RFx1NEYxQVx1OEJERFx1NEY1Q1x1NzUyOFx1NTdERlx1NUU3Nlx1NkQzRVx1NTNEMSBjaGlwIFx1NjNEMlx1NTE2NVx1NEU4Qlx1NEVGNlx1MzAwMiAqL1xubGV0IHBsdWdpbkN0eCA9IG51bGxcblxuLyoqXG4gKiBcdTdFRDFcdTVCOUFcdTYzRDJcdTRFRjZcdTY4MzkgY3R4XHVGRjA4cGx1Z2luLnRzIFx1NzY4NCBhcHBseSBcdTkxQ0NcdThDMDNcdTc1MjhcdUZGMDlcdTMwMDJcbiAqIEByZXR1cm5zIFx1ODlFM1x1N0VEMVx1NTFGRFx1NjU3MFx1MzAwMlxuICovXG5leHBvcnQgZnVuY3Rpb24gYmluZFBsdWdpbkN0eChjdHgpIHtcbiAgcGx1Z2luQ3R4ID0gY3R4XG4gIHJldHVybiAoKSA9PiB7XG4gICAgaWYgKHBsdWdpbkN0eCA9PT0gY3R4KSBwbHVnaW5DdHggPSBudWxsXG4gIH1cbn1cblxuLyoqXG4gKiBcdTdFRDFcdTVCOUFcdTVGNTNcdTUyNERcdTRGMUFcdThCRERcdTc2ODRcdThGOTNcdTUxNjVcdTY4NjVcdUZGMDhDb21wb3NlckJyaWRnZSBcdTZCQ0ZcdTZCMjFcdTYyRkZcdTUyMzBcdTY1QjBcdTc2ODQgaW5wdXRBY3Rpb25zIFx1NjVGNlx1OEMwM1x1NzUyOFx1RkYwOVx1MzAwMlxuICogQHBhcmFtIG5leHQgYHsgc2Vzc2lvbklkLCByZWFkRHJhZnQsIHJlYWRPY2N1cnJlbmNlcywgc2V0RHJhZnQsIGNhcHR1cmVJbnNlcnRpb24gfWBcdUZGMUJcdTdGM0Egc2V0RHJhZnQgXHU4OUM2XHU0RTNBXHU2NUUwXHU2NTQ4XHUzMDAyXG4gKiBAcmV0dXJucyBcdTg5RTNcdTdFRDFcdTUxRkRcdTY1NzBcdTMwMDJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJpbmRDb21wb3NlckJyaWRnZShuZXh0KSB7XG4gIGNvbnN0IGNhbmRpZGF0ZSA9IG5leHQgJiYgdHlwZW9mIG5leHQuc2V0RHJhZnQgPT09ICdmdW5jdGlvbicgPyBuZXh0IDogbnVsbFxuICBpZiAoIWNhbmRpZGF0ZSkge1xuICAgIGxhdGVzdEJyaWRnZSA9IG51bGxcbiAgICByZXR1cm4gKCkgPT4ge31cbiAgfVxuICBjb25zdCBpZCA9IFN0cmluZyhjYW5kaWRhdGUuc2Vzc2lvbklkIHx8ICcnKVxuICBicmlkZ2VzLnNldChpZCwgY2FuZGlkYXRlKVxuICBsYXRlc3RCcmlkZ2UgPSBjYW5kaWRhdGVcbiAgcmV0dXJuICgpID0+IHtcbiAgICBpZiAoYnJpZGdlcy5nZXQoaWQpID09PSBjYW5kaWRhdGUpIGJyaWRnZXMuZGVsZXRlKGlkKVxuICAgIGlmIChsYXRlc3RCcmlkZ2UgPT09IGNhbmRpZGF0ZSkgbGF0ZXN0QnJpZGdlID0gbnVsbFxuICB9XG59XG5cbi8qKiBcdTVGNTNcdTUyNERcdTRGMUFcdThCRERcdTc2ODRcdThGOTNcdTUxNjVcdTY4NjVcdUZGMUFcdTYzMDlcdTVGNTNcdTUyNERcdTRGMUFcdThCREQgaWQgXHU1M0Q2XHVGRjBDXHU1M0Q2XHU0RTBEXHU1MjMwXHU2MjREXHU5MDAwXHU1NkRFXHU2NzAwXHU4RkQxXHU3RUQxXHU1QjlBXHU3Njg0XHU5MEEzXHU0RUZEXHUzMDAyICovXG5mdW5jdGlvbiBhY3RpdmVCcmlkZ2UoKSB7XG4gIGNvbnN0IGN1cnJlbnQgPSBjdXJyZW50U2Vzc2lvbklkKClcbiAgaWYgKGN1cnJlbnQgJiYgYnJpZGdlcy5oYXMoY3VycmVudCkpIHJldHVybiBicmlkZ2VzLmdldChjdXJyZW50KVxuICByZXR1cm4gbGF0ZXN0QnJpZGdlXG59XG5cbi8qKiBcdTVGNTNcdTUyNERcdTRGMUFcdThCREQgaWRcdUZGMDhEU0ggc2Vzc2lvbnMgXHU2NzBEXHU1MkExXHU3Njg0IGxpc3QgXHU1RkVCXHU3MTY3XHVGRjA5XHUzMDAyICovXG5mdW5jdGlvbiBjdXJyZW50U2Vzc2lvbklkKCkge1xuICB0cnkge1xuICAgIHJldHVybiBwbHVnaW5DdHg/LmdldD8uKCdzZXNzaW9ucycpPy5saXN0Py5nZXRTbmFwc2hvdD8uKCk/LmN1cnJlbnQgfHwgJydcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuICcnXG4gIH1cbn1cblxuLyoqIFx1NjU4N1x1NEVGNlx1OERFRlx1NUY4NCAtPiBgPGZpbGU+YCBcdTY4MDdcdTdCN0VcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBmaWxlVGFnKHBhdGgpIHtcbiAgY29uc3QgcmVsID0gU3RyaW5nKHBhdGggfHwgJycpLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5yZXBsYWNlKC9eXFwuXFwvLywgJycpXG4gIHJldHVybiByZWwgPyBgPGZpbGU+JHtyZWx9PC9maWxlPmAgOiAnJ1xufVxuXG4vKipcbiAqIFx1NzUzQlx1Njc3Rlx1OTAwOVx1NTMzQSAtPiBcdTg4NENcdTUzRjdcdTgzMDNcdTU2RjRcdTRFMEVcdTZCNjNcdTY1ODdcdUZGMUJcdTY4MDdcdTdCN0VcdTY1ODdcdTY3MkNcdTU0OEMgY2hpcCBcdTY4MDdcdTk4OThcdTUxNzFcdTc1MjhcdThGRDlcdTU5NTdcdThCQTFcdTdCOTdcdTMwMDJcbiAqIEByZXR1cm5zIFx1OTAwOVx1NTMzQVx1NjVFMFx1NjU0OFx1RkYwOFx1NjVFMFx1NkI2M1x1NjU4N1x1NjIxNlx1NjVFMFx1NjgwN1x1N0I3RVx1OTg3NVx1RkYwOVx1NjVGNlx1NEUzQSBudWxsXHUzMDAyXG4gKi9cbmZ1bmN0aW9uIHNlbGVjdGlvbkluZm8odGFiLCB0ZXh0LCBzdGFydCwgZW5kKSB7XG4gIGNvbnN0IGJvZHkgPSBTdHJpbmcodGV4dCB8fCAnJykucmVwbGFjZSgvXFxzKyQvLCAnJylcbiAgaWYgKCFib2R5IHx8ICF0YWIpIHJldHVybiBudWxsXG4gIGNvbnN0IGZyb21PZmYgPSBNYXRoLm1pbihOdW1iZXIoc3RhcnQpIHx8IDAsIE51bWJlcihlbmQpIHx8IDApXG4gIGNvbnN0IGJlZm9yZSA9IFN0cmluZyh0YWIuY29udGVudCB8fCAnJykuc2xpY2UoMCwgZnJvbU9mZilcbiAgY29uc3QgZnJvbSA9IChiZWZvcmUubWF0Y2goL1xcbi9nKT8ubGVuZ3RoID8/IDApICsgMVxuICBjb25zdCB0byA9IGZyb20gKyAoYm9keS5tYXRjaCgvXFxuL2cpPy5sZW5ndGggPz8gMClcbiAgcmV0dXJuIHtcbiAgICBib2R5LFxuICAgIGxpbmVzOiBmcm9tID09PSB0byA/IGBMJHtmcm9tfWAgOiBgTCR7ZnJvbX0tTCR7dG99YCxcbiAgICBwYXRoOiBTdHJpbmcodGFiLnBhdGggfHwgJycpLnJlcGxhY2UoL1wiL2csICcnKSxcbiAgfVxufVxuXG4vKiogXHU2QTIxXHU1NzhCXHU0RkE3XHU3NzBCXHU1MjMwXHU3Njg0XHU5MDA5XHU1MzNBXHU2ODA3XHU3QjdFXHU2NTg3XHU2NzJDXHUzMDAyICovXG5mdW5jdGlvbiBzZWxlY3Rpb25UYWcoaW5mbykge1xuICByZXR1cm4gYDxzZWwgZmlsZT1cIiR7aW5mby5wYXRofVwiIGxpbmVzPVwiJHtpbmZvLmxpbmVzfVwiPlxcbiR7aW5mby5ib2R5fVxcbjwvc2VsPmBcbn1cblxuLyoqIFx1NjI4QVx1ODM0OVx1N0EzRlx1OTFDQ1x1NzY4NCA8ZmlsZT4vPHNlbD4gXHU2ODA3XHU3QjdFXHU4OUUzXHU2NzkwXHU2MjEwIGNoaXAgXHU2M0NGXHU4RkYwXHVGRjA4ZG9jayBcdTRFMEVcdTVCRjlcdThCRERcdTZDMTRcdTZDRTFcdTUxNzFcdTc1MjhcdUZGMDlcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZU1lbnRpb25zKGRyYWZ0KSB7XG4gIGNvbnN0IHRleHQgPSBTdHJpbmcoZHJhZnQgfHwgJycpXG4gIGNvbnN0IGZvdW5kID0gW11cbiAgY29uc3Qgc2VlbiA9IG5ldyBTZXQoKVxuICBjb25zdCBmaWxlUmUgPSAvPGZpbGU+KFtePF0rKTxcXC9maWxlPi9nXG4gIGxldCBtYXRjaFxuICB3aGlsZSAoKG1hdGNoID0gZmlsZVJlLmV4ZWModGV4dCkpICE9PSBudWxsKSB7XG4gICAgY29uc3QgcGF0aCA9IG1hdGNoWzFdLnRyaW0oKVxuICAgIGlmICghcGF0aCB8fCBzZWVuLmhhcyhgZmlsZToke3BhdGh9YCkpIGNvbnRpbnVlXG4gICAgc2Vlbi5hZGQoYGZpbGU6JHtwYXRofWApXG4gICAgZm91bmQucHVzaCh7XG4gICAgICBraW5kOiAnZmlsZScsXG4gICAgICBpZDogYGZpbGU6JHtwYXRofWAsXG4gICAgICBwYXRoLFxuICAgICAgbmFtZTogcGF0aC5zcGxpdCgnLycpLmZpbHRlcihCb29sZWFuKS5wb3AoKSB8fCBwYXRoLFxuICAgICAgcHJldmlldzogcGF0aCxcbiAgICAgIHN0YXJ0OiBtYXRjaC5pbmRleCxcbiAgICAgIGVuZDogbWF0Y2guaW5kZXggKyBtYXRjaFswXS5sZW5ndGgsXG4gICAgfSlcbiAgfVxuICBjb25zdCBzZWxSZSA9IC88c2VsXFxzK2ZpbGU9XCIoW15cIl0qKVwiXFxzK2xpbmVzPVwiKFteXCJdKilcIj4oW1xcc1xcU10qPyk8XFwvc2VsPi9nXG4gIHdoaWxlICgobWF0Y2ggPSBzZWxSZS5leGVjKHRleHQpKSAhPT0gbnVsbCkge1xuICAgIGNvbnN0IHBhdGggPSBtYXRjaFsxXVxuICAgIGNvbnN0IGxpbmVzID0gbWF0Y2hbMl1cbiAgICBjb25zdCBib2R5ID0gU3RyaW5nKG1hdGNoWzNdIHx8ICcnKS5yZXBsYWNlKC9eXFxuLywgJycpLnJlcGxhY2UoL1xcbiQvLCAnJylcbiAgICBmb3VuZC5wdXNoKHtcbiAgICAgIGtpbmQ6ICdxdW90ZScsXG4gICAgICBpZDogYHNlbDoke3BhdGh9OiR7bGluZXN9OiR7bWF0Y2guaW5kZXh9YCxcbiAgICAgIHBhdGgsXG4gICAgICBuYW1lOiBwYXRoLnNwbGl0KCcvJykuZmlsdGVyKEJvb2xlYW4pLnBvcCgpIHx8IHBhdGgsXG4gICAgICBsaW5lcyxcbiAgICAgIHByZXZpZXc6IGJvZHksXG4gICAgICBzdGFydDogbWF0Y2guaW5kZXgsXG4gICAgICBlbmQ6IG1hdGNoLmluZGV4ICsgbWF0Y2hbMF0ubGVuZ3RoLFxuICAgIH0pXG4gIH1cbiAgY29uc3QgYXRSZSA9IC8oXnxcXHMpQChbXlxcc0A8XSspL2dcbiAgd2hpbGUgKChtYXRjaCA9IGF0UmUuZXhlYyh0ZXh0KSkgIT09IG51bGwpIHtcbiAgICBjb25zdCBwYXRoID0gbWF0Y2hbMl1cbiAgICBpZiAoIXBhdGggfHwgc2Vlbi5oYXMoYGZpbGU6JHtwYXRofWApKSBjb250aW51ZVxuICAgIHNlZW4uYWRkKGBmaWxlOiR7cGF0aH1gKVxuICAgIGZvdW5kLnB1c2goe1xuICAgICAga2luZDogJ2ZpbGUnLFxuICAgICAgaWQ6IGBmaWxlOiR7cGF0aH1gLFxuICAgICAgcGF0aCxcbiAgICAgIG5hbWU6IHBhdGguc3BsaXQoJy8nKS5maWx0ZXIoQm9vbGVhbikucG9wKCkgfHwgcGF0aCxcbiAgICAgIHByZXZpZXc6IHBhdGgsXG4gICAgICBzdGFydDogbWF0Y2guaW5kZXggKyAobWF0Y2hbMV0/Lmxlbmd0aCA/PyAwKSxcbiAgICAgIGVuZDogbWF0Y2guaW5kZXggKyBtYXRjaFswXS5sZW5ndGgsXG4gICAgfSlcbiAgfVxuICByZXR1cm4gZm91bmRcbn1cblxuLyoqXG4gKiBcdTY1RTdcdTcyNDhcdTdFQUYgdGV4dGFyZWEgXHU4RjkzXHU1MTY1XHU2ODQ2XHU3Njg0XHU2M0EyXHU2RDRCXHVGRjBDXHU1M0VBXHU3RUQ5XHU4MUVBXHU1QjlBXHU0RTQ5IEAgXHU4M0RDXHU1MzU1XHVGRjA4bWVudGlvbi1tZW51LnRzXHVGRjA5XHU3NTI4XHUzMDAyXG4gKiBcdTczQjBcdTU3MjhcdThGRDlcdTY3NjFcdThERUZcdTVGODRcdTYyRkZcdTRFMERcdTUyMzBcdTUxNDNcdTdEMjBcdUZGMENAIFx1ODNEQ1x1NTM1NVx1OTcwMFx1ODk4MVx1NjUzOVx1NzUyOCBpbnB1dC5jYXB0dXJlSW5zZXJ0aW9uIFx1OEZDMVx1NzlGQlx1MzAwMlxuICovXG5leHBvcnQgZnVuY3Rpb24gY29tcG9zZXJUZXh0YXJlYSgpIHtcbiAgcmV0dXJuIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLWNvbXBvc2VyLWNhcmRdIHRleHRhcmVhJylcbiAgICB8fCBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdbZGF0YS1jb21wb3Nlci1zZWF0XSB0ZXh0YXJlYScpXG59XG5cbi8qKiBcdThGOTNcdTUxNjVcdTY4NDZcdTUzNjFcdTcyNDdcdTUxNDNcdTdEMjBcdUZGMDhcdTY1RTdcdTcyNDggQCBcdTgzRENcdTUzNTVcdTVCOUFcdTRGNERcdTMwMDFcdTYyRDZcdTY1M0VcdTlBRDhcdTRFQUVcdTc1MjhcdUZGMDlcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBjb21wb3NlckNhcmQoKSB7XG4gIHJldHVybiBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdbZGF0YS1jb21wb3Nlci1jYXJkXScpXG4gICAgfHwgZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtY29tcG9zZXItc2VhdF0nKVxufVxuXG4vKipcbiAqIFx1OEJGQlx1NUY1M1x1NTI0RFx1ODM0OVx1N0EzRlx1MzAwMlxuICogQHJldHVybnMgXHU4RDcwXHU4RjkzXHU1MTY1XHU2ODY1XHU3Njg0IGlucHV0LmRyYWZ0IFx1NUZFQlx1NzE2N1x1RkYxQlx1NjcyQVx1N0VEMVx1NUI5QVx1NjVGNlx1N0E3QVx1NEUzMlx1MzAwMlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVhZERyYWZ0KCkge1xuICB0cnkge1xuICAgIHJldHVybiBTdHJpbmcoYWN0aXZlQnJpZGdlKCk/LnJlYWREcmFmdD8uKCkgPz8gJycpXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiAnJ1xuICB9XG59XG5cbi8qKiBcdThCRkJcdTVGNTNcdTUyNERcdTgzNDlcdTdBM0ZcdTkxQ0NcdTc2ODQgY2hpcCBcdTUzM0FcdTk1RjRcdUZGMDhgaW5wdXQub2NjdXJyZW5jZXNgXHVGRjA5XHVGRjBDXHU3NTI4XHU2NzY1XHU4QkE0XHU1MUZBXHUzMDBDXHU1REYyXHU3RUNGXHU2NjJGIGNoaXBcdTMwMERcdTc2ODRcdTVGMTVcdTc1MjhcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiByZWFkT2NjdXJyZW5jZXMoKSB7XG4gIHRyeSB7XG4gICAgY29uc3QgbGlzdCA9IGFjdGl2ZUJyaWRnZSgpPy5yZWFkT2NjdXJyZW5jZXM/LigpXG4gICAgcmV0dXJuIEFycmF5LmlzQXJyYXkobGlzdCkgPyBsaXN0IDogW11cbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdXG4gIH1cbn1cblxuLyoqIFx1ODM0OVx1N0EzRlx1OTFDQ1x1OEZEOFx1NkNBMVx1ODhBQiBjaGlwIFx1ODk4Nlx1NzZENlx1NzY4NFx1NjgwN1x1N0I3RVx1RkYwOFx1NEYxQVx1OEJERFx1NTIwN1x1NTZERVx1Njc2NVx1NTQwRVx1ODhBQlx1NjJDRFx1NUU3M1x1NzY4NFx1OTBBM1x1NjI3OVx1RkYwOVx1MzAwMiAqL1xuZnVuY3Rpb24gZmxhdFRhZ3MoZHJhZnQpIHtcbiAgY29uc3Qgb2NjdXJyZW5jZXMgPSByZWFkT2NjdXJyZW5jZXMoKVxuICByZXR1cm4gcGFyc2VNZW50aW9ucyhkcmFmdCkuZmlsdGVyKChtYXJrKSA9PiAhb2NjdXJyZW5jZXMuc29tZSgob2NjKSA9PiAoXG4gICAgbWFyay5zdGFydCA8IG9jYy5vZmZzZXQgKyBvY2MubGVuZ3RoICYmIG9jYy5vZmZzZXQgPCBtYXJrLmVuZFxuICApKSlcbn1cblxuLyoqIFx1NjU3NFx1NEUzMlx1NjZGRlx1NjM2Mlx1ODM0OVx1N0EzRlx1RkYwOFx1NTUyRlx1NEUwMFx1NTE5OVx1NTE2NVx1NTNFM1x1RkYwOVx1RkYxQlx1OEY5M1x1NTE2NVx1Njg2NVx1NkNBMVx1N0VEMVx1NUI5QVx1NjVGNlx1NEUwRFx1NTE5OVx1NUU3Nlx1OEZENFx1NTZERSBmYWxzZVx1MzAwMiAqL1xuZnVuY3Rpb24gd3JpdGVEcmFmdChuZXh0KSB7XG4gIGNvbnN0IHRleHQgPSBTdHJpbmcobmV4dCB8fCAnJylcbiAgY29uc3QgY3VycmVudCA9IGFjdGl2ZUJyaWRnZSgpXG4gIGlmICh0eXBlb2YgY3VycmVudD8uc2V0RHJhZnQgIT09ICdmdW5jdGlvbicpIHJldHVybiBmYWxzZVxuICBjdXJyZW50LnNldERyYWZ0KHRleHQpXG4gIHJldHVybiB0cnVlXG59XG5cbi8qKiBcdTYyRkNcdTYzQTVcdTRFMjRcdTZCQjVcdTgzNDlcdTdBM0ZcdUZGMENcdTkwN0ZcdTUxNERcdTY4MDdcdTdCN0VcdTRFMEVcdTZCNjNcdTY1ODdcdTdDOThcdTU3MjhcdTRFMDBcdThENzdcdTMwMDIgKi9cbmZ1bmN0aW9uIGpvaW5EcmFmdChjdXJyZW50LCBwaWVjZSkge1xuICBjb25zdCB0ZXh0ID0gU3RyaW5nKGN1cnJlbnQgfHwgJycpXG4gIGNvbnN0IGFkZCA9IFN0cmluZyhwaWVjZSB8fCAnJylcbiAgaWYgKCFhZGQpIHJldHVybiB0ZXh0XG4gIGlmICghdGV4dCkgcmV0dXJuIGFkZFxuICBjb25zdCBnYXAgPSAvXFxzJC8udGVzdCh0ZXh0KSA/ICcnIDogKGFkZC5zdGFydHNXaXRoKCdcXG4nKSA/ICcnIDogJyAnKVxuICByZXR1cm4gYCR7dGV4dH0ke2dhcH0ke2FkZH1gXG59XG5cbi8qKiBcdTVGNTNcdTUyNERcdTRGMUFcdThCRERcdTRGNUNcdTc1MjhcdTU3REZcdTc2ODQgY3R4XHVGRjA4XHU2RDNFXHU1M0QxIGNoaXAgXHU2M0QyXHU1MTY1XHU0RThCXHU0RUY2XHU4OTgxXHU3NTI4XHVGRjA5XHUzMDAyICovXG5mdW5jdGlvbiBjdXJyZW50U2Vzc2lvbkN0eCgpIHtcbiAgY29uc3QgaWQgPSBhY3RpdmVCcmlkZ2UoKT8uc2Vzc2lvbklkXG4gIGlmICghaWQpIHJldHVybiB1bmRlZmluZWRcbiAgcmV0dXJuIHBsdWdpbkN0eD8uZ2V0Py4oJ3Nlc3Npb25zJyk/LnNjb3BlPy4oaWQpXG59XG5cbi8qKiBcdTVGMTVcdTc1MjhcdTYzQ0ZcdThGRjAgLT4gXHU3NjdCXHU4QkIwXHU4ODY4XHU4QkIwXHU1RjU1XHVGRjA4XHU2MEFDXHU1MDVDXHU5ODg0XHU4OUM4XHU0RTBFXHU3MEI5XHU1MUZCXHU1QjlBXHU0RjREXHU3NTI4XHVGRjA5XHUzMDAyICovXG5mdW5jdGlvbiByZWZlcmVuY2VNZXRhKHJlZmVyZW5jZSwgdGFnKSB7XG4gIHJldHVybiB7XG4gICAga2luZDogU3RyaW5nKHJlZmVyZW5jZS5raW5kIHx8ICdmaWxlJyksXG4gICAgbGFiZWw6IFN0cmluZyhyZWZlcmVuY2UubGFiZWwgfHwgdGFnKSxcbiAgICBwYXRoOiBTdHJpbmcocmVmZXJlbmNlLnBhdGggfHwgJycpLFxuICAgIGxpbmVzOiBTdHJpbmcocmVmZXJlbmNlLmxpbmVzIHx8ICcnKSxcbiAgICBwcmV2aWV3OiBTdHJpbmcocmVmZXJlbmNlLnByZXZpZXcgfHwgJycpLFxuICAgIGFiczogU3RyaW5nKHJlZmVyZW5jZS5hYnMgfHwgJycpLFxuICB9XG59XG5cbi8qKiBcdTZEM0VcdTUzRDFcdTRFMDBcdTZCMjEgY2hpcCBcdTYzRDJcdTUxNjVcdUZGMDhzcGFuIFx1NEUwRVx1NzY3Qlx1OEJCMFx1NzUzMVx1OEMwM1x1NzUyOFx1NjVCOVx1NTFDNlx1NTkwN1x1RkYwOVx1MzAwMiAqL1xuZnVuY3Rpb24gZGlzcGF0Y2hDaGlwKHNlc3Npb25DdHgsIHNwYW4sIHJlZiwgcmVmZXJlbmNlLCB0YWcpIHtcbiAgcmV0dXJuIHNlc3Npb25DdHguYmFpbChzZXNzaW9uQ3R4LCAnc2xhc2gvaW5wdXQtaW5zZXJ0LXJlZmVyZW5jZScsIHtcbiAgICByZWZlcmVuY2U6IHtcbiAgICAgIHNvdXJjZTogQ0hJUF9TT1VSQ0UsXG4gICAgICByZWYsXG4gICAgICBsYWJlbDogU3RyaW5nKHJlZmVyZW5jZS5sYWJlbCB8fCB0YWcpLFxuICAgICAgYXBwZWFyYW5jZTogcmVmZXJlbmNlLmFwcGVhcmFuY2UgfHwgJ2ZpbGUnLFxuICAgICAgY2xpcGJvYXJkVGV4dDogdGFnLFxuICAgIH0sXG4gICAgc3BhbixcbiAgfSkgPT09IHRydWVcbn1cblxuLyoqXG4gKiBcdTRGNUNcdTRFM0FcdTc3MUYgY2hpcCBcdTYzRDJcdTUxNjVcdTRFMDBcdTY3NjFcdTVGMTVcdTc1MjhcdTMwMDJcbiAqIGNoaXAgXHU1M0VBXHU1MzYwXHU0RTAwXHU0RTJBXHU4MjgyXHU3MEI5XHVGRjBDXHU3RjE2XHU4RjkxXHU1NjY4XHU5MUNDXHU0RTBEXHU1MThEXHU1MUZBXHU3M0IwIDxmaWxlPi88c2VsPiBcdTUzOUZcdTY1ODdcdUZGMUJcdTYzRDBcdTRFQTRcdTY1RjZcdTc1MzEgY29kZWMgXHU4RkQ4XHU1MzlGXHU2ODA3XHU3QjdFXHUzMDAyXG4gKiBAcmV0dXJucyBcdThGOTNcdTUxNjVcdTY4NDZcdTY2MkZcdTU0MjZcdTc3MUZcdTc2ODRcdTYzRDJcdTUxNjVcdTRFODYgY2hpcFx1MzAwMlxuICovXG5mdW5jdGlvbiBpbnNlcnRSZWZlcmVuY2VDaGlwKHJlZmVyZW5jZSkge1xuICBjb25zdCB0YWcgPSBTdHJpbmcocmVmZXJlbmNlPy50YWcgfHwgJycpXG4gIGlmICghdGFnKSByZXR1cm4gZmFsc2VcbiAgLy8gXHU2Q0ExXHU2NzA5XHU1RThGXHU1MjE3XHU1MzE2XHU2NzY1XHU2RTkwXHU2NUY2XHU2M0QyIGNoaXAgXHU0RjFBXHU4QkE5XHU2M0QwXHU0RUE0XHU4OEFCIERTSCBcdTYyRDJcdTdFRERcdUZGMENcdTVCODFcdTUzRUZcdTkwMDBcdTU2REVcdTY1ODdcdTY3MkNcdTY4MDdcdTdCN0VcbiAgaWYgKCFpc1JlZmVyZW5jZVNvdXJjZVJlYWR5KCkpIHJldHVybiBmYWxzZVxuICBjb25zdCBzZXNzaW9uQ3R4ID0gY3VycmVudFNlc3Npb25DdHgoKVxuICBjb25zdCBjdXJyZW50ID0gYWN0aXZlQnJpZGdlKClcbiAgaWYgKCFzZXNzaW9uQ3R4Py5iYWlsIHx8IHR5cGVvZiBjdXJyZW50Py5jYXB0dXJlSW5zZXJ0aW9uICE9PSAnZnVuY3Rpb24nKSByZXR1cm4gZmFsc2VcbiAgbGV0IHNwYW5cbiAgdHJ5IHtcbiAgICBzcGFuID0gY3VycmVudC5jYXB0dXJlSW5zZXJ0aW9uKClcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cbiAgaWYgKCFzcGFuKSByZXR1cm4gZmFsc2VcbiAgY29uc3QgcmVmID0gcmVtZW1iZXJSZWZlcmVuY2UodGFnLCByZWZlcmVuY2VNZXRhKHJlZmVyZW5jZSwgdGFnKSlcbiAgaWYgKCFyZWYpIHJldHVybiBmYWxzZVxuICB0cnkge1xuICAgIHJldHVybiBkaXNwYXRjaENoaXAoc2Vzc2lvbkN0eCwgc3BhbiwgcmVmLCByZWZlcmVuY2UsIHRhZylcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cbn1cblxuLyoqXG4gKiBcdTYzRDJcdTUxNjVcdTRFMDBcdTY3NjFcdTVGMTVcdTc1MjhcdUZGMUFcdTUxNDhcdThCRDUgY2hpcFx1RkYwQ1x1NTkzMVx1OEQyNVx1OTAwMFx1NTZERVx1N0VBRlx1NjU4N1x1NjcyQ1x1NjgwN1x1N0I3RVx1MzAwMlxuICogQHBhcmFtIHJlZmVyZW5jZSBgeyBsYWJlbCwgdGFnLCBhcHBlYXJhbmNlLCBraW5kLCBwYXRoLCBsaW5lcywgcHJldmlldywgYWJzIH1gXHUzMDAyXG4gKiBAcmV0dXJucyBcdTY2MkZcdTU0MjZcdTUxOTlcdTUxNjVcdTYyMTBcdTUyOUZcdTMwMDJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGluc2VydENvbXBvc2VyUmVmZXJlbmNlKHJlZmVyZW5jZSkge1xuICBjb25zdCB0YWcgPSBTdHJpbmcocmVmZXJlbmNlPy50YWcgfHwgJycpXG4gIGlmICghdGFnKSByZXR1cm4gZmFsc2VcbiAgaWYgKGluc2VydFJlZmVyZW5jZUNoaXAocmVmZXJlbmNlKSkgcmV0dXJuIHRydWVcbiAgcmV0dXJuIGluc2VydENvbXBvc2VyVGV4dCh0YWcuZW5kc1dpdGgoJ1xcbicpID8gdGFnIDogYCR7dGFnfSBgKVxufVxuXG4vKiogXHU4RkZEXHU1MkEwXHU0RTAwXHU2QkI1XHU3RUFGXHU2NTg3XHU2NzJDXHU1MjMwXHU4MzQ5XHU3QTNGXHU2NzJCXHU1QzNFXHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gaW5zZXJ0Q29tcG9zZXJUZXh0KHBpZWNlKSB7XG4gIGNvbnN0IGFkZCA9IFN0cmluZyhwaWVjZSB8fCAnJylcbiAgaWYgKCFhZGQpIHJldHVybiBmYWxzZVxuICByZXR1cm4gd3JpdGVEcmFmdChqb2luRHJhZnQocmVhZERyYWZ0KCksIGFkZC5lbmRzV2l0aCgnXFxuJykgPyBhZGQgOiBgJHthZGR9IGApKVxufVxuXG4vKiogXHU2M0QyXHU1MTY1XHU0RTAwXHU0RTJBXHU2NTg3XHU0RUY2L1x1NzZFRVx1NUY1NVx1NUYxNVx1NzUyOFx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGluc2VydEZpbGVNZW50aW9uKHBhdGgpIHtcbiAgY29uc3QgdGFnID0gZmlsZVRhZyhwYXRoKVxuICBpZiAoIXRhZykgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IHJlbCA9IFN0cmluZyhwYXRoIHx8ICcnKS5yZXBsYWNlKC9cXFxcL2csICcvJykucmVwbGFjZSgvXFwvJC8sICcnKVxuICBjb25zdCBuYW1lID0gcmVsLnNwbGl0KCcvJykuZmlsdGVyKEJvb2xlYW4pLnBvcCgpIHx8IHJlbFxuICBjb25zdCBpc0RpcmVjdG9yeSA9IFN0cmluZyhwYXRoIHx8ICcnKS5yZXBsYWNlKC9cXFxcL2csICcvJykuZW5kc1dpdGgoJy8nKVxuICByZXR1cm4gaW5zZXJ0Q29tcG9zZXJSZWZlcmVuY2Uoe1xuICAgIGtpbmQ6ICdmaWxlJyxcbiAgICBsYWJlbDogaXNEaXJlY3RvcnkgPyBgJHtuYW1lfS9gIDogbmFtZSxcbiAgICB0YWcsXG4gICAgcGF0aDogcmVsLFxuICAgIHByZXZpZXc6IHJlbCxcbiAgICBhcHBlYXJhbmNlOiBpc0RpcmVjdG9yeSA/ICdmb2xkZXInIDogJ2ZpbGUnLFxuICB9KVxufVxuXG4vKipcbiAqIFx1NjI4QVx1ODM0OVx1N0EzRlx1OTFDQ1x1ODhBQlx1NjJDRFx1NUU3M1x1NjIxMFx1NjU4N1x1NjcyQ1x1NzY4NFx1NUYxNVx1NzUyOFx1OTFDRFx1NjVCMFx1NTNEOFx1NTZERSBjaGlwXHUzMDAyXG4gKlxuICogXHU0RjFBXHU4QkREXHU1MjA3XHU4RDcwXHU1MThEXHU1MjA3XHU1NkRFXHU2NzY1XHU2NUY2XHVGRjBDRFNIIFx1NzUyOFx1ODM0OVx1N0EzRlx1NjI5NVx1NUY3MVx1RkYwOGNoaXAgXHU1REYyXHU2NjJGXHU2NTg3XHU2NzJDXHVGRjA5XHU5MUNEXHU2NUIwIHNldERyYWZ0XHVGRjBDY2hpcCBcdTVDMzFcdTZDQTFcdTRFODZcdUZGMUJcbiAqIFx1OEZEOVx1OTFDQ1x1NjI4QVx1NkJDRlx1NEUyQVx1NjgwN1x1N0I3RVx1NTMzQVx1OTVGNFx1NjM2Mlx1NTZERSBjaGlwXHUzMDAyXHU0RUNFXHU1M0YzXHU1RjgwXHU1REU2XHU2NkZGXHU2MzYyXHVGRjFBXHU1M0YzXHU0RkE3XHU3Njg0XHU2NTM5XHU1MkE4XHU0RTBEXHU1RjcxXHU1NENEXHU1REU2XHU0RkE3XHU1MDRGXHU3OUZCXHUzMDAyXG4gKiBcdTUzRUFcdTU3MjhcdTMwMENcdTY1NzRcdTRFRkRcdTgzNDlcdTdBM0ZcdTZDQTFcdTY3MDkgY2hpcFx1MzAwRFx1NjVGNlx1NTA1QVx1RkYwQ1x1NkI2NFx1NjVGNlx1NjhDMFx1NkQ0Qlx1NTc1MFx1NjgwN1x1NEUwRVx1NjU4N1x1NjcyQ1x1NTc1MFx1NjgwN1x1NEUwMFx1ODFGNFx1RkYwQ1x1NTA0Rlx1NzlGQlx1NjI0RFx1NTNFRlx1OTc2MFx1MzAwMlxuICogQHJldHVybnMgXHU2NjJGXHU1NDI2XHU2MzYyXHU1NkRFXHU0RTg2XHU4MUYzXHU1QzExXHU0RTAwXHU2NzYxXHUzMDAyXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWNoaXBDb21wb3NlclRhZ3MoKSB7XG4gIGlmICghaXNSZWZlcmVuY2VTb3VyY2VSZWFkeSgpKSByZXR1cm4gZmFsc2VcbiAgY29uc3Qgc2Vzc2lvbkN0eCA9IGN1cnJlbnRTZXNzaW9uQ3R4KClcbiAgY29uc3QgY3VycmVudCA9IGFjdGl2ZUJyaWRnZSgpXG4gIGlmICghc2Vzc2lvbkN0eD8uYmFpbCB8fCB0eXBlb2YgY3VycmVudD8uY2FwdHVyZUluc2VydGlvbiAhPT0gJ2Z1bmN0aW9uJykgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IGRyYWZ0ID0gcmVhZERyYWZ0KClcbiAgaWYgKCFkcmFmdC5pbmNsdWRlcygnPCcpIHx8IHJlYWRPY2N1cnJlbmNlcygpLmxlbmd0aCA+IDApIHJldHVybiBmYWxzZVxuICBjb25zdCBtYXJrcyA9IGZsYXRUYWdzKGRyYWZ0KVxuICBpZiAoIW1hcmtzLmxlbmd0aCkgcmV0dXJuIGZhbHNlXG4gIGxldCBhcHBsaWVkID0gMFxuICBmb3IgKGxldCBpbmRleCA9IG1hcmtzLmxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4IC09IDEpIHtcbiAgICBjb25zdCBtYXJrID0gbWFya3NbaW5kZXhdXG4gICAgY29uc3QgdGFnID0gZHJhZnQuc2xpY2UobWFyay5zdGFydCwgbWFyay5lbmQpXG4gICAgaWYgKCF0YWcpIGNvbnRpbnVlXG4gICAgbGV0IHJldlxuICAgIHRyeSB7XG4gICAgICByZXYgPSBjdXJyZW50LmNhcHR1cmVJbnNlcnRpb24oKT8uZHJhZnRSZXZcbiAgICB9IGNhdGNoIHtcbiAgICAgIGJyZWFrXG4gICAgfVxuICAgIGlmICh0eXBlb2YgcmV2ICE9PSAnbnVtYmVyJykgYnJlYWtcbiAgICBjb25zdCByZWZlcmVuY2UgPSBtYXJrUmVmZXJlbmNlKG1hcmssIHRhZylcbiAgICBjb25zdCByZWYgPSByZW1lbWJlclJlZmVyZW5jZSh0YWcsIHJlZmVyZW5jZU1ldGEocmVmZXJlbmNlLCB0YWcpKVxuICAgIGlmICghcmVmKSBicmVha1xuICAgIGxldCBvayA9IGZhbHNlXG4gICAgdHJ5IHtcbiAgICAgIG9rID0gZGlzcGF0Y2hDaGlwKHNlc3Npb25DdHgsIHsgc3RhcnQ6IG1hcmsuc3RhcnQsIGVuZDogbWFyay5lbmQsIGRyYWZ0UmV2OiByZXYgfSwgcmVmLCByZWZlcmVuY2UsIHRhZylcbiAgICB9IGNhdGNoIHtcbiAgICAgIG9rID0gZmFsc2VcbiAgICB9XG4gICAgaWYgKCFvaykgYnJlYWtcbiAgICBhcHBsaWVkICs9IDFcbiAgfVxuICByZXR1cm4gYXBwbGllZCA+IDBcbn1cblxuLyoqIFx1ODM0OVx1N0EzRlx1OTFDQ1x1ODhBQlx1NjJDRFx1NUU3M1x1NzY4NFx1NjgwN1x1N0I3RVx1NTMzQVx1OTVGNCAtPiBcdTVGMTVcdTc1MjhcdTYzQ0ZcdThGRjBcdUZGMDhcdTk4ODRcdTg5QzgvXHU1QjlBXHU0RjREXHU5NzAwXHU4OTgxXHU3Njg0XHU2NzY1XHU2RTkwXHU0RkUxXHU2MDZGXHVGRjA5XHUzMDAyICovXG5mdW5jdGlvbiBtYXJrUmVmZXJlbmNlKG1hcmssIHRhZykge1xuICBpZiAobWFyay5raW5kID09PSAncXVvdGUnKSB7XG4gICAgY29uc3QgcmVwbHkgPSBtYXJrLnBhdGggPT09IFJFUExZX09SSUdJTlxuICAgIGNvbnN0IG5hbWUgPSByZXBseSA/IFJFUExZX09SSUdJTiA6IChtYXJrLm5hbWUgfHwgbWFyay5wYXRoKVxuICAgIHJldHVybiB7XG4gICAgICBraW5kOiByZXBseSA/ICdyZXBseScgOiAnY2FudmFzJyxcbiAgICAgIGxhYmVsOiBgJHtuYW1lfSAke21hcmsubGluZXN9YC50cmltKCksXG4gICAgICBwYXRoOiBtYXJrLnBhdGgsXG4gICAgICBsaW5lczogbWFyay5saW5lcyxcbiAgICAgIHByZXZpZXc6IG1hcmsucHJldmlldyxcbiAgICAgIHRhZyxcbiAgICAgIGFwcGVhcmFuY2U6ICdmaWxlJyxcbiAgICB9XG4gIH1cbiAgY29uc3QgaXNEaXJlY3RvcnkgPSBTdHJpbmcobWFyay5wYXRoIHx8ICcnKS5lbmRzV2l0aCgnLycpXG4gIHJldHVybiB7XG4gICAga2luZDogJ2ZpbGUnLFxuICAgIGxhYmVsOiBtYXJrLm5hbWUgPyAoaXNEaXJlY3RvcnkgPyBgJHttYXJrLm5hbWV9L2AgOiBtYXJrLm5hbWUpIDogbWFyay5wYXRoLFxuICAgIHBhdGg6IG1hcmsucGF0aCxcbiAgICBwcmV2aWV3OiBtYXJrLnBhdGgsXG4gICAgdGFnLFxuICAgIGFwcGVhcmFuY2U6IGlzRGlyZWN0b3J5ID8gJ2ZvbGRlcicgOiAnZmlsZScsXG4gIH1cbn1cblxuLyoqIFx1NjhDMFx1NkQ0Qlx1NTE0OVx1NjgwN1x1NTI0RFx1NUMxQVx1NjcyQVx1OTVFRFx1NTQwOFx1NzY4NCBAXHU2N0U1XHU4QkUyXHVGRjA4XHU3QTdBXHU3NjdEXHU2MjE2XHU4ODRDXHU5OTk2XHU1NDBFXHU3Njg0IEBcdUZGMDlcdTMwMDJcdTY1RTdcdTcyNDggQCBcdTgzRENcdTUzNTVcdTc1MjhcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBkZXRlY3RBdFF1ZXJ5KHRleHQsIGNhcmV0KSB7XG4gIGNvbnN0IGJlZm9yZSA9IFN0cmluZyh0ZXh0IHx8ICcnKS5zbGljZSgwLCBNYXRoLm1heCgwLCBjYXJldCA/PyAwKSlcbiAgY29uc3QgbWF0Y2ggPSBiZWZvcmUubWF0Y2goLyhefFtcXHNcXG5dKUAoW15cXHNAPF0qKSQvKVxuICBpZiAoIW1hdGNoIHx8IG1hdGNoLmluZGV4ID09IG51bGwpIHJldHVybiBudWxsXG4gIGNvbnN0IHByZWZpeCA9IG1hdGNoWzFdIHx8ICcnXG4gIGNvbnN0IHN0YXJ0ID0gbWF0Y2guaW5kZXggKyBwcmVmaXgubGVuZ3RoXG4gIHJldHVybiB7IHN0YXJ0LCBxdWVyeTogbWF0Y2hbMl0gfHwgJycsIGVuZDogY2FyZXQgPz8gYmVmb3JlLmxlbmd0aCB9XG59XG5cbi8qKiBcdTc1MjhcdTY1ODdcdTRFRjZcdTY4MDdcdTdCN0VcdTY2RkZcdTYzNjJcdTVGNTNcdTUyNEQgQFx1NjdFNVx1OEJFMlx1RkYwQ1x1OTA3Rlx1NTE0RFx1NTE4RFx1OEZGRFx1NTJBMFx1NEUwMFx1NEVGRFx1OERFRlx1NUY4NFx1MzAwMlx1NjVFN1x1NzI0OCBAIFx1ODNEQ1x1NTM1NVx1NzUyOFx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlcGxhY2VBdFF1ZXJ5V2l0aEZpbGUocGF0aCkge1xuICBjb25zdCB0b2tlbiA9IGAke2ZpbGVUYWcocGF0aCl9IGBcbiAgaWYgKCF0b2tlbi50cmltKCkpIHJldHVybiBmYWxzZVxuICBjb25zdCBhcmVhID0gY29tcG9zZXJUZXh0YXJlYSgpXG4gIGNvbnN0IGN1cnJlbnQgPSByZWFkRHJhZnQoKVxuICBjb25zdCBjYXJldCA9IGFyZWE/LnNlbGVjdGlvblN0YXJ0ID8/IGN1cnJlbnQubGVuZ3RoXG4gIGNvbnN0IGZvdW5kID0gZGV0ZWN0QXRRdWVyeShjdXJyZW50LCBjYXJldClcbiAgaWYgKCFmb3VuZCkgcmV0dXJuIGluc2VydEZpbGVNZW50aW9uKHBhdGgpXG4gIHdyaXRlRHJhZnQoYCR7Y3VycmVudC5zbGljZSgwLCBmb3VuZC5zdGFydCl9JHt0b2tlbn0ke2N1cnJlbnQuc2xpY2UoZm91bmQuZW5kKX1gKVxuICByZXR1cm4gdHJ1ZVxufVxuXG4vKiogXHU2MjhBXHU3NTNCXHU2NzdGXHU0RUUzXHU3ODAxXHU1MzNBXHU5MDA5XHU1MzNBXHU1MTk5XHU2MjEwXHU1RjE1XHU3NTI4XHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gaW5zZXJ0U2VsZWN0aW9uTWVudGlvbih0YWIsIHRleHQsIHN0YXJ0LCBlbmQpIHtcbiAgY29uc3QgZnJvbSA9IE1hdGgubWluKE51bWJlcihzdGFydCkgfHwgMCwgTnVtYmVyKGVuZCkgfHwgMClcbiAgY29uc3QgdG8gPSBNYXRoLm1heChOdW1iZXIoc3RhcnQpIHx8IDAsIE51bWJlcihlbmQpIHx8IDApXG4gIGNvbnN0IGluZm8gPSBzZWxlY3Rpb25JbmZvKHRhYiwgdGV4dCwgZnJvbSwgdG8pXG4gIGlmICghaW5mbykgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IG5hbWUgPSBpbmZvLnBhdGguc3BsaXQoJy8nKS5maWx0ZXIoQm9vbGVhbikucG9wKCkgfHwgJ1x1OTAwOVx1NEUyRCdcbiAgY29uc3Qgcm9vdCA9IFN0cmluZyh0YWIucm9vdCB8fCAnJykucmVwbGFjZSgvXFxcXC9nLCAnLycpLnJlcGxhY2UoL1xcLyQvLCAnJylcbiAgcmV0dXJuIGluc2VydENvbXBvc2VyUmVmZXJlbmNlKHtcbiAgICBraW5kOiAnY2FudmFzJyxcbiAgICBsYWJlbDogYCR7bmFtZX0gJHtpbmZvLmxpbmVzfWAsXG4gICAgdGFnOiBzZWxlY3Rpb25UYWcoaW5mbyksXG4gICAgcGF0aDogaW5mby5wYXRoLFxuICAgIGxpbmVzOiBpbmZvLmxpbmVzLFxuICAgIHByZXZpZXc6IGluZm8uYm9keSxcbiAgICBhYnM6IHJvb3QgPyBgJHtyb290fS8ke2luZm8ucGF0aH1gIDogaW5mby5wYXRoLFxuICAgIGFwcGVhcmFuY2U6ICdmaWxlJyxcbiAgfSlcbn1cblxuLyoqIFx1NjI4QSBBSSBcdTU2REVcdTU5MERcdTkxQ0NcdTc2ODRcdTkwMDlcdTUzM0FcdTUxOTlcdTYyMTBcdTVGMTVcdTc1MjhcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBpbnNlcnRSZXBseVF1b3RlKHRleHQpIHtcbiAgY29uc3QgYm9keSA9IFN0cmluZyh0ZXh0IHx8ICcnKS5yZXBsYWNlKC9cXHMrJC8sICcnKVxuICBpZiAoIWJvZHkudHJpbSgpKSByZXR1cm4gZmFsc2VcbiAgY29uc3QgbGluZXMgPSBib2R5LnNwbGl0KCdcXG4nKS5sZW5ndGhcbiAgY29uc3QgcmFuZ2UgPSBsaW5lcyA+IDEgPyBgTDEtTCR7bGluZXN9YCA6ICdMMSdcbiAgcmV0dXJuIGluc2VydENvbXBvc2VyUmVmZXJlbmNlKHtcbiAgICBraW5kOiAncmVwbHknLFxuICAgIGxhYmVsOiBgJHtSRVBMWV9PUklHSU59ICR7cmFuZ2V9YCxcbiAgICB0YWc6IGA8c2VsIGZpbGU9XCIke1JFUExZX09SSUdJTn1cIiBsaW5lcz1cIiR7cmFuZ2V9XCI+XFxuJHtib2R5fVxcbjwvc2VsPmAsXG4gICAgcGF0aDogUkVQTFlfT1JJR0lOLFxuICAgIGxpbmVzOiByYW5nZSxcbiAgICBwcmV2aWV3OiBib2R5LFxuICAgIGFwcGVhcmFuY2U6ICdmaWxlJyxcbiAgfSlcbn1cblxuLyoqIFx1NjJENlx1NjJGRFx1OEY3RFx1ODM3N1x1RkYxQVx1NjI4QVx1NjU4N1x1NEVGNlx1NjNDRlx1OEZGMFx1NTg1RVx1OEZEQlx1ODFFQVx1NUI5QVx1NEU0OSBNSU1FXHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gZmlsZURyYWdQYXlsb2FkKGZpbGUpIHtcbiAgcmV0dXJuIHtcbiAgICBuYW1lOiBmaWxlLm5hbWUsXG4gICAgcGF0aDogZmlsZS5wYXRoLFxuICAgIGlzRGlyZWN0b3J5OiBCb29sZWFuKGZpbGUuaXNEaXJlY3RvcnkpLFxuICAgIHJvb3Q6IGZpbGUucm9vdCB8fCAnJyxcbiAgfVxufVxuXG4vKiogXHU1RjAwXHU1OUNCXHU2MkQ2XHU2MkZEXHU2NUY2XHU1MTk5XHU1MTY1XHU4MUVBXHU1QjlBXHU0RTQ5IE1JTUUgXHU0RTBFXHU3RUFGXHU2NTg3XHU2NzJDXHU2ODA3XHU3QjdFXHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gd3JpdGVGaWxlRHJhZyhldmVudCwgZmlsZSkge1xuICBjb25zdCBwYXlsb2FkID0gZmlsZURyYWdQYXlsb2FkKGZpbGUpXG4gIGNvbnN0IHRva2VuID0gZmlsZVRhZyhwYXlsb2FkLnBhdGgpXG4gIGV2ZW50LmRhdGFUcmFuc2Zlci5lZmZlY3RBbGxvd2VkID0gJ2NvcHknXG4gIGV2ZW50LmRhdGFUcmFuc2Zlci5zZXREYXRhKEZJTEVfTUlNRSwgSlNPTi5zdHJpbmdpZnkocGF5bG9hZCkpXG4gIGV2ZW50LmRhdGFUcmFuc2Zlci5zZXREYXRhKCd0ZXh0L3BsYWluJywgYCR7dG9rZW59IGApXG59XG5cbi8qKiBcdThCRkJcdTUzRDZcdTYyRDZcdTYyRkRcdThGN0RcdTgzNzdcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiByZWFkRmlsZURyYWcoZXZlbnQpIHtcbiAgY29uc3QgcmF3ID0gZXZlbnQuZGF0YVRyYW5zZmVyPy5nZXREYXRhKEZJTEVfTUlNRSlcbiAgaWYgKCFyYXcpIHJldHVybiBudWxsXG4gIHRyeSB7XG4gICAgY29uc3QgZGF0YSA9IEpTT04ucGFyc2UocmF3KVxuICAgIHJldHVybiBkYXRhPy5wYXRoID8gZGF0YSA6IG51bGxcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGxcbiAgfVxufVxuXG4vKiogXHU2NjJGXHU1NDI2XHU2NzJDXHU2M0QyXHU0RUY2XHU1M0QxXHU4RDc3XHU3Njg0XHU2NTg3XHU0RUY2XHU2MkQ2XHU2MkZEXHUzMDAyICovXG5leHBvcnQgZnVuY3Rpb24gaXNGaWxlRHJhZyhldmVudCkge1xuICByZXR1cm4gQXJyYXkuZnJvbShldmVudC5kYXRhVHJhbnNmZXI/LnR5cGVzIHx8IFtdKS5pbmNsdWRlcyhGSUxFX01JTUUpXG59XG5cbi8qKiBcdTYzMDdcdTk0ODhcdTY2MkZcdTU0MjZcdTg0M0RcdTU3MjhcdThGOTNcdTUxNjVcdTY4NDZcdTUzNjFcdTcyNDdcdTUxODVcdTMwMDIgKi9cbmZ1bmN0aW9uIG92ZXJDb21wb3NlcihldmVudCkge1xuICBjb25zdCBjYXJkID0gY29tcG9zZXJDYXJkKClcbiAgcmV0dXJuIEJvb2xlYW4oY2FyZCAmJiAoY2FyZCA9PT0gZXZlbnQudGFyZ2V0IHx8IGNhcmQuY29udGFpbnMoZXZlbnQudGFyZ2V0KSkpXG59XG5cbi8qKiBcdTdFRDFcdTVCOUFcdTY1ODdcdTRFRjZcdTYyRDZcdTUxNjVcdThGOTNcdTUxNjVcdTY4NDZcdUZGMDhcdTY1NzRcdTUzNjFcdTcyNDdcdTRFM0FcdTg0M0RcdTcwQjlcdUZGMDlcdTMwMDIgKi9cbmV4cG9ydCBmdW5jdGlvbiBiaW5kQ29tcG9zZXJEcm9wKCkge1xuICBjb25zdCBvbk92ZXIgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoIWlzRmlsZURyYWcoZXZlbnQpIHx8ICFvdmVyQ29tcG9zZXIoZXZlbnQpKSByZXR1cm5cbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgZXZlbnQuZGF0YVRyYW5zZmVyLmRyb3BFZmZlY3QgPSAnY29weSdcbiAgICBjb21wb3NlckNhcmQoKT8uY2xhc3NMaXN0LmFkZCgnd2YtY29tcG9zZXItZHJvcCcpXG4gIH1cbiAgY29uc3Qgb25MZWF2ZSA9IChldmVudCkgPT4ge1xuICAgIGlmICghaXNGaWxlRHJhZyhldmVudCkpIHJldHVyblxuICAgIGNvbnN0IGNhcmQgPSBjb21wb3NlckNhcmQoKVxuICAgIGlmICghY2FyZCkgcmV0dXJuXG4gICAgaWYgKGV2ZW50LnJlbGF0ZWRUYXJnZXQgJiYgY2FyZC5jb250YWlucyhldmVudC5yZWxhdGVkVGFyZ2V0KSkgcmV0dXJuXG4gICAgY2FyZC5jbGFzc0xpc3QucmVtb3ZlKCd3Zi1jb21wb3Nlci1kcm9wJylcbiAgfVxuICBjb25zdCBvbkRyb3AgPSAoZXZlbnQpID0+IHtcbiAgICBjb25zdCBjYXJkID0gY29tcG9zZXJDYXJkKClcbiAgICBjYXJkPy5jbGFzc0xpc3QucmVtb3ZlKCd3Zi1jb21wb3Nlci1kcm9wJylcbiAgICBpZiAoIW92ZXJDb21wb3NlcihldmVudCkpIHJldHVyblxuICAgIGNvbnN0IGZpbGUgPSByZWFkRmlsZURyYWcoZXZlbnQpXG4gICAgaWYgKCFmaWxlKSByZXR1cm5cbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKClcbiAgICBpbnNlcnRGaWxlTWVudGlvbihmaWxlLnBhdGgpXG4gIH1cbiAgY29uc3Qgb3B0cyA9IHsgY2FwdHVyZTogdHJ1ZSB9XG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2RyYWdvdmVyJywgb25PdmVyLCBvcHRzKVxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdkcmFnbGVhdmUnLCBvbkxlYXZlLCBvcHRzKVxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdkcm9wJywgb25Ecm9wLCBvcHRzKVxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2RyYWdvdmVyJywgb25PdmVyLCBvcHRzKVxuICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2RyYWdsZWF2ZScsIG9uTGVhdmUsIG9wdHMpXG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignZHJvcCcsIG9uRHJvcCwgb3B0cylcbiAgICBjb21wb3NlckNhcmQoKT8uY2xhc3NMaXN0LnJlbW92ZSgnd2YtY29tcG9zZXItZHJvcCcpXG4gIH1cbn1cbiIsICIvKipcclxuICogXHU2MjhBXHU1QkY5XHU4QkREXHU2QzE0XHU2Q0UxXHU5MUNDXHU3Njg0IDxmaWxlPi88c2VsPiBcdTYzNjJcdTYyMTBcdTY4MDdcdTdCN0VcdUZGMENcdTVFNzZcdTdFRDkgQUkgXHU1NkRFXHU1OTBEXHU5MDA5XHU1MzNBXHU1MkEwXHU0RTBBXHUzMDBDXHU2REZCXHU1MkEwXHU1MjMwXHU1QkY5XHU4QkREXHU2ODQ2XHUzMDBEXHUzMDAyXHJcbiAqL1xyXG4vLyBAdHMtbm9jaGVja1xyXG5pbXBvcnQgUmVhY3QsIHsgdXNlRWZmZWN0LCB1c2VTdGF0ZSB9IGZyb20gJ3JlYWN0J1xyXG5pbXBvcnQgeyBpbnNlcnRSZXBseVF1b3RlLCBwYXJzZU1lbnRpb25zIH0gZnJvbSAnLi9jb21wb3NlcidcclxuaW1wb3J0IHsgZm9sZGVySWNvblN2Zywgc2V0aUZpbGVJY29uIH0gZnJvbSAnLi9maWxlLWljb25zJ1xyXG5pbXBvcnQgeyBnZXRQcmVmcywgcmVzb2x2ZVRoZW1lIH0gZnJvbSAnLi9wcmVmcydcclxuXHJcbmNvbnN0IFNLSVAgPSAnLndmLWVkaXRvciwgLndmLXRyZWUsIC53Zi1tZW50aW9uLW1lbnUsIC53Zi1zZWxlY3QtYnViYmxlLCAud2YtZmlsZS1jaGlwLCBbZGF0YS1jb21wb3Nlci1jYXJkXSwgW2RhdGEtY29tcG9zZXItc2VhdF0sIHRleHRhcmVhLCBpbnB1dCdcclxuXHJcbmZ1bmN0aW9uIGZpbGVHbHlwaE5vZGUobmFtZSwgaXNEaXJlY3RvcnkpIHtcclxuICBjb25zdCB3cmFwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpXHJcbiAgd3JhcC5jbGFzc05hbWUgPSBpc0RpcmVjdG9yeSA/ICd3Zi1pY29uIHdmLWZpbGUtaWNvbicgOiAnd2YtaWNvbiB3Zi1zZXRpJ1xyXG4gIHdyYXAuc2V0QXR0cmlidXRlKCdhcmlhLWhpZGRlbicsICd0cnVlJylcclxuICBpZiAoaXNEaXJlY3RvcnkpIHtcclxuICAgIHdyYXAuaW5uZXJIVE1MID0gZm9sZGVySWNvblN2ZyhmYWxzZSlcclxuICAgIHJldHVybiB3cmFwXHJcbiAgfVxyXG4gIGNvbnN0IGljb24gPSBzZXRpRmlsZUljb24obmFtZSwgcmVzb2x2ZVRoZW1lKGdldFByZWZzKCkudGhlbWUpID09PSAnbGlnaHQnKVxyXG4gIHdyYXAuc3R5bGUuY29sb3IgPSBpY29uLmNvbG9yXHJcbiAgd3JhcC50ZXh0Q29udGVudCA9IGljb24uY2hhclxyXG4gIHJldHVybiB3cmFwXHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBtZW50aW9uQ2hpcEVsZW1lbnQoY2hpcCkge1xyXG4gIGNvbnN0IHF1b3RlID0gY2hpcC5raW5kID09PSAncXVvdGUnXHJcbiAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJylcclxuICBlbC5jbGFzc05hbWUgPSBgd2YtZmlsZS1jaGlwJHtxdW90ZSA/ICcgaXMtcXVvdGUnIDogJyd9YFxyXG4gIGVsLmRhdGFzZXQud2ZDaGlwID0gJzEnXHJcbiAgZWwudGl0bGUgPSBxdW90ZSA/IChjaGlwLnByZXZpZXcgfHwgY2hpcC5wYXRoKSA6IGNoaXAucGF0aFxyXG4gIC8vIFx1NjBBQ1x1NTA1Q1x1OTg4NFx1ODlDOCAvIFx1NzBCOVx1NTFGQlx1NUI5QVx1NEY0RFx1RkYwOHJlZmVyZW5jZS1wcmV2aWV3LnRzXHVGRjA5XHU0RUNFXHU4RkQ5XHU0RTlCIGRhdGEtKiBcdThCRkJcdTVGMTVcdTc1MjhcdTY3NjVcdTZFOTBcclxuICBlbC5kYXRhc2V0LndmS2luZCA9IHF1b3RlID8gJ3F1b3RlJyA6ICdmaWxlJ1xyXG4gIGVsLmRhdGFzZXQud2ZQYXRoID0gU3RyaW5nKGNoaXAucGF0aCB8fCAnJylcclxuICBlbC5kYXRhc2V0LndmTGluZXMgPSBTdHJpbmcoY2hpcC5saW5lcyB8fCAnJylcclxuICBlbC5kYXRhc2V0LndmUHJldmlldyA9IFN0cmluZyhjaGlwLnByZXZpZXcgfHwgJycpXHJcbiAgZWwuZGF0YXNldC53ZkxhYmVsID0gcXVvdGUgPyBgJHtjaGlwLm5hbWV9ICR7Y2hpcC5saW5lcyB8fCAnJ31gLnRyaW0oKSA6IFN0cmluZyhjaGlwLm5hbWUgfHwgY2hpcC5wYXRoIHx8ICcnKVxyXG4gIGVsLmFwcGVuZChmaWxlR2x5cGhOb2RlKGNoaXAubmFtZSwgQm9vbGVhbihjaGlwLnBhdGg/LmVuZHNXaXRoKCcvJykpKSlcclxuICBjb25zdCBraW5kID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpXHJcbiAga2luZC5jbGFzc05hbWUgPSAnd2YtZmlsZS1jaGlwLWtpbmQnXHJcbiAga2luZC50ZXh0Q29udGVudCA9IHF1b3RlID8gJ1x1OTAwOVx1NEUyRCcgOiAnQCdcclxuICBjb25zdCBsYWJlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKVxyXG4gIGxhYmVsLmNsYXNzTmFtZSA9ICd3Zi1maWxlLWNoaXAtbmFtZSdcclxuICBsYWJlbC50ZXh0Q29udGVudCA9IHF1b3RlID8gYCR7Y2hpcC5uYW1lfSAke2NoaXAubGluZXMgfHwgJyd9YC50cmltKCkgOiBjaGlwLm5hbWVcclxuICBlbC5hcHBlbmQoa2luZCwgbGFiZWwpXHJcbiAgcmV0dXJuIGVsXHJcbn1cclxuXHJcbmZ1bmN0aW9uIHNraXBwZWQobm9kZSkge1xyXG4gIGNvbnN0IGVsID0gbm9kZS5ub2RlVHlwZSA9PT0gMSA/IG5vZGUgOiBub2RlLnBhcmVudEVsZW1lbnRcclxuICByZXR1cm4gQm9vbGVhbihlbD8uY2xvc2VzdD8uKFNLSVApKVxyXG59XHJcblxyXG5mdW5jdGlvbiBkZWNvcmF0ZUN1c3RvbVRhZ3Mocm9vdCkge1xyXG4gIGNvbnN0IHRhZ3MgPSByb290LnF1ZXJ5U2VsZWN0b3JBbGwoJ2ZpbGUsIHNlbCcpXHJcbiAgZm9yIChjb25zdCB0YWcgb2YgdGFncykge1xyXG4gICAgaWYgKHNraXBwZWQodGFnKSB8fCB0YWcuY2xvc2VzdCgnW2RhdGEtd2YtY2hpcF0nKSkgY29udGludWVcclxuICAgIGNvbnN0IG5hbWUgPSB0YWcudGFnTmFtZS50b0xvd2VyQ2FzZSgpXHJcbiAgICBpZiAobmFtZSA9PT0gJ2ZpbGUnKSB7XHJcbiAgICAgIGNvbnN0IHBhdGggPSBTdHJpbmcodGFnLnRleHRDb250ZW50IHx8ICcnKS50cmltKClcclxuICAgICAgaWYgKCFwYXRoKSBjb250aW51ZVxyXG4gICAgICB0YWcucmVwbGFjZVdpdGgobWVudGlvbkNoaXBFbGVtZW50KHtcclxuICAgICAgICBraW5kOiAnZmlsZScsXHJcbiAgICAgICAgcGF0aCxcclxuICAgICAgICBuYW1lOiBwYXRoLnNwbGl0KCcvJykuZmlsdGVyKEJvb2xlYW4pLnBvcCgpIHx8IHBhdGgsXHJcbiAgICAgIH0pKVxyXG4gICAgICBjb250aW51ZVxyXG4gICAgfVxyXG4gICAgY29uc3QgcGF0aCA9IHRhZy5nZXRBdHRyaWJ1dGUoJ2ZpbGUnKSB8fCAnXHU5MDA5XHU0RTJEJ1xyXG4gICAgY29uc3QgbGluZXMgPSB0YWcuZ2V0QXR0cmlidXRlKCdsaW5lcycpIHx8ICcnXHJcbiAgICBjb25zdCBwcmV2aWV3ID0gU3RyaW5nKHRhZy50ZXh0Q29udGVudCB8fCAnJykudHJpbSgpXHJcbiAgICB0YWcucmVwbGFjZVdpdGgobWVudGlvbkNoaXBFbGVtZW50KHtcclxuICAgICAga2luZDogJ3F1b3RlJyxcclxuICAgICAgcGF0aCxcclxuICAgICAgbmFtZTogcGF0aC5zcGxpdCgnLycpLmZpbHRlcihCb29sZWFuKS5wb3AoKSB8fCBwYXRoLFxyXG4gICAgICBsaW5lcyxcclxuICAgICAgcHJldmlldyxcclxuICAgIH0pKVxyXG4gIH1cclxufVxyXG5cclxuZnVuY3Rpb24gZGVjb3JhdGVUZXh0Tm9kZShub2RlKSB7XHJcbiAgY29uc3QgdGV4dCA9IG5vZGUubm9kZVZhbHVlIHx8ICcnXHJcbiAgaWYgKCF0ZXh0LmluY2x1ZGVzKCc8ZmlsZT4nKSAmJiAhdGV4dC5pbmNsdWRlcygnPHNlbCcpKSByZXR1cm5cclxuICBjb25zdCBwYXJ0cyA9IFtdXHJcbiAgY29uc3QgbWFya3MgPSBwYXJzZU1lbnRpb25zKHRleHQpLnNvcnQoKGxlZnQsIHJpZ2h0KSA9PiBsZWZ0LnN0YXJ0IC0gcmlnaHQuc3RhcnQpXHJcbiAgaWYgKCFtYXJrcy5sZW5ndGgpIHJldHVyblxyXG4gIGxldCBjdXJzb3IgPSAwXHJcbiAgZm9yIChjb25zdCBtYXJrIG9mIG1hcmtzKSB7XHJcbiAgICBpZiAobWFyay5zdGFydCA+IGN1cnNvcikgcGFydHMucHVzaChkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZSh0ZXh0LnNsaWNlKGN1cnNvciwgbWFyay5zdGFydCkpKVxyXG4gICAgcGFydHMucHVzaChtZW50aW9uQ2hpcEVsZW1lbnQobWFyaykpXHJcbiAgICBjdXJzb3IgPSBtYXJrLmVuZFxyXG4gIH1cclxuICBpZiAoY3Vyc29yIDwgdGV4dC5sZW5ndGgpIHBhcnRzLnB1c2goZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUodGV4dC5zbGljZShjdXJzb3IpKSlcclxuICBjb25zdCBmcmFnID0gZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpXHJcbiAgZm9yIChjb25zdCBwYXJ0IG9mIHBhcnRzKSBmcmFnLmFwcGVuZChwYXJ0KVxyXG4gIG5vZGUucGFyZW50Tm9kZT8ucmVwbGFjZUNoaWxkKGZyYWcsIG5vZGUpXHJcbn1cclxuXHJcbmZ1bmN0aW9uIGRlY29yYXRlVHJlZShyb290KSB7XHJcbiAgaWYgKCFyb290IHx8IHJvb3Qubm9kZVR5cGUgIT09IDEpIHJldHVyblxyXG4gIGRlY29yYXRlQ3VzdG9tVGFncyhyb290KVxyXG4gIGNvbnN0IHdhbGtlciA9IGRvY3VtZW50LmNyZWF0ZVRyZWVXYWxrZXIocm9vdCwgTm9kZUZpbHRlci5TSE9XX1RFWFQpXHJcbiAgY29uc3Qgbm9kZXMgPSBbXVxyXG4gIHdoaWxlICh3YWxrZXIubmV4dE5vZGUoKSkge1xyXG4gICAgY29uc3QgY3VycmVudCA9IHdhbGtlci5jdXJyZW50Tm9kZVxyXG4gICAgaWYgKHNraXBwZWQoY3VycmVudCkgfHwgY3VycmVudC5wYXJlbnRFbGVtZW50Py5jbG9zZXN0KCdbZGF0YS13Zi1jaGlwXScpKSBjb250aW51ZVxyXG4gICAgY29uc3QgdmFsdWUgPSBjdXJyZW50Lm5vZGVWYWx1ZSB8fCAnJ1xyXG4gICAgaWYgKHZhbHVlLmluY2x1ZGVzKCc8ZmlsZT4nKSB8fCB2YWx1ZS5pbmNsdWRlcygnPHNlbCcpKSBub2Rlcy5wdXNoKGN1cnJlbnQpXHJcbiAgfVxyXG4gIGZvciAoY29uc3Qgbm9kZSBvZiBub2RlcykgZGVjb3JhdGVUZXh0Tm9kZShub2RlKVxyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gYmluZENvbnZlcnNhdGlvbkRlY29yYXRlKCkge1xyXG4gIGxldCBmcmFtZSA9IDBcclxuICBjb25zdCBzeW5jID0gKCkgPT4ge1xyXG4gICAgd2luZG93LmNhbmNlbEFuaW1hdGlvbkZyYW1lKGZyYW1lKVxyXG4gICAgZnJhbWUgPSB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IGRlY29yYXRlVHJlZShkb2N1bWVudC5ib2R5KSlcclxuICB9XHJcbiAgY29uc3Qgb2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcihzeW5jKVxyXG4gIG9ic2VydmVyLm9ic2VydmUoZG9jdW1lbnQuYm9keSwgeyBjaGlsZExpc3Q6IHRydWUsIHN1YnRyZWU6IHRydWUgfSlcclxuICBzeW5jKClcclxuICByZXR1cm4gKCkgPT4ge1xyXG4gICAgb2JzZXJ2ZXIuZGlzY29ubmVjdCgpXHJcbiAgICB3aW5kb3cuY2FuY2VsQW5pbWF0aW9uRnJhbWUoZnJhbWUpXHJcbiAgfVxyXG59XHJcblxyXG5mdW5jdGlvbiBibG9ja2VkVGFyZ2V0KG5vZGUpIHtcclxuICBjb25zdCBlbCA9IG5vZGU/Lm5vZGVUeXBlID09PSAxID8gbm9kZSA6IG5vZGU/LnBhcmVudEVsZW1lbnRcclxuICByZXR1cm4gQm9vbGVhbihlbD8uY2xvc2VzdD8uKFNLSVAgKyAnLCAud2YtY29kZS13cmFwJykpXHJcbn1cclxuXHJcbmZ1bmN0aW9uIGFzc2lzdGFudFNlbGVjdGlvbigpIHtcclxuICBjb25zdCBzZWwgPSB3aW5kb3cuZ2V0U2VsZWN0aW9uKClcclxuICBpZiAoIXNlbCB8fCBzZWwuaXNDb2xsYXBzZWQgfHwgc2VsLnJhbmdlQ291bnQgPT09IDApIHJldHVybiBudWxsXHJcbiAgY29uc3QgcmFuZ2UgPSBzZWwuZ2V0UmFuZ2VBdCgwKVxyXG4gIGNvbnN0IHRleHQgPSBTdHJpbmcoc2VsLnRvU3RyaW5nKCkgfHwgJycpXHJcbiAgaWYgKCF0ZXh0LnRyaW0oKSkgcmV0dXJuIG51bGxcclxuICBjb25zdCBub2RlID0gcmFuZ2UuY29tbW9uQW5jZXN0b3JDb250YWluZXJcclxuICBpZiAoYmxvY2tlZFRhcmdldChub2RlKSkgcmV0dXJuIG51bGxcclxuICBjb25zdCBlbCA9IG5vZGUubm9kZVR5cGUgPT09IDEgPyBub2RlIDogbm9kZS5wYXJlbnRFbGVtZW50XHJcbiAgaWYgKGVsPy5jbG9zZXN0Py4oJ1tkYXRhLWNvbXBvc2VyLWNhcmRdLCBbZGF0YS1jb21wb3Nlci1zZWF0XSwgW2NsYXNzKj1cIl9wcm9qZWN0Um93XCJdLCAud2YtdHJlZS1zbG90JykpIHJldHVybiBudWxsXHJcbiAgY29uc3QgcmVjdCA9IHJhbmdlLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXHJcbiAgaWYgKCFyZWN0IHx8IChyZWN0LndpZHRoID09PSAwICYmIHJlY3QuaGVpZ2h0ID09PSAwKSkgcmV0dXJuIG51bGxcclxuICByZXR1cm4geyB0ZXh0LCByZWN0IH1cclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIFJlcGx5U2VsZWN0aW9uQnViYmxlKCkge1xyXG4gIGNvbnN0IFtidWJibGUsIHNldEJ1YmJsZV0gPSB1c2VTdGF0ZShudWxsKVxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBjb25zdCBoaWRlID0gKCkgPT4gc2V0QnViYmxlKG51bGwpXHJcbiAgICBjb25zdCBwbGFjZSA9ICgpID0+IHtcclxuICAgICAgY29uc3QgbmV4dCA9IGFzc2lzdGFudFNlbGVjdGlvbigpXHJcbiAgICAgIGlmICghbmV4dCkge1xyXG4gICAgICAgIGhpZGUoKVxyXG4gICAgICAgIHJldHVyblxyXG4gICAgICB9XHJcbiAgICAgIGNvbnN0IHRvcCA9IG5leHQucmVjdC50b3AgPCA0OCA/IG5leHQucmVjdC5ib3R0b20gKyA4IDogbmV4dC5yZWN0LnRvcCAtIDM2XHJcbiAgICAgIHNldEJ1YmJsZSh7XHJcbiAgICAgICAgdGV4dDogbmV4dC50ZXh0LFxyXG4gICAgICAgIHRvcCxcclxuICAgICAgICBsZWZ0OiBNYXRoLm1pbih3aW5kb3cuaW5uZXJXaWR0aCAtIDE2MCwgTWF0aC5tYXgoMTIsIG5leHQucmVjdC5sZWZ0KSksXHJcbiAgICAgIH0pXHJcbiAgICB9XHJcbiAgICBjb25zdCBvblVwID0gKGV2ZW50KSA9PiB7XHJcbiAgICAgIGlmIChldmVudC50YXJnZXQ/LmNsb3Nlc3Q/LignLndmLXNlbGVjdC1idWJibGUnKSkgcmV0dXJuXHJcbiAgICAgIHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUocGxhY2UpXHJcbiAgICB9XHJcbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdtb3VzZXVwJywgb25VcCwgdHJ1ZSlcclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgcGxhY2UsIHRydWUpXHJcbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdzY3JvbGwnLCBoaWRlLCB0cnVlKVxyXG4gICAgcmV0dXJuICgpID0+IHtcclxuICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignbW91c2V1cCcsIG9uVXAsIHRydWUpXHJcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleXVwJywgcGxhY2UsIHRydWUpXHJcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3Njcm9sbCcsIGhpZGUsIHRydWUpXHJcbiAgICB9XHJcbiAgfSwgW10pXHJcbiAgaWYgKCFidWJibGUpIHJldHVybiBudWxsXHJcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcclxuICAgIHR5cGU6ICdidXR0b24nLFxyXG4gICAgY2xhc3NOYW1lOiAnd2Ytc2VsZWN0LWJ1YmJsZSBpcy1maXhlZCcsXHJcbiAgICBzdHlsZTogeyB0b3A6IGAke2J1YmJsZS50b3B9cHhgLCBsZWZ0OiBgJHtidWJibGUubGVmdH1weGAgfSxcclxuICAgIG9uTW91c2VEb3duOiAoZXZlbnQpID0+IGV2ZW50LnByZXZlbnREZWZhdWx0KCksXHJcbiAgICBvbkNsaWNrOiAoKSA9PiB7XHJcbiAgICAgIGluc2VydFJlcGx5UXVvdGUoYnViYmxlLnRleHQpXHJcbiAgICAgIHdpbmRvdy5nZXRTZWxlY3Rpb24oKT8ucmVtb3ZlQWxsUmFuZ2VzKClcclxuICAgICAgc2V0QnViYmxlKG51bGwpXHJcbiAgICB9LFxyXG4gIH0sICdcdTZERkJcdTUyQTBcdTUyMzBcdTVCRjlcdThCRERcdTY4NDYnKVxyXG59XHJcbiIsICIvKipcclxuICogXHU4MUVBXHU1QjlBXHU0RTQ5IEAgXHU2NTg3XHU0RUY2XHU4M0RDXHU1MzU1XHVGRjFBXHU2MzA5XHU3NkVFXHU1RjU1XHU1QzQyXHU3RUE3XHU1RjAyXHU2QjY1XHU4RkZEXHU1MkEwXHU3RUQzXHU2NzlDXHVGRjBDXHU1RTc2XHU3NTI4XHU1NkZFXHU2ODA3XHU1MzNBXHU1MjA2XHU2NTg3XHU0RUY2XHU0RTBFXHU2NTg3XHU0RUY2XHU1OTM5XHUzMDAyXHJcbiAqL1xyXG4vLyBAdHMtbm9jaGVja1xyXG5pbXBvcnQgUmVhY3QsIHsgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnXHJcbmltcG9ydCB7XHJcbiAgY29tcG9zZXJDYXJkLFxyXG4gIGNvbXBvc2VyVGV4dGFyZWEsXHJcbiAgZGV0ZWN0QXRRdWVyeSxcclxuICByZWFkRHJhZnQsXHJcbiAgcmVwbGFjZUF0UXVlcnlXaXRoRmlsZSxcclxufSBmcm9tICcuL2NvbXBvc2VyJ1xyXG5pbXBvcnQgeyBmb2xkZXJJY29uU3ZnLCBzZXRpRmlsZUljb24gfSBmcm9tICcuL2ZpbGUtaWNvbnMnXHJcbmltcG9ydCB7IGdldFByZWZzLCByZXNvbHZlVGhlbWUgfSBmcm9tICcuL3ByZWZzJ1xyXG5pbXBvcnQgeyBsaXN0RGlyLCBzdGF0ZSwgd29ya3NwYWNlUm9vdCB9IGZyb20gJy4vdmlld3MnXHJcblxyXG5jb25zdCBNQVhfUk9XUyA9IDQ4XHJcbmNvbnN0IE1BWF9MQVlFUiA9IDEyXHJcbmNvbnN0IFNLSVAgPSBuZXcgU2V0KFtcclxuICAnbm9kZV9tb2R1bGVzJywgJy5naXQnLCAnZGlzdCcsICdidWlsZCcsICcubmV4dCcsICdjb3ZlcmFnZScsXHJcbiAgJ19fcHljYWNoZV9fJywgJy52ZW52JywgJ3ZlbnYnLCAnLnR1cmJvJywgJ291dCcsICcuY2FjaGUnLFxyXG4gICcuYnVpbGQnLCAnYnVpbHRpbmV4dGVuc2lvbnMnLCAnLmlkZWEnLCAnLnZzY29kZScsICd2c2NvZGUnLCAnLm5vZGUtZ3lwJywgJ25vZGUtZ3lwJyxcclxuICAnLm51eHQnLCAnLm91dHB1dCcsICdib3dlcl9jb21wb25lbnRzJywgJy5wbnBtLXN0b3JlJywgJy55YXJuJyxcclxuXSlcclxuXHJcbmxldCBtZW50aW9uQ3R4ID0gbnVsbFxyXG5sZXQgc3VwcHJlc3NVbnRpbCA9IDBcclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBiaW5kTWVudGlvbkN0eChjdHgpIHtcclxuICBtZW50aW9uQ3R4ID0gY3R4XHJcbiAgcmV0dXJuICgpID0+IHtcclxuICAgIGlmIChtZW50aW9uQ3R4ID09PSBjdHgpIG1lbnRpb25DdHggPSBudWxsXHJcbiAgfVxyXG59XHJcblxyXG5mdW5jdGlvbiBtYXRjaFF1ZXJ5KHZhbHVlLCBxdWVyeSkge1xyXG4gIGNvbnN0IHRleHQgPSBTdHJpbmcodmFsdWUgfHwgJycpLnRvTG93ZXJDYXNlKClcclxuICBjb25zdCBxID0gU3RyaW5nKHF1ZXJ5IHx8ICcnKS50cmltKCkudG9Mb3dlckNhc2UoKVxyXG4gIHJldHVybiAhcSB8fCB0ZXh0LmluY2x1ZGVzKHEpXHJcbn1cclxuXHJcbmZ1bmN0aW9uIHBhcmVudFBhdGgocGF0aCkge1xyXG4gIGNvbnN0IHJlbCA9IFN0cmluZyhwYXRoIHx8ICcnKS5yZXBsYWNlKC9cXFxcL2csICcvJylcclxuICBpZiAoIXJlbCB8fCByZWwgPT09ICcuJykgcmV0dXJuICdcdTVERTVcdTRGNUNcdTUzM0FcdTY4MzlcdTc2RUVcdTVGNTUnXHJcbiAgY29uc3QgcGFydHMgPSByZWwuc3BsaXQoJy8nKS5maWx0ZXIoQm9vbGVhbilcclxuICBpZiAocGFydHMubGVuZ3RoIDw9IDEpIHJldHVybiAnXHU1REU1XHU0RjVDXHU1MzNBXHU2ODM5XHU3NkVFXHU1RjU1J1xyXG4gIHJldHVybiBwYXJ0cy5zbGljZSgwLCAtMSkuam9pbignLycpXHJcbn1cclxuXHJcbmZ1bmN0aW9uIGZpbGVHbHlwaChuYW1lLCBpc0RpcmVjdG9yeSkge1xyXG4gIGlmIChpc0RpcmVjdG9yeSkge1xyXG4gICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7XHJcbiAgICAgIGNsYXNzTmFtZTogJ3dmLWljb24gd2YtZmlsZS1pY29uJyxcclxuICAgICAgJ2FyaWEtaGlkZGVuJzogdHJ1ZSxcclxuICAgICAgZGFuZ2Vyb3VzbHlTZXRJbm5lckhUTUw6IHsgX19odG1sOiBmb2xkZXJJY29uU3ZnKGZhbHNlKSB9LFxyXG4gICAgfSlcclxuICB9XHJcbiAgY29uc3QgaWNvbiA9IHNldGlGaWxlSWNvbihuYW1lLCByZXNvbHZlVGhlbWUoZ2V0UHJlZnMoKS50aGVtZSkgPT09ICdsaWdodCcpXHJcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7XHJcbiAgICBjbGFzc05hbWU6ICd3Zi1pY29uIHdmLXNldGknLFxyXG4gICAgJ2FyaWEtaGlkZGVuJzogdHJ1ZSxcclxuICAgIHN0eWxlOiB7IGNvbG9yOiBpY29uLmNvbG9yIH0sXHJcbiAgfSwgaWNvbi5jaGFyKVxyXG59XHJcblxyXG5mdW5jdGlvbiBvcGVuVGFiSXRlbXMocXVlcnkpIHtcclxuICByZXR1cm4gc3RhdGUudGFic1xyXG4gICAgLmZpbHRlcigodGFiKSA9PiBtYXRjaFF1ZXJ5KHRhYi5uYW1lLCBxdWVyeSkgfHwgbWF0Y2hRdWVyeSh0YWIucGF0aCwgcXVlcnkpKVxyXG4gICAgLm1hcCgodGFiKSA9PiAoe1xyXG4gICAgICBuYW1lOiB0YWIubmFtZSxcclxuICAgICAgcGF0aDogdGFiLnBhdGgsXHJcbiAgICAgIGlzRGlyZWN0b3J5OiBmYWxzZSxcclxuICAgICAgb3BlbjogdHJ1ZSxcclxuICAgIH0pKVxyXG59XHJcblxyXG5mdW5jdGlvbiBmb2xkTmFtZSh2YWx1ZSkge1xyXG4gIHJldHVybiBTdHJpbmcodmFsdWUgfHwgJycpLm5vcm1hbGl6ZSgnTkZDJykudG9Mb3dlckNhc2UoKVxyXG59XHJcblxyXG5mdW5jdGlvbiBhcHBlbmRIaXRzKHNlZW4sIGZpbGVzLCBxdWVyeSkge1xyXG4gIGNvbnN0IGV4dHJhID0gW11cclxuICBjb25zdCBxID0gZm9sZE5hbWUocXVlcnkpXHJcbiAgZm9yIChjb25zdCBmaWxlIG9mIGZpbGVzKSB7XHJcbiAgICBjb25zdCBwYXRoID0gU3RyaW5nKGZpbGUucGF0aCB8fCAnJylcclxuICAgIGNvbnN0IG5hbWUgPSBmaWxlLm5hbWUgfHwgcGF0aC5zcGxpdCgnLycpLmZpbHRlcihCb29sZWFuKS5wb3AoKSB8fCBwYXRoXHJcbiAgICBpZiAoIXBhdGggfHwgc2Vlbi5oYXMocGF0aCkpIGNvbnRpbnVlXHJcbiAgICBpZiAocSAmJiAhZm9sZE5hbWUobmFtZSkuaW5jbHVkZXMocSkpIGNvbnRpbnVlXHJcbiAgICBzZWVuLmFkZChwYXRoKVxyXG4gICAgZXh0cmEucHVzaCh7XHJcbiAgICAgIG5hbWUsXHJcbiAgICAgIHBhdGgsXHJcbiAgICAgIGlzRGlyZWN0b3J5OiBCb29sZWFuKGZpbGUuaXNEaXJlY3RvcnkpLFxyXG4gICAgICBvcGVuOiBmYWxzZSxcclxuICAgIH0pXHJcbiAgfVxyXG4gIHJldHVybiBleHRyYVxyXG59XHJcblxyXG5mdW5jdGlvbiBzaG91bGRTa2lwKG5hbWUpIHtcclxuICByZXR1cm4gU0tJUC5oYXMoZm9sZE5hbWUobmFtZSkpXHJcbn1cclxuXHJcbi8qKiBcdTRFMEVcdTY1ODdcdTRFRjZcdTY4MTFcdTU0MENcdTRFMDBcdTYzQTVcdTUzRTNcdUZGMUFcdTUxNDhcdThCRkJcdTY4MzlcdTc2RUVcdTVGNTVcdTUxOERcdThCRkJcdTVCNTBcdTY1ODdcdTRFRjZcdTU5MzlcdUZGMENcdTYzMDlcdTY1ODdcdTRFRjZcdTU0MERcdThGQzdcdTZFRTRcdTMwMDIgKi9cclxuYXN5bmMgZnVuY3Rpb24gc2VhcmNoV29ya3NwYWNlKHJvb3QsIHF1ZXJ5LCBzaWduYWwsIG9uTGF5ZXIpIHtcclxuICBpZiAoIXJvb3QpIHRocm93IG5ldyBFcnJvcignXHU2NzJBXHU2MjdFXHU1MjMwXHU1REU1XHU0RjVDXHU1MzNBXHU4REVGXHU1Rjg0JylcclxuICBjb25zdCBxID0gZm9sZE5hbWUocXVlcnkpXHJcbiAgbGV0IHF1ZXVlID0gWycuJ11cclxuICBmb3IgKGxldCBsYXllciA9IDA7IGxheWVyIDwgTUFYX0xBWUVSICYmIHF1ZXVlLmxlbmd0aDsgbGF5ZXIgKz0gMSkge1xyXG4gICAgaWYgKHNpZ25hbD8uYWJvcnRlZCkgcmV0dXJuXHJcbiAgICBjb25zdCBuZXh0ID0gW11cclxuICAgIGZvciAoY29uc3QgZGlyIG9mIHF1ZXVlKSB7XHJcbiAgICAgIGlmIChzaWduYWw/LmFib3J0ZWQpIHJldHVyblxyXG4gICAgICBjb25zdCBmaWxlcyA9IGF3YWl0IGxpc3REaXIocm9vdCwgZGlyLCBzaWduYWwpXHJcbiAgICAgIGNvbnN0IGhpdHMgPSBbXVxyXG4gICAgICBmb3IgKGNvbnN0IGZpbGUgb2YgZmlsZXMpIHtcclxuICAgICAgICBpZiAoc2hvdWxkU2tpcChmaWxlLm5hbWUpKSBjb250aW51ZVxyXG4gICAgICAgIGlmIChmb2xkTmFtZShmaWxlLm5hbWUpLmluY2x1ZGVzKHEpKSBoaXRzLnB1c2goZmlsZSlcclxuICAgICAgICBpZiAoZmlsZS5pc0RpcmVjdG9yeSAmJiAhU3RyaW5nKGZpbGUubmFtZSkuc3RhcnRzV2l0aCgnLicpKSBuZXh0LnB1c2goZmlsZS5wYXRoKVxyXG4gICAgICB9XHJcbiAgICAgIGlmIChoaXRzLmxlbmd0aCkgb25MYXllcihoaXRzKVxyXG4gICAgfVxyXG4gICAgcXVldWUgPSBuZXh0XHJcbiAgfVxyXG59XHJcblxyXG5mdW5jdGlvbiBwaWNrRmlsZShwYXRoKSB7XHJcbiAgc3VwcHJlc3NVbnRpbCA9IERhdGUubm93KCkgKyA0MDBcclxuICByZXBsYWNlQXRRdWVyeVdpdGhGaWxlKHBhdGgpXHJcbn1cclxuXHJcbmZ1bmN0aW9uIHJlYWRUcmlnZ2VyKCkge1xyXG4gIGlmIChEYXRlLm5vdygpIDwgc3VwcHJlc3NVbnRpbCkgcmV0dXJuIG51bGxcclxuICBjb25zdCBhcmVhID0gY29tcG9zZXJUZXh0YXJlYSgpXHJcbiAgaWYgKCFhcmVhIHx8IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgIT09IGFyZWEpIHJldHVybiBudWxsXHJcbiAgcmV0dXJuIGRldGVjdEF0UXVlcnkoYXJlYS52YWx1ZSA/PyByZWFkRHJhZnQoKSwgYXJlYS5zZWxlY3Rpb25TdGFydCA/PyAwKVxyXG59XHJcblxyXG5mdW5jdGlvbiBtZW51U3R5bGUoKSB7XHJcbiAgY29uc3QgY2FyZCA9IGNvbXBvc2VyQ2FyZCgpXHJcbiAgY29uc3QgYXJlYSA9IGNvbXBvc2VyVGV4dGFyZWEoKVxyXG4gIGNvbnN0IGJveCA9IChjYXJkIHx8IGFyZWEpPy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxyXG4gIGlmICghYm94KSByZXR1cm4geyBkaXNwbGF5OiAnbm9uZScgfVxyXG4gIGNvbnN0IHdpZHRoID0gTWF0aC5taW4oNDQwLCBNYXRoLm1heCgyODAsIGJveC53aWR0aCAtIDM2KSlcclxuICByZXR1cm4ge1xyXG4gICAgcG9zaXRpb246ICdmaXhlZCcsXHJcbiAgICBsZWZ0OiBgJHtNYXRoLm1heCgxMiwgYm94LmxlZnQgKyAxOCl9cHhgLFxyXG4gICAgYm90dG9tOiBgJHtNYXRoLm1heCgxMiwgd2luZG93LmlubmVySGVpZ2h0IC0gYm94LnRvcCArIDYpfXB4YCxcclxuICAgIHdpZHRoOiBgJHt3aWR0aH1weGAsXHJcbiAgICB6SW5kZXg6IDgwLFxyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIEZpbGVNZW50aW9uTWVudSgpIHtcclxuICBjb25zdCBbb3Blbiwgc2V0T3Blbl0gPSB1c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbcXVlcnksIHNldFF1ZXJ5XSA9IHVzZVN0YXRlKCcnKVxyXG4gIGNvbnN0IFtpdGVtcywgc2V0SXRlbXNdID0gdXNlU3RhdGUoW10pXHJcbiAgY29uc3QgW2FjdGl2ZSwgc2V0QWN0aXZlXSA9IHVzZVN0YXRlKDApXHJcbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUoZmFsc2UpXHJcbiAgY29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSB1c2VTdGF0ZSgnJylcclxuICBjb25zdCBbc3R5bGUsIHNldFN0eWxlXSA9IHVzZVN0YXRlKHsgZGlzcGxheTogJ25vbmUnIH0pXHJcbiAgY29uc3QgdG9rZW5SZWYgPSB1c2VSZWYoMClcclxuXHJcbiAgdXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGxldCBmcmFtZSA9IDBcclxuICAgIGNvbnN0IHN5bmMgPSAoKSA9PiB7XHJcbiAgICAgIGNhbmNlbEFuaW1hdGlvbkZyYW1lKGZyYW1lKVxyXG4gICAgICBmcmFtZSA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XHJcbiAgICAgICAgY29uc3QgdHJpZ2dlciA9IHJlYWRUcmlnZ2VyKClcclxuICAgICAgICBpZiAoIXRyaWdnZXIpIHtcclxuICAgICAgICAgIHNldE9wZW4oZmFsc2UpXHJcbiAgICAgICAgICByZXR1cm5cclxuICAgICAgICB9XHJcbiAgICAgICAgc2V0UXVlcnkodHJpZ2dlci5xdWVyeSlcclxuICAgICAgICBzZXRPcGVuKHRydWUpXHJcbiAgICAgICAgc2V0U3R5bGUobWVudVN0eWxlKCkpXHJcbiAgICAgIH0pXHJcbiAgICB9XHJcbiAgICBjb25zdCBvblBvaW50ZXIgPSAoZXZlbnQpID0+IHtcclxuICAgICAgaWYgKCFldmVudC50YXJnZXQ/LmNsb3Nlc3Q/LignLndmLW1lbnRpb24tbWVudSwgdGV4dGFyZWEnKSkgc2V0T3BlbihmYWxzZSlcclxuICAgIH1cclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0Jywgc3luYywgdHJ1ZSlcclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgc3luYywgdHJ1ZSlcclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NvbXBvc2l0aW9uZW5kJywgc3luYywgdHJ1ZSlcclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgb25Qb2ludGVyLCB0cnVlKVxyXG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignc2VsZWN0aW9uY2hhbmdlJywgc3luYylcclxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jKVxyXG4gICAgc3luYygpXHJcbiAgICByZXR1cm4gKCkgPT4ge1xyXG4gICAgICBjYW5jZWxBbmltYXRpb25GcmFtZShmcmFtZSlcclxuICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignaW5wdXQnLCBzeW5jLCB0cnVlKVxyXG4gICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXl1cCcsIHN5bmMsIHRydWUpXHJcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2NvbXBvc2l0aW9uZW5kJywgc3luYywgdHJ1ZSlcclxuICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvblBvaW50ZXIsIHRydWUpXHJcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3NlbGVjdGlvbmNoYW5nZScsIHN5bmMpXHJcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jKVxyXG4gICAgfVxyXG4gIH0sIFtdKVxyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKCFvcGVuKSByZXR1cm4gdW5kZWZpbmVkXHJcbiAgICBjb25zdCB0b2tlbiA9IHRva2VuUmVmLmN1cnJlbnQgKyAxXHJcbiAgICB0b2tlblJlZi5jdXJyZW50ID0gdG9rZW5cclxuICAgIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpXHJcbiAgICBjb25zdCBvcGVuZWQgPSBvcGVuVGFiSXRlbXMocXVlcnkpXHJcbiAgICBzZXRJdGVtcyhvcGVuZWQpXHJcbiAgICBzZXRBY3RpdmUoMClcclxuICAgIHNldEVycm9yKCcnKVxyXG4gICAgaWYgKCFxdWVyeS50cmltKCkpIHtcclxuICAgICAgc2V0TG9hZGluZyhmYWxzZSlcclxuICAgICAgcmV0dXJuICgpID0+IGFib3J0LmFib3J0KClcclxuICAgIH1cclxuICAgIHNldExvYWRpbmcodHJ1ZSlcclxuICAgIGNvbnN0IHNlZW4gPSBuZXcgU2V0KG9wZW5lZC5tYXAoKHJvdykgPT4gcm93LnBhdGgpKVxyXG4gICAgOyhhc3luYyAoKSA9PiB7XHJcbiAgICAgIGNvbnN0IHJvb3QgPSB3b3Jrc3BhY2VSb290KG1lbnRpb25DdHgpXHJcbiAgICAgIHRyeSB7XHJcbiAgICAgICAgYXdhaXQgc2VhcmNoV29ya3NwYWNlKHJvb3QsIHF1ZXJ5LCBhYm9ydC5zaWduYWwsIChmaWxlcykgPT4ge1xyXG4gICAgICAgICAgaWYgKHRva2VuUmVmLmN1cnJlbnQgIT09IHRva2VuKSByZXR1cm5cclxuICAgICAgICAgIGNvbnN0IGV4dHJhID0gYXBwZW5kSGl0cyhzZWVuLCBmaWxlcywgcXVlcnkpXHJcbiAgICAgICAgICBpZiAoIWV4dHJhLmxlbmd0aCkgcmV0dXJuXHJcbiAgICAgICAgICBzZXRJdGVtcygocHJldikgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCBoYXZlID0gbmV3IFNldChwcmV2Lm1hcCgocm93KSA9PiByb3cucGF0aCkpXHJcbiAgICAgICAgICAgIGNvbnN0IG5leHQgPSBbLi4ucHJldl1cclxuICAgICAgICAgICAgZm9yIChjb25zdCByb3cgb2YgZXh0cmEpIHtcclxuICAgICAgICAgICAgICBpZiAoaGF2ZS5oYXMocm93LnBhdGgpKSBjb250aW51ZVxyXG4gICAgICAgICAgICAgIG5leHQucHVzaChyb3cpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgcmV0dXJuIG5leHQuc2xpY2UoMCwgTUFYX1JPV1MpXHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIH0pXHJcbiAgICAgIH0gY2F0Y2ggKHJlYXNvbikge1xyXG4gICAgICAgIGlmIChhYm9ydC5zaWduYWwuYWJvcnRlZCB8fCB0b2tlblJlZi5jdXJyZW50ICE9PSB0b2tlbikgcmV0dXJuXHJcbiAgICAgICAgc2V0RXJyb3IocmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6ICdcdTY1RTBcdTZDRDVcdThCRkJcdTUzRDZcdTVERTVcdTRGNUNcdTUzM0EnKVxyXG4gICAgICB9IGZpbmFsbHkge1xyXG4gICAgICAgIGlmICh0b2tlblJlZi5jdXJyZW50ID09PSB0b2tlbikgc2V0TG9hZGluZyhmYWxzZSlcclxuICAgICAgfVxyXG4gICAgfSkoKVxyXG4gICAgcmV0dXJuICgpID0+IGFib3J0LmFib3J0KClcclxuICB9LCBbb3BlbiwgcXVlcnldKVxyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKCFvcGVuKSByZXR1cm4gdW5kZWZpbmVkXHJcbiAgICBjb25zdCBvbktleSA9IChldmVudCkgPT4ge1xyXG4gICAgICBpZiAoIW9wZW4pIHJldHVyblxyXG4gICAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xyXG4gICAgICAgIHNldE9wZW4oZmFsc2UpXHJcbiAgICAgICAgcmV0dXJuXHJcbiAgICAgIH1cclxuICAgICAgaWYgKCFpdGVtcy5sZW5ndGgpIHJldHVyblxyXG4gICAgICBpZiAoZXZlbnQua2V5ID09PSAnQXJyb3dEb3duJykge1xyXG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcclxuICAgICAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKVxyXG4gICAgICAgIHNldEFjdGl2ZSgoaW5kZXgpID0+IChpbmRleCArIDEpICUgaXRlbXMubGVuZ3RoKVxyXG4gICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleSA9PT0gJ0Fycm93VXAnKSB7XHJcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxyXG4gICAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXHJcbiAgICAgICAgc2V0QWN0aXZlKChpbmRleCkgPT4gKGluZGV4IC0gMSArIGl0ZW1zLmxlbmd0aCkgJSBpdGVtcy5sZW5ndGgpXHJcbiAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5ID09PSAnRW50ZXInIHx8IGV2ZW50LmtleSA9PT0gJ1RhYicpIHtcclxuICAgICAgICBjb25zdCByb3cgPSBpdGVtc1thY3RpdmVdXHJcbiAgICAgICAgaWYgKCFyb3c/LnBhdGgpIHJldHVyblxyXG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcclxuICAgICAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKVxyXG4gICAgICAgIHBpY2tGaWxlKHJvdy5wYXRoKVxyXG4gICAgICAgIHNldE9wZW4oZmFsc2UpXHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25LZXksIHRydWUpXHJcbiAgICByZXR1cm4gKCkgPT4gd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbktleSwgdHJ1ZSlcclxuICB9LCBbb3BlbiwgaXRlbXMsIGFjdGl2ZV0pXHJcblxyXG4gIGlmICghb3BlbikgcmV0dXJuIG51bGxcclxuICBjb25zdCBlbXB0eSA9ICFpdGVtcy5sZW5ndGggJiYgIWxvYWRpbmdcclxuICBjb25zdCBzZWFyY2hSb290ID0gd29ya3NwYWNlUm9vdChtZW50aW9uQ3R4KVxyXG4gIGNvbnN0IGVtcHR5VGV4dCA9IGVycm9yXHJcbiAgICB8fCAocXVlcnkudHJpbSgpXHJcbiAgICAgID8gYFx1NjcyQVx1NjI3RVx1NTIzMFx1NTMzOVx1OTE0RFx1OTg3OSR7c2VhcmNoUm9vdCA/IGBcdUZGMDgke3NlYXJjaFJvb3R9XHVGRjA5YCA6ICcnfWBcclxuICAgICAgOiAnXHU2NjgyXHU2NUUwXHU2MjUzXHU1RjAwXHU2NTg3XHU0RUY2XHVGRjBDXHU3RUU3XHU3RUVEXHU4RjkzXHU1MTY1XHU0RUU1XHU2NDFDXHU3RDIyXHU1REU1XHU0RjVDXHU1MzNBJylcclxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xyXG4gICAgY2xhc3NOYW1lOiAnd2YtbWVudGlvbi1tZW51JyxcclxuICAgIHJvbGU6ICdsaXN0Ym94JyxcclxuICAgIHN0eWxlLFxyXG4gIH0sXHJcbiAgICBpdGVtcy5tYXAoKHJvdywgaW5kZXgpID0+IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcclxuICAgICAga2V5OiBgJHtyb3cucGF0aH06JHtpbmRleH1gLFxyXG4gICAgICB0eXBlOiAnYnV0dG9uJyxcclxuICAgICAgcm9sZTogJ29wdGlvbicsXHJcbiAgICAgIGNsYXNzTmFtZTogYHdmLW1lbnRpb24tcm93JHtpbmRleCA9PT0gYWN0aXZlID8gJyBpcy1hY3RpdmUnIDogJyd9YCxcclxuICAgICAgb25Nb3VzZUVudGVyOiAoKSA9PiBzZXRBY3RpdmUoaW5kZXgpLFxyXG4gICAgICBvbk1vdXNlRG93bjogKGV2ZW50KSA9PiBldmVudC5wcmV2ZW50RGVmYXVsdCgpLFxyXG4gICAgICBvbkNsaWNrOiAoKSA9PiB7XHJcbiAgICAgICAgcGlja0ZpbGUocm93LnBhdGgpXHJcbiAgICAgICAgc2V0T3BlbihmYWxzZSlcclxuICAgICAgfSxcclxuICAgIH0sXHJcbiAgICAgIGZpbGVHbHlwaChyb3cubmFtZSwgcm93LmlzRGlyZWN0b3J5KSxcclxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiAnd2YtbWVudGlvbi1uYW1lJyB9LCByb3cubmFtZSksXHJcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLW1lbnRpb24tcGF0aCcgfSwgcm93Lm9wZW4gPyAnXHU3NTNCXHU2NzdGXHU1REYyXHU2MjUzXHU1RjAwJyA6IHBhcmVudFBhdGgocm93LnBhdGgpKSxcclxuICAgICkpLFxyXG4gICAgZW1wdHkgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLW1lbnRpb24tZW1wdHknIH0sIGVtcHR5VGV4dCkgOiBudWxsLFxyXG4gICAgbG9hZGluZyA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtbWVudGlvbi1zdGF0dXMnIH0sICdcdTZCNjNcdTU3MjhcdTY0MUNcdTdEMjJcdTVCNTBcdTY1ODdcdTRFRjZcdTU5MzlcdTIwMjYnKSA6IG51bGwsXHJcbiAgKVxyXG59XHJcbiIsICIvKipcbiAqIFx1NTNFRlx1NUM1NVx1NUYwMFx1NjU4N1x1NEVGNlx1NjgxMVx1MzAwMVx1NUUyNlx1NjcyQVx1NEZERFx1NUI1OFx1NzJCNlx1NjAwMVx1NzY4NFx1OUFEOFx1NEVBRVx1N0YxNlx1OEY5MVx1NTY2OFx1MzAwMVx1N0VDOFx1N0FFRlx1MzAwMlxuICovXG4vLyBAdHMtbm9jaGVja1xuaW1wb3J0IFJlYWN0LCB7IHVzZUVmZmVjdCwgdXNlTGF5b3V0RWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnXG5pbXBvcnQgeyBmb2xkZXJJY29uU3ZnLCBzZXRpRmlsZUljb24gfSBmcm9tICcuL2ZpbGUtaWNvbnMnXG5pbXBvcnQgeyBoaWdobGlnaHRDb2RlIH0gZnJvbSAnLi9oaWdobGlnaHQnXG5pbXBvcnQgeyBnZXRQcmVmcywgcmVzb2x2ZVRoZW1lLCBzZXRQcmVmcywgd2F0Y2hIYXJuZXNzVGhlbWUgfSBmcm9tICcuL3ByZWZzJ1xuaW1wb3J0IHsgd3JpdGVGaWxlRHJhZyB9IGZyb20gJy4vY29tcG9zZXInXG5pbXBvcnQgeyBhZGRDYW52YXNTZWxlY3Rpb25Ub0NoYXQsIFNlbGVjdGlvbkJ1YmJsZSB9IGZyb20gJy4vY29tcG9zZXItdWknXG5pbXBvcnQgeyBGaWxlU2V0dGluZ3NQYWdlIH0gZnJvbSAnLi9zZXR0aW5ncy1wYWdlJ1xuXG5jb25zdCBUUkVFID0gJy9kc2gtZmlsZXMvdHJlZSdcbmNvbnN0IEZJTEUgPSAnL2RzaC1maWxlcy9maWxlJ1xuY29uc3QgV1JJVEUgPSAnL2RzaC1maWxlcy93cml0ZSdcbmNvbnN0IE9QRU5fU1lTVEVNID0gJy9kc2gtZmlsZXMvb3Blbi1zeXN0ZW0nXG5jb25zdCBURVJNSU5BTCA9ICcvZHNoLWZpbGVzL3Rlcm1pbmFsJ1xuXG5jb25zdCBwcmVmcyA9IGdldFByZWZzKClcblxuZXhwb3J0IGNvbnN0IHN0YXRlID0ge1xuICBwYW5lbDogbnVsbCxcbiAgcm9vdDogJycsXG4gIHRhYnM6IFtdLFxuICBhY3RpdmVQYXRoOiBudWxsLFxuICBjbG9zaW5nOiBmYWxzZSxcbiAgZWRpdG9yQ29sbGFwc2VkOiBmYWxzZSxcbiAgc2V0dGluZ3NPcGVuOiBmYWxzZSxcbiAgdGhlbWVNb2RlOiBwcmVmcy50aGVtZSxcbiAgdGhlbWU6IHJlc29sdmVUaGVtZShwcmVmcy50aGVtZSksXG4gIGFnZW50UnVubmluZzogZmFsc2UsXG4gIHNpZGViYXJDb2xsYXBzZWQ6IGZhbHNlLFxuICBlZGl0b3JXaWR0aDogcHJlZnMuZWRpdG9yV2lkdGgsXG4gIHdvcmtzcGFjZVJvb3Q6ICcnLFxuICBsaXN0ZW5lcnM6IG5ldyBTZXQoKSxcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlbWVtYmVyV29ya3NwYWNlUm9vdChyb290KSB7XG4gIGNvbnN0IG5leHQgPSBTdHJpbmcocm9vdCB8fCAnJykudHJpbSgpXG4gIGlmICghbmV4dCB8fCBzdGF0ZS53b3Jrc3BhY2VSb290ID09PSBuZXh0KSByZXR1cm5cbiAgc3RhdGUud29ya3NwYWNlUm9vdCA9IG5leHRcbn1cblxuZnVuY3Rpb24gc2FtZURpcihsZWZ0LCByaWdodCkge1xuICBjb25zdCBhID0gU3RyaW5nKGxlZnQgfHwgJycpLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5yZXBsYWNlKC9cXC8rJC8sICcnKS50b0xvd2VyQ2FzZSgpXG4gIGNvbnN0IGIgPSBTdHJpbmcocmlnaHQgfHwgJycpLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5yZXBsYWNlKC9cXC8rJC8sICcnKS50b0xvd2VyQ2FzZSgpXG4gIHJldHVybiBCb29sZWFuKGEpICYmIGEgPT09IGJcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVBY3RpdmVXb3Jrc3BhY2VQYXRoKGN0eCkge1xuICBjb25zdCB3b3Jrc3BhY2VzID0gY3R4Py5nZXQ/Lignd29ya3NwYWNlcycpID8/IGN0eD8ud29ya3NwYWNlc1xuICBjb25zdCBzbmFwID0gd29ya3NwYWNlcz8ubGlzdD8uZ2V0U25hcHNob3Q/LigpID8/IHt9XG4gIGNvbnN0IGl0ZW1zID0gc25hcC5pdGVtcyA/PyBbXVxuICBjb25zdCBzZXNzaW9ucyA9IHdvcmtzcGFjZXM/LnNlc3Npb25zPy5saXN0Py5nZXRTbmFwc2hvdD8uKClcbiAgICA/PyBjdHg/LmdldD8uKCdzZXNzaW9ucycpPy5saXN0Py5nZXRTbmFwc2hvdD8uKClcbiAgY29uc3QgY3VycmVudElkID0gc2Vzc2lvbnM/LmN1cnJlbnRcbiAgY29uc3QgY3VycmVudCA9IGN1cnJlbnRJZCA/IHNlc3Npb25zPy5ieUlkPy5bY3VycmVudElkXSA6IG51bGxcbiAgY29uc3Qgb3duZXIgPSBjdXJyZW50SWQgJiYgaXRlbXMuZmluZCgoaXRlbSkgPT4gaXRlbS5zZXNzaW9uSWRzPy5pbmNsdWRlcyhjdXJyZW50SWQpKVxuICBpZiAob3duZXI/LnBhdGgpIHJldHVybiBvd25lci5wYXRoXG4gIGlmIChjdXJyZW50Py5jd2QpIHtcbiAgICBjb25zdCBieUN3ZCA9IGl0ZW1zLmZpbmQoKGl0ZW0pID0+IHNhbWVEaXIoaXRlbS5wYXRoLCBjdXJyZW50LmN3ZCkpXG4gICAgaWYgKGJ5Q3dkPy5wYXRoKSByZXR1cm4gYnlDd2QucGF0aFxuICAgIHJldHVybiBjdXJyZW50LmN3ZFxuICB9XG4gIGNvbnN0IHJlY2VudCA9IGl0ZW1zLmZpbmQoKGl0ZW0pID0+IGl0ZW0ud29ya3NwYWNlSWQgPT09IHNuYXAucmVjZW50V29ya3NwYWNlSWQpXG4gIGlmIChyZWNlbnQ/LnBhdGgpIHJldHVybiByZWNlbnQucGF0aFxuICBpZiAoc3RhdGUucGFuZWwgPT09ICdmaWxlcycgJiYgc3RhdGUucm9vdCkgcmV0dXJuIHN0YXRlLnJvb3RcbiAgcmV0dXJuIHN0YXRlLnRhYnNbMF0/LnJvb3QgfHwgJydcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHdvcmtzcGFjZVJvb3QoY3R4KSB7XG4gIGlmIChzdGF0ZS5yb290KSByZXR1cm4gc3RhdGUucm9vdFxuICByZXR1cm4gcmVzb2x2ZUFjdGl2ZVdvcmtzcGFjZVBhdGgoY3R4KSB8fCBzdGF0ZS53b3Jrc3BhY2VSb290IHx8ICcnXG59XG5cbmxldCBjbG9zZVRpbWVyID0gMFxuXG5leHBvcnQgZnVuY3Rpb24gbm90aWZ5KCkge1xuICBmb3IgKGNvbnN0IGxpc3RlbmVyIG9mIHN0YXRlLmxpc3RlbmVycykgbGlzdGVuZXIoKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0QWdlbnRSdW5uaW5nKHJ1bm5pbmcpIHtcbiAgY29uc3QgbmV4dCA9IEJvb2xlYW4ocnVubmluZylcbiAgaWYgKHN0YXRlLmFnZW50UnVubmluZyA9PT0gbmV4dCkgcmV0dXJuXG4gIHN0YXRlLmFnZW50UnVubmluZyA9IG5leHRcbiAgbm90aWZ5KClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5VGhlbWUodGhlbWUpIHtcbiAgY29uc3QgbmV4dCA9IHRoZW1lID09PSAnbGlnaHQnIHx8IHRoZW1lID09PSAnc3lzdGVtJyA/IHRoZW1lIDogJ2RhcmsnXG4gIHNldFByZWZzKHsgdGhlbWU6IG5leHQgfSlcbiAgc3RhdGUudGhlbWVNb2RlID0gbmV4dFxuICBzdGF0ZS50aGVtZSA9IHJlc29sdmVUaGVtZShuZXh0KVxuICBub3RpZnkoKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkZpbGVzKHJvb3QpIHtcbiAgd2luZG93LmNsZWFyVGltZW91dChjbG9zZVRpbWVyKVxuICBpZiAoc3RhdGUucGFuZWwgPT09ICdmaWxlcycgJiYgc3RhdGUucm9vdCA9PT0gcm9vdCAmJiAhc3RhdGUuY2xvc2luZykge1xuICAgIGNsb3NlUGFuZWwoKVxuICAgIHJldHVyblxuICB9XG4gIHN0YXRlLmNsb3NpbmcgPSBmYWxzZVxuICBzdGF0ZS5zZXR0aW5nc09wZW4gPSBmYWxzZVxuICBzdGF0ZS5yb290ID0gcm9vdFxuICByZW1lbWJlcldvcmtzcGFjZVJvb3Qocm9vdClcbiAgc3RhdGUucGFuZWwgPSAnZmlsZXMnXG4gIG5vdGlmeSgpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuVGVybWluYWwocm9vdCkge1xuICB3aW5kb3cuY2xlYXJUaW1lb3V0KGNsb3NlVGltZXIpXG4gIHN0YXRlLmNsb3NpbmcgPSBmYWxzZVxuICBzdGF0ZS5yb290ID0gcm9vdFxuICBzdGF0ZS5wYW5lbCA9ICd0ZXJtaW5hbCdcbiAgbm90aWZ5KClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsb3NlUGFuZWwoKSB7XG4gIGlmICghc3RhdGUucGFuZWwpIHJldHVyblxuICB3aW5kb3cuY2xlYXJUaW1lb3V0KGNsb3NlVGltZXIpXG4gIHN0YXRlLmNsb3NpbmcgPSB0cnVlXG4gIHN0YXRlLnNldHRpbmdzT3BlbiA9IGZhbHNlXG4gIG5vdGlmeSgpXG4gIGNsb3NlVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgc3RhdGUucGFuZWwgPSBudWxsXG4gICAgc3RhdGUuY2xvc2luZyA9IGZhbHNlXG4gICAgbm90aWZ5KClcbiAgfSwgMjAwKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0RWRpdG9yV2lkdGgod2lkdGgpIHtcbiAgY29uc3QgbmV4dCA9IE1hdGgucm91bmQoTnVtYmVyKHdpZHRoKSB8fCAwKVxuICBpZiAobmV4dCA8PSAwIHx8IHN0YXRlLmVkaXRvcldpZHRoID09PSBuZXh0KSB7XG4gICAgaWYgKG5leHQgPiAwKSBzZXRQcmVmcyh7IGVkaXRvcldpZHRoOiBuZXh0IH0pXG4gICAgcmV0dXJuXG4gIH1cbiAgc3RhdGUuZWRpdG9yV2lkdGggPSBuZXh0XG4gIHNldFByZWZzKHsgZWRpdG9yV2lkdGg6IG5leHQgfSlcbiAgbm90aWZ5KClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbGxhcHNlRWRpdG9yKCkge1xuICBzdGF0ZS5lZGl0b3JDb2xsYXBzZWQgPSB0cnVlXG4gIG5vdGlmeSgpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBleHBhbmRFZGl0b3IoKSB7XG4gIHN0YXRlLmVkaXRvckNvbGxhcHNlZCA9IGZhbHNlXG4gIG5vdGlmeSgpXG59XG5cbmZ1bmN0aW9uIHVzZVN0b3JlKCkge1xuICBjb25zdCBbLCByZWRyYXddID0gdXNlU3RhdGUoMClcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBsaXN0ZW5lciA9ICgpID0+IHJlZHJhdygodmFsdWUpID0+IHZhbHVlICsgMSlcbiAgICBzdGF0ZS5saXN0ZW5lcnMuYWRkKGxpc3RlbmVyKVxuICAgIHJldHVybiAoKSA9PiBzdGF0ZS5saXN0ZW5lcnMuZGVsZXRlKGxpc3RlbmVyKVxuICB9LCBbXSlcbiAgcmV0dXJuIHN0YXRlXG59XG5cbmZ1bmN0aW9uIHVpSWNvbihraW5kKSB7XG4gIGNvbnN0IHBhdGhzID0ge1xuICAgIGNsb3NlOiAnPHBhdGggZD1cIm02IDYgMTIgMTJNMTggNiA2IDE4XCIvPicsXG4gICAgY2hldnJvbjogJzxwYXRoIGQ9XCJtOSA3IDUgNS01IDVcIi8+JyxcbiAgICBjb2xsYXBzZTogJzxwYXRoIGQ9XCJtOSA2IDYgNi02IDZNMTUgNmw2IDYtNiA2XCIvPicsXG4gICAgZXhwYW5kOiAnPHBhdGggZD1cIk0xNSA2IDkgMTJsNiA2TTkgNiAzIDEybDYgNlwiLz4nLFxuICAgIGdlYXI6ICc8Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjNcIi8+PHBhdGggZD1cIk0xMiAzLjV2Mi4yTTEyIDE4LjNWMjAuNU00LjkgNi41bDEuNiAxLjZNMTcuNSAxNS45bDEuNiAxLjZNMy41IDEyaDIuMk0xOC4zIDEySDIwLjVNNC45IDE3LjVsMS42LTEuNk0xNy41IDguMWwxLjYtMS42XCIvPicsXG4gICAgZXh0ZXJuYWw6ICc8cGF0aCBkPVwiTTE0IDVoNXY1TTE5IDVsLTggOE0xMCA1SDYuNUExLjUgMS41IDAgMCAwIDUgNi41djExQTEuNSAxLjUgMCAwIDAgNi41IDE5aDExYTEuNSAxLjUgMCAwIDAgMS41LTEuNVYxNFwiLz4nLFxuICAgIHN1bjogJzxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiNFwiLz48cGF0aCBkPVwiTTEyIDN2Mk0xMiAxOXYyTTQuMiA0LjJsMS40IDEuNE0xOC40IDE4LjRsMS40IDEuNE0zIDEyaDJNMTkgMTJoMk00LjIgMTkuOGwxLjQtMS40TTE4LjQgNS42bDEuNC0xLjRcIi8+JyxcbiAgICBtb29uOiAnPHBhdGggZD1cIk0xNiA0LjVBNy41IDcuNSAwIDEgMCAyMCAxNCA2IDYgMCAwIDEgMTYgNC41elwiLz4nLFxuICAgIGRpc3BsYXk6ICc8cmVjdCB4PVwiM1wiIHk9XCI1XCIgd2lkdGg9XCIxOFwiIGhlaWdodD1cIjEyXCIgcng9XCIxLjVcIi8+PHBhdGggZD1cIk04IDE5aDhNMTIgMTd2MlwiLz4nLFxuICAgIHNhdmU6ICc8cGF0aCBkPVwiTTUgNWgxMWwzIDN2MTFINXpcIi8+PHBhdGggZD1cIk04IDV2NWg3VjVNOCAxOXYtNmg4djZcIi8+JyxcbiAgfVxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHtcbiAgICBjbGFzc05hbWU6IGB3Zi1pY29uIHdmLXVpLWljb24ke2tpbmQgPT09ICdjaGV2cm9uJyA/ICcgd2YtY2hldnJvbicgOiAnJ31gLFxuICAgICdhcmlhLWhpZGRlbic6IHRydWUsXG4gICAgZGFuZ2Vyb3VzbHlTZXRJbm5lckhUTUw6IHsgX19odG1sOiBgPHN2ZyB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+JHtwYXRoc1traW5kXSA/PyBwYXRocy5jbG9zZX08L3N2Zz5gIH0sXG4gIH0pXG59XG5cbmZ1bmN0aW9uIGZpbGVHbHlwaChuYW1lKSB7XG4gIGNvbnN0IGljb24gPSBzZXRpRmlsZUljb24obmFtZSwgc3RhdGUudGhlbWUgPT09ICdsaWdodCcpXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywge1xuICAgIGNsYXNzTmFtZTogJ3dmLWljb24gd2Ytc2V0aScsXG4gICAgJ2FyaWEtaGlkZGVuJzogdHJ1ZSxcbiAgICBzdHlsZTogeyBjb2xvcjogaWNvbi5jb2xvciB9LFxuICB9LCBpY29uLmNoYXIpXG59XG5cbmZ1bmN0aW9uIGZvbGRlckdseXBoKG9wZW4pIHtcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7XG4gICAgY2xhc3NOYW1lOiAnd2YtaWNvbiB3Zi1maWxlLWljb24nLFxuICAgICdhcmlhLWhpZGRlbic6IHRydWUsXG4gICAgZGFuZ2Vyb3VzbHlTZXRJbm5lckhUTUw6IHsgX19odG1sOiBmb2xkZXJJY29uU3ZnKG9wZW4pIH0sXG4gIH0pXG59XG5cbmZ1bmN0aW9uIHBvc2l4KHZhbHVlKSB7XG4gIGxldCB0ZXh0ID0gU3RyaW5nKHZhbHVlIHx8ICcnKS50cmltKClcbiAgdGV4dCA9IHRleHQucmVwbGFjZSgvXlsnXCJgXSt8WydcImBdKyQvZywgJycpXG4gIGlmICh0ZXh0LnN0YXJ0c1dpdGgoJ2ZpbGU6Ly8nKSkge1xuICAgIHRyeSB7XG4gICAgICB0ZXh0ID0gZGVjb2RlVVJJQ29tcG9uZW50KG5ldyBVUkwodGV4dCkucGF0aG5hbWUpXG4gICAgICBpZiAoL15cXC9bQS1aYS16XTovLnRlc3QodGV4dCkpIHRleHQgPSB0ZXh0LnNsaWNlKDEpXG4gICAgfSBjYXRjaCB7IC8qIGtlZXAgb3JpZ2luYWwgKi8gfVxuICB9XG4gIHRleHQgPSB0ZXh0LnJlcGxhY2UoL1xcXFwvZywgJy8nKVxuICB0ZXh0ID0gdGV4dC5yZXBsYWNlKC9bOiNdTD9cXGQrKFs6LF1cXGQrKT8kLywgJycpXG4gIHJldHVybiB0ZXh0XG59XG5cbmZ1bmN0aW9uIHNlc3Npb25Dd2Qod29ya3NwYWNlcykge1xuICBjb25zdCBzZXNzaW9ucyA9IHdvcmtzcGFjZXM/LnNlc3Npb25zPy5saXN0Py5nZXRTbmFwc2hvdD8uKClcbiAgY29uc3QgY3VycmVudCA9IHNlc3Npb25zPy5jdXJyZW50XG4gIHJldHVybiAoY3VycmVudCAmJiBzZXNzaW9ucz8uYnlJZD8uW2N1cnJlbnRdPy5jd2QpIHx8ICcnXG59XG5cbmZ1bmN0aW9uIGluc2lkZVJvb3Qocm9vdCwgZnVsbCkge1xuICBjb25zdCBiYXNlID0gcG9zaXgocm9vdCkucmVwbGFjZSgvXFwvJC8sICcnKS50b0xvd2VyQ2FzZSgpXG4gIGNvbnN0IHBhdGggPSBwb3NpeChmdWxsKS50b0xvd2VyQ2FzZSgpXG4gIHJldHVybiBCb29sZWFuKGJhc2UpICYmIChwYXRoID09PSBiYXNlIHx8IHBhdGguc3RhcnRzV2l0aChgJHtiYXNlfS9gKSlcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIG9wZW5BYnNvbHV0ZUluQ2FudmFzKGFic1BhdGgsIHdvcmtzcGFjZXMpIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBwb3NpeEZ1bGwgPSBwb3NpeChhYnNQYXRoKVxuICAgIGlmICghcG9zaXhGdWxsKSB0aHJvdyBuZXcgRXJyb3IoJ2VtcHR5IHBhdGgnKVxuICAgIGNvbnN0IGl0ZW1zID0gd29ya3NwYWNlcz8ubGlzdD8uZ2V0U25hcHNob3Q/LigpPy5pdGVtcyA/PyBbXVxuICAgIGNvbnN0IGN3ZCA9IHNlc3Npb25Dd2Qod29ya3NwYWNlcylcbiAgICBjb25zdCBsb29rc0Fic29sdXRlID0gL15bQS1aYS16XTovLnRlc3QocG9zaXhGdWxsKSB8fCBwb3NpeEZ1bGwuc3RhcnRzV2l0aCgnLycpXG4gICAgY29uc3QgbWF0Y2ggPSBpdGVtcy5maW5kKChpdGVtKSA9PiBpbnNpZGVSb290KGl0ZW0ucGF0aCwgbG9va3NBYnNvbHV0ZSA/IHBvc2l4RnVsbCA6IGAke3Bvc2l4KGl0ZW0ucGF0aCl9LyR7cG9zaXhGdWxsfWApKVxuICAgIGxldCByb290ID0gbWF0Y2g/LnBhdGggfHwgY3dkIHx8IHN0YXRlLnJvb3QgfHwgaXRlbXNbMF0/LnBhdGggfHwgJydcbiAgICBsZXQgcmVsID0gbG9va3NBYnNvbHV0ZVxuICAgICAgPyAoaW5zaWRlUm9vdChyb290LCBwb3NpeEZ1bGwpID8gcG9zaXhGdWxsLnNsaWNlKHBvc2l4KHJvb3QpLmxlbmd0aCkucmVwbGFjZSgvXlxcLy8sICcnKSA6IHBvc2l4RnVsbClcbiAgICAgIDogcG9zaXhGdWxsLnJlcGxhY2UoL15cXC5cXC8vLCAnJylcbiAgICBpZiAobG9va3NBYnNvbHV0ZSAmJiByb290ICYmICFpbnNpZGVSb290KHJvb3QsIHBvc2l4RnVsbCkpIHtcbiAgICAgIHJlbCA9IHBvc2l4RnVsbC5zcGxpdCgnLycpLmZpbHRlcihCb29sZWFuKS5wb3AoKSB8fCBwb3NpeEZ1bGxcbiAgICAgIHJvb3QgPSBwb3NpeEZ1bGwuc2xpY2UoMCwgcG9zaXhGdWxsLmxlbmd0aCAtIHJlbC5sZW5ndGgpLnJlcGxhY2UoL1xcLyQvLCAnJylcbiAgICB9XG4gICAgY29uc3QgbmFtZSA9IHBvc2l4KHJlbCkuc3BsaXQoJy8nKS5maWx0ZXIoQm9vbGVhbikucG9wKCkgfHwgcmVsXG4gICAgaWYgKHJvb3QpIHN0YXRlLnJvb3QgPSByb290XG4gICAgc3RhdGUuZWRpdG9yQ29sbGFwc2VkID0gZmFsc2VcbiAgICBhd2FpdCBvcGVuRmlsZShyb290LCB7IG5hbWUsIHBhdGg6IHJlbCB8fCBuYW1lIH0pXG4gIH0gY2F0Y2ggKHJlYXNvbikge1xuICAgIHdpbmRvdy5hbGVydChgXHU2NUUwXHU2Q0Q1XHU1NzI4XHU3NTNCXHU2NzdGXHU0RTJEXHU2MjUzXHU1RjAwXHVGRjFBJHtyZWFzb24gaW5zdGFuY2VvZiBFcnJvciA/IHJlYXNvbi5tZXNzYWdlIDogU3RyaW5nKHJlYXNvbil9YClcbiAgICB0aHJvdyByZWFzb25cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkSnNvbihyZXNwb25zZSkge1xuICBjb25zdCB0ZXh0ID0gYXdhaXQgcmVzcG9uc2UudGV4dCgpXG4gIGxldCBkYXRhID0ge31cbiAgdHJ5IHtcbiAgICBkYXRhID0gdGV4dCA/IEpTT04ucGFyc2UodGV4dCkgOiB7fVxuICB9IGNhdGNoIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IocmVzcG9uc2Uub2sgPyAnXHU3NkVFXHU1RjU1XHU2M0E1XHU1M0UzXHU4RkQ0XHU1NkRFXHU0RTg2XHU3RjUxXHU5ODc1XHU4MDBDXHU0RTBEXHU2NjJGXHU2NTg3XHU0RUY2XHU1MjE3XHU4ODY4XHVGRjBDXHU4QkY3XHU5MUNEXHU1NDJGIGRzaCB3ZWInIDogYEhUVFAgJHtyZXNwb25zZS5zdGF0dXN9YClcbiAgfVxuICBpZiAoIXJlc3BvbnNlLm9rKSB0aHJvdyBuZXcgRXJyb3IoZGF0YS5lcnJvciA/PyBgSFRUUCAke3Jlc3BvbnNlLnN0YXR1c31gKVxuICByZXR1cm4gZGF0YVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbGlzdERpcihyb290LCBwYXRoLCBzaWduYWwpIHtcbiAgaWYgKCFyb290KSB0aHJvdyBuZXcgRXJyb3IoJ1x1NjcyQVx1NjI3RVx1NTIzMFx1NURFNVx1NEY1Q1x1NTMzQVx1OERFRlx1NUY4NCcpXG4gIGNvbnN0IHBhcmFtcyA9IG5ldyBVUkxTZWFyY2hQYXJhbXMoKVxuICBwYXJhbXMuc2V0KCdyb290Jywgcm9vdClcbiAgaWYgKHBhdGggJiYgcGF0aCAhPT0gJy4nKSBwYXJhbXMuc2V0KCdwYXRoJywgcGF0aClcbiAgY29uc3QgZGF0YSA9IGF3YWl0IHJlYWRKc29uKGF3YWl0IGZldGNoKGAke1RSRUV9PyR7cGFyYW1zfWAsIHNpZ25hbCA/IHsgc2lnbmFsIH0gOiB1bmRlZmluZWQpKVxuICBpZiAoIUFycmF5LmlzQXJyYXkoZGF0YS5maWxlcykpIHRocm93IG5ldyBFcnJvcignXHU3NkVFXHU1RjU1XHU1MjE3XHU4ODY4XHU2ODNDXHU1RjBGXHU2NUUwXHU2NTQ4JylcbiAgcmV0dXJuIGRhdGEuZmlsZXNcbn1cblxuYXN5bmMgZnVuY3Rpb24gb3BlbkZpbGUocm9vdCwgZmlsZSkge1xuICBjb25zdCBkYXRhID0gYXdhaXQgcmVhZEpzb24oYXdhaXQgZmV0Y2goRklMRSwge1xuICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgIGhlYWRlcnM6IHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9LFxuICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcm9vdCwgcGF0aDogZmlsZS5wYXRoIH0pLFxuICB9KSlcbiAgY29uc3QgY29udGVudCA9IGRhdGEuY29udGVudCA/PyAnJ1xuICBjb25zdCBleGlzdGluZyA9IHN0YXRlLnRhYnMuZmluZCgodGFiKSA9PiB0YWIucGF0aCA9PT0gZmlsZS5wYXRoICYmIHRhYi5yb290ID09PSByb290KVxuICBpZiAoIWV4aXN0aW5nKSB7XG4gICAgc3RhdGUudGFicyA9IFsuLi5zdGF0ZS50YWJzLCB7XG4gICAgICBuYW1lOiBmaWxlLm5hbWUsXG4gICAgICBwYXRoOiBmaWxlLnBhdGgsXG4gICAgICByb290LFxuICAgICAgY29udGVudCxcbiAgICAgIHNhdmVkOiBjb250ZW50LFxuICAgIH1dXG4gIH1cbiAgc3RhdGUuYWN0aXZlUGF0aCA9IGZpbGUucGF0aFxuICBzdGF0ZS5lZGl0b3JDb2xsYXBzZWQgPSBmYWxzZVxuICBub3RpZnkoKVxufVxuXG5hc3luYyBmdW5jdGlvbiBvcGVuSW5TeXN0ZW0odGFiKSB7XG4gIGF3YWl0IHJlYWRKc29uKGF3YWl0IGZldGNoKE9QRU5fU1lTVEVNLCB7XG4gICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgaGVhZGVyczogeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXG4gICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyByb290OiB0YWIucm9vdCwgcGF0aDogdGFiLnBhdGggfSksXG4gIH0pKVxufVxuXG5mdW5jdGlvbiBUcmVlTm9kZSh7IGZpbGUsIGRlcHRoLCByb290IH0pIHtcbiAgY29uc3QgY3VycmVudCA9IHVzZVN0b3JlKClcbiAgY29uc3QgW29wZW4sIHNldE9wZW5dID0gdXNlU3RhdGUoZmFsc2UpXG4gIGNvbnN0IFtjaGlsZHJlbiwgc2V0Q2hpbGRyZW5dID0gdXNlU3RhdGUobnVsbClcbiAgY29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSB1c2VTdGF0ZSgnJylcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWZpbGUuaXNEaXJlY3RvcnkgfHwgIW9wZW4gfHwgY2hpbGRyZW4gIT09IG51bGwpIHJldHVyblxuICAgIGxldCBjYW5jZWxsZWQgPSBmYWxzZVxuICAgIGxpc3REaXIocm9vdCwgZmlsZS5wYXRoKS50aGVuKChmaWxlcykgPT4ge1xuICAgICAgaWYgKCFjYW5jZWxsZWQpIHsgc2V0Q2hpbGRyZW4oZmlsZXMpOyBzZXRFcnJvcignJykgfVxuICAgIH0pLmNhdGNoKChyZWFzb24pID0+IHtcbiAgICAgIGlmICghY2FuY2VsbGVkKSBzZXRFcnJvcihyZWFzb24gaW5zdGFuY2VvZiBFcnJvciA/IHJlYXNvbi5tZXNzYWdlIDogJ1x1NjVFMFx1NkNENVx1OEJGQlx1NTNENlx1NzZFRVx1NUY1NScpXG4gICAgfSlcbiAgICByZXR1cm4gKCkgPT4geyBjYW5jZWxsZWQgPSB0cnVlIH1cbiAgfSwgW29wZW4sIGZpbGUucGF0aCwgZmlsZS5pc0RpcmVjdG9yeSwgcm9vdCwgY2hpbGRyZW5dKVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFJlYWN0LkZyYWdtZW50LCBudWxsLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcbiAgICAgIHR5cGU6ICdidXR0b24nLFxuICAgICAgY2xhc3NOYW1lOiBgd2Ytcm93JHtjdXJyZW50LmFjdGl2ZVBhdGggPT09IGZpbGUucGF0aCA/ICcgaXMtYWN0aXZlJyA6ICcnfSR7b3BlbiA/ICcgaXMtb3BlbicgOiAnJ31gLFxuICAgICAgc3R5bGU6IHsgcGFkZGluZ0xlZnQ6IGAkezEwICsgZGVwdGggKiAxNH1weGAgfSxcbiAgICAgIGRyYWdnYWJsZTogdHJ1ZSxcbiAgICAgIHRpdGxlOiAnXHU2MkQ2XHU1MjMwXHU4RjkzXHU1MTY1XHU2ODQ2XHU1M0VGXHU1RjE1XHU3NTI4XHU2QjY0XHU4REVGXHU1Rjg0JyxcbiAgICAgIG9uRHJhZ1N0YXJ0OiAoZXZlbnQpID0+IHtcbiAgICAgICAgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKClcbiAgICAgICAgd3JpdGVGaWxlRHJhZyhldmVudCwgeyAuLi5maWxlLCByb290IH0pXG4gICAgICB9LFxuICAgICAgb25DbGljazogKCkgPT4ge1xuICAgICAgICBpZiAoZmlsZS5pc0RpcmVjdG9yeSkgc2V0T3BlbigodmFsdWUpID0+ICF2YWx1ZSlcbiAgICAgICAgZWxzZSBvcGVuRmlsZShyb290LCBmaWxlKVxuICAgICAgfSxcbiAgICB9LFxuICAgICAgZmlsZS5pc0RpcmVjdG9yeVxuICAgICAgICA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogYHdmLXR1cm4ke29wZW4gPyAnIGlzLW9wZW4nIDogJyd9YCB9LCB1aUljb24oJ2NoZXZyb24nKSlcbiAgICAgICAgOiBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6ICd3Zi10dXJuJyB9KSxcbiAgICAgIGZpbGUuaXNEaXJlY3RvcnkgPyBmb2xkZXJHbHlwaChvcGVuKSA6IGZpbGVHbHlwaChmaWxlLm5hbWUpLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiAnd2YtbmFtZScgfSwgZmlsZS5uYW1lKSxcbiAgICApLFxuICAgIGVycm9yID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1lcnJvcicsIHN0eWxlOiB7IG1hcmdpbkxlZnQ6IGAkezI0ICsgZGVwdGggKiAxNH1weGAgfSB9LCBlcnJvcikgOiBudWxsLFxuICAgIG9wZW4gJiYgY2hpbGRyZW4gPyBjaGlsZHJlbi5tYXAoKGNoaWxkKSA9PiBSZWFjdC5jcmVhdGVFbGVtZW50KFRyZWVOb2RlLCB7XG4gICAgICBrZXk6IGNoaWxkLnBhdGgsXG4gICAgICBmaWxlOiBjaGlsZCxcbiAgICAgIGRlcHRoOiBkZXB0aCArIDEsXG4gICAgICByb290LFxuICAgIH0pKSA6IG51bGwsXG4gIClcbn1cblxuZnVuY3Rpb24gRmlsZVRyZWUoKSB7XG4gIGNvbnN0IGN1cnJlbnQgPSB1c2VTdG9yZSgpXG4gIGNvbnN0IFtmaWxlcywgc2V0RmlsZXNdID0gdXNlU3RhdGUoW10pXG4gIGNvbnN0IFtlcnJvciwgc2V0RXJyb3JdID0gdXNlU3RhdGUoJycpXG4gIGNvbnN0IFtsb2FkaW5nLCBzZXRMb2FkaW5nXSA9IHVzZVN0YXRlKHRydWUpXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgbGV0IGNhbmNlbGxlZCA9IGZhbHNlXG4gICAgc2V0TG9hZGluZyh0cnVlKVxuICAgIGxpc3REaXIoY3VycmVudC5yb290LCAnLicpLnRoZW4oKGl0ZW1zKSA9PiB7XG4gICAgICBpZiAoIWNhbmNlbGxlZCkgeyBzZXRGaWxlcyhpdGVtcyk7IHNldEVycm9yKCcnKTsgc2V0TG9hZGluZyhmYWxzZSkgfVxuICAgIH0pLmNhdGNoKChyZWFzb24pID0+IHtcbiAgICAgIGlmICghY2FuY2VsbGVkKSB7XG4gICAgICAgIHNldEZpbGVzKFtdKVxuICAgICAgICBzZXRFcnJvcihyZWFzb24gaW5zdGFuY2VvZiBFcnJvciA/IHJlYXNvbi5tZXNzYWdlIDogJ1x1NjVFMFx1NkNENVx1OEJGQlx1NTNENlx1NURFNVx1NEY1Q1x1NTMzQScpXG4gICAgICAgIHNldExvYWRpbmcoZmFsc2UpXG4gICAgICB9XG4gICAgfSlcbiAgICByZXR1cm4gKCkgPT4geyBjYW5jZWxsZWQgPSB0cnVlIH1cbiAgfSwgW2N1cnJlbnQucm9vdF0pXG5cbiAgaWYgKGN1cnJlbnQuc2V0dGluZ3NPcGVuKSB7XG4gICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoRmlsZVNldHRpbmdzUGFnZSwge1xuICAgICAgb25CYWNrOiAoKSA9PiB7IHN0YXRlLnNldHRpbmdzT3BlbiA9IGZhbHNlOyBub3RpZnkoKSB9LFxuICAgICAgb25DaGFuZ2U6IChuZXh0KSA9PiBhcHBseVRoZW1lKG5leHQudGhlbWUpLFxuICAgIH0pXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi10cmVlJyB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtdG9vbGJhcicgfSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXRvb2xiYXItdGl0bGUnIH0sICdcdTY1ODdcdTRFRjYnKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcbiAgICAgICAgdHlwZTogJ2J1dHRvbicsXG4gICAgICAgIGNsYXNzTmFtZTogJ3dmLWljb24tYnRuJyxcbiAgICAgICAgdGl0bGU6ICdcdThCQkVcdTdGNkUnLFxuICAgICAgICBvbkNsaWNrOiAoKSA9PiB7IHN0YXRlLnNldHRpbmdzT3BlbiA9IHRydWU7IG5vdGlmeSgpIH0sXG4gICAgICB9LCB1aUljb24oJ2dlYXInKSksXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7IHR5cGU6ICdidXR0b24nLCBjbGFzc05hbWU6ICd3Zi1pY29uLWJ0bicsIHRpdGxlOiAnXHU1MTczXHU5NUVEXHU2NTg3XHU0RUY2XHU2ODExJywgb25DbGljazogY2xvc2VQYW5lbCB9LCB1aUljb24oJ2Nsb3NlJykpLFxuICAgICksXG4gICAgZXJyb3IgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLWVycm9yJyB9LCBgXHU2NUUwXHU2Q0Q1XHU4QkZCXHU1M0Q2XHU2NzJDXHU1NzMwXHU1REU1XHU0RjVDXHU1MzNBXHVGRjFBJHtlcnJvcn1gKSA6IG51bGwsXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1saXN0JyB9LFxuICAgICAgZmlsZXMubWFwKChmaWxlKSA9PiBSZWFjdC5jcmVhdGVFbGVtZW50KFRyZWVOb2RlLCB7IGtleTogZmlsZS5wYXRoLCBmaWxlLCBkZXB0aDogMCwgcm9vdDogY3VycmVudC5yb290IH0pKSxcbiAgICAgIGxvYWRpbmcgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLW11dGVkJyB9LCAnXHU2QjYzXHU1NzI4XHU4QkZCXHU1M0Q2XHU1REU1XHU0RjVDXHU1MzNBXHUyMDI2JykgOiBudWxsLFxuICAgICAgIWxvYWRpbmcgJiYgIWVycm9yICYmIGZpbGVzLmxlbmd0aCA9PT0gMCA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtbXV0ZWQnIH0sIGBcdTZCNjRcdTc2RUVcdTVGNTVcdTRFM0FcdTdBN0Eke2N1cnJlbnQucm9vdCA/IGBcdUZGMDgke2N1cnJlbnQucm9vdH1cdUZGMDlgIDogJyd9YCkgOiBudWxsLFxuICAgICksXG4gIClcbn1cblxuZnVuY3Rpb24gY2xvc2VUYWIodGFiKSB7XG4gIGNvbnN0IGRpcnR5ID0gdGFiLmNvbnRlbnQgIT09IHRhYi5zYXZlZFxuICBpZiAoZGlydHkgJiYgIXdpbmRvdy5jb25maXJtKGAke3RhYi5uYW1lfSBcdTY3MDlcdTY3MkFcdTRGRERcdTVCNThcdTc2ODRcdTY2RjRcdTY1MzlcdUZGMENcdTc4NkVcdTVCOUFcdTUxNzNcdTk1RURcdUZGMUZgKSkgcmV0dXJuXG4gIHN0YXRlLnRhYnMgPSBzdGF0ZS50YWJzLmZpbHRlcigoaXRlbSkgPT4gaXRlbS5wYXRoICE9PSB0YWIucGF0aCB8fCBpdGVtLnJvb3QgIT09IHRhYi5yb290KVxuICBpZiAoc3RhdGUuYWN0aXZlUGF0aCA9PT0gdGFiLnBhdGgpIHN0YXRlLmFjdGl2ZVBhdGggPSBzdGF0ZS50YWJzLmF0KC0xKT8ucGF0aCA/PyBudWxsXG4gIG5vdGlmeSgpXG59XG5cbmZ1bmN0aW9uIGFjdGl2ZVRhYigpIHtcbiAgcmV0dXJuIHN0YXRlLnRhYnMuZmluZCgodGFiKSA9PiB0YWIucGF0aCA9PT0gc3RhdGUuYWN0aXZlUGF0aCkgPz8gbnVsbFxufVxuXG5mdW5jdGlvbiBpc1NhdmVIb3RrZXkoZXZlbnQpIHtcbiAgaWYgKCEoZXZlbnQuY3RybEtleSB8fCBldmVudC5tZXRhS2V5KSB8fCBldmVudC5hbHRLZXkgfHwgZXZlbnQuc2hpZnRLZXkgfHwgZXZlbnQucmVwZWF0KSByZXR1cm4gZmFsc2VcbiAgcmV0dXJuIGV2ZW50LmNvZGUgPT09ICdLZXlTJyB8fCBTdHJpbmcoZXZlbnQua2V5KS50b0xvd2VyQ2FzZSgpID09PSAncydcbn1cblxuZnVuY3Rpb24gdGFiQ29udGVudCh0YWIpIHtcbiAgY29uc3QgYXJlYSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ3RleHRhcmVhLndmLWNvZGUnKVxuICBpZiAoYXJlYSAmJiBzdGF0ZS5hY3RpdmVQYXRoID09PSB0YWIucGF0aCkgcmV0dXJuIGFyZWEudmFsdWVcbiAgcmV0dXJuIHRhYj8uY29udGVudCA/PyAnJ1xufVxuXG5hc3luYyBmdW5jdGlvbiBzYXZlVGFiKHRhYikge1xuICBpZiAoIXRhYikgcmV0dXJuXG4gIGlmIChzdGF0ZS5hZ2VudFJ1bm5pbmcpIHRocm93IG5ldyBFcnJvcignXHU2NjdBXHU4MEZEXHU0RjUzXHU3NTFGXHU2MjEwXHU0RTJEXHVGRjBDXHU2NjgyXHU0RTBEXHU4MEZEXHU0RkREXHU1QjU4JylcbiAgY29uc3QgY29udGVudCA9IHRhYkNvbnRlbnQodGFiKVxuICBjb25zdCBjb250cm9sbGVyID0gdHlwZW9mIEFib3J0Q29udHJvbGxlciA9PT0gJ2Z1bmN0aW9uJyA/IG5ldyBBYm9ydENvbnRyb2xsZXIoKSA6IG51bGxcbiAgY29uc3QgdGltZXIgPSBjb250cm9sbGVyID8gd2luZG93LnNldFRpbWVvdXQoKCkgPT4gY29udHJvbGxlci5hYm9ydCgpLCAyMDAwMCkgOiAwXG4gIHRyeSB7XG4gICAgY29uc3QgcGF5bG9hZCA9IEpTT04uc3RyaW5naWZ5KHsgcm9vdDogdGFiLnJvb3QsIHBhdGg6IHRhYi5wYXRoLCBjb250ZW50IH0pXG4gICAgY29uc3QgaGVhZGVycyA9IHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9XG4gICAgbGV0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goV1JJVEUsIHsgbWV0aG9kOiAnUE9TVCcsIGhlYWRlcnMsIGJvZHk6IHBheWxvYWQsIHNpZ25hbDogY29udHJvbGxlcj8uc2lnbmFsIH0pXG4gICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChGSUxFLCB7IG1ldGhvZDogJ1BPU1QnLCBoZWFkZXJzLCBib2R5OiBwYXlsb2FkLCBzaWduYWw6IGNvbnRyb2xsZXI/LnNpZ25hbCB9KVxuICAgIH1cbiAgICBjb25zdCBkYXRhID0gYXdhaXQgcmVhZEpzb24ocmVzcG9uc2UpXG4gICAgaWYgKGRhdGEuc2F2ZWQgIT09IHRydWUpIHRocm93IG5ldyBFcnJvcignXHU3OEMxXHU3NkQ4XHU2NzJBXHU3ODZFXHU4QkE0XHU1MTk5XHU1MTY1XHVGRjBDXHU4QkY3XHU5MUNEXHU1NDJGIGRzaCB3ZWIgXHU1NDBFXHU1MThEXHU0RkREXHU1QjU4JylcbiAgICBzdGF0ZS50YWJzID0gc3RhdGUudGFicy5tYXAoKGl0ZW0pID0+IChcbiAgICAgIGl0ZW0ucGF0aCA9PT0gdGFiLnBhdGggJiYgaXRlbS5yb290ID09PSB0YWIucm9vdFxuICAgICAgICA/IHsgLi4uaXRlbSwgY29udGVudCwgc2F2ZWQ6IGNvbnRlbnQgfVxuICAgICAgICA6IGl0ZW1cbiAgICApKVxuICAgIG5vdGlmeSgpXG4gIH0gZmluYWxseSB7XG4gICAgaWYgKHRpbWVyKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRpbWVyKVxuICB9XG59XG5cbmZ1bmN0aW9uIGlzQWRkU2VsZWN0aW9uSG90a2V5KGV2ZW50KSB7XG4gIGlmICghKGV2ZW50LmN0cmxLZXkgfHwgZXZlbnQubWV0YUtleSkgfHwgZXZlbnQuYWx0S2V5IHx8IGV2ZW50LnNoaWZ0S2V5IHx8IGV2ZW50LnJlcGVhdCkgcmV0dXJuIGZhbHNlXG4gIHJldHVybiBldmVudC5jb2RlID09PSAnS2V5TCcgfHwgU3RyaW5nKGV2ZW50LmtleSkudG9Mb3dlckNhc2UoKSA9PT0gJ2wnXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlQWN0aXZlRnJvbUtleWJvYXJkKGV2ZW50KSB7XG4gIGlmIChpc0FkZFNlbGVjdGlvbkhvdGtleShldmVudCkpIHtcbiAgICBjb25zdCBhcmVhID0gZXZlbnQudGFyZ2V0Py5jbG9zZXN0Py4oJ3RleHRhcmVhLndmLWNvZGUnKSB8fCAoZXZlbnQudGFyZ2V0Py5jbGFzc0xpc3Q/LmNvbnRhaW5zKCd3Zi1jb2RlJykgPyBldmVudC50YXJnZXQgOiBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCd0ZXh0YXJlYS53Zi1jb2RlJykpXG4gICAgY29uc3QgdGFiID0gYWN0aXZlVGFiKClcbiAgICBpZiAoIXRhYiB8fCAhYXJlYSkgcmV0dXJuXG4gICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXG4gICAgZXZlbnQuc3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uPy4oKVxuICAgIGFkZENhbnZhc1NlbGVjdGlvblRvQ2hhdCh0YWIsIGFyZWEpXG4gICAgcmV0dXJuXG4gIH1cbiAgaWYgKCFpc1NhdmVIb3RrZXkoZXZlbnQpKSByZXR1cm5cbiAgY29uc3QgdGFiID0gYWN0aXZlVGFiKClcbiAgaWYgKCF0YWIpIHJldHVyblxuICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXG4gIGV2ZW50LnN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbj8uKClcbiAgaWYgKHN0YXRlLmFnZW50UnVubmluZykgcmV0dXJuXG4gIHNhdmVUYWIodGFiKS5jYXRjaCgocmVhc29uKSA9PiB7XG4gICAgY29uc3QgbWVzc2FnZSA9IHJlYXNvbj8ubmFtZSA9PT0gJ0Fib3J0RXJyb3InID8gJ1x1NEZERFx1NUI1OFx1OEQ4NVx1NjVGNicgOiAocmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6ICdcdTRGRERcdTVCNThcdTU5MzFcdThEMjUnKVxuICAgIHdpbmRvdy5hbGVydChtZXNzYWdlKVxuICB9KVxufVxuXG5mdW5jdGlvbiBsaW5lTGFiZWxzKHRleHQpIHtcbiAgY29uc3QgY291bnQgPSAoU3RyaW5nKHRleHQpLm1hdGNoKC9cXG4vZyk/Lmxlbmd0aCA/PyAwKSArIDFcbiAgbGV0IG91dCA9ICcxJ1xuICBmb3IgKGxldCBpbmRleCA9IDI7IGluZGV4IDw9IGNvdW50OyBpbmRleCArPSAxKSBvdXQgKz0gYFxcbiR7aW5kZXh9YFxuICByZXR1cm4gb3V0XG59XG5cbmZ1bmN0aW9uIENvZGVFZGl0b3IoeyB0YWIgfSkge1xuICBjb25zdCBjdXJyZW50ID0gdXNlU3RvcmUoKVxuICBjb25zdCBsb2NrZWQgPSBjdXJyZW50LmFnZW50UnVubmluZ1xuICBjb25zdCBwcmVSZWYgPSB1c2VSZWYobnVsbClcbiAgY29uc3QgYXJlYVJlZiA9IHVzZVJlZihudWxsKVxuICBjb25zdCBndXR0ZXJSZWYgPSB1c2VSZWYobnVsbClcbiAgZnVuY3Rpb24gc3luY1Njcm9sbCgpIHtcbiAgICBpZiAocHJlUmVmLmN1cnJlbnQgJiYgYXJlYVJlZi5jdXJyZW50KSB7XG4gICAgICBwcmVSZWYuY3VycmVudC5zY3JvbGxUb3AgPSBhcmVhUmVmLmN1cnJlbnQuc2Nyb2xsVG9wXG4gICAgICBwcmVSZWYuY3VycmVudC5zY3JvbGxMZWZ0ID0gYXJlYVJlZi5jdXJyZW50LnNjcm9sbExlZnRcbiAgICB9XG4gICAgaWYgKGd1dHRlclJlZi5jdXJyZW50ICYmIGFyZWFSZWYuY3VycmVudCkge1xuICAgICAgZ3V0dGVyUmVmLmN1cnJlbnQuc2Nyb2xsVG9wID0gYXJlYVJlZi5jdXJyZW50LnNjcm9sbFRvcFxuICAgIH1cbiAgfVxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6IGB3Zi1jb2RlLXdyYXAke2xvY2tlZCA/ICcgaXMtcmVhZG9ubHknIDogJyd9YCB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3ByZScsIHsgcmVmOiBndXR0ZXJSZWYsIGNsYXNzTmFtZTogJ3dmLWd1dHRlcicsICdhcmlhLWhpZGRlbic6IHRydWUgfSwgbGluZUxhYmVscyh0YWIuY29udGVudCA/PyAnJykpLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3ByZScsIHtcbiAgICAgIHJlZjogcHJlUmVmLFxuICAgICAgY2xhc3NOYW1lOiAnd2YtY29kZS1obCcsXG4gICAgICAnYXJpYS1oaWRkZW4nOiB0cnVlLFxuICAgICAgZGFuZ2Vyb3VzbHlTZXRJbm5lckhUTUw6IHsgX19odG1sOiBgJHtoaWdobGlnaHRDb2RlKHRhYi5jb250ZW50ID8/ICcnLCB0YWIucGF0aCl9XFxuYCB9LFxuICAgIH0pLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3RleHRhcmVhJywge1xuICAgICAgcmVmOiBhcmVhUmVmLFxuICAgICAgY2xhc3NOYW1lOiAnd2YtY29kZScsXG4gICAgICB2YWx1ZTogdGFiLmNvbnRlbnQgPz8gJycsXG4gICAgICBzcGVsbENoZWNrOiBmYWxzZSxcbiAgICAgIHJlYWRPbmx5OiBsb2NrZWQsXG4gICAgICB0aXRsZTogbG9ja2VkID8gJ1x1NjY3QVx1ODBGRFx1NEY1M1x1NzUxRlx1NjIxMFx1NEUyRFx1RkYwQ1x1NzUzQlx1Njc3Rlx1NEUzQVx1NTNFQVx1OEJGQicgOiAnQ3RybCtTIFx1NEZERFx1NUI1OCBcdTAwQjcgQ3RybCtMIFx1NkRGQlx1NTJBMFx1NTIzMFx1NUJGOVx1OEJERFx1Njg0NicsXG4gICAgICBvblNjcm9sbDogc3luY1Njcm9sbCxcbiAgICAgIG9uS2V5RG93bjogbG9ja2VkID8gdW5kZWZpbmVkIDogc2F2ZUFjdGl2ZUZyb21LZXlib2FyZCxcbiAgICAgIG9uQ2hhbmdlOiBsb2NrZWQgPyB1bmRlZmluZWQgOiAoZXZlbnQpID0+IHtcbiAgICAgICAgY29uc3QgY29udGVudCA9IGV2ZW50LnRhcmdldC52YWx1ZVxuICAgICAgICBzdGF0ZS50YWJzID0gc3RhdGUudGFicy5tYXAoKGl0ZW0pID0+IChcbiAgICAgICAgICBpdGVtLnBhdGggPT09IHRhYi5wYXRoICYmIGl0ZW0ucm9vdCA9PT0gdGFiLnJvb3QgPyB7IC4uLml0ZW0sIGNvbnRlbnQgfSA6IGl0ZW1cbiAgICAgICAgKSlcbiAgICAgICAgbm90aWZ5KClcbiAgICAgIH0sXG4gICAgfSksXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudChTZWxlY3Rpb25CdWJibGUsIHsgdGFiLCBhcmVhUmVmIH0pLFxuICApXG59XG5cbmZ1bmN0aW9uIEVkaXRvcigpIHtcbiAgY29uc3QgY3VycmVudCA9IHVzZVN0b3JlKClcbiAgY29uc3QgYWN0aXZlID0gY3VycmVudC50YWJzLmZpbmQoKHRhYikgPT4gdGFiLnBhdGggPT09IGN1cnJlbnQuYWN0aXZlUGF0aClcbiAgaWYgKCFjdXJyZW50LnRhYnMubGVuZ3RoKSByZXR1cm4gbnVsbFxuICBjb25zdCBsaWdodCA9IGN1cnJlbnQudGhlbWUgPT09ICdsaWdodCdcbiAgY29uc3QgZm9sbG93SGFybmVzcyA9IGN1cnJlbnQudGhlbWVNb2RlID09PSAnc3lzdGVtJ1xuICBjb25zdCB0aGVtZUNsYXNzID0gZm9sbG93SGFybmVzcyA/ICcnIDogKGxpZ2h0ID8gJyBpcy1saWdodCcgOiAnIGlzLWRhcmsnKVxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnYXNpZGUnLCB7XG4gICAgY2xhc3NOYW1lOiBgd2YtZWRpdG9yJHt0aGVtZUNsYXNzfWAsXG4gICAgJ2FyaWEtbGFiZWwnOiAnXHU1REU1XHU0RjVDXHU1MzNBXHU3RjE2XHU4RjkxXHU1NjY4JyxcbiAgfSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLXRhYnMnIH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLXRhYi1zY3JvbGwnIH0sXG4gICAgICAgIGN1cnJlbnQudGFicy5tYXAoKHRhYikgPT4ge1xuICAgICAgICAgIGNvbnN0IGRpcnR5ID0gdGFiLmNvbnRlbnQgIT09IHRhYi5zYXZlZFxuICAgICAgICAgIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgICAgICBrZXk6IGAke3RhYi5yb290fToke3RhYi5wYXRofWAsXG4gICAgICAgICAgICBjbGFzc05hbWU6IGB3Zi10YWIke3RhYi5wYXRoID09PSBjdXJyZW50LmFjdGl2ZVBhdGggPyAnIGlzLWFjdGl2ZScgOiAnJ30ke2RpcnR5ID8gJyBpcy1kaXJ0eScgOiAnJ31gLFxuICAgICAgICAgIH0sXG4gICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6IGB3Zi1kaXJ0eSR7ZGlydHkgPyAnIGlzLW9uJyA6ICcnfWAsIHRpdGxlOiBkaXJ0eSA/ICdcdTY3MkFcdTRGRERcdTVCNTgnIDogJycgfSksXG4gICAgICAgICAgICBmaWxlR2x5cGgodGFiLm5hbWUpLFxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywgeyB0eXBlOiAnYnV0dG9uJywgY2xhc3NOYW1lOiAnd2YtdGFiLXRpdGxlJywgdGl0bGU6IHRhYi5wYXRoLCBvbkNsaWNrOiAoKSA9PiB7IHN0YXRlLmFjdGl2ZVBhdGggPSB0YWIucGF0aDsgbm90aWZ5KCkgfSB9LCB0YWIubmFtZSksXG4gICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7IHR5cGU6ICdidXR0b24nLCBjbGFzc05hbWU6ICd3Zi10YWItY2xvc2UnLCB0aXRsZTogJ1x1NTE3M1x1OTVFRCcsIG9uQ2xpY2s6IChldmVudCkgPT4geyBldmVudC5zdG9wUHJvcGFnYXRpb24oKTsgY2xvc2VUYWIodGFiKSB9IH0sIHVpSWNvbignY2xvc2UnKSksXG4gICAgICAgICAgKVxuICAgICAgICB9KSxcbiAgICAgICksXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLWVkaXRvci1hY3Rpb25zJyB9LFxuICAgICAgICBjdXJyZW50LmFnZW50UnVubmluZyA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXJlYWRvbmx5LWNoaXAnLCB0aXRsZTogJ1x1NjY3QVx1ODBGRFx1NEY1M1x1NzUxRlx1NjIxMFx1NEUyRFx1RkYwQ1x1NzUzQlx1Njc3Rlx1NEUzQVx1NTNFQVx1OEJGQicgfSwgJ1x1NTNFQVx1OEJGQicpIDogbnVsbCxcbiAgICAgICAgYWN0aXZlID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywge1xuICAgICAgICAgIHR5cGU6ICdidXR0b24nLFxuICAgICAgICAgIGNsYXNzTmFtZTogYHdmLWljb24tYnRuJHthY3RpdmUuY29udGVudCAhPT0gYWN0aXZlLnNhdmVkID8gJyBpcy1vbicgOiAnJ31gLFxuICAgICAgICAgIHRpdGxlOiBjdXJyZW50LmFnZW50UnVubmluZyA/ICdcdTY2N0FcdTgwRkRcdTRGNTNcdTc1MUZcdTYyMTBcdTRFMkRcdUZGMENcdTY2ODJcdTRFMERcdTgwRkRcdTRGRERcdTVCNTgnIDogKGFjdGl2ZS5jb250ZW50ICE9PSBhY3RpdmUuc2F2ZWQgPyAnXHU0RkREXHU1QjU4IChDdHJsK1MpJyA6ICdcdTZDQTFcdTY3MDlcdTY3MkFcdTRGRERcdTVCNThcdTc2ODRcdTRGRUVcdTY1MzknKSxcbiAgICAgICAgICBkaXNhYmxlZDogY3VycmVudC5hZ2VudFJ1bm5pbmcgfHwgYWN0aXZlLmNvbnRlbnQgPT09IGFjdGl2ZS5zYXZlZCxcbiAgICAgICAgICBvbkNsaWNrOiAoKSA9PiBzYXZlVGFiKGFjdGl2ZSkuY2F0Y2goKHJlYXNvbikgPT4gd2luZG93LmFsZXJ0KHJlYXNvbiBpbnN0YW5jZW9mIEVycm9yID8gcmVhc29uLm1lc3NhZ2UgOiAnXHU0RkREXHU1QjU4XHU1OTMxXHU4RDI1JykpLFxuICAgICAgICB9LCB1aUljb24oJ3NhdmUnKSkgOiBudWxsLFxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICAgICAgdHlwZTogJ2J1dHRvbicsXG4gICAgICAgICAgY2xhc3NOYW1lOiAnd2YtaWNvbi1idG4nLFxuICAgICAgICAgIHRpdGxlOiAnXHU2Mjk4XHU1M0UwXHU3NTNCXHU2NzdGJyxcbiAgICAgICAgICBvbkNsaWNrOiBjb2xsYXBzZUVkaXRvcixcbiAgICAgICAgfSwgdWlJY29uKCdjb2xsYXBzZScpKSxcbiAgICAgICksXG4gICAgKSxcbiAgICBhY3RpdmUgPyBSZWFjdC5jcmVhdGVFbGVtZW50KENvZGVFZGl0b3IsIHsgdGFiOiBhY3RpdmUsIGtleTogYCR7YWN0aXZlLnJvb3R9OiR7YWN0aXZlLnBhdGh9YCB9KSA6IG51bGwsXG4gIClcbn1cblxuZnVuY3Rpb24gVGVybWluYWxQYW5lbCgpIHtcbiAgY29uc3QgY3VycmVudCA9IHVzZVN0b3JlKClcbiAgY29uc3QgW3N0YXR1cywgc2V0U3RhdHVzXSA9IHVzZVN0YXRlKHsgY29ubmVjdGVkOiBmYWxzZSwgY3dkOiAnJywgc2hlbGw6ICcnIH0pXG4gIGNvbnN0IFtjb21tYW5kLCBzZXRDb21tYW5kXSA9IHVzZVN0YXRlKCcnKVxuICBjb25zdCBbbG9nLCBzZXRMb2ddID0gdXNlU3RhdGUoJ1x1NkI2M1x1NTcyOFx1OEZERVx1NjNBNVx1NURFNVx1NEY1Q1x1NTMzQVx1N0VDOFx1N0FFRlx1MjAyNicpXG4gIGNvbnN0IFtidXN5LCBzZXRCdXN5XSA9IHVzZVN0YXRlKGZhbHNlKVxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHF1ZXJ5ID0gY3VycmVudC5yb290ID8gYD9yb290PSR7ZW5jb2RlVVJJQ29tcG9uZW50KGN1cnJlbnQucm9vdCl9YCA6ICcnXG4gICAgZmV0Y2goYCR7VEVSTUlOQUx9JHtxdWVyeX1gKVxuICAgICAgLnRoZW4ocmVhZEpzb24pXG4gICAgICAudGhlbigoZGF0YSkgPT4ge1xuICAgICAgICBzZXRTdGF0dXMoZGF0YSlcbiAgICAgICAgc2V0TG9nKGBcdTVERjJcdThGREVcdTYzQTVcdTUyMzAgJHtkYXRhLmN3ZH1cXG5cdTRGN0ZcdTc1MjggJHtkYXRhLnNoZWxsfVxcbmApXG4gICAgICB9KVxuICAgICAgLmNhdGNoKChyZWFzb24pID0+IHNldExvZyhgXHU3RUM4XHU3QUVGXHU4RkRFXHU2M0E1XHU1OTMxXHU4RDI1XHVGRjFBJHtyZWFzb24gaW5zdGFuY2VvZiBFcnJvciA/IHJlYXNvbi5tZXNzYWdlIDogU3RyaW5nKHJlYXNvbil9YCkpXG4gIH0sIFtjdXJyZW50LnJvb3RdKVxuICBhc3luYyBmdW5jdGlvbiBydW4oKSB7XG4gICAgY29uc3QgdGV4dCA9IGNvbW1hbmQudHJpbSgpXG4gICAgaWYgKCF0ZXh0IHx8IGJ1c3kpIHJldHVyblxuICAgIHNldEJ1c3kodHJ1ZSlcbiAgICBzZXRMb2coKHZhbHVlKSA9PiBgJHt2YWx1ZX1cXG4kICR7dGV4dH1cXG5gKVxuICAgIHNldENvbW1hbmQoJycpXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZWFkSnNvbihhd2FpdCBmZXRjaChURVJNSU5BTCwge1xuICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgaGVhZGVyczogeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgY29tbWFuZDogdGV4dCwgcm9vdDogY3VycmVudC5yb290IH0pLFxuICAgICAgfSkpXG4gICAgICBzZXRTdGF0dXMoKGN1cnJlbnRTdGF0dXMpID0+ICh7IC4uLmN1cnJlbnRTdGF0dXMsIGNvbm5lY3RlZDogdHJ1ZSwgY3dkOiBkYXRhLmN3ZCB8fCBjdXJyZW50U3RhdHVzLmN3ZCB9KSlcbiAgICAgIHNldExvZygodmFsdWUpID0+IGAke3ZhbHVlfSR7ZGF0YS5zdGRvdXQgfHwgJyd9JHtkYXRhLnN0ZGVyciB8fCAnJ31gKVxuICAgIH0gY2F0Y2ggKHJlYXNvbikge1xuICAgICAgc2V0TG9nKCh2YWx1ZSkgPT4gYCR7dmFsdWV9JHtyZWFzb24gaW5zdGFuY2VvZiBFcnJvciA/IHJlYXNvbi5tZXNzYWdlIDogU3RyaW5nKHJlYXNvbil9XFxuYClcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0QnVzeShmYWxzZSlcbiAgICB9XG4gIH1cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtdGVybWluYWwnIH0sXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi10b29sYmFyJyB9LFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiBgd2YtaHViLWRvdCR7c3RhdHVzLmNvbm5lY3RlZCA/ICcgaXMtb24nIDogJyd9YCB9KSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXRvb2xiYXItdGl0bGUnIH0sICdcdTdFQzhcdTdBRUYnKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHsgdHlwZTogJ2J1dHRvbicsIGNsYXNzTmFtZTogJ3dmLWljb24tYnRuJywgdGl0bGU6ICdcdTUxNzNcdTk1RUQnLCBvbkNsaWNrOiBjbG9zZVBhbmVsIH0sIHVpSWNvbignY2xvc2UnKSksXG4gICAgKSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdwcmUnLCB7IGNsYXNzTmFtZTogJ3dmLXRlcm1pbmFsLWxvZycgfSwgbG9nKSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdpbnB1dCcsIHtcbiAgICAgIGNsYXNzTmFtZTogJ3dmLXRlcm1pbmFsLWlucHV0JyxcbiAgICAgIHZhbHVlOiBjb21tYW5kLFxuICAgICAgcGxhY2Vob2xkZXI6IGJ1c3kgPyAnXHU2QjYzXHU1NzI4XHU2MjY3XHU4ODRDXHUyMDI2JyA6ICdcdThGOTNcdTUxNjVcdTU0N0RcdTRFRTRcdTU0MEVcdTU2REVcdThGNjYnLFxuICAgICAgZGlzYWJsZWQ6IGJ1c3kgfHwgIXN0YXR1cy5jb25uZWN0ZWQsXG4gICAgICBvbkNoYW5nZTogKGV2ZW50KSA9PiBzZXRDb21tYW5kKGV2ZW50LnRhcmdldC52YWx1ZSksXG4gICAgICBvbktleURvd246IChldmVudCkgPT4geyBpZiAoZXZlbnQua2V5ID09PSAnRW50ZXInKSBydW4oKSB9LFxuICAgIH0pLFxuICApXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBJZGVMYXllcigpIHtcbiAgY29uc3QgY3VycmVudCA9IHVzZVN0b3JlKClcbiAgY29uc3QgdHJlZVJlZiA9IHVzZVJlZihudWxsKVxuICBjb25zdCBlZGl0b3JSZWYgPSB1c2VSZWYobnVsbClcbiAgY29uc3QgZmlsZXNPcGVuID0gY3VycmVudC5wYW5lbCA9PT0gJ2ZpbGVzJ1xuICBjb25zdCB0ZXJtaW5hbE9wZW4gPSBjdXJyZW50LnBhbmVsID09PSAndGVybWluYWwnXG4gIGNvbnN0IHNob3dUcmVlID0gKGZpbGVzT3BlbiB8fCB0ZXJtaW5hbE9wZW4gfHwgY3VycmVudC5jbG9zaW5nKSAmJiAhY3VycmVudC5zaWRlYmFyQ29sbGFwc2VkXG4gIGNvbnN0IGVkaXRvck9wZW4gPSBjdXJyZW50LnRhYnMubGVuZ3RoID4gMCAmJiAhY3VycmVudC5lZGl0b3JDb2xsYXBzZWRcbiAgY29uc3QgZWRpdG9ySGlkZGVuID0gY3VycmVudC50YWJzLmxlbmd0aCA+IDAgJiYgY3VycmVudC5lZGl0b3JDb2xsYXBzZWRcbiAgY29uc3QgZm9sbG93SGFybmVzcyA9IGN1cnJlbnQudGhlbWVNb2RlID09PSAnc3lzdGVtJ1xuICBjb25zdCB0aGVtZUNsYXNzID0gZm9sbG93SGFybmVzcyA/ICcnIDogKGN1cnJlbnQudGhlbWUgPT09ICdsaWdodCcgPyAnIGlzLWxpZ2h0JyA6ICcgaXMtZGFyaycpXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3Qgc3luYyA9ICgpID0+IHtcbiAgICAgIGlmIChnZXRQcmVmcygpLnRoZW1lICE9PSAnc3lzdGVtJykgcmV0dXJuXG4gICAgICBjb25zdCBuZXh0ID0gcmVzb2x2ZVRoZW1lKCdzeXN0ZW0nKVxuICAgICAgaWYgKHN0YXRlLnRoZW1lID09PSBuZXh0KSByZXR1cm5cbiAgICAgIHN0YXRlLnRoZW1lID0gbmV4dFxuICAgICAgbm90aWZ5KClcbiAgICB9XG4gICAgc3luYygpXG4gICAgcmV0dXJuIHdhdGNoSGFybmVzc1RoZW1lKHN5bmMpXG4gIH0sIFtdKVxuICB1c2VMYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHN5bmMgPSAoKSA9PiB7XG4gICAgICBjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtc2hlbGwtb3ZlcmxheV0nKVxuICAgICAgY29uc3QgZnJhbWUgPSBvdmVybGF5Py5wYXJlbnRFbGVtZW50XG4gICAgICBpZiAoIWZyYW1lKSByZXR1cm5cbiAgICAgIGNvbnN0IHJlZ2lvbiA9IGZyYW1lLnF1ZXJ5U2VsZWN0b3IoJ1tjbGFzcyo9XCJfcmVnaW9uQXJlYVwiXSwgW2RhdGEtc2lkZWJhci1zY3JvbGxwb3J0XScpXG4gICAgICBjb25zdCBjZW50ZXIgPSBmcmFtZS5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwiX2NlbnRlckNvbFwiXSwgW2RhdGEtY2VudGVyLWNvbF0nKSB8fCBmcmFtZS5jaGlsZHJlblsxXVxuICAgICAgY29uc3QgcmVnaW9uV2lkdGggPSByZWdpb24/LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLndpZHRoID8/IDBcbiAgICAgIGNvbnN0IGNvbGxhcHNlZCA9IGZyYW1lLmhhc0F0dHJpYnV0ZSgnZGF0YS1zaWRlYmFyLWNvbGxhcHNlZCcpIHx8IChyZWdpb24gPyByZWdpb25XaWR0aCA8IDg4IDogZmFsc2UpXG4gICAgICBpZiAoc3RhdGUuc2lkZWJhckNvbGxhcHNlZCAhPT0gY29sbGFwc2VkKSB7XG4gICAgICAgIHN0YXRlLnNpZGViYXJDb2xsYXBzZWQgPSBjb2xsYXBzZWRcbiAgICAgICAgbm90aWZ5KClcbiAgICAgIH1cbiAgICAgIGNvbnN0IHRyZWUgPSB0cmVlUmVmLmN1cnJlbnRcbiAgICAgIGNvbnN0IGVkaXRvciA9IGVkaXRvclJlZi5jdXJyZW50XG4gICAgICBpZiAodHJlZSAmJiByZWdpb24gJiYgc2hvd1RyZWUpIHtcbiAgICAgICAgY29uc3QgZnJhbWVSZWN0ID0gZnJhbWUuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgICAgICAgY29uc3QgcmVnaW9uUmVjdCA9IHJlZ2lvbi5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICAgICAgICB0cmVlLnN0eWxlLmRpc3BsYXkgPSAnZmxleCdcbiAgICAgICAgdHJlZS5zdHlsZS50b3AgPSBgJHtNYXRoLm1heCgwLCByZWdpb25SZWN0LnRvcCAtIGZyYW1lUmVjdC50b3ApfXB4YFxuICAgICAgICB0cmVlLnN0eWxlLmxlZnQgPSBgJHtNYXRoLm1heCgwLCByZWdpb25SZWN0LmxlZnQgLSBmcmFtZVJlY3QubGVmdCl9cHhgXG4gICAgICAgIHRyZWUuc3R5bGUud2lkdGggPSBgJHtyZWdpb25SZWN0LndpZHRofXB4YFxuICAgICAgICB0cmVlLnN0eWxlLmhlaWdodCA9IGAke3JlZ2lvblJlY3QuaGVpZ2h0fXB4YFxuICAgICAgfSBlbHNlIGlmICh0cmVlKSB0cmVlLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSdcbiAgICAgIGNvbnN0IGZyYW1lUmVjdCA9IGZyYW1lLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gICAgICBjb25zdCBmYWxsYmFjayA9IE1hdGgucm91bmQoTWF0aC5taW4oZnJhbWVSZWN0LndpZHRoICogMC40NiwgNzYwKSlcbiAgICAgIGNvbnN0IHdpZHRoID0gTWF0aC5yb3VuZChNYXRoLm1pbihNYXRoLm1heChzdGF0ZS5lZGl0b3JXaWR0aCB8fCBmYWxsYmFjaywgMjgwKSwgZnJhbWVSZWN0LndpZHRoICogMC43MikpXG4gICAgICBpZiAoZWRpdG9yICYmIGVkaXRvck9wZW4gJiYgY2VudGVyKSB7XG4gICAgICAgIGVkaXRvci5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnXG4gICAgICAgIGVkaXRvci5zdHlsZS50b3AgPSAnMCdcbiAgICAgICAgZWRpdG9yLnN0eWxlLndpZHRoID0gYCR7d2lkdGh9cHhgXG4gICAgICAgIGNlbnRlci5zdHlsZS5tYXJnaW5SaWdodCA9IGAke3dpZHRofXB4YFxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaWYgKGVkaXRvcikgZWRpdG9yLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSdcbiAgICAgICAgaWYgKGNlbnRlcikgY2VudGVyLnN0eWxlLm1hcmdpblJpZ2h0ID0gZWRpdG9ySGlkZGVuID8gJzM2cHgnIDogJydcbiAgICAgIH1cbiAgICB9XG4gICAgc3luYygpXG4gICAgY29uc3Qgb2JzZXJ2ZXIgPSBuZXcgUmVzaXplT2JzZXJ2ZXIoc3luYylcbiAgICBjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtc2hlbGwtb3ZlcmxheV0nKVxuICAgIGNvbnN0IGZyYW1lID0gb3ZlcmxheT8ucGFyZW50RWxlbWVudFxuICAgIGlmIChmcmFtZSkgb2JzZXJ2ZXIub2JzZXJ2ZShmcmFtZSlcbiAgICBjb25zdCBhdHRyT2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcihzeW5jKVxuICAgIGlmIChmcmFtZSkgYXR0ck9ic2VydmVyLm9ic2VydmUoZnJhbWUsIHsgYXR0cmlidXRlczogdHJ1ZSwgYXR0cmlidXRlRmlsdGVyOiBbJ2RhdGEtc2lkZWJhci1jb2xsYXBzZWQnXSB9KVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jKVxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBvYnNlcnZlci5kaXNjb25uZWN0KClcbiAgICAgIGF0dHJPYnNlcnZlci5kaXNjb25uZWN0KClcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jKVxuICAgICAgY29uc3QgbmV4dEZyYW1lID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtc2hlbGwtb3ZlcmxheV0nKT8ucGFyZW50RWxlbWVudFxuICAgICAgY29uc3QgY2VudGVyID0gbmV4dEZyYW1lPy5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwiX2NlbnRlckNvbFwiXSwgW2RhdGEtY2VudGVyLWNvbF0nKSB8fCBuZXh0RnJhbWU/LmNoaWxkcmVuWzFdXG4gICAgICBpZiAoY2VudGVyKSBjZW50ZXIuc3R5bGUubWFyZ2luUmlnaHQgPSAnJ1xuICAgIH1cbiAgfSwgW3Nob3dUcmVlLCBmaWxlc09wZW4sIHRlcm1pbmFsT3BlbiwgZWRpdG9yT3BlbiwgZWRpdG9ySGlkZGVuLCBjdXJyZW50LmNsb3NpbmcsIGN1cnJlbnQuc2lkZWJhckNvbGxhcHNlZCwgY3VycmVudC5lZGl0b3JXaWR0aF0pXG4gIGlmICghc2hvd1RyZWUgJiYgIWVkaXRvck9wZW4gJiYgIWVkaXRvckhpZGRlbikgcmV0dXJuIG51bGxcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoUmVhY3QuRnJhZ21lbnQsIG51bGwsXG4gICAgc2hvd1RyZWUgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICByZWY6IHRyZWVSZWYsXG4gICAgICBjbGFzc05hbWU6IGB3Zi10cmVlLXNsb3Qke2N1cnJlbnQuY2xvc2luZyA/ICcgaXMtY2xvc2luZycgOiAnJ31gLFxuICAgIH0sIGZpbGVzT3BlbiB8fCAoY3VycmVudC5jbG9zaW5nICYmIGN1cnJlbnQucGFuZWwgIT09ICd0ZXJtaW5hbCcpXG4gICAgICA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoRmlsZVRyZWUpXG4gICAgICA6IFJlYWN0LmNyZWF0ZUVsZW1lbnQoVGVybWluYWxQYW5lbCkpIDogbnVsbCxcbiAgICBlZGl0b3JPcGVuID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgcmVmOiBlZGl0b3JSZWYsXG4gICAgICBjbGFzc05hbWU6IGB3Zi1lZGl0b3Itc2xvdCR7dGhlbWVDbGFzc31gLFxuICAgIH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgIGNsYXNzTmFtZTogJ3dmLWVkaXRvci1yZXNpemUnLFxuICAgICAgICB0aXRsZTogJ1x1NjJENlx1NTJBOFx1OEMwM1x1NjU3NFx1NzUzQlx1Njc3Rlx1NUJCRFx1NUVBNicsXG4gICAgICAgIG9uUG9pbnRlckRvd246IChldmVudCkgPT4ge1xuICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgICAgICAgICBjb25zdCBzbG90ID0gZWRpdG9yUmVmLmN1cnJlbnRcbiAgICAgICAgICBjb25zdCBzdGFydFggPSBldmVudC5jbGllbnRYXG4gICAgICAgICAgY29uc3Qgc3RhcnRXaWR0aCA9IHNsb3Q/LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLndpZHRoID8/IGN1cnJlbnQuZWRpdG9yV2lkdGggPz8gNDgwXG4gICAgICAgICAgY29uc3QgbW92ZSA9IChuZXh0KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBmcmFtZSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLXNoZWxsLW92ZXJsYXldJyk/LnBhcmVudEVsZW1lbnRcbiAgICAgICAgICAgIGNvbnN0IG1heCA9IChmcmFtZT8uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkud2lkdGggPz8gMTIwMCkgKiAwLjcyXG4gICAgICAgICAgICBzZXRFZGl0b3JXaWR0aChNYXRoLm1pbihNYXRoLm1heChzdGFydFdpZHRoICsgKHN0YXJ0WCAtIG5leHQuY2xpZW50WCksIDI4MCksIG1heCkpXG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHVwID0gKCkgPT4ge1xuICAgICAgICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgbW92ZSlcbiAgICAgICAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCB1cClcbiAgICAgICAgICB9XG4gICAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgbW92ZSlcbiAgICAgICAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJywgdXApXG4gICAgICAgIH0sXG4gICAgICB9KSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoRWRpdG9yKSxcbiAgICApIDogbnVsbCxcbiAgICBlZGl0b3JIaWRkZW4gPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgIGNsYXNzTmFtZTogYHdmLWVkaXRvci1yZXN0b3JlJHt0aGVtZUNsYXNzfWAsXG4gICAgICB0aXRsZTogJ1x1NUM1NVx1NUYwMFx1NzUzQlx1Njc3RicsXG4gICAgICBvbkNsaWNrOiBleHBhbmRFZGl0b3IsXG4gICAgfSwgdWlJY29uKCdleHBhbmQnKSwgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIG51bGwsICdcdTVDNTVcdTVGMDBcdTc1M0JcdTY3N0YnKSkgOiBudWxsLFxuICApXG59XG4iLCAiLyoqXG4gKiBcdThGN0JcdTkxQ0ZcdThCRURcdTZDRDVcdTlBRDhcdTRFQUVcdUZGMUFcdTYzMDlcdTYyNjlcdTVDNTVcdTU0MERcdTc3NDBcdTgyNzJcdUZGMENcdTkwN0ZcdTUxNERcdTVGMTVcdTUxNjVcdTU5MjdcdTU3OEJcdTdGMTZcdThGOTFcdTU2NjhcdTRGOURcdThENTZcdTMwMDJcbiAqL1xuXG5jb25zdCBFU0NBUEU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7ICcmJzogJyZhbXA7JywgJzwnOiAnJmx0OycsICc+JzogJyZndDsnIH1cblxuZnVuY3Rpb24gZXNjYXBlSHRtbCh0ZXh0OiBzdHJpbmcpIHtcbiAgcmV0dXJuIHRleHQucmVwbGFjZSgvWyY8Pl0vZywgKGNoYXIpID0+IEVTQ0FQRVtjaGFyXSA/PyBjaGFyKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaGlnaGxpZ2h0Q29kZShjb2RlOiBzdHJpbmcsIHBhdGg6IHN0cmluZykge1xuICBjb25zdCBlc2NhcGVkID0gZXNjYXBlSHRtbChjb2RlKVxuICBjb25zdCBleHQgPSBwYXRoLnNwbGl0KCcuJykucG9wKCk/LnRvTG93ZXJDYXNlKCkgPz8gJydcbiAgaWYgKFsnbWQnLCAnbWR4J10uaW5jbHVkZXMoZXh0KSkge1xuICAgIHJldHVybiBlc2NhcGVkXG4gICAgICAucmVwbGFjZSgvXiN7MSw2fSAuKyQvZ20sIChtYXRjaCkgPT4gYDxzcGFuIGNsYXNzPVwid2YtdG9rLWt3XCI+JHttYXRjaH08L3NwYW4+YClcbiAgICAgIC5yZXBsYWNlKC9gW15gXStgL2csIChtYXRjaCkgPT4gYDxzcGFuIGNsYXNzPVwid2YtdG9rLXN0clwiPiR7bWF0Y2h9PC9zcGFuPmApXG4gIH1cbiAgbGV0IG91dCA9IGVzY2FwZWRcbiAgICAucmVwbGFjZSgvXFwvXFwqW1xcc1xcU10qP1xcKlxcLy9nLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1jbXRcIj4ke21hdGNofTwvc3Bhbj5gKVxuICAgIC5yZXBsYWNlKC9cXC9cXC9bXlxcbl0qL2csIChtYXRjaCkgPT4gYDxzcGFuIGNsYXNzPVwid2YtdG9rLWNtdFwiPiR7bWF0Y2h9PC9zcGFuPmApXG4gICAgLnJlcGxhY2UoLyMoPyFbXFx7QS1GYS1mMC05XSkuKiQvZ20sIChtYXRjaCkgPT4gYDxzcGFuIGNsYXNzPVwid2YtdG9rLWNtdFwiPiR7bWF0Y2h9PC9zcGFuPmApXG4gICAgLnJlcGxhY2UoLyhcIig/OlxcXFwufFteXCJcXFxcXSkqXCJ8Jyg/OlxcXFwufFteJ1xcXFxdKSonfGAoPzpcXFxcLnxbXmBcXFxcXSkqYCkvZywgKG1hdGNoKSA9PiBgPHNwYW4gY2xhc3M9XCJ3Zi10b2stc3RyXCI+JHttYXRjaH08L3NwYW4+YClcbiAgICAucmVwbGFjZSgvXFxiKDB4W1xcZGEtZkEtRl0rfFxcZCsoPzpcXC5cXGQrKT8pXFxiL2csIChtYXRjaCkgPT4gYDxzcGFuIGNsYXNzPVwid2YtdG9rLW51bVwiPiR7bWF0Y2h9PC9zcGFuPmApXG4gICAgLnJlcGxhY2UoL1xcYihhYnN0cmFjdHxhc3luY3xhd2FpdHxicmVha3xjYXNlfGNhdGNofGNsYXNzfGNvbnN0fGNvbnRpbnVlfGRlZnxlbGlmfGVsc2V8ZW51bXxleHBvcnR8ZXh0ZW5kc3xmaW5hbGx5fGZvcnxmcm9tfGZ1bmN0aW9ufGlmfGltcGxlbWVudHN8aW1wb3J0fGlufGludGVyZmFjZXxsZXR8bmV3fG51bGx8cGFzc3xwcml2YXRlfHByb3RlY3RlZHxwdWJsaWN8cmV0dXJufHN0YXRpY3xzd2l0Y2h8dGhyb3d8dHJ5fHR5cGV8dHlwZW9mfHVuZGVmaW5lZHx2YXJ8dm9pZHx3aGlsZXx3aXRofHlpZWxkfHRydWV8ZmFsc2V8Tm9uZXxUcnVlfEZhbHNlfGZufG1vZHxwdWJ8dXNlfG1hdGNofGltcGx8c3RydWN0fHRyYWl0fHNlbGZ8cGFja2FnZXxmdW5jKVxcYi9nLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1rd1wiPiR7bWF0Y2h9PC9zcGFuPmApXG4gIHJldHVybiBvdXRcbn1cbiIsICIvKipcbiAqIFx1NUYxNVx1NzUyOCBjaGlwIFx1NzY4NFx1NjBBQ1x1NTA1Q1x1OTg4NFx1ODlDOFx1NEUwRVx1NzBCOVx1NTFGQlx1NUI5QVx1NEY0RFx1MzAwMlxuICpcbiAqIFx1NUYxNVx1NzUyOFx1NTNFQVx1NjcwOVx1NEUwMFx1NTk1NyBVSVx1RkYwOFx1OEY5M1x1NTE2NVx1Njg0Nlx1OTFDQ1x1NzY4NCBjaGlwXHVGRjA5XHVGRjBDXHU0RjQ2XHU1NDBDXHU0RTAwXHU2NzYxXHU1RjE1XHU3NTI4XHU1NzI4XHU0RTI0XHU1OTA0XHU1MUZBXHU3M0IwXHVGRjFBXG4gKiAtIFx1OEY5M1x1NTE2NVx1Njg0Nlx1RkYxQWNoaXAgXHU3NTMxIERTSCBcdTc2ODQgTGV4aWNhbCBcdTg4QzVcdTk5NzBcdTgyODJcdTcwQjlcdTZFMzJcdTY3RDNcdUZGMENcdTY4MDdcdTdCN0VcdTUzRUFcdTY2MkZcdTY4MDdcdTk4OThcdUZGMENcdTYyRkZcdTRFMERcdTUyMzBcdTUzOUZcdTY1ODdcdUZGMUJcbiAqIC0gXHU1QkY5XHU4QkREXHU2QzE0XHU2Q0UxXHVGRjFBXHU2NzJDXHU2M0QyXHU0RUY2XHU2MjhBIDxmaWxlPi88c2VsPiBcdTY4MDdcdTdCN0VcdTZFMzJcdTY3RDNcdTYyMTAgdGFnXHUzMDAyXG4gKiBcdTRFMjRcdTU5MDRcdTkwRkRcdTg5RTNcdTY3OTBcdTYyMTBcdTU0MENcdTRFMDBcdTY3NjFcdTMwMENcdTVGMTVcdTc1MjhcdThCQjBcdTVGNTVcdTMwMERcdUZGMDhraW5kIC8gbGFiZWwgLyBwYXRoIC8gbGluZXMgLyBwcmV2aWV3XHVGRjA5XHVGRjBDXG4gKiBcdTUxNzFcdTc1MjhcdThGRDlcdTU5NTdcdTZENkVcdTVDNDJcdTRFMEVcdTVCOUFcdTRGNERcdTkwM0JcdThGOTFcdUZGMUFcdTYwQUNcdTUwNUNcdTc3MEJcdTUzOUZcdTY1ODdcdUZGMENcdTcwQjlcdTUxRkJcdTVCOUFcdTRGNERcdUZGMDhBSSBcdTU2REVcdTU5MEQgLT4gXHU5QUQ4XHU0RUFFXHU1MzlGXHU2NTg3XHU2QkI1XHU4NDNEXHVGRjBDXG4gKiBcdTc1M0JcdTY3N0YvXHU2NTg3XHU0RUY2IC0+IFx1NTcyOFx1NzUzQlx1Njc3Rlx1OTFDQ1x1NjI1M1x1NUYwMFx1NUU3Nlx1OTAwOVx1NEUyRFx1ODg0Q1x1RkYwOVx1MzAwMlxuICovXG4vLyBAdHMtbm9jaGVja1xuaW1wb3J0IHsgQ0hJUF9TT1VSQ0UsIHJlZmVyZW5jZU9mIH0gZnJvbSAnLi9yZWZlcmVuY2UtY29kZWMnXG5pbXBvcnQgeyByZWFkT2NjdXJyZW5jZXMgfSBmcm9tICcuL2NvbXBvc2VyJ1xuaW1wb3J0IHsgb3BlbkFic29sdXRlSW5DYW52YXMgfSBmcm9tICcuL3ZpZXdzJ1xuXG4vKiogRFNIIFx1OEY5M1x1NTE2NVx1Njg0NiBjaGlwIFx1NEUwRVx1NkMxNFx1NkNFMSB0YWcgXHU3Njg0XHU3RURGXHU0RTAwXHU5MDA5XHU2MkU5XHU1NjY4XHUzMDAyICovXG5jb25zdCBDSElQX1NFTEVDVE9SID0gJ1tkYXRhLXdmLWNoaXBdLCBbZGF0YS1jb21wb3Nlci1jYXJkXSBzcGFuW2NsYXNzKj1cIl9jaGlwXCJdJ1xuXG4vKiogXHU5QUQ4XHU0RUFFXHU1MzlGXHU2NTg3XHU2NUY2XHU4REYzXHU4RkM3XHU3Njg0XHU1MzNBXHU1N0RGXHVGRjFBXHU4RjkzXHU1MTY1XHU2ODQ2XHUzMDAxXHU2QzE0XHU2Q0UxIHRhZyBcdTgxRUFcdThFQUJcdTMwMDFcdTU0MDRcdTc5Q0RcdTZENkVcdTVDNDJcdTMwMDIgKi9cbmNvbnN0IFNLSVBfU0VMRUNUT1IgPSAnW2RhdGEtY29tcG9zZXItY2FyZF0sIFtkYXRhLWNvbXBvc2VyLXNlYXRdLCBbZGF0YS13Zi1jaGlwXSwgLndmLXJlZi1wb3AsIC53Zi1jaGlwLXBvcCwgLndmLW1lbnRpb24tbWVudSdcblxuLyoqIFx1NjNEMlx1NEVGNlx1NjgzOSBjdHhcdUZGMENcdTc1MjhcdTY3NjVcdTYyRkYgd29ya3NwYWNlc1x1RkYwOFx1NTcyOFx1NzUzQlx1Njc3Rlx1OTFDQ1x1NjI1M1x1NUYwMFx1NjU4N1x1NEVGNlx1RkYwOVx1MzAwMiAqL1xubGV0IHBsdWdpbkN0eCA9IG51bGxcblxuLyoqIFx1OTg4NFx1ODlDOFx1NkQ2RVx1NUM0Mlx1RkYwOFx1NTM1NVx1NEY4Qlx1RkYwOVx1MzAwMiAqL1xubGV0IHBvcG92ZXIgPSBudWxsXG5cbi8qKiBcdTVGNTNcdTUyNERcdTZENkVcdTVDNDJcdTVCRjlcdTVFOTRcdTc2ODQgY2hpcCBcdTUxNDNcdTdEMjBcdTMwMDIgKi9cbmxldCBob3ZlckNoaXAgPSBudWxsXG5cbi8qKiBcdTdCNDlcdTVGODVcdTVDNTVcdTVGMDBcdTc2ODQgY2hpcFx1RkYwOFx1NjMwN1x1OTQ4OFx1NTcyOFx1NTQwQ1x1NEUwMFx1NEUyQSBjaGlwIFx1NTE4NVx1NzlGQlx1NTJBOFx1NjVGNlx1NEUwRFx1OTFDRFx1NTkwRFx1OEJBMVx1NjVGNlx1RkYwOVx1MzAwMiAqL1xubGV0IHBlbmRpbmdDaGlwID0gbnVsbFxuXG5sZXQgc2hvd1RpbWVyID0gMFxubGV0IGhpZGVUaW1lciA9IDBcblxuLyoqXG4gKiBcdTdFRDFcdTVCOUFcdTYzRDJcdTRFRjZcdTY4MzkgY3R4XHUzMDAyXG4gKiBAcGFyYW0gY3R4IFx1NjNEMlx1NEVGNlx1NjgzOSBjb250ZXh0XHUzMDAyXG4gKiBAcmV0dXJucyBcdTg5RTNcdTdFRDFcdTUxRkRcdTY1NzBcdTMwMDJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJpbmRQcmV2aWV3Q3R4KGN0eCkge1xuICBwbHVnaW5DdHggPSBjdHhcbiAgcmV0dXJuICgpID0+IHtcbiAgICBpZiAocGx1Z2luQ3R4ID09PSBjdHgpIHBsdWdpbkN0eCA9IG51bGxcbiAgfVxufVxuXG4vKiogXHU2MzA3XHU5NDg4XHU0RThCXHU0RUY2IC0+IFx1NTQ3RFx1NEUyRFx1NzY4NCBjaGlwIFx1NTE0M1x1N0QyMFx1MzAwMiAqL1xuZnVuY3Rpb24gY2xvc2VzdENoaXAodGFyZ2V0KSB7XG4gIGNvbnN0IGVsID0gdGFyZ2V0IGluc3RhbmNlb2YgRWxlbWVudCA/IHRhcmdldCA6IHRhcmdldD8ucGFyZW50RWxlbWVudFxuICBpZiAoIWVsPy5jbG9zZXN0KSByZXR1cm4gbnVsbFxuICByZXR1cm4gZWwuY2xvc2VzdChDSElQX1NFTEVDVE9SKVxufVxuXG4vKiogXHU2QzE0XHU2Q0UxIHRhZyBcdTc2ODQgZGF0YS0qIC0+IFx1NUYxNVx1NzUyOFx1OEJCMFx1NUY1NVx1MzAwMiAqL1xuZnVuY3Rpb24gcmVjb3JkRnJvbURhdGFzZXQoZGF0YXNldCkge1xuICBpZiAoIWRhdGFzZXQpIHJldHVybiBudWxsXG4gIGNvbnN0IGtpbmQgPSBkYXRhc2V0LndmS2luZCA9PT0gJ3F1b3RlJyA/ICdxdW90ZScgOiAnZmlsZSdcbiAgY29uc3QgcGF0aCA9IFN0cmluZyhkYXRhc2V0LndmUGF0aCB8fCAnJylcbiAgcmV0dXJuIHtcbiAgICBraW5kOiBraW5kID09PSAncXVvdGUnID8gKHBhdGggPT09ICdBSVx1NTZERVx1NTkwRCcgPyAncmVwbHknIDogJ2NhbnZhcycpIDogJ2ZpbGUnLFxuICAgIGxhYmVsOiBTdHJpbmcoZGF0YXNldC53ZkxhYmVsIHx8IHBhdGgpLFxuICAgIHBhdGgsXG4gICAgbGluZXM6IFN0cmluZyhkYXRhc2V0LndmTGluZXMgfHwgJycpLFxuICAgIHByZXZpZXc6IFN0cmluZyhkYXRhc2V0LndmUHJldmlldyB8fCBwYXRoKSxcbiAgfVxufVxuXG4vKipcbiAqIFx1OEY5M1x1NTE2NVx1Njg0NiBjaGlwIC0+IFx1NUYxNVx1NzUyOFx1OEJCMFx1NUY1NVx1MzAwMlxuICogXHU3RjE2XHU4RjkxXHU1NjY4XHU5MUNDXHU3Njg0IGNoaXAgXHU4MjgyXHU3MEI5XHU0RTBFIGBpbnB1dC5vY2N1cnJlbmNlc2AgXHU5MEZEXHU2NjJGXHU2NTg3XHU2ODYzXHU5ODdBXHU1RThGXHVGRjBDXHU0RTBCXHU2ODA3XHU0RTAwXHU0RTAwXHU1QkY5XHU1RTk0XHVGRjFCXG4gKiBcdTRFMDdcdTRFMDBcdTY1NzBcdTkxQ0ZcdTVCRjlcdTRFMERcdTRFMEFcdUZGMDhcdTUyMkJcdTc2ODRcdTYzRDJcdTRFRjZcdTRFNUZcdTYzRDJcdTRFODYgY2hpcFx1RkYwOVx1RkYwQ1x1OTAwMFx1NTZERVx1NjMwOVx1NjgwN1x1OTg5OFx1NTMzOVx1OTE0RFx1MzAwMlxuICovXG5mdW5jdGlvbiByZWNvcmRGcm9tQ29tcG9zZXJDaGlwKGVsKSB7XG4gIGNvbnN0IGNoaXBzID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCdbZGF0YS1jb21wb3Nlci1jYXJkXSBzcGFuW2NsYXNzKj1cIl9jaGlwXCJdJykpXG4gIGNvbnN0IGluZGV4ID0gY2hpcHMuaW5kZXhPZihlbClcbiAgaWYgKGluZGV4IDwgMCkgcmV0dXJuIG51bGxcbiAgY29uc3Qgb2NjdXJyZW5jZXMgPSByZWFkT2NjdXJyZW5jZXMoKVxuICBpZiAoIW9jY3VycmVuY2VzLmxlbmd0aCkgcmV0dXJuIG51bGxcbiAgY29uc3QgdGl0bGUgPSBlbC5nZXRBdHRyaWJ1dGUoJ3RpdGxlJykgfHwgZWwudGV4dENvbnRlbnQgfHwgJydcbiAgY29uc3QgZW50cnkgPSBvY2N1cnJlbmNlcy5sZW5ndGggPT09IGNoaXBzLmxlbmd0aFxuICAgID8gb2NjdXJyZW5jZXNbaW5kZXhdXG4gICAgOiBvY2N1cnJlbmNlcy5maW5kKChvY2MpID0+IG9jYy5sYWJlbCA9PT0gdGl0bGUpXG4gIGlmICghZW50cnkgfHwgZW50cnkuc291cmNlICE9PSBDSElQX1NPVVJDRSkgcmV0dXJuIG51bGxcbiAgcmV0dXJuIHJlZmVyZW5jZU9mKGVudHJ5LnJlZilcbn1cblxuLyoqIGNoaXAgXHU1MTQzXHU3RDIwIC0+IFx1NUYxNVx1NzUyOFx1OEJCMFx1NUY1NVx1MzAwMiAqL1xuZnVuY3Rpb24gcmVjb3JkT2ZDaGlwKGVsKSB7XG4gIGNvbnN0IHRhZ2dlZCA9IGVsLmNsb3Nlc3Q/LignW2RhdGEtd2YtY2hpcF0nKVxuICBpZiAodGFnZ2VkKSByZXR1cm4gcmVjb3JkRnJvbURhdGFzZXQodGFnZ2VkLmRhdGFzZXQpXG4gIHJldHVybiByZWNvcmRGcm9tQ29tcG9zZXJDaGlwKGVsKVxufVxuXG4vKiogXHU2RDZFXHU1QzQyXHU3QjJDXHU0RTAwXHU4ODRDXHVGRjFBXHU4QkY0XHU2NjBFXHU4RkQ5XHU2NzYxXHU1RjE1XHU3NTI4XHU2NjJGXHU0RUMwXHU0RTQ4XHUzMDAyICovXG5mdW5jdGlvbiBoZWFkVGV4dChyZWNvcmQpIHtcbiAgaWYgKHJlY29yZC5raW5kID09PSAncmVwbHknKSByZXR1cm4gYEFJIFx1NTZERVx1NTkwRFx1NTM5Rlx1NjU4NyR7cmVjb3JkLmxpbmVzID8gYCBcdTAwQjcgJHtyZWNvcmQubGluZXN9YCA6ICcnfWBcbiAgaWYgKHJlY29yZC5raW5kID09PSAnY2FudmFzJykgcmV0dXJuIGAke3JlY29yZC5wYXRofSR7cmVjb3JkLmxpbmVzID8gYCBcdTAwQjcgJHtyZWNvcmQubGluZXN9YCA6ICcnfWBcbiAgcmV0dXJuIHJlY29yZC5wYXRoIHx8IHJlY29yZC5sYWJlbCB8fCAnXHU1RjE1XHU3NTI4J1xufVxuXG4vKiogXHU1RUZBL1x1NTNENlx1OTg4NFx1ODlDOFx1NkQ2RVx1NUM0Mlx1MzAwMiAqL1xuZnVuY3Rpb24gZW5zdXJlUG9wb3ZlcigpIHtcbiAgaWYgKHBvcG92ZXI/LmlzQ29ubmVjdGVkKSByZXR1cm4gcG9wb3ZlclxuICBwb3BvdmVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JylcbiAgcG9wb3Zlci5jbGFzc05hbWUgPSAnd2YtcmVmLXBvcCdcbiAgcG9wb3Zlci5oaWRkZW4gPSB0cnVlXG4gIHBvcG92ZXIuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmVudGVyJywgY2FuY2VsSGlkZSlcbiAgcG9wb3Zlci5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybGVhdmUnLCAoKSA9PiBzY2hlZHVsZUhpZGUoKSlcbiAgZG9jdW1lbnQuYm9keS5hcHBlbmQocG9wb3ZlcilcbiAgcmV0dXJuIHBvcG92ZXJcbn1cblxuLyoqIFx1NjI4QVx1NkQ2RVx1NUM0Mlx1NUI5QVx1NEY0RFx1NTIzMCBjaGlwIFx1NEUwQVx1NjVCOVx1RkYwOFx1NjUzRVx1NEUwRFx1NEUwQlx1NUMzMVx1NjUzRVx1NEUwQlx1NjVCOVx1RkYwOVx1MzAwMiAqL1xuZnVuY3Rpb24gcGxhY2VQb3BvdmVyKGFuY2hvcikge1xuICBjb25zdCBwb3AgPSBlbnN1cmVQb3BvdmVyKClcbiAgY29uc3QgcmVjdCA9IGFuY2hvci5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICBwb3AuaGlkZGVuID0gZmFsc2VcbiAgcG9wLnN0eWxlLnZpc2liaWxpdHkgPSAnaGlkZGVuJ1xuICBwb3Auc3R5bGUubGVmdCA9ICcwcHgnXG4gIHBvcC5zdHlsZS50b3AgPSAnMHB4J1xuICBjb25zdCBib3ggPSBwb3AuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgY29uc3Qgd2lkdGggPSBib3gud2lkdGggfHwgMzQwXG4gIGNvbnN0IGhlaWdodCA9IGJveC5oZWlnaHQgfHwgOTZcbiAgY29uc3QgbGVmdCA9IE1hdGgubWF4KDEyLCBNYXRoLm1pbihyZWN0LmxlZnQsIHdpbmRvdy5pbm5lcldpZHRoIC0gd2lkdGggLSAxMikpXG4gIGxldCB0b3AgPSByZWN0LnRvcCAtIGhlaWdodCAtIDhcbiAgaWYgKHRvcCA8IDEyKSB0b3AgPSBNYXRoLm1pbih3aW5kb3cuaW5uZXJIZWlnaHQgLSBoZWlnaHQgLSAxMiwgcmVjdC5ib3R0b20gKyA4KVxuICBwb3Auc3R5bGUubGVmdCA9IGAke2xlZnR9cHhgXG4gIHBvcC5zdHlsZS50b3AgPSBgJHtNYXRoLm1heCgxMiwgdG9wKX1weGBcbiAgcG9wLnN0eWxlLnZpc2liaWxpdHkgPSAnJ1xufVxuXG4vKiogXHU2RTMyXHU2N0QzXHU2RDZFXHU1QzQyXHU1MTg1XHU1QkI5XHU1RTc2XHU1QjlBXHU0RjREXHUzMDAyICovXG5mdW5jdGlvbiBzaG93UHJldmlldyhhbmNob3IsIHJlY29yZCkge1xuICBpZiAoIXJlY29yZCkgcmV0dXJuXG4gIGNvbnN0IHBvcCA9IGVuc3VyZVBvcG92ZXIoKVxuICBjb25zdCBoZWFkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JylcbiAgaGVhZC5jbGFzc05hbWUgPSAnd2YtY2hpcC1wb3AtaGVhZCdcbiAgaGVhZC50ZXh0Q29udGVudCA9IGhlYWRUZXh0KHJlY29yZClcbiAgY29uc3QgYm9keSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3ByZScpXG4gIGJvZHkuY2xhc3NOYW1lID0gJ3dmLWNoaXAtcG9wLWJvZHknXG4gIGJvZHkudGV4dENvbnRlbnQgPSBTdHJpbmcocmVjb3JkLnByZXZpZXcgfHwgcmVjb3JkLmxhYmVsIHx8ICcnKVxuICBjb25zdCBoaW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JylcbiAgaGludC5jbGFzc05hbWUgPSAnd2YtcmVmLXBvcC1oaW50J1xuICBoaW50LnRleHRDb250ZW50ID0gJ1x1NzBCOVx1NTFGQlx1NUI5QVx1NEY0RFx1NTM5Rlx1NjU4NydcbiAgcG9wLnJlcGxhY2VDaGlsZHJlbihoZWFkLCBib2R5LCBoaW50KVxuICBob3ZlckNoaXAgPSBhbmNob3JcbiAgcGxhY2VQb3BvdmVyKGFuY2hvcilcbn1cblxuLyoqIFx1N0FDQlx1NTM3M1x1NjUzNlx1OEQ3N1x1NkQ2RVx1NUM0Mlx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGhpZGVQcmV2aWV3KCkge1xuICB3aW5kb3cuY2xlYXJUaW1lb3V0KHNob3dUaW1lcilcbiAgd2luZG93LmNsZWFyVGltZW91dChoaWRlVGltZXIpXG4gIHNob3dUaW1lciA9IDBcbiAgaGlkZVRpbWVyID0gMFxuICBob3ZlckNoaXAgPSBudWxsXG4gIHBlbmRpbmdDaGlwID0gbnVsbFxuICBpZiAocG9wb3Zlcj8uaXNDb25uZWN0ZWQpIHBvcG92ZXIuaGlkZGVuID0gdHJ1ZVxufVxuXG5mdW5jdGlvbiBjYW5jZWxIaWRlKCkge1xuICB3aW5kb3cuY2xlYXJUaW1lb3V0KGhpZGVUaW1lcilcbn1cblxuLyoqIFx1NUVGNlx1NjVGNlx1NjUzNlx1OEQ3N1x1RkYxQVx1NzU1OVx1NTFGQVx1NEVDRSBjaGlwIFx1NzlGQlx1NTIzMFx1NkQ2RVx1NUM0Mlx1NzY4NFx1NjVGNlx1OTVGNFx1MzAwMiAqL1xuZnVuY3Rpb24gc2NoZWR1bGVIaWRlKCkge1xuICB3aW5kb3cuY2xlYXJUaW1lb3V0KGhpZGVUaW1lcilcbiAgaGlkZVRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoaGlkZVByZXZpZXcsIDI0MClcbn1cblxuLyoqIFx1NUVGNlx1NjVGNlx1NUM1NVx1NUYwMFx1RkYxQVx1NjI2Qlx1OEZDNyBjaGlwIFx1NjVGNlx1NEUwRFx1ODk4MVx1OTVFQVx1RkYxQlx1NTQwQ1x1NEUwMFx1NEUyQSBjaGlwIFx1NTE4NVx1NzlGQlx1NTJBOFx1NEUwRFx1OTFDRFx1NTkwRFx1OEJBMVx1NjVGNlx1MzAwMiAqL1xuZnVuY3Rpb24gc2NoZWR1bGVTaG93KGNoaXApIHtcbiAgaWYgKGNoaXAgPT09IHBlbmRpbmdDaGlwICYmIHNob3dUaW1lcikgcmV0dXJuXG4gIHBlbmRpbmdDaGlwID0gY2hpcFxuICB3aW5kb3cuY2xlYXJUaW1lb3V0KHNob3dUaW1lcilcbiAgY2FuY2VsSGlkZSgpXG4gIHNob3dUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICBzaG93VGltZXIgPSAwXG4gICAgY29uc3QgcmVjb3JkID0gcmVjb3JkT2ZDaGlwKGNoaXApXG4gICAgaWYgKHBlbmRpbmdDaGlwICE9PSBjaGlwKSByZXR1cm5cbiAgICBpZiAocmVjb3JkKSBzaG93UHJldmlldyhjaGlwLCByZWNvcmQpXG4gIH0sIDE4MClcbn1cblxuLyoqIFx1ODg0Q1x1NTNGN1x1ODMwM1x1NTZGNCBgTDMtTDdgIC0+IGB7IGZyb20sIHRvIH1gXHUzMDAyICovXG5mdW5jdGlvbiBwYXJzZUxpbmVzKGxpbmVzKSB7XG4gIGNvbnN0IG1hdGNoID0gU3RyaW5nKGxpbmVzIHx8ICcnKS5tYXRjaCgvTD8oXFxkKykoPzpcXHMqLVxccypMPyhcXGQrKSk/LylcbiAgaWYgKCFtYXRjaCkgcmV0dXJuIG51bGxcbiAgY29uc3QgZnJvbSA9IE51bWJlcihtYXRjaFsxXSkgfHwgMVxuICBjb25zdCB0byA9IE51bWJlcihtYXRjaFsyXSB8fCBtYXRjaFsxXSkgfHwgZnJvbVxuICByZXR1cm4geyBmcm9tOiBNYXRoLm1pbihmcm9tLCB0byksIHRvOiBNYXRoLm1heChmcm9tLCB0bykgfVxufVxuXG4vKiogXHU3QjJDIGxpbmVObyBcdTg4NENcdUZGMDgxIFx1OEQ3N1x1RkYwOVx1NTcyOFx1NjU3NFx1NkJCNVx1NjU4N1x1NjcyQ1x1OTFDQ1x1NzY4NFx1OEQ3N1x1NTlDQlx1NTA0Rlx1NzlGQlx1MzAwMiAqL1xuZnVuY3Rpb24gbGluZU9mZnNldChhbGxMaW5lcywgbGluZU5vKSB7XG4gIGxldCBvZmZzZXQgPSAwXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBNYXRoLm1pbihsaW5lTm8gLSAxLCBhbGxMaW5lcy5sZW5ndGgpOyBpbmRleCArPSAxKSB7XG4gICAgb2Zmc2V0ICs9IGFsbExpbmVzW2luZGV4XS5sZW5ndGggKyAxXG4gIH1cbiAgcmV0dXJuIG9mZnNldFxufVxuXG4vKiogXHU1NzI4XHU3NTNCXHU2NzdGXHU0RUUzXHU3ODAxXHU1MzNBXHU5MDA5XHU0RTJEXHU4ODRDXHU4MzAzXHU1NkY0XHUzMDAyICovXG5mdW5jdGlvbiBzZWxlY3RBcmVhTGluZXMoYXJlYSwgcmFuZ2UpIHtcbiAgY29uc3QgYWxsTGluZXMgPSBTdHJpbmcoYXJlYS52YWx1ZSB8fCAnJykuc3BsaXQoJ1xcbicpXG4gIGNvbnN0IHN0YXJ0ID0gbGluZU9mZnNldChhbGxMaW5lcywgcmFuZ2UuZnJvbSlcbiAgY29uc3QgZW5kID0gbGluZU9mZnNldChhbGxMaW5lcywgcmFuZ2UudG8pICsgKGFsbExpbmVzW3JhbmdlLnRvIC0gMV0/Lmxlbmd0aCA/PyAwKVxuICB0cnkge1xuICAgIGFyZWEuZm9jdXMoKVxuICAgIGFyZWEuc2V0U2VsZWN0aW9uUmFuZ2Uoc3RhcnQsIGVuZClcbiAgICBjb25zdCBsaW5lSGVpZ2h0ID0gTnVtYmVyLnBhcnNlRmxvYXQod2luZG93LmdldENvbXB1dGVkU3R5bGUoYXJlYSkubGluZUhlaWdodCkgfHwgMThcbiAgICBhcmVhLnNjcm9sbFRvcCA9IE1hdGgubWF4KDAsIGxpbmVIZWlnaHQgKiAocmFuZ2UuZnJvbSAtIDMpKVxuICB9IGNhdGNoIHsgLyogXHU5MDA5XHU1MzNBXHU1OTMxXHU4RDI1XHU0RTBEXHU1RjcxXHU1NENEXHU2MjUzXHU1RjAwXHU2NTg3XHU0RUY2ICovIH1cbn1cblxuLyoqIFx1NzUzQlx1Njc3Rlx1NUYwMlx1NkI2NVx1NTJBMFx1OEY3RFx1RkYxQVx1N0I0OVx1NEVFM1x1NzgwMVx1NTMzQVx1NTFGQVx1NzNCMFx1NTQwRVx1NTE4RFx1OTAwOVx1NEUyRFx1ODg0Q1x1MzAwMiAqL1xuZnVuY3Rpb24gc2VsZWN0TGluZXNXaGVuUmVhZHkobGluZXMpIHtcbiAgY29uc3QgcmFuZ2UgPSBwYXJzZUxpbmVzKGxpbmVzKVxuICBpZiAoIXJhbmdlKSByZXR1cm5cbiAgbGV0IHRyaWVzID0gMFxuICBjb25zdCB0aWNrID0gKCkgPT4ge1xuICAgIGNvbnN0IGFyZWEgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCd0ZXh0YXJlYS53Zi1jb2RlJylcbiAgICBpZiAoIWFyZWEpIHtcbiAgICAgIHRyaWVzICs9IDFcbiAgICAgIGlmICh0cmllcyA8IDkwKSB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spXG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgc2VsZWN0QXJlYUxpbmVzKGFyZWEsIHJhbmdlKVxuICB9XG4gIHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljaylcbn1cblxuLyoqIFx1NTcyOFx1NzUzQlx1Njc3Rlx1OTFDQ1x1NjI1M1x1NUYwMFx1NjU4N1x1NEVGNlx1RkYwOFx1NUUyNlx1ODg0Q1x1NTNGN1x1NjVGNlx1OTg3QVx1NUUyNlx1OTAwOVx1NEUyRFx1RkYwOVx1MzAwMiAqL1xuZnVuY3Rpb24gb3BlbkNhbnZhc1JlZmVyZW5jZShyZWNvcmQpIHtcbiAgY29uc3QgdGFyZ2V0ID0gcmVjb3JkLmFicyB8fCByZWNvcmQucGF0aFxuICBpZiAoIXRhcmdldCkgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IHdvcmtzcGFjZXMgPSBwbHVnaW5DdHg/LmdldD8uKCd3b3Jrc3BhY2VzJylcbiAgUHJvbWlzZS5yZXNvbHZlKG9wZW5BYnNvbHV0ZUluQ2FudmFzKHRhcmdldCwgd29ya3NwYWNlcykpLmNhdGNoKCgpID0+IHt9KVxuICBpZiAocmVjb3JkLmxpbmVzKSBzZWxlY3RMaW5lc1doZW5SZWFkeShyZWNvcmQubGluZXMpXG4gIHJldHVybiB0cnVlXG59XG5cbi8qKiBcdThCRTVcdTY1ODdcdTY3MkNcdTgyODJcdTcwQjlcdTY2MkZcdTU0MjZcdTVDNUVcdTRFOEVcdTRFMERcdThCRTVcdTg4QUJcdTlBRDhcdTRFQUVcdTc2ODRcdTUzM0FcdTU3REZcdTMwMDIgKi9cbmZ1bmN0aW9uIHNraXBOb2RlKG5vZGUpIHtcbiAgY29uc3QgZWwgPSBub2RlPy5wYXJlbnRFbGVtZW50XG4gIHJldHVybiBCb29sZWFuKGVsPy5jbG9zZXN0Py4oU0tJUF9TRUxFQ1RPUikpXG59XG5cbi8qKlxuICogXHU1NzI4XHU1QkY5XHU4QkREXHU5MUNDXHU5QUQ4XHU0RUFFXHU0RTAwXHU2QkI1XHU1MzlGXHU2NTg3XHVGRjA4XHU3NTI4XHU2RDRGXHU4OUM4XHU1NjY4XHU5MDA5XHU1MzNBXHU5QUQ4XHU0RUFFXHVGRjBDXHU0RTBEXHU2NTM5IFJlYWN0IFx1N0JBMVx1NzQwNlx1NzY4NCBET01cdUZGMDlcdTMwMDJcbiAqIEBwYXJhbSBwYXNzYWdlIFx1NUYxNVx1NzUyOFx1NTM5Rlx1NjU4N1x1MzAwMlxuICogQHJldHVybnMgXHU2NjJGXHU1NDI2XHU2MjdFXHU1MjMwXHU1RTc2XHU5QUQ4XHU0RUFFXHUzMDAyXG4gKi9cbmZ1bmN0aW9uIGhpZ2hsaWdodFRyYW5zY3JpcHQocGFzc2FnZSkge1xuICBjb25zdCBuZWVkbGUgPSBTdHJpbmcocGFzc2FnZSB8fCAnJykudHJpbSgpXG4gIGlmICghbmVlZGxlKSByZXR1cm4gZmFsc2VcbiAgY29uc3Qgc2NvcGUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdbZGF0YS1jb252ZXJzYXRpb24tc2Nyb2xsXScpIHx8IGRvY3VtZW50LmJvZHlcbiAgY29uc3QgcHJvYmVzID0gW25lZWRsZS5zbGljZSgwLCAyNCksIG5lZWRsZS5zbGljZSgwLCAxMiksIG5lZWRsZS5zbGljZSgwLCA2KV0uZmlsdGVyKEJvb2xlYW4pXG4gIGNvbnN0IHdhbGtlciA9IGRvY3VtZW50LmNyZWF0ZVRyZWVXYWxrZXIoc2NvcGUsIE5vZGVGaWx0ZXIuU0hPV19URVhUKVxuICBsZXQgbm9kZSA9IHdhbGtlci5uZXh0Tm9kZSgpXG4gIHdoaWxlIChub2RlKSB7XG4gICAgY29uc3QgdmFsdWUgPSBub2RlLm5vZGVWYWx1ZSB8fCAnJ1xuICAgIGlmICh2YWx1ZS5sZW5ndGggPj0gMiAmJiAhc2tpcE5vZGUobm9kZSkpIHtcbiAgICAgIGZvciAoY29uc3QgcHJvYmUgb2YgcHJvYmVzKSB7XG4gICAgICAgIGNvbnN0IGF0ID0gdmFsdWUuaW5kZXhPZihwcm9iZSlcbiAgICAgICAgaWYgKGF0IDwgMCkgY29udGludWVcbiAgICAgICAgY29uc3QgcmFuZ2UgPSBkb2N1bWVudC5jcmVhdGVSYW5nZSgpXG4gICAgICAgIHJhbmdlLnNldFN0YXJ0KG5vZGUsIGF0KVxuICAgICAgICByYW5nZS5zZXRFbmQobm9kZSwgTWF0aC5taW4odmFsdWUubGVuZ3RoLCBhdCArIG5lZWRsZS5sZW5ndGgpKVxuICAgICAgICBjb25zdCBzZWxlY3Rpb24gPSB3aW5kb3cuZ2V0U2VsZWN0aW9uKClcbiAgICAgICAgc2VsZWN0aW9uPy5yZW1vdmVBbGxSYW5nZXMoKVxuICAgICAgICBzZWxlY3Rpb24/LmFkZFJhbmdlKHJhbmdlKVxuICAgICAgICBub2RlLnBhcmVudEVsZW1lbnQ/LnNjcm9sbEludG9WaWV3KHsgYmxvY2s6ICdjZW50ZXInLCBiZWhhdmlvcjogJ3Ntb290aCcgfSlcbiAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgIH1cbiAgICB9XG4gICAgbm9kZSA9IHdhbGtlci5uZXh0Tm9kZSgpXG4gIH1cbiAgcmV0dXJuIGZhbHNlXG59XG5cbi8qKlxuICogXHU1QjlBXHU0RjREXHU0RTAwXHU2NzYxXHU1RjE1XHU3NTI4XHU3Njg0XHU2NzY1XHU2RTkwXHUzMDAyXG4gKiBAcGFyYW0gcmVjb3JkIFx1NUYxNVx1NzUyOFx1OEJCMFx1NUY1NVx1MzAwMlxuICogQHJldHVybnMgXHU2NjJGXHU1NDI2XHU2MjY3XHU4ODRDXHU0RTg2XHU1QjlBXHU0RjREXHUzMDAyXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBmb2N1c1JlZmVyZW5jZShyZWNvcmQpIHtcbiAgaWYgKCFyZWNvcmQpIHJldHVybiBmYWxzZVxuICBoaWRlUHJldmlldygpXG4gIGlmIChyZWNvcmQua2luZCA9PT0gJ3JlcGx5JykgcmV0dXJuIGhpZ2hsaWdodFRyYW5zY3JpcHQocmVjb3JkLnByZXZpZXcpXG4gIGlmIChyZWNvcmQua2luZCA9PT0gJ2NhbnZhcycgfHwgcmVjb3JkLmtpbmQgPT09ICdmaWxlJykgcmV0dXJuIG9wZW5DYW52YXNSZWZlcmVuY2UocmVjb3JkKVxuICByZXR1cm4gaGlnaGxpZ2h0VHJhbnNjcmlwdChyZWNvcmQucHJldmlldylcbn1cblxuLyoqIFx1OEY5M1x1NTE2NVx1Njg0NiBjaGlwIFx1NzY4NFx1NzBCOVx1NTFGQlx1RkYwOERTSCBcdTc2ODQgb3BlblJlZmVyZW5jZSBcdTk0QTlcdTVCNTBcdUZGMDktPiBcdTYzMDkgcmVmIFx1NUI5QVx1NEY0RFx1MzAwMiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9wZW5SZWZlcmVuY2VCeVJlZihyZWYpIHtcbiAgcmV0dXJuIGZvY3VzUmVmZXJlbmNlKHJlZmVyZW5jZU9mKHJlZikpXG59XG5cbi8qKlxuICogXHU3RUQxXHU1QjlBXHU2MEFDXHU1MDVDXHU5ODg0XHU4OUM4XHU0RTBFXHU3MEI5XHU1MUZCXHU1QjlBXHU0RjREXHUzMDAyXG4gKiBAcmV0dXJucyBcdTg5RTNcdTdFRDFcdTUxRkRcdTY1NzBcdTMwMDJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJpbmRSZWZlcmVuY2VQcmV2aWV3KCkge1xuICBjb25zdCBvbk92ZXIgPSAoZXZlbnQpID0+IHtcbiAgICBjb25zdCBjaGlwID0gY2xvc2VzdENoaXAoZXZlbnQudGFyZ2V0KVxuICAgIGlmICghY2hpcCB8fCBjaGlwID09PSBob3ZlckNoaXApIHJldHVyblxuICAgIHNjaGVkdWxlU2hvdyhjaGlwKVxuICB9XG4gIGNvbnN0IG9uT3V0ID0gKGV2ZW50KSA9PiB7XG4gICAgY29uc3QgY2hpcCA9IGNsb3Nlc3RDaGlwKGV2ZW50LnRhcmdldClcbiAgICBpZiAoIWNoaXApIHJldHVyblxuICAgIGNvbnN0IHRvID0gZXZlbnQucmVsYXRlZFRhcmdldFxuICAgIGlmICh0byAmJiAoY2hpcC5jb250YWlucyh0bykgfHwgcG9wb3Zlcj8uY29udGFpbnModG8pKSkgcmV0dXJuXG4gICAgc2NoZWR1bGVIaWRlKClcbiAgfVxuICBjb25zdCBvbkNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGV2ZW50LmJ1dHRvbiAhPT0gMCB8fCBldmVudC5tZXRhS2V5IHx8IGV2ZW50LmN0cmxLZXkgfHwgZXZlbnQuc2hpZnRLZXkpIHJldHVyblxuICAgIGlmIChldmVudC50YXJnZXQ/LmNsb3Nlc3Q/LignLndmLWZpbGUtY2hpcC14JykpIHJldHVyblxuICAgIGNvbnN0IGNoaXAgPSBjbG9zZXN0Q2hpcChldmVudC50YXJnZXQpXG4gICAgLy8gXHU4RjkzXHU1MTY1XHU2ODQ2IGNoaXAgXHU3Njg0XHU3MEI5XHU1MUZCXHU3NTMxIERTSCBcdTZEM0VcdTUzRDFcdTdFRDkgb3BlblJlZmVyZW5jZVx1RkYwQ1x1OEZEOVx1OTFDQ1x1NTNFQVx1NTkwNFx1NzQwNlx1NkMxNFx1NkNFMSB0YWdcbiAgICBpZiAoIWNoaXAgfHwgIWNoaXAubWF0Y2hlcygnW2RhdGEtd2YtY2hpcF0nKSkgcmV0dXJuXG4gICAgY29uc3QgcmVjb3JkID0gcmVjb3JkT2ZDaGlwKGNoaXApXG4gICAgaWYgKCFyZWNvcmQpIHJldHVyblxuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgICBmb2N1c1JlZmVyZW5jZShyZWNvcmQpXG4gIH1cbiAgY29uc3Qgb25TY3JvbGwgPSAoKSA9PiBoaWRlUHJldmlldygpXG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJvdmVyJywgb25PdmVyLCB0cnVlKVxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyb3V0Jywgb25PdXQsIHRydWUpXG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgb25DbGljaywgdHJ1ZSlcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Njcm9sbCcsIG9uU2Nyb2xsLCB0cnVlKVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgb25TY3JvbGwpXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigncG9pbnRlcm92ZXInLCBvbk92ZXIsIHRydWUpXG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigncG9pbnRlcm91dCcsIG9uT3V0LCB0cnVlKVxuICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgb25DbGljaywgdHJ1ZSlcbiAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignc2Nyb2xsJywgb25TY3JvbGwsIHRydWUpXG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsIG9uU2Nyb2xsKVxuICAgIGhpZGVQcmV2aWV3KClcbiAgICBwb3BvdmVyPy5yZW1vdmUoKVxuICAgIHBvcG92ZXIgPSBudWxsXG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUtBLElBQUFBLGdCQUFrQjs7O0FDTFgsSUFBTSxzQkFBc0I7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBOzs7QUNBbkM7QUFBQSxFQUNDLDhCQUFnQztBQUFBLElBQy9CO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNEO0FBQUEsRUFDQSxPQUFTO0FBQUEsSUFDUjtBQUFBLE1BQ0MsSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLFFBQ047QUFBQSxVQUNDLE1BQVE7QUFBQSxVQUNSLFFBQVU7QUFBQSxRQUNYO0FBQUEsTUFDRDtBQUFBLE1BQ0EsUUFBVTtBQUFBLE1BQ1YsT0FBUztBQUFBLE1BQ1QsTUFBUTtBQUFBLElBQ1Q7QUFBQSxFQUNEO0FBQUEsRUFDQSxpQkFBbUI7QUFBQSxJQUNsQixVQUFZO0FBQUEsTUFDWCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxJQUFNO0FBQUEsTUFDTCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxnQkFBa0I7QUFBQSxNQUNqQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxVQUFZO0FBQUEsTUFDWCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxNQUFRO0FBQUEsTUFDUCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxjQUFnQjtBQUFBLE1BQ2YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsUUFBVTtBQUFBLE1BQ1QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsY0FBZ0I7QUFBQSxNQUNmLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFFBQVU7QUFBQSxNQUNULGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGNBQWdCO0FBQUEsTUFDZixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxRQUFVO0FBQUEsTUFDVCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxnQkFBa0I7QUFBQSxNQUNqQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxVQUFZO0FBQUEsTUFDWCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxjQUFnQjtBQUFBLE1BQ2YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsUUFBVTtBQUFBLE1BQ1QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsY0FBZ0I7QUFBQSxNQUNmLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFFBQVU7QUFBQSxNQUNULGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLElBQU07QUFBQSxNQUNMLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGtCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGNBQWdCO0FBQUEsTUFDZixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxRQUFVO0FBQUEsTUFDVCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxnQkFBa0I7QUFBQSxNQUNqQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxVQUFZO0FBQUEsTUFDWCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxnQkFBa0I7QUFBQSxNQUNqQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxVQUFZO0FBQUEsTUFDWCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxrQkFBb0I7QUFBQSxNQUNuQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSx1QkFBdUI7QUFBQSxNQUN0QixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxpQkFBaUI7QUFBQSxNQUNoQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxzQkFBc0I7QUFBQSxNQUNyQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxnQkFBZ0I7QUFBQSxNQUNmLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGVBQWlCO0FBQUEsTUFDaEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsU0FBVztBQUFBLE1BQ1YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsbUJBQXFCO0FBQUEsTUFDcEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsYUFBZTtBQUFBLE1BQ2QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZUFBaUI7QUFBQSxNQUNoQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxTQUFXO0FBQUEsTUFDVixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxNQUFRO0FBQUEsTUFDUCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxjQUFnQjtBQUFBLE1BQ2YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsUUFBVTtBQUFBLE1BQ1QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsY0FBZ0I7QUFBQSxNQUNmLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFFBQVU7QUFBQSxNQUNULGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLHlCQUEyQjtBQUFBLE1BQzFCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG1CQUFxQjtBQUFBLE1BQ3BCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLEtBQU87QUFBQSxNQUNOLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLElBQU07QUFBQSxNQUNMLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLEtBQU87QUFBQSxNQUNOLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGVBQWlCO0FBQUEsTUFDaEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsU0FBVztBQUFBLE1BQ1YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsaUJBQW1CO0FBQUEsTUFDbEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsV0FBYTtBQUFBLE1BQ1osZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsaUJBQW1CO0FBQUEsTUFDbEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsV0FBYTtBQUFBLE1BQ1osZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsaUJBQW1CO0FBQUEsTUFDbEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsV0FBYTtBQUFBLE1BQ1osZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZUFBaUI7QUFBQSxNQUNoQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxTQUFXO0FBQUEsTUFDVixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxzQkFBd0I7QUFBQSxNQUN2QixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxnQkFBa0I7QUFBQSxNQUNqQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxNQUFRO0FBQUEsTUFDUCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxlQUFpQjtBQUFBLE1BQ2hCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFNBQVc7QUFBQSxNQUNWLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGtCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGVBQWlCO0FBQUEsTUFDaEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsU0FBVztBQUFBLE1BQ1YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZUFBaUI7QUFBQSxNQUNoQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxTQUFXO0FBQUEsTUFDVixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxXQUFhO0FBQUEsTUFDWixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxLQUFPO0FBQUEsTUFDTixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxNQUFRO0FBQUEsTUFDUCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxjQUFnQjtBQUFBLE1BQ2YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsUUFBVTtBQUFBLE1BQ1QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZ0JBQWtCO0FBQUEsTUFDakIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsVUFBWTtBQUFBLE1BQ1gsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZ0JBQWtCO0FBQUEsTUFDakIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsVUFBWTtBQUFBLE1BQ1gsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZ0JBQWtCO0FBQUEsTUFDakIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsVUFBWTtBQUFBLE1BQ1gsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZUFBaUI7QUFBQSxNQUNoQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxTQUFXO0FBQUEsTUFDVixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxlQUFpQjtBQUFBLE1BQ2hCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFNBQVc7QUFBQSxNQUNWLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGNBQWdCO0FBQUEsTUFDZixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxRQUFVO0FBQUEsTUFDVCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxhQUFlO0FBQUEsTUFDZCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxPQUFTO0FBQUEsTUFDUixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxpQkFBbUI7QUFBQSxNQUNsQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxXQUFhO0FBQUEsTUFDWixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxhQUFlO0FBQUEsTUFDZCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxPQUFTO0FBQUEsTUFDUixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxtQkFBcUI7QUFBQSxNQUNwQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxhQUFlO0FBQUEsTUFDZCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxnQkFBa0I7QUFBQSxNQUNqQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxVQUFZO0FBQUEsTUFDWCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxhQUFlO0FBQUEsTUFDZCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxPQUFTO0FBQUEsTUFDUixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxlQUFpQjtBQUFBLE1BQ2hCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFNBQVc7QUFBQSxNQUNWLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGVBQWlCO0FBQUEsTUFDaEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsU0FBVztBQUFBLE1BQ1YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZUFBaUI7QUFBQSxNQUNoQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxTQUFXO0FBQUEsTUFDVixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxlQUFpQjtBQUFBLE1BQ2hCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFNBQVc7QUFBQSxNQUNWLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGVBQWlCO0FBQUEsTUFDaEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsU0FBVztBQUFBLE1BQ1YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZUFBaUI7QUFBQSxNQUNoQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxTQUFXO0FBQUEsTUFDVixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxlQUFpQjtBQUFBLE1BQ2hCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFNBQVc7QUFBQSxNQUNWLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG9CQUFzQjtBQUFBLE1BQ3JCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGNBQWdCO0FBQUEsTUFDZixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxjQUFnQjtBQUFBLE1BQ2YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsUUFBVTtBQUFBLE1BQ1QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsYUFBZTtBQUFBLE1BQ2QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsT0FBUztBQUFBLE1BQ1IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsY0FBZ0I7QUFBQSxNQUNmLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFFBQVU7QUFBQSxNQUNULGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGVBQWlCO0FBQUEsTUFDaEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsU0FBVztBQUFBLE1BQ1YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsbUJBQXFCO0FBQUEsTUFDcEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsYUFBZTtBQUFBLE1BQ2QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EscUJBQXVCO0FBQUEsTUFDdEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZUFBaUI7QUFBQSxNQUNoQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxxQkFBdUI7QUFBQSxNQUN0QixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxlQUFpQjtBQUFBLE1BQ2hCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGNBQWdCO0FBQUEsTUFDZixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxRQUFVO0FBQUEsTUFDVCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxhQUFlO0FBQUEsTUFDZCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxPQUFTO0FBQUEsTUFDUixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxlQUFpQjtBQUFBLE1BQ2hCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFNBQVc7QUFBQSxNQUNWLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGNBQWdCO0FBQUEsTUFDZixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxRQUFVO0FBQUEsTUFDVCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxjQUFnQjtBQUFBLE1BQ2YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsUUFBVTtBQUFBLE1BQ1QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZUFBaUI7QUFBQSxNQUNoQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxTQUFXO0FBQUEsTUFDVixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxhQUFlO0FBQUEsTUFDZCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxPQUFTO0FBQUEsTUFDUixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxnQkFBa0I7QUFBQSxNQUNqQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxVQUFZO0FBQUEsTUFDWCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxrQkFBb0I7QUFBQSxNQUNuQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxrQkFBb0I7QUFBQSxNQUNuQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxlQUFpQjtBQUFBLE1BQ2hCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFNBQVc7QUFBQSxNQUNWLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG1CQUFxQjtBQUFBLE1BQ3BCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG1CQUFxQjtBQUFBLE1BQ3BCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG1CQUFxQjtBQUFBLE1BQ3BCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG1CQUFxQjtBQUFBLE1BQ3BCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGNBQWdCO0FBQUEsTUFDZixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxRQUFVO0FBQUEsTUFDVCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxNQUFRO0FBQUEsTUFDUCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxpQkFBbUI7QUFBQSxNQUNsQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxXQUFhO0FBQUEsTUFDWixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxNQUFRO0FBQUEsTUFDUCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxpQkFBbUI7QUFBQSxNQUNsQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxXQUFhO0FBQUEsTUFDWixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJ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O0FBQUEsSUFDZDtBQUFBLElBQ0EsVUFBWTtBQUFBLE1BQ1gsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsYUFBZTtBQUFBLE1BQ2QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsT0FBUztBQUFBLE1BQ1IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsYUFBZTtBQUFBLE1BQ2QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsT0FBUztBQUFBLE1BQ1IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsY0FBZ0I7QUFBQSxNQUNmLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFFBQVU7QUFBQSxNQUNULGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxFQUNEO0FBQUEsRUFDQSxNQUFRO0FBQUEsRUFDUixnQkFBa0I7QUFBQSxJQUNqQixLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxNQUFRO0FBQUEsSUFDUixLQUFPO0FBQUEsSUFDUCxHQUFLO0FBQUEsSUFDTCxPQUFTO0FBQUEsSUFDVCxLQUFPO0FBQUEsSUFDUCxPQUFTO0FBQUEsSUFDVCxPQUFTO0FBQUEsSUFDVCxXQUFhO0FBQUEsSUFDYixhQUFlO0FBQUEsSUFDZixjQUFnQjtBQUFBLElBQ2hCLEdBQUs7QUFBQSxJQUNMLE1BQVE7QUFBQSxJQUNSLE1BQVE7QUFBQSxJQUNSLE1BQVE7QUFBQSxJQUNSLFFBQVU7QUFBQSxJQUNWLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLE9BQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLFdBQWE7QUFBQSxJQUNiLFFBQVU7QUFBQSxJQUNWLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLE9BQVM7QUFBQSxJQUNULE1BQVE7QUFBQSxJQUNSLFdBQVc7QUFBQSxJQUNYLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLEtBQU87QUFBQSxJQUNQLElBQU07QUFBQSxJQUNOLE1BQVE7QUFBQSxJQUNSLEtBQU87QUFBQSxJQUNQLEdBQUs7QUFBQSxJQUNMLEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLEtBQU87QUFBQSxJQUNQLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLFdBQWE7QUFBQSxJQUNiLFNBQVc7QUFBQSxJQUNYLGVBQWlCO0FBQUEsSUFDakIsWUFBYztBQUFBLElBQ2QsT0FBUztBQUFBLElBQ1QsU0FBVztBQUFBLElBQ1gsSUFBTTtBQUFBLElBQ04sT0FBUztBQUFBLElBQ1QsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsUUFBVTtBQUFBLElBQ1YsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsU0FBVztBQUFBLElBQ1gsVUFBWTtBQUFBLElBQ1osTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsT0FBUztBQUFBLElBQ1QsV0FBYTtBQUFBLElBQ2IsVUFBVTtBQUFBLElBQ1YsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLElBQ1gsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osV0FBVztBQUFBLElBQ1gsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsT0FBUztBQUFBLElBQ1QsUUFBVTtBQUFBLElBQ1YsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsUUFBVTtBQUFBLElBQ1YsSUFBTTtBQUFBLElBQ04sU0FBVztBQUFBLElBQ1gsSUFBTTtBQUFBLElBQ04sVUFBWTtBQUFBLElBQ1osUUFBVTtBQUFBLElBQ1YsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsaUJBQWlCO0FBQUEsSUFDakIsT0FBUztBQUFBLElBQ1QsS0FBTztBQUFBLElBQ1AsVUFBWTtBQUFBLElBQ1osT0FBUztBQUFBLElBQ1QsTUFBUTtBQUFBLElBQ1IsS0FBTztBQUFBLElBQ1AsSUFBTTtBQUFBLElBQ04saUJBQWlCO0FBQUEsSUFDakIsV0FBYTtBQUFBLElBQ2IsT0FBUztBQUFBLElBQ1QsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsT0FBUztBQUFBLElBQ1QsV0FBVztBQUFBLElBQ1gsVUFBWTtBQUFBLElBQ1osTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsWUFBYztBQUFBLElBQ2QsUUFBVTtBQUFBLElBQ1YsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osTUFBUTtBQUFBLElBQ1IsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsR0FBSztBQUFBLElBQ0wsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osTUFBUTtBQUFBLElBQ1IsYUFBZTtBQUFBLElBQ2YsTUFBUTtBQUFBLElBQ1IsY0FBYztBQUFBLElBQ2QsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsT0FBUztBQUFBLElBQ1QsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsUUFBVTtBQUFBLElBQ1YsTUFBUTtBQUFBLElBQ1IsSUFBTTtBQUFBLElBQ04sV0FBVztBQUFBLElBQ1gsUUFBVTtBQUFBLElBQ1YsZUFBZTtBQUFBLElBQ2YsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLElBQ1gsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsV0FBYTtBQUFBLElBQ2IsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsS0FBTztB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T0FBUztBQUFBLE1BQ1QsTUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsSUFBTTtBQUFBLE1BQ04sTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsR0FBSztBQUFBLE1BQ0wsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsV0FBYTtBQUFBLE1BQ2IsU0FBVztBQUFBLE1BQ1gsZUFBaUI7QUFBQSxNQUNqQixZQUFjO0FBQUEsTUFDZCxPQUFTO0FBQUEsTUFDVCxTQUFXO0FBQUEsTUFDWCxJQUFNO0FBQUEsTUFDTixPQUFTO0FBQUEsTUFDVCxNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixRQUFVO0FBQUEsTUFDVixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxTQUFXO0FBQUEsTUFDWCxVQUFZO0FBQUEsTUFDWixNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixPQUFTO0FBQUEsTUFDVCxXQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsTUFDVixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxPQUFTO0FBQUEsTUFDVCxRQUFVO0FBQUEsTUFDVixJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxRQUFVO0FBQUEsTUFDVixJQUFNO0FBQUEsTUFDTixTQUFXO0FBQUEsTUFDWCxJQUFNO0FBQUEsTUFDTixVQUFZO0FBQUEsTUFDWixRQUFVO0FBQUEsTUFDVixLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixpQkFBaUI7QUFBQSxNQUNqQixPQUFTO0FBQUEsTUFDVCxLQUFPO0FBQUEsTUFDUCxVQUFZO0FBQUEsTUFDWixPQUFTO0FBQUEsTUFDVCxNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxJQUFNO0FBQUEsTUFDTixpQkFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsTUFDYixPQUFTO0FBQUEsTUFDVCxJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixPQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxVQUFZO0FBQUEsTUFDWixNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixZQUFjO0FBQUEsTUFDZCxRQUFVO0FBQUEsTUFDVixJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixNQUFRO0FBQUEsTUFDUixZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixHQUFLO0FBQUEsTUFDTCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixNQUFRO0FBQUEsTUFDUixhQUFlO0FBQUEsTUFDZixNQUFRO0FBQUEsTUFDUixjQUFjO0FBQUEsTUFDZCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxPQUFTO0FBQUEsTUFDVCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixRQUFVO0FBQUEsTUFDVixNQUFRO0FBQUEsTUFDUixJQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxRQUFVO0FBQUEsTUFDVixlQUFlO0FBQUEsTUFDZixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixXQUFhO0FBQUEsTUFDYixLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixPQUFTO0FBQUEsTUFDVCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixtQkFBbUI7QUFBQSxNQUNuQixxQkFBcUI7QUFBQSxNQUNyQixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxTQUFXO0FBQUEsTUFDWCxjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixTQUFXO0FBQUEsTUFDWCxTQUFXO0FBQUEsTUFDWCxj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O0FBQUEsTUFDckIsYUFBYTtBQUFBLE1BQ2IsY0FBYztBQUFBLE1BQ2QsUUFBVTtBQUFBLE1BQ1YsZ0JBQWdCO0FBQUEsTUFDaEIsaUJBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLE1BQ2IsY0FBYztBQUFBLE1BQ2QsZUFBZTtBQUFBLE1BQ2YsU0FBVztBQUFBLE1BQ1gsY0FBYztBQUFBLE1BQ2QsZUFBZTtBQUFBLE1BQ2YsU0FBVztBQUFBLE1BQ1gsTUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsaUJBQWlCO0FBQUEsTUFDakIsa0JBQWtCO0FBQUEsTUFDbEIsa0JBQWtCO0FBQUEsTUFDbEIsbUJBQW1CO0FBQUEsTUFDbkIsbUJBQW1CO0FBQUEsTUFDbkIsbUJBQW1CO0FBQUEsTUFDbkIsbUJBQW1CO0FBQUEsTUFDbkIsZ0JBQWdCO0FBQUEsTUFDaEIsZUFBZTtBQUFBLE1BQ2YsZ0JBQWdCO0FBQUEsTUFDaEIsY0FBYztBQUFBLE1BQ2QsYUFBZTtBQUFBLE1BQ2YsbUJBQW1CO0FBQUEsTUFDbkIscUJBQXFCO0FBQUEsTUFDckIsb0JBQW9CO0FBQUEsTUFDcEIsT0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsV0FBYTtBQUFBLE1BQ2IsbUJBQW1CO0FBQUEsTUFDbkIsY0FBYztBQUFBLE1BQ2Qsc0JBQXNCO0FBQUEsTUFDdEIsb0JBQW9CO0FBQUEsTUFDcEIsaUJBQWlCO0FBQUEsTUFDakIsYUFBZTtBQUFBLE1BQ2YsZ0JBQWdCO0FBQUEsTUFDaEIsc0JBQXNCO0FBQUEsTUFDdEIsb0JBQW9CO0FBQUEsTUFDcEIsVUFBWTtBQUFBLE1BQ1osZUFBZTtBQUFBLE1BQ2YscUJBQXFCO0FBQUEsTUFDckIsaUJBQWlCO0FBQUEsTUFDakIsa0JBQWtCO0FBQUEsTUFDbEIsb0JBQW9CO0FBQUEsTUFDcEIsaUJBQWlCO0FBQUEsTUFDakIsdUJBQXVCO0FBQUEsTUFDdkIsd0JBQXdCO0FBQUEsTUFDeEIsd0JBQXdCO0FBQUEsTUFDeEIsY0FBYztBQUFBLE1BQ2QsYUFBYTtBQUFBLE1BQ2IscUJBQXFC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QUFNLE9BQU8sMkJBQTJCLE1BQU0sSUFBSSxNQUFNO0FBQUEsSUFDMUQsRUFBRSxNQUFNLDJCQUEyQixJQUFJLG1DQUFtQyxPQUFPLEdBQUcsT0FBTyx1Q0FBUztBQUFBLElBQ3BHO0FBQUEsRUFDRixDQUFDO0FBQ0QsTUFBSSxPQUFPLE1BQU0sZUFBZSxHQUFHLENBQUM7QUFDcEMsTUFBSSxPQUFPLE1BQU0sY0FBYyxHQUFHLENBQUM7QUFDbkMsTUFBSSxPQUFPLE1BQU0sZUFBZSxHQUFHLENBQUM7QUFDcEMsTUFBSSxPQUFPLE1BQU0scUJBQXFCLENBQUM7QUFDdkMsTUFBSSxPQUFPLE1BQU0seUJBQXlCLENBQUM7QUFDM0MsTUFBSSxPQUFPLE1BQU0saUJBQWlCLENBQUM7QUFHbkMsTUFBSSxPQUFPLE1BQU07QUFDZixVQUFNLFdBQVcsSUFBSSxNQUFNLGVBQWU7QUFDMUMsUUFBSSxDQUFDLFVBQVUsZUFBZ0IsUUFBTyxNQUFNO0FBQUEsSUFBQztBQUM3QyxRQUFJO0FBQ0YsWUFBTSxNQUFNLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxRQUNsRCxlQUFlLENBQUMsVUFBVSxjQUFjLG1CQUFtQixXQUFXLEdBQUc7QUFBQSxNQUMzRSxDQUFDLENBQUM7QUFDRixZQUFNLGFBQWEseUJBQXlCLElBQUk7QUFDaEQsYUFBTyxNQUFNO0FBQ1gsbUJBQVc7QUFDWCxZQUFJLE9BQU8sUUFBUSxXQUFZLEtBQUk7QUFBQSxNQUNyQztBQUFBLElBQ0YsU0FBUyxPQUFPO0FBQ2QsY0FBUSxNQUFNLGtGQUFxQyxLQUFLO0FBQ3hELGFBQU8sTUFBTTtBQUFBLE1BQUM7QUFBQSxJQUNoQjtBQUFBLEVBQ0YsQ0FBQztBQUNIO0FBRUEsSUFBTyxpQkFBUSxFQUFFLE1BQU0sUUFBUSxNQUFNOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcmVhY3QiLCAibmFtZSIsICJwcmVmcyIsICJhcHBseSIsICJSZWFjdCIsICJpbXBvcnRfcmVhY3QiLCAibmFtZSIsICJSZWFjdCIsICJpbXBvcnRfcmVhY3QiLCAibmFtZSIsICJwYXRoIiwgIlJlYWN0IiwgImltcG9ydF9yZWFjdCIsICJpbXBvcnRfcmVhY3QiLCAiUmVhY3QiLCAibmFtZSIsICJSZWFjdCIsICJ0YWIiLCAib3ZlcmxheSIsICJmcmFtZSIsICJmcmFtZVJlY3QiLCAiU0tJUCIsICJmaWxlR2x5cGgiLCAibmFtZSIsICJSZWFjdCIsICJyb3ciLCAicGx1Z2luQ3R4IiwgInJvdyIsICJSZWFjdCJdCn0K

//# sourceMappingURL=client.js.map
