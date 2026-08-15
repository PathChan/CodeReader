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
var import_react3 = __toESM(require("react"), 1);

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
    overflow: auto hidden; min-height: 36px; display: flex; align-items: center;
    border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none; position: relative; z-index: 2;
  }
  .wf-tab { display: inline-flex; align-items: center; gap: 4px; min-height: 32px; padding: 0 4px 0 8px; border-right: 1px solid var(--dsw-alias-border-l1); }
  .wf-tab.is-active { background: var(--dsw-alias-interactive-bg-hover); }
  .wf-tab-title { max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: inherit; border: 0; background: transparent; cursor: pointer; font: inherit; }
  .wf-tab-close { border: 0; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; padding: 2px; border-radius: 8px; }
  .wf-tab-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
  .wf-editor-actions { margin-left: auto; display: inline-flex; align-items: center; flex: none; padding-right: 4px; }
  .wf-dirty { width: 7px; height: 7px; border-radius: 50%; background: transparent; flex: none; }
  .wf-dirty.is-on { background: var(--dsw-alias-interactive-primary, #818cf8); }
  .wf-readonly-chip {
    display: inline-flex; align-items: center; height: 22px; padding: 0 8px; margin-right: 6px;
    border-radius: 6px; font-size: 11px; font-weight: 600; letter-spacing: 0.04em;
    color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-interactive-bg-hover);
    flex: none;
  }
  .wf-code-wrap { position: relative; flex: 1; min-height: 0; }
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
var DEFAULTS = { openWith: "system", theme: "dark" };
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
      theme: raw.theme === "light" || raw.theme === "system" ? raw.theme : "dark"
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
      option("\u6D45\u8272", prefs2.theme === "light", () => apply2({ theme: "light" }))
    )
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

// src/client/views.ts
var import_react2 = __toESM(require("react"), 1);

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
var OPEN_SYSTEM = "/dsh-files/open-system";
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
  listeners: /* @__PURE__ */ new Set()
};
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
function collapseEditor() {
  state.editorCollapsed = true;
  notify();
}
function expandEditor() {
  state.editorCollapsed = false;
  notify();
}
function useStore() {
  const [, redraw] = (0, import_react2.useState)(0);
  (0, import_react2.useEffect)(() => {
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
  return import_react2.default.createElement("span", {
    className: `wf-icon wf-ui-icon${kind === "chevron" ? " wf-chevron" : ""}`,
    "aria-hidden": true,
    dangerouslySetInnerHTML: { __html: `<svg viewBox="0 0 24 24">${paths[kind] ?? paths.close}</svg>` }
  });
}
function fileGlyph(name2) {
  const icon = setiFileIcon(name2, state.theme === "light");
  return import_react2.default.createElement("span", {
    className: "wf-icon wf-seti",
    "aria-hidden": true,
    style: { color: icon.color }
  }, icon.char);
}
function folderGlyph(open) {
  return import_react2.default.createElement("span", {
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
async function listDir(root, path) {
  if (!root) throw new Error("\u672A\u627E\u5230\u5DE5\u4F5C\u533A\u8DEF\u5F84");
  const params = new URLSearchParams();
  params.set("root", root);
  if (path && path !== ".") params.set("path", path);
  const data = await readJson(await fetch(`${TREE}?${params}`));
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
async function openInSystem(tab) {
  await readJson(await fetch(OPEN_SYSTEM, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ root: tab.root, path: tab.path })
  }));
}
function TreeNode({ file, depth, root }) {
  const current = useStore();
  const [open, setOpen] = (0, import_react2.useState)(false);
  const [children, setChildren] = (0, import_react2.useState)(null);
  const [error, setError] = (0, import_react2.useState)("");
  (0, import_react2.useEffect)(() => {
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
  return import_react2.default.createElement(
    import_react2.default.Fragment,
    null,
    import_react2.default.createElement(
      "button",
      {
        type: "button",
        className: `wf-row${current.activePath === file.path ? " is-active" : ""}${open ? " is-open" : ""}`,
        style: { paddingLeft: `${10 + depth * 14}px` },
        onClick: () => {
          if (file.isDirectory) setOpen((value) => !value);
          else openFile(root, file);
        }
      },
      file.isDirectory ? import_react2.default.createElement("span", { className: `wf-turn${open ? " is-open" : ""}` }, uiIcon("chevron")) : import_react2.default.createElement("span", { className: "wf-turn" }),
      file.isDirectory ? folderGlyph(open) : fileGlyph(file.name),
      import_react2.default.createElement("span", { className: "wf-name" }, file.name)
    ),
    error ? import_react2.default.createElement("div", { className: "wf-error", style: { marginLeft: `${24 + depth * 14}px` } }, error) : null,
    open && children ? children.map((child) => import_react2.default.createElement(TreeNode, {
      key: child.path,
      file: child,
      depth: depth + 1,
      root
    })) : null
  );
}
function FileTree() {
  const current = useStore();
  const [files, setFiles] = (0, import_react2.useState)([]);
  const [error, setError] = (0, import_react2.useState)("");
  const [loading, setLoading] = (0, import_react2.useState)(true);
  (0, import_react2.useEffect)(() => {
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
    return import_react2.default.createElement(FileSettingsPage, {
      onBack: () => {
        state.settingsOpen = false;
        notify();
      },
      onChange: (next) => applyTheme(next.theme)
    });
  }
  return import_react2.default.createElement(
    "div",
    { className: "wf-tree" },
    import_react2.default.createElement(
      "div",
      { className: "wf-toolbar" },
      import_react2.default.createElement("span", { className: "wf-toolbar-title" }, "\u6587\u4EF6"),
      import_react2.default.createElement("button", {
        type: "button",
        className: "wf-icon-btn",
        title: "\u8BBE\u7F6E",
        onClick: () => {
          state.settingsOpen = true;
          notify();
        }
      }, uiIcon("gear")),
      import_react2.default.createElement("button", { type: "button", className: "wf-icon-btn", title: "\u5173\u95ED\u6587\u4EF6\u6811", onClick: closePanel }, uiIcon("close"))
    ),
    error ? import_react2.default.createElement("div", { className: "wf-error" }, `\u65E0\u6CD5\u8BFB\u53D6\u672C\u5730\u5DE5\u4F5C\u533A\uFF1A${error}`) : null,
    import_react2.default.createElement(
      "div",
      { className: "wf-list" },
      files.map((file) => import_react2.default.createElement(TreeNode, { key: file.path, file, depth: 0, root: current.root })),
      loading ? import_react2.default.createElement("div", { className: "wf-muted" }, "\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u533A\u2026") : null,
      !loading && !error && files.length === 0 ? import_react2.default.createElement("div", { className: "wf-muted" }, `\u6B64\u76EE\u5F55\u4E3A\u7A7A${current.root ? `\uFF08${current.root}\uFF09` : ""}`) : null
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
function saveActiveFromKeyboard(event) {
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
  const preRef = (0, import_react2.useRef)(null);
  const areaRef = (0, import_react2.useRef)(null);
  const gutterRef = (0, import_react2.useRef)(null);
  function syncScroll() {
    if (preRef.current && areaRef.current) {
      preRef.current.scrollTop = areaRef.current.scrollTop;
      preRef.current.scrollLeft = areaRef.current.scrollLeft;
    }
    if (gutterRef.current && areaRef.current) {
      gutterRef.current.scrollTop = areaRef.current.scrollTop;
    }
  }
  return import_react2.default.createElement(
    "div",
    { className: `wf-code-wrap${locked ? " is-readonly" : ""}` },
    import_react2.default.createElement("pre", { ref: gutterRef, className: "wf-gutter", "aria-hidden": true }, lineLabels(tab.content ?? "")),
    import_react2.default.createElement("pre", {
      ref: preRef,
      className: "wf-code-hl",
      "aria-hidden": true,
      dangerouslySetInnerHTML: { __html: `${highlightCode(tab.content ?? "", tab.path)}
` }
    }),
    import_react2.default.createElement("textarea", {
      ref: areaRef,
      className: "wf-code",
      value: tab.content ?? "",
      spellCheck: false,
      readOnly: locked,
      title: locked ? "\u667A\u80FD\u4F53\u751F\u6210\u4E2D\uFF0C\u753B\u677F\u4E3A\u53EA\u8BFB" : "Ctrl+S \u4FDD\u5B58",
      onScroll: syncScroll,
      onKeyDown: locked ? void 0 : saveActiveFromKeyboard,
      onChange: locked ? void 0 : (event) => {
        const content = event.target.value;
        state.tabs = state.tabs.map((item) => item.path === tab.path && item.root === tab.root ? { ...item, content } : item);
        notify();
      }
    })
  );
}
function Editor() {
  const current = useStore();
  const active = current.tabs.find((tab) => tab.path === current.activePath);
  if (!current.tabs.length) return null;
  const light = current.theme === "light";
  const followHarness = current.themeMode === "system";
  const themeClass = followHarness ? "" : light ? " is-light" : " is-dark";
  return import_react2.default.createElement(
    "aside",
    {
      className: `wf-editor${themeClass}`,
      "aria-label": "\u5DE5\u4F5C\u533A\u7F16\u8F91\u5668"
    },
    import_react2.default.createElement(
      "div",
      { className: "wf-tabs" },
      current.tabs.map((tab) => {
        const dirty = tab.content !== tab.saved;
        return import_react2.default.createElement(
          "div",
          {
            key: `${tab.root}:${tab.path}`,
            className: `wf-tab${tab.path === current.activePath ? " is-active" : ""}${dirty ? " is-dirty" : ""}`
          },
          import_react2.default.createElement("span", { className: `wf-dirty${dirty ? " is-on" : ""}`, title: dirty ? "\u672A\u4FDD\u5B58" : "" }),
          fileGlyph(tab.name),
          import_react2.default.createElement("button", { type: "button", className: "wf-tab-title", title: tab.path, onClick: () => {
            state.activePath = tab.path;
            notify();
          } }, tab.name),
          import_react2.default.createElement("button", { type: "button", className: "wf-tab-close", title: "\u5173\u95ED", onClick: (event) => {
            event.stopPropagation();
            closeTab(tab);
          } }, uiIcon("close"))
        );
      }),
      import_react2.default.createElement(
        "div",
        { className: "wf-editor-actions" },
        current.agentRunning ? import_react2.default.createElement("span", { className: "wf-readonly-chip", title: "\u667A\u80FD\u4F53\u751F\u6210\u4E2D\uFF0C\u753B\u677F\u4E3A\u53EA\u8BFB" }, "\u53EA\u8BFB") : null,
        import_react2.default.createElement("button", {
          type: "button",
          className: `wf-follow-btn${followHarness ? " is-on" : ""}`,
          title: "\u8DDF\u968F Harness \u6D45\u8272 / \u6DF1\u8272",
          onClick: () => applyTheme("system")
        }, uiIcon("display"), "\u8DDF\u968FHarness"),
        import_react2.default.createElement("button", {
          type: "button",
          className: `wf-icon-btn${!followHarness && !light ? " is-on" : ""}`,
          title: "\u6DF1\u8272",
          onClick: () => applyTheme("dark")
        }, uiIcon("moon")),
        import_react2.default.createElement("button", {
          type: "button",
          className: `wf-icon-btn${!followHarness && light ? " is-on" : ""}`,
          title: "\u6D45\u8272",
          onClick: () => applyTheme("light")
        }, uiIcon("sun")),
        active ? import_react2.default.createElement("button", {
          type: "button",
          className: `wf-icon-btn${active.content !== active.saved ? " is-on" : ""}`,
          title: current.agentRunning ? "\u667A\u80FD\u4F53\u751F\u6210\u4E2D\uFF0C\u6682\u4E0D\u80FD\u4FDD\u5B58" : "\u4FDD\u5B58 (Ctrl+S)",
          disabled: current.agentRunning,
          onClick: () => saveTab(active).catch((reason) => window.alert(reason instanceof Error ? reason.message : "\u4FDD\u5B58\u5931\u8D25"))
        }, uiIcon("save")) : null,
        active ? import_react2.default.createElement("button", {
          type: "button",
          className: "wf-icon-btn",
          title: "\u5728\u7CFB\u7EDF\u9ED8\u8BA4\u8F6F\u4EF6\u4E2D\u6253\u5F00",
          onClick: () => openInSystem(active).catch((reason) => window.alert(reason instanceof Error ? reason.message : "\u65E0\u6CD5\u8C03\u7528\u7CFB\u7EDF\u6253\u5F00"))
        }, uiIcon("external")) : null,
        import_react2.default.createElement("button", {
          type: "button",
          className: "wf-icon-btn",
          title: "\u6298\u53E0\u753B\u677F",
          onClick: collapseEditor
        }, uiIcon("collapse"))
      )
    ),
    active ? import_react2.default.createElement(CodeEditor, { tab: active, key: `${active.root}:${active.path}` }) : null
  );
}
function TerminalPanel() {
  const current = useStore();
  const [status, setStatus] = (0, import_react2.useState)({ connected: false, cwd: "", shell: "" });
  const [command, setCommand] = (0, import_react2.useState)("");
  const [log, setLog] = (0, import_react2.useState)("\u6B63\u5728\u8FDE\u63A5\u5DE5\u4F5C\u533A\u7EC8\u7AEF\u2026");
  const [busy, setBusy] = (0, import_react2.useState)(false);
  (0, import_react2.useEffect)(() => {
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
  return import_react2.default.createElement(
    "div",
    { className: "wf-terminal" },
    import_react2.default.createElement(
      "div",
      { className: "wf-toolbar" },
      import_react2.default.createElement("span", { className: `wf-hub-dot${status.connected ? " is-on" : ""}` }),
      import_react2.default.createElement("span", { className: "wf-toolbar-title" }, "\u7EC8\u7AEF"),
      import_react2.default.createElement("button", { type: "button", className: "wf-icon-btn", title: "\u5173\u95ED", onClick: closePanel }, uiIcon("close"))
    ),
    import_react2.default.createElement("pre", { className: "wf-terminal-log" }, log),
    import_react2.default.createElement("input", {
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
  const treeRef = (0, import_react2.useRef)(null);
  const editorRef = (0, import_react2.useRef)(null);
  const filesOpen = current.panel === "files";
  const terminalOpen = current.panel === "terminal";
  const showTree = (filesOpen || terminalOpen || current.closing) && !current.sidebarCollapsed;
  const editorOpen = current.tabs.length > 0 && !current.editorCollapsed;
  const editorHidden = current.tabs.length > 0 && current.editorCollapsed;
  const followHarness = current.themeMode === "system";
  const themeClass = followHarness ? "" : current.theme === "light" ? " is-light" : " is-dark";
  (0, import_react2.useEffect)(() => {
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
  (0, import_react2.useLayoutEffect)(() => {
    const sync = () => {
      const overlay2 = document.querySelector("[data-shell-overlay]");
      const frame2 = overlay2?.parentElement;
      if (!frame2) return;
      const region = frame2.querySelector('[class*="_regionArea"]');
      const center = frame2.querySelector('[class*="_centerCol"]') || frame2.children[1];
      const regionWidth = region?.getBoundingClientRect().width ?? 0;
      const collapsed = frame2.hasAttribute("data-sidebar-collapsed") || regionWidth < 88;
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
      const width = Math.round(Math.min(frameRect.width * 0.46, 760));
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
      const center = nextFrame?.querySelector('[class*="_centerCol"]') || nextFrame?.children[1];
      if (center) center.style.marginRight = "";
    };
  }, [showTree, filesOpen, terminalOpen, editorOpen, editorHidden, current.closing, current.sidebarCollapsed]);
  if (!showTree && !editorOpen && !editorHidden) return null;
  return import_react2.default.createElement(
    import_react2.default.Fragment,
    null,
    showTree ? import_react2.default.createElement("div", {
      ref: treeRef,
      className: `wf-tree-slot${current.closing ? " is-closing" : ""}`
    }, filesOpen || current.closing && current.panel !== "terminal" ? import_react2.default.createElement(FileTree) : import_react2.default.createElement(TerminalPanel)) : null,
    editorOpen ? import_react2.default.createElement("div", {
      ref: editorRef,
      className: `wf-editor-slot${themeClass}`
    }, import_react2.default.createElement(Editor)) : null,
    editorHidden ? import_react2.default.createElement("button", {
      type: "button",
      className: `wf-editor-restore${themeClass}`,
      title: "\u5C55\u5F00\u753B\u677F",
      onClick: expandEditor
    }, uiIcon("expand"), import_react2.default.createElement("span", null, "\u5C55\u5F00\u753B\u677F")) : null
  );
}

// src/client/plugin.ts
var FILE_ICON = '<svg viewBox="0 0 24 24"><path d="M4 5.5h6l2 2H20v11H4z"/><path d="M4 7.5h16"/></svg>';
function sessionsOf(ctx) {
  return ctx.get?.("sessions") ?? workspacesOf(ctx)?.sessions ?? ctx.sessions;
}
function isAgentRunning(ctx) {
  const list = sessionsOf(ctx)?.list?.getSnapshot?.();
  const rows = list?.byId ? Object.values(list.byId) : [];
  if (rows.some((row) => row?.running)) return true;
  const current = list?.current && list.byId?.[list.current];
  return Boolean(current?.running);
}
function workspacesOf(ctx) {
  return ctx.get?.("workspaces") ?? ctx.workspaces;
}
function workspacePath(row, ctx) {
  const title = row.querySelector('[class*="_title"]')?.textContent?.trim();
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
  const rows = document.querySelectorAll('[class*="_projectRow"][role="treeitem"]');
  for (const row of rows) {
    const actions = row.querySelector('[class*="_rowActions"]');
    if (!actions) continue;
    let host = row.querySelector("[data-workspace-files-row]");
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
    filesButton.onclick = (event) => {
      event.preventDefault();
      event.stopPropagation();
      openFiles(workspacePath(row, ctx));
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
  return import_react3.default.createElement(FileSettingsPage, {
    onBack: null,
    onChange: (next) => applyTheme(next.theme)
  });
}
var name = "workspace-files-client";
var inject = ["slots"];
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
}
var plugin_default = { name, inject, apply };
return module.exports; } });
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL2NsaWVudC9wbHVnaW4udHMiLCAic3JjL2NsaWVudC9kZXNpZ24tc3lzdGVtLnRzIiwgInNyYy9jbGllbnQvc2V0aS92cy1zZXRpLWljb24tdGhlbWUuanNvbiIsICJzcmMvY2xpZW50L2ZpbGUtaWNvbnMudHMiLCAic3JjL2NsaWVudC9wcmVmcy50cyIsICJzcmMvY2xpZW50L3NldHRpbmdzLXBhZ2UudHMiLCAic3JjL2NsaWVudC92aWV3cy50cyIsICJzcmMvY2xpZW50L2hpZ2hsaWdodC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLyoqXG4gKiBcdTVERTVcdTRGNUNcdTUzM0FcdTY1ODdcdTRFRjZcdTU5MzlcdTg4NENcdUZGMUFcdTU3MjhcdTMwMENcdTY1QjBcdTRGMUFcdThCRERcdTMwMERcdTYzMDlcdTk0QUVcdTVERTZcdTRGQTdcdTY1M0VcdTMwMENcdTYyNTNcdTVGMDBcdTY1ODdcdTRFRjZcdTMwMERcdTMwMDJcbiAqIFx1NjJFNlx1NjIyQVx1NEVBN1x1NzI2OVx1OERFRlx1NUY4NFx1NzY4NFx1N0NGQlx1N0VERlx1NjI1M1x1NUYwMFx1RkYwQ1x1NTNFRlx1NjUzOVx1NEUzQVx1NTcyOFx1NzUzQlx1Njc3Rlx1NEUyRFx1NjI1M1x1NUYwMFx1MzAwMlxuICovXG4vLyBAdHMtbm9jaGVja1xuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuaW1wb3J0IHR5cGUgeyBDb250ZXh0IH0gZnJvbSAnQGRlZXBzZWVrLWFpL2NvcmRpcydcbmltcG9ydCB7IFdPUktTUEFDRV9GSUxFU19DU1MgfSBmcm9tICcuL2Rlc2lnbi1zeXN0ZW0nXG5pbXBvcnQgeyBzZXRpRm9udEZhY2VDc3MgfSBmcm9tICcuL2ZpbGUtaWNvbnMnXG5pbXBvcnQgeyBnZXRQcmVmcyB9IGZyb20gJy4vcHJlZnMnXG5pbXBvcnQgeyBGaWxlU2V0dGluZ3NQYWdlIH0gZnJvbSAnLi9zZXR0aW5ncy1wYWdlJ1xuaW1wb3J0IHsgYXBwbHlUaGVtZSwgSWRlTGF5ZXIsIG9wZW5BYnNvbHV0ZUluQ2FudmFzLCBvcGVuRmlsZXMsIHNhdmVBY3RpdmVGcm9tS2V5Ym9hcmQsIHNldEFnZW50UnVubmluZywgc3RhdGUgfSBmcm9tICcuL3ZpZXdzJ1xuXG5jb25zdCBGSUxFX0lDT04gPSAnPHN2ZyB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHBhdGggZD1cIk00IDUuNWg2bDIgMkgyMHYxMUg0elwiLz48cGF0aCBkPVwiTTQgNy41aDE2XCIvPjwvc3ZnPidcblxuZnVuY3Rpb24gc2Vzc2lvbnNPZihjdHgpIHtcbiAgcmV0dXJuIGN0eC5nZXQ/Lignc2Vzc2lvbnMnKSA/PyB3b3Jrc3BhY2VzT2YoY3R4KT8uc2Vzc2lvbnMgPz8gY3R4LnNlc3Npb25zXG59XG5cbmZ1bmN0aW9uIGlzQWdlbnRSdW5uaW5nKGN0eCkge1xuICBjb25zdCBsaXN0ID0gc2Vzc2lvbnNPZihjdHgpPy5saXN0Py5nZXRTbmFwc2hvdD8uKClcbiAgY29uc3Qgcm93cyA9IGxpc3Q/LmJ5SWQgPyBPYmplY3QudmFsdWVzKGxpc3QuYnlJZCkgOiBbXVxuICBpZiAocm93cy5zb21lKChyb3cpID0+IHJvdz8ucnVubmluZykpIHJldHVybiB0cnVlXG4gIGNvbnN0IGN1cnJlbnQgPSBsaXN0Py5jdXJyZW50ICYmIGxpc3QuYnlJZD8uW2xpc3QuY3VycmVudF1cbiAgcmV0dXJuIEJvb2xlYW4oY3VycmVudD8ucnVubmluZylcbn1cblxuZnVuY3Rpb24gd29ya3NwYWNlc09mKGN0eCkge1xuICByZXR1cm4gY3R4LmdldD8uKCd3b3Jrc3BhY2VzJykgPz8gY3R4LndvcmtzcGFjZXNcbn1cblxuZnVuY3Rpb24gd29ya3NwYWNlUGF0aChyb3csIGN0eCkge1xuICBjb25zdCB0aXRsZSA9IHJvdy5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwiX3RpdGxlXCJdJyk/LnRleHRDb250ZW50Py50cmltKClcbiAgY29uc3QgaXRlbXMgPSB3b3Jrc3BhY2VzT2YoY3R4KT8ubGlzdD8uZ2V0U25hcHNob3Q/LigpPy5pdGVtcyA/PyBbXVxuICBpZiAodGl0bGUgJiYgaXRlbXMubGVuZ3RoKSB7XG4gICAgY29uc3QgZXhhY3QgPSBpdGVtcy5maW5kKChpdGVtKSA9PiBpdGVtLnRpdGxlID09PSB0aXRsZSlcbiAgICBpZiAoZXhhY3Q/LnBhdGgpIHJldHVybiBleGFjdC5wYXRoXG4gICAgY29uc3QgYnlCYXNlID0gaXRlbXMuZmluZCgoaXRlbSkgPT4ge1xuICAgICAgY29uc3QgYmFzZSA9IFN0cmluZyhpdGVtLnBhdGggfHwgJycpLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5zcGxpdCgnLycpLmZpbHRlcihCb29sZWFuKS5wb3AoKVxuICAgICAgcmV0dXJuIGJhc2UgPT09IHRpdGxlXG4gICAgfSlcbiAgICBpZiAoYnlCYXNlPy5wYXRoKSByZXR1cm4gYnlCYXNlLnBhdGhcbiAgfVxuICBjb25zdCBzZXNzaW9ucyA9IHdvcmtzcGFjZXNPZihjdHgpPy5zZXNzaW9ucz8ubGlzdD8uZ2V0U25hcHNob3Q/LigpXG4gIGNvbnN0IGN1cnJlbnQgPSBzZXNzaW9ucz8uY3VycmVudFxuICBjb25zdCBjd2QgPSBjdXJyZW50ICYmIHNlc3Npb25zPy5ieUlkPy5bY3VycmVudF0/LmN3ZFxuICBpZiAoY3dkKSByZXR1cm4gY3dkXG4gIHJldHVybiBpdGVtc1swXT8ucGF0aCB8fCAnJ1xufVxuXG5mdW5jdGlvbiBtYWtlRmlsZXNCdXR0b24oKSB7XG4gIGNvbnN0IGJ1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpXG4gIGJ1dHRvbi50eXBlID0gJ2J1dHRvbidcbiAgYnV0dG9uLmNsYXNzTmFtZSA9ICd3Zi1yb3ctYWN0aW9uJ1xuICBidXR0b24udGl0bGUgPSAnXHU2MjUzXHU1RjAwXHU2NTg3XHU0RUY2J1xuICBidXR0b24uc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgJ1x1NjI1M1x1NUYwMFx1NjU4N1x1NEVGNicpXG4gIGJ1dHRvbi5kYXRhc2V0LndvcmtzcGFjZUZpbGVzQWN0aW9uID0gJ2ZpbGVzJ1xuICBidXR0b24uaW5uZXJIVE1MID0gRklMRV9JQ09OXG4gIHJldHVybiBidXR0b25cbn1cblxuZnVuY3Rpb24gaW5qZWN0Um93QWN0aW9ucyhjdHgpIHtcbiAgY29uc3Qgcm93cyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tjbGFzcyo9XCJfcHJvamVjdFJvd1wiXVtyb2xlPVwidHJlZWl0ZW1cIl0nKVxuICBmb3IgKGNvbnN0IHJvdyBvZiByb3dzKSB7XG4gICAgY29uc3QgYWN0aW9ucyA9IHJvdy5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwiX3Jvd0FjdGlvbnNcIl0nKVxuICAgIGlmICghYWN0aW9ucykgY29udGludWVcbiAgICBsZXQgaG9zdCA9IHJvdy5xdWVyeVNlbGVjdG9yKCdbZGF0YS13b3Jrc3BhY2UtZmlsZXMtcm93XScpXG4gICAgaWYgKCFob3N0KSB7XG4gICAgICBob3N0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpXG4gICAgICBob3N0LmRhdGFzZXQud29ya3NwYWNlRmlsZXNSb3cgPSAnMSdcbiAgICAgIGhvc3Quc3R5bGUuZGlzcGxheSA9ICdpbmxpbmUtZmxleCdcbiAgICAgIGNvbnN0IGJ1dHRvbiA9IG1ha2VGaWxlc0J1dHRvbigpXG4gICAgICBjb25zdCBzYW1wbGUgPSBhY3Rpb25zLnF1ZXJ5U2VsZWN0b3IoJ2J1dHRvbicpXG4gICAgICBpZiAoc2FtcGxlPy5jbGFzc05hbWUpIGJ1dHRvbi5jbGFzc05hbWUgPSBgJHtzYW1wbGUuY2xhc3NOYW1lfSB3Zi1yb3ctYWN0aW9uYFxuICAgICAgaG9zdC5hcHBlbmQoYnV0dG9uKVxuICAgICAgYWN0aW9ucy5pbnNlcnRCZWZvcmUoaG9zdCwgYWN0aW9ucy5maXJzdENoaWxkKVxuICAgIH1cbiAgICBjb25zdCBmaWxlc0J1dHRvbiA9IGhvc3QucXVlcnlTZWxlY3RvcignW2RhdGEtd29ya3NwYWNlLWZpbGVzLWFjdGlvbj1cImZpbGVzXCJdJylcbiAgICBmaWxlc0J1dHRvbi5jbGFzc0xpc3QudG9nZ2xlKCdpcy1hY3RpdmUnLCBzdGF0ZS5wYW5lbCA9PT0gJ2ZpbGVzJyAmJiAhc3RhdGUuY2xvc2luZylcbiAgICBmaWxlc0J1dHRvbi5vbmNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKVxuICAgICAgb3BlbkZpbGVzKHdvcmtzcGFjZVBhdGgocm93LCBjdHgpKVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBhc3NpZ25Gbih0YXJnZXQsIGtleSwgdmFsdWUpIHtcbiAgdHJ5IHtcbiAgICB0YXJnZXRba2V5XSA9IHZhbHVlXG4gICAgaWYgKHRhcmdldFtrZXldID09PSB2YWx1ZSkgcmV0dXJuIHRydWVcbiAgfSBjYXRjaCB7IC8qIGZyb3plbiAqLyB9XG4gIHRyeSB7XG4gICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KHRhcmdldCwga2V5LCB7IGNvbmZpZ3VyYWJsZTogdHJ1ZSwgd3JpdGFibGU6IHRydWUsIHZhbHVlIH0pXG4gICAgcmV0dXJuIHRhcmdldFtrZXldID09PSB2YWx1ZVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxufVxuXG5mdW5jdGlvbiBpbnRlcmNlcHRPcGVuKHBhdGgsIHdvcmtzcGFjZXMpIHtcbiAgcmV0dXJuIG9wZW5BYnNvbHV0ZUluQ2FudmFzKHBhdGgsIHdvcmtzcGFjZXMpXG59XG5cbmZ1bmN0aW9uIHBhdGNoT3BlblBhdGgoY3R4KSB7XG4gIGNvbnN0IHdvcmtzcGFjZXMgPSB3b3Jrc3BhY2VzT2YoY3R4KVxuICBpZiAoIXdvcmtzcGFjZXMpIHJldHVybiBmYWxzZVxuICBsZXQgb2sgPSBmYWxzZVxuXG4gIGlmICh0eXBlb2Ygd29ya3NwYWNlcy5vcGVuUGF0aCA9PT0gJ2Z1bmN0aW9uJyAmJiAhd29ya3NwYWNlcy5vcGVuUGF0aC5fX3dmUGF0Y2hlZCkge1xuICAgIGNvbnN0IG9yaWdpbmFsID0gd29ya3NwYWNlcy5vcGVuUGF0aC5iaW5kKHdvcmtzcGFjZXMpXG4gICAgY29uc3QgcGF0Y2hlZCA9IGFzeW5jIChwYXRoLCAuLi5yZXN0KSA9PiB7XG4gICAgICBpZiAoZ2V0UHJlZnMoKS5vcGVuV2l0aCA9PT0gJ2NhbnZhcycpIHtcbiAgICAgICAgYXdhaXQgaW50ZXJjZXB0T3BlbihwYXRoLCB3b3Jrc3BhY2VzKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICAgIHJldHVybiBvcmlnaW5hbChwYXRoLCAuLi5yZXN0KVxuICAgIH1cbiAgICBwYXRjaGVkLl9fd2ZQYXRjaGVkID0gdHJ1ZVxuICAgIG9rID0gYXNzaWduRm4od29ya3NwYWNlcywgJ29wZW5QYXRoJywgcGF0Y2hlZCkgfHwgb2tcbiAgfVxuXG4gIGNvbnN0IHByb3RvID0gT2JqZWN0LmdldFByb3RvdHlwZU9mKHdvcmtzcGFjZXMpXG4gIGlmIChwcm90byAmJiBwcm90byAhPT0gT2JqZWN0LnByb3RvdHlwZSAmJiB0eXBlb2YgcHJvdG8ub3BlblBhdGggPT09ICdmdW5jdGlvbicgJiYgIXByb3RvLm9wZW5QYXRoLl9fd2ZQYXRjaGVkKSB7XG4gICAgY29uc3Qgb3JpZ2luYWwgPSBwcm90by5vcGVuUGF0aFxuICAgIGNvbnN0IHBhdGNoZWQgPSBhc3luYyBmdW5jdGlvbihwYXRoLCAuLi5yZXN0KSB7XG4gICAgICBpZiAoZ2V0UHJlZnMoKS5vcGVuV2l0aCA9PT0gJ2NhbnZhcycpIHtcbiAgICAgICAgYXdhaXQgaW50ZXJjZXB0T3BlbihwYXRoLCB0aGlzKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICAgIHJldHVybiBvcmlnaW5hbC5hcHBseSh0aGlzLCBbcGF0aCwgLi4ucmVzdF0pXG4gICAgfVxuICAgIHBhdGNoZWQuX193ZlBhdGNoZWQgPSB0cnVlXG4gICAgb2sgPSBhc3NpZ25Gbihwcm90bywgJ29wZW5QYXRoJywgcGF0Y2hlZCkgfHwgb2tcbiAgfVxuXG4gIGNvbnN0IGhvc3RBcGkgPSB3b3Jrc3BhY2VzLmFwaT8uaG9zdFxuICBpZiAoaG9zdEFwaSAmJiB0eXBlb2YgaG9zdEFwaS5vcGVuUGF0aCA9PT0gJ2Z1bmN0aW9uJyAmJiAhaG9zdEFwaS5vcGVuUGF0aC5fX3dmUGF0Y2hlZCkge1xuICAgIGNvbnN0IG9yaWdpbmFsID0gaG9zdEFwaS5vcGVuUGF0aC5iaW5kKGhvc3RBcGkpXG4gICAgY29uc3QgcGF0Y2hlZCA9IGFzeW5jIChwYXlsb2FkLCAuLi5yZXN0KSA9PiB7XG4gICAgICBjb25zdCBwYXRoID0gdHlwZW9mIHBheWxvYWQgPT09ICdzdHJpbmcnID8gcGF5bG9hZCA6IHBheWxvYWQ/LnBhdGhcbiAgICAgIGlmIChnZXRQcmVmcygpLm9wZW5XaXRoID09PSAnY2FudmFzJyAmJiBwYXRoKSB7XG4gICAgICAgIGF3YWl0IGludGVyY2VwdE9wZW4ocGF0aCwgd29ya3NwYWNlcylcbiAgICAgICAgcmV0dXJuIHsgcmVzdWx0OiB7IG9rOiB0cnVlLCB2YWx1ZToge30gfSB9XG4gICAgICB9XG4gICAgICByZXR1cm4gb3JpZ2luYWwocGF5bG9hZCwgLi4ucmVzdClcbiAgICB9XG4gICAgcGF0Y2hlZC5fX3dmUGF0Y2hlZCA9IHRydWVcbiAgICBvayA9IGFzc2lnbkZuKGhvc3RBcGksICdvcGVuUGF0aCcsIHBhdGNoZWQpIHx8IG9rXG4gIH1cblxuICByZXR1cm4gb2sgfHwgd29ya3NwYWNlcy5vcGVuUGF0aD8uX193ZlBhdGNoZWQgfHwgd29ya3NwYWNlcy5hcGk/Lmhvc3Q/Lm9wZW5QYXRoPy5fX3dmUGF0Y2hlZFxufVxuXG5mdW5jdGlvbiBTZXR0aW5nc1NlY3Rpb24oKSB7XG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KEZpbGVTZXR0aW5nc1BhZ2UsIHtcbiAgICBvbkJhY2s6IG51bGwsXG4gICAgb25DaGFuZ2U6IChuZXh0KSA9PiBhcHBseVRoZW1lKG5leHQudGhlbWUpLFxuICB9KVxufVxuXG5leHBvcnQgY29uc3QgbmFtZSA9ICd3b3Jrc3BhY2UtZmlsZXMtY2xpZW50J1xuZXhwb3J0IGNvbnN0IGluamVjdCA9IFsnc2xvdHMnXVxuXG5leHBvcnQgZnVuY3Rpb24gYXBwbHkoY3R4OiBDb250ZXh0KSB7XG4gIGN0eC5lZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHN0eWxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3R5bGUnKVxuICAgIHN0eWxlLmRhdGFzZXQucGx1Z2luID0gJ3dvcmtzcGFjZS1maWxlcydcbiAgICBzdHlsZS50ZXh0Q29udGVudCA9IGAke3NldGlGb250RmFjZUNzcygpfVxcbiR7V09SS1NQQUNFX0ZJTEVTX0NTU31gXG4gICAgZG9jdW1lbnQuaGVhZC5hcHBlbmRDaGlsZChzdHlsZSlcbiAgICByZXR1cm4gKCkgPT4gc3R5bGUucmVtb3ZlKClcbiAgfSlcbiAgY3R4LmVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3Qgb3B0cyA9IHsgY2FwdHVyZTogdHJ1ZSB9XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBzYXZlQWN0aXZlRnJvbUtleWJvYXJkLCBvcHRzKVxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBzYXZlQWN0aXZlRnJvbUtleWJvYXJkLCBvcHRzKVxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHNhdmVBY3RpdmVGcm9tS2V5Ym9hcmQsIG9wdHMpXG4gICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgc2F2ZUFjdGl2ZUZyb21LZXlib2FyZCwgb3B0cylcbiAgICB9XG4gIH0pXG4gIGN0eC5lZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHN5bmMgPSAoKSA9PiBpbmplY3RSb3dBY3Rpb25zKGN0eClcbiAgICBjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKHN5bmMpXG4gICAgb2JzZXJ2ZXIub2JzZXJ2ZShkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQsIHsgY2hpbGRMaXN0OiB0cnVlLCBzdWJ0cmVlOiB0cnVlIH0pXG4gICAgc3RhdGUubGlzdGVuZXJzLmFkZChzeW5jKVxuICAgIGNvbnN0IG9mZldvcmtzcGFjZXMgPSB3b3Jrc3BhY2VzT2YoY3R4KT8ubGlzdD8uc3Vic2NyaWJlPy4oc3luYylcbiAgICBzeW5jKClcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgb2JzZXJ2ZXIuZGlzY29ubmVjdCgpXG4gICAgICBzdGF0ZS5saXN0ZW5lcnMuZGVsZXRlKHN5bmMpXG4gICAgICBvZmZXb3Jrc3BhY2VzPy4oKVxuICAgIH1cbiAgfSlcbiAgY3R4LmVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3Qgc3luYyA9ICgpID0+IHNldEFnZW50UnVubmluZyhpc0FnZW50UnVubmluZyhjdHgpKVxuICAgIGNvbnN0IG9ic2VydmVyID0gbmV3IE11dGF0aW9uT2JzZXJ2ZXIoc3luYylcbiAgICBvYnNlcnZlci5vYnNlcnZlKGRvY3VtZW50LmRvY3VtZW50RWxlbWVudCwgeyBjaGlsZExpc3Q6IHRydWUsIHN1YnRyZWU6IHRydWUgfSlcbiAgICBjb25zdCBvZmZTZXNzaW9ucyA9IHNlc3Npb25zT2YoY3R4KT8ubGlzdD8uc3Vic2NyaWJlPy4oc3luYylcbiAgICBjb25zdCB0aW1lciA9IHdpbmRvdy5zZXRJbnRlcnZhbChzeW5jLCA0MDApXG4gICAgc3luYygpXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIG9ic2VydmVyLmRpc2Nvbm5lY3QoKVxuICAgICAgb2ZmU2Vzc2lvbnM/LigpXG4gICAgICB3aW5kb3cuY2xlYXJJbnRlcnZhbCh0aW1lcilcbiAgICB9XG4gIH0pXG4gIGN0eC5lZmZlY3QoKCkgPT4ge1xuICAgIHBhdGNoT3BlblBhdGgoY3R4KVxuICAgIGNvbnN0IHN0YXJ0ZWQgPSBEYXRlLm5vdygpXG4gICAgY29uc3QgdGltZXIgPSB3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgICAgaWYgKHBhdGNoT3BlblBhdGgoY3R4KSB8fCBEYXRlLm5vdygpIC0gc3RhcnRlZCA+IDIwMDAwKSB3aW5kb3cuY2xlYXJJbnRlcnZhbCh0aW1lcilcbiAgICB9LCAzMDApXG4gICAgcmV0dXJuICgpID0+IHdpbmRvdy5jbGVhckludGVydmFsKHRpbWVyKVxuICB9KVxuICBjdHguc2xvdHMuaW5qZWN0KCdzZXR0aW5ncy5zZWN0aW9uJywgKCkgPT4gY3R4LnNsb3RzLnJlZ2lzdGVyKFxuICAgIHsgbmFtZTogJ3NldHRpbmdzLnNlY3Rpb24nLCBpZDogJ3dvcmtzcGFjZS1maWxlcy1zZXR0aW5ncycsIG9yZGVyOiA0MCwgbGFiZWw6ICdcdTY1ODdcdTRFRjZcdTY4MTFcdThCQkVcdTdGNkUnIH0sXG4gICAgU2V0dGluZ3NTZWN0aW9uLFxuICApKVxuICBjdHguc2xvdHMuaW5qZWN0KCdzaGVsbC5vdmVybGF5JywgKCkgPT4gY3R4LnNsb3RzLnJlZ2lzdGVyKFxuICAgIHsgbmFtZTogJ3NoZWxsLm92ZXJsYXknLCBpZDogJ3dvcmtzcGFjZS1maWxlcy1pZGUnLCBvcmRlcjogOTAgfSxcbiAgICBJZGVMYXllcixcbiAgKSlcbn1cblxuZXhwb3J0IGRlZmF1bHQgeyBuYW1lLCBpbmplY3QsIGFwcGx5IH1cbiIsICJleHBvcnQgY29uc3QgV09SS1NQQUNFX0ZJTEVTX0NTUyA9IGBcbiAgLndmLXJvdy1hY3Rpb24ge1xuICAgIGRpc3BsYXk6IGlubGluZS1mbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICB3aWR0aDogMjhweDsgaGVpZ2h0OiAyOHB4OyBwYWRkaW5nOiAwOyBib3JkZXI6IG5vbmU7IGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IGJhY2tncm91bmQ6IHRyYW5zcGFyZW50OyBjdXJzb3I6IHBvaW50ZXI7IGZsZXg6IG5vbmU7XG4gIH1cbiAgLndmLXJvdy1hY3Rpb246aG92ZXIsIC53Zi1yb3ctYWN0aW9uLmlzLWFjdGl2ZSB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3Zlcik7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7IH1cbiAgLndmLXJvdy1hY3Rpb24gc3ZnIHsgd2lkdGg6IDE2cHg7IGhlaWdodDogMTZweDsgc3Ryb2tlOiBjdXJyZW50Q29sb3I7IGZpbGw6IG5vbmU7IHN0cm9rZS13aWR0aDogMS44OyBzdHJva2UtbGluZWNhcDogcm91bmQ7IHN0cm9rZS1saW5lam9pbjogcm91bmQ7IHBvaW50ZXItZXZlbnRzOiBub25lOyB9XG4gIC53Zi10cmVlLXNsb3QsIC53Zi1lZGl0b3Itc2xvdCB7XG4gICAgcG9zaXRpb246IGFic29sdXRlOyB6LWluZGV4OiAyMTsgZGlzcGxheTogbm9uZTsgcG9pbnRlci1ldmVudHM6IGF1dG87IG92ZXJmbG93OiBoaWRkZW47XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgYmFja2dyb3VuZDogdmFyKC0tZHN3LXNwZWNpZmljLXNpZGViYXItZmlsbCk7XG4gIH1cbiAgLndmLXRyZWUtc2xvdCB7IGFuaW1hdGlvbjogd2YtdHJlZS1pbiAwLjJzIGVhc2U7IH1cbiAgLndmLXRyZWUtc2xvdC5pcy1jbG9zaW5nIHsgYW5pbWF0aW9uOiB3Zi10cmVlLW91dCAwLjJzIGVhc2UgZm9yd2FyZHM7IH1cbiAgQGtleWZyYW1lcyB3Zi10cmVlLWluIHtcbiAgICBmcm9tIHsgb3BhY2l0eTogMDsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDhweCk7IH1cbiAgICB0byB7IG9wYWNpdHk6IDE7IHRyYW5zZm9ybTogbm9uZTsgfVxuICB9XG4gIEBrZXlmcmFtZXMgd2YtdHJlZS1vdXQge1xuICAgIGZyb20geyBvcGFjaXR5OiAxOyB0cmFuc2Zvcm06IG5vbmU7IH1cbiAgICB0byB7IG9wYWNpdHk6IDA7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSg4cHgpOyB9XG4gIH1cbiAgLndmLWVkaXRvci1zbG90IHsgdG9wOiAwOyByaWdodDogMDsgYm90dG9tOiAwOyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSk7IGJvcmRlci1sZWZ0OiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMik7IH1cbiAgLndmLWVkaXRvci1zbG90LmlzLWxpZ2h0IHsgYmFja2dyb3VuZDogI2ZmZmZmZjsgY29sb3I6ICMxZTFlMWU7IGJvcmRlci1sZWZ0LWNvbG9yOiAjZTVlNWU1OyB9XG4gIC53Zi1lZGl0b3Itc2xvdC5pcy1kYXJrLFxuICAud2YtZWRpdG9yLmlzLWRhcmssXG4gIC53Zi1lZGl0b3ItcmVzdG9yZS5pcy1kYXJrIHtcbiAgICAtLWRzdy1hbGlhcy1iZy1iYXNlOiByZ2IoNDQsIDQ0LCA0Nik7XG4gICAgLS1kc3ctYWxpYXMtYmctbGF5ZXItMTogcmdiKDM1LCAzNSwgMzYpO1xuICAgIC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnk6IHJnYigyNDksIDI1MCwgMjUxKTtcbiAgICAtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnk6IHJnYigxNjcsIDE3MiwgMTc4KTtcbiAgICAtLWRzdy1hbGlhcy1sYWJlbC10ZXJ0aWFyeTogcmdiKDEyMCwgMTI1LCAxMzMpO1xuICAgIC0tZHN3LWFsaWFzLWJvcmRlci1sMTogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA2KTtcbiAgICAtLWRzdy1hbGlhcy1ib3JkZXItbDI6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xMik7XG4gICAgLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXI6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCk7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSk7XG4gICAgYm9yZGVyLWNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwyKTtcbiAgfVxuICAud2YtZWRpdG9yLXNsb3QuaXMtZGFyayB7IGJvcmRlci1sZWZ0LWNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwyKTsgfVxuICAud2YtdHJlZSwgLndmLWVkaXRvciwgLndmLXRlcm1pbmFsLCAud2Ytc2V0dGluZ3Mge1xuICAgIGRpc3BsYXk6IGZsZXg7IGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47IHdpZHRoOiAxMDAlOyBoZWlnaHQ6IDEwMCU7IG1pbi1oZWlnaHQ6IDA7XG4gIH1cbiAgLndmLWVkaXRvciwgLndmLXRlcm1pbmFsIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpOyB9XG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgeyBiYWNrZ3JvdW5kOiAjZmZmZmZmOyBjb2xvcjogIzFlMWUxZTsgfVxuICAud2YtdG9vbGJhciB7XG4gICAgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA0cHg7IG1pbi1oZWlnaHQ6IDMycHg7IHBhZGRpbmc6IDAgNnB4IDAgMTJweDtcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMSk7IGZsZXg6IG5vbmU7XG4gIH1cbiAgLndmLXRvb2xiYXItdGl0bGUgeyBmb250LXNpemU6IDEycHg7IGZvbnQtd2VpZ2h0OiA2MDA7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgbWFyZ2luLXJpZ2h0OiBhdXRvOyB9XG4gIC53Zi1saXN0IHsgZmxleDogMTsgbWluLWhlaWdodDogMDsgb3ZlcmZsb3c6IGF1dG87IHBhZGRpbmc6IDRweCA2cHggOHB4OyB9XG4gIC53Zi1yb3cge1xuICAgIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogNnB4OyB3aWR0aDogbWF4LWNvbnRlbnQ7IG1pbi13aWR0aDogMTAwJTsgbWluLWhlaWdodDogMjhweDtcbiAgICBwYWRkaW5nOiAycHggOHB4IDJweCAwOyBib3JkZXI6IDA7IGJvcmRlci1yYWRpdXM6IDZweDsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgY3Vyc29yOiBwb2ludGVyOyB0ZXh0LWFsaWduOiBsZWZ0OyBmb250OiBpbmhlcml0OyBmb250LXNpemU6IDEzcHg7XG4gIH1cbiAgLndmLXJvdzpob3ZlciwgLndmLXJvdy5pcy1hY3RpdmUgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyB9XG4gIC53Zi1uYW1lIHsgd2hpdGUtc3BhY2U6IG5vd3JhcDsgfVxuICAud2YtdHVybiB7XG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7IHdpZHRoOiAxNHB4OyBoZWlnaHQ6IDE0cHg7IGZsZXg6IG5vbmU7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB9XG4gIC53Zi10dXJuIC53Zi1jaGV2cm9uIHsgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDAuMTVzIGVhc2U7IH1cbiAgLndmLXR1cm4uaXMtb3BlbiAud2YtY2hldnJvbiB7IHRyYW5zZm9ybTogcm90YXRlKDkwZGVnKTsgfVxuICAud2YtbXV0ZWQgeyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IGZvbnQtc2l6ZTogMTNweDsgcGFkZGluZzogOHB4OyB9XG4gIC53Zi1lcnJvciB7IG1hcmdpbjogOHB4OyBwYWRkaW5nOiAxMHB4OyBib3JkZXItcmFkaXVzOiA4cHg7IGZvbnQtc2l6ZTogMTJweDsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1zdGF0ZS1lcnJvci1wcmltYXJ5LCAjZTI3ODc4KTsgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMik7IH1cbiAgLndmLWljb24geyBkaXNwbGF5OiBpbmxpbmUtZmxleDsgd2lkdGg6IDE2cHg7IGhlaWdodDogMTZweDsgZmxleDogbm9uZTsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7IH1cbiAgLndmLXVpLWljb24gc3ZnIHsgd2lkdGg6IDE2cHg7IGhlaWdodDogMTZweDsgc3Ryb2tlOiBjdXJyZW50Q29sb3I7IGZpbGw6IG5vbmU7IHN0cm9rZS13aWR0aDogMS44OyBzdHJva2UtbGluZWNhcDogcm91bmQ7IHN0cm9rZS1saW5lam9pbjogcm91bmQ7IH1cbiAgLndmLWZpbGUtaWNvbiBzdmcgeyB3aWR0aDogMTZweDsgaGVpZ2h0OiAxNnB4OyBkaXNwbGF5OiBibG9jazsgb3ZlcmZsb3c6IHZpc2libGU7IH1cbiAgLndmLXNldGkge1xuICAgIGZvbnQtZmFtaWx5OiBcIndmLXNldGlcIiwgc2Fucy1zZXJpZjsgZm9udC1zaXplOiAyMXB4OyBsaW5lLWhlaWdodDogMTZweDtcbiAgICB3aWR0aDogMTZweDsgaGVpZ2h0OiAxNnB4OyBvdmVyZmxvdzogdmlzaWJsZTsgc3BlYWs6IG5vbmU7XG4gICAgLXdlYmtpdC1mb250LXNtb290aGluZzogYW50aWFsaWFzZWQ7XG4gIH1cbiAgLndmLWljb24tYnRuIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgd2lkdGg6IDI4cHg7IGhlaWdodDogMjhweDsgcGFkZGluZzogMDsgYm9yZGVyOiAwOyBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDsgY3Vyc29yOiBwb2ludGVyO1xuICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSAwLjEycyBlYXNlLCBiYWNrZ3JvdW5kIDAuMTJzIGVhc2UsIGNvbG9yIDAuMTJzIGVhc2U7XG4gIH1cbiAgLndmLWljb24tYnRuOmhvdmVyIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgfVxuICAud2YtaWNvbi1idG46YWN0aXZlIHsgdHJhbnNmb3JtOiBzY2FsZSgwLjk0KTsgfVxuICAud2YtaWNvbi1idG46ZGlzYWJsZWQgeyBvcGFjaXR5OiAwLjM1OyBjdXJzb3I6IGRlZmF1bHQ7IHRyYW5zZm9ybTogbm9uZTsgfVxuICAud2YtaWNvbi1idG4uaXMtb24geyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyB9XG4gIC53Zi1mb2xsb3ctYnRuIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA0cHg7IGhlaWdodDogMjhweDsgcGFkZGluZzogMCA4cHg7IG1hcmdpbi1yaWdodDogMnB4O1xuICAgIGJvcmRlcjogMDsgYm9yZGVyLXJhZGl1czogOHB4OyBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDsgY3Vyc29yOiBwb2ludGVyO1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgZm9udDogaW5oZXJpdDsgZm9udC1zaXplOiAxMnB4OyB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICB9XG4gIC53Zi1mb2xsb3ctYnRuOmhvdmVyLCAud2YtZm9sbG93LWJ0bi5pcy1vbiB7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTtcbiAgfVxuICAud2YtZm9sbG93LWJ0biAud2YtaWNvbiB7IHdpZHRoOiAxNHB4OyBoZWlnaHQ6IDE0cHg7IH1cbiAgLndmLXRhYnMge1xuICAgIG92ZXJmbG93OiBhdXRvIGhpZGRlbjsgbWluLWhlaWdodDogMzZweDsgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMSk7IGZsZXg6IG5vbmU7IHBvc2l0aW9uOiByZWxhdGl2ZTsgei1pbmRleDogMjtcbiAgfVxuICAud2YtdGFiIHsgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogNHB4OyBtaW4taGVpZ2h0OiAzMnB4OyBwYWRkaW5nOiAwIDRweCAwIDhweDsgYm9yZGVyLXJpZ2h0OiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1sMSk7IH1cbiAgLndmLXRhYi5pcy1hY3RpdmUgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyB9XG4gIC53Zi10YWItdGl0bGUgeyBtYXgtd2lkdGg6IDE2MHB4OyBvdmVyZmxvdzogaGlkZGVuOyB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpczsgd2hpdGUtc3BhY2U6IG5vd3JhcDsgY29sb3I6IGluaGVyaXQ7IGJvcmRlcjogMDsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7IGN1cnNvcjogcG9pbnRlcjsgZm9udDogaW5oZXJpdDsgfVxuICAud2YtdGFiLWNsb3NlIHsgYm9yZGVyOiAwOyBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1zZWNvbmRhcnkpOyBjdXJzb3I6IHBvaW50ZXI7IHBhZGRpbmc6IDJweDsgYm9yZGVyLXJhZGl1czogOHB4OyB9XG4gIC53Zi10YWItY2xvc2U6aG92ZXIgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnkpOyB9XG4gIC53Zi1lZGl0b3ItYWN0aW9ucyB7IG1hcmdpbi1sZWZ0OiBhdXRvOyBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZmxleDogbm9uZTsgcGFkZGluZy1yaWdodDogNHB4OyB9XG4gIC53Zi1kaXJ0eSB7IHdpZHRoOiA3cHg7IGhlaWdodDogN3B4OyBib3JkZXItcmFkaXVzOiA1MCU7IGJhY2tncm91bmQ6IHRyYW5zcGFyZW50OyBmbGV4OiBub25lOyB9XG4gIC53Zi1kaXJ0eS5pcy1vbiB7IGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1wcmltYXJ5LCAjODE4Y2Y4KTsgfVxuICAud2YtcmVhZG9ubHktY2hpcCB7XG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGhlaWdodDogMjJweDsgcGFkZGluZzogMCA4cHg7IG1hcmdpbi1yaWdodDogNnB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDZweDsgZm9udC1zaXplOiAxMXB4OyBmb250LXdlaWdodDogNjAwOyBsZXR0ZXItc3BhY2luZzogMC4wNGVtO1xuICAgIGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTtcbiAgICBmbGV4OiBub25lO1xuICB9XG4gIC53Zi1jb2RlLXdyYXAgeyBwb3NpdGlvbjogcmVsYXRpdmU7IGZsZXg6IDE7IG1pbi1oZWlnaHQ6IDA7IH1cbiAgLndmLWNvZGUtd3JhcC5pcy1yZWFkb25seSAud2YtY29kZSB7IGN1cnNvcjogZGVmYXVsdDsgfVxuICAud2YtZ3V0dGVyLCAud2YtY29kZS1obCwgLndmLWNvZGUge1xuICAgIG1hcmdpbjogMDsgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICBwYWRkaW5nOiAxNnB4IDhweDsgYm9yZGVyOiAwOyBmb250OiAxM3B4LzEuNyB1aS1tb25vc3BhY2UsIENvbnNvbGFzLCBtb25vc3BhY2U7XG4gICAgd2hpdGUtc3BhY2U6IHByZTsgdGFiLXNpemU6IDI7XG4gIH1cbiAgLndmLWd1dHRlciB7XG4gICAgcG9zaXRpb246IGFic29sdXRlOyBsZWZ0OiAwOyB0b3A6IDA7IGJvdHRvbTogMDsgd2lkdGg6IDQ4cHg7IG92ZXJmbG93OiBoaWRkZW47XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtdGVydGlhcnksICM2ZTc2ODEpO1xuICAgIGJhY2tncm91bmQ6IGluaGVyaXQ7IHBvaW50ZXItZXZlbnRzOiBub25lOyB1c2VyLXNlbGVjdDogbm9uZTtcbiAgfVxuICAud2YtY29kZS1obCwgLndmLWNvZGUge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTsgdG9wOiAwOyByaWdodDogMDsgYm90dG9tOiAwOyBsZWZ0OiA0OHB4OyBvdmVyZmxvdzogYXV0bztcbiAgfVxuICAud2YtY29kZS1obCB7XG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtcHJpbWFyeSk7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpO1xuICB9XG4gIC53Zi1jb2RlIHtcbiAgICByZXNpemU6IG5vbmU7IG91dGxpbmU6IDA7IGNvbG9yOiB0cmFuc3BhcmVudDsgY2FyZXQtY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTtcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1jb2RlLWhsIHsgYmFja2dyb3VuZDogI2ZmZmZmZjsgY29sb3I6ICMxZTFlMWU7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtY29kZSB7IGNhcmV0LWNvbG9yOiAjMWUxZTFlOyB9XG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLWd1dHRlciB7IGNvbG9yOiAjODU4NTg1OyBiYWNrZ3JvdW5kOiAjZmZmZmZmOyB9XG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLXRhYnMsIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLXRhYiB7IGJvcmRlci1jb2xvcjogI2U1ZTVlNTsgY29sb3I6ICMxZTFlMWU7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdGFiLmlzLWFjdGl2ZSB7IGJhY2tncm91bmQ6ICNmM2YzZjM7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdG9vbGJhciB7IGJvcmRlci1jb2xvcjogI2U1ZTVlNTsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10b29sYmFyLXRpdGxlLFxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1pY29uLWJ0bixcbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtZm9sbG93LWJ0bixcbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdGFiLWNsb3NlIHsgY29sb3I6ICM2MTYxNjE7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtaWNvbi1idG46aG92ZXIsXG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLWljb24tYnRuLmlzLW9uLFxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1mb2xsb3ctYnRuOmhvdmVyLFxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi1mb2xsb3ctYnRuLmlzLW9uLFxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10YWItY2xvc2U6aG92ZXIgeyBiYWNrZ3JvdW5kOiAjZjNmM2YzOyBjb2xvcjogIzFlMWUxZTsgfVxuICAud2YtdG9rLWt3IHsgY29sb3I6ICM3YWEyZjc7IH1cbiAgLndmLXRvay1zdHIgeyBjb2xvcjogIzllY2U2YTsgfVxuICAud2YtdG9rLWNtdCB7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtdGVydGlhcnksICM1NjVmODkpOyB9XG4gIC53Zi10b2stbnVtIHsgY29sb3I6ICNmZjllNjQ7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdG9rLWt3IHsgY29sb3I6ICMwMDAwZmY7IH1cbiAgLndmLWVkaXRvci5pcy1saWdodCAud2YtdG9rLXN0ciB7IGNvbG9yOiAjYTMxNTE1OyB9XG4gIC53Zi1lZGl0b3IuaXMtbGlnaHQgLndmLXRvay1jbXQgeyBjb2xvcjogIzAwODAwMDsgfVxuICAud2YtZWRpdG9yLmlzLWxpZ2h0IC53Zi10b2stbnVtIHsgY29sb3I6ICMwOTg2NTg7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1jb2RlLWhsIHsgYmFja2dyb3VuZDogcmdiKDM1LCAzNSwgMzYpOyBjb2xvcjogcmdiKDI0OSwgMjUwLCAyNTEpOyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtY29kZSB7IGNhcmV0LWNvbG9yOiByZ2IoMjQ5LCAyNTAsIDI1MSk7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1ndXR0ZXIgeyBjb2xvcjogcmdiKDEyMCwgMTI1LCAxMzMpOyBiYWNrZ3JvdW5kOiByZ2IoMzUsIDM1LCAzNik7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi10YWJzLCAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRhYiB7IGJvcmRlci1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEyKTsgY29sb3I6IHJnYigyNDksIDI1MCwgMjUxKTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRhYi5pcy1hY3RpdmUgeyBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpOyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtdG9vbGJhciB7IGJvcmRlci1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA2KTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRvb2xiYXItdGl0bGUsXG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtaWNvbi1idG4sXG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtZm9sbG93LWJ0bixcbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi10YWItY2xvc2UgeyBjb2xvcjogcmdiKDE2NywgMTcyLCAxNzgpOyB9XG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtaWNvbi1idG46aG92ZXIsXG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtaWNvbi1idG4uaXMtb24sXG4gIC53Zi1lZGl0b3IuaXMtZGFyayAud2YtZm9sbG93LWJ0bjpob3ZlcixcbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi1mb2xsb3ctYnRuLmlzLW9uLFxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRhYi1jbG9zZTpob3ZlciB7IGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCk7IGNvbG9yOiByZ2IoMjQ5LCAyNTAsIDI1MSk7IH1cbiAgLndmLWVkaXRvci5pcy1kYXJrIC53Zi10b2sta3cgeyBjb2xvcjogIzdhYTJmNzsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRvay1zdHIgeyBjb2xvcjogIzllY2U2YTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRvay1jbXQgeyBjb2xvcjogIzhiOTE5YTsgfVxuICAud2YtZWRpdG9yLmlzLWRhcmsgLndmLXRvay1udW0geyBjb2xvcjogI2ZmOWU2NDsgfVxuICAud2YtdGVybWluYWwtbG9nIHtcbiAgICBmbGV4OiAxOyBtaW4taGVpZ2h0OiAwOyBtYXJnaW46IDA7IHBhZGRpbmc6IDE2cHg7IG92ZXJmbG93OiBhdXRvOyB3aGl0ZS1zcGFjZTogcHJlLXdyYXA7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpO1xuICAgIGZvbnQ6IDEycHgvMS42IHVpLW1vbm9zcGFjZSwgQ29uc29sYXMsIG1vbm9zcGFjZTtcbiAgfVxuICAud2YtdGVybWluYWwtaW5wdXQge1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7IHdpZHRoOiAxMDAlOyBwYWRkaW5nOiA4cHggMTBweDsgYm9yZGVyOiAwO1xuICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwxKTsgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYmFzZSk7IG91dGxpbmU6IG5vbmU7IGZvbnQ6IDEycHggdWktbW9ub3NwYWNlLCBDb25zb2xhcywgbW9ub3NwYWNlO1xuICB9XG4gIC53Zi1odWItZG90IHsgd2lkdGg6IDdweDsgaGVpZ2h0OiA3cHg7IGJvcmRlci1yYWRpdXM6IDUwJTsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IH1cbiAgLndmLWh1Yi1kb3QuaXMtb24geyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtc3RhdGUtc3VjY2Vzcy1wcmltYXJ5LCAjM2VjZjhlKTsgfVxuICAud2YtZWRpdG9yLXJlc3RvcmUge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTsgdG9wOiAxMDhweDsgcmlnaHQ6IDhweDsgei1pbmRleDogMjI7IGRpc3BsYXk6IGlubGluZS1mbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDRweDtcbiAgICBtaW4taGVpZ2h0OiAzMnB4OyBwYWRkaW5nOiAwIDEwcHg7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItbDIpOyBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWJhc2UpOyBjdXJzb3I6IHBvaW50ZXI7XG4gICAgZm9udDogaW5oZXJpdDsgZm9udC1zaXplOiAxMnB4OyBwb2ludGVyLWV2ZW50czogYXV0bztcbiAgICBhbmltYXRpb246IHdmLXRyZWUtaW4gMC4ycyBlYXNlO1xuICB9XG4gIC53Zi1lZGl0b3ItcmVzdG9yZS5pcy1saWdodCB7IGNvbG9yOiAjMWUxZTFlOyBiYWNrZ3JvdW5kOiAjZmZmZmZmOyBib3JkZXItY29sb3I6ICNlNWU1ZTU7IH1cbiAgLndmLWVkaXRvci1yZXN0b3JlLmlzLWRhcmsgeyBjb2xvcjogcmdiKDI0OSwgMjUwLCAyNTEpOyBiYWNrZ3JvdW5kOiByZ2IoNDQsIDQ0LCA0Nik7IGJvcmRlci1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEyKTsgfVxuICAud2YtZWRpdG9yLXJlc3RvcmU6aG92ZXIgeyBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIpOyB9XG4gIC53Zi1lZGl0b3ItcmVzdG9yZS5pcy1saWdodDpob3ZlciB7IGJhY2tncm91bmQ6ICNmM2YzZjM7IH1cbiAgLndmLWVkaXRvci1yZXN0b3JlLmlzLWRhcms6aG92ZXIgeyBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpOyB9XG4gIC53Zi1zZXR0aW5ncy1ib2R5IHsgcGFkZGluZzogMTZweDsgb3ZlcmZsb3c6IGF1dG87IH1cbiAgLndmLXNldHRpbmdzLWhlYWRpbmcgeyBtYXJnaW46IDE2cHggMCA4cHg7IGZvbnQtc2l6ZTogMTNweDsgZm9udC13ZWlnaHQ6IDYwMDsgfVxuICAud2Ytc2V0dGluZ3MtaGVhZGluZzpmaXJzdC1jaGlsZCB7IG1hcmdpbi10b3A6IDA7IH1cbiAgLndmLXNldHRpbmdzLWRlc2MgeyBtYXJnaW46IDAgMCAxMHB4OyBmb250LXNpemU6IDEycHg7IGNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtbGFiZWwtc2Vjb25kYXJ5KTsgbGluZS1oZWlnaHQ6IDEuNTsgfVxuICAud2YtY2hvaWNlIHtcbiAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDEwcHg7IHdpZHRoOiAxMDAlOyBtYXJnaW46IDAgMCA4cHg7IHBhZGRpbmc6IDEwcHggMTJweDtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLWwyKTsgYm9yZGVyLXJhZGl1czogMTBweDsgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5KTsgY3Vyc29yOiBwb2ludGVyOyB0ZXh0LWFsaWduOiBsZWZ0OyBmb250OiBpbmhlcml0OyBmb250LXNpemU6IDEzcHg7XG4gICAgdHJhbnNpdGlvbjogYm9yZGVyLWNvbG9yIDAuMTVzIGVhc2UsIGJhY2tncm91bmQgMC4xNXMgZWFzZTtcbiAgfVxuICAud2YtY2hvaWNlOmhvdmVyLCAud2YtY2hvaWNlLmlzLW9uIHsgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLWJnLWhvdmVyKTsgfVxuICAud2YtY2hvaWNlLmlzLW9uIHsgYm9yZGVyLWNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtcHJpbWFyeSwgIzgxOGNmOCk7IH1cbiAgLndmLXJhZGlvIHtcbiAgICB3aWR0aDogMTRweDsgaGVpZ2h0OiAxNHB4OyBib3JkZXItcmFkaXVzOiA1MCU7IGZsZXg6IG5vbmU7XG4gICAgYm9yZGVyOiAycHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXNlY29uZGFyeSk7IGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIH1cbiAgLndmLXJhZGlvLmlzLW9uIHtcbiAgICBib3JkZXItY29sb3I6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1wcmltYXJ5LCAjODE4Y2Y4KTtcbiAgICBib3gtc2hhZG93OiBpbnNldCAwIDAgMCAzcHggdmFyKC0tZHN3LWFsaWFzLWludGVyYWN0aXZlLXByaW1hcnksICM4MThjZjgpO1xuICB9XG5gXG4iLCAie1xuXHRcImluZm9ybWF0aW9uX2Zvcl9jb250cmlidXRvcnNcIjogW1xuXHRcdFwiVGhpcyBmaWxlIGhhcyBiZWVuIGdlbmVyYXRlZCBmcm9tIGRhdGEgaW4gaHR0cHM6Ly9naXRodWIuY29tL2plc3Nld2VlZC9zZXRpLXVpXCIsXG5cdFx0XCItIGljb24gZGVmaW5pdGlvbnM6IGh0dHBzOi8vZ2l0aHViLmNvbS9qZXNzZXdlZWQvc2V0aS11aS9ibG9iL21hc3Rlci9zdHlsZXMvX2ZvbnRzL3NldGkubGVzc1wiLFxuXHRcdFwiLSBpY29uIGNvbG9yczogaHR0cHM6Ly9naXRodWIuY29tL2plc3Nld2VlZC9zZXRpLXVpL2Jsb2IvbWFzdGVyL3N0eWxlcy91aS12YXJpYWJsZXMubGVzc1wiLFxuXHRcdFwiLSBmaWxlIGFzc29jaWF0aW9uczogaHR0cHM6Ly9naXRodWIuY29tL2plc3Nld2VlZC9zZXRpLXVpL2Jsb2IvbWFzdGVyL3N0eWxlcy9jb21wb25lbnRzL2ljb25zL21hcHBpbmcubGVzc1wiLFxuXHRcdFwiSWYgeW91IHdhbnQgdG8gcHJvdmlkZSBhIGZpeCBvciBpbXByb3ZlbWVudCwgcGxlYXNlIGNyZWF0ZSBhIHB1bGwgcmVxdWVzdCBhZ2FpbnN0IHRoZSBqZXNzZXdlZWQvc2V0aS11aSByZXBvc2l0b3J5LlwiLFxuXHRcdFwiT25jZSBhY2NlcHRlZCB0aGVyZSwgd2UgYXJlIGhhcHB5IHRvIHJlY2VpdmUgYW4gdXBkYXRlIHJlcXVlc3QuXCJcblx0XSxcblx0XCJmb250c1wiOiBbXG5cdFx0e1xuXHRcdFx0XCJpZFwiOiBcInNldGlcIixcblx0XHRcdFwic3JjXCI6IFtcblx0XHRcdFx0e1xuXHRcdFx0XHRcdFwicGF0aFwiOiBcIi4vc2V0aS53b2ZmXCIsXG5cdFx0XHRcdFx0XCJmb3JtYXRcIjogXCJ3b2ZmXCJcblx0XHRcdFx0fVxuXHRcdFx0XSxcblx0XHRcdFwid2VpZ2h0XCI6IFwibm9ybWFsXCIsXG5cdFx0XHRcInN0eWxlXCI6IFwibm9ybWFsXCIsXG5cdFx0XHRcInNpemVcIjogXCIxNTAlXCJcblx0XHR9XG5cdF0sXG5cdFwiaWNvbkRlZmluaXRpb25zXCI6IHtcblx0XHRcIl9SX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDAxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfUlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwMVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2FyZ2Rvd25fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9hcmdkb3duXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDAzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfYXNtX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfYXNtXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfYXVkaW9fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9hdWRpb1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2JhYmVsX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfYmFiZWxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9iYXplbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwN1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2JhemVsXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfYmF6ZWxfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwN1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDU1MTU1XCJcblx0XHR9LFxuXHRcdFwiX2JhemVsXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzRkNWE1ZVwiXG5cdFx0fSxcblx0XHRcIl9iaWNlcF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwOFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2JpY2VwXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDA4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfYm93ZXJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMDlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9ib3dlclwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2JzbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2JzbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2NfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMENcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9jXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfYy1zaGFycF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2Mtc2hhcnBcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMEJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9jXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMENcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9jXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMENcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9jXzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMENcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9jXzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMENcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9jYWtlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfY2FrZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAwRFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2Nha2VfcGhwX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDBFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfY2FrZV9waHBcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMEVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9jbG9ja19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxMlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2Nsb2NrXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDEyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfY2xvY2tfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxMlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNjI3Mzc5XCJcblx0XHR9LFxuXHRcdFwiX2Nsb2NrXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzZkODA4NlwiXG5cdFx0fSxcblx0XHRcIl9jbG9qdXJlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDEzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfY2xvanVyZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2Nsb2p1cmVfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2Nsb2p1cmVfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2NvZGUtY2xpbWF0ZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxNFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2NvZGUtY2xpbWF0ZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxNFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2NvZGUtc2VhcmNoX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDE1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfY29kZS1zZWFyY2hcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9jb2ZmZWVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9jb2ZmZWVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMTZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9jb2xkZnVzaW9uX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDE4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfY29sZGZ1c2lvblwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxOFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2NvbmZpZ19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNjI3Mzc5XCJcblx0XHR9LFxuXHRcdFwiX2NvbmZpZ1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNmQ4MDg2XCJcblx0XHR9LFxuXHRcdFwiX2NwcF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2NwcFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2NwcF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfY3BwXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl9jcHBfMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxQVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2NwcF8yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfY3J5c3RhbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYmZjMmMxXCJcblx0XHR9LFxuXHRcdFwiX2NyeXN0YWxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Q0ZDdkNlwiXG5cdFx0fSxcblx0XHRcIl9jcnlzdGFsX2VtYmVkZGVkX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiZmMyYzFcIlxuXHRcdH0sXG5cdFx0XCJfY3J5c3RhbF9lbWJlZGRlZFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZDRkN2Q2XCJcblx0XHR9LFxuXHRcdFwiX2Nzc19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxRFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2Nzc1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxRFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2Nzdl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxRVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2NzdlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxRVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2N1X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfY3VcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9jdV8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDFGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfY3VfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAxRlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2RfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9kXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDIwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfZGFydF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyMVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2RhcnRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9kYl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyMlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZGQ0Yjc4XCJcblx0XHR9LFxuXHRcdFwiX2RiXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDIyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNmNTUzODVcIlxuXHRcdH0sXG5cdFx0XCJfZGJfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyMlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2RiXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9kZWZhdWx0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDIzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiZmMyYzFcIlxuXHRcdH0sXG5cdFx0XCJfZGVmYXVsdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZDRkN2Q2XCJcblx0XHR9LFxuXHRcdFwiX2RvY2tlcl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2RvY2tlclwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2RvY2tlcl8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0NTUxNTVcIlxuXHRcdH0sXG5cdFx0XCJfZG9ja2VyXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzRkNWE1ZVwiXG5cdFx0fSxcblx0XHRcIl9kb2NrZXJfMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2RvY2tlcl8yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfZG9ja2VyXzNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2RkNGI3OFwiXG5cdFx0fSxcblx0XHRcIl9kb2NrZXJfM1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyNVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZjU1Mzg1XCJcblx0XHR9LFxuXHRcdFwiX2Vqc19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyN1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2Vqc1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyN1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2VsaXhpcl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyOFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX2VsaXhpclwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyOFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2VsaXhpcl9zY3JpcHRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMjlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9lbGl4aXJfc2NyaXB0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDI5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfZWxtX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfZWxtXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfZXNsaW50X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfZXNsaW50XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfZXNsaW50XzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ1NTE1NVwiXG5cdFx0fSxcblx0XHRcIl9lc2xpbnRfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNGQ1YTVlXCJcblx0XHR9LFxuXHRcdFwiX2V0aGVyZXVtX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfZXRoZXJldW1cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9mLXNoYXJwX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfZi1zaGFycFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAyRVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2Zhdmljb25fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMkZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9mYXZpY29uXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDJGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfZmlyZWJhc2VfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9maXJlYmFzZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzMFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2ZpcmVmb3hfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9maXJlZm94XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDMxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfZm9udF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2ZvbnRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9naXRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzNiNGI1MlwiXG5cdFx0fSxcblx0XHRcIl9naXRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQxNTM1YlwiXG5cdFx0fSxcblx0XHRcIl9naXRodWJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2JmYzJjMVwiXG5cdFx0fSxcblx0XHRcIl9naXRodWJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2Q0ZDdkNlwiXG5cdFx0fSxcblx0XHRcIl9naXRsYWJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9naXRsYWJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwMzhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9nb19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2dvXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDM5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfZ28yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfZ28yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfZ29kb3RfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0JcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9nb2RvdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2dvZG90XzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0JcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9nb2RvdF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfZ29kb3RfMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2dvZG90XzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0JcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9nb2RvdF8zX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfZ29kb3RfM1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2dyYWRsZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2dyYWRsZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzQ1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2dyYWlsc19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzRFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX2dyYWlsc1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzRFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2dyYXBocWxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0VcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2RkNGI3OFwiXG5cdFx0fSxcblx0XHRcIl9ncmFwaHFsXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDNFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNmNTUzODVcIlxuXHRcdH0sXG5cdFx0XCJfZ3J1bnRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwM0ZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9ncnVudFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTAzRlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2d1bHBfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9ndWxwXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfaGFja2xhbmdfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9oYWNrbGFuZ1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2hhbWxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9oYW1sXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfaGFwcGVuaW5nc19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2hhcHBlbmluZ3NcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9oYXNrZWxsX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfaGFza2VsbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2hheGVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9oYXhlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfaGF4ZV8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfaGF4ZV8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfaGF4ZV8yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfaGF4ZV8yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfaGF4ZV8zX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfaGF4ZV8zXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfaGVyb2t1X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfaGVyb2t1XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfaGV4X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfaGV4XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfaHRtbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2h0bWxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9odG1sXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9odG1sXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9odG1sXzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9odG1sXzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9odG1sXzNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9odG1sXzNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNDhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9odG1sX2VyYl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2h0bWxfZXJiXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDQ5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfaWdub3JlZF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjM2I0YjUyXCJcblx0XHR9LFxuXHRcdFwiX2lnbm9yZWRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNEFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQxNTM1YlwiXG5cdFx0fSxcblx0XHRcIl9pbGx1c3RyYXRvcl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX2lsbHVzdHJhdG9yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDRCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfaW1hZ2VfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNENcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9pbWFnZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0Q1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2luZm9fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNERcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9pbmZvXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDREXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfaW9uaWNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNEVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9pb25pY1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA0RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2phZGVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNEZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9qYWRlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDRGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfamF2YV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX2phdmFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9qYXZhXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9qYXZhXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTBcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9qYXZhc2NyaXB0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiN2I3M2JcIlxuXHRcdH0sXG5cdFx0XCJfamF2YXNjcmlwdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX2phdmFzY3JpcHRfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX2phdmFzY3JpcHRfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX2phdmFzY3JpcHRfMl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2phdmFzY3JpcHRfMlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2plbmtpbnNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9qZW5raW5zXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDUyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfamluamFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9qaW5qYVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX2pzb25fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9qc29uXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfanNvbl8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfanNvbl8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfanVsaWFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl9qdWxpYVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1NlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX2thcm1hX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfa2FybWFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNTdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9rb3RsaW5fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNThcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9rb3RsaW5cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNThcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9sZXNzX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDU5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfbGVzc1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX2xpY2Vuc2VfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9saWNlbnNlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfbGljZW5zZV8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfbGljZW5zZV8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfbGljZW5zZV8yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfbGljZW5zZV8yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfbGlxdWlkX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfbGlxdWlkXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfbGl2ZXNjcmlwdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1Q1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2xpdmVzY3JpcHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9sb2NrX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfbG9ja1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX2x1YV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX2x1YVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX21ha2VmaWxlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfbWFrZWZpbGVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9tYWtlZmlsZV8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfbWFrZWZpbGVfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX21ha2VmaWxlXzJfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzYyNzM3OVwiXG5cdFx0fSxcblx0XHRcIl9tYWtlZmlsZV8yXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDVGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2ZDgwODZcIlxuXHRcdH0sXG5cdFx0XCJfbWFrZWZpbGVfM19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA1RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX21ha2VmaWxlXzNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9tYXJrZG93bl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX21hcmtkb3duXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDYwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfbWF2ZW5fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9tYXZlblwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX21kb19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX21kb1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX211c3RhY2hlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDYzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfbXVzdGFjaGVcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9uaW1fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl9uaW1cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NiY2I0MVwiXG5cdFx0fSxcblx0XHRcIl9ub3RlYm9va19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2NlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX25vdGVib29rXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfbnBtX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiMzYjRiNTJcIlxuXHRcdH0sXG5cdFx0XCJfbnBtXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0MTUzNWJcIlxuXHRcdH0sXG5cdFx0XCJfbnBtXzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjdcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9ucG1fMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX25wbV9pZ25vcmVkX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY4XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiMzYjRiNTJcIlxuXHRcdH0sXG5cdFx0XCJfbnBtX2lnbm9yZWRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNjhcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQxNTM1YlwiXG5cdFx0fSxcblx0XHRcIl9udW5qdWNrc19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX251bmp1Y2tzXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDY5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfb2NhbWxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9vY2FtbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX29kYXRhX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfb2RhdGFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9wZGRsX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfcGRkbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2Q1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX3BkZl9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX3BkZlwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA2RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX3BlcmxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNkVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9wZXJsXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZFXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfcGhvdG9zaG9wX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfcGhvdG9zaG9wXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDZGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfcGhwX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDcwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfcGhwXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDcwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfcGlwZWxpbmVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9waXBlbGluZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3BsYW5fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9wbGFuXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDcyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfcGxhdGZvcm1pb19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3BsYXRmb3JtaW9cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwNzNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl9wb3dlcnNoZWxsX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDc0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfcG93ZXJzaGVsbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3ByaXNtYV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3ByaXNtYVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3NVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3Byb2xvZ19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3Byb2xvZ1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3B1Z19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX3B1Z1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX3B1cHBldF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX3B1cHBldFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX3B1cmVzY3JpcHRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0FcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2JmYzJjMVwiXG5cdFx0fSxcblx0XHRcIl9wdXJlc2NyaXB0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkNGQ3ZDZcIlxuXHRcdH0sXG5cdFx0XCJfcHl0aG9uX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfcHl0aG9uXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdCXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfcmVhY3RfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0RcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl9yZWFjdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3JlYWN0XzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0RcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl9yZWFjdF8xXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfcmVhc29ubWxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0VcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9yZWFzb25tbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX3Jlc2NyaXB0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNiODM4M2RcIlxuXHRcdH0sXG5cdFx0XCJfcmVzY3JpcHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwN0ZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjM2U0NFwiXG5cdFx0fSxcblx0XHRcIl9yZXNjcmlwdF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDdGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkZDRiNzhcIlxuXHRcdH0sXG5cdFx0XCJfcmVzY3JpcHRfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA3RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZjU1Mzg1XCJcblx0XHR9LFxuXHRcdFwiX3JvbGx1cF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX3JvbGx1cFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX3J1YnlfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9ydWJ5XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDgxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzNlNDRcIlxuXHRcdH0sXG5cdFx0XCJfcnVzdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNjI3Mzc5XCJcblx0XHR9LFxuXHRcdFwiX3J1c3RcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzZkODA4NlwiXG5cdFx0fSxcblx0XHRcIl9zYWxlc2ZvcmNlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDgzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfc2FsZXNmb3JjZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4M1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3Nhc3NfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2RkNGI3OFwiXG5cdFx0fSxcblx0XHRcIl9zYXNzXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDg0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNmNTUzODVcIlxuXHRcdH0sXG5cdFx0XCJfc2J0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDg1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfc2J0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDg1XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfc2NhbGFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I4MzgzZFwiXG5cdFx0fSxcblx0XHRcIl9zY2FsYVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4NlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX3NoZWxsX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDg5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfc2hlbGxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwODlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9zbGltX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfc2xpbVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4QVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3NtYXJ0eV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjdiNzNiXCJcblx0XHR9LFxuXHRcdFwiX3NtYXJ0eVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX3NwcmluZ19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4Q1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX3NwcmluZ1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4Q1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOGRjMTQ5XCJcblx0XHR9LFxuXHRcdFwiX3N0eWxlbGludF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYmZjMmMxXCJcblx0XHR9LFxuXHRcdFwiX3N0eWxlbGludFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4RFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZDRkN2Q2XCJcblx0XHR9LFxuXHRcdFwiX3N0eWxlbGludF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0NTUxNTVcIlxuXHRcdH0sXG5cdFx0XCJfc3R5bGVsaW50XzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOERcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzRkNWE1ZVwiXG5cdFx0fSxcblx0XHRcIl9zdHlsdXNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOEVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl9zdHlsdXNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOEVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl9zdWJsaW1lX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDhGXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfc3VibGltZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA4RlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3N2ZWx0ZV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX3N2ZWx0ZVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5MFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX3N2Z19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX3N2Z1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5MVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX3N2Z18xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDkxXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfc3ZnXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl9zd2lmdF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5MlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3N3aWZ0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDkyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNlMzc5MzNcIlxuXHRcdH0sXG5cdFx0XCJfdGVycmFmb3JtX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDkzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM5MDY4YjBcIlxuXHRcdH0sXG5cdFx0XCJfdGVycmFmb3JtXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDkzXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNhMDc0YzRcIlxuXHRcdH0sXG5cdFx0XCJfdGV4X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfdGV4XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfdGV4XzFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl90ZXhfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2JjYjQxXCJcblx0XHR9LFxuXHRcdFwiX3RleF8yX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYzZkMmVcIlxuXHRcdH0sXG5cdFx0XCJfdGV4XzJcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl90ZXhfM19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5NFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYmZjMmMxXCJcblx0XHR9LFxuXHRcdFwiX3RleF8zXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk0XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNkNGQ3ZDZcIlxuXHRcdH0sXG5cdFx0XCJfdG9kb1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5NlwiXG5cdFx0fSxcblx0XHRcIl90c2NvbmZpZ19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5N1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3RzY29uZmlnXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk3XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfdHdpZ19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5OFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjN2ZhZTQyXCJcblx0XHR9LFxuXHRcdFwiX3R3aWdcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOThcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl90eXBlc2NyaXB0X2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDk5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfdHlwZXNjcmlwdFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3R5cGVzY3JpcHRfMV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3R5cGVzY3JpcHRfMVwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5OVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3ZhbGFfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOUFcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzYyNzM3OVwiXG5cdFx0fSxcblx0XHRcIl92YWxhXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlBXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2ZDgwODZcIlxuXHRcdH0sXG5cdFx0XCJfdmlkZW9fbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOUJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2RkNGI3OFwiXG5cdFx0fSxcblx0XHRcIl92aWRlb1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5QlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZjU1Mzg1XCJcblx0XHR9LFxuXHRcdFwiX3ZpdGVfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOUNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2I3YjczYlwiXG5cdFx0fSxcblx0XHRcIl92aXRlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlDXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiNjYmNiNDFcIlxuXHRcdH0sXG5cdFx0XCJfdnVlX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM3ZmFlNDJcIlxuXHRcdH0sXG5cdFx0XCJfdnVlXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMDlEXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM4ZGMxNDlcIlxuXHRcdH0sXG5cdFx0XCJfd2FzbV9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTA5RVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX3dhc21cIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOUVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl93YXRfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzkwNjhiMFwiXG5cdFx0fSxcblx0XHRcIl93YXRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwOUZcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2EwNzRjNFwiXG5cdFx0fSxcblx0XHRcIl93ZWJwYWNrX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEEwXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfd2VicGFja1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBMFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3dndF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBMVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3dndFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBMVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3dpbmRvd3NfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTJcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzQ5OGJhN1wiXG5cdFx0fSxcblx0XHRcIl93aW5kb3dzXCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEEyXCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM1MTlhYmFcIlxuXHRcdH0sXG5cdFx0XCJfd29yZF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBM1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNDk4YmE3XCJcblx0XHR9LFxuXHRcdFwiX3dvcmRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTNcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzUxOWFiYVwiXG5cdFx0fSxcblx0XHRcIl94bHNfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzdmYWU0MlwiXG5cdFx0fSxcblx0XHRcIl94bHNcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTRcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzhkYzE0OVwiXG5cdFx0fSxcblx0XHRcIl94bWxfbGlnaHRcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2NjNmQyZVwiXG5cdFx0fSxcblx0XHRcIl94bWxcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTVcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiI2UzNzkzM1wiXG5cdFx0fSxcblx0XHRcIl95YXJuX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE2XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM0OThiYTdcIlxuXHRcdH0sXG5cdFx0XCJfeWFyblwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBNlwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjNTE5YWJhXCJcblx0XHR9LFxuXHRcdFwiX3ltbF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBN1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjOTA2OGIwXCJcblx0XHR9LFxuXHRcdFwiX3ltbFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBN1wiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYTA3NGM0XCJcblx0XHR9LFxuXHRcdFwiX3ppZ19saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBOFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2M2ZDJlXCJcblx0XHR9LFxuXHRcdFwiX3ppZ1wiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBOFwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjZTM3OTMzXCJcblx0XHR9LFxuXHRcdFwiX3ppcF9saWdodFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjYjgzODNkXCJcblx0XHR9LFxuXHRcdFwiX3ppcFwiOiB7XG5cdFx0XHRcImZvbnRDaGFyYWN0ZXJcIjogXCJcXFxcRTBBOVwiLFxuXHRcdFx0XCJmb250Q29sb3JcIjogXCIjY2MzZTQ0XCJcblx0XHR9LFxuXHRcdFwiX3ppcF8xX2xpZ2h0XCI6IHtcblx0XHRcdFwiZm9udENoYXJhY3RlclwiOiBcIlxcXFxFMEE5XCIsXG5cdFx0XHRcImZvbnRDb2xvclwiOiBcIiM2MjczNzlcIlxuXHRcdH0sXG5cdFx0XCJfemlwXzFcIjoge1xuXHRcdFx0XCJmb250Q2hhcmFjdGVyXCI6IFwiXFxcXEUwQTlcIixcblx0XHRcdFwiZm9udENvbG9yXCI6IFwiIzZkODA4NlwiXG5cdFx0fVxuXHR9LFxuXHRcImZpbGVcIjogXCJfZGVmYXVsdFwiLFxuXHRcImZpbGVFeHRlbnNpb25zXCI6IHtcblx0XHRcImJzbFwiOiBcIl9ic2xcIixcblx0XHRcIm1kb1wiOiBcIl9tZG9cIixcblx0XHRcImNsc1wiOiBcIl9zYWxlc2ZvcmNlXCIsXG5cdFx0XCJhcGV4XCI6IFwiX3NhbGVzZm9yY2VcIixcblx0XHRcImFzbVwiOiBcIl9hc21cIixcblx0XHRcInNcIjogXCJfYXNtXCIsXG5cdFx0XCJiaWNlcFwiOiBcIl9iaWNlcFwiLFxuXHRcdFwiYnpsXCI6IFwiX2JhemVsXCIsXG5cdFx0XCJiYXplbFwiOiBcIl9iYXplbFwiLFxuXHRcdFwiYnVpbGRcIjogXCJfYmF6ZWxcIixcblx0XHRcIndvcmtzcGFjZVwiOiBcIl9iYXplbFwiLFxuXHRcdFwiYmF6ZWxpZ25vcmVcIjogXCJfYmF6ZWxcIixcblx0XHRcImJhemVsdmVyc2lvblwiOiBcIl9iYXplbFwiLFxuXHRcdFwiaFwiOiBcIl9jXzFcIixcblx0XHRcImFzcHhcIjogXCJfaHRtbFwiLFxuXHRcdFwiYXNjeFwiOiBcIl9odG1sXzFcIixcblx0XHRcImFzYXhcIjogXCJfaHRtbF8yXCIsXG5cdFx0XCJtYXN0ZXJcIjogXCJfaHRtbF8yXCIsXG5cdFx0XCJoaFwiOiBcIl9jcHBfMVwiLFxuXHRcdFwiaHBwXCI6IFwiX2NwcF8xXCIsXG5cdFx0XCJoeHhcIjogXCJfY3BwXzFcIixcblx0XHRcImgrK1wiOiBcIl9jcHBfMVwiLFxuXHRcdFwiZWRuXCI6IFwiX2Nsb2p1cmVfMVwiLFxuXHRcdFwiY2ZjXCI6IFwiX2NvbGRmdXNpb25cIixcblx0XHRcImNmbVwiOiBcIl9jb2xkZnVzaW9uXCIsXG5cdFx0XCJsaXRjb2ZmZWVcIjogXCJfY29mZmVlXCIsXG5cdFx0XCJjb25maWdcIjogXCJfY29uZmlnXCIsXG5cdFx0XCJjclwiOiBcIl9jcnlzdGFsXCIsXG5cdFx0XCJlY3JcIjogXCJfY3J5c3RhbF9lbWJlZGRlZFwiLFxuXHRcdFwic2xhbmdcIjogXCJfY3J5c3RhbF9lbWJlZGRlZFwiLFxuXHRcdFwiY3NvblwiOiBcIl9qc29uXCIsXG5cdFx0XCJjc3MubWFwXCI6IFwiX2Nzc1wiLFxuXHRcdFwic3NzXCI6IFwiX2Nzc1wiLFxuXHRcdFwiY3N2XCI6IFwiX2NzdlwiLFxuXHRcdFwieGxzXCI6IFwiX3hsc1wiLFxuXHRcdFwieGxzeFwiOiBcIl94bHNcIixcblx0XHRcImN1aFwiOiBcIl9jdV8xXCIsXG5cdFx0XCJodVwiOiBcIl9jdV8xXCIsXG5cdFx0XCJjYWtlXCI6IFwiX2Nha2VcIixcblx0XHRcImN0cFwiOiBcIl9jYWtlX3BocFwiLFxuXHRcdFwiZFwiOiBcIl9kXCIsXG5cdFx0XCJkb2NcIjogXCJfd29yZFwiLFxuXHRcdFwiZG9jeFwiOiBcIl93b3JkXCIsXG5cdFx0XCJlanNcIjogXCJfZWpzXCIsXG5cdFx0XCJleFwiOiBcIl9lbGl4aXJcIixcblx0XHRcImV4c1wiOiBcIl9lbGl4aXJfc2NyaXB0XCIsXG5cdFx0XCJlbG1cIjogXCJfZWxtXCIsXG5cdFx0XCJpY29cIjogXCJfZmF2aWNvblwiLFxuXHRcdFwiZ2l0Y29uZmlnXCI6IFwiX2dpdFwiLFxuXHRcdFwiZ2l0a2VlcFwiOiBcIl9naXRcIixcblx0XHRcImdpdGF0dHJpYnV0ZXNcIjogXCJfZ2l0XCIsXG5cdFx0XCJnaXRtb2R1bGVzXCI6IFwiX2dpdFwiLFxuXHRcdFwic2xpZGVcIjogXCJfZ29cIixcblx0XHRcImFydGljbGVcIjogXCJfZ29cIixcblx0XHRcImdkXCI6IFwiX2dvZG90XCIsXG5cdFx0XCJnb2RvdFwiOiBcIl9nb2RvdF8xXCIsXG5cdFx0XCJ0cmVzXCI6IFwiX2dvZG90XzJcIixcblx0XHRcInRzY25cIjogXCJfZ29kb3RfM1wiLFxuXHRcdFwiZ3JhZGxlXCI6IFwiX2dyYWRsZVwiLFxuXHRcdFwiZ3NwXCI6IFwiX2dyYWlsc1wiLFxuXHRcdFwiZ3FsXCI6IFwiX2dyYXBocWxcIixcblx0XHRcImdyYXBocWxcIjogXCJfZ3JhcGhxbFwiLFxuXHRcdFwiZ3JhcGhxbHNcIjogXCJfZ3JhcGhxbFwiLFxuXHRcdFwiaGFja1wiOiBcIl9oYWNrbGFuZ1wiLFxuXHRcdFwiaGFtbFwiOiBcIl9oYW1sXCIsXG5cdFx0XCJoc1wiOiBcIl9oYXNrZWxsXCIsXG5cdFx0XCJsaHNcIjogXCJfaGFza2VsbFwiLFxuXHRcdFwiaHhcIjogXCJfaGF4ZVwiLFxuXHRcdFwiaHhzXCI6IFwiX2hheGVfMVwiLFxuXHRcdFwiaHhwXCI6IFwiX2hheGVfMlwiLFxuXHRcdFwiaHhtbFwiOiBcIl9oYXhlXzNcIixcblx0XHRcImphZGVcIjogXCJfamFkZVwiLFxuXHRcdFwiY2xhc3NcIjogXCJfamF2YV8xXCIsXG5cdFx0XCJjbGFzc3BhdGhcIjogXCJfamF2YVwiLFxuXHRcdFwianMubWFwXCI6IFwiX2phdmFzY3JpcHRcIixcblx0XHRcImNqcy5tYXBcIjogXCJfamF2YXNjcmlwdFwiLFxuXHRcdFwibWpzLm1hcFwiOiBcIl9qYXZhc2NyaXB0XCIsXG5cdFx0XCJzcGVjLmpzXCI6IFwiX2phdmFzY3JpcHRfMVwiLFxuXHRcdFwic3BlYy5janNcIjogXCJfamF2YXNjcmlwdF8xXCIsXG5cdFx0XCJzcGVjLm1qc1wiOiBcIl9qYXZhc2NyaXB0XzFcIixcblx0XHRcInRlc3QuanNcIjogXCJfamF2YXNjcmlwdF8xXCIsXG5cdFx0XCJ0ZXN0LmNqc1wiOiBcIl9qYXZhc2NyaXB0XzFcIixcblx0XHRcInRlc3QubWpzXCI6IFwiX2phdmFzY3JpcHRfMVwiLFxuXHRcdFwiZXNcIjogXCJfamF2YXNjcmlwdFwiLFxuXHRcdFwiZXM1XCI6IFwiX2phdmFzY3JpcHRcIixcblx0XHRcImVzN1wiOiBcIl9qYXZhc2NyaXB0XCIsXG5cdFx0XCJqaW5qYVwiOiBcIl9qaW5qYVwiLFxuXHRcdFwiamluamEyXCI6IFwiX2ppbmphXCIsXG5cdFx0XCJrdFwiOiBcIl9rb3RsaW5cIixcblx0XHRcImt0c1wiOiBcIl9rb3RsaW5cIixcblx0XHRcImxpcXVpZFwiOiBcIl9saXF1aWRcIixcblx0XHRcImxzXCI6IFwiX2xpdmVzY3JpcHRcIixcblx0XHRcImFyZ2Rvd25cIjogXCJfYXJnZG93blwiLFxuXHRcdFwiYWRcIjogXCJfYXJnZG93blwiLFxuXHRcdFwibXVzdGFjaGVcIjogXCJfbXVzdGFjaGVcIixcblx0XHRcInN0YWNoZVwiOiBcIl9tdXN0YWNoZVwiLFxuXHRcdFwibmltXCI6IFwiX25pbVwiLFxuXHRcdFwibmltc1wiOiBcIl9uaW1cIixcblx0XHRcImdpdGh1Yi1pc3N1ZXNcIjogXCJfZ2l0aHViXCIsXG5cdFx0XCJpcHluYlwiOiBcIl9ub3RlYm9va1wiLFxuXHRcdFwibmprXCI6IFwiX251bmp1Y2tzXCIsXG5cdFx0XCJudW5qdWNrc1wiOiBcIl9udW5qdWNrc1wiLFxuXHRcdFwibnVuanNcIjogXCJfbnVuanVja3NcIixcblx0XHRcIm51bmpcIjogXCJfbnVuanVja3NcIixcblx0XHRcIm5qc1wiOiBcIl9udW5qdWNrc1wiLFxuXHRcdFwibmpcIjogXCJfbnVuanVja3NcIixcblx0XHRcIm5wbS1kZWJ1Zy5sb2dcIjogXCJfbnBtXCIsXG5cdFx0XCJucG1pZ25vcmVcIjogXCJfbnBtXzFcIixcblx0XHRcIm5wbXJjXCI6IFwiX25wbV8xXCIsXG5cdFx0XCJtbFwiOiBcIl9vY2FtbFwiLFxuXHRcdFwibWxpXCI6IFwiX29jYW1sXCIsXG5cdFx0XCJjbXhcIjogXCJfb2NhbWxcIixcblx0XHRcImNteGFcIjogXCJfb2NhbWxcIixcblx0XHRcIm9kYXRhXCI6IFwiX29kYXRhXCIsXG5cdFx0XCJwaHAuaW5jXCI6IFwiX3BocFwiLFxuXHRcdFwicGlwZWxpbmVcIjogXCJfcGlwZWxpbmVcIixcblx0XHRcInBkZGxcIjogXCJfcGRkbFwiLFxuXHRcdFwicGxhblwiOiBcIl9wbGFuXCIsXG5cdFx0XCJoYXBwZW5pbmdzXCI6IFwiX2hhcHBlbmluZ3NcIixcblx0XHRcInByaXNtYVwiOiBcIl9wcmlzbWFcIixcblx0XHRcInBwXCI6IFwiX3B1cHBldFwiLFxuXHRcdFwiZXBwXCI6IFwiX3B1cHBldFwiLFxuXHRcdFwicHVyc1wiOiBcIl9wdXJlc2NyaXB0XCIsXG5cdFx0XCJzcGVjLmpzeFwiOiBcIl9yZWFjdF8xXCIsXG5cdFx0XCJ0ZXN0LmpzeFwiOiBcIl9yZWFjdF8xXCIsXG5cdFx0XCJjanN4XCI6IFwiX3JlYWN0XCIsXG5cdFx0XCJzcGVjLnRzeFwiOiBcIl9yZWFjdF8xXCIsXG5cdFx0XCJ0ZXN0LnRzeFwiOiBcIl9yZWFjdF8xXCIsXG5cdFx0XCJyZVwiOiBcIl9yZWFzb25tbFwiLFxuXHRcdFwicmVzXCI6IFwiX3Jlc2NyaXB0XCIsXG5cdFx0XCJyZXNpXCI6IFwiX3Jlc2NyaXB0XzFcIixcblx0XHRcInJcIjogXCJfUlwiLFxuXHRcdFwicm1kXCI6IFwiX1JcIixcblx0XHRcImVyYlwiOiBcIl9odG1sX2VyYlwiLFxuXHRcdFwiZXJiLmh0bWxcIjogXCJfaHRtbF9lcmJcIixcblx0XHRcImh0bWwuZXJiXCI6IFwiX2h0bWxfZXJiXCIsXG5cdFx0XCJzYXNzXCI6IFwiX3Nhc3NcIixcblx0XHRcInNwcmluZ2JlYW5zXCI6IFwiX3NwcmluZ1wiLFxuXHRcdFwic2xpbVwiOiBcIl9zbGltXCIsXG5cdFx0XCJzbWFydHkudHBsXCI6IFwiX3NtYXJ0eVwiLFxuXHRcdFwidHBsXCI6IFwiX3NtYXJ0eVwiLFxuXHRcdFwic2J0XCI6IFwiX3NidFwiLFxuXHRcdFwic2NhbGFcIjogXCJfc2NhbGFcIixcblx0XHRcInNvbFwiOiBcIl9ldGhlcmV1bVwiLFxuXHRcdFwic3R5bFwiOiBcIl9zdHlsdXNcIixcblx0XHRcInN2ZWx0ZVwiOiBcIl9zdmVsdGVcIixcblx0XHRcInNvcWxcIjogXCJfZGJfMVwiLFxuXHRcdFwidGZcIjogXCJfdGVycmFmb3JtXCIsXG5cdFx0XCJ0Zi5qc29uXCI6IFwiX3RlcnJhZm9ybVwiLFxuXHRcdFwidGZ2YXJzXCI6IFwiX3RlcnJhZm9ybVwiLFxuXHRcdFwidGZ2YXJzLmpzb25cIjogXCJfdGVycmFmb3JtXCIsXG5cdFx0XCJkdHhcIjogXCJfdGV4XzJcIixcblx0XHRcImluc1wiOiBcIl90ZXhfM1wiLFxuXHRcdFwidG9tbFwiOiBcIl9jb25maWdcIixcblx0XHRcInR3aWdcIjogXCJfdHdpZ1wiLFxuXHRcdFwic3BlYy50c1wiOiBcIl90eXBlc2NyaXB0XzFcIixcblx0XHRcInRlc3QudHNcIjogXCJfdHlwZXNjcmlwdF8xXCIsXG5cdFx0XCJ2YWxhXCI6IFwiX3ZhbGFcIixcblx0XHRcInZhcGlcIjogXCJfdmFsYVwiLFxuXHRcdFwiY29tcG9uZW50XCI6IFwiX2h0bWxfM1wiLFxuXHRcdFwidnVlXCI6IFwiX3Z1ZVwiLFxuXHRcdFwid2FzbVwiOiBcIl93YXNtXCIsXG5cdFx0XCJ3YXRcIjogXCJfd2F0XCIsXG5cdFx0XCJwcm9cIjogXCJfcHJvbG9nXCIsXG5cdFx0XCJ6aWdcIjogXCJfemlnXCIsXG5cdFx0XCJqYXJcIjogXCJfemlwXCIsXG5cdFx0XCJ6aXBcIjogXCJfemlwXzFcIixcblx0XHRcIndndFwiOiBcIl93Z3RcIixcblx0XHRcImFpXCI6IFwiX2lsbHVzdHJhdG9yXCIsXG5cdFx0XCJwc2RcIjogXCJfcGhvdG9zaG9wXCIsXG5cdFx0XCJwZGZcIjogXCJfcGRmXCIsXG5cdFx0XCJlb3RcIjogXCJfZm9udFwiLFxuXHRcdFwidHRmXCI6IFwiX2ZvbnRcIixcblx0XHRcIndvZmZcIjogXCJfZm9udFwiLFxuXHRcdFwid29mZjJcIjogXCJfZm9udFwiLFxuXHRcdFwib3RmXCI6IFwiX2ZvbnRcIixcblx0XHRcImF2aWZcIjogXCJfaW1hZ2VcIixcblx0XHRcImdpZlwiOiBcIl9pbWFnZVwiLFxuXHRcdFwianBnXCI6IFwiX2ltYWdlXCIsXG5cdFx0XCJqcGVnXCI6IFwiX2ltYWdlXCIsXG5cdFx0XCJwbmdcIjogXCJfaW1hZ2VcIixcblx0XHRcInB4bVwiOiBcIl9pbWFnZVwiLFxuXHRcdFwic3ZnXCI6IFwiX3N2Z1wiLFxuXHRcdFwic3ZneFwiOiBcIl9pbWFnZVwiLFxuXHRcdFwidGlmZlwiOiBcIl9pbWFnZVwiLFxuXHRcdFwid2VicFwiOiBcIl9pbWFnZVwiLFxuXHRcdFwic3VibGltZS1wcm9qZWN0XCI6IFwiX3N1YmxpbWVcIixcblx0XHRcInN1YmxpbWUtd29ya3NwYWNlXCI6IFwiX3N1YmxpbWVcIixcblx0XHRcIm1vdlwiOiBcIl92aWRlb1wiLFxuXHRcdFwib2d2XCI6IFwiX3ZpZGVvXCIsXG5cdFx0XCJ3ZWJtXCI6IFwiX3ZpZGVvXCIsXG5cdFx0XCJhdmlcIjogXCJfdmlkZW9cIixcblx0XHRcIm1wZ1wiOiBcIl92aWRlb1wiLFxuXHRcdFwibXA0XCI6IFwiX3ZpZGVvXCIsXG5cdFx0XCJtcDNcIjogXCJfYXVkaW9cIixcblx0XHRcIm9nZ1wiOiBcIl9hdWRpb1wiLFxuXHRcdFwid2F2XCI6IFwiX2F1ZGlvXCIsXG5cdFx0XCJmbGFjXCI6IFwiX2F1ZGlvXCIsXG5cdFx0XCIzZHNcIjogXCJfc3ZnXzFcIixcblx0XHRcIjNkbVwiOiBcIl9zdmdfMVwiLFxuXHRcdFwic3RsXCI6IFwiX3N2Z18xXCIsXG5cdFx0XCJvYmpcIjogXCJfc3ZnXzFcIixcblx0XHRcImRhZVwiOiBcIl9zdmdfMVwiLFxuXHRcdFwiYmFiZWxyY1wiOiBcIl9iYWJlbFwiLFxuXHRcdFwiYmFiZWxyYy5qc1wiOiBcIl9iYWJlbFwiLFxuXHRcdFwiYmFiZWxyYy5janNcIjogXCJfYmFiZWxcIixcblx0XHRcImJhemVscmNcIjogXCJfYmF6ZWxfMVwiLFxuXHRcdFwiYm93ZXJyY1wiOiBcIl9ib3dlclwiLFxuXHRcdFwiZG9ja2VyaWdub3JlXCI6IFwiX2RvY2tlcl8xXCIsXG5cdFx0XCJjb2RlY2xpbWF0ZS55bWxcIjogXCJfY29kZS1jbGltYXRlXCIsXG5cdFx0XCJlc2xpbnRyY1wiOiBcIl9lc2xpbnRcIixcblx0XHRcImVzbGludHJjLmpzXCI6IFwiX2VzbGludFwiLFxuXHRcdFwiZXNsaW50cmMuY2pzXCI6IFwiX2VzbGludFwiLFxuXHRcdFwiZXNsaW50cmMueWFtbFwiOiBcIl9lc2xpbnRcIixcblx0XHRcImVzbGludHJjLnltbFwiOiBcIl9lc2xpbnRcIixcblx0XHRcImVzbGludHJjLmpzb25cIjogXCJfZXNsaW50XCIsXG5cdFx0XCJlc2xpbnRpZ25vcmVcIjogXCJfZXNsaW50XzFcIixcblx0XHRcImZpcmViYXNlcmNcIjogXCJfZmlyZWJhc2VcIixcblx0XHRcImdpdGxhYi1jaS55bWxcIjogXCJfZ2l0bGFiXCIsXG5cdFx0XCJqc2hpbnRyY1wiOiBcIl9qYXZhc2NyaXB0XzJcIixcblx0XHRcImpzY3NyY1wiOiBcIl9qYXZhc2NyaXB0XzJcIixcblx0XHRcInN0eWxlbGludHJjXCI6IFwiX3N0eWxlbGludFwiLFxuXHRcdFwic3R5bGVsaW50cmMuanNvblwiOiBcIl9zdHlsZWxpbnRcIixcblx0XHRcInN0eWxlbGludHJjLnlhbWxcIjogXCJfc3R5bGVsaW50XCIsXG5cdFx0XCJzdHlsZWxpbnRyYy55bWxcIjogXCJfc3R5bGVsaW50XCIsXG5cdFx0XCJzdHlsZWxpbnRyYy5qc1wiOiBcIl9zdHlsZWxpbnRcIixcblx0XHRcInN0eWxlbGludGlnbm9yZVwiOiBcIl9zdHlsZWxpbnRfMVwiLFxuXHRcdFwiZGlyZW52XCI6IFwiX2NvbmZpZ1wiLFxuXHRcdFwiZW52XCI6IFwiX2NvbmZpZ1wiLFxuXHRcdFwic3RhdGljXCI6IFwiX2NvbmZpZ1wiLFxuXHRcdFwic2x1Z2lnbm9yZVwiOiBcIl9jb25maWdcIixcblx0XHRcInRtcFwiOiBcIl9jbG9ja18xXCIsXG5cdFx0XCJodGFjY2Vzc1wiOiBcIl9jb25maWdcIixcblx0XHRcImtleVwiOiBcIl9sb2NrXCIsXG5cdFx0XCJjZXJ0XCI6IFwiX2xvY2tcIixcblx0XHRcImNlclwiOiBcIl9sb2NrXCIsXG5cdFx0XCJjcnRcIjogXCJfbG9ja1wiLFxuXHRcdFwicGVtXCI6IFwiX2xvY2tcIixcblx0XHRcImRzX3N0b3JlXCI6IFwiX2lnbm9yZWRcIlxuXHR9LFxuXHRcImZpbGVOYW1lc1wiOiB7XG5cdFx0XCJtaXhcIjogXCJfaGV4XCIsXG5cdFx0XCJrYXJtYS5jb25mLmpzXCI6IFwiX2thcm1hXCIsXG5cdFx0XCJrYXJtYS5jb25mLmNqc1wiOiBcIl9rYXJtYVwiLFxuXHRcdFwia2FybWEuY29uZi5tanNcIjogXCJfa2FybWFcIixcblx0XHRcImthcm1hLmNvbmYuY29mZmVlXCI6IFwiX2thcm1hXCIsXG5cdFx0XCJyZWFkbWUubWRcIjogXCJfaW5mb1wiLFxuXHRcdFwicmVhZG1lLnR4dFwiOiBcIl9pbmZvXCIsXG5cdFx0XCJyZWFkbWVcIjogXCJfaW5mb1wiLFxuXHRcdFwiY2hhbmdlbG9nLm1kXCI6IFwiX2Nsb2NrXCIsXG5cdFx0XCJjaGFuZ2Vsb2cudHh0XCI6IFwiX2Nsb2NrXCIsXG5cdFx0XCJjaGFuZ2Vsb2dcIjogXCJfY2xvY2tcIixcblx0XHRcImNoYW5nZXMubWRcIjogXCJfY2xvY2tcIixcblx0XHRcImNoYW5nZXMudHh0XCI6IFwiX2Nsb2NrXCIsXG5cdFx0XCJjaGFuZ2VzXCI6IFwiX2Nsb2NrXCIsXG5cdFx0XCJ2ZXJzaW9uLm1kXCI6IFwiX2Nsb2NrXCIsXG5cdFx0XCJ2ZXJzaW9uLnR4dFwiOiBcIl9jbG9ja1wiLFxuXHRcdFwidmVyc2lvblwiOiBcIl9jbG9ja1wiLFxuXHRcdFwibXZud1wiOiBcIl9tYXZlblwiLFxuXHRcdFwicG9tLnhtbFwiOiBcIl9tYXZlblwiLFxuXHRcdFwidHNjb25maWcuanNvblwiOiBcIl90c2NvbmZpZ1wiLFxuXHRcdFwidml0ZS5jb25maWcuanNcIjogXCJfdml0ZVwiLFxuXHRcdFwidml0ZS5jb25maWcudHNcIjogXCJfdml0ZVwiLFxuXHRcdFwidml0ZS5jb25maWcubWpzXCI6IFwiX3ZpdGVcIixcblx0XHRcInZpdGUuY29uZmlnLm10c1wiOiBcIl92aXRlXCIsXG5cdFx0XCJ2aXRlLmNvbmZpZy5janNcIjogXCJfdml0ZVwiLFxuXHRcdFwidml0ZS5jb25maWcuY3RzXCI6IFwiX3ZpdGVcIixcblx0XHRcInN3YWdnZXIuanNvblwiOiBcIl9qc29uXzFcIixcblx0XHRcInN3YWdnZXIueW1sXCI6IFwiX2pzb25fMVwiLFxuXHRcdFwic3dhZ2dlci55YW1sXCI6IFwiX2pzb25fMVwiLFxuXHRcdFwibWltZS50eXBlc1wiOiBcIl9jb25maWdcIixcblx0XHRcImplbmtpbnNmaWxlXCI6IFwiX2plbmtpbnNcIixcblx0XHRcImJhYmVsLmNvbmZpZy5qc1wiOiBcIl9iYWJlbFwiLFxuXHRcdFwiYmFiZWwuY29uZmlnLmpzb25cIjogXCJfYmFiZWxcIixcblx0XHRcImJhYmVsLmNvbmZpZy5janNcIjogXCJfYmFiZWxcIixcblx0XHRcImJ1aWxkXCI6IFwiX2JhemVsXCIsXG5cdFx0XCJidWlsZC5iYXplbFwiOiBcIl9iYXplbFwiLFxuXHRcdFwid29ya3NwYWNlXCI6IFwiX2JhemVsXCIsXG5cdFx0XCJ3b3Jrc3BhY2UuYmF6ZWxcIjogXCJfYmF6ZWxcIixcblx0XHRcImJvd2VyLmpzb25cIjogXCJfYm93ZXJcIixcblx0XHRcImRvY2tlci1oZWFsdGhjaGVja1wiOiBcIl9kb2NrZXJfMlwiLFxuXHRcdFwiZXNsaW50LmNvbmZpZy5qc1wiOiBcIl9lc2xpbnRcIixcblx0XHRcImZpcmViYXNlLmpzb25cIjogXCJfZmlyZWJhc2VcIixcblx0XHRcImdlY2tvZHJpdmVyXCI6IFwiX2ZpcmVmb3hcIixcblx0XHRcImdydW50ZmlsZS5qc1wiOiBcIl9ncnVudFwiLFxuXHRcdFwiZ3J1bnRmaWxlLmJhYmVsLmpzXCI6IFwiX2dydW50XCIsXG5cdFx0XCJncnVudGZpbGUuY29mZmVlXCI6IFwiX2dydW50XCIsXG5cdFx0XCJndWxwZmlsZVwiOiBcIl9ndWxwXCIsXG5cdFx0XCJndWxwZmlsZS5qc1wiOiBcIl9ndWxwXCIsXG5cdFx0XCJpb25pYy5jb25maWcuanNvblwiOiBcIl9pb25pY1wiLFxuXHRcdFwiaW9uaWMucHJvamVjdFwiOiBcIl9pb25pY1wiLFxuXHRcdFwicGxhdGZvcm1pby5pbmlcIjogXCJfcGxhdGZvcm1pb1wiLFxuXHRcdFwicm9sbHVwLmNvbmZpZy5qc1wiOiBcIl9yb2xsdXBcIixcblx0XHRcInNhc3MtbGludC55bWxcIjogXCJfc2Fzc1wiLFxuXHRcdFwic3R5bGVsaW50LmNvbmZpZy5qc1wiOiBcIl9zdHlsZWxpbnRcIixcblx0XHRcInN0eWxlbGludC5jb25maWcuY2pzXCI6IFwiX3N0eWxlbGludFwiLFxuXHRcdFwic3R5bGVsaW50LmNvbmZpZy5tanNcIjogXCJfc3R5bGVsaW50XCIsXG5cdFx0XCJ5YXJuLmNsZWFuXCI6IFwiX3lhcm5cIixcblx0XHRcInlhcm4ubG9ja1wiOiBcIl95YXJuXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbmZpZy5qc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbmZpZy5janNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb25maWcubWpzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29uZmlnLnRzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29uZmlnLmJ1aWxkLmpzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29uZmlnLmJ1aWxkLmNqc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbmZpZy5idWlsZC5tanNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb25maWcuYnVpbGQudHNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb21tb24uanNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5jb21tb24uY2pzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suY29tbW9uLm1qc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmNvbW1vbi50c1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmRldi5qc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLmRldi5janNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5kZXYubWpzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2suZGV2LnRzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2sucHJvZC5qc1wiOiBcIl93ZWJwYWNrXCIsXG5cdFx0XCJ3ZWJwYWNrLnByb2QuY2pzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcIndlYnBhY2sucHJvZC5tanNcIjogXCJfd2VicGFja1wiLFxuXHRcdFwid2VicGFjay5wcm9kLnRzXCI6IFwiX3dlYnBhY2tcIixcblx0XHRcImxpY2Vuc2VcIjogXCJfbGljZW5zZVwiLFxuXHRcdFwibGljZW5jZVwiOiBcIl9saWNlbnNlXCIsXG5cdFx0XCJsaWNlbnNlLnR4dFwiOiBcIl9saWNlbnNlXCIsXG5cdFx0XCJsaWNlbmNlLnR4dFwiOiBcIl9saWNlbnNlXCIsXG5cdFx0XCJsaWNlbnNlLm1kXCI6IFwiX2xpY2Vuc2VcIixcblx0XHRcImxpY2VuY2UubWRcIjogXCJfbGljZW5zZVwiLFxuXHRcdFwiY29weWluZ1wiOiBcIl9saWNlbnNlXCIsXG5cdFx0XCJjb3B5aW5nLnR4dFwiOiBcIl9saWNlbnNlXCIsXG5cdFx0XCJjb3B5aW5nLm1kXCI6IFwiX2xpY2Vuc2VcIixcblx0XHRcImNvbXBpbGluZ1wiOiBcIl9saWNlbnNlXzFcIixcblx0XHRcImNvbXBpbGluZy50eHRcIjogXCJfbGljZW5zZV8xXCIsXG5cdFx0XCJjb21waWxpbmcubWRcIjogXCJfbGljZW5zZV8xXCIsXG5cdFx0XCJjb250cmlidXRpbmdcIjogXCJfbGljZW5zZV8yXCIsXG5cdFx0XCJjb250cmlidXRpbmcudHh0XCI6IFwiX2xpY2Vuc2VfMlwiLFxuXHRcdFwiY29udHJpYnV0aW5nLm1kXCI6IFwiX2xpY2Vuc2VfMlwiLFxuXHRcdFwicW1ha2VmaWxlXCI6IFwiX21ha2VmaWxlXzFcIixcblx0XHRcIm9tYWtlZmlsZVwiOiBcIl9tYWtlZmlsZV8yXCIsXG5cdFx0XCJjbWFrZWxpc3RzLnR4dFwiOiBcIl9tYWtlZmlsZV8zXCIsXG5cdFx0XCJwcm9jZmlsZVwiOiBcIl9oZXJva3VcIixcblx0XHRcInRvZG9cIjogXCJfdG9kb1wiLFxuXHRcdFwidG9kby50eHRcIjogXCJfdG9kb1wiLFxuXHRcdFwidG9kby5tZFwiOiBcIl90b2RvXCIsXG5cdFx0XCJucG0tZGVidWcubG9nXCI6IFwiX25wbV9pZ25vcmVkXCJcblx0fSxcblx0XCJsYW5ndWFnZUlkc1wiOiB7XG5cdFx0XCJiYXRcIjogXCJfd2luZG93c1wiLFxuXHRcdFwiY2xvanVyZVwiOiBcIl9jbG9qdXJlXCIsXG5cdFx0XCJjb2ZmZWVzY3JpcHRcIjogXCJfY29mZmVlXCIsXG5cdFx0XCJqc29uY1wiOiBcIl9qc29uXCIsXG5cdFx0XCJqc29uXCI6IFwiX2pzb25cIixcblx0XHRcImNcIjogXCJfY1wiLFxuXHRcdFwiY3BwXCI6IFwiX2NwcFwiLFxuXHRcdFwiY3VkYS1jcHBcIjogXCJfY3VcIixcblx0XHRcImNzaGFycFwiOiBcIl9jLXNoYXJwXCIsXG5cdFx0XCJjc3NcIjogXCJfY3NzXCIsXG5cdFx0XCJkYXJ0XCI6IFwiX2RhcnRcIixcblx0XHRcImRvY2tlcmZpbGVcIjogXCJfZG9ja2VyXCIsXG5cdFx0XCJpZ25vcmVcIjogXCJfZ2l0XCIsXG5cdFx0XCJmc2hhcnBcIjogXCJfZi1zaGFycFwiLFxuXHRcdFwiZ2l0LWNvbW1pdFwiOiBcIl9naXRcIixcblx0XHRcImdvXCI6IFwiX2dvMlwiLFxuXHRcdFwiZ3Jvb3Z5XCI6IFwiX2dyYWlsc1wiLFxuXHRcdFwiaGFuZGxlYmFyc1wiOiBcIl9tdXN0YWNoZVwiLFxuXHRcdFwiaHRtbFwiOiBcIl9odG1sXzNcIixcblx0XHRcInByb3BlcnRpZXNcIjogXCJfY29uZmlnXCIsXG5cdFx0XCJqYXZhXCI6IFwiX2phdmFcIixcblx0XHRcImphdmFzY3JpcHRyZWFjdFwiOiBcIl9yZWFjdFwiLFxuXHRcdFwiamF2YXNjcmlwdFwiOiBcIl9qYXZhc2NyaXB0XCIsXG5cdFx0XCJqdWxpYVwiOiBcIl9qdWxpYVwiLFxuXHRcdFwidGV4XCI6IFwiX3RleF8xXCIsXG5cdFx0XCJsYXRleFwiOiBcIl90ZXhcIixcblx0XHRcImxlc3NcIjogXCJfbGVzc1wiLFxuXHRcdFwibHVhXCI6IFwiX2x1YVwiLFxuXHRcdFwibWFrZWZpbGVcIjogXCJfbWFrZWZpbGVcIixcblx0XHRcIm1hcmtkb3duXCI6IFwiX21hcmtkb3duXCIsXG5cdFx0XCJvYmplY3RpdmUtY1wiOiBcIl9jXzJcIixcblx0XHRcIm9iamVjdGl2ZS1jcHBcIjogXCJfY3BwXzJcIixcblx0XHRcInBlcmxcIjogXCJfcGVybFwiLFxuXHRcdFwicGhwXCI6IFwiX3BocFwiLFxuXHRcdFwicG93ZXJzaGVsbFwiOiBcIl9wb3dlcnNoZWxsXCIsXG5cdFx0XCJqYWRlXCI6IFwiX3B1Z1wiLFxuXHRcdFwicHl0aG9uXCI6IFwiX3B5dGhvblwiLFxuXHRcdFwiclwiOiBcIl9SXCIsXG5cdFx0XCJyYXpvclwiOiBcIl9odG1sXCIsXG5cdFx0XCJydWJ5XCI6IFwiX3J1YnlcIixcblx0XHRcInJ1c3RcIjogXCJfcnVzdFwiLFxuXHRcdFwic2Nzc1wiOiBcIl9zYXNzXCIsXG5cdFx0XCJzZWFyY2gtcmVzdWx0XCI6IFwiX2NvZGUtc2VhcmNoXCIsXG5cdFx0XCJzaGVsbHNjcmlwdFwiOiBcIl9zaGVsbFwiLFxuXHRcdFwic3FsXCI6IFwiX2RiXCIsXG5cdFx0XCJzd2lmdFwiOiBcIl9zd2lmdFwiLFxuXHRcdFwidHlwZXNjcmlwdFwiOiBcIl90eXBlc2NyaXB0XCIsXG5cdFx0XCJ0eXBlc2NyaXB0cmVhY3RcIjogXCJfcmVhY3RcIixcblx0XHRcInhtbFwiOiBcIl94bWxcIixcblx0XHRcImRvY2tlcmNvbXBvc2VcIjogXCJfZG9ja2VyXzNcIixcblx0XHRcInlhbWxcIjogXCJfeW1sXCIsXG5cdFx0XCJhcmdkb3duXCI6IFwiX2FyZ2Rvd25cIixcblx0XHRcImJpY2VwXCI6IFwiX2JpY2VwXCIsXG5cdFx0XCJlbGl4aXJcIjogXCJfZWxpeGlyXCIsXG5cdFx0XCJlbG1cIjogXCJfZWxtXCIsXG5cdFx0XCJlcmJcIjogXCJfaHRtbF9lcmJcIixcblx0XHRcImdpdGh1Yi1pc3N1ZXNcIjogXCJfZ2l0aHViXCIsXG5cdFx0XCJncmFkbGVcIjogXCJfZ3JhZGxlXCIsXG5cdFx0XCJnb2RvdFwiOiBcIl9nb2RvdFwiLFxuXHRcdFwiaGFtbFwiOiBcIl9oYW1sXCIsXG5cdFx0XCJoYXNrZWxsXCI6IFwiX2hhc2tlbGxcIixcblx0XHRcImhheGVcIjogXCJfaGF4ZVwiLFxuXHRcdFwiamluamFcIjogXCJfamluamFcIixcblx0XHRcImtvdGxpblwiOiBcIl9rb3RsaW5cIixcblx0XHRcIm11c3RhY2hlXCI6IFwiX211c3RhY2hlXCIsXG5cdFx0XCJudW5qdWNrc1wiOiBcIl9udW5qdWNrc1wiLFxuXHRcdFwib2NhbWxcIjogXCJfb2NhbWxcIixcblx0XHRcInJlc2NyaXB0XCI6IFwiX3Jlc2NyaXB0XCIsXG5cdFx0XCJzYXNzXCI6IFwiX3Nhc3NcIixcblx0XHRcInN0eWx1c1wiOiBcIl9zdHlsdXNcIixcblx0XHRcInRlcnJhZm9ybVwiOiBcIl90ZXJyYWZvcm1cIixcblx0XHRcInRvZG9cIjogXCJfdG9kb1wiLFxuXHRcdFwidmFsYVwiOiBcIl92YWxhXCIsXG5cdFx0XCJ2dWVcIjogXCJfdnVlXCIsXG5cdFx0XCJqc29ubFwiOiBcIl9qc29uXCIsXG5cdFx0XCJwb3N0Y3NzXCI6IFwiX2Nzc1wiLFxuXHRcdFwiZGphbmdvLWh0bWxcIjogXCJfaHRtbF8zXCIsXG5cdFx0XCJibGFkZVwiOiBcIl9waHBcIlxuXHR9LFxuXHRcImxpZ2h0XCI6IHtcblx0XHRcImZpbGVcIjogXCJfZGVmYXVsdF9saWdodFwiLFxuXHRcdFwiZmlsZUV4dGVuc2lvbnNcIjoge1xuXHRcdFx0XCJic2xcIjogXCJfYnNsX2xpZ2h0XCIsXG5cdFx0XHRcIm1kb1wiOiBcIl9tZG9fbGlnaHRcIixcblx0XHRcdFwiY2xzXCI6IFwiX3NhbGVzZm9yY2VfbGlnaHRcIixcblx0XHRcdFwiYXBleFwiOiBcIl9zYWxlc2ZvcmNlX2xpZ2h0XCIsXG5cdFx0XHRcImFzbVwiOiBcIl9hc21fbGlnaHRcIixcblx0XHRcdFwic1wiOiBcIl9hc21fbGlnaHRcIixcblx0XHRcdFwiYmljZXBcIjogXCJfYmljZXBfbGlnaHRcIixcblx0XHRcdFwiYnpsXCI6IFwiX2JhemVsX2xpZ2h0XCIsXG5cdFx0XHRcImJhemVsXCI6IFwiX2JhemVsX2xpZ2h0XCIsXG5cdFx0XHRcImJ1aWxkXCI6IFwiX2JhemVsX2xpZ2h0XCIsXG5cdFx0XHRcIndvcmtzcGFjZVwiOiBcIl9iYXplbF9saWdodFwiLFxuXHRcdFx0XCJiYXplbGlnbm9yZVwiOiBcIl9iYXplbF9saWdodFwiLFxuXHRcdFx0XCJiYXplbHZlcnNpb25cIjogXCJfYmF6ZWxfbGlnaHRcIixcblx0XHRcdFwiaFwiOiBcIl9jXzFfbGlnaHRcIixcblx0XHRcdFwiYXNweFwiOiBcIl9odG1sX2xpZ2h0XCIsXG5cdFx0XHRcImFzY3hcIjogXCJfaHRtbF8xX2xpZ2h0XCIsXG5cdFx0XHRcImFzYXhcIjogXCJfaHRtbF8yX2xpZ2h0XCIsXG5cdFx0XHRcIm1hc3RlclwiOiBcIl9odG1sXzJfbGlnaHRcIixcblx0XHRcdFwiaGhcIjogXCJfY3BwXzFfbGlnaHRcIixcblx0XHRcdFwiaHBwXCI6IFwiX2NwcF8xX2xpZ2h0XCIsXG5cdFx0XHRcImh4eFwiOiBcIl9jcHBfMV9saWdodFwiLFxuXHRcdFx0XCJoKytcIjogXCJfY3BwXzFfbGlnaHRcIixcblx0XHRcdFwiZWRuXCI6IFwiX2Nsb2p1cmVfMV9saWdodFwiLFxuXHRcdFx0XCJjZmNcIjogXCJfY29sZGZ1c2lvbl9saWdodFwiLFxuXHRcdFx0XCJjZm1cIjogXCJfY29sZGZ1c2lvbl9saWdodFwiLFxuXHRcdFx0XCJsaXRjb2ZmZWVcIjogXCJfY29mZmVlX2xpZ2h0XCIsXG5cdFx0XHRcImNvbmZpZ1wiOiBcIl9jb25maWdfbGlnaHRcIixcblx0XHRcdFwiY3JcIjogXCJfY3J5c3RhbF9saWdodFwiLFxuXHRcdFx0XCJlY3JcIjogXCJfY3J5c3RhbF9lbWJlZGRlZF9saWdodFwiLFxuXHRcdFx0XCJzbGFuZ1wiOiBcIl9jcnlzdGFsX2VtYmVkZGVkX2xpZ2h0XCIsXG5cdFx0XHRcImNzb25cIjogXCJfanNvbl9saWdodFwiLFxuXHRcdFx0XCJjc3MubWFwXCI6IFwiX2Nzc19saWdodFwiLFxuXHRcdFx0XCJzc3NcIjogXCJfY3NzX2xpZ2h0XCIsXG5cdFx0XHRcImNzdlwiOiBcIl9jc3ZfbGlnaHRcIixcblx0XHRcdFwieGxzXCI6IFwiX3hsc19saWdodFwiLFxuXHRcdFx0XCJ4bHN4XCI6IFwiX3hsc19saWdodFwiLFxuXHRcdFx0XCJjdWhcIjogXCJfY3VfMV9saWdodFwiLFxuXHRcdFx0XCJodVwiOiBcIl9jdV8xX2xpZ2h0XCIsXG5cdFx0XHRcImNha2VcIjogXCJfY2FrZV9saWdodFwiLFxuXHRcdFx0XCJjdHBcIjogXCJfY2FrZV9waHBfbGlnaHRcIixcblx0XHRcdFwiZFwiOiBcIl9kX2xpZ2h0XCIsXG5cdFx0XHRcImRvY1wiOiBcIl93b3JkX2xpZ2h0XCIsXG5cdFx0XHRcImRvY3hcIjogXCJfd29yZF9saWdodFwiLFxuXHRcdFx0XCJlanNcIjogXCJfZWpzX2xpZ2h0XCIsXG5cdFx0XHRcImV4XCI6IFwiX2VsaXhpcl9saWdodFwiLFxuXHRcdFx0XCJleHNcIjogXCJfZWxpeGlyX3NjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJlbG1cIjogXCJfZWxtX2xpZ2h0XCIsXG5cdFx0XHRcImljb1wiOiBcIl9mYXZpY29uX2xpZ2h0XCIsXG5cdFx0XHRcImdpdGNvbmZpZ1wiOiBcIl9naXRfbGlnaHRcIixcblx0XHRcdFwiZ2l0a2VlcFwiOiBcIl9naXRfbGlnaHRcIixcblx0XHRcdFwiZ2l0YXR0cmlidXRlc1wiOiBcIl9naXRfbGlnaHRcIixcblx0XHRcdFwiZ2l0bW9kdWxlc1wiOiBcIl9naXRfbGlnaHRcIixcblx0XHRcdFwic2xpZGVcIjogXCJfZ29fbGlnaHRcIixcblx0XHRcdFwiYXJ0aWNsZVwiOiBcIl9nb19saWdodFwiLFxuXHRcdFx0XCJnZFwiOiBcIl9nb2RvdF9saWdodFwiLFxuXHRcdFx0XCJnb2RvdFwiOiBcIl9nb2RvdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInRyZXNcIjogXCJfZ29kb3RfMl9saWdodFwiLFxuXHRcdFx0XCJ0c2NuXCI6IFwiX2dvZG90XzNfbGlnaHRcIixcblx0XHRcdFwiZ3JhZGxlXCI6IFwiX2dyYWRsZV9saWdodFwiLFxuXHRcdFx0XCJnc3BcIjogXCJfZ3JhaWxzX2xpZ2h0XCIsXG5cdFx0XHRcImdxbFwiOiBcIl9ncmFwaHFsX2xpZ2h0XCIsXG5cdFx0XHRcImdyYXBocWxcIjogXCJfZ3JhcGhxbF9saWdodFwiLFxuXHRcdFx0XCJncmFwaHFsc1wiOiBcIl9ncmFwaHFsX2xpZ2h0XCIsXG5cdFx0XHRcImhhY2tcIjogXCJfaGFja2xhbmdfbGlnaHRcIixcblx0XHRcdFwiaGFtbFwiOiBcIl9oYW1sX2xpZ2h0XCIsXG5cdFx0XHRcImhzXCI6IFwiX2hhc2tlbGxfbGlnaHRcIixcblx0XHRcdFwibGhzXCI6IFwiX2hhc2tlbGxfbGlnaHRcIixcblx0XHRcdFwiaHhcIjogXCJfaGF4ZV9saWdodFwiLFxuXHRcdFx0XCJoeHNcIjogXCJfaGF4ZV8xX2xpZ2h0XCIsXG5cdFx0XHRcImh4cFwiOiBcIl9oYXhlXzJfbGlnaHRcIixcblx0XHRcdFwiaHhtbFwiOiBcIl9oYXhlXzNfbGlnaHRcIixcblx0XHRcdFwiamFkZVwiOiBcIl9qYWRlX2xpZ2h0XCIsXG5cdFx0XHRcImNsYXNzXCI6IFwiX2phdmFfMV9saWdodFwiLFxuXHRcdFx0XCJjbGFzc3BhdGhcIjogXCJfamF2YV9saWdodFwiLFxuXHRcdFx0XCJqcy5tYXBcIjogXCJfamF2YXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJjanMubWFwXCI6IFwiX2phdmFzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwibWpzLm1hcFwiOiBcIl9qYXZhc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcInNwZWMuanNcIjogXCJfamF2YXNjcmlwdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInNwZWMuY2pzXCI6IFwiX2phdmFzY3JpcHRfMV9saWdodFwiLFxuXHRcdFx0XCJzcGVjLm1qc1wiOiBcIl9qYXZhc2NyaXB0XzFfbGlnaHRcIixcblx0XHRcdFwidGVzdC5qc1wiOiBcIl9qYXZhc2NyaXB0XzFfbGlnaHRcIixcblx0XHRcdFwidGVzdC5janNcIjogXCJfamF2YXNjcmlwdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInRlc3QubWpzXCI6IFwiX2phdmFzY3JpcHRfMV9saWdodFwiLFxuXHRcdFx0XCJlc1wiOiBcIl9qYXZhc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcImVzNVwiOiBcIl9qYXZhc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcImVzN1wiOiBcIl9qYXZhc2NyaXB0X2xpZ2h0XCIsXG5cdFx0XHRcImppbmphXCI6IFwiX2ppbmphX2xpZ2h0XCIsXG5cdFx0XHRcImppbmphMlwiOiBcIl9qaW5qYV9saWdodFwiLFxuXHRcdFx0XCJrdFwiOiBcIl9rb3RsaW5fbGlnaHRcIixcblx0XHRcdFwia3RzXCI6IFwiX2tvdGxpbl9saWdodFwiLFxuXHRcdFx0XCJsaXF1aWRcIjogXCJfbGlxdWlkX2xpZ2h0XCIsXG5cdFx0XHRcImxzXCI6IFwiX2xpdmVzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwiYXJnZG93blwiOiBcIl9hcmdkb3duX2xpZ2h0XCIsXG5cdFx0XHRcImFkXCI6IFwiX2FyZ2Rvd25fbGlnaHRcIixcblx0XHRcdFwibXVzdGFjaGVcIjogXCJfbXVzdGFjaGVfbGlnaHRcIixcblx0XHRcdFwic3RhY2hlXCI6IFwiX211c3RhY2hlX2xpZ2h0XCIsXG5cdFx0XHRcIm5pbVwiOiBcIl9uaW1fbGlnaHRcIixcblx0XHRcdFwibmltc1wiOiBcIl9uaW1fbGlnaHRcIixcblx0XHRcdFwiZ2l0aHViLWlzc3Vlc1wiOiBcIl9naXRodWJfbGlnaHRcIixcblx0XHRcdFwiaXB5bmJcIjogXCJfbm90ZWJvb2tfbGlnaHRcIixcblx0XHRcdFwibmprXCI6IFwiX251bmp1Y2tzX2xpZ2h0XCIsXG5cdFx0XHRcIm51bmp1Y2tzXCI6IFwiX251bmp1Y2tzX2xpZ2h0XCIsXG5cdFx0XHRcIm51bmpzXCI6IFwiX251bmp1Y2tzX2xpZ2h0XCIsXG5cdFx0XHRcIm51bmpcIjogXCJfbnVuanVja3NfbGlnaHRcIixcblx0XHRcdFwibmpzXCI6IFwiX251bmp1Y2tzX2xpZ2h0XCIsXG5cdFx0XHRcIm5qXCI6IFwiX251bmp1Y2tzX2xpZ2h0XCIsXG5cdFx0XHRcIm5wbS1kZWJ1Zy5sb2dcIjogXCJfbnBtX2xpZ2h0XCIsXG5cdFx0XHRcIm5wbWlnbm9yZVwiOiBcIl9ucG1fMV9saWdodFwiLFxuXHRcdFx0XCJucG1yY1wiOiBcIl9ucG1fMV9saWdodFwiLFxuXHRcdFx0XCJtbFwiOiBcIl9vY2FtbF9saWdodFwiLFxuXHRcdFx0XCJtbGlcIjogXCJfb2NhbWxfbGlnaHRcIixcblx0XHRcdFwiY214XCI6IFwiX29jYW1sX2xpZ2h0XCIsXG5cdFx0XHRcImNteGFcIjogXCJfb2NhbWxfbGlnaHRcIixcblx0XHRcdFwib2RhdGFcIjogXCJfb2RhdGFfbGlnaHRcIixcblx0XHRcdFwicGhwLmluY1wiOiBcIl9waHBfbGlnaHRcIixcblx0XHRcdFwicGlwZWxpbmVcIjogXCJfcGlwZWxpbmVfbGlnaHRcIixcblx0XHRcdFwicGRkbFwiOiBcIl9wZGRsX2xpZ2h0XCIsXG5cdFx0XHRcInBsYW5cIjogXCJfcGxhbl9saWdodFwiLFxuXHRcdFx0XCJoYXBwZW5pbmdzXCI6IFwiX2hhcHBlbmluZ3NfbGlnaHRcIixcblx0XHRcdFwicHJpc21hXCI6IFwiX3ByaXNtYV9saWdodFwiLFxuXHRcdFx0XCJwcFwiOiBcIl9wdXBwZXRfbGlnaHRcIixcblx0XHRcdFwiZXBwXCI6IFwiX3B1cHBldF9saWdodFwiLFxuXHRcdFx0XCJwdXJzXCI6IFwiX3B1cmVzY3JpcHRfbGlnaHRcIixcblx0XHRcdFwic3BlYy5qc3hcIjogXCJfcmVhY3RfMV9saWdodFwiLFxuXHRcdFx0XCJ0ZXN0LmpzeFwiOiBcIl9yZWFjdF8xX2xpZ2h0XCIsXG5cdFx0XHRcImNqc3hcIjogXCJfcmVhY3RfbGlnaHRcIixcblx0XHRcdFwic3BlYy50c3hcIjogXCJfcmVhY3RfMV9saWdodFwiLFxuXHRcdFx0XCJ0ZXN0LnRzeFwiOiBcIl9yZWFjdF8xX2xpZ2h0XCIsXG5cdFx0XHRcInJlXCI6IFwiX3JlYXNvbm1sX2xpZ2h0XCIsXG5cdFx0XHRcInJlc1wiOiBcIl9yZXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJyZXNpXCI6IFwiX3Jlc2NyaXB0XzFfbGlnaHRcIixcblx0XHRcdFwiclwiOiBcIl9SX2xpZ2h0XCIsXG5cdFx0XHRcInJtZFwiOiBcIl9SX2xpZ2h0XCIsXG5cdFx0XHRcImVyYlwiOiBcIl9odG1sX2VyYl9saWdodFwiLFxuXHRcdFx0XCJlcmIuaHRtbFwiOiBcIl9odG1sX2VyYl9saWdodFwiLFxuXHRcdFx0XCJodG1sLmVyYlwiOiBcIl9odG1sX2VyYl9saWdodFwiLFxuXHRcdFx0XCJzYXNzXCI6IFwiX3Nhc3NfbGlnaHRcIixcblx0XHRcdFwic3ByaW5nYmVhbnNcIjogXCJfc3ByaW5nX2xpZ2h0XCIsXG5cdFx0XHRcInNsaW1cIjogXCJfc2xpbV9saWdodFwiLFxuXHRcdFx0XCJzbWFydHkudHBsXCI6IFwiX3NtYXJ0eV9saWdodFwiLFxuXHRcdFx0XCJ0cGxcIjogXCJfc21hcnR5X2xpZ2h0XCIsXG5cdFx0XHRcInNidFwiOiBcIl9zYnRfbGlnaHRcIixcblx0XHRcdFwic2NhbGFcIjogXCJfc2NhbGFfbGlnaHRcIixcblx0XHRcdFwic29sXCI6IFwiX2V0aGVyZXVtX2xpZ2h0XCIsXG5cdFx0XHRcInN0eWxcIjogXCJfc3R5bHVzX2xpZ2h0XCIsXG5cdFx0XHRcInN2ZWx0ZVwiOiBcIl9zdmVsdGVfbGlnaHRcIixcblx0XHRcdFwic29xbFwiOiBcIl9kYl8xX2xpZ2h0XCIsXG5cdFx0XHRcInRmXCI6IFwiX3RlcnJhZm9ybV9saWdodFwiLFxuXHRcdFx0XCJ0Zi5qc29uXCI6IFwiX3RlcnJhZm9ybV9saWdodFwiLFxuXHRcdFx0XCJ0ZnZhcnNcIjogXCJfdGVycmFmb3JtX2xpZ2h0XCIsXG5cdFx0XHRcInRmdmFycy5qc29uXCI6IFwiX3RlcnJhZm9ybV9saWdodFwiLFxuXHRcdFx0XCJkdHhcIjogXCJfdGV4XzJfbGlnaHRcIixcblx0XHRcdFwiaW5zXCI6IFwiX3RleF8zX2xpZ2h0XCIsXG5cdFx0XHRcInRvbWxcIjogXCJfY29uZmlnX2xpZ2h0XCIsXG5cdFx0XHRcInR3aWdcIjogXCJfdHdpZ19saWdodFwiLFxuXHRcdFx0XCJzcGVjLnRzXCI6IFwiX3R5cGVzY3JpcHRfMV9saWdodFwiLFxuXHRcdFx0XCJ0ZXN0LnRzXCI6IFwiX3R5cGVzY3JpcHRfMV9saWdodFwiLFxuXHRcdFx0XCJ2YWxhXCI6IFwiX3ZhbGFfbGlnaHRcIixcblx0XHRcdFwidmFwaVwiOiBcIl92YWxhX2xpZ2h0XCIsXG5cdFx0XHRcImNvbXBvbmVudFwiOiBcIl9odG1sXzNfbGlnaHRcIixcblx0XHRcdFwidnVlXCI6IFwiX3Z1ZV9saWdodFwiLFxuXHRcdFx0XCJ3YXNtXCI6IFwiX3dhc21fbGlnaHRcIixcblx0XHRcdFwid2F0XCI6IFwiX3dhdF9saWdodFwiLFxuXHRcdFx0XCJwcm9cIjogXCJfcHJvbG9nX2xpZ2h0XCIsXG5cdFx0XHRcInppZ1wiOiBcIl96aWdfbGlnaHRcIixcblx0XHRcdFwiamFyXCI6IFwiX3ppcF9saWdodFwiLFxuXHRcdFx0XCJ6aXBcIjogXCJfemlwXzFfbGlnaHRcIixcblx0XHRcdFwid2d0XCI6IFwiX3dndF9saWdodFwiLFxuXHRcdFx0XCJhaVwiOiBcIl9pbGx1c3RyYXRvcl9saWdodFwiLFxuXHRcdFx0XCJwc2RcIjogXCJfcGhvdG9zaG9wX2xpZ2h0XCIsXG5cdFx0XHRcInBkZlwiOiBcIl9wZGZfbGlnaHRcIixcblx0XHRcdFwiZW90XCI6IFwiX2ZvbnRfbGlnaHRcIixcblx0XHRcdFwidHRmXCI6IFwiX2ZvbnRfbGlnaHRcIixcblx0XHRcdFwid29mZlwiOiBcIl9mb250X2xpZ2h0XCIsXG5cdFx0XHRcIndvZmYyXCI6IFwiX2ZvbnRfbGlnaHRcIixcblx0XHRcdFwib3RmXCI6IFwiX2ZvbnRfbGlnaHRcIixcblx0XHRcdFwiYXZpZlwiOiBcIl9pbWFnZV9saWdodFwiLFxuXHRcdFx0XCJnaWZcIjogXCJfaW1hZ2VfbGlnaHRcIixcblx0XHRcdFwianBnXCI6IFwiX2ltYWdlX2xpZ2h0XCIsXG5cdFx0XHRcImpwZWdcIjogXCJfaW1hZ2VfbGlnaHRcIixcblx0XHRcdFwicG5nXCI6IFwiX2ltYWdlX2xpZ2h0XCIsXG5cdFx0XHRcInB4bVwiOiBcIl9pbWFnZV9saWdodFwiLFxuXHRcdFx0XCJzdmdcIjogXCJfc3ZnX2xpZ2h0XCIsXG5cdFx0XHRcInN2Z3hcIjogXCJfaW1hZ2VfbGlnaHRcIixcblx0XHRcdFwidGlmZlwiOiBcIl9pbWFnZV9saWdodFwiLFxuXHRcdFx0XCJ3ZWJwXCI6IFwiX2ltYWdlX2xpZ2h0XCIsXG5cdFx0XHRcInN1YmxpbWUtcHJvamVjdFwiOiBcIl9zdWJsaW1lX2xpZ2h0XCIsXG5cdFx0XHRcInN1YmxpbWUtd29ya3NwYWNlXCI6IFwiX3N1YmxpbWVfbGlnaHRcIixcblx0XHRcdFwibW92XCI6IFwiX3ZpZGVvX2xpZ2h0XCIsXG5cdFx0XHRcIm9ndlwiOiBcIl92aWRlb19saWdodFwiLFxuXHRcdFx0XCJ3ZWJtXCI6IFwiX3ZpZGVvX2xpZ2h0XCIsXG5cdFx0XHRcImF2aVwiOiBcIl92aWRlb19saWdodFwiLFxuXHRcdFx0XCJtcGdcIjogXCJfdmlkZW9fbGlnaHRcIixcblx0XHRcdFwibXA0XCI6IFwiX3ZpZGVvX2xpZ2h0XCIsXG5cdFx0XHRcIm1wM1wiOiBcIl9hdWRpb19saWdodFwiLFxuXHRcdFx0XCJvZ2dcIjogXCJfYXVkaW9fbGlnaHRcIixcblx0XHRcdFwid2F2XCI6IFwiX2F1ZGlvX2xpZ2h0XCIsXG5cdFx0XHRcImZsYWNcIjogXCJfYXVkaW9fbGlnaHRcIixcblx0XHRcdFwiM2RzXCI6IFwiX3N2Z18xX2xpZ2h0XCIsXG5cdFx0XHRcIjNkbVwiOiBcIl9zdmdfMV9saWdodFwiLFxuXHRcdFx0XCJzdGxcIjogXCJfc3ZnXzFfbGlnaHRcIixcblx0XHRcdFwib2JqXCI6IFwiX3N2Z18xX2xpZ2h0XCIsXG5cdFx0XHRcImRhZVwiOiBcIl9zdmdfMV9saWdodFwiLFxuXHRcdFx0XCJiYWJlbHJjXCI6IFwiX2JhYmVsX2xpZ2h0XCIsXG5cdFx0XHRcImJhYmVscmMuanNcIjogXCJfYmFiZWxfbGlnaHRcIixcblx0XHRcdFwiYmFiZWxyYy5janNcIjogXCJfYmFiZWxfbGlnaHRcIixcblx0XHRcdFwiYmF6ZWxyY1wiOiBcIl9iYXplbF8xX2xpZ2h0XCIsXG5cdFx0XHRcImJvd2VycmNcIjogXCJfYm93ZXJfbGlnaHRcIixcblx0XHRcdFwiZG9ja2VyaWdub3JlXCI6IFwiX2RvY2tlcl8xX2xpZ2h0XCIsXG5cdFx0XHRcImNvZGVjbGltYXRlLnltbFwiOiBcIl9jb2RlLWNsaW1hdGVfbGlnaHRcIixcblx0XHRcdFwiZXNsaW50cmNcIjogXCJfZXNsaW50X2xpZ2h0XCIsXG5cdFx0XHRcImVzbGludHJjLmpzXCI6IFwiX2VzbGludF9saWdodFwiLFxuXHRcdFx0XCJlc2xpbnRyYy5janNcIjogXCJfZXNsaW50X2xpZ2h0XCIsXG5cdFx0XHRcImVzbGludHJjLnlhbWxcIjogXCJfZXNsaW50X2xpZ2h0XCIsXG5cdFx0XHRcImVzbGludHJjLnltbFwiOiBcIl9lc2xpbnRfbGlnaHRcIixcblx0XHRcdFwiZXNsaW50cmMuanNvblwiOiBcIl9lc2xpbnRfbGlnaHRcIixcblx0XHRcdFwiZXNsaW50aWdub3JlXCI6IFwiX2VzbGludF8xX2xpZ2h0XCIsXG5cdFx0XHRcImZpcmViYXNlcmNcIjogXCJfZmlyZWJhc2VfbGlnaHRcIixcblx0XHRcdFwiZ2l0bGFiLWNpLnltbFwiOiBcIl9naXRsYWJfbGlnaHRcIixcblx0XHRcdFwianNoaW50cmNcIjogXCJfamF2YXNjcmlwdF8yX2xpZ2h0XCIsXG5cdFx0XHRcImpzY3NyY1wiOiBcIl9qYXZhc2NyaXB0XzJfbGlnaHRcIixcblx0XHRcdFwic3R5bGVsaW50cmNcIjogXCJfc3R5bGVsaW50X2xpZ2h0XCIsXG5cdFx0XHRcInN0eWxlbGludHJjLmpzb25cIjogXCJfc3R5bGVsaW50X2xpZ2h0XCIsXG5cdFx0XHRcInN0eWxlbGludHJjLnlhbWxcIjogXCJfc3R5bGVsaW50X2xpZ2h0XCIsXG5cdFx0XHRcInN0eWxlbGludHJjLnltbFwiOiBcIl9zdHlsZWxpbnRfbGlnaHRcIixcblx0XHRcdFwic3R5bGVsaW50cmMuanNcIjogXCJfc3R5bGVsaW50X2xpZ2h0XCIsXG5cdFx0XHRcInN0eWxlbGludGlnbm9yZVwiOiBcIl9zdHlsZWxpbnRfMV9saWdodFwiLFxuXHRcdFx0XCJkaXJlbnZcIjogXCJfY29uZmlnX2xpZ2h0XCIsXG5cdFx0XHRcImVudlwiOiBcIl9jb25maWdfbGlnaHRcIixcblx0XHRcdFwic3RhdGljXCI6IFwiX2NvbmZpZ19saWdodFwiLFxuXHRcdFx0XCJzbHVnaWdub3JlXCI6IFwiX2NvbmZpZ19saWdodFwiLFxuXHRcdFx0XCJ0bXBcIjogXCJfY2xvY2tfMV9saWdodFwiLFxuXHRcdFx0XCJodGFjY2Vzc1wiOiBcIl9jb25maWdfbGlnaHRcIixcblx0XHRcdFwia2V5XCI6IFwiX2xvY2tfbGlnaHRcIixcblx0XHRcdFwiY2VydFwiOiBcIl9sb2NrX2xpZ2h0XCIsXG5cdFx0XHRcImNlclwiOiBcIl9sb2NrX2xpZ2h0XCIsXG5cdFx0XHRcImNydFwiOiBcIl9sb2NrX2xpZ2h0XCIsXG5cdFx0XHRcInBlbVwiOiBcIl9sb2NrX2xpZ2h0XCIsXG5cdFx0XHRcImRzX3N0b3JlXCI6IFwiX2lnbm9yZWRfbGlnaHRcIlxuXHRcdH0sXG5cdFx0XCJsYW5ndWFnZUlkc1wiOiB7XG5cdFx0XHRcImJhdFwiOiBcIl93aW5kb3dzX2xpZ2h0XCIsXG5cdFx0XHRcImNsb2p1cmVcIjogXCJfY2xvanVyZV9saWdodFwiLFxuXHRcdFx0XCJjb2ZmZWVzY3JpcHRcIjogXCJfY29mZmVlX2xpZ2h0XCIsXG5cdFx0XHRcImpzb25jXCI6IFwiX2pzb25fbGlnaHRcIixcblx0XHRcdFwianNvblwiOiBcIl9qc29uX2xpZ2h0XCIsXG5cdFx0XHRcImNcIjogXCJfY19saWdodFwiLFxuXHRcdFx0XCJjcHBcIjogXCJfY3BwX2xpZ2h0XCIsXG5cdFx0XHRcImN1ZGEtY3BwXCI6IFwiX2N1X2xpZ2h0XCIsXG5cdFx0XHRcImNzaGFycFwiOiBcIl9jLXNoYXJwX2xpZ2h0XCIsXG5cdFx0XHRcImNzc1wiOiBcIl9jc3NfbGlnaHRcIixcblx0XHRcdFwiZGFydFwiOiBcIl9kYXJ0X2xpZ2h0XCIsXG5cdFx0XHRcImRvY2tlcmZpbGVcIjogXCJfZG9ja2VyX2xpZ2h0XCIsXG5cdFx0XHRcImlnbm9yZVwiOiBcIl9naXRfbGlnaHRcIixcblx0XHRcdFwiZnNoYXJwXCI6IFwiX2Ytc2hhcnBfbGlnaHRcIixcblx0XHRcdFwiZ2l0LWNvbW1pdFwiOiBcIl9naXRfbGlnaHRcIixcblx0XHRcdFwiZ29cIjogXCJfZ28yX2xpZ2h0XCIsXG5cdFx0XHRcImdyb292eVwiOiBcIl9ncmFpbHNfbGlnaHRcIixcblx0XHRcdFwiaGFuZGxlYmFyc1wiOiBcIl9tdXN0YWNoZV9saWdodFwiLFxuXHRcdFx0XCJodG1sXCI6IFwiX2h0bWxfM19saWdodFwiLFxuXHRcdFx0XCJwcm9wZXJ0aWVzXCI6IFwiX2NvbmZpZ19saWdodFwiLFxuXHRcdFx0XCJqYXZhXCI6IFwiX2phdmFfbGlnaHRcIixcblx0XHRcdFwiamF2YXNjcmlwdHJlYWN0XCI6IFwiX3JlYWN0X2xpZ2h0XCIsXG5cdFx0XHRcImphdmFzY3JpcHRcIjogXCJfamF2YXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJqdWxpYVwiOiBcIl9qdWxpYV9saWdodFwiLFxuXHRcdFx0XCJ0ZXhcIjogXCJfdGV4XzFfbGlnaHRcIixcblx0XHRcdFwibGF0ZXhcIjogXCJfdGV4X2xpZ2h0XCIsXG5cdFx0XHRcImxlc3NcIjogXCJfbGVzc19saWdodFwiLFxuXHRcdFx0XCJsdWFcIjogXCJfbHVhX2xpZ2h0XCIsXG5cdFx0XHRcIm1ha2VmaWxlXCI6IFwiX21ha2VmaWxlX2xpZ2h0XCIsXG5cdFx0XHRcIm1hcmtkb3duXCI6IFwiX21hcmtkb3duX2xpZ2h0XCIsXG5cdFx0XHRcIm9iamVjdGl2ZS1jXCI6IFwiX2NfMl9saWdodFwiLFxuXHRcdFx0XCJvYmplY3RpdmUtY3BwXCI6IFwiX2NwcF8yX2xpZ2h0XCIsXG5cdFx0XHRcInBlcmxcIjogXCJfcGVybF9saWdodFwiLFxuXHRcdFx0XCJwaHBcIjogXCJfcGhwX2xpZ2h0XCIsXG5cdFx0XHRcInBvd2Vyc2hlbGxcIjogXCJfcG93ZXJzaGVsbF9saWdodFwiLFxuXHRcdFx0XCJqYWRlXCI6IFwiX3B1Z19saWdodFwiLFxuXHRcdFx0XCJweXRob25cIjogXCJfcHl0aG9uX2xpZ2h0XCIsXG5cdFx0XHRcInJcIjogXCJfUl9saWdodFwiLFxuXHRcdFx0XCJyYXpvclwiOiBcIl9odG1sX2xpZ2h0XCIsXG5cdFx0XHRcInJ1YnlcIjogXCJfcnVieV9saWdodFwiLFxuXHRcdFx0XCJydXN0XCI6IFwiX3J1c3RfbGlnaHRcIixcblx0XHRcdFwic2Nzc1wiOiBcIl9zYXNzX2xpZ2h0XCIsXG5cdFx0XHRcInNlYXJjaC1yZXN1bHRcIjogXCJfY29kZS1zZWFyY2hfbGlnaHRcIixcblx0XHRcdFwic2hlbGxzY3JpcHRcIjogXCJfc2hlbGxfbGlnaHRcIixcblx0XHRcdFwic3FsXCI6IFwiX2RiX2xpZ2h0XCIsXG5cdFx0XHRcInN3aWZ0XCI6IFwiX3N3aWZ0X2xpZ2h0XCIsXG5cdFx0XHRcInR5cGVzY3JpcHRcIjogXCJfdHlwZXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJ0eXBlc2NyaXB0cmVhY3RcIjogXCJfcmVhY3RfbGlnaHRcIixcblx0XHRcdFwieG1sXCI6IFwiX3htbF9saWdodFwiLFxuXHRcdFx0XCJkb2NrZXJjb21wb3NlXCI6IFwiX2RvY2tlcl8zX2xpZ2h0XCIsXG5cdFx0XHRcInlhbWxcIjogXCJfeW1sX2xpZ2h0XCIsXG5cdFx0XHRcImFyZ2Rvd25cIjogXCJfYXJnZG93bl9saWdodFwiLFxuXHRcdFx0XCJiaWNlcFwiOiBcIl9iaWNlcF9saWdodFwiLFxuXHRcdFx0XCJlbGl4aXJcIjogXCJfZWxpeGlyX2xpZ2h0XCIsXG5cdFx0XHRcImVsbVwiOiBcIl9lbG1fbGlnaHRcIixcblx0XHRcdFwiZXJiXCI6IFwiX2h0bWxfZXJiX2xpZ2h0XCIsXG5cdFx0XHRcImdpdGh1Yi1pc3N1ZXNcIjogXCJfZ2l0aHViX2xpZ2h0XCIsXG5cdFx0XHRcImdyYWRsZVwiOiBcIl9ncmFkbGVfbGlnaHRcIixcblx0XHRcdFwiZ29kb3RcIjogXCJfZ29kb3RfbGlnaHRcIixcblx0XHRcdFwiaGFtbFwiOiBcIl9oYW1sX2xpZ2h0XCIsXG5cdFx0XHRcImhhc2tlbGxcIjogXCJfaGFza2VsbF9saWdodFwiLFxuXHRcdFx0XCJoYXhlXCI6IFwiX2hheGVfbGlnaHRcIixcblx0XHRcdFwiamluamFcIjogXCJfamluamFfbGlnaHRcIixcblx0XHRcdFwia290bGluXCI6IFwiX2tvdGxpbl9saWdodFwiLFxuXHRcdFx0XCJtdXN0YWNoZVwiOiBcIl9tdXN0YWNoZV9saWdodFwiLFxuXHRcdFx0XCJudW5qdWNrc1wiOiBcIl9udW5qdWNrc19saWdodFwiLFxuXHRcdFx0XCJvY2FtbFwiOiBcIl9vY2FtbF9saWdodFwiLFxuXHRcdFx0XCJyZXNjcmlwdFwiOiBcIl9yZXNjcmlwdF9saWdodFwiLFxuXHRcdFx0XCJzYXNzXCI6IFwiX3Nhc3NfbGlnaHRcIixcblx0XHRcdFwic3R5bHVzXCI6IFwiX3N0eWx1c19saWdodFwiLFxuXHRcdFx0XCJ0ZXJyYWZvcm1cIjogXCJfdGVycmFmb3JtX2xpZ2h0XCIsXG5cdFx0XHRcInZhbGFcIjogXCJfdmFsYV9saWdodFwiLFxuXHRcdFx0XCJ2dWVcIjogXCJfdnVlX2xpZ2h0XCIsXG5cdFx0XHRcImpzb25sXCI6IFwiX2pzb25fbGlnaHRcIixcblx0XHRcdFwicG9zdGNzc1wiOiBcIl9jc3NfbGlnaHRcIixcblx0XHRcdFwiZGphbmdvLWh0bWxcIjogXCJfaHRtbF8zX2xpZ2h0XCIsXG5cdFx0XHRcImJsYWRlXCI6IFwiX3BocF9saWdodFwiXG5cdFx0fSxcblx0XHRcImZpbGVOYW1lc1wiOiB7XG5cdFx0XHRcIm1peFwiOiBcIl9oZXhfbGlnaHRcIixcblx0XHRcdFwia2FybWEuY29uZi5qc1wiOiBcIl9rYXJtYV9saWdodFwiLFxuXHRcdFx0XCJrYXJtYS5jb25mLmNqc1wiOiBcIl9rYXJtYV9saWdodFwiLFxuXHRcdFx0XCJrYXJtYS5jb25mLm1qc1wiOiBcIl9rYXJtYV9saWdodFwiLFxuXHRcdFx0XCJrYXJtYS5jb25mLmNvZmZlZVwiOiBcIl9rYXJtYV9saWdodFwiLFxuXHRcdFx0XCJyZWFkbWUubWRcIjogXCJfaW5mb19saWdodFwiLFxuXHRcdFx0XCJyZWFkbWUudHh0XCI6IFwiX2luZm9fbGlnaHRcIixcblx0XHRcdFwicmVhZG1lXCI6IFwiX2luZm9fbGlnaHRcIixcblx0XHRcdFwiY2hhbmdlbG9nLm1kXCI6IFwiX2Nsb2NrX2xpZ2h0XCIsXG5cdFx0XHRcImNoYW5nZWxvZy50eHRcIjogXCJfY2xvY2tfbGlnaHRcIixcblx0XHRcdFwiY2hhbmdlbG9nXCI6IFwiX2Nsb2NrX2xpZ2h0XCIsXG5cdFx0XHRcImNoYW5nZXMubWRcIjogXCJfY2xvY2tfbGlnaHRcIixcblx0XHRcdFwiY2hhbmdlcy50eHRcIjogXCJfY2xvY2tfbGlnaHRcIixcblx0XHRcdFwiY2hhbmdlc1wiOiBcIl9jbG9ja19saWdodFwiLFxuXHRcdFx0XCJ2ZXJzaW9uLm1kXCI6IFwiX2Nsb2NrX2xpZ2h0XCIsXG5cdFx0XHRcInZlcnNpb24udHh0XCI6IFwiX2Nsb2NrX2xpZ2h0XCIsXG5cdFx0XHRcInZlcnNpb25cIjogXCJfY2xvY2tfbGlnaHRcIixcblx0XHRcdFwibXZud1wiOiBcIl9tYXZlbl9saWdodFwiLFxuXHRcdFx0XCJwb20ueG1sXCI6IFwiX21hdmVuX2xpZ2h0XCIsXG5cdFx0XHRcInRzY29uZmlnLmpzb25cIjogXCJfdHNjb25maWdfbGlnaHRcIixcblx0XHRcdFwidml0ZS5jb25maWcuanNcIjogXCJfdml0ZV9saWdodFwiLFxuXHRcdFx0XCJ2aXRlLmNvbmZpZy50c1wiOiBcIl92aXRlX2xpZ2h0XCIsXG5cdFx0XHRcInZpdGUuY29uZmlnLm1qc1wiOiBcIl92aXRlX2xpZ2h0XCIsXG5cdFx0XHRcInZpdGUuY29uZmlnLm10c1wiOiBcIl92aXRlX2xpZ2h0XCIsXG5cdFx0XHRcInZpdGUuY29uZmlnLmNqc1wiOiBcIl92aXRlX2xpZ2h0XCIsXG5cdFx0XHRcInZpdGUuY29uZmlnLmN0c1wiOiBcIl92aXRlX2xpZ2h0XCIsXG5cdFx0XHRcInN3YWdnZXIuanNvblwiOiBcIl9qc29uXzFfbGlnaHRcIixcblx0XHRcdFwic3dhZ2dlci55bWxcIjogXCJfanNvbl8xX2xpZ2h0XCIsXG5cdFx0XHRcInN3YWdnZXIueWFtbFwiOiBcIl9qc29uXzFfbGlnaHRcIixcblx0XHRcdFwibWltZS50eXBlc1wiOiBcIl9jb25maWdfbGlnaHRcIixcblx0XHRcdFwiamVua2luc2ZpbGVcIjogXCJfamVua2luc19saWdodFwiLFxuXHRcdFx0XCJiYWJlbC5jb25maWcuanNcIjogXCJfYmFiZWxfbGlnaHRcIixcblx0XHRcdFwiYmFiZWwuY29uZmlnLmpzb25cIjogXCJfYmFiZWxfbGlnaHRcIixcblx0XHRcdFwiYmFiZWwuY29uZmlnLmNqc1wiOiBcIl9iYWJlbF9saWdodFwiLFxuXHRcdFx0XCJidWlsZFwiOiBcIl9iYXplbF9saWdodFwiLFxuXHRcdFx0XCJidWlsZC5iYXplbFwiOiBcIl9iYXplbF9saWdodFwiLFxuXHRcdFx0XCJ3b3Jrc3BhY2VcIjogXCJfYmF6ZWxfbGlnaHRcIixcblx0XHRcdFwid29ya3NwYWNlLmJhemVsXCI6IFwiX2JhemVsX2xpZ2h0XCIsXG5cdFx0XHRcImJvd2VyLmpzb25cIjogXCJfYm93ZXJfbGlnaHRcIixcblx0XHRcdFwiZG9ja2VyLWhlYWx0aGNoZWNrXCI6IFwiX2RvY2tlcl8yX2xpZ2h0XCIsXG5cdFx0XHRcImVzbGludC5jb25maWcuanNcIjogXCJfZXNsaW50X2xpZ2h0XCIsXG5cdFx0XHRcImZpcmViYXNlLmpzb25cIjogXCJfZmlyZWJhc2VfbGlnaHRcIixcblx0XHRcdFwiZ2Vja29kcml2ZXJcIjogXCJfZmlyZWZveF9saWdodFwiLFxuXHRcdFx0XCJncnVudGZpbGUuanNcIjogXCJfZ3J1bnRfbGlnaHRcIixcblx0XHRcdFwiZ3J1bnRmaWxlLmJhYmVsLmpzXCI6IFwiX2dydW50X2xpZ2h0XCIsXG5cdFx0XHRcImdydW50ZmlsZS5jb2ZmZWVcIjogXCJfZ3J1bnRfbGlnaHRcIixcblx0XHRcdFwiZ3VscGZpbGVcIjogXCJfZ3VscF9saWdodFwiLFxuXHRcdFx0XCJndWxwZmlsZS5qc1wiOiBcIl9ndWxwX2xpZ2h0XCIsXG5cdFx0XHRcImlvbmljLmNvbmZpZy5qc29uXCI6IFwiX2lvbmljX2xpZ2h0XCIsXG5cdFx0XHRcImlvbmljLnByb2plY3RcIjogXCJfaW9uaWNfbGlnaHRcIixcblx0XHRcdFwicGxhdGZvcm1pby5pbmlcIjogXCJfcGxhdGZvcm1pb19saWdodFwiLFxuXHRcdFx0XCJyb2xsdXAuY29uZmlnLmpzXCI6IFwiX3JvbGx1cF9saWdodFwiLFxuXHRcdFx0XCJzYXNzLWxpbnQueW1sXCI6IFwiX3Nhc3NfbGlnaHRcIixcblx0XHRcdFwic3R5bGVsaW50LmNvbmZpZy5qc1wiOiBcIl9zdHlsZWxpbnRfbGlnaHRcIixcblx0XHRcdFwic3R5bGVsaW50LmNvbmZpZy5janNcIjogXCJfc3R5bGVsaW50X2xpZ2h0XCIsXG5cdFx0XHRcInN0eWxlbGludC5jb25maWcubWpzXCI6IFwiX3N0eWxlbGludF9saWdodFwiLFxuXHRcdFx0XCJ5YXJuLmNsZWFuXCI6IFwiX3lhcm5fbGlnaHRcIixcblx0XHRcdFwieWFybi5sb2NrXCI6IFwiX3lhcm5fbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb25maWcuanNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbmZpZy5janNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbmZpZy5tanNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbmZpZy50c1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29uZmlnLmJ1aWxkLmpzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb25maWcuYnVpbGQuY2pzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb25maWcuYnVpbGQubWpzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5jb25maWcuYnVpbGQudHNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmNvbW1vbi5qc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29tbW9uLmNqc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29tbW9uLm1qc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2suY29tbW9uLnRzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5kZXYuanNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmRldi5janNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmRldi5tanNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLmRldi50c1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2sucHJvZC5qc1wiOiBcIl93ZWJwYWNrX2xpZ2h0XCIsXG5cdFx0XHRcIndlYnBhY2sucHJvZC5janNcIjogXCJfd2VicGFja19saWdodFwiLFxuXHRcdFx0XCJ3ZWJwYWNrLnByb2QubWpzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwid2VicGFjay5wcm9kLnRzXCI6IFwiX3dlYnBhY2tfbGlnaHRcIixcblx0XHRcdFwibGljZW5zZVwiOiBcIl9saWNlbnNlX2xpZ2h0XCIsXG5cdFx0XHRcImxpY2VuY2VcIjogXCJfbGljZW5zZV9saWdodFwiLFxuXHRcdFx0XCJsaWNlbnNlLnR4dFwiOiBcIl9saWNlbnNlX2xpZ2h0XCIsXG5cdFx0XHRcImxpY2VuY2UudHh0XCI6IFwiX2xpY2Vuc2VfbGlnaHRcIixcblx0XHRcdFwibGljZW5zZS5tZFwiOiBcIl9saWNlbnNlX2xpZ2h0XCIsXG5cdFx0XHRcImxpY2VuY2UubWRcIjogXCJfbGljZW5zZV9saWdodFwiLFxuXHRcdFx0XCJjb3B5aW5nXCI6IFwiX2xpY2Vuc2VfbGlnaHRcIixcblx0XHRcdFwiY29weWluZy50eHRcIjogXCJfbGljZW5zZV9saWdodFwiLFxuXHRcdFx0XCJjb3B5aW5nLm1kXCI6IFwiX2xpY2Vuc2VfbGlnaHRcIixcblx0XHRcdFwiY29tcGlsaW5nXCI6IFwiX2xpY2Vuc2VfMV9saWdodFwiLFxuXHRcdFx0XCJjb21waWxpbmcudHh0XCI6IFwiX2xpY2Vuc2VfMV9saWdodFwiLFxuXHRcdFx0XCJjb21waWxpbmcubWRcIjogXCJfbGljZW5zZV8xX2xpZ2h0XCIsXG5cdFx0XHRcImNvbnRyaWJ1dGluZ1wiOiBcIl9saWNlbnNlXzJfbGlnaHRcIixcblx0XHRcdFwiY29udHJpYnV0aW5nLnR4dFwiOiBcIl9saWNlbnNlXzJfbGlnaHRcIixcblx0XHRcdFwiY29udHJpYnV0aW5nLm1kXCI6IFwiX2xpY2Vuc2VfMl9saWdodFwiLFxuXHRcdFx0XCJxbWFrZWZpbGVcIjogXCJfbWFrZWZpbGVfMV9saWdodFwiLFxuXHRcdFx0XCJvbWFrZWZpbGVcIjogXCJfbWFrZWZpbGVfMl9saWdodFwiLFxuXHRcdFx0XCJjbWFrZWxpc3RzLnR4dFwiOiBcIl9tYWtlZmlsZV8zX2xpZ2h0XCIsXG5cdFx0XHRcInByb2NmaWxlXCI6IFwiX2hlcm9rdV9saWdodFwiLFxuXHRcdFx0XCJucG0tZGVidWcubG9nXCI6IFwiX25wbV9pZ25vcmVkX2xpZ2h0XCJcblx0XHR9XG5cdH0sXG5cdFwidmVyc2lvblwiOiBcImh0dHBzOi8vZ2l0aHViLmNvbS9qZXNzZXdlZWQvc2V0aS11aS9jb21taXQvMWNhYzRmMzBmOTNjYzg5ODEwM2M2MmRkZTQxODIzYTA5YjBkN2I3NFwiXG59IiwgIi8qKlxuICogVlMgQ29kZSBcdThENDRcdTZFOTBcdTdCQTFcdTc0MDZcdTU2NjhcdTlFRDhcdThCQTRcdTY1ODdcdTRFRjZcdTU2RkVcdTY4MDdcdUZGMDhTZXRpXHVGRjA5XHUzMDAyXG4gKiBcdTRFM0JcdTk4OThcdTYyOEFcdTVFMzhcdTg5QzFcdTU0MEVcdTdGMDBcdTUxOTlcdTU3MjggbGFuZ3VhZ2VJZHMgXHU5MUNDXHVGRjBDXHU1RkM1XHU5ODdCXHU1MTQ4XHU2MjhBXHU1NDBFXHU3RjAwXHU2NjIwXHU1QzA0XHU2MjEwXHU4QkVEXHU4QTAwXHVGRjBDXHU1MThEXHU2N0U1XHU1NkZFXHU2ODA3XHUzMDAyXG4gKi9cbi8vIEB0cy1ub2NoZWNrXG5pbXBvcnQgdGhlbWUgZnJvbSAnLi9zZXRpL3ZzLXNldGktaWNvbi10aGVtZS5qc29uJ1xuaW1wb3J0IHdvZmZVcmwgZnJvbSAnLi9zZXRpL3NldGkud29mZidcblxuLyoqIFZTIENvZGUgXHU1MTg1XHU3RjZFXHU4QkVEXHU4QTAwXHU1QkY5XHU1NDBFXHU3RjAwXHU3Njg0XHU4RDIxXHU3MzJFXHVGRjBDXHU1NDhDIFNldGkgXHU3Njg0IGxhbmd1YWdlSWRzIFx1NUJGOVx1OUY1MFx1MzAwMiAqL1xuY29uc3QgRVhUX0xBTkdVQUdFID0ge1xuICBweTogJ3B5dGhvbicsIHB5dzogJ3B5dGhvbicsIHB5aTogJ3B5dGhvbicsIHB5eDogJ3B5dGhvbicsIHB4ZDogJ3B5dGhvbicsXG4gIG1kOiAnbWFya2Rvd24nLCBtZHg6ICdtYXJrZG93bicsIG1hcmtkb3duOiAnbWFya2Rvd24nLFxuICB0czogJ3R5cGVzY3JpcHQnLCBtdHM6ICd0eXBlc2NyaXB0JywgY3RzOiAndHlwZXNjcmlwdCcsXG4gIHRzeDogJ3R5cGVzY3JpcHRyZWFjdCcsXG4gIGpzOiAnamF2YXNjcmlwdCcsIG1qczogJ2phdmFzY3JpcHQnLCBjanM6ICdqYXZhc2NyaXB0JyxcbiAganN4OiAnamF2YXNjcmlwdHJlYWN0JyxcbiAganNvbjogJ2pzb24nLCBqc29uYzogJ2pzb25jJywganNvbmw6ICdqc29ubCcsXG4gIGh0bWw6ICdodG1sJywgaHRtOiAnaHRtbCcsIHhodG1sOiAnaHRtbCcsXG4gIGNzczogJ2NzcycsIHNjc3M6ICdzY3NzJywgc2FzczogJ3Nhc3MnLCBsZXNzOiAnbGVzcycsXG4gIHZ1ZTogJ3Z1ZScsIHN2ZWx0ZTogJ3N2ZWx0ZScsXG4gIHJzOiAncnVzdCcsIGdvOiAnZ28nLFxuICBqYXZhOiAnamF2YScsIGt0OiAna290bGluJywga3RzOiAna290bGluJyxcbiAgcmI6ICdydWJ5JywgZXJiOiAnZXJiJywgcGhwOiAncGhwJyxcbiAgYzogJ2MnLCBoOiAnYycsXG4gIGNwcDogJ2NwcCcsIGNjOiAnY3BwJywgY3h4OiAnY3BwJywgaHBwOiAnY3BwJywgbW06ICdvYmplY3RpdmUtY3BwJywgbTogJ29iamVjdGl2ZS1jJyxcbiAgY3M6ICdjc2hhcnAnLCBmczogJ2ZzaGFycCcsIGZzeDogJ2ZzaGFycCcsXG4gIHN3aWZ0OiAnc3dpZnQnLCBkYXJ0OiAnZGFydCcsIGx1YTogJ2x1YScsIHI6ICdyJyxcbiAgc2g6ICdzaGVsbHNjcmlwdCcsIGJhc2g6ICdzaGVsbHNjcmlwdCcsIHpzaDogJ3NoZWxsc2NyaXB0JywgZmlzaDogJ3NoZWxsc2NyaXB0JyxcbiAgcHMxOiAncG93ZXJzaGVsbCcsIHBzbTE6ICdwb3dlcnNoZWxsJyxcbiAgYmF0OiAnYmF0JywgY21kOiAnYmF0JyxcbiAgeW1sOiAneWFtbCcsIHlhbWw6ICd5YW1sJyxcbiAgeG1sOiAneG1sJywgeHNkOiAneG1sJywgeHNsOiAneG1sJywgc3ZnOiAneG1sJyxcbiAgc3FsOiAnc3FsJyxcbiAgZG9ja2VyZmlsZTogJ2RvY2tlcmZpbGUnLFxuICB0ZjogJ3RlcnJhZm9ybScsXG4gIGdyYXBocWw6ICdncmFwaHFsJywgZ3FsOiAnZ3JhcGhxbCcsXG4gIHRvbWw6ICdwcm9wZXJ0aWVzJywgaW5pOiAncHJvcGVydGllcycsIGNmZzogJ3Byb3BlcnRpZXMnLCBjb25mOiAncHJvcGVydGllcycsXG4gIGdpdGlnbm9yZTogJ2lnbm9yZScsIGdpdGF0dHJpYnV0ZXM6ICdpZ25vcmUnLFxuICBtYWtlZmlsZTogJ21ha2VmaWxlJywgbWs6ICdtYWtlZmlsZScsXG4gIGNtYWtlOiAnY21ha2UnLFxuICBwbDogJ3BlcmwnLCBwbTogJ3BlcmwnLFxuICBoczogJ2hhc2tlbGwnLCBlbG06ICdlbG0nLCBjbGo6ICdjbG9qdXJlJywgY2xqczogJ2Nsb2p1cmUnLFxuICBleDogJ2VsaXhpcicsIGV4czogJ2VsaXhpcicsXG4gIHRleDogJ2xhdGV4JywgbGF0ZXg6ICdsYXRleCcsXG4gIHB1ZzogJ2phZGUnLCBqYWRlOiAnamFkZScsXG4gIGNvZmZlZTogJ2NvZmZlZXNjcmlwdCcsXG59XG5cbmNvbnN0IEVYVF9JQ09OID0ge1xuICBsb2NrOiAnX2xvY2snLFxuICBsb2c6ICdfZGVmYXVsdCcsXG4gIHR4dDogJ19kZWZhdWx0JyxcbiAgdGV4dDogJ19kZWZhdWx0Jyxcbn1cblxuZnVuY3Rpb24gZ2x5cGhDaGFyKGZvbnRDaGFyYWN0ZXIpIHtcbiAgY29uc3QgcmF3ID0gU3RyaW5nKGZvbnRDaGFyYWN0ZXIgfHwgJycpXG4gIGlmIChyYXcubGVuZ3RoID09PSAxKSByZXR1cm4gcmF3XG4gIGNvbnN0IGhleCA9IHJhdy5yZXBsYWNlKC9eXFxcXCt1Py9pLCAnJylcbiAgY29uc3QgY29kZSA9IE51bWJlci5wYXJzZUludChoZXgsIDE2KVxuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKGNvZGUpID8gU3RyaW5nLmZyb21Db2RlUG9pbnQoY29kZSkgOiAnJ1xufVxuXG5mdW5jdGlvbiBpY29uVGFibGUobGlnaHQpIHtcbiAgcmV0dXJuIHtcbiAgICBuYW1lczogbGlnaHQgPyB0aGVtZS5saWdodD8uZmlsZU5hbWVzIDogdGhlbWUuZmlsZU5hbWVzLFxuICAgIGV4dHM6IGxpZ2h0ID8gdGhlbWUubGlnaHQ/LmZpbGVFeHRlbnNpb25zIDogdGhlbWUuZmlsZUV4dGVuc2lvbnMsXG4gICAgbGFuZ3M6IGxpZ2h0ID8gdGhlbWUubGlnaHQ/Lmxhbmd1YWdlSWRzIDogdGhlbWUubGFuZ3VhZ2VJZHMsXG4gICAgZmFsbGJhY2s6IGxpZ2h0ID8gdGhlbWUubGlnaHQ/LmZpbGUgfHwgJ19kZWZhdWx0X2xpZ2h0JyA6IHRoZW1lLmZpbGUgfHwgJ19kZWZhdWx0JyxcbiAgfVxufVxuXG5mdW5jdGlvbiBsb29rdXBJZChuYW1lLCBsaWdodCkge1xuICBjb25zdCBsb3dlciA9IFN0cmluZyhuYW1lIHx8ICcnKS50b0xvd2VyQ2FzZSgpXG4gIGNvbnN0IHRhYmxlID0gaWNvblRhYmxlKGxpZ2h0KVxuICBpZiAodGFibGUubmFtZXM/Lltsb3dlcl0pIHJldHVybiB0YWJsZS5uYW1lc1tsb3dlcl1cbiAgY29uc3QgcGFydHMgPSBsb3dlci5zcGxpdCgnLicpXG4gIGZvciAobGV0IGluZGV4ID0gMTsgaW5kZXggPCBwYXJ0cy5sZW5ndGg7IGluZGV4ICs9IDEpIHtcbiAgICBjb25zdCBleHQgPSBwYXJ0cy5zbGljZShpbmRleCkuam9pbignLicpXG4gICAgaWYgKHRhYmxlLmV4dHM/LltleHRdKSByZXR1cm4gdGFibGUuZXh0c1tleHRdXG4gIH1cbiAgY29uc3QgbGFzdCA9IHBhcnRzLmxlbmd0aCA+IDEgPyBwYXJ0cy5hdCgtMSkgOiAnJ1xuICBjb25zdCBsYW5ndWFnZSA9IEVYVF9MQU5HVUFHRVtsYXN0XVxuICBpZiAobGFuZ3VhZ2UgJiYgdGFibGUubGFuZ3M/LltsYW5ndWFnZV0pIHJldHVybiB0YWJsZS5sYW5nc1tsYW5ndWFnZV1cbiAgaWYgKGxhc3QgJiYgdGFibGUubGFuZ3M/LltsYXN0XSkgcmV0dXJuIHRhYmxlLmxhbmdzW2xhc3RdXG4gIGlmIChsYXN0ICYmIEVYVF9JQ09OW2xhc3RdKSByZXR1cm4gRVhUX0lDT05bbGFzdF1cbiAgcmV0dXJuIHRhYmxlLmZhbGxiYWNrXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRpRm9udEZhY2VDc3MoKSB7XG4gIHJldHVybiBgQGZvbnQtZmFjZXtmb250LWZhbWlseTpcIndmLXNldGlcIjtzcmM6dXJsKCR7SlNPTi5zdHJpbmdpZnkod29mZlVybCl9KSBmb3JtYXQoXCJ3b2ZmXCIpO2ZvbnQtd2VpZ2h0Om5vcm1hbDtmb250LXN0eWxlOm5vcm1hbDtmb250LWRpc3BsYXk6YmxvY2s7fWBcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldGlGaWxlSWNvbihuYW1lLCBsaWdodCA9IGZhbHNlKSB7XG4gIGNvbnN0IGlkID0gbG9va3VwSWQobmFtZSwgbGlnaHQpXG4gIGNvbnN0IGRlZiA9IHRoZW1lLmljb25EZWZpbml0aW9ucz8uW2lkXSB8fCB0aGVtZS5pY29uRGVmaW5pdGlvbnM/Ll9kZWZhdWx0XG4gIHJldHVybiB7XG4gICAgY2hhcjogZ2x5cGhDaGFyKGRlZj8uZm9udENoYXJhY3RlciksXG4gICAgY29sb3I6IGRlZj8uZm9udENvbG9yIHx8ICcjZDRkN2Q2JyxcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZm9sZGVySWNvblN2ZyhvcGVuID0gZmFsc2UpIHtcbiAgaWYgKG9wZW4pIHtcbiAgICByZXR1cm4gJzxzdmcgdmlld0JveD1cIjAgMCAxNiAxNlwiIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIj48cGF0aCBmaWxsPVwiI2RjYjY3YVwiIGQ9XCJNMS41IDRoNWwxLjIgMS4ySDE0LjVjLjUgMCAxIC40IDEgMXY2LjNjMCAuNi0uNSAxLTEgMWgtMTNjLS41IDAtMS0uNC0xLTFWNWMwLS42LjUtMSAxLTF6XCIvPjxwYXRoIGZpbGw9XCIjYzA5NTUzXCIgZD1cIk0xIDYuMmgxNHY2LjNjMCAuNC0uNC44LS45LjhIMS45Yy0uNSAwLS45LS40LS45LS44VjYuMnpcIi8+PC9zdmc+J1xuICB9XG4gIHJldHVybiAnPHN2ZyB2aWV3Qm94PVwiMCAwIDE2IDE2XCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiPjxwYXRoIGZpbGw9XCIjZGNiNjdhXCIgZD1cIk0xLjUgMy44aDQuNGwxLjMgMS40SDE0LjVjLjUgMCAxIC40IDEgMXY2LjVjMCAuNi0uNSAxLTEgMWgtMTNjLS41IDAtMS0uNC0xLTFWNC44YzAtLjYuNS0xIDEtMXpcIi8+PC9zdmc+J1xufVxuIiwgIi8qKlxuICogXHU2NTg3XHU0RUY2XHU2MjUzXHU1RjAwXHU2NUI5XHU1RjBGXHUzMDAxXHU3RjE2XHU4RjkxXHU1NjY4XHU0RTNCXHU5ODk4XHUzMDAyXHU0RkREXHU1QjU4XHU1NzI4XHU2RDRGXHU4OUM4XHU1NjY4XHU2NzJDXHU1NzMwXHVGRjBDXHU0RTBEXHU3RUNGXHU4RkM3XHU2NzBEXHU1MkExXHU3QUVGXHUzMDAyXG4gKiB0aGVtZSBcdTVCNThcdTUwM0MgYHN5c3RlbWAgXHU4ODY4XHU3OTNBXHU4RERGXHU5NjhGIEhhcm5lc3MgXHU1OTE2XHU4OUMyXHVGRjA4Ym9keVtkYXRhLWRzLWRhcmstdGhlbWVdXHVGRjA5XHUzMDAyXG4gKi9cblxuZXhwb3J0IHR5cGUgT3BlbldpdGggPSAnc3lzdGVtJyB8ICdjYW52YXMnXG5leHBvcnQgdHlwZSBFZGl0b3JUaGVtZSA9ICdkYXJrJyB8ICdsaWdodCcgfCAnc3lzdGVtJ1xuXG5jb25zdCBLRVkgPSAnZHNoLXdvcmtzcGFjZS1maWxlcy1wcmVmcydcbmNvbnN0IEhBUk5FU1NfREFSS19BVFRSID0gJ2RhdGEtZHMtZGFyay10aGVtZSdcblxuZXhwb3J0IHR5cGUgRmlsZVByZWZzID0ge1xuICBvcGVuV2l0aDogT3BlbldpdGhcbiAgdGhlbWU6IEVkaXRvclRoZW1lXG59XG5cbmNvbnN0IERFRkFVTFRTOiBGaWxlUHJlZnMgPSB7IG9wZW5XaXRoOiAnc3lzdGVtJywgdGhlbWU6ICdkYXJrJyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBoYXJuZXNzSXNMaWdodCgpIHtcbiAgaWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gJ3VuZGVmaW5lZCcpIHJldHVybiBmYWxzZVxuICByZXR1cm4gIWRvY3VtZW50LmJvZHk/Lmhhc0F0dHJpYnV0ZShIQVJORVNTX0RBUktfQVRUUilcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVUaGVtZSh0aGVtZTogRWRpdG9yVGhlbWUpOiAnZGFyaycgfCAnbGlnaHQnIHtcbiAgaWYgKHRoZW1lID09PSAnbGlnaHQnKSByZXR1cm4gJ2xpZ2h0J1xuICBpZiAodGhlbWUgPT09ICdzeXN0ZW0nKSByZXR1cm4gaGFybmVzc0lzTGlnaHQoKSA/ICdsaWdodCcgOiAnZGFyaydcbiAgcmV0dXJuICdkYXJrJ1xufVxuXG5leHBvcnQgZnVuY3Rpb24gd2F0Y2hIYXJuZXNzVGhlbWUob25DaGFuZ2U6ICgpID0+IHZvaWQpIHtcbiAgaWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gJ3VuZGVmaW5lZCcgfHwgIWRvY3VtZW50LmJvZHkpIHJldHVybiAoKSA9PiB7fVxuICBjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKG9uQ2hhbmdlKVxuICBvYnNlcnZlci5vYnNlcnZlKGRvY3VtZW50LmJvZHksIHsgYXR0cmlidXRlczogdHJ1ZSwgYXR0cmlidXRlRmlsdGVyOiBbSEFSTkVTU19EQVJLX0FUVFJdIH0pXG4gIHJldHVybiAoKSA9PiBvYnNlcnZlci5kaXNjb25uZWN0KClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFByZWZzKCk6IEZpbGVQcmVmcyB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbShLRVkpIHx8ICd7fScpIGFzIFBhcnRpYWw8RmlsZVByZWZzPlxuICAgIHJldHVybiB7XG4gICAgICBvcGVuV2l0aDogcmF3Lm9wZW5XaXRoID09PSAnY2FudmFzJyA/ICdjYW52YXMnIDogJ3N5c3RlbScsXG4gICAgICB0aGVtZTogcmF3LnRoZW1lID09PSAnbGlnaHQnIHx8IHJhdy50aGVtZSA9PT0gJ3N5c3RlbScgPyByYXcudGhlbWUgOiAnZGFyaycsXG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4geyAuLi5ERUZBVUxUUyB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldFByZWZzKHBhcnRpYWw6IFBhcnRpYWw8RmlsZVByZWZzPik6IEZpbGVQcmVmcyB7XG4gIGNvbnN0IG5leHQgPSB7IC4uLmdldFByZWZzKCksIC4uLnBhcnRpYWwgfVxuICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShLRVksIEpTT04uc3RyaW5naWZ5KG5leHQpKVxuICByZXR1cm4gbmV4dFxufVxuIiwgIi8qKlxuICogXHU2NTg3XHU0RUY2XHU2ODExXHU4QkJFXHU3RjZFXHU5ODc1XHVGRjFBXHU5RUQ4XHU4QkE0XHU2MjUzXHU1RjAwXHU2NUI5XHU1RjBGXHUzMDAxXHU3RjE2XHU4RjkxXHU1NjY4XHU0RTNCXHU5ODk4XHUzMDAyXG4gKi9cbi8vIEB0cy1ub2NoZWNrXG5pbXBvcnQgUmVhY3QsIHsgdXNlU3RhdGUgfSBmcm9tICdyZWFjdCdcbmltcG9ydCB7IGdldFByZWZzLCBzZXRQcmVmcyB9IGZyb20gJy4vcHJlZnMnXG5cbmV4cG9ydCBmdW5jdGlvbiBGaWxlU2V0dGluZ3NQYWdlKHsgb25CYWNrLCBvbkNoYW5nZSB9KSB7XG4gIGNvbnN0IFtwcmVmcywgc2V0TG9jYWxdID0gdXNlU3RhdGUoZ2V0UHJlZnMoKSlcbiAgZnVuY3Rpb24gYXBwbHkocGFydGlhbCkge1xuICAgIGNvbnN0IG5leHQgPSBzZXRQcmVmcyhwYXJ0aWFsKVxuICAgIHNldExvY2FsKG5leHQpXG4gICAgb25DaGFuZ2U/LihuZXh0KVxuICB9XG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLXNldHRpbmdzJyB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtdG9vbGJhcicgfSxcbiAgICAgIG9uQmFjayA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcbiAgICAgICAgdHlwZTogJ2J1dHRvbicsXG4gICAgICAgIGNsYXNzTmFtZTogJ3dmLWljb24tYnRuJyxcbiAgICAgICAgdGl0bGU6ICdcdThGRDRcdTU2REUnLFxuICAgICAgICBvbkNsaWNrOiBvbkJhY2ssXG4gICAgICB9LCAnXHUyMTkwJykgOiBudWxsLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiAnd2YtdG9vbGJhci10aXRsZScgfSwgJ1x1NjU4N1x1NEVGNlx1NjgxMVx1OEJCRVx1N0Y2RScpLFxuICAgICksXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1zZXR0aW5ncy1ib2R5JyB9LFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnaDMnLCB7IGNsYXNzTmFtZTogJ3dmLXNldHRpbmdzLWhlYWRpbmcnIH0sICdcdTlFRDhcdThCQTRcdTYyNTNcdTVGMDBcdTY1QjlcdTVGMEYnKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3AnLCB7IGNsYXNzTmFtZTogJ3dmLXNldHRpbmdzLWRlc2MnIH0sICdcdTY2N0FcdTgwRkRcdTRGNTNcdTRFQTdcdTUxRkFcdTc2ODRcdTY1ODdcdTRFRjZcdThERUZcdTVGODRcdTYyMTZcdTMwMENcdTRFQTdcdTcyNjlcdTMwMERcdTg4QUJcdTcwQjlcdTUxRkJcdTY1RjZcdUZGMENcdTc1MjhcdTU0RUFcdTc5Q0RcdTY1QjlcdTVGMEZcdTYyNTNcdTVGMDBcdTMwMDInKSxcbiAgICAgIG9wdGlvbignXHU0RjdGXHU3NTI4XHU3Q0ZCXHU3RURGXHU5RUQ4XHU4QkE0XHU4RjZGXHU0RUY2XHU2MjUzXHU1RjAwJywgcHJlZnMub3BlbldpdGggPT09ICdzeXN0ZW0nLCAoKSA9PiBhcHBseSh7IG9wZW5XaXRoOiAnc3lzdGVtJyB9KSksXG4gICAgICBvcHRpb24oJ1x1NTcyOFx1NURFNVx1NEY1Q1x1NTMzQVx1NzUzQlx1Njc3Rlx1NEUyRFx1NjI1M1x1NUYwMCcsIHByZWZzLm9wZW5XaXRoID09PSAnY2FudmFzJywgKCkgPT4gYXBwbHkoeyBvcGVuV2l0aDogJ2NhbnZhcycgfSkpLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnaDMnLCB7IGNsYXNzTmFtZTogJ3dmLXNldHRpbmdzLWhlYWRpbmcnIH0sICdcdTdGMTZcdThGOTFcdTU2NjhcdTRFM0JcdTk4OTgnKSxcbiAgICAgIG9wdGlvbignXHU4RERGXHU5NjhGSGFybmVzcycsIHByZWZzLnRoZW1lID09PSAnc3lzdGVtJywgKCkgPT4gYXBwbHkoeyB0aGVtZTogJ3N5c3RlbScgfSkpLFxuICAgICAgb3B0aW9uKCdcdTZERjFcdTgyNzInLCBwcmVmcy50aGVtZSA9PT0gJ2RhcmsnLCAoKSA9PiBhcHBseSh7IHRoZW1lOiAnZGFyaycgfSkpLFxuICAgICAgb3B0aW9uKCdcdTZENDVcdTgyNzInLCBwcmVmcy50aGVtZSA9PT0gJ2xpZ2h0JywgKCkgPT4gYXBwbHkoeyB0aGVtZTogJ2xpZ2h0JyB9KSksXG4gICAgKSxcbiAgKVxufVxuXG5mdW5jdGlvbiBvcHRpb24obGFiZWwsIGNoZWNrZWQsIG9uU2VsZWN0KSB7XG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgdHlwZTogJ2J1dHRvbicsXG4gICAgY2xhc3NOYW1lOiBgd2YtY2hvaWNlJHtjaGVja2VkID8gJyBpcy1vbicgOiAnJ31gLFxuICAgIG9uQ2xpY2s6IG9uU2VsZWN0LFxuICB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogYHdmLXJhZGlvJHtjaGVja2VkID8gJyBpcy1vbicgOiAnJ31gIH0pLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCBudWxsLCBsYWJlbCksXG4gIClcbn1cbiIsICIvKipcbiAqIFx1NTNFRlx1NUM1NVx1NUYwMFx1NjU4N1x1NEVGNlx1NjgxMVx1MzAwMVx1NUUyNlx1NjcyQVx1NEZERFx1NUI1OFx1NzJCNlx1NjAwMVx1NzY4NFx1OUFEOFx1NEVBRVx1N0YxNlx1OEY5MVx1NTY2OFx1MzAwMVx1N0VDOFx1N0FFRlx1MzAwMlxuICovXG4vLyBAdHMtbm9jaGVja1xuaW1wb3J0IFJlYWN0LCB7IHVzZUVmZmVjdCwgdXNlTGF5b3V0RWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnXG5pbXBvcnQgeyBmb2xkZXJJY29uU3ZnLCBzZXRpRmlsZUljb24gfSBmcm9tICcuL2ZpbGUtaWNvbnMnXG5pbXBvcnQgeyBoaWdobGlnaHRDb2RlIH0gZnJvbSAnLi9oaWdobGlnaHQnXG5pbXBvcnQgeyBnZXRQcmVmcywgcmVzb2x2ZVRoZW1lLCBzZXRQcmVmcywgd2F0Y2hIYXJuZXNzVGhlbWUgfSBmcm9tICcuL3ByZWZzJ1xuaW1wb3J0IHsgRmlsZVNldHRpbmdzUGFnZSB9IGZyb20gJy4vc2V0dGluZ3MtcGFnZSdcblxuY29uc3QgVFJFRSA9ICcvZHNoLWZpbGVzL3RyZWUnXG5jb25zdCBGSUxFID0gJy9kc2gtZmlsZXMvZmlsZSdcbmNvbnN0IFdSSVRFID0gJy9kc2gtZmlsZXMvd3JpdGUnXG5jb25zdCBPUEVOX1NZU1RFTSA9ICcvZHNoLWZpbGVzL29wZW4tc3lzdGVtJ1xuY29uc3QgVEVSTUlOQUwgPSAnL2RzaC1maWxlcy90ZXJtaW5hbCdcblxuY29uc3QgcHJlZnMgPSBnZXRQcmVmcygpXG5cbmV4cG9ydCBjb25zdCBzdGF0ZSA9IHtcbiAgcGFuZWw6IG51bGwsXG4gIHJvb3Q6ICcnLFxuICB0YWJzOiBbXSxcbiAgYWN0aXZlUGF0aDogbnVsbCxcbiAgY2xvc2luZzogZmFsc2UsXG4gIGVkaXRvckNvbGxhcHNlZDogZmFsc2UsXG4gIHNldHRpbmdzT3BlbjogZmFsc2UsXG4gIHRoZW1lTW9kZTogcHJlZnMudGhlbWUsXG4gIHRoZW1lOiByZXNvbHZlVGhlbWUocHJlZnMudGhlbWUpLFxuICBhZ2VudFJ1bm5pbmc6IGZhbHNlLFxuICBzaWRlYmFyQ29sbGFwc2VkOiBmYWxzZSxcbiAgbGlzdGVuZXJzOiBuZXcgU2V0KCksXG59XG5cbmxldCBjbG9zZVRpbWVyID0gMFxuXG5leHBvcnQgZnVuY3Rpb24gbm90aWZ5KCkge1xuICBmb3IgKGNvbnN0IGxpc3RlbmVyIG9mIHN0YXRlLmxpc3RlbmVycykgbGlzdGVuZXIoKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0QWdlbnRSdW5uaW5nKHJ1bm5pbmcpIHtcbiAgY29uc3QgbmV4dCA9IEJvb2xlYW4ocnVubmluZylcbiAgaWYgKHN0YXRlLmFnZW50UnVubmluZyA9PT0gbmV4dCkgcmV0dXJuXG4gIHN0YXRlLmFnZW50UnVubmluZyA9IG5leHRcbiAgbm90aWZ5KClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5VGhlbWUodGhlbWUpIHtcbiAgY29uc3QgbmV4dCA9IHRoZW1lID09PSAnbGlnaHQnIHx8IHRoZW1lID09PSAnc3lzdGVtJyA/IHRoZW1lIDogJ2RhcmsnXG4gIHNldFByZWZzKHsgdGhlbWU6IG5leHQgfSlcbiAgc3RhdGUudGhlbWVNb2RlID0gbmV4dFxuICBzdGF0ZS50aGVtZSA9IHJlc29sdmVUaGVtZShuZXh0KVxuICBub3RpZnkoKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkZpbGVzKHJvb3QpIHtcbiAgd2luZG93LmNsZWFyVGltZW91dChjbG9zZVRpbWVyKVxuICBpZiAoc3RhdGUucGFuZWwgPT09ICdmaWxlcycgJiYgc3RhdGUucm9vdCA9PT0gcm9vdCAmJiAhc3RhdGUuY2xvc2luZykge1xuICAgIGNsb3NlUGFuZWwoKVxuICAgIHJldHVyblxuICB9XG4gIHN0YXRlLmNsb3NpbmcgPSBmYWxzZVxuICBzdGF0ZS5zZXR0aW5nc09wZW4gPSBmYWxzZVxuICBzdGF0ZS5yb290ID0gcm9vdFxuICBzdGF0ZS5wYW5lbCA9ICdmaWxlcydcbiAgbm90aWZ5KClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5UZXJtaW5hbChyb290KSB7XG4gIHdpbmRvdy5jbGVhclRpbWVvdXQoY2xvc2VUaW1lcilcbiAgc3RhdGUuY2xvc2luZyA9IGZhbHNlXG4gIHN0YXRlLnJvb3QgPSByb290XG4gIHN0YXRlLnBhbmVsID0gJ3Rlcm1pbmFsJ1xuICBub3RpZnkoKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY2xvc2VQYW5lbCgpIHtcbiAgaWYgKCFzdGF0ZS5wYW5lbCkgcmV0dXJuXG4gIHdpbmRvdy5jbGVhclRpbWVvdXQoY2xvc2VUaW1lcilcbiAgc3RhdGUuY2xvc2luZyA9IHRydWVcbiAgc3RhdGUuc2V0dGluZ3NPcGVuID0gZmFsc2VcbiAgbm90aWZ5KClcbiAgY2xvc2VUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICBzdGF0ZS5wYW5lbCA9IG51bGxcbiAgICBzdGF0ZS5jbG9zaW5nID0gZmFsc2VcbiAgICBub3RpZnkoKVxuICB9LCAyMDApXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb2xsYXBzZUVkaXRvcigpIHtcbiAgc3RhdGUuZWRpdG9yQ29sbGFwc2VkID0gdHJ1ZVxuICBub3RpZnkoKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZXhwYW5kRWRpdG9yKCkge1xuICBzdGF0ZS5lZGl0b3JDb2xsYXBzZWQgPSBmYWxzZVxuICBub3RpZnkoKVxufVxuXG5mdW5jdGlvbiB1c2VTdG9yZSgpIHtcbiAgY29uc3QgWywgcmVkcmF3XSA9IHVzZVN0YXRlKDApXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgbGlzdGVuZXIgPSAoKSA9PiByZWRyYXcoKHZhbHVlKSA9PiB2YWx1ZSArIDEpXG4gICAgc3RhdGUubGlzdGVuZXJzLmFkZChsaXN0ZW5lcilcbiAgICByZXR1cm4gKCkgPT4gc3RhdGUubGlzdGVuZXJzLmRlbGV0ZShsaXN0ZW5lcilcbiAgfSwgW10pXG4gIHJldHVybiBzdGF0ZVxufVxuXG5mdW5jdGlvbiB1aUljb24oa2luZCkge1xuICBjb25zdCBwYXRocyA9IHtcbiAgICBjbG9zZTogJzxwYXRoIGQ9XCJtNiA2IDEyIDEyTTE4IDYgNiAxOFwiLz4nLFxuICAgIGNoZXZyb246ICc8cGF0aCBkPVwibTkgNyA1IDUtNSA1XCIvPicsXG4gICAgY29sbGFwc2U6ICc8cGF0aCBkPVwibTkgNiA2IDYtNiA2TTE1IDZsNiA2LTYgNlwiLz4nLFxuICAgIGV4cGFuZDogJzxwYXRoIGQ9XCJNMTUgNiA5IDEybDYgNk05IDYgMyAxMmw2IDZcIi8+JyxcbiAgICBnZWFyOiAnPGNpcmNsZSBjeD1cIjEyXCIgY3k9XCIxMlwiIHI9XCIzXCIvPjxwYXRoIGQ9XCJNMTIgMy41djIuMk0xMiAxOC4zVjIwLjVNNC45IDYuNWwxLjYgMS42TTE3LjUgMTUuOWwxLjYgMS42TTMuNSAxMmgyLjJNMTguMyAxMkgyMC41TTQuOSAxNy41bDEuNi0xLjZNMTcuNSA4LjFsMS42LTEuNlwiLz4nLFxuICAgIGV4dGVybmFsOiAnPHBhdGggZD1cIk0xNCA1aDV2NU0xOSA1bC04IDhNMTAgNUg2LjVBMS41IDEuNSAwIDAgMCA1IDYuNXYxMUExLjUgMS41IDAgMCAwIDYuNSAxOWgxMWExLjUgMS41IDAgMCAwIDEuNS0xLjVWMTRcIi8+JyxcbiAgICBzdW46ICc8Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjRcIi8+PHBhdGggZD1cIk0xMiAzdjJNMTIgMTl2Mk00LjIgNC4ybDEuNCAxLjRNMTguNCAxOC40bDEuNCAxLjRNMyAxMmgyTTE5IDEyaDJNNC4yIDE5LjhsMS40LTEuNE0xOC40IDUuNmwxLjQtMS40XCIvPicsXG4gICAgbW9vbjogJzxwYXRoIGQ9XCJNMTYgNC41QTcuNSA3LjUgMCAxIDAgMjAgMTQgNiA2IDAgMCAxIDE2IDQuNXpcIi8+JyxcbiAgICBkaXNwbGF5OiAnPHJlY3QgeD1cIjNcIiB5PVwiNVwiIHdpZHRoPVwiMThcIiBoZWlnaHQ9XCIxMlwiIHJ4PVwiMS41XCIvPjxwYXRoIGQ9XCJNOCAxOWg4TTEyIDE3djJcIi8+JyxcbiAgICBzYXZlOiAnPHBhdGggZD1cIk01IDVoMTFsMyAzdjExSDV6XCIvPjxwYXRoIGQ9XCJNOCA1djVoN1Y1TTggMTl2LTZoOHY2XCIvPicsXG4gIH1cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7XG4gICAgY2xhc3NOYW1lOiBgd2YtaWNvbiB3Zi11aS1pY29uJHtraW5kID09PSAnY2hldnJvbicgPyAnIHdmLWNoZXZyb24nIDogJyd9YCxcbiAgICAnYXJpYS1oaWRkZW4nOiB0cnVlLFxuICAgIGRhbmdlcm91c2x5U2V0SW5uZXJIVE1MOiB7IF9faHRtbDogYDxzdmcgdmlld0JveD1cIjAgMCAyNCAyNFwiPiR7cGF0aHNba2luZF0gPz8gcGF0aHMuY2xvc2V9PC9zdmc+YCB9LFxuICB9KVxufVxuXG5mdW5jdGlvbiBmaWxlR2x5cGgobmFtZSkge1xuICBjb25zdCBpY29uID0gc2V0aUZpbGVJY29uKG5hbWUsIHN0YXRlLnRoZW1lID09PSAnbGlnaHQnKVxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHtcbiAgICBjbGFzc05hbWU6ICd3Zi1pY29uIHdmLXNldGknLFxuICAgICdhcmlhLWhpZGRlbic6IHRydWUsXG4gICAgc3R5bGU6IHsgY29sb3I6IGljb24uY29sb3IgfSxcbiAgfSwgaWNvbi5jaGFyKVxufVxuXG5mdW5jdGlvbiBmb2xkZXJHbHlwaChvcGVuKSB7XG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywge1xuICAgIGNsYXNzTmFtZTogJ3dmLWljb24gd2YtZmlsZS1pY29uJyxcbiAgICAnYXJpYS1oaWRkZW4nOiB0cnVlLFxuICAgIGRhbmdlcm91c2x5U2V0SW5uZXJIVE1MOiB7IF9faHRtbDogZm9sZGVySWNvblN2ZyhvcGVuKSB9LFxuICB9KVxufVxuXG5mdW5jdGlvbiBwb3NpeCh2YWx1ZSkge1xuICBsZXQgdGV4dCA9IFN0cmluZyh2YWx1ZSB8fCAnJykudHJpbSgpXG4gIHRleHQgPSB0ZXh0LnJlcGxhY2UoL15bJ1wiYF0rfFsnXCJgXSskL2csICcnKVxuICBpZiAodGV4dC5zdGFydHNXaXRoKCdmaWxlOi8vJykpIHtcbiAgICB0cnkge1xuICAgICAgdGV4dCA9IGRlY29kZVVSSUNvbXBvbmVudChuZXcgVVJMKHRleHQpLnBhdGhuYW1lKVxuICAgICAgaWYgKC9eXFwvW0EtWmEtel06Ly50ZXN0KHRleHQpKSB0ZXh0ID0gdGV4dC5zbGljZSgxKVxuICAgIH0gY2F0Y2ggeyAvKiBrZWVwIG9yaWdpbmFsICovIH1cbiAgfVxuICB0ZXh0ID0gdGV4dC5yZXBsYWNlKC9cXFxcL2csICcvJylcbiAgdGV4dCA9IHRleHQucmVwbGFjZSgvWzojXUw/XFxkKyhbOixdXFxkKyk/JC8sICcnKVxuICByZXR1cm4gdGV4dFxufVxuXG5mdW5jdGlvbiBzZXNzaW9uQ3dkKHdvcmtzcGFjZXMpIHtcbiAgY29uc3Qgc2Vzc2lvbnMgPSB3b3Jrc3BhY2VzPy5zZXNzaW9ucz8ubGlzdD8uZ2V0U25hcHNob3Q/LigpXG4gIGNvbnN0IGN1cnJlbnQgPSBzZXNzaW9ucz8uY3VycmVudFxuICByZXR1cm4gKGN1cnJlbnQgJiYgc2Vzc2lvbnM/LmJ5SWQ/LltjdXJyZW50XT8uY3dkKSB8fCAnJ1xufVxuXG5mdW5jdGlvbiBpbnNpZGVSb290KHJvb3QsIGZ1bGwpIHtcbiAgY29uc3QgYmFzZSA9IHBvc2l4KHJvb3QpLnJlcGxhY2UoL1xcLyQvLCAnJykudG9Mb3dlckNhc2UoKVxuICBjb25zdCBwYXRoID0gcG9zaXgoZnVsbCkudG9Mb3dlckNhc2UoKVxuICByZXR1cm4gQm9vbGVhbihiYXNlKSAmJiAocGF0aCA9PT0gYmFzZSB8fCBwYXRoLnN0YXJ0c1dpdGgoYCR7YmFzZX0vYCkpXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBvcGVuQWJzb2x1dGVJbkNhbnZhcyhhYnNQYXRoLCB3b3Jrc3BhY2VzKSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcG9zaXhGdWxsID0gcG9zaXgoYWJzUGF0aClcbiAgICBpZiAoIXBvc2l4RnVsbCkgdGhyb3cgbmV3IEVycm9yKCdlbXB0eSBwYXRoJylcbiAgICBjb25zdCBpdGVtcyA9IHdvcmtzcGFjZXM/Lmxpc3Q/LmdldFNuYXBzaG90Py4oKT8uaXRlbXMgPz8gW11cbiAgICBjb25zdCBjd2QgPSBzZXNzaW9uQ3dkKHdvcmtzcGFjZXMpXG4gICAgY29uc3QgbG9va3NBYnNvbHV0ZSA9IC9eW0EtWmEtel06Ly50ZXN0KHBvc2l4RnVsbCkgfHwgcG9zaXhGdWxsLnN0YXJ0c1dpdGgoJy8nKVxuICAgIGNvbnN0IG1hdGNoID0gaXRlbXMuZmluZCgoaXRlbSkgPT4gaW5zaWRlUm9vdChpdGVtLnBhdGgsIGxvb2tzQWJzb2x1dGUgPyBwb3NpeEZ1bGwgOiBgJHtwb3NpeChpdGVtLnBhdGgpfS8ke3Bvc2l4RnVsbH1gKSlcbiAgICBsZXQgcm9vdCA9IG1hdGNoPy5wYXRoIHx8IGN3ZCB8fCBzdGF0ZS5yb290IHx8IGl0ZW1zWzBdPy5wYXRoIHx8ICcnXG4gICAgbGV0IHJlbCA9IGxvb2tzQWJzb2x1dGVcbiAgICAgID8gKGluc2lkZVJvb3Qocm9vdCwgcG9zaXhGdWxsKSA/IHBvc2l4RnVsbC5zbGljZShwb3NpeChyb290KS5sZW5ndGgpLnJlcGxhY2UoL15cXC8vLCAnJykgOiBwb3NpeEZ1bGwpXG4gICAgICA6IHBvc2l4RnVsbC5yZXBsYWNlKC9eXFwuXFwvLywgJycpXG4gICAgaWYgKGxvb2tzQWJzb2x1dGUgJiYgcm9vdCAmJiAhaW5zaWRlUm9vdChyb290LCBwb3NpeEZ1bGwpKSB7XG4gICAgICByZWwgPSBwb3NpeEZ1bGwuc3BsaXQoJy8nKS5maWx0ZXIoQm9vbGVhbikucG9wKCkgfHwgcG9zaXhGdWxsXG4gICAgICByb290ID0gcG9zaXhGdWxsLnNsaWNlKDAsIHBvc2l4RnVsbC5sZW5ndGggLSByZWwubGVuZ3RoKS5yZXBsYWNlKC9cXC8kLywgJycpXG4gICAgfVxuICAgIGNvbnN0IG5hbWUgPSBwb3NpeChyZWwpLnNwbGl0KCcvJykuZmlsdGVyKEJvb2xlYW4pLnBvcCgpIHx8IHJlbFxuICAgIGlmIChyb290KSBzdGF0ZS5yb290ID0gcm9vdFxuICAgIHN0YXRlLmVkaXRvckNvbGxhcHNlZCA9IGZhbHNlXG4gICAgYXdhaXQgb3BlbkZpbGUocm9vdCwgeyBuYW1lLCBwYXRoOiByZWwgfHwgbmFtZSB9KVxuICB9IGNhdGNoIChyZWFzb24pIHtcbiAgICB3aW5kb3cuYWxlcnQoYFx1NjVFMFx1NkNENVx1NTcyOFx1NzUzQlx1Njc3Rlx1NEUyRFx1NjI1M1x1NUYwMFx1RkYxQSR7cmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6IFN0cmluZyhyZWFzb24pfWApXG4gICAgdGhyb3cgcmVhc29uXG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZEpzb24ocmVzcG9uc2UpIHtcbiAgY29uc3QgdGV4dCA9IGF3YWl0IHJlc3BvbnNlLnRleHQoKVxuICBsZXQgZGF0YSA9IHt9XG4gIHRyeSB7XG4gICAgZGF0YSA9IHRleHQgPyBKU09OLnBhcnNlKHRleHQpIDoge31cbiAgfSBjYXRjaCB7XG4gICAgdGhyb3cgbmV3IEVycm9yKHJlc3BvbnNlLm9rID8gJ1x1NzZFRVx1NUY1NVx1NjNBNVx1NTNFM1x1OEZENFx1NTZERVx1NEU4Nlx1N0Y1MVx1OTg3NVx1ODAwQ1x1NEUwRFx1NjYyRlx1NjU4N1x1NEVGNlx1NTIxN1x1ODg2OFx1RkYwQ1x1OEJGN1x1OTFDRFx1NTQyRiBkc2ggd2ViJyA6IGBIVFRQICR7cmVzcG9uc2Uuc3RhdHVzfWApXG4gIH1cbiAgaWYgKCFyZXNwb25zZS5vaykgdGhyb3cgbmV3IEVycm9yKGRhdGEuZXJyb3IgPz8gYEhUVFAgJHtyZXNwb25zZS5zdGF0dXN9YClcbiAgcmV0dXJuIGRhdGFcbn1cblxuYXN5bmMgZnVuY3Rpb24gbGlzdERpcihyb290LCBwYXRoKSB7XG4gIGlmICghcm9vdCkgdGhyb3cgbmV3IEVycm9yKCdcdTY3MkFcdTYyN0VcdTUyMzBcdTVERTVcdTRGNUNcdTUzM0FcdThERUZcdTVGODQnKVxuICBjb25zdCBwYXJhbXMgPSBuZXcgVVJMU2VhcmNoUGFyYW1zKClcbiAgcGFyYW1zLnNldCgncm9vdCcsIHJvb3QpXG4gIGlmIChwYXRoICYmIHBhdGggIT09ICcuJykgcGFyYW1zLnNldCgncGF0aCcsIHBhdGgpXG4gIGNvbnN0IGRhdGEgPSBhd2FpdCByZWFkSnNvbihhd2FpdCBmZXRjaChgJHtUUkVFfT8ke3BhcmFtc31gKSlcbiAgaWYgKCFBcnJheS5pc0FycmF5KGRhdGEuZmlsZXMpKSB0aHJvdyBuZXcgRXJyb3IoJ1x1NzZFRVx1NUY1NVx1NTIxN1x1ODg2OFx1NjgzQ1x1NUYwRlx1NjVFMFx1NjU0OCcpXG4gIHJldHVybiBkYXRhLmZpbGVzXG59XG5cbmFzeW5jIGZ1bmN0aW9uIG9wZW5GaWxlKHJvb3QsIGZpbGUpIHtcbiAgY29uc3QgZGF0YSA9IGF3YWl0IHJlYWRKc29uKGF3YWl0IGZldGNoKEZJTEUsIHtcbiAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICBoZWFkZXJzOiB7ICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicgfSxcbiAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHJvb3QsIHBhdGg6IGZpbGUucGF0aCB9KSxcbiAgfSkpXG4gIGNvbnN0IGNvbnRlbnQgPSBkYXRhLmNvbnRlbnQgPz8gJydcbiAgY29uc3QgZXhpc3RpbmcgPSBzdGF0ZS50YWJzLmZpbmQoKHRhYikgPT4gdGFiLnBhdGggPT09IGZpbGUucGF0aCAmJiB0YWIucm9vdCA9PT0gcm9vdClcbiAgaWYgKCFleGlzdGluZykge1xuICAgIHN0YXRlLnRhYnMgPSBbLi4uc3RhdGUudGFicywge1xuICAgICAgbmFtZTogZmlsZS5uYW1lLFxuICAgICAgcGF0aDogZmlsZS5wYXRoLFxuICAgICAgcm9vdCxcbiAgICAgIGNvbnRlbnQsXG4gICAgICBzYXZlZDogY29udGVudCxcbiAgICB9XVxuICB9XG4gIHN0YXRlLmFjdGl2ZVBhdGggPSBmaWxlLnBhdGhcbiAgc3RhdGUuZWRpdG9yQ29sbGFwc2VkID0gZmFsc2VcbiAgbm90aWZ5KClcbn1cblxuYXN5bmMgZnVuY3Rpb24gb3BlbkluU3lzdGVtKHRhYikge1xuICBhd2FpdCByZWFkSnNvbihhd2FpdCBmZXRjaChPUEVOX1NZU1RFTSwge1xuICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgIGhlYWRlcnM6IHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9LFxuICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcm9vdDogdGFiLnJvb3QsIHBhdGg6IHRhYi5wYXRoIH0pLFxuICB9KSlcbn1cblxuZnVuY3Rpb24gVHJlZU5vZGUoeyBmaWxlLCBkZXB0aCwgcm9vdCB9KSB7XG4gIGNvbnN0IGN1cnJlbnQgPSB1c2VTdG9yZSgpXG4gIGNvbnN0IFtvcGVuLCBzZXRPcGVuXSA9IHVzZVN0YXRlKGZhbHNlKVxuICBjb25zdCBbY2hpbGRyZW4sIHNldENoaWxkcmVuXSA9IHVzZVN0YXRlKG51bGwpXG4gIGNvbnN0IFtlcnJvciwgc2V0RXJyb3JdID0gdXNlU3RhdGUoJycpXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFmaWxlLmlzRGlyZWN0b3J5IHx8ICFvcGVuIHx8IGNoaWxkcmVuICE9PSBudWxsKSByZXR1cm5cbiAgICBsZXQgY2FuY2VsbGVkID0gZmFsc2VcbiAgICBsaXN0RGlyKHJvb3QsIGZpbGUucGF0aCkudGhlbigoZmlsZXMpID0+IHtcbiAgICAgIGlmICghY2FuY2VsbGVkKSB7IHNldENoaWxkcmVuKGZpbGVzKTsgc2V0RXJyb3IoJycpIH1cbiAgICB9KS5jYXRjaCgocmVhc29uKSA9PiB7XG4gICAgICBpZiAoIWNhbmNlbGxlZCkgc2V0RXJyb3IocmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6ICdcdTY1RTBcdTZDRDVcdThCRkJcdTUzRDZcdTc2RUVcdTVGNTUnKVxuICAgIH0pXG4gICAgcmV0dXJuICgpID0+IHsgY2FuY2VsbGVkID0gdHJ1ZSB9XG4gIH0sIFtvcGVuLCBmaWxlLnBhdGgsIGZpbGUuaXNEaXJlY3RvcnksIHJvb3QsIGNoaWxkcmVuXSlcblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChSZWFjdC5GcmFnbWVudCwgbnVsbCxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgIGNsYXNzTmFtZTogYHdmLXJvdyR7Y3VycmVudC5hY3RpdmVQYXRoID09PSBmaWxlLnBhdGggPyAnIGlzLWFjdGl2ZScgOiAnJ30ke29wZW4gPyAnIGlzLW9wZW4nIDogJyd9YCxcbiAgICAgIHN0eWxlOiB7IHBhZGRpbmdMZWZ0OiBgJHsxMCArIGRlcHRoICogMTR9cHhgIH0sXG4gICAgICBvbkNsaWNrOiAoKSA9PiB7XG4gICAgICAgIGlmIChmaWxlLmlzRGlyZWN0b3J5KSBzZXRPcGVuKCh2YWx1ZSkgPT4gIXZhbHVlKVxuICAgICAgICBlbHNlIG9wZW5GaWxlKHJvb3QsIGZpbGUpXG4gICAgICB9LFxuICAgIH0sXG4gICAgICBmaWxlLmlzRGlyZWN0b3J5XG4gICAgICAgID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiBgd2YtdHVybiR7b3BlbiA/ICcgaXMtb3BlbicgOiAnJ31gIH0sIHVpSWNvbignY2hldnJvbicpKVxuICAgICAgICA6IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXR1cm4nIH0pLFxuICAgICAgZmlsZS5pc0RpcmVjdG9yeSA/IGZvbGRlckdseXBoKG9wZW4pIDogZmlsZUdseXBoKGZpbGUubmFtZSksXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6ICd3Zi1uYW1lJyB9LCBmaWxlLm5hbWUpLFxuICAgICksXG4gICAgZXJyb3IgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLWVycm9yJywgc3R5bGU6IHsgbWFyZ2luTGVmdDogYCR7MjQgKyBkZXB0aCAqIDE0fXB4YCB9IH0sIGVycm9yKSA6IG51bGwsXG4gICAgb3BlbiAmJiBjaGlsZHJlbiA/IGNoaWxkcmVuLm1hcCgoY2hpbGQpID0+IFJlYWN0LmNyZWF0ZUVsZW1lbnQoVHJlZU5vZGUsIHtcbiAgICAgIGtleTogY2hpbGQucGF0aCxcbiAgICAgIGZpbGU6IGNoaWxkLFxuICAgICAgZGVwdGg6IGRlcHRoICsgMSxcbiAgICAgIHJvb3QsXG4gICAgfSkpIDogbnVsbCxcbiAgKVxufVxuXG5mdW5jdGlvbiBGaWxlVHJlZSgpIHtcbiAgY29uc3QgY3VycmVudCA9IHVzZVN0b3JlKClcbiAgY29uc3QgW2ZpbGVzLCBzZXRGaWxlc10gPSB1c2VTdGF0ZShbXSlcbiAgY29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSB1c2VTdGF0ZSgnJylcbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUodHJ1ZSlcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBsZXQgY2FuY2VsbGVkID0gZmFsc2VcbiAgICBzZXRMb2FkaW5nKHRydWUpXG4gICAgbGlzdERpcihjdXJyZW50LnJvb3QsICcuJykudGhlbigoaXRlbXMpID0+IHtcbiAgICAgIGlmICghY2FuY2VsbGVkKSB7IHNldEZpbGVzKGl0ZW1zKTsgc2V0RXJyb3IoJycpOyBzZXRMb2FkaW5nKGZhbHNlKSB9XG4gICAgfSkuY2F0Y2goKHJlYXNvbikgPT4ge1xuICAgICAgaWYgKCFjYW5jZWxsZWQpIHtcbiAgICAgICAgc2V0RmlsZXMoW10pXG4gICAgICAgIHNldEVycm9yKHJlYXNvbiBpbnN0YW5jZW9mIEVycm9yID8gcmVhc29uLm1lc3NhZ2UgOiAnXHU2NUUwXHU2Q0Q1XHU4QkZCXHU1M0Q2XHU1REU1XHU0RjVDXHU1MzNBJylcbiAgICAgICAgc2V0TG9hZGluZyhmYWxzZSlcbiAgICAgIH1cbiAgICB9KVxuICAgIHJldHVybiAoKSA9PiB7IGNhbmNlbGxlZCA9IHRydWUgfVxuICB9LCBbY3VycmVudC5yb290XSlcblxuICBpZiAoY3VycmVudC5zZXR0aW5nc09wZW4pIHtcbiAgICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChGaWxlU2V0dGluZ3NQYWdlLCB7XG4gICAgICBvbkJhY2s6ICgpID0+IHsgc3RhdGUuc2V0dGluZ3NPcGVuID0gZmFsc2U7IG5vdGlmeSgpIH0sXG4gICAgICBvbkNoYW5nZTogKG5leHQpID0+IGFwcGx5VGhlbWUobmV4dC50aGVtZSksXG4gICAgfSlcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLXRyZWUnIH0sXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi10b29sYmFyJyB9LFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiAnd2YtdG9vbGJhci10aXRsZScgfSwgJ1x1NjU4N1x1NEVGNicpLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywge1xuICAgICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgICAgY2xhc3NOYW1lOiAnd2YtaWNvbi1idG4nLFxuICAgICAgICB0aXRsZTogJ1x1OEJCRVx1N0Y2RScsXG4gICAgICAgIG9uQ2xpY2s6ICgpID0+IHsgc3RhdGUuc2V0dGluZ3NPcGVuID0gdHJ1ZTsgbm90aWZ5KCkgfSxcbiAgICAgIH0sIHVpSWNvbignZ2VhcicpKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHsgdHlwZTogJ2J1dHRvbicsIGNsYXNzTmFtZTogJ3dmLWljb24tYnRuJywgdGl0bGU6ICdcdTUxNzNcdTk1RURcdTY1ODdcdTRFRjZcdTY4MTEnLCBvbkNsaWNrOiBjbG9zZVBhbmVsIH0sIHVpSWNvbignY2xvc2UnKSksXG4gICAgKSxcbiAgICBlcnJvciA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtZXJyb3InIH0sIGBcdTY1RTBcdTZDRDVcdThCRkJcdTUzRDZcdTY3MkNcdTU3MzBcdTVERTVcdTRGNUNcdTUzM0FcdUZGMUEke2Vycm9yfWApIDogbnVsbCxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGNsYXNzTmFtZTogJ3dmLWxpc3QnIH0sXG4gICAgICBmaWxlcy5tYXAoKGZpbGUpID0+IFJlYWN0LmNyZWF0ZUVsZW1lbnQoVHJlZU5vZGUsIHsga2V5OiBmaWxlLnBhdGgsIGZpbGUsIGRlcHRoOiAwLCByb290OiBjdXJyZW50LnJvb3QgfSkpLFxuICAgICAgbG9hZGluZyA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtbXV0ZWQnIH0sICdcdTZCNjNcdTU3MjhcdThCRkJcdTUzRDZcdTVERTVcdTRGNUNcdTUzM0FcdTIwMjYnKSA6IG51bGwsXG4gICAgICAhbG9hZGluZyAmJiAhZXJyb3IgJiYgZmlsZXMubGVuZ3RoID09PSAwID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1tdXRlZCcgfSwgYFx1NkI2NFx1NzZFRVx1NUY1NVx1NEUzQVx1N0E3QSR7Y3VycmVudC5yb290ID8gYFx1RkYwOCR7Y3VycmVudC5yb290fVx1RkYwOWAgOiAnJ31gKSA6IG51bGwsXG4gICAgKSxcbiAgKVxufVxuXG5mdW5jdGlvbiBjbG9zZVRhYih0YWIpIHtcbiAgY29uc3QgZGlydHkgPSB0YWIuY29udGVudCAhPT0gdGFiLnNhdmVkXG4gIGlmIChkaXJ0eSAmJiAhd2luZG93LmNvbmZpcm0oYCR7dGFiLm5hbWV9IFx1NjcwOVx1NjcyQVx1NEZERFx1NUI1OFx1NzY4NFx1NjZGNFx1NjUzOVx1RkYwQ1x1Nzg2RVx1NUI5QVx1NTE3M1x1OTVFRFx1RkYxRmApKSByZXR1cm5cbiAgc3RhdGUudGFicyA9IHN0YXRlLnRhYnMuZmlsdGVyKChpdGVtKSA9PiBpdGVtLnBhdGggIT09IHRhYi5wYXRoIHx8IGl0ZW0ucm9vdCAhPT0gdGFiLnJvb3QpXG4gIGlmIChzdGF0ZS5hY3RpdmVQYXRoID09PSB0YWIucGF0aCkgc3RhdGUuYWN0aXZlUGF0aCA9IHN0YXRlLnRhYnMuYXQoLTEpPy5wYXRoID8/IG51bGxcbiAgbm90aWZ5KClcbn1cblxuZnVuY3Rpb24gYWN0aXZlVGFiKCkge1xuICByZXR1cm4gc3RhdGUudGFicy5maW5kKCh0YWIpID0+IHRhYi5wYXRoID09PSBzdGF0ZS5hY3RpdmVQYXRoKSA/PyBudWxsXG59XG5cbmZ1bmN0aW9uIGlzU2F2ZUhvdGtleShldmVudCkge1xuICBpZiAoIShldmVudC5jdHJsS2V5IHx8IGV2ZW50Lm1ldGFLZXkpIHx8IGV2ZW50LmFsdEtleSB8fCBldmVudC5zaGlmdEtleSB8fCBldmVudC5yZXBlYXQpIHJldHVybiBmYWxzZVxuICByZXR1cm4gZXZlbnQuY29kZSA9PT0gJ0tleVMnIHx8IFN0cmluZyhldmVudC5rZXkpLnRvTG93ZXJDYXNlKCkgPT09ICdzJ1xufVxuXG5mdW5jdGlvbiB0YWJDb250ZW50KHRhYikge1xuICBjb25zdCBhcmVhID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcigndGV4dGFyZWEud2YtY29kZScpXG4gIGlmIChhcmVhICYmIHN0YXRlLmFjdGl2ZVBhdGggPT09IHRhYi5wYXRoKSByZXR1cm4gYXJlYS52YWx1ZVxuICByZXR1cm4gdGFiPy5jb250ZW50ID8/ICcnXG59XG5cbmFzeW5jIGZ1bmN0aW9uIHNhdmVUYWIodGFiKSB7XG4gIGlmICghdGFiKSByZXR1cm5cbiAgaWYgKHN0YXRlLmFnZW50UnVubmluZykgdGhyb3cgbmV3IEVycm9yKCdcdTY2N0FcdTgwRkRcdTRGNTNcdTc1MUZcdTYyMTBcdTRFMkRcdUZGMENcdTY2ODJcdTRFMERcdTgwRkRcdTRGRERcdTVCNTgnKVxuICBjb25zdCBjb250ZW50ID0gdGFiQ29udGVudCh0YWIpXG4gIGNvbnN0IGNvbnRyb2xsZXIgPSB0eXBlb2YgQWJvcnRDb250cm9sbGVyID09PSAnZnVuY3Rpb24nID8gbmV3IEFib3J0Q29udHJvbGxlcigpIDogbnVsbFxuICBjb25zdCB0aW1lciA9IGNvbnRyb2xsZXIgPyB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiBjb250cm9sbGVyLmFib3J0KCksIDIwMDAwKSA6IDBcbiAgdHJ5IHtcbiAgICBjb25zdCBwYXlsb2FkID0gSlNPTi5zdHJpbmdpZnkoeyByb290OiB0YWIucm9vdCwgcGF0aDogdGFiLnBhdGgsIGNvbnRlbnQgfSlcbiAgICBjb25zdCBoZWFkZXJzID0geyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH1cbiAgICBsZXQgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChXUklURSwgeyBtZXRob2Q6ICdQT1NUJywgaGVhZGVycywgYm9keTogcGF5bG9hZCwgc2lnbmFsOiBjb250cm9sbGVyPy5zaWduYWwgfSlcbiAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICByZXNwb25zZSA9IGF3YWl0IGZldGNoKEZJTEUsIHsgbWV0aG9kOiAnUE9TVCcsIGhlYWRlcnMsIGJvZHk6IHBheWxvYWQsIHNpZ25hbDogY29udHJvbGxlcj8uc2lnbmFsIH0pXG4gICAgfVxuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZWFkSnNvbihyZXNwb25zZSlcbiAgICBpZiAoZGF0YS5zYXZlZCAhPT0gdHJ1ZSkgdGhyb3cgbmV3IEVycm9yKCdcdTc4QzFcdTc2RDhcdTY3MkFcdTc4NkVcdThCQTRcdTUxOTlcdTUxNjVcdUZGMENcdThCRjdcdTkxQ0RcdTU0MkYgZHNoIHdlYiBcdTU0MEVcdTUxOERcdTRGRERcdTVCNTgnKVxuICAgIHN0YXRlLnRhYnMgPSBzdGF0ZS50YWJzLm1hcCgoaXRlbSkgPT4gKFxuICAgICAgaXRlbS5wYXRoID09PSB0YWIucGF0aCAmJiBpdGVtLnJvb3QgPT09IHRhYi5yb290XG4gICAgICAgID8geyAuLi5pdGVtLCBjb250ZW50LCBzYXZlZDogY29udGVudCB9XG4gICAgICAgIDogaXRlbVxuICAgICkpXG4gICAgbm90aWZ5KClcbiAgfSBmaW5hbGx5IHtcbiAgICBpZiAodGltZXIpIHdpbmRvdy5jbGVhclRpbWVvdXQodGltZXIpXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVBY3RpdmVGcm9tS2V5Ym9hcmQoZXZlbnQpIHtcbiAgaWYgKCFpc1NhdmVIb3RrZXkoZXZlbnQpKSByZXR1cm5cbiAgY29uc3QgdGFiID0gYWN0aXZlVGFiKClcbiAgaWYgKCF0YWIpIHJldHVyblxuICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXG4gIGV2ZW50LnN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbj8uKClcbiAgaWYgKHN0YXRlLmFnZW50UnVubmluZykgcmV0dXJuXG4gIHNhdmVUYWIodGFiKS5jYXRjaCgocmVhc29uKSA9PiB7XG4gICAgY29uc3QgbWVzc2FnZSA9IHJlYXNvbj8ubmFtZSA9PT0gJ0Fib3J0RXJyb3InID8gJ1x1NEZERFx1NUI1OFx1OEQ4NVx1NjVGNicgOiAocmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6ICdcdTRGRERcdTVCNThcdTU5MzFcdThEMjUnKVxuICAgIHdpbmRvdy5hbGVydChtZXNzYWdlKVxuICB9KVxufVxuXG5mdW5jdGlvbiBsaW5lTGFiZWxzKHRleHQpIHtcbiAgY29uc3QgY291bnQgPSAoU3RyaW5nKHRleHQpLm1hdGNoKC9cXG4vZyk/Lmxlbmd0aCA/PyAwKSArIDFcbiAgbGV0IG91dCA9ICcxJ1xuICBmb3IgKGxldCBpbmRleCA9IDI7IGluZGV4IDw9IGNvdW50OyBpbmRleCArPSAxKSBvdXQgKz0gYFxcbiR7aW5kZXh9YFxuICByZXR1cm4gb3V0XG59XG5cbmZ1bmN0aW9uIENvZGVFZGl0b3IoeyB0YWIgfSkge1xuICBjb25zdCBjdXJyZW50ID0gdXNlU3RvcmUoKVxuICBjb25zdCBsb2NrZWQgPSBjdXJyZW50LmFnZW50UnVubmluZ1xuICBjb25zdCBwcmVSZWYgPSB1c2VSZWYobnVsbClcbiAgY29uc3QgYXJlYVJlZiA9IHVzZVJlZihudWxsKVxuICBjb25zdCBndXR0ZXJSZWYgPSB1c2VSZWYobnVsbClcbiAgZnVuY3Rpb24gc3luY1Njcm9sbCgpIHtcbiAgICBpZiAocHJlUmVmLmN1cnJlbnQgJiYgYXJlYVJlZi5jdXJyZW50KSB7XG4gICAgICBwcmVSZWYuY3VycmVudC5zY3JvbGxUb3AgPSBhcmVhUmVmLmN1cnJlbnQuc2Nyb2xsVG9wXG4gICAgICBwcmVSZWYuY3VycmVudC5zY3JvbGxMZWZ0ID0gYXJlYVJlZi5jdXJyZW50LnNjcm9sbExlZnRcbiAgICB9XG4gICAgaWYgKGd1dHRlclJlZi5jdXJyZW50ICYmIGFyZWFSZWYuY3VycmVudCkge1xuICAgICAgZ3V0dGVyUmVmLmN1cnJlbnQuc2Nyb2xsVG9wID0gYXJlYVJlZi5jdXJyZW50LnNjcm9sbFRvcFxuICAgIH1cbiAgfVxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6IGB3Zi1jb2RlLXdyYXAke2xvY2tlZCA/ICcgaXMtcmVhZG9ubHknIDogJyd9YCB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3ByZScsIHsgcmVmOiBndXR0ZXJSZWYsIGNsYXNzTmFtZTogJ3dmLWd1dHRlcicsICdhcmlhLWhpZGRlbic6IHRydWUgfSwgbGluZUxhYmVscyh0YWIuY29udGVudCA/PyAnJykpLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3ByZScsIHtcbiAgICAgIHJlZjogcHJlUmVmLFxuICAgICAgY2xhc3NOYW1lOiAnd2YtY29kZS1obCcsXG4gICAgICAnYXJpYS1oaWRkZW4nOiB0cnVlLFxuICAgICAgZGFuZ2Vyb3VzbHlTZXRJbm5lckhUTUw6IHsgX19odG1sOiBgJHtoaWdobGlnaHRDb2RlKHRhYi5jb250ZW50ID8/ICcnLCB0YWIucGF0aCl9XFxuYCB9LFxuICAgIH0pLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3RleHRhcmVhJywge1xuICAgICAgcmVmOiBhcmVhUmVmLFxuICAgICAgY2xhc3NOYW1lOiAnd2YtY29kZScsXG4gICAgICB2YWx1ZTogdGFiLmNvbnRlbnQgPz8gJycsXG4gICAgICBzcGVsbENoZWNrOiBmYWxzZSxcbiAgICAgIHJlYWRPbmx5OiBsb2NrZWQsXG4gICAgICB0aXRsZTogbG9ja2VkID8gJ1x1NjY3QVx1ODBGRFx1NEY1M1x1NzUxRlx1NjIxMFx1NEUyRFx1RkYwQ1x1NzUzQlx1Njc3Rlx1NEUzQVx1NTNFQVx1OEJGQicgOiAnQ3RybCtTIFx1NEZERFx1NUI1OCcsXG4gICAgICBvblNjcm9sbDogc3luY1Njcm9sbCxcbiAgICAgIG9uS2V5RG93bjogbG9ja2VkID8gdW5kZWZpbmVkIDogc2F2ZUFjdGl2ZUZyb21LZXlib2FyZCxcbiAgICAgIG9uQ2hhbmdlOiBsb2NrZWQgPyB1bmRlZmluZWQgOiAoZXZlbnQpID0+IHtcbiAgICAgICAgY29uc3QgY29udGVudCA9IGV2ZW50LnRhcmdldC52YWx1ZVxuICAgICAgICBzdGF0ZS50YWJzID0gc3RhdGUudGFicy5tYXAoKGl0ZW0pID0+IChcbiAgICAgICAgICBpdGVtLnBhdGggPT09IHRhYi5wYXRoICYmIGl0ZW0ucm9vdCA9PT0gdGFiLnJvb3QgPyB7IC4uLml0ZW0sIGNvbnRlbnQgfSA6IGl0ZW1cbiAgICAgICAgKSlcbiAgICAgICAgbm90aWZ5KClcbiAgICAgIH0sXG4gICAgfSksXG4gIClcbn1cblxuZnVuY3Rpb24gRWRpdG9yKCkge1xuICBjb25zdCBjdXJyZW50ID0gdXNlU3RvcmUoKVxuICBjb25zdCBhY3RpdmUgPSBjdXJyZW50LnRhYnMuZmluZCgodGFiKSA9PiB0YWIucGF0aCA9PT0gY3VycmVudC5hY3RpdmVQYXRoKVxuICBpZiAoIWN1cnJlbnQudGFicy5sZW5ndGgpIHJldHVybiBudWxsXG4gIGNvbnN0IGxpZ2h0ID0gY3VycmVudC50aGVtZSA9PT0gJ2xpZ2h0J1xuICBjb25zdCBmb2xsb3dIYXJuZXNzID0gY3VycmVudC50aGVtZU1vZGUgPT09ICdzeXN0ZW0nXG4gIGNvbnN0IHRoZW1lQ2xhc3MgPSBmb2xsb3dIYXJuZXNzID8gJycgOiAobGlnaHQgPyAnIGlzLWxpZ2h0JyA6ICcgaXMtZGFyaycpXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdhc2lkZScsIHtcbiAgICBjbGFzc05hbWU6IGB3Zi1lZGl0b3Ike3RoZW1lQ2xhc3N9YCxcbiAgICAnYXJpYS1sYWJlbCc6ICdcdTVERTVcdTRGNUNcdTUzM0FcdTdGMTZcdThGOTFcdTU2NjgnLFxuICB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtdGFicycgfSxcbiAgICAgIGN1cnJlbnQudGFicy5tYXAoKHRhYikgPT4ge1xuICAgICAgICBjb25zdCBkaXJ0eSA9IHRhYi5jb250ZW50ICE9PSB0YWIuc2F2ZWRcbiAgICAgICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgICAgICBrZXk6IGAke3RhYi5yb290fToke3RhYi5wYXRofWAsXG4gICAgICAgICAgY2xhc3NOYW1lOiBgd2YtdGFiJHt0YWIucGF0aCA9PT0gY3VycmVudC5hY3RpdmVQYXRoID8gJyBpcy1hY3RpdmUnIDogJyd9JHtkaXJ0eSA/ICcgaXMtZGlydHknIDogJyd9YCxcbiAgICAgICAgfSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6IGB3Zi1kaXJ0eSR7ZGlydHkgPyAnIGlzLW9uJyA6ICcnfWAsIHRpdGxlOiBkaXJ0eSA/ICdcdTY3MkFcdTRGRERcdTVCNTgnIDogJycgfSksXG4gICAgICAgICAgZmlsZUdseXBoKHRhYi5uYW1lKSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7IHR5cGU6ICdidXR0b24nLCBjbGFzc05hbWU6ICd3Zi10YWItdGl0bGUnLCB0aXRsZTogdGFiLnBhdGgsIG9uQ2xpY2s6ICgpID0+IHsgc3RhdGUuYWN0aXZlUGF0aCA9IHRhYi5wYXRoOyBub3RpZnkoKSB9IH0sIHRhYi5uYW1lKSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7IHR5cGU6ICdidXR0b24nLCBjbGFzc05hbWU6ICd3Zi10YWItY2xvc2UnLCB0aXRsZTogJ1x1NTE3M1x1OTVFRCcsIG9uQ2xpY2s6IChldmVudCkgPT4geyBldmVudC5zdG9wUHJvcGFnYXRpb24oKTsgY2xvc2VUYWIodGFiKSB9IH0sIHVpSWNvbignY2xvc2UnKSksXG4gICAgICAgIClcbiAgICAgIH0pLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi1lZGl0b3ItYWN0aW9ucycgfSxcbiAgICAgICAgY3VycmVudC5hZ2VudFJ1bm5pbmcgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBjbGFzc05hbWU6ICd3Zi1yZWFkb25seS1jaGlwJywgdGl0bGU6ICdcdTY2N0FcdTgwRkRcdTRGNTNcdTc1MUZcdTYyMTBcdTRFMkRcdUZGMENcdTc1M0JcdTY3N0ZcdTRFM0FcdTUzRUFcdThCRkInIH0sICdcdTUzRUFcdThCRkInKSA6IG51bGwsXG4gICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcbiAgICAgICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgICAgICBjbGFzc05hbWU6IGB3Zi1mb2xsb3ctYnRuJHtmb2xsb3dIYXJuZXNzID8gJyBpcy1vbicgOiAnJ31gLFxuICAgICAgICAgIHRpdGxlOiAnXHU4RERGXHU5NjhGIEhhcm5lc3MgXHU2RDQ1XHU4MjcyIC8gXHU2REYxXHU4MjcyJyxcbiAgICAgICAgICBvbkNsaWNrOiAoKSA9PiBhcHBseVRoZW1lKCdzeXN0ZW0nKSxcbiAgICAgICAgfSwgdWlJY29uKCdkaXNwbGF5JyksICdcdThEREZcdTk2OEZIYXJuZXNzJyksXG4gICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcbiAgICAgICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgICAgICBjbGFzc05hbWU6IGB3Zi1pY29uLWJ0biR7IWZvbGxvd0hhcm5lc3MgJiYgIWxpZ2h0ID8gJyBpcy1vbicgOiAnJ31gLFxuICAgICAgICAgIHRpdGxlOiAnXHU2REYxXHU4MjcyJyxcbiAgICAgICAgICBvbkNsaWNrOiAoKSA9PiBhcHBseVRoZW1lKCdkYXJrJyksXG4gICAgICAgIH0sIHVpSWNvbignbW9vbicpKSxcbiAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywge1xuICAgICAgICAgIHR5cGU6ICdidXR0b24nLFxuICAgICAgICAgIGNsYXNzTmFtZTogYHdmLWljb24tYnRuJHshZm9sbG93SGFybmVzcyAmJiBsaWdodCA/ICcgaXMtb24nIDogJyd9YCxcbiAgICAgICAgICB0aXRsZTogJ1x1NkQ0NVx1ODI3MicsXG4gICAgICAgICAgb25DbGljazogKCkgPT4gYXBwbHlUaGVtZSgnbGlnaHQnKSxcbiAgICAgICAgfSwgdWlJY29uKCdzdW4nKSksXG4gICAgICAgIGFjdGl2ZSA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHtcbiAgICAgICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgICAgICBjbGFzc05hbWU6IGB3Zi1pY29uLWJ0biR7YWN0aXZlLmNvbnRlbnQgIT09IGFjdGl2ZS5zYXZlZCA/ICcgaXMtb24nIDogJyd9YCxcbiAgICAgICAgICB0aXRsZTogY3VycmVudC5hZ2VudFJ1bm5pbmcgPyAnXHU2NjdBXHU4MEZEXHU0RjUzXHU3NTFGXHU2MjEwXHU0RTJEXHVGRjBDXHU2NjgyXHU0RTBEXHU4MEZEXHU0RkREXHU1QjU4JyA6ICdcdTRGRERcdTVCNTggKEN0cmwrUyknLFxuICAgICAgICAgIGRpc2FibGVkOiBjdXJyZW50LmFnZW50UnVubmluZyxcbiAgICAgICAgICBvbkNsaWNrOiAoKSA9PiBzYXZlVGFiKGFjdGl2ZSkuY2F0Y2goKHJlYXNvbikgPT4gd2luZG93LmFsZXJ0KHJlYXNvbiBpbnN0YW5jZW9mIEVycm9yID8gcmVhc29uLm1lc3NhZ2UgOiAnXHU0RkREXHU1QjU4XHU1OTMxXHU4RDI1JykpLFxuICAgICAgICB9LCB1aUljb24oJ3NhdmUnKSkgOiBudWxsLFxuICAgICAgICBhY3RpdmUgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICAgICAgdHlwZTogJ2J1dHRvbicsXG4gICAgICAgICAgY2xhc3NOYW1lOiAnd2YtaWNvbi1idG4nLFxuICAgICAgICAgIHRpdGxlOiAnXHU1NzI4XHU3Q0ZCXHU3RURGXHU5RUQ4XHU4QkE0XHU4RjZGXHU0RUY2XHU0RTJEXHU2MjUzXHU1RjAwJyxcbiAgICAgICAgICBvbkNsaWNrOiAoKSA9PiBvcGVuSW5TeXN0ZW0oYWN0aXZlKS5jYXRjaCgocmVhc29uKSA9PiB3aW5kb3cuYWxlcnQocmVhc29uIGluc3RhbmNlb2YgRXJyb3IgPyByZWFzb24ubWVzc2FnZSA6ICdcdTY1RTBcdTZDRDVcdThDMDNcdTc1MjhcdTdDRkJcdTdFREZcdTYyNTNcdTVGMDAnKSksXG4gICAgICAgIH0sIHVpSWNvbignZXh0ZXJuYWwnKSkgOiBudWxsLFxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdidXR0b24nLCB7XG4gICAgICAgICAgdHlwZTogJ2J1dHRvbicsXG4gICAgICAgICAgY2xhc3NOYW1lOiAnd2YtaWNvbi1idG4nLFxuICAgICAgICAgIHRpdGxlOiAnXHU2Mjk4XHU1M0UwXHU3NTNCXHU2NzdGJyxcbiAgICAgICAgICBvbkNsaWNrOiBjb2xsYXBzZUVkaXRvcixcbiAgICAgICAgfSwgdWlJY29uKCdjb2xsYXBzZScpKSxcbiAgICAgICksXG4gICAgKSxcbiAgICBhY3RpdmUgPyBSZWFjdC5jcmVhdGVFbGVtZW50KENvZGVFZGl0b3IsIHsgdGFiOiBhY3RpdmUsIGtleTogYCR7YWN0aXZlLnJvb3R9OiR7YWN0aXZlLnBhdGh9YCB9KSA6IG51bGwsXG4gIClcbn1cblxuZnVuY3Rpb24gVGVybWluYWxQYW5lbCgpIHtcbiAgY29uc3QgY3VycmVudCA9IHVzZVN0b3JlKClcbiAgY29uc3QgW3N0YXR1cywgc2V0U3RhdHVzXSA9IHVzZVN0YXRlKHsgY29ubmVjdGVkOiBmYWxzZSwgY3dkOiAnJywgc2hlbGw6ICcnIH0pXG4gIGNvbnN0IFtjb21tYW5kLCBzZXRDb21tYW5kXSA9IHVzZVN0YXRlKCcnKVxuICBjb25zdCBbbG9nLCBzZXRMb2ddID0gdXNlU3RhdGUoJ1x1NkI2M1x1NTcyOFx1OEZERVx1NjNBNVx1NURFNVx1NEY1Q1x1NTMzQVx1N0VDOFx1N0FFRlx1MjAyNicpXG4gIGNvbnN0IFtidXN5LCBzZXRCdXN5XSA9IHVzZVN0YXRlKGZhbHNlKVxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHF1ZXJ5ID0gY3VycmVudC5yb290ID8gYD9yb290PSR7ZW5jb2RlVVJJQ29tcG9uZW50KGN1cnJlbnQucm9vdCl9YCA6ICcnXG4gICAgZmV0Y2goYCR7VEVSTUlOQUx9JHtxdWVyeX1gKVxuICAgICAgLnRoZW4ocmVhZEpzb24pXG4gICAgICAudGhlbigoZGF0YSkgPT4ge1xuICAgICAgICBzZXRTdGF0dXMoZGF0YSlcbiAgICAgICAgc2V0TG9nKGBcdTVERjJcdThGREVcdTYzQTVcdTUyMzAgJHtkYXRhLmN3ZH1cXG5cdTRGN0ZcdTc1MjggJHtkYXRhLnNoZWxsfVxcbmApXG4gICAgICB9KVxuICAgICAgLmNhdGNoKChyZWFzb24pID0+IHNldExvZyhgXHU3RUM4XHU3QUVGXHU4RkRFXHU2M0E1XHU1OTMxXHU4RDI1XHVGRjFBJHtyZWFzb24gaW5zdGFuY2VvZiBFcnJvciA/IHJlYXNvbi5tZXNzYWdlIDogU3RyaW5nKHJlYXNvbil9YCkpXG4gIH0sIFtjdXJyZW50LnJvb3RdKVxuICBhc3luYyBmdW5jdGlvbiBydW4oKSB7XG4gICAgY29uc3QgdGV4dCA9IGNvbW1hbmQudHJpbSgpXG4gICAgaWYgKCF0ZXh0IHx8IGJ1c3kpIHJldHVyblxuICAgIHNldEJ1c3kodHJ1ZSlcbiAgICBzZXRMb2coKHZhbHVlKSA9PiBgJHt2YWx1ZX1cXG4kICR7dGV4dH1cXG5gKVxuICAgIHNldENvbW1hbmQoJycpXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZWFkSnNvbihhd2FpdCBmZXRjaChURVJNSU5BTCwge1xuICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgaGVhZGVyczogeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgY29tbWFuZDogdGV4dCwgcm9vdDogY3VycmVudC5yb290IH0pLFxuICAgICAgfSkpXG4gICAgICBzZXRTdGF0dXMoKGN1cnJlbnRTdGF0dXMpID0+ICh7IC4uLmN1cnJlbnRTdGF0dXMsIGNvbm5lY3RlZDogdHJ1ZSwgY3dkOiBkYXRhLmN3ZCB8fCBjdXJyZW50U3RhdHVzLmN3ZCB9KSlcbiAgICAgIHNldExvZygodmFsdWUpID0+IGAke3ZhbHVlfSR7ZGF0YS5zdGRvdXQgfHwgJyd9JHtkYXRhLnN0ZGVyciB8fCAnJ31gKVxuICAgIH0gY2F0Y2ggKHJlYXNvbikge1xuICAgICAgc2V0TG9nKCh2YWx1ZSkgPT4gYCR7dmFsdWV9JHtyZWFzb24gaW5zdGFuY2VvZiBFcnJvciA/IHJlYXNvbi5tZXNzYWdlIDogU3RyaW5nKHJlYXNvbil9XFxuYClcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0QnVzeShmYWxzZSlcbiAgICB9XG4gIH1cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgY2xhc3NOYW1lOiAnd2YtdGVybWluYWwnIH0sXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBjbGFzc05hbWU6ICd3Zi10b29sYmFyJyB9LFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgY2xhc3NOYW1lOiBgd2YtaHViLWRvdCR7c3RhdHVzLmNvbm5lY3RlZCA/ICcgaXMtb24nIDogJyd9YCB9KSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IGNsYXNzTmFtZTogJ3dmLXRvb2xiYXItdGl0bGUnIH0sICdcdTdFQzhcdTdBRUYnKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicsIHsgdHlwZTogJ2J1dHRvbicsIGNsYXNzTmFtZTogJ3dmLWljb24tYnRuJywgdGl0bGU6ICdcdTUxNzNcdTk1RUQnLCBvbkNsaWNrOiBjbG9zZVBhbmVsIH0sIHVpSWNvbignY2xvc2UnKSksXG4gICAgKSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdwcmUnLCB7IGNsYXNzTmFtZTogJ3dmLXRlcm1pbmFsLWxvZycgfSwgbG9nKSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdpbnB1dCcsIHtcbiAgICAgIGNsYXNzTmFtZTogJ3dmLXRlcm1pbmFsLWlucHV0JyxcbiAgICAgIHZhbHVlOiBjb21tYW5kLFxuICAgICAgcGxhY2Vob2xkZXI6IGJ1c3kgPyAnXHU2QjYzXHU1NzI4XHU2MjY3XHU4ODRDXHUyMDI2JyA6ICdcdThGOTNcdTUxNjVcdTU0N0RcdTRFRTRcdTU0MEVcdTU2REVcdThGNjYnLFxuICAgICAgZGlzYWJsZWQ6IGJ1c3kgfHwgIXN0YXR1cy5jb25uZWN0ZWQsXG4gICAgICBvbkNoYW5nZTogKGV2ZW50KSA9PiBzZXRDb21tYW5kKGV2ZW50LnRhcmdldC52YWx1ZSksXG4gICAgICBvbktleURvd246IChldmVudCkgPT4geyBpZiAoZXZlbnQua2V5ID09PSAnRW50ZXInKSBydW4oKSB9LFxuICAgIH0pLFxuICApXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBJZGVMYXllcigpIHtcbiAgY29uc3QgY3VycmVudCA9IHVzZVN0b3JlKClcbiAgY29uc3QgdHJlZVJlZiA9IHVzZVJlZihudWxsKVxuICBjb25zdCBlZGl0b3JSZWYgPSB1c2VSZWYobnVsbClcbiAgY29uc3QgZmlsZXNPcGVuID0gY3VycmVudC5wYW5lbCA9PT0gJ2ZpbGVzJ1xuICBjb25zdCB0ZXJtaW5hbE9wZW4gPSBjdXJyZW50LnBhbmVsID09PSAndGVybWluYWwnXG4gIGNvbnN0IHNob3dUcmVlID0gKGZpbGVzT3BlbiB8fCB0ZXJtaW5hbE9wZW4gfHwgY3VycmVudC5jbG9zaW5nKSAmJiAhY3VycmVudC5zaWRlYmFyQ29sbGFwc2VkXG4gIGNvbnN0IGVkaXRvck9wZW4gPSBjdXJyZW50LnRhYnMubGVuZ3RoID4gMCAmJiAhY3VycmVudC5lZGl0b3JDb2xsYXBzZWRcbiAgY29uc3QgZWRpdG9ySGlkZGVuID0gY3VycmVudC50YWJzLmxlbmd0aCA+IDAgJiYgY3VycmVudC5lZGl0b3JDb2xsYXBzZWRcbiAgY29uc3QgZm9sbG93SGFybmVzcyA9IGN1cnJlbnQudGhlbWVNb2RlID09PSAnc3lzdGVtJ1xuICBjb25zdCB0aGVtZUNsYXNzID0gZm9sbG93SGFybmVzcyA/ICcnIDogKGN1cnJlbnQudGhlbWUgPT09ICdsaWdodCcgPyAnIGlzLWxpZ2h0JyA6ICcgaXMtZGFyaycpXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3Qgc3luYyA9ICgpID0+IHtcbiAgICAgIGlmIChnZXRQcmVmcygpLnRoZW1lICE9PSAnc3lzdGVtJykgcmV0dXJuXG4gICAgICBjb25zdCBuZXh0ID0gcmVzb2x2ZVRoZW1lKCdzeXN0ZW0nKVxuICAgICAgaWYgKHN0YXRlLnRoZW1lID09PSBuZXh0KSByZXR1cm5cbiAgICAgIHN0YXRlLnRoZW1lID0gbmV4dFxuICAgICAgbm90aWZ5KClcbiAgICB9XG4gICAgc3luYygpXG4gICAgcmV0dXJuIHdhdGNoSGFybmVzc1RoZW1lKHN5bmMpXG4gIH0sIFtdKVxuICB1c2VMYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHN5bmMgPSAoKSA9PiB7XG4gICAgICBjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtc2hlbGwtb3ZlcmxheV0nKVxuICAgICAgY29uc3QgZnJhbWUgPSBvdmVybGF5Py5wYXJlbnRFbGVtZW50XG4gICAgICBpZiAoIWZyYW1lKSByZXR1cm5cbiAgICAgIGNvbnN0IHJlZ2lvbiA9IGZyYW1lLnF1ZXJ5U2VsZWN0b3IoJ1tjbGFzcyo9XCJfcmVnaW9uQXJlYVwiXScpXG4gICAgICBjb25zdCBjZW50ZXIgPSBmcmFtZS5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwiX2NlbnRlckNvbFwiXScpIHx8IGZyYW1lLmNoaWxkcmVuWzFdXG4gICAgICBjb25zdCByZWdpb25XaWR0aCA9IHJlZ2lvbj8uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkud2lkdGggPz8gMFxuICAgICAgY29uc3QgY29sbGFwc2VkID0gZnJhbWUuaGFzQXR0cmlidXRlKCdkYXRhLXNpZGViYXItY29sbGFwc2VkJykgfHwgcmVnaW9uV2lkdGggPCA4OFxuICAgICAgaWYgKHN0YXRlLnNpZGViYXJDb2xsYXBzZWQgIT09IGNvbGxhcHNlZCkge1xuICAgICAgICBzdGF0ZS5zaWRlYmFyQ29sbGFwc2VkID0gY29sbGFwc2VkXG4gICAgICAgIG5vdGlmeSgpXG4gICAgICB9XG4gICAgICBjb25zdCB0cmVlID0gdHJlZVJlZi5jdXJyZW50XG4gICAgICBjb25zdCBlZGl0b3IgPSBlZGl0b3JSZWYuY3VycmVudFxuICAgICAgaWYgKHRyZWUgJiYgcmVnaW9uICYmIHNob3dUcmVlKSB7XG4gICAgICAgIGNvbnN0IGZyYW1lUmVjdCA9IGZyYW1lLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gICAgICAgIGNvbnN0IHJlZ2lvblJlY3QgPSByZWdpb24uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgICAgICAgdHJlZS5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnXG4gICAgICAgIHRyZWUuc3R5bGUudG9wID0gYCR7TWF0aC5tYXgoMCwgcmVnaW9uUmVjdC50b3AgLSBmcmFtZVJlY3QudG9wKX1weGBcbiAgICAgICAgdHJlZS5zdHlsZS5sZWZ0ID0gYCR7TWF0aC5tYXgoMCwgcmVnaW9uUmVjdC5sZWZ0IC0gZnJhbWVSZWN0LmxlZnQpfXB4YFxuICAgICAgICB0cmVlLnN0eWxlLndpZHRoID0gYCR7cmVnaW9uUmVjdC53aWR0aH1weGBcbiAgICAgICAgdHJlZS5zdHlsZS5oZWlnaHQgPSBgJHtyZWdpb25SZWN0LmhlaWdodH1weGBcbiAgICAgIH0gZWxzZSBpZiAodHJlZSkgdHJlZS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnXG4gICAgICBjb25zdCBmcmFtZVJlY3QgPSBmcmFtZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICAgICAgY29uc3Qgd2lkdGggPSBNYXRoLnJvdW5kKE1hdGgubWluKGZyYW1lUmVjdC53aWR0aCAqIDAuNDYsIDc2MCkpXG4gICAgICBpZiAoZWRpdG9yICYmIGVkaXRvck9wZW4gJiYgY2VudGVyKSB7XG4gICAgICAgIGVkaXRvci5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnXG4gICAgICAgIGVkaXRvci5zdHlsZS50b3AgPSAnMCdcbiAgICAgICAgZWRpdG9yLnN0eWxlLndpZHRoID0gYCR7d2lkdGh9cHhgXG4gICAgICAgIGNlbnRlci5zdHlsZS5tYXJnaW5SaWdodCA9IGAke3dpZHRofXB4YFxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaWYgKGVkaXRvcikgZWRpdG9yLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSdcbiAgICAgICAgaWYgKGNlbnRlcikgY2VudGVyLnN0eWxlLm1hcmdpblJpZ2h0ID0gZWRpdG9ySGlkZGVuID8gJzM2cHgnIDogJydcbiAgICAgIH1cbiAgICB9XG4gICAgc3luYygpXG4gICAgY29uc3Qgb2JzZXJ2ZXIgPSBuZXcgUmVzaXplT2JzZXJ2ZXIoc3luYylcbiAgICBjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtc2hlbGwtb3ZlcmxheV0nKVxuICAgIGNvbnN0IGZyYW1lID0gb3ZlcmxheT8ucGFyZW50RWxlbWVudFxuICAgIGlmIChmcmFtZSkgb2JzZXJ2ZXIub2JzZXJ2ZShmcmFtZSlcbiAgICBjb25zdCBhdHRyT2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcihzeW5jKVxuICAgIGlmIChmcmFtZSkgYXR0ck9ic2VydmVyLm9ic2VydmUoZnJhbWUsIHsgYXR0cmlidXRlczogdHJ1ZSwgYXR0cmlidXRlRmlsdGVyOiBbJ2RhdGEtc2lkZWJhci1jb2xsYXBzZWQnXSB9KVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jKVxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBvYnNlcnZlci5kaXNjb25uZWN0KClcbiAgICAgIGF0dHJPYnNlcnZlci5kaXNjb25uZWN0KClcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jKVxuICAgICAgY29uc3QgbmV4dEZyYW1lID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2RhdGEtc2hlbGwtb3ZlcmxheV0nKT8ucGFyZW50RWxlbWVudFxuICAgICAgY29uc3QgY2VudGVyID0gbmV4dEZyYW1lPy5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwiX2NlbnRlckNvbFwiXScpIHx8IG5leHRGcmFtZT8uY2hpbGRyZW5bMV1cbiAgICAgIGlmIChjZW50ZXIpIGNlbnRlci5zdHlsZS5tYXJnaW5SaWdodCA9ICcnXG4gICAgfVxuICB9LCBbc2hvd1RyZWUsIGZpbGVzT3BlbiwgdGVybWluYWxPcGVuLCBlZGl0b3JPcGVuLCBlZGl0b3JIaWRkZW4sIGN1cnJlbnQuY2xvc2luZywgY3VycmVudC5zaWRlYmFyQ29sbGFwc2VkXSlcbiAgaWYgKCFzaG93VHJlZSAmJiAhZWRpdG9yT3BlbiAmJiAhZWRpdG9ySGlkZGVuKSByZXR1cm4gbnVsbFxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChSZWFjdC5GcmFnbWVudCwgbnVsbCxcbiAgICBzaG93VHJlZSA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgIHJlZjogdHJlZVJlZixcbiAgICAgIGNsYXNzTmFtZTogYHdmLXRyZWUtc2xvdCR7Y3VycmVudC5jbG9zaW5nID8gJyBpcy1jbG9zaW5nJyA6ICcnfWAsXG4gICAgfSwgZmlsZXNPcGVuIHx8IChjdXJyZW50LmNsb3NpbmcgJiYgY3VycmVudC5wYW5lbCAhPT0gJ3Rlcm1pbmFsJylcbiAgICAgID8gUmVhY3QuY3JlYXRlRWxlbWVudChGaWxlVHJlZSlcbiAgICAgIDogUmVhY3QuY3JlYXRlRWxlbWVudChUZXJtaW5hbFBhbmVsKSkgOiBudWxsLFxuICAgIGVkaXRvck9wZW4gPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICByZWY6IGVkaXRvclJlZixcbiAgICAgIGNsYXNzTmFtZTogYHdmLWVkaXRvci1zbG90JHt0aGVtZUNsYXNzfWAsXG4gICAgfSwgUmVhY3QuY3JlYXRlRWxlbWVudChFZGl0b3IpKSA6IG51bGwsXG4gICAgZWRpdG9ySGlkZGVuID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnYnV0dG9uJywge1xuICAgICAgdHlwZTogJ2J1dHRvbicsXG4gICAgICBjbGFzc05hbWU6IGB3Zi1lZGl0b3ItcmVzdG9yZSR7dGhlbWVDbGFzc31gLFxuICAgICAgdGl0bGU6ICdcdTVDNTVcdTVGMDBcdTc1M0JcdTY3N0YnLFxuICAgICAgb25DbGljazogZXhwYW5kRWRpdG9yLFxuICAgIH0sIHVpSWNvbignZXhwYW5kJyksIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCBudWxsLCAnXHU1QzU1XHU1RjAwXHU3NTNCXHU2NzdGJykpIDogbnVsbCxcbiAgKVxufVxuIiwgIi8qKlxuICogXHU4RjdCXHU5MUNGXHU4QkVEXHU2Q0Q1XHU5QUQ4XHU0RUFFXHVGRjFBXHU2MzA5XHU2MjY5XHU1QzU1XHU1NDBEXHU3NzQwXHU4MjcyXHVGRjBDXHU5MDdGXHU1MTREXHU1RjE1XHU1MTY1XHU1OTI3XHU1NzhCXHU3RjE2XHU4RjkxXHU1NjY4XHU0RjlEXHU4RDU2XHUzMDAyXG4gKi9cblxuY29uc3QgRVNDQVBFOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0geyAnJic6ICcmYW1wOycsICc8JzogJyZsdDsnLCAnPic6ICcmZ3Q7JyB9XG5cbmZ1bmN0aW9uIGVzY2FwZUh0bWwodGV4dDogc3RyaW5nKSB7XG4gIHJldHVybiB0ZXh0LnJlcGxhY2UoL1smPD5dL2csIChjaGFyKSA9PiBFU0NBUEVbY2hhcl0gPz8gY2hhcilcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhpZ2hsaWdodENvZGUoY29kZTogc3RyaW5nLCBwYXRoOiBzdHJpbmcpIHtcbiAgY29uc3QgZXNjYXBlZCA9IGVzY2FwZUh0bWwoY29kZSlcbiAgY29uc3QgZXh0ID0gcGF0aC5zcGxpdCgnLicpLnBvcCgpPy50b0xvd2VyQ2FzZSgpID8/ICcnXG4gIGlmIChbJ21kJywgJ21keCddLmluY2x1ZGVzKGV4dCkpIHtcbiAgICByZXR1cm4gZXNjYXBlZFxuICAgICAgLnJlcGxhY2UoL14jezEsNn0gLiskL2dtLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1rd1wiPiR7bWF0Y2h9PC9zcGFuPmApXG4gICAgICAucmVwbGFjZSgvYFteYF0rYC9nLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1zdHJcIj4ke21hdGNofTwvc3Bhbj5gKVxuICB9XG4gIGxldCBvdXQgPSBlc2NhcGVkXG4gICAgLnJlcGxhY2UoL1xcL1xcKltcXHNcXFNdKj9cXCpcXC8vZywgKG1hdGNoKSA9PiBgPHNwYW4gY2xhc3M9XCJ3Zi10b2stY210XCI+JHttYXRjaH08L3NwYW4+YClcbiAgICAucmVwbGFjZSgvXFwvXFwvW15cXG5dKi9nLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1jbXRcIj4ke21hdGNofTwvc3Bhbj5gKVxuICAgIC5yZXBsYWNlKC8jKD8hW1xce0EtRmEtZjAtOV0pLiokL2dtLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1jbXRcIj4ke21hdGNofTwvc3Bhbj5gKVxuICAgIC5yZXBsYWNlKC8oXCIoPzpcXFxcLnxbXlwiXFxcXF0pKlwifCcoPzpcXFxcLnxbXidcXFxcXSkqJ3xgKD86XFxcXC58W15gXFxcXF0pKmApL2csIChtYXRjaCkgPT4gYDxzcGFuIGNsYXNzPVwid2YtdG9rLXN0clwiPiR7bWF0Y2h9PC9zcGFuPmApXG4gICAgLnJlcGxhY2UoL1xcYigweFtcXGRhLWZBLUZdK3xcXGQrKD86XFwuXFxkKyk/KVxcYi9nLCAobWF0Y2gpID0+IGA8c3BhbiBjbGFzcz1cIndmLXRvay1udW1cIj4ke21hdGNofTwvc3Bhbj5gKVxuICAgIC5yZXBsYWNlKC9cXGIoYWJzdHJhY3R8YXN5bmN8YXdhaXR8YnJlYWt8Y2FzZXxjYXRjaHxjbGFzc3xjb25zdHxjb250aW51ZXxkZWZ8ZWxpZnxlbHNlfGVudW18ZXhwb3J0fGV4dGVuZHN8ZmluYWxseXxmb3J8ZnJvbXxmdW5jdGlvbnxpZnxpbXBsZW1lbnRzfGltcG9ydHxpbnxpbnRlcmZhY2V8bGV0fG5ld3xudWxsfHBhc3N8cHJpdmF0ZXxwcm90ZWN0ZWR8cHVibGljfHJldHVybnxzdGF0aWN8c3dpdGNofHRocm93fHRyeXx0eXBlfHR5cGVvZnx1bmRlZmluZWR8dmFyfHZvaWR8d2hpbGV8d2l0aHx5aWVsZHx0cnVlfGZhbHNlfE5vbmV8VHJ1ZXxGYWxzZXxmbnxtb2R8cHVifHVzZXxtYXRjaHxpbXBsfHN0cnVjdHx0cmFpdHxzZWxmfHBhY2thZ2V8ZnVuYylcXGIvZywgKG1hdGNoKSA9PiBgPHNwYW4gY2xhc3M9XCJ3Zi10b2sta3dcIj4ke21hdGNofTwvc3Bhbj5gKVxuICByZXR1cm4gb3V0XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFLQSxJQUFBQSxnQkFBa0I7OztBQ0xYLElBQU0sc0JBQXNCO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBOzs7QUNBbkM7QUFBQSxFQUNDLDhCQUFnQztBQUFBLElBQy9CO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNEO0FBQUEsRUFDQSxPQUFTO0FBQUEsSUFDUjtBQUFBLE1BQ0MsSUFBTTtBQUFBLE1BQ04sS0FBTztBQUFBLFFBQ047QUFBQSxVQUNDLE1BQVE7QUFBQSxVQUNSLFFBQVU7QUFBQSxRQUNYO0FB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QUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLEtBQU87QUFBQSxNQUNOLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLElBQU07QUFBQSxNQUNMLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLEtBQU87QUFBQSxNQUNOLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGVBQWlCO0FBQUEsTUFDaEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsU0FBVztBQUFBLE1BQ1YsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsaUJBQW1CO0FBQUEsTUFDbEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsV0FBYTtBQUFBLE1BQ1osZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsaUJBQW1CO0FBQUEsTUFDbEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsV0FBYTtBQUFBLE1BQ1osZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsaUJBQW1CO0FBQUEsTUFDbEIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsV0FBYTtBQUFBLE1BQ1osZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZUFBaUI7QUFBQSxNQUNoQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxTQUFXO0FBQUEsTUFDVixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxzQkFBd0I7QUFBQSxNQUN2QixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxnQkFBa0I7QUFBQSxNQUNqQixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxZQUFjO0FBQUEsTUFDYixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxNQUFRO0FBQUEsTUFDUCxlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxlQUFpQjtBQUFBLE1BQ2hCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFNBQVc7QUFBQSxNQUNWLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGtCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVk7QUFBQSxNQUNYLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGdCQUFrQjtBQUFBLE1BQ2pCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVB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QSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE9BQVM7QUFBQSxNQUNSLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFlBQWM7QUFBQSxNQUNiLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLE1BQVE7QUFBQSxNQUNQLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG1CQUFxQjtBQUFBLE1BQ3BCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG1CQUFxQjtBQUFBLE1BQ3BCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLG1CQUFxQjtBQUFBLE1BQ3BCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGlCQUFtQjtBQUFBLE1BQ2xCLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFdBQWE7QUFBQSxNQUNaLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLGNBQWdCO0FBQUEsTUFDZixlQUFpQjtBQUFBLE1BQ2pCLFdBQWE7QUFBQSxJQUNkO0FBQUEsSUFDQSxRQUFVO0FBQUEsTUFDVCxlQUFpQjtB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ZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsYUFBZTtBQUFBLE1BQ2QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsT0FBUztBQUFBLE1BQ1IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZ0JBQWtCO0FBQUEsTUFDakIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsVUFBWTtBQUFBLE1BQ1gsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsZ0JBQWtCO0FBQUEsTUFDakIsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsVUFBWTtBQUFBLE1BQ1gsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsYUFBZTtBQUFBLE1BQ2QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsT0FBUztBQUFBLE1BQ1IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsYUFBZTtBQUFBLE1BQ2QsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsT0FBUztBQUFBLE1BQ1IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsWUFBYztBQUFBLE1BQ2IsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsTUFBUTtBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsSUFDZDtBQUFBLElBQ0EsY0FBZ0I7QUFBQSxNQUNmLGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFFBQVU7QUFBQSxNQUNULGVBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLElBQ2Q7QUFBQSxFQUNEO0FBQUEsRUFDQSxNQUFRO0FBQUEsRUFDUixnQkFBa0I7QUFBQSxJQUNqQixLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxLQUFPO0FBQUEsSUFDUCxNQUFRO0FBQUEsSUFDUixLQUFPO0FBQUEsSUFDUCxHQUFLO0FBQUEsSUFDTCxPQUFTO0FBQUEsSUFDVCxLQUFPO0FBQUEsSUFDUCxPQUFTO0FBQUEsSUFDVCxPQUFTO0FBQUEsSUFDVCxXQUFhO0FBQUEsSUFDYixhQUFlO0FBQUEsSUFDZixjQUFnQjtBQUFBLElBQ2hCLEdBQUs7QUFBQSxJQUNMLE1BQVE7QUFBQSxJQUNSLE1BQVE7QUFBQSxJQUNSLE1BQVE7QUFBQSxJQUNSLFFBQVU7QUFBQSxJQUNWLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLE9BQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLFdBQWE7QUFBQSxJQUNiLFFBQVU7QUFBQSxJQUNWLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLE9BQVM7QUFBQSxJQUNULE1BQVE7QUFBQSxJQUNSLFdBQVc7QUFBQSxJQUNYLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLEtBQU87QUFBQSxJQUNQLElBQU07QUFBQSxJQUNOLE1BQVE7QUFBQSxJQUNSLEtBQU87QUFBQSxJQUNQLEdBQUs7QUFBQSxJQUNMLEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxJQUNSLEtBQU87QUFBQSxJQUNQLElBQU07QUFBQSxJQUNOLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLEtBQU87QUFBQSxJQUNQLFdBQWE7QUFBQSxJQUNiLFNBQVc7QUFBQSxJQUNYLGVBQWlCO0FBQUEsSUFDakIsWUFBYztBQUFBLElBQ2QsT0FBUztBQUFBLElBQ1QsU0FBVztBQUFBLElBQ1gsSUFBTTtBQUFBLElBQ04sT0FBUztBQUFBLElBQ1QsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsUUFBVTtBQUFBLElBQ1YsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsU0FBVztBQUFBLElBQ1gsVUFBWTtBQUFBLElBQ1osTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsT0FBUztBQUFBLElBQ1QsV0FBYTtBQUFBLElBQ2IsVUFBVTtBQUFBLElBQ1YsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLElBQ1gsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osV0FBVztBQUFBLElBQ1gsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsT0FBUztBQUFBLElBQ1QsUUFBVTtBQUFBLElBQ1YsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsUUFBVTtBQUFBLElBQ1YsSUFBTTtBQUFBLElBQ04sU0FBVztBQUFBLElBQ1gsSUFBTTtBQUFBLElBQ04sVUFBWTtBQUFBLElBQ1osUUFBVTtBQUFBLElBQ1YsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsaUJBQWlCO0FBQUEsSUFDakIsT0FBUztBQUFBLElBQ1QsS0FBTztBQUFBLElBQ1AsVUFBWTtBQUFBLElBQ1osT0FBUztBQUFBLElBQ1QsTUFBUTtBQUFBLElBQ1IsS0FBTztBQUFBLElBQ1AsSUFBTTtBQUFBLElBQ04saUJBQWlCO0FBQUEsSUFDakIsV0FBYTtBQUFBLElBQ2IsT0FBUztBQUFBLElBQ1QsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsT0FBUztBQUFBLElBQ1QsV0FBVztBQUFBLElBQ1gsVUFBWTtBQUFBLElBQ1osTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsWUFBYztBQUFBLElBQ2QsUUFBVTtBQUFBLElBQ1YsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osTUFBUTtBQUFBLElBQ1IsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsR0FBSztBQUFBLElBQ0wsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osTUFBUTtBQUFBLElBQ1IsYUFBZTtBQUFBLElBQ2YsTUFBUTtBQUFBLElBQ1IsY0FBYztBQUFBLElBQ2QsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsT0FBUztBQUFBLElBQ1QsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsUUFBVTtBQUFBLElBQ1YsTUFBUTtBQUFBLElBQ1IsSUFBTTtBQUFBLElBQ04sV0FBVztBQUFBLElBQ1gsUUFBVTtBQUFBLElBQ1YsZUFBZTtBQUFBLElBQ2YsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLElBQ1gsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsV0FBYTtBQUFBLElBQ2IsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsSUFBTTtBQUFBLElBQ04sS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsT0FBUztBQUFBLElBQ1QsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsbUJBQW1CO0FBQUEsSUFDbkIscUJBQXFCO0FBQUEsSUFDckIsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsTUFBUTtBQUFBLElBQ1IsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1AsS0FBTztBQUFBLElBQ1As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VCxTQUFXO0FBQUEsTUFDWCxJQUFNO0FBQUEsTUFDTixPQUFTO0FBQUEsTUFDVCxNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixRQUFVO0FBQUEsTUFDVixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxTQUFXO0FBQUEsTUFDWCxVQUFZO0FBQUEsTUFDWixNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixPQUFTO0FBQUEsTUFDVCxXQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsTUFDVixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxPQUFTO0FBQUEsTUFDVCxRQUFVO0FBQUEsTUFDVixJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxRQUFVO0FBQUEsTUFDVixJQUFNO0FBQUEsTUFDTixTQUFXO0FBQUEsTUFDWCxJQUFNO0FBQUEsTUFDTixVQUFZO0FBQUEsTUFDWixRQUFVO0FBQUEsTUFDVixLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixpQkFBaUI7QUFBQSxNQUNqQixPQUFTO0FBQUEsTUFDVCxLQUFPO0FBQUEsTUFDUCxVQUFZO0FBQUEsTUFDWixPQUFTO0FBQUEsTUFDVCxNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxJQUFNO0FBQUEsTUFDTixpQkFBaUI7QUFBQSxNQUNqQixXQUFhO0FBQUEsTUFDYixPQUFTO0FBQUEsTUFDVCxJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixPQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxVQUFZO0FBQUEsTUFDWixNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixZQUFjO0FBQUEsTUFDZCxRQUFVO0FBQUEsTUFDVixJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixNQUFRO0FBQUEsTUFDUixZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixHQUFLO0FBQUEsTUFDTCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixNQUFRO0FBQUEsTUFDUixhQUFlO0FBQUEsTUFDZixNQUFRO0FBQUEsTUFDUixjQUFjO0FBQUEsTUFDZCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxPQUFTO0FBQUEsTUFDVCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixRQUFVO0FBQUEsTUFDVixNQUFRO0FBQUEsTUFDUixJQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxRQUFVO0FBQUEsTUFDVixlQUFlO0FBQUEsTUFDZixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixXQUFhO0FBQUEsTUFDYixLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxJQUFNO0FBQUEsTUFDTixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixPQUFTO0FBQUEsTUFDVCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixNQUFRO0FBQUEsTUFDUixtQkFBbUI7QUFBQSxNQUNuQixxQkFBcUI7QUFBQSxNQUNyQixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxNQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxTQUFXO0FBQUEsTUFDWCxjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixTQUFXO0FBQUEsTUFDWCxTQUFXO0FBQUEsTUFDWCxjQUFnQjtBQUFBLE1BQ2hCLG1CQUFtQjtBQUFBLE1BQ25CLFVBQVk7QUFBQSxNQUNaLGVBQWU7QUFBQSxNQUNmLGdCQUFnQjtBQUFBLE1BQ2hCLGlCQUFpQjtBQUFBLE1BQ2pCLGdCQUFnQjtBQUFBLE1BQ2hCLGlCQUFpQjtBQUFBLE1BQ2pCLGNBQWdCO0FBQUEsTUFDaEIsWUFBYztBQUFBLE1BQ2QsaUJBQWlCO0FBQUEsTUFDakIsVUFBWTtBQUFBLE1BQ1osUUFBVTtBQUFBLE1BQ1YsYUFBZTtBQUFBLE1BQ2Ysb0JBQW9CO0FBQUEsTUFDcEIsb0JBQW9CO0FBQUEsTUFDcEIsbUJBQW1CO0FBQUEsTUFDbkIsa0JBQWtCO0FBQUEsTUFDbEIsaUJBQW1CO0FBQUEsTUFDbkIsUUFBVTtBQUFBLE1BQ1YsS0FBTztBQUFBLE1BQ1AsUUFBVTtBQUFBLE1BQ1YsWUFBYztBQUFBLE1BQ2QsS0FBTztBQUFBLE1BQ1AsVUFBWTtBQUFBLE1BQ1osS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsS0FBTztBQUFBLE1BQ1AsVUFBWTtBQUFBLElBQ2I7QUFBQSxJQUNBLGFBQWU7QUFBQSxNQUNkLEtBQU87QUFBQSxNQUNQLFNBQVc7QUFBQSxNQUNYLGNBQWdCO0FBQUEsTUFDaEIsT0FBUztBQUFBLE1BQ1QsTUFBUTtBQUFBLE1BQ1IsR0FBSztBQUFBLE1BQ0wsS0FBTztBQUFBLE1BQ1AsWUFBWTtBQUFBLE1BQ1osUUFBVTtBQUFBLE1BQ1YsS0FBTztBQUFBLE1BQ1AsTUFBUTtBQUFBLE1BQ1IsWUFBYztBQUFBLE1BQ2QsUUFBVTtBQUFBLE1BQ1YsUUFBVTtBQUFBLE1BQ1YsY0FBYztBQUFBLE1BQ2QsSUFBTTtBQUFBLE1BQ04sUUFBVTtBQUFBLE1BQ1YsWUFBYztBQUFBLE1BQ2QsTUFBUTtBQUFBLE1BQ1IsWUFBYztBQUFBLE1BQ2QsTUFBUTtBQUFBLE1BQ1IsaUJBQW1CO0FBQUEsTUFDbkIsWUFBYztBQUFBLE1BQ2QsT0FBUztBQUFBLE1BQ1QsS0FBTztBQUFBLE1BQ1AsT0FBUztBQUFBLE1BQ1QsTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsVUFBWTtBQUFBLE1BQ1osVUFBWTtBQUFBLE1BQ1osZUFBZTtBQUFBLE1BQ2YsaUJBQWlCO0FBQUEsTUFDakIsTUFBUTtBQUFBLE1BQ1IsS0FBTztBQUFBLE1BQ1AsWUFBYztBQUFBLE1BQ2QsTUFBUTtBQUFBLE1BQ1IsUUFBVTtBQUFBLE1BQ1YsR0FBSztBQUFBLE1BQ0wsT0FBUztBQUFBLE1BQ1QsTUFBUTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsaUJBQWlCO0FBQUEsTUFDakIsYUFBZTtBQUFBLE1BQ2YsS0FBTztBQUFBLE1BQ1AsT0FBUztBQUFBLE1BQ1QsWUFBYztBQUFBLE1BQ2QsaUJBQW1CO0FBQUEsTUFDbkIsS0FBTztBQUFBLE1BQ1AsZUFBaUI7QUFBQSxNQUNqQixNQUFRO0FBQUEsTUFDUixTQUFXO0FBQUEsTUFDWCxPQUFTO0FBQUEsTUFDVCxRQUFVO0FBQUEsTUFDVixLQUFPO0FBQUEsTUFDUCxLQUFPO0FBQUEsTUFDUCxpQkFBaUI7QUFBQSxNQUNqQixRQUFVO0FBQUEsTUFDVixPQUFTO0FBQUEsTUFDVCxNQUFRO0FBQUEsTUFDUixTQUFXO0FBQUEsTUFDWCxNQUFRO0FBQUEsTUFDUixPQUFTO0FBQUEsTUFDVCxRQUFVO0FBQUEsTUFDVixVQUFZO0FBQUEsTUFDWixVQUFZO0FBQUEsTUFDWixPQUFTO0FBQUEsTUFDVCxVQUFZO0FBQUEsTUFDWixNQUFRO0FBQUEsTUFDUixRQUFVO0FBQUEsTUFDVixXQUFhO0FBQUEsTUFDYixNQUFRO0FBQUEsTUFDUixLQUFPO0FBQUEsTUFDUCxPQUFTO0FBQUEsTUFDVCxTQUFXO0FBQUEsTUFDWCxlQUFlO0FBQUEsTUFDZixPQUFTO0FBQUEsSUFDVjtBQUFBLElBQ0EsV0FBYTtBQUFBLE1BQ1osS0FBTztBQUFBLE1BQ1AsaUJBQWlCO0FBQUEsTUFDakIsa0JBQWtCO0FBQUEsTUFDbEIsa0JBQWtCO0FBQUEsTUFDbEIscUJBQXFCO0FBQUEsTUFDckIsYUFBYTtBQUFBLE1BQ2IsY0FBYztBQUFBLE1BQ2QsUUFBVTtBQUFBLE1BQ1YsZ0JBQWdCO0FBQUEsTUFDaEIsaUJBQWlCO0FBQUEsTUFDakIsV0FBYTtBQUFBLE1BQ2IsY0FBYztBQUFBLE1BQ2QsZUFBZTtBQUFBLE1BQ2YsU0FBVztBQUFBLE1BQ1gsY0FBYztBQUFBLE1BQ2QsZUFBZTtBQUFBLE1BQ2YsU0FBVztBQUFBLE1BQ1gsTUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsaUJBQWlCO0FBQUEsTUFDakIsa0JBQWtCO0FBQUEsTUFDbEIsa0JBQWtCO0FBQUEsTUFDbEIsbUJBQW1CO0FBQUEsTUFDbkIsbUJBQW1CO0FBQUEsTUFDbkIsbUJBQW1CO0FBQUEsTUFDbkIsbUJBQW1CO0FBQUEsTUFDbkIsZ0JBQWdCO0FBQUEsTUFDaEIsZUFBZTtBQUFBLE1BQ2YsZ0JBQWdCO0FBQUEsTUFDaEIsY0FBYztBQUFBLE1BQ2QsYUFBZTtBQUFBLE1BQ2YsbUJBQW1CO0FBQUEsTUFDbkIscUJBQXFCO0FBQUEsTUFDckIsb0JBQW9CO0FBQUEsTUFDcEIsT0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsV0FBYTtBQUFBLE1BQ2IsbUJBQW1CO0FBQUEsTUFDbkIsY0FBYztBQUFBLE1BQ2Qsc0JBQXNCO0FBQUEsTUFDdEIsb0JBQW9CO0FBQUEsTUFDcEIsaUJBQWlCO0FBQUEsTUFDakIsYUFBZTtBQUFBLE1BQ2YsZ0JBQWdCO0FBQUEsTUFDaEIsc0JBQXNCO0FBQUEsTUFDdEIsb0JBQW9CO0FBQUEsTUFDcEIsVUFBWTtBQUFBLE1BQ1osZUFBZTtBQUFBLE1BQ2YscUJBQXFCO0FBQUEsTUFDckIsaUJBQWlCO0FBQUEsTUFDakIsa0JBQWtCO0FBQUEsTUFDbEIsb0JBQW9CO0FBQUEsTUFDcEIsaUJBQWlCO0FBQUEsTUFDakIsdUJBQXVCO0FBQUEsTUFDdkIsd0JBQXdCO0FBQUEsTUFDeEIsd0JBQXdCO0FBQUEsTUFDeEIsY0FBYztBQUFBLE1BQ2QsYUFBYTtBQUFBLE1BQ2IscUJBQXFCO0FBQUEsTUFDckIsc0JBQXNCO0FBQUEsTUFDdEIsc0JBQXNCO0FBQUEsTUFDdEIscUJBQXFCO0FBQUEsTUFDckIsMkJBQTJCO0FBQUEsTUFDM0IsNEJBQTRCO0FBQUEsTUFDNUIsNEJBQTRCO0FBQUEsTUFDNUIsMkJBQTJCO0FBQUEsTUFDM0IscUJBQXFCO0FBQUEsTUFDckIsc0JBQXNCO0FBQUEsTUFDdEIsc0JBQXNCO0FBQUEsTUFDdEIscUJBQXFCO0FBQUEsTUFDckIsa0JBQWtCO0FBQUEsTUFDbEIsbUJBQW1CO0FBQUEsTUFDbkIsbUJBQW1CO0FBQUEsTUFDbkIsa0JBQWtCO0FBQUEsTUFDbEIsbUJBQW1CO0FBQUEsTUFDbkIsb0JBQW9CO0FBQUEsTUFDcEIsb0JBQW9CO0FBQUEsTUFDcEIsbUJBQW1CO0FBQUEsTUFDbkIsU0FBVztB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SUFBSTtBQUMvRCxTQUFLO0FBQ0wsV0FBTyxNQUFNO0FBQ1gsZUFBUyxXQUFXO0FBQ3BCLFlBQU0sVUFBVSxPQUFPLElBQUk7QUFDM0Isc0JBQWdCO0FBQUEsSUFDbEI7QUFBQSxFQUNGLENBQUM7QUFDRCxNQUFJLE9BQU8sTUFBTTtBQUNmLFVBQU0sT0FBTyxNQUFNLGdCQUFnQixlQUFlLEdBQUcsQ0FBQztBQUN0RCxVQUFNLFdBQVcsSUFBSSxpQkFBaUIsSUFBSTtBQUMxQyxhQUFTLFFBQVEsU0FBUyxpQkFBaUIsRUFBRSxXQUFXLE1BQU0sU0FBUyxLQUFLLENBQUM7QUFDN0UsVUFBTSxjQUFjLFdBQVcsR0FBRyxHQUFHLE1BQU0sWUFBWSxJQUFJO0FBQzNELFVBQU0sUUFBUSxPQUFPLFlBQVksTUFBTSxHQUFHO0FBQzFDLFNBQUs7QUFDTCxXQUFPLE1BQU07QUFDWCxlQUFTLFdBQVc7QUFDcEIsb0JBQWM7QUFDZCxhQUFPLGNBQWMsS0FBSztBQUFBLElBQzVCO0FBQUEsRUFDRixDQUFDO0FBQ0QsTUFBSSxPQUFPLE1BQU07QUFDZixrQkFBYyxHQUFHO0FBQ2pCLFVBQU0sVUFBVSxLQUFLLElBQUk7QUFDekIsVUFBTSxRQUFRLE9BQU8sWUFBWSxNQUFNO0FBQ3JDLFVBQUksY0FBYyxHQUFHLEtBQUssS0FBSyxJQUFJLElBQUksVUFBVSxJQUFPLFFBQU8sY0FBYyxLQUFLO0FBQUEsSUFDcEYsR0FBRyxHQUFHO0FBQ04sV0FBTyxNQUFNLE9BQU8sY0FBYyxLQUFLO0FBQUEsRUFDekMsQ0FBQztBQUNELE1BQUksTUFBTSxPQUFPLG9CQUFvQixNQUFNLElBQUksTUFBTTtBQUFBLElBQ25ELEVBQUUsTUFBTSxvQkFBb0IsSUFBSSw0QkFBNEIsT0FBTyxJQUFJLE9BQU8saUNBQVE7QUFBQSxJQUN0RjtBQUFBLEVBQ0YsQ0FBQztBQUNELE1BQUksTUFBTSxPQUFPLGlCQUFpQixNQUFNLElBQUksTUFBTTtBQUFBLElBQ2hELEVBQUUsTUFBTSxpQkFBaUIsSUFBSSx1QkFBdUIsT0FBTyxHQUFHO0FBQUEsSUFDOUQ7QUFBQSxFQUNGLENBQUM7QUFDSDtBQUVBLElBQU8saUJBQVEsRUFBRSxNQUFNLFFBQVEsTUFBTTsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3JlYWN0IiwgIm5hbWUiLCAicHJlZnMiLCAiYXBwbHkiLCAiUmVhY3QiLCAiaW1wb3J0X3JlYWN0IiwgIlJlYWN0IiwgIm5hbWUiLCAib3ZlcmxheSIsICJmcmFtZSIsICJmcmFtZVJlY3QiLCAiUmVhY3QiXQp9Cg==

//# sourceMappingURL=client.js.map
