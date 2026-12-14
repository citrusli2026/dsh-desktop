window.__ModuleLoader__.load({
  id: "dsh-desktop-controls",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    let react_jsx_runtime = require("react/jsx-runtime");
    let react = require("react");

    const css = `
      [data-dsh-desktop-controls] {
        --dsh-controls-accent: #4d6bfe;
        --dsh-controls-panel: var(--dsw-alias-bg-layer-2, #ffffff);
        --dsh-controls-panel-muted: var(--dsw-alias-bg-layer-1, #f7f8fa);
        --dsh-controls-text: var(--dsw-alias-label-primary, #1f232b);
        --dsh-controls-muted: var(--dsw-alias-label-secondary, #6d7380);
        --dsh-controls-border: var(--dsw-alias-border-l2, rgba(31, 35, 43, .12));
        --dsh-controls-accent-soft: color-mix(in srgb, var(--dsh-controls-accent) 9%, transparent);
        --dsh-controls-success: var(--dsw-alias-state-success-primary, #128b5c);
        --dsh-controls-warn: var(--dsw-alias-state-warn-primary, #9a6700);
        --dsh-controls-danger: var(--dsw-alias-state-error-primary, #c33);
        --dsh-controls-shadow: 0 18px 46px rgba(31, 35, 43, .2), 0 2px 8px rgba(31, 35, 43, .06);
        color: var(--dsh-controls-text);
        font-family: inherit;
        pointer-events: none;
        position: fixed;
        /* Below the window title strip plus the seeded sidebar plugins' own
           floating cluster (Windows pans it down by --dsh-title-bar-strip);
           the default must not land in that band or the entry is unreachable
           until dragged. Users move it freely afterwards. */
        top: 88px;
        right: 16px;
        z-index: 1200;
      }
      [data-dsh-desktop-controls] button,
      [data-dsh-desktop-settings] button,
      [data-dsh-trash-section] button,
      [data-dsh-desktop-settings] input { font: inherit; }
      /* The whale is body-level above the app root. Lowering its z-index hides
         it behind the page (the app root is a stacking context) and lets clicks
         pass through, so never do that; instead hide it while a Harness dialog
         or this panel is open, which are the only surfaces it can block. */
      body:has([role="dialog"]) .dshwv-root,
      body:has([data-dsh-desktop-controls-panel]) .dshwv-root { display: none !important; }
      [data-dsh-desktop-controls] [data-dsh-controls-trigger] {
        align-items: center;
        backdrop-filter: blur(16px) saturate(1.15);
        background: color-mix(in srgb, var(--dsh-controls-panel) 90%, transparent);
        border: 1px solid color-mix(in srgb, var(--dsh-controls-border) 85%, var(--dsh-controls-accent));
        border-radius: 999px;
        box-shadow: 0 3px 14px rgba(31, 35, 43, .12), inset 0 1px 0 rgba(255, 255, 255, .35);
        color: var(--dsh-controls-text);
        cursor: grab;
        display: inline-flex;
        gap: 6px;
        min-height: 32px;
        padding: 0 10px 0 6px;
        pointer-events: auto;
        touch-action: none;
        transition: background-color .16s ease, border-color .16s ease, box-shadow .16s ease, transform .16s ease;
        user-select: none;
        white-space: nowrap;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-trigger]:hover {
        background: color-mix(in srgb, var(--dsh-controls-panel) 96%, transparent);
        border-color: color-mix(in srgb, var(--dsh-controls-accent) 48%, var(--dsh-controls-border));
        box-shadow: 0 6px 20px rgba(31, 35, 43, .16), inset 0 1px 0 rgba(255, 255, 255, .35);
        transform: translateY(-1px);
      }
      [data-dsh-desktop-controls] [data-dsh-controls-trigger]:active { transform: translateY(0) scale(.98); }
      [data-dsh-desktop-controls] [data-dsh-controls-trigger][data-dsh-controls-dragging] { cursor: grabbing; }
      [data-dsh-desktop-controls] [data-dsh-controls-trigger]:focus-visible,
      [data-dsh-desktop-controls] [data-dsh-controls-action]:focus-visible,
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-actions] button:focus-visible,
      [data-dsh-desktop-controls] [data-dsh-guide-close]:focus-visible,
      [data-dsh-desktop-settings] button:focus-visible,
      [data-dsh-desktop-settings] input:focus-visible {
        outline: 2px solid var(--dsh-controls-accent);
        outline-offset: 2px;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-mark] {
        align-items: center;
        background: linear-gradient(145deg, color-mix(in srgb, var(--dsh-controls-accent) 82%, #fff), var(--dsh-controls-accent));
        border-radius: 999px;
        color: #fff;
        display: inline-flex;
        font-size: 12px;
        font-weight: 700;
        height: 20px;
        justify-content: center;
        width: 20px;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-label] {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .01em;
        line-height: 1;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-panel] {
        animation: dsh-controls-pop .16s ease-out;
        backdrop-filter: blur(22px) saturate(1.2);
        background: color-mix(in srgb, var(--dsh-controls-panel) 96%, transparent);
        border: 1px solid color-mix(in srgb, var(--dsh-controls-border) 90%, var(--dsh-controls-accent));
        border-radius: 16px;
        box-shadow: var(--dsh-controls-shadow), inset 0 1px 0 rgba(255, 255, 255, .28);
        margin: 0;
        max-height: calc(100vh - 16px);
        overflow: auto;
        position: fixed;
        pointer-events: auto;
        width: min(336px, calc(100vw - 32px));
      }
      @keyframes dsh-controls-pop {
        from { opacity: 0; transform: translateY(-4px) scale(.985); }
        to { opacity: 1; transform: none; }
      }
      /* 首次引导卡片继续使用 eyebrow 行；浮动面板本身不再渲染它。 */
      [data-dsh-desktop-controls] [data-dsh-controls-eyebrow] {
        color: var(--dsh-controls-accent);
        display: block;
        font-size: 9px;
        font-weight: 750;
        letter-spacing: .14em;
        line-height: 1;
        margin-bottom: 7px;
      }
      /* 紧凑：标题与状态同一行，说明单行截断（完整文案保留在 title）；
         不再有 eyebrow 行。 */
      [data-dsh-desktop-controls] [data-dsh-controls-panel-head] {
        padding: 11px 12px 8px;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-title-row] {
        align-items: center;
        display: flex;
        gap: 8px;
        justify-content: space-between;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-heading] {
        font-size: 14px;
        font-weight: 720;
        letter-spacing: -.01em;
        margin: 0;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-copy],
      [data-dsh-desktop-settings] [data-dsh-desktop-settings-copy] {
        color: var(--dsh-controls-muted);
        font-size: 12px;
        line-height: 1.5;
        margin: 4px 0 12px;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-panel-copy] {
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;
        color: var(--dsh-controls-muted);
        display: -webkit-box;
        font-size: 10px;
        line-height: 1.3;
        margin: 2px 0 0;
        overflow: hidden;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-status] {
        align-items: center;
        background: color-mix(in srgb, var(--dsh-controls-panel-muted) 80%, transparent);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 999px;
        color: var(--dsh-controls-muted);
        display: inline-flex;
        flex: 0 0 auto;
        font-size: 9px;
        gap: 4px;
        line-height: 1;
        margin: 0;
        max-width: 124px;
        overflow: hidden;
        padding: 3px 6px;
        text-overflow: ellipsis;
        transition: background-color .16s ease, border-color .16s ease;
        white-space: nowrap;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-status]::before {
        background: var(--dsh-controls-success);
        border-radius: 999px;
        content: "";
        flex: 0 0 auto;
        height: 5px;
        width: 5px;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-status][data-dsh-controls-phase="starting"]::before {
        animation: dsh-controls-pulse 1.4s ease-in-out infinite;
        background: var(--dsh-controls-warn);
      }
      [data-dsh-desktop-controls] [data-dsh-controls-status][data-dsh-controls-phase="crashed"]::before {
        background: var(--dsh-controls-danger);
      }
      @keyframes dsh-controls-pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: .35; }
      }
      @media (prefers-reduced-motion: reduce) {
        [data-dsh-desktop-controls] [data-dsh-controls-panel] { animation: none; }
        [data-dsh-desktop-controls] [data-dsh-controls-status][data-dsh-controls-phase="starting"]::before { animation: none; }
        [data-dsh-desktop-controls] [data-dsh-controls-trigger] { transition: none; }
      }
      [data-dsh-desktop-controls] [data-dsh-controls-group] {
        border-top: 1px solid color-mix(in srgb, var(--dsh-controls-border) 80%, transparent);
        padding: 4px 7px 5px;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-group-label] {
        color: var(--dsh-controls-muted);
        font-size: 8px;
        font-weight: 750;
        letter-spacing: .09em;
        margin: 0;
        /* 6px 让标签左缘与按钮内的图标列对齐（按钮 padding 6px）。 */
        padding: 1px 6px 3px;
        text-transform: uppercase;
      }
      /* 双列按钮：工具型动作两两同排（9 行降到 6 行）；落单的动作整行铺满。 */
      [data-dsh-desktop-controls] [data-dsh-controls-actions] {
        display: grid;
        gap: 2px;
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      [data-dsh-desktop-controls] [data-dsh-controls-actions] > *:last-child:nth-child(odd) { grid-column: 1 / -1; }
      /* 主入口（连接）整行铺开：两种语言都读得全；工具型动作保持双列。 */
      [data-dsh-desktop-controls] [data-dsh-controls-actions][data-dsh-controls-actions-wide] { grid-template-columns: minmax(0, 1fr); }
      [data-dsh-desktop-controls] [data-dsh-controls-action] {
        align-items: center;
        background: transparent;
        border: 1px solid transparent;
        border-radius: 8px;
        color: var(--dsh-controls-text);
        cursor: pointer;
        display: grid;
        gap: 5px;
        grid-template-columns: 20px minmax(0, 1fr) auto;
        min-height: 24px;
        overflow: hidden;
        padding: 2px 6px;
        text-align: left;
        transition: background-color .14s ease, border-color .14s ease;
        width: 100%;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-action]:hover {
        background: var(--dsh-controls-accent-soft);
        border-color: color-mix(in srgb, var(--dsh-controls-accent) 18%, transparent);
      }
      [data-dsh-desktop-controls] [data-dsh-controls-action]:hover [data-dsh-controls-action-mark] {
        border-color: color-mix(in srgb, var(--dsh-controls-accent) 32%, var(--dsh-controls-border));
        color: var(--dsh-controls-accent);
      }
      [data-dsh-desktop-controls] [data-dsh-controls-action][data-dsh-controls-action-primary] {
        background: color-mix(in srgb, var(--dsh-controls-accent) 10%, transparent);
        border-color: color-mix(in srgb, var(--dsh-controls-accent) 24%, transparent);
      }
      [data-dsh-desktop-controls] [data-dsh-controls-action-mark] {
        align-items: center;
        background: var(--dsh-controls-panel-muted);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 5px;
        color: var(--dsh-controls-muted);
        display: inline-flex;
        font-size: 7.5px;
        font-weight: 750;
        height: 18px;
        justify-content: center;
        letter-spacing: .01em;
        transition: border-color .14s ease, color .14s ease;
        width: 20px;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-action][data-dsh-controls-action-primary] [data-dsh-controls-action-mark] {
        background: var(--dsh-controls-accent);
        border-color: var(--dsh-controls-accent);
        color: #fff;
      }
      /* 一行一个功能：标题独占一行并截断，不再渲染副标题描述。 */
      [data-dsh-desktop-controls] [data-dsh-controls-action-title] {
        display: block;
        font-size: 11px;
        font-weight: 650;
        line-height: 1.2;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-action-arrow] {
        color: var(--dsh-controls-muted);
        display: none;
        font-size: 16px;
        line-height: 1;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-action][disabled] { cursor: wait; opacity: .6; }
      /* 飞书快捷控制：当前应用、桌面进程与通道状态分开显示；操作只在点击后发生。
         三格状态压成一行，面板里只占约 100px 高。 */
      [data-dsh-desktop-controls] [data-dsh-feishu-quick] {
        background: color-mix(in srgb, var(--dsh-controls-panel-muted) 72%, var(--dsh-controls-panel));
        border: 1px solid color-mix(in srgb, var(--dsh-controls-border) 80%, transparent);
        border-radius: 9px;
        display: grid;
        gap: 3px;
        margin: 0 0 4px;
        padding: 6px 7px;
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick][data-state="crashed"],
      [data-dsh-desktop-controls] [data-dsh-feishu-quick][data-state="degraded"] {
        border-color: color-mix(in srgb, var(--dsh-controls-danger) 36%, var(--dsh-controls-border));
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-head] { align-items: baseline; display: flex; gap: 5px; min-width: 0; }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-head] strong { flex: 0 0 auto; font-size: 10.5px; font-weight: 650; }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-app] {
        color: var(--dsh-controls-muted);
        font-size: 9.5px;
        line-height: 1.25;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] {
        display: grid;
        gap: 3px;
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] > span {
        background: var(--dsh-controls-panel);
        border: 1px solid color-mix(in srgb, var(--dsh-controls-border) 80%, transparent);
        border-radius: 6px;
        display: grid;
        gap: 1px;
        min-width: 0;
        padding: 2px 4px;
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] small {
        color: var(--dsh-controls-muted);
        font-size: 7.5px;
        letter-spacing: .02em;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] strong {
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        display: -webkit-box;
        font-size: 9.5px;
        font-weight: 650;
        line-height: 1.12;
        overflow: hidden;
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] > span[data-state="ready"] strong,
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] > span[data-state="online"] strong { color: var(--dsh-controls-success); }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] > span[data-state="starting"] strong,
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] > span[data-state="connecting"] strong,
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] > span[data-state="degraded"] strong { color: var(--dsh-controls-warn); }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] > span[data-state="crashed"] strong,
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-grid] > span[data-state="offline"] strong { color: var(--dsh-controls-danger); }
      [data-dsh-desktop-controls] [data-dsh-feishu-hint] {
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        color: var(--dsh-controls-muted);
        display: -webkit-box;
        font-size: 9px;
        line-height: 1.25;
        margin: 0;
        overflow: hidden;
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-actions] { display: flex; flex-wrap: wrap; gap: 3px; }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-actions] button {
        background: var(--dsh-controls-panel);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 7px;
        color: var(--dsh-controls-text);
        cursor: pointer;
        font-size: 10px;
        font-weight: 650;
        min-height: 22px;
        padding: 0 8px;
        transition: background-color .14s ease, border-color .14s ease;
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-actions] button:hover:not([disabled]) {
        border-color: color-mix(in srgb, var(--dsh-controls-accent) 34%, var(--dsh-controls-border));
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-actions] button[data-primary] {
        background: var(--dsh-controls-accent);
        border-color: var(--dsh-controls-accent);
        box-shadow: 0 2px 8px color-mix(in srgb, var(--dsh-controls-accent) 28%, transparent);
        color: #fff;
      }
      [data-dsh-desktop-controls] [data-dsh-feishu-quick-actions] button[disabled] { cursor: not-allowed; opacity: .55; }
      [data-dsh-desktop-controls] [data-dsh-feishu-message] {
        color: var(--dsh-controls-danger);
        font-size: 9.5px;
        line-height: 1.3;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-hint] {
        color: var(--dsh-controls-muted);
        font-size: 11px;
        line-height: 1.5;
        margin: 0;
        padding: 14px 18px 16px;
      }
      [data-dsh-desktop-controls] [data-dsh-controls-shortcut] {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
      }
      [data-dsh-desktop-controls] [data-dsh-first-success-guide] {
        background: var(--dsh-controls-panel);
        border: 1px solid color-mix(in srgb, var(--dsh-controls-accent) 24%, var(--dsh-controls-border));
        border-radius: 16px;
        box-shadow: 0 14px 38px rgba(31, 35, 43, .17);
        margin: 0;
        max-height: calc(100vh - 16px);
        overflow: auto;
        position: fixed;
        padding: 15px 16px 14px;
        pointer-events: auto;
        width: min(310px, calc(100vw - 32px));
      }
      [data-dsh-desktop-controls] [data-dsh-guide-head] {
        align-items: flex-start;
        display: flex;
        gap: 12px;
        justify-content: space-between;
      }
      [data-dsh-desktop-controls] [data-dsh-guide-title] { font-size: 15px; line-height: 1.35; margin: 0; }
      [data-dsh-desktop-controls] [data-dsh-guide-close] {
        background: transparent;
        border: 0;
        border-radius: 7px;
        color: var(--dsh-controls-muted);
        cursor: pointer;
        font-size: 18px;
        line-height: 1;
        padding: 2px 5px;
      }
      [data-dsh-desktop-controls] [data-dsh-guide-intro],
      [data-dsh-desktop-controls] [data-dsh-guide-foot] {
        color: var(--dsh-controls-muted);
        font-size: 11px;
        line-height: 1.5;
        margin: 5px 0 0;
      }
      [data-dsh-desktop-controls] [data-dsh-guide-steps] {
        display: grid;
        gap: 7px;
        list-style: none;
        margin: 12px 0 10px;
        padding: 0;
      }
      [data-dsh-desktop-controls] [data-dsh-guide-step] {
        align-items: center;
        color: var(--dsh-controls-muted);
        display: grid;
        font-size: 12px;
        gap: 9px;
        grid-template-columns: 22px minmax(0, 1fr) auto;
      }
      [data-dsh-desktop-controls] [data-dsh-guide-step]::before {
        align-items: center;
        background: var(--dsh-controls-panel-muted);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 999px;
        content: attr(data-step);
        display: inline-flex;
        font-size: 10px;
        font-weight: 700;
        height: 20px;
        justify-content: center;
        width: 20px;
      }
      [data-dsh-desktop-controls] [data-dsh-guide-step][data-done] { color: var(--dsh-controls-text); }
      [data-dsh-desktop-controls] [data-dsh-guide-step][data-done]::before {
        background: var(--dsh-controls-accent-soft);
        border-color: color-mix(in srgb, var(--dsh-controls-accent) 30%, transparent);
        color: var(--dsh-controls-accent);
        content: "✓";
      }
      [data-dsh-desktop-controls] [data-dsh-guide-state] { font-size: 10px; white-space: nowrap; }
      /* 设置页「桌面设置」分区：与 Harness 设置页同款排版（标题→说明→条目行）。 */
      [data-dsh-desktop-settings-section],
      [data-dsh-trash-section] {
        --dsh-controls-accent: #4d6bfe;
        --dsh-controls-panel: var(--dsw-alias-bg-layer-2, #ffffff);
        --dsh-controls-panel-muted: var(--dsw-alias-bg-layer-1, #f7f8fa);
        --dsh-controls-text: var(--dsw-alias-label-primary, #1f232b);
        --dsh-controls-muted: var(--dsw-alias-label-secondary, #6d7380);
        --dsh-controls-border: var(--dsw-alias-border-l2, rgba(31, 35, 43, .12));
        --dsh-controls-accent-soft: color-mix(in srgb, var(--dsh-controls-accent) 9%, transparent);
        color: var(--dsw-alias-label-primary, #1f232b);
        font-size: 13px;
        line-height: 1.6;
      }
      [data-dsh-desktop-settings] {
        display: grid;
        gap: 14px;
        grid-template-columns: minmax(0, 1.35fr) minmax(260px, .9fr);
        padding: 0;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-settings-heading] {
        font-size: 19px;
        font-weight: 700;
        grid-column: 1 / -1;
        line-height: 1.4;
        margin: 0;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-settings-copy] {
        grid-column: 1 / -1;
        margin: -8px 0 2px;
        max-width: 640px;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-setting-row],
      [data-dsh-trash-section] [data-dsh-desktop-setting-row] {
        align-items: center;
        border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(31, 35, 43, .12));
        display: flex;
        gap: 12px;
        justify-content: space-between;
        min-height: 52px;
        padding: 9px 0;
        margin: 0;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-setting-row]:last-child,
      [data-dsh-trash-section] [data-dsh-desktop-setting-row]:last-child { border-bottom: 0; }
      [data-dsh-desktop-settings] [data-dsh-desktop-setting-label],
      [data-dsh-trash-section] [data-dsh-desktop-setting-label] {
        color: var(--dsw-alias-label-primary, #1f232b);
        display: block;
        flex: 1 1 auto;
        font-size: 13px;
        line-height: 1.4;
        min-width: 0;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-setting-detail] {
        color: var(--dsw-alias-label-secondary, #6d7380);
        display: block;
        font-size: 11px;
        line-height: 1.35;
        margin-top: 1px;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-shortcut] {
        background: var(--dsw-alias-fill-l2, rgba(31, 35, 43, .08));
        border-radius: 6px;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12px;
        padding: 3px 6px;
        white-space: nowrap;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-record],
      [data-dsh-desktop-settings] [data-dsh-desktop-lan-target],
      [data-dsh-desktop-settings] [data-dsh-whale-restart],
      [data-dsh-desktop-settings] [data-dsh-whale-author],
      [data-dsh-trash-section] [data-dsh-desktop-lan-target] {
        background: transparent;
        border: 1px solid var(--dsw-alias-border-l2, rgba(31, 35, 43, .12));
        border-radius: 8px;
        color: var(--dsw-alias-label-primary, #1f232b);
        cursor: pointer;
        font-size: 12.5px;
        padding: 5px 10px;
        white-space: nowrap;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-record]:hover,
      [data-dsh-desktop-settings] [data-dsh-desktop-lan-target]:hover,
      [data-dsh-desktop-settings] [data-dsh-whale-restart]:hover,
      [data-dsh-desktop-settings] [data-dsh-whale-author]:hover,
      [data-dsh-trash-section] [data-dsh-desktop-lan-target]:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(31, 35, 43, .06)); }
      [data-dsh-desktop-settings] [data-dsh-desktop-record][disabled],
      [data-dsh-desktop-settings] [data-dsh-desktop-lan-target][disabled],
      [data-dsh-trash-section] [data-dsh-desktop-lan-target][disabled] { cursor: wait; opacity: .65; }
      [data-dsh-desktop-settings] [data-dsh-whale-size-range] { accent-color: var(--dsw-alias-brand-primary, #4d6bfe); width: 140px; }
      [data-dsh-desktop-settings] [data-dsh-whale-hint] {
        align-items: center;
        color: var(--dsw-alias-label-secondary, #606878);
        display: flex;
        flex-wrap: wrap;
        font-size: 12px;
        gap: 8px;
        margin: 2px 0 4px;
      }
      [data-dsh-desktop-settings] [data-dsh-whale-author] { align-self: flex-start; }
      [data-dsh-desktop-settings] [data-dsh-desktop-lan-actions],
      [data-dsh-trash-section] [data-dsh-desktop-lan-actions] {
        align-items: center;
        display: inline-flex;
        gap: 8px;
        flex-shrink: 0;
        flex-wrap: wrap;
        justify-content: flex-end;
      }
      [data-dsh-runtime-panel] {
        background: var(--dsh-controls-panel-muted);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 10px;
        display: grid;
        gap: 8px;
        margin: 10px 0 2px;
        padding: 10px 12px;
      }
      [data-dsh-runtime-form] { align-items: center; display: flex; flex-wrap: wrap; gap: 7px; }
      [data-dsh-runtime-form] input,
      [data-dsh-runtime-form] select {
        background: var(--dsh-controls-panel);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 7px;
        color: var(--dsh-controls-text);
        font: 12px ui-monospace, SFMono-Regular, Menlo, monospace;
        min-width: 130px;
        padding: 6px 8px;
      }
      [data-dsh-runtime-row] { align-items: center; border-top: 1px solid var(--dsh-controls-border); display: flex; gap: 10px; justify-content: space-between; padding-top: 8px; }
      [data-dsh-runtime-row] small { color: var(--dsh-controls-muted); display: block; font-size: 11px; }
      [data-dsh-runtime-status] { color: var(--dsh-controls-muted); font-size: 11px; white-space: nowrap; }
      [data-dsh-desktop-settings] [data-dsh-market-risk] {
        align-items: flex-end;
        display: inline-flex;
        flex-direction: column;
        gap: 5px;
        max-width: 280px;
      }
      [data-dsh-desktop-settings] [data-dsh-market-risk] small {
        color: var(--dsw-alias-state-warning-primary, #9a6700);
        font-size: 11px;
        line-height: 1.4;
        text-align: right;
      }
      [data-dsh-desktop-settings] [data-dsh-market-operation] {
        align-items: flex-end;
        display: flex;
        flex-direction: column;
        gap: 5px;
        max-width: 100%;
      }
      [data-dsh-desktop-settings] [data-dsh-market-operation] > small {
        color: var(--dsw-alias-label-secondary, #667085);
        line-height: 1.4;
        text-align: right;
      }
      [data-dsh-desktop-settings] [data-dsh-market-operation][data-state="failure"] > small {
        color: var(--dsw-alias-state-error-primary, #c33);
      }
      [data-dsh-desktop-settings] [data-dsh-market-technical] {
        max-width: 320px;
        text-align: right;
      }
      [data-dsh-desktop-settings] [data-dsh-market-technical] summary {
        color: var(--dsw-alias-label-secondary, #667085);
        cursor: pointer;
        font-size: 11px;
      }
      [data-dsh-desktop-settings] [data-dsh-market-technical] code {
        background: var(--dsw-alias-bg-subtle, rgba(31, 35, 43, .045));
        border-radius: 7px;
        display: block;
        font-size: 10.5px;
        line-height: 1.45;
        margin: 5px 0;
        max-height: 92px;
        overflow: auto;
        overflow-wrap: anywhere;
        padding: 7px;
        text-align: left;
        white-space: pre-wrap;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-connect] {
        background: var(--dsh-controls-panel-muted);
        border: 1px solid color-mix(in srgb, var(--dsh-controls-accent) 18%, var(--dsh-controls-border));
        border-radius: 11px;
        margin: 0 0 12px;
        padding: 11px;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-head] {
        align-items: flex-start;
        display: flex;
        gap: 10px;
        justify-content: space-between;
        margin-bottom: 10px;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-status] {
        align-items: center;
        background: var(--dsh-controls-panel);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 999px;
        color: var(--dsh-controls-muted);
        display: inline-flex;
        flex: 0 0 auto;
        font-size: 10px;
        gap: 5px;
        line-height: 1;
        padding: 5px 7px;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-status]::before {
        background: var(--dsh-controls-muted);
        border-radius: 999px;
        content: "";
        height: 6px;
        width: 6px;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-status][data-state="ready"]::before { background: #128b5c; }
      [data-dsh-desktop-settings] [data-dsh-connect-status][data-state="starting"],
      [data-dsh-desktop-settings] [data-dsh-connect-status][data-state="degraded"] { color: var(--dsw-alias-state-warning-primary, #9a6700); }
      [data-dsh-desktop-settings] [data-dsh-connect-status][data-state="starting"]::before,
      [data-dsh-desktop-settings] [data-dsh-connect-status][data-state="degraded"]::before { background: #9a6700; }
      [data-dsh-desktop-settings] [data-dsh-connect-status][data-state="crashed"] { color: var(--dsw-alias-state-error-primary, #c33); }
      [data-dsh-desktop-settings] [data-dsh-connect-status][data-state="crashed"]::before { background: #c33; }
      [data-dsh-desktop-settings] [data-dsh-connect-copy] {
        color: var(--dsh-controls-muted);
        display: block;
        font-size: 11px;
        line-height: 1.45;
        margin-top: 3px;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-fields] {
        border: 0;
        display: grid;
        gap: 8px;
        margin: 0;
        min-width: 0;
        padding: 0;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-field] {
        align-items: center;
        display: grid;
        gap: 8px;
        grid-template-columns: minmax(88px, .42fr) minmax(0, 1fr);
      }
      [data-dsh-desktop-settings] [data-dsh-connect-field] > span {
        color: var(--dsh-controls-muted);
        font-size: 11px;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-field] input,
      [data-dsh-desktop-settings] [data-dsh-connect-field] select {
        background: var(--dsh-controls-panel);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 7px;
        color: var(--dsh-controls-text);
        min-width: 0;
        padding: 6px 8px;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-field] select { font: inherit; width: 100%; }
      [data-dsh-desktop-settings] [data-dsh-connect-field] select:focus-visible {
        outline: 2px solid var(--dsh-controls-accent);
        outline-offset: 2px;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-field] select:disabled { cursor: not-allowed; opacity: .5; }
      [data-dsh-desktop-settings] [data-dsh-connect-workspace] {
        align-items: center;
        display: flex;
        gap: 6px;
        min-width: 0;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-workspace] input { flex: 1; min-width: 0; }
      [data-dsh-desktop-settings] [data-dsh-connect-workspace] button { flex: 0 0 auto; }
      [data-dsh-desktop-settings] [data-dsh-connect-actions] {
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        justify-content: flex-end;
        margin-top: 10px;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-actions] button,
      [data-dsh-desktop-settings] [data-dsh-connect-manager] {
        border: 1px solid var(--dsh-controls-border);
        border-radius: 999px;
        cursor: pointer;
        font-size: 11px;
        padding: 5px 9px;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-actions] button[data-primary],
      [data-dsh-desktop-settings] [data-dsh-connect-manager][data-primary] {
        background: var(--dsh-controls-accent);
        border-color: var(--dsh-controls-accent);
        color: #fff;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-actions] button:not([data-primary]) {
        background: var(--dsh-controls-panel);
        color: var(--dsh-controls-text);
      }
      [data-dsh-desktop-settings] [data-dsh-connect-actions] button[disabled],
      [data-dsh-desktop-settings] [data-dsh-connect-manager][disabled] { cursor: wait; opacity: .6; }
      [data-dsh-desktop-settings] [data-dsh-connect-manager] {
        max-width: 100%;
        overflow-wrap: anywhere;
        white-space: normal;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-meta],
      [data-dsh-desktop-settings] [data-dsh-connect-health],
      [data-dsh-desktop-settings] [data-dsh-connect-message] {
        color: var(--dsh-controls-muted);
        display: block;
        font-size: 10.5px;
        line-height: 1.45;
        margin: 8px 0 0;
      }
      [data-dsh-desktop-settings] [data-dsh-connect-message][data-state="error"] { color: var(--dsw-alias-state-error-primary, #c33); }
      [data-dsh-desktop-settings] [data-dsh-connect-unavailable] {
        color: var(--dsh-controls-muted);
        font-size: 11px;
        line-height: 1.45;
        margin: 0 0 12px;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-checkbox] { height: 16px; width: 16px; }
      [data-dsh-desktop-settings] [data-dsh-desktop-status] {
        color: var(--dsw-alias-state-error-primary, #c33);
        font-size: 12px;
        grid-column: 1 / -1;
        line-height: 1.4;
        margin: 10px 0 0;
      }
      [data-dsh-desktop-settings-group] {
        align-self: start;
        background: var(--dsh-controls-panel);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 14px;
        margin: 0;
        padding: 15px 17px 5px;
      }
      [data-dsh-desktop-settings-group][data-dsh-desktop-group="habits"] {
        grid-column: 1;
        grid-row: 4 / span 2;
      }
      [data-dsh-desktop-settings-group][data-dsh-desktop-group="services"] { grid-column: 2; grid-row: 4; }
      [data-dsh-desktop-settings-group][data-dsh-desktop-group="recovery"] { grid-column: 2; grid-row: 5; }
      [data-dsh-desktop-settings-group][data-dsh-desktop-group="services"] [data-dsh-desktop-setting-row] {
        align-items: stretch;
        flex-direction: column;
      }
      [data-dsh-desktop-settings-group][data-dsh-desktop-group="services"] [data-dsh-desktop-lan-actions] {
        justify-content: space-between;
        width: 100%;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-shortcut-row],
      [data-dsh-desktop-settings-group][data-dsh-desktop-group="recovery"] [data-dsh-desktop-setting-row] {
        align-items: stretch;
        flex-direction: column;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-shortcut-row] [data-dsh-desktop-lan-actions] {
        justify-content: space-between;
        width: 100%;
      }
      [data-dsh-desktop-settings-group][data-dsh-desktop-group="recovery"] [data-dsh-desktop-lan-target] {
        align-self: flex-end;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-lan-row] {
        align-items: flex-start;
      }
      [data-dsh-desktop-settings-group-title] {
        color: var(--dsh-controls-text);
        font-size: 12px;
        font-weight: 700;
        letter-spacing: .02em;
        margin: 0 0 4px;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-health] {
        grid-column: 1 / -1;
        grid-row: 3;
        padding-bottom: 13px;
      }
      [data-dsh-desktop-settings] [data-dsh-health-head] {
        align-items: flex-start;
        display: flex;
        gap: 16px;
        justify-content: space-between;
      }
      [data-dsh-desktop-settings] [data-dsh-health-copy] {
        color: var(--dsh-controls-muted);
        display: block;
        font-size: 11px;
        line-height: 1.45;
        margin-top: 2px;
      }
      [data-dsh-desktop-settings] [data-dsh-health-network] {
        align-items: center;
        color: var(--dsh-controls-muted);
        cursor: pointer;
        display: flex;
        font-size: 11px;
        gap: 7px;
        margin-top: 10px;
      }
      [data-dsh-desktop-settings] [data-dsh-health-results] {
        display: grid;
        gap: 7px;
        list-style: none;
        margin: 12px 0 0;
        padding: 0;
      }
      [data-dsh-desktop-settings] [data-dsh-health-result] {
        align-items: start;
        background: var(--dsh-controls-panel-muted);
        border-radius: 9px;
        display: grid;
        gap: 3px 10px;
        grid-template-columns: auto minmax(0, 1fr);
        padding: 9px 10px;
      }
      [data-dsh-desktop-settings] [data-dsh-health-badge] {
        border-radius: 999px;
        font-size: 10px;
        font-weight: 700;
        grid-row: 1 / span 2;
        line-height: 1;
        min-width: 34px;
        padding: 5px 6px;
        text-align: center;
      }
      [data-dsh-desktop-settings] [data-dsh-health-badge][data-status="ok"] { background: rgba(18, 139, 92, .12); color: #128b5c; }
      [data-dsh-desktop-settings] [data-dsh-health-badge][data-status="warning"] { background: rgba(154, 103, 0, .13); color: #9a6700; }
      [data-dsh-desktop-settings] [data-dsh-health-badge][data-status="failed"] { background: rgba(204, 51, 51, .11); color: #c33; }
      [data-dsh-desktop-settings] [data-dsh-health-label] { font-size: 12px; font-weight: 650; line-height: 1.4; }
      [data-dsh-desktop-settings] [data-dsh-health-detail],
      [data-dsh-desktop-settings] [data-dsh-health-action] { color: var(--dsh-controls-muted); font-size: 11px; line-height: 1.45; }
      [data-dsh-desktop-settings] [data-dsh-health-action] { color: var(--dsh-controls-text); grid-column: 2; }
      [data-dsh-desktop-settings] [data-dsh-health-repair] { grid-column: 2; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
      [data-dsh-desktop-settings] [data-dsh-health-repair] a {
        color: var(--dsh-controls-accent, #4d6bfe); font-size: 12px; font-weight: 650;
        text-decoration: none; padding: 4px 10px; border-radius: 999px;
        border: 1px solid var(--dsh-controls-border); background: var(--dsh-controls-panel-muted);
      }
      [data-dsh-desktop-settings] [data-dsh-health-repair] a[data-dsh-health-repair-alt] { font-weight: 500; opacity: .85; }
      [data-dsh-desktop-settings] [data-dsh-health-repair] small { color: var(--dsh-controls-muted); font-size: 11px; line-height: 1.45; width: 100%; }
      [data-dsh-desktop-settings] [data-dsh-desktop-advanced] {
        background: var(--dsh-controls-panel-muted);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 14px;
        grid-column: 1 / -1;
        margin: 0;
        padding: 13px 17px;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-advanced] > summary {
        align-items: center;
        color: var(--dsh-controls-text);
        cursor: pointer;
        display: flex;
        gap: 8px;
        justify-content: space-between;
        list-style: none;
        padding: 2px 0;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-advanced] > summary::-webkit-details-marker { display: none; }
      [data-dsh-desktop-settings] [data-dsh-desktop-advanced] > summary::after {
        color: var(--dsh-controls-accent);
        content: "+";
        flex: 0 0 auto;
        font-size: 18px;
        font-weight: 400;
        line-height: 1;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-advanced][open] > summary::after { content: "−"; }
      [data-dsh-desktop-settings] [data-dsh-desktop-advanced] > summary:focus-visible {
        outline: 2px solid var(--dsh-controls-accent);
        outline-offset: 3px;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-advanced] > summary span { font-size: 13px; font-weight: 650; }
      [data-dsh-desktop-settings] [data-dsh-desktop-advanced] > summary small {
        color: var(--dsh-controls-muted);
        flex: 1;
        font-size: 11px;
        line-height: 1.4;
      }
      [data-dsh-desktop-settings] [data-dsh-desktop-advanced] [data-dsh-desktop-settings-group] {
        background: transparent;
        border: 0;
        border-radius: 0;
        margin-top: 10px;
        padding: 10px 0 0;
      }
      /* 安全模式常驻横幅：位于视口底部，第三方插件隔离期间提醒。 */
      [data-dsh-safe-mode-banner] {
        align-items: center;
        background: var(--dsh-controls-accent, #4d6bfe);
        border-radius: 999px;
        bottom: 14px;
        box-shadow: 0 6px 22px rgba(31, 35, 43, .22);
        color: #fff;
        display: inline-flex;
        font-size: 12px;
        font-weight: 600;
        gap: 12px;
        left: 50%;
        padding: 7px 8px 7px 14px;
        pointer-events: auto;
        position: fixed;
        transform: translateX(-50%);
        white-space: nowrap;
        z-index: 1300;
      }
      [data-dsh-safe-mode-banner] button {
        background: rgba(255, 255, 255, .16);
        border: 1px solid rgba(255, 255, 255, .35);
        border-radius: 999px;
        color: #fff;
        cursor: pointer;
        font-size: 12px;
        font-weight: 700;
        padding: 4px 10px;
      }
      [data-dsh-safe-mode-banner] button:hover { background: rgba(255, 255, 255, .26); }
      [data-dsh-safe-mode-banner] button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
      /* 垃圾桶：与设置页同款排版（分组卡片 → 行 → 行内按钮），补页签/徽标/空态。 */
      [data-dsh-trash-section] { grid-column: 1 / -1; }
      [data-dsh-trash-tabs] { align-items: center; display: flex; gap: 6px; margin: 2px 0 10px; }
      [data-dsh-trash-tab] {
        background: transparent;
        border: 1px solid var(--dsh-controls-border);
        border-radius: 999px;
        color: var(--dsh-controls-muted);
        cursor: pointer;
        font-size: 12px;
        padding: 5px 12px;
      }
      [data-dsh-trash-tab]:hover { border-color: color-mix(in srgb, var(--dsh-controls-accent) 40%, var(--dsh-controls-border)); color: var(--dsh-controls-text); }
      [data-dsh-trash-tab][data-active] {
        background: var(--dsh-controls-accent-soft);
        border-color: color-mix(in srgb, var(--dsh-controls-accent) 30%, transparent);
        color: var(--dsh-controls-accent);
        font-weight: 650;
      }
      [data-dsh-trash-tab]:focus-visible { outline: 2px solid var(--dsh-controls-accent); outline-offset: 2px; }
      [data-dsh-trash-spacer] { flex: 1; }
      [data-dsh-trash-badge] {
        background: var(--dsh-controls-panel-muted);
        border: 1px solid var(--dsh-controls-border);
        border-radius: 999px;
        color: var(--dsh-controls-muted);
        display: inline-block;
        font-size: 10px;
        font-weight: 700;
        line-height: 1;
        margin-left: 6px;
        padding: 4px 7px;
        vertical-align: 1px;
      }
      [data-dsh-trash-detail] {
        color: var(--dsh-controls-muted);
        display: block;
        font-size: 11px;
        line-height: 1.45;
        margin-top: 2px;
        overflow-wrap: anywhere;
      }
      [data-dsh-trash-origin] { display: block; max-width: 460px; opacity: .85; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      [data-dsh-trash-empty] {
        border: 1px dashed var(--dsh-controls-border);
        border-radius: 12px;
        color: var(--dsh-controls-muted);
        display: flex;
        flex-direction: column;
        gap: 4px;
        justify-content: center;
        padding: 26px 14px;
        text-align: center;
      }
      [data-dsh-trash-empty] strong { color: var(--dsh-controls-text); font-size: 13px; }
      [data-dsh-trash-confirm] {
        align-items: center;
        color: var(--dsw-alias-state-warning-primary, #9a6700);
        display: inline-flex;
        flex-wrap: wrap;
        font-size: 12px;
        gap: 6px;
        justify-content: flex-end;
      }
      [data-dsh-trash-message] { color: var(--dsh-controls-muted); font-size: 12px; line-height: 1.5; margin: 8px 0 0; }
      [data-dsh-trash-group-label] { color: var(--dsh-controls-muted); font-size: 11px; font-weight: 700; letter-spacing: .04em; margin: 12px 0 2px; }
      @media (max-width: 680px) {
        [data-dsh-desktop-controls] { top: 12px; right: 12px; }
        [data-dsh-desktop-controls] [data-dsh-controls-label] { display: none; }
      }
      @media (max-width: 900px) {
        [data-dsh-desktop-settings] { grid-template-columns: 1fr; }
        [data-dsh-desktop-settings-group][data-dsh-desktop-group],
        [data-dsh-desktop-settings] [data-dsh-desktop-advanced] {
          grid-column: 1;
          grid-row: auto;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        [data-dsh-desktop-controls] [data-dsh-controls-trigger] { transition: none; }
      }
    `;
    if (typeof document !== "undefined" && document.querySelector("style[data-dsh-desktop-controls-css]") === null) {
      const style = document.createElement("style");
      style.dataset.dshDesktopControlsCss = "";
      style.textContent = css;
      document.head.append(style);
    }

    const COPY = {
      zh: {
        trigger: "桌面工具", title: "桌面工具", panelCopy: "连接移动设备、调整桌面习惯，或在异常时恢复 Harness。", ready: "已就绪",
        panelConnect: "连接", panelRecovery: "恢复", panelMaintenance: "维护", panelInfo: "信息",
        feishuEntry: "飞书连接", feishuEntryDetail: "扫码创建、管理应用与消息样式", feishuBoundary: "在独立管理窗口中保存应用、开启或关闭连接。关闭窗口不会关闭连接；进入此页不会自动连接。",
        feishuQuickTitle: "飞书连接状态", feishuApplication: "当前应用", feishuProcess: "桌面进程", feishuNoApplication: "未选择应用", feishuLoading: "正在读取连接状态…",
        feishuConfigureHint: "还没有可连接的应用。打开管理窗口扫码创建或添加已有应用；这里不会自动连接。",
        feishuSecretReentryHint: "旧版 Secret 需要重新录入；不会在这里自动重连。",
        feishuSafeModeHint: "安全模式已暂停连接；退出安全模式后可手动开启。",
        feishuDisabledHint: "连接已显式关闭；再次开启不会改动保存的应用配置。",
        feishuStoppedHint: "配置已保存，桌面进程尚未启动。",
        feishuReadyHint: "进程就绪只代表服务已启动；飞书通道与 DSH 任务分别确认。",
        feishuCrashHint: "上次启动失败；确认配置后可显式重试，不会自动反复重连。",
        feishuStart: "开启连接", feishuStop: "关闭连接", feishuRestart: "重新连接", feishuWorking: "处理中…", feishuManage: "管理应用",
        feishuStartFailed: "开启失败：", feishuStopFailed: "关闭失败：",
        about: "关于",
        star: "在 GitHub 上 Star",
        checkUpdates: "检查更新",
        openLogs: "打开日志",
        exportDiagnostics: "导出诊断",
        restartHarness: "重启 Harness",
        unavailable: "请右键窗口或点击系统托盘图标使用桌面工具。",
        actionFailed: "操作未完成",
        actionFailedSeparator: "：",
        actionBridgeUnavailable: "桌面桥不可用；请从系统托盘重试或重新打开桌面设置。",
        companionGroup: "伴随窗口",
        settingsTitle: "桌面设置", settingsCopy: "连接设备、调整桌面习惯；需要时可从这里体检、恢复或维护 Harness。",
        guideEyebrow: "第一次使用", guideTitle: "从这里开始", guideClose: "关闭首次使用引导", guideIntro: "无需先安装插件，完成下面四步即可开始。",
        guideRuntime: "运行环境就绪", guideWorkspace: "选择工作区", guideModel: "配置模型", guideTask: "完成第一条任务", guideDone: "完成", guidePending: "待完成", guideMarketOptional: "插件市场是可选项，不影响你先完成第一条任务。",
        healthTitle: "运行体检", healthCopy: "检查运行环境、数据目录、Harness、本地连接、Profile 和插件状态。结果仅保留在本机并已脱敏，不上传，也不会自动修复文件。", healthRun: "开始体检", healthAgain: "重新体检", healthRunning: "检查中…", healthNetwork: "额外检查代理、registry 和更新源连通性（会发起网络请求）", healthOk: "正常", healthWarning: "警告", healthFailed: "失败", healthRepairGet: "获取重装包", healthRepairAlt: "备用线路", healthRepairSteps: "① 完全退出 dsh-desktop（含托盘）→ ② 运行下载的安装包覆盖安装 → ③ 完成后重新体检",
        groupHabits: "桌面习惯", groupServices: "账户与插件", groupRecovery: "恢复", groupPlugins: "插件", groupOptional: "维护与迁移", groupExtensions: "扩展",
        whaleTitle: "小鲸鱼桌宠", whaleDetail: "内置社区插件 dsh-whale-widget：默认开启，右下角显示 DeepSeek 余额与今日已用；主窗口最小化后小鲸鱼仍留在桌面。原作者 MeteorNOX，问题请反馈给上游项目。",
        whaleRestartHint: "切换后需重启 Harness 生效。", whaleRestartNow: "立即重启", whaleAuthor: "打开原作者项目",
        whaleSize: "桌面伴窗大小", whaleSizeDetail: "仅影响最小化后的桌面伴窗 · {size} px",
        connectTitle: "飞书消息连接", connectCopy: "从飞书发起 DSH 任务；Secret 只保存在本机主进程。", connectEnabled: "启用连接", connectAppId: "App ID", connectAppSecret: "App Secret", connectAppSecretPlaceholder: "留空以保留已保存的 Secret", connectWorkspace: "默认工作区", connectChoose: "选择", connectSave: "保存连接", connectStart: "启动", connectStop: "停止", connectRestart: "重连", connectStatus: "状态", connectDisabled: "未启用", connectStopped: "已停止", connectStarting: "启动中", connectReady: "已连接", connectDegraded: "连接不稳定", connectCrashed: "连接已崩溃", connectSecretStored: "Secret 已保存", connectSecretMissing: "尚未保存 Secret", connectProtected: "系统安全存储", connectFileFallback: "本机受限存储", connectSaved: "连接设置已保存。", connectInvalidWorkspace: "请选择存在的绝对工作区目录。", connectInvalid: "请填写 App ID 并选择工作区。", connectStorage: "设置或凭证保存失败，请重试。", connectUnavailable: "连接桥不可用；请使用系统托盘或重新打开桌面设置。", connectLastError: "最近错误",
        lanSettings: "连接移动设备", lanSettingsDetail: "手机与电脑连接同一局域网，扫码即可进入 Harness Web 界面。",
        connectSecretReentry: "请重新录入一次 App Secret；不会读取旧 macOS 钥匙串凭据。", connectFilePlaintext: "未加密文件",
        connectDetailTitle: "消息详细度", connectDetailFull: "完整", connectDetailCompact: "精简", connectDetailQuiet: "静默", connectQuietHint: "静默仍会回复最终结果，并保留必要错误与权限交互。",
        connectManage: "管理应用／扫码创建", connectAdvanced: "高级：当前应用配置", connectServiceReady: "服务已启动", connectChannel: "飞书通道", connectDsh: "DSH 任务", connectUnknown: "尚未确认", connectOnline: "在线", connectOffline: "离线", connectModelUnknown: "尚未通过任务验证", connectModelAvailable: "任务已完成", connectModelUnavailable: "任务失败", connectModelKeyMissing: "请在主窗口 Models 页面配置模型 API key，不要填入机器人 Secret。",
        connectStreamPreview: "流式预览", connectStreamPreviewInterval: "刷新间隔", connectPreviewCurrent: "当前：{seconds}s",
        connectCardModeTitle: "卡片样式", connectCardModeLegacy: "经典", connectCardModeRich: "富卡片（Card 2.0）",
        connectProgressStyleTitle: "进度展示", connectProgressStyleLegacy: "逐条", connectProgressStyleCompact: "单消息更新", connectProgressStyleCard: "结构化卡片",
        lanStart: "开始配对", lanShowQr: "显示二维码", lanStop: "停止共享",
        shortcut: "唤起快捷键", record: "重新设置", recording: "请按下快捷键…",
        shortcutHelp: "至少包含一个修饰键，例如 Ctrl + Alt + K。",
        launchAtLogin: "开机启动",
        launchHidden: "启动后隐藏到托盘",
        notifications: "桌面通知",
        deletionInterception: '删除拦截',
        deletionInterceptionDetail: '开启后 Agent 删除命令会先移入垃圾桶；切换后自动重启内核。',
        screenCapture: "屏幕捕获", screenCaptureDetail: "开启后 Agent 可截屏并作为会话附件（需要视觉模型）；切换后自动重启内核。",
        screenCapturePermission: "尚未授权屏幕录制：请在 系统设置 → 隐私与安全性 → 屏幕录制 中允许 dsh-desktop，然后重试。",
        safeMode: "安全模式", safeModeDetail: "隔离第三方插件，仅运行官方与内置扩展。",
        safeModeStart: "以安全模式启动", safeModeExit: "退出安全模式",
        market: "插件市场", marketDetail: "社区插件全部由你手动安装；dsh-desktop 不会预装或静默恢复。",
        marketInstall: "安装插件市场", marketReinstall: "重新安装", marketWorking: "处理中", marketInstalledHint: "已安装 · 打开 设置 → 插件市场", marketMissing: "尚未安装", marketDamaged: "安装记录或文件不完整", marketFailed: "安装未完成，请重试。", marketRestartFailed: "已安装，但重启 Harness 失败；请从恢复区重试。", marketRisk: "将从网络下载并运行第三方社区代码及其安装脚本，请确认来源后继续。", marketConfirm: "确认安装", marketCancel: "取消",
        marketPreparing: "正在准备随包 Node、pnpm 与系统代理…", marketInstalling: "正在下载并安装，可能需要几分钟…", marketVerifying: "正在验证 profile 与实际安装版本…", marketRestarting: "安装完成，正在重启 Harness…", marketSuccess: "插件市场 {version} 已安装并运行。",
        marketNetworkFailed: "无法连接插件源，请检查网络或 registry 后重试。", marketProxyFailed: "系统代理无法连接插件源，请检查代理设置后重试。", marketTimeoutFailed: "安装等待超时，已停止本次操作；可以直接重试。", marketProfileFailed: "数据目录不可写或 profile 状态不完整，请修复后重试。", marketIncompatibleFailed: "已安装的插件市场版本与当前内核不兼容，Harness 启动时会跳过它；请升级内核，或按技术详情里的命令允许该版本后重试。", marketScriptFailed: "社区包的安装脚本失败；未把它标记为已安装。", marketSpawnFailed: "随包安装工具无法启动，请导出诊断报告。", marketUnknownFailed: "安装命令未完成；请查看技术详情后重试。",
        marketTechnical: "查看脱敏技术详情", marketCopy: "复制技术详情", marketCopied: "已复制", marketAsk: "问 AI", marketAskBusy: "创建中…", marketAskCreated: "已创建诊断会话，可在侧栏打开。", marketAskUnavailable: "Harness 不可用，请先重启或导出诊断。", marketAskUnsupported: "当前内核不支持自动建会话，请导出诊断。", marketAskFailed: "诊断会话创建失败，请导出诊断。",
        balance: "余额", recharge: "充值",
        kernel: "内核版本", kernelBundled: "内置", kernelOverlay: "已切换",
        runtimeManager: "多版本运行环境", runtimeManagerDetail: "安装多个官方 dsh 版本；每个环境拥有独立数据目录，可同时运行。", runtimeCatalog: "版本目录", runtimeSource: "来源", runtimeOfficial: "官方", runtimeCommunity: "社区", runtimeOpen: "查看发布页", runtimeVersionPlaceholder: "版本号，例如 0.1.1-rc.3", runtimeInstall: "安装版本", runtimeNamePlaceholder: "环境名称", runtimeCreate: "创建环境", runtimeEmpty: "先安装一个官方版本", runtimeStart: "启动", runtimeStop: "停止", runtimeUninstall: "卸载 runtime", runtimeMissing: "runtime 已卸载，环境数据仍保留", runtimeStopped: "已停止", runtimeStarting: "启动中", runtimeRunning: "运行中", runtimeFailed: "启动失败", runtimeUninstallConfirm: "卸载 runtime {version}？该环境的数据会保留。",
        kernelCheck: "检查新版", kernelInstall: "安装最新", kernelRestore: "恢复内置",
        kernelUpToDate: "已是最新版本。",
        kernelAvailable: "发现内核新版 {version}，可点击安装。", kernelInstalling: "正在安装并切换，可能需要几分钟…", kernelReady: "内核 {version} 已安装并运行。", kernelCheckFailed: "无法检查内核更新，请检查网络后重试。", kernelInstallFailed: "内核安装失败，尚未切换；请检查网络后重试。", kernelSwitchFailed: "内核已安装，但 Harness 重启失败。", kernelRolledBack: "新版内核健康检查失败，已恢复内置内核。", kernelRestored: "已恢复内置内核。", kernelRestoreFailed: "恢复内置内核后重启失败。", kernelUnavailable: "当前构建暂不可用内核更新。", kernelFailed: "操作未完成，请重试。",
        safeModeBanner: "安全模式：第三方插件已隔离",
        safeModeSuspect: "疑似插件：{id}（{name}），可在官方「设置 → 插件」中卸载。",
        quarantineBanner: "问题插件已自动隔离，Harness 已恢复",
        quarantineSuspect: "疑似插件：{id}（{name}）。可升级并重新启用，或保持隔离。",
        quarantineUpdate: "升级并重新启用", quarantineWorking: "正在升级…",
        presetsTitle: "Agent 预设", presetsDetail: "导出或导入 .dshpreset 便携预设包，备份或分享 Agent 预设。",
        presetsExport: "导出预设", presetsImport: "导入预设",
        advancedTitle: "高级工具", advancedDetail: "屏幕捕获、内核维护和 Agent 预设",
        presetExported: "已导出 {name}。", presetImported: "已导入 {name}。",
        presetSkipped: "已跳过 {name}。", presetInvalid: "文件无效或操作失败。",
        presetEmpty: "没有可导出的用户预设。",
        unsupported: "当前平台不支持此项。", saved: "已保存",
        invalid: "快捷键格式不正确。", conflict: "快捷键已被其它应用占用，请换一个。",
      },
      en: {
        trigger: "Desktop tools", title: "Desktop tools", panelCopy: "Connect a device, tune desktop habits, or recover Harness when needed.", ready: "Ready",
        panelConnect: "Connect", panelRecovery: "Recovery", panelMaintenance: "Maintenance", panelInfo: "Information",
        feishuEntry: "Feishu connections", feishuEntryDetail: "QR setup, applications and message styles", feishuBoundary: "Save applications and open or close connections in the manager. Closing its window does not disconnect. Visiting this page does not connect automatically.",
        feishuQuickTitle: "Feishu connection", feishuApplication: "Application", feishuProcess: "Desktop service", feishuNoApplication: "No application selected", feishuLoading: "Reading connection state…",
        feishuConfigureHint: "No application is ready. Open the manager to add one with a QR code; this panel never connects automatically.",
        feishuSecretReentryHint: "Re-enter the old Secret in the manager; nothing reconnects automatically here.",
        feishuSafeModeHint: "Safe Mode paused the connection; start it manually after leaving Safe Mode.",
        feishuDisabledHint: "The connection was explicitly closed; starting again keeps the saved application settings.",
        feishuStoppedHint: "Settings are saved; the desktop service has not started.",
        feishuReadyHint: "Service readiness only means the process started; the Feishu channel and DSH tasks are confirmed separately.",
        feishuCrashHint: "The last start failed. Retry explicitly after checking the settings; no automatic reconnect loop runs.",
        feishuStart: "Start connection", feishuStop: "Stop connection", feishuRestart: "Reconnect", feishuWorking: "Working…", feishuManage: "Manage",
        feishuStartFailed: "Start failed: ", feishuStopFailed: "Stop failed: ",
        about: "About",
        star: "Star on GitHub",
        checkUpdates: "Check for updates",
        openLogs: "Open logs",
        exportDiagnostics: "Export diagnostics",
        restartHarness: "Restart Harness",
        unavailable: "Right-click the window or use the system tray for desktop tools.",
        actionFailed: "Action did not complete",
        actionFailedSeparator: ": ",
        actionBridgeUnavailable: "The desktop bridge is unavailable; retry from the system tray or reopen Desktop settings.",
        companionGroup: "Companion windows",
        settingsTitle: "Desktop settings", settingsCopy: "Connect devices and tune desktop habits; inspect, recover, or maintain Harness when needed.",
        guideEyebrow: "FIRST RUN", guideTitle: "Start here", guideClose: "Dismiss first-run guide", guideIntro: "No plugin is required. Complete these four steps to get started.",
        guideRuntime: "Runtime ready", guideWorkspace: "Choose a workspace", guideModel: "Configure a model", guideTask: "Complete your first task", guideDone: "Done", guidePending: "To do", guideMarketOptional: "The plugin market is optional and never blocks your first task.",
        healthTitle: "Run health check", healthCopy: "Checks the runtime, data folders, Harness, loopback, profile, and plugin state. Results stay local and sanitized; nothing is uploaded or repaired automatically.", healthRun: "Run check", healthAgain: "Run again", healthRunning: "Checking…", healthNetwork: "Also check proxy, registry, and update-source connectivity (sends network requests)", healthOk: "OK", healthWarning: "Warning", healthFailed: "Failed", healthRepairGet: "Get the installer", healthRepairAlt: "Mirror link", healthRepairSteps: "① Quit dsh-desktop (also from the tray) → ② Run the downloaded installer over the existing install → ③ Run the health check again",
        groupHabits: "Desktop habits", groupServices: "Account & plugins", groupRecovery: "Recovery", groupPlugins: "Plugins", groupOptional: "Maintenance & migration", groupExtensions: "Extensions",
        whaleTitle: "Whale companion", whaleDetail: "Built-in community plugin dsh-whale-widget: on by default, shows DeepSeek balance and today's spend in the corner, and keeps the whale on the desktop while the main window is minimized. Created by MeteorNOX; please report issues to the upstream project.",
        whaleRestartHint: "Restart Harness to apply the change.", whaleRestartNow: "Restart now", whaleAuthor: "Open the upstream project",
        whaleSize: "Desktop companion size", whaleSizeDetail: "Only the companion after minimizing · {size} px",
        connectTitle: "Feishu message connection", connectCopy: "Start DSH tasks from Feishu. The Secret stays in the local main process.", connectEnabled: "Enable connection", connectAppId: "App ID", connectAppSecret: "App Secret", connectAppSecretPlaceholder: "Leave blank to keep the saved Secret", connectWorkspace: "Default workspace", connectChoose: "Choose", connectSave: "Save connection", connectStart: "Start", connectStop: "Stop", connectRestart: "Reconnect", connectStatus: "Status", connectDisabled: "Disabled", connectStopped: "Stopped", connectStarting: "Starting", connectReady: "Connected", connectDegraded: "Unstable", connectCrashed: "Crashed", connectSecretStored: "Secret saved", connectSecretMissing: "Secret not saved", connectProtected: "System secure storage", connectFileFallback: "Protected local file", connectSaved: "Connection settings saved.", connectInvalidWorkspace: "Choose an existing absolute workspace directory.", connectInvalid: "Enter an App ID and choose a workspace.", connectStorage: "Settings or credential storage failed; retry.", connectUnavailable: "The connection bridge is unavailable; use the system tray or reopen Desktop settings.", connectLastError: "Last error",
        lanSettings: "Connect a mobile device", lanSettingsDetail: "Same LAN as the computer; scan the QR code to enter the Harness Web UI.",
        connectSecretReentry: "Re-enter App Secret once. The old macOS keychain credential will not be accessed.", connectFilePlaintext: "unencrypted file",
        connectDetailTitle: "Message detail", connectDetailFull: "Full", connectDetailCompact: "Compact", connectDetailQuiet: "Quiet", connectQuietHint: "Quiet still sends the final answer and essential errors and permission prompts.",
        connectManage: "Manage applications / create with QR", connectAdvanced: "Advanced: selected application settings", connectServiceReady: "Service started", connectChannel: "Feishu channel", connectDsh: "DSH tasks", connectUnknown: "Not confirmed", connectOnline: "Online", connectOffline: "Offline", connectModelUnknown: "Not verified by a task", connectModelAvailable: "Task completed", connectModelUnavailable: "Task failed", connectModelKeyMissing: "Configure the model API key on the main window Models page, not in the robot Secret field.",
        connectStreamPreview: "Stream preview", connectStreamPreviewInterval: "Refresh interval", connectPreviewCurrent: "Current: {seconds}s",
        connectCardModeTitle: "Card style", connectCardModeLegacy: "Classic", connectCardModeRich: "Rich card (Card 2.0)",
        connectProgressStyleTitle: "Progress display", connectProgressStyleLegacy: "Separate messages", connectProgressStyleCompact: "Single message updates", connectProgressStyleCard: "Structured card",
        lanStart: "Start pairing", lanShowQr: "Show QR code", lanStop: "Stop sharing",
        shortcut: "Summon shortcut", record: "Change", recording: "Press a shortcut…",
        shortcutHelp: "Include at least one modifier, such as Ctrl + Alt + K.",
        launchAtLogin: "Launch at login",
        launchHidden: "Start hidden in the tray",
        notifications: "Desktop notifications",
        deletionInterception: "Deletion interception",
        deletionInterceptionDetail: "Intercept agent delete commands into the desktop trash first; the kernel restarts on toggle.",
        screenCapture: "Screen capture", screenCaptureDetail: "Lets the agent capture the screen as conversation attachments (vision model required); the kernel restarts on toggle.",
        screenCapturePermission: "Screen recording is not authorized; allow dsh-desktop in System Settings → Privacy → Screen Recording, then retry.",
        safeMode: "Safe Mode", safeModeDetail: "Quarantine third-party plugins; official and built-in extensions only.",
        safeModeStart: "Start in Safe Mode", safeModeExit: "Exit Safe Mode",
        market: "Plugin market", marketDetail: "Community plugins are always installed by you; dsh-desktop never bundles or silently restores them.",
        marketInstall: "Install the market", marketReinstall: "Reinstall", marketWorking: "Working", marketInstalledHint: "Installed · open Settings → Plugin Market", marketMissing: "Not installed", marketDamaged: "Install record or files are incomplete", marketFailed: "Install did not finish; retry when ready.", marketRestartFailed: "Installed, but Harness did not restart; retry from Recovery.", marketRisk: "This downloads and runs third-party community code and install scripts. Verify the source before continuing.", marketConfirm: "Confirm install", marketCancel: "Cancel",
        marketPreparing: "Preparing the bundled Node, pnpm, and system proxy…", marketInstalling: "Downloading and installing — this can take a few minutes…", marketVerifying: "Verifying the profile and installed version…", marketRestarting: "Installed; restarting Harness…", marketSuccess: "Plugin market {version} is installed and running.",
        marketNetworkFailed: "The plugin registry is unreachable. Check the network or registry and retry.", marketProxyFailed: "The system proxy could not reach the plugin registry. Check the proxy and retry.", marketTimeoutFailed: "The install timed out and was stopped; it is safe to retry.", marketProfileFailed: "The data directory is not writable or the profile is incomplete. Repair it and retry.", marketIncompatibleFailed: "The installed market version is incompatible with this kernel, so Harness skips it at startup. Update the kernel, or allow that exact version with the command in the technical detail, then retry.", marketScriptFailed: "The community package install script failed; it was not marked installed.", marketSpawnFailed: "The bundled install tools could not start. Export a diagnostic report.", marketUnknownFailed: "The install command did not finish. Review the technical detail and retry.",
        marketTechnical: "Show sanitized technical detail", marketCopy: "Copy technical detail", marketCopied: "Copied", marketAsk: "Ask AI", marketAskBusy: "Creating…", marketAskCreated: "Triage session created; open it from the sidebar.", marketAskUnavailable: "Harness is unavailable; restart it or export the report.", marketAskUnsupported: "This kernel cannot create a session; export the report.", marketAskFailed: "The triage session could not be created; export the report.",
        balance: "Balance", recharge: "Recharge",
        kernel: "Kernel version", kernelBundled: "bundled", kernelOverlay: "switched",
        runtimeManager: "Multi-version environments", runtimeManagerDetail: "Install official dsh versions side by side; each environment keeps isolated data and can run concurrently.", runtimeCatalog: "Edition catalog", runtimeSource: "Source", runtimeOfficial: "Official", runtimeCommunity: "Community", runtimeOpen: "Open release page", runtimeVersionPlaceholder: "Version, e.g. 0.1.1-rc.3", runtimeInstall: "Install version", runtimeNamePlaceholder: "Environment name", runtimeCreate: "Create environment", runtimeEmpty: "Install an official version first", runtimeStart: "Start", runtimeStop: "Stop", runtimeUninstall: "Uninstall runtime", runtimeMissing: "Runtime uninstalled; environment data is kept", runtimeStopped: "Stopped", runtimeStarting: "Starting", runtimeRunning: "Running", runtimeFailed: "Failed to start", runtimeUninstallConfirm: "Uninstall runtime {version}? The environment data will be kept.",
        kernelCheck: "Check for newer", kernelInstall: "Install latest", kernelRestore: "Restore bundled",
        kernelUpToDate: "You're on the latest version.",
        kernelAvailable: "Kernel {version} is available; install it when ready.", kernelInstalling: "Installing and switching — this can take a few minutes…", kernelReady: "Kernel {version} is installed and running.", kernelCheckFailed: "Couldn't check for kernel updates. Check your network and retry.", kernelInstallFailed: "Kernel install failed before switching. Check your network and retry.", kernelSwitchFailed: "The kernel installed, but Harness could not restart.", kernelRolledBack: "The new kernel failed its health check; the bundled kernel was restored.", kernelRestored: "The bundled kernel is restored.", kernelRestoreFailed: "Harness could not restart after restoring the bundled kernel.", kernelUnavailable: "Kernel updates are not available in this build.", kernelFailed: "The operation did not finish; please retry.",
        safeModeBanner: "Safe Mode: third-party plugins are quarantined",
        safeModeSuspect: "Suspected plugin: {id} ({name}). Uninstall it from Settings → Plugins.",
        quarantineBanner: "The problem plugin was quarantined and Harness recovered",
        quarantineSuspect: "Suspected plugin: {id} ({name}). Update and re-enable it, or keep it quarantined.",
        quarantineUpdate: "Update and re-enable", quarantineWorking: "Updating…",
        presetsTitle: "Agent presets", presetsDetail: "Export or import .dshpreset portable packages to back up or share agent presets.",
        presetsExport: "Export preset", presetsImport: "Import preset",
        advancedTitle: "Advanced tools", advancedDetail: "Screen capture, kernel maintenance, and agent presets",
        presetExported: "Exported {name}.", presetImported: "Imported {name}.",
        presetSkipped: "Skipped {name}.", presetInvalid: "The file is invalid or the operation failed.",
        presetEmpty: "There is no user preset to export.",
        unsupported: "This option is not available on the current platform.", saved: "Saved",
        invalid: "That shortcut format is not supported.", conflict: "That shortcut is already in use. Choose another one.",
      },
    };

    function useChinese() {
      const [value, setValue] = react.useState(() => document.documentElement.lang.toLowerCase().startsWith("zh"));
      react.useEffect(() => {
        const html = document.documentElement;
        const observer = new MutationObserver(() => setValue(html.lang.toLowerCase().startsWith("zh")));
        observer.observe(html, { attributes: true, attributeFilter: ["lang"] });
        return () => observer.disconnect();
      }, []);
      return value;
    }

    function publicStatusOf(state) {
      if (state === undefined) return undefined;
      const byId = state.byId ?? {};
      const jobsBySession = state.jobsBySession ?? {};
      const ids = new Set([...Object.keys(byId), ...Object.keys(jobsBySession)]);
      const sessions = [...ids].map((id) => {
        const item = byId[id] ?? {};
        const jobs = Array.isArray(jobsBySession[id]) ? jobsBySession[id].map((job) => ({
          id: String(job.id ?? ""), label: String(job.label ?? job.kind ?? job.id ?? "background task"),
          status: job.status, ...(typeof job.detail === "string" ? { detail: job.detail } : {}),
        })).filter((job) => job.id !== "") : [];
        return {
          id, title: String(item.displayTitle ?? item.title ?? id), running: item.running === true,
          ...(typeof item.blank === "boolean" ? { blank: item.blank } : {}),
          ...(typeof item.pendingInteraction === "string" ? { pendingInteraction: item.pendingInteraction } : {}), jobs,
        };
      });
      return { sessions };
    }

    function keyFromEvent(event) {
      const modifiers = [];
      if (event.metaKey || event.ctrlKey) modifiers.push("CommandOrControl");
      if (event.altKey) modifiers.push("Alt");
      if (event.shiftKey) modifiers.push("Shift");
      const keys = {
        " ": "Space", Escape: "Escape", Esc: "Escape", Enter: "Enter", Tab: "Tab",
        Backspace: "Backspace", Delete: "Delete", Insert: "Insert", Home: "Home", End: "End",
        PageUp: "PageUp", PageDown: "PageDown", ArrowUp: "Up", ArrowDown: "Down",
        ArrowLeft: "Left", ArrowRight: "Right",
      };
      let key = keys[event.key] ?? event.key;
      if (/^[a-z]$/.test(key)) key = key.toUpperCase();
      if (!/^[A-Z0-9]$/.test(key) && !/^F(?:[1-9]|1[0-9]|2[0-4])$/.test(key) && ![
        "Space", "Escape", "Enter", "Tab", "Backspace", "Delete", "Insert", "Home", "End",
        "PageUp", "PageDown", "Up", "Down", "Left", "Right",
      ].includes(key)) return undefined;
      if (modifiers.length === 0 || ["Meta", "Control", "Alt", "Shift"].includes(event.key)) return undefined;
      return [...modifiers, key].join("+");
    }

    const POSITION_KEY = "dsh-desktop-controls.entryPosition";

    function loadEntryPosition() {
      try {
        const raw = JSON.parse(localStorage.getItem(POSITION_KEY) ?? "null");
        if (typeof raw?.left === "number" && typeof raw?.top === "number") return raw;
      } catch {}
      return null;
    }

    function saveEntryPosition(position) {
      try { localStorage.setItem(POSITION_KEY, JSON.stringify(position)); } catch {}
    }

    function clamp(value, min, max) {
      return Math.min(Math.max(value, min), Math.max(min, max));
    }

    /* 桌面垃圾桶：与设置页同款设计体系；还原 / 确认后清除 / 保留期倒计时。 */
    function TrashSection({ sessionsService } = {}) {
      const zh = useChinese();
      const bridge = typeof window !== "undefined" ? window.dshDesktop : undefined;
      const [tab, setTab] = react.useState("items");
      const [entries, setEntries] = react.useState(null);
      const [sessions, setSessions] = react.useState(null);
      const [busy, setBusy] = react.useState(false);
      const [message, setMessage] = react.useState("");
      const [confirmId, setConfirmId] = react.useState(null);
      const [confirmExpired, setConfirmExpired] = react.useState(false);
      const refreshVersion = react.useRef(0);
      const mounted = react.useRef(true);
      const t = zh ? {
        title: "桌面垃圾桶",
        copy: "删除的预设与会话先进入垃圾桶，保留 30 天后自动清除；普通文件重名会另存副本，会话同名则拒绝还原并保留桶内原件。",
        items: "资源", sessions: "会话", restore: "还原", purge: "彻底删除",
        purgeConfirm: "确认永久删除？此操作不可恢复。", confirm: "确认", cancel: "取消",
        purgeExpired: "清除已过期", refresh: "刷新", deletedAt: "删除于",
        origin: "原位置", active: "会话正在运行，不能删除", unarchive: "取消归档",
        done: "已完成", failed: "操作失败", syncFailed: "磁盘操作已完成，但列表同步失败；请点击刷新重试。", archived: "已归档",
        conflict: "同名会话已存在，未覆盖新数据；原会话仍在垃圾桶中。",
        emptyTitle: "垃圾桶是空的", emptyHint: "删除的预设与会话会出现在这里，30 天内可还原。",
        daysLeft: (n) => n > 0 ? `${n} 天后自动清除` : "今日自动清除",
        expiredBadge: "已过期",
        sessionsNote: "此处列出本机全部会话：删除先移入垃圾桶，归档仅隐藏。运行、外部占用或仍有子会话时禁止删除；请先处理子会话。",
        archivedGroup: "已归档", liveGroup: "未归档", sessionDelete: "删除（入桶）",
      } : {
        title: "Desktop trash",
        copy: "Deleted items stay recoverable for 30 days. File conflicts get a numbered copy; session conflicts refuse restore and keep the original in trash.",
        items: "Resources", sessions: "Sessions", restore: "Restore", purge: "Delete forever",
        purgeConfirm: "Permanently delete? This cannot be undone.", confirm: "Confirm", cancel: "Cancel",
        purgeExpired: "Clear expired", refresh: "Refresh", deletedAt: "Deleted",
        origin: "From", active: "Session is running and cannot be deleted", unarchive: "Unarchive",
        done: "Done", failed: "Action failed", syncFailed: "Disk action completed, but list sync failed. Click Refresh to retry.", archived: "Archived",
        conflict: "That session already exists. Nothing was overwritten; the original remains in trash.",
        emptyTitle: "The trash is empty", emptyHint: "Deleted presets and sessions appear here and stay recoverable for 30 days.",
        daysLeft: (n) => n > 0 ? `auto-clears in ${n}d` : "clears today",
        expiredBadge: "Expired",
        sessionsNote: "Sessions on disk: deletion moves to trash; archiving only hides. Running, externally owned or parent sessions with children cannot be deleted. Handle children first.",
        archivedGroup: "Archived", liveGroup: "Not archived", sessionDelete: "Delete to trash",
      };
      const refresh = async () => {
        if (typeof bridge?.listTrash !== "function") return;
        const version = ++refreshVersion.current;
        const [nextEntries, nextSessions] = await Promise.all([bridge.listTrash(), bridge.listTrashSessions()]);
        if (!mounted.current || version !== refreshVersion.current) return;
        if (nextEntries === null || nextSessions === null) throw new Error("trash list unavailable");
        setEntries(nextEntries);
        setSessions(nextSessions);
      };
      const sync = async () => {
        await sessionsService?.refresh();
        await refresh();
      };
      react.useEffect(() => {
        mounted.current = true;
        void refresh().catch(() => { if (mounted.current) setMessage(t.failed); });
        return () => { mounted.current = false; refreshVersion.current++; };
      }, [bridge]);
      const act = async (action) => {
        setBusy(true);
        try {
          const outcome = await action();
          try { await sync(); }
          catch { setMessage(outcome === true || (outcome && typeof outcome === "object") ? t.syncFailed : t.failed); return; }
          setMessage(outcome === "active" ? t.active : outcome === "conflict" ? t.conflict : outcome === false || outcome === null ? t.failed : t.done);
        }
        catch { setMessage(t.failed); }
        finally { setBusy(false); }
      };
      const fmt = (ms) => new Date(ms).toLocaleString(zh ? "zh-CN" : "en-US");
      const RETENTION_MS = 30 * 24 * 60 * 60 * 1000;
      const daysLeftOf = (deletedAt) => Math.max(0, Math.ceil((deletedAt + RETENTION_MS - Date.now()) / (24 * 60 * 60 * 1000)));
      const kindLabel = { preset: zh ? "预设" : "Preset", plugin: zh ? "插件" : "Plugin", kernel: zh ? "内核" : "Kernel", session: zh ? "会话" : "Session", file: zh ? "文件" : "File" };
      const expiredCount = (entries ?? []).filter((entry) => entry.deletedAt + RETENTION_MS <= Date.now()).length;
      const shortId = (id) => id.length > 12 ? `${id.slice(0, 12)}…` : id;
      const rowActions = (confirming, children) => confirming
        ? react_jsx_runtime.jsxs("span", { "data-dsh-trash-confirm": true, children: [
          react_jsx_runtime.jsx("span", { children: t.purgeConfirm }),
          react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: busy, onClick: children.onConfirm, children: t.confirm }),
          react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: busy, onClick: children.onCancel, children: t.cancel }),
        ] })
        : children.plain;
      const itemRow = (entry) => {
        const daysLeft = daysLeftOf(entry.deletedAt);
        return react_jsx_runtime.jsxs("div", { "data-dsh-desktop-setting-row": true, "data-dsh-trash-row": true, children: [
          react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [
            react_jsx_runtime.jsx("span", { children: [
              entry.name,
              react_jsx_runtime.jsx("span", { "data-dsh-trash-badge": true, children: kindLabel[entry.kind] ?? entry.kind }),
            ] }),
            react_jsx_runtime.jsxs("small", { "data-dsh-trash-detail": true, children: [
              `${t.deletedAt} ${fmt(entry.deletedAt)} · ${t.daysLeft(daysLeft)}`,
              daysLeft <= 0 ? react_jsx_runtime.jsx("span", { "data-dsh-trash-badge": true, children: t.expiredBadge }) : null,
              react_jsx_runtime.jsx("span", { "data-dsh-trash-origin": true, title: entry.originPath, children: `${t.origin}: ${entry.originPath}` }),
            ] }),
          ] }),
          react_jsx_runtime.jsx("span", { "data-dsh-desktop-lan-actions": true, children: rowActions(confirmId === entry.id, {
            onConfirm: () => { setConfirmId(null); void act(() => bridge.purgeTrash(entry.id)); },
            onCancel: () => setConfirmId(null),
            plain: react_jsx_runtime.jsxs(react.Fragment, { children: [
              react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: busy, onClick: () => void act(() => entry.kind === "session" ? bridge.restoreTrashSession(entry.id) : bridge.restoreTrash(entry.id)), children: t.restore }),
              react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: busy, onClick: () => setConfirmId(entry.id), children: t.purge }),
            ] }),
          }) }),
        ] }, entry.id);
      };
      const sessionRow = (session) => react_jsx_runtime.jsxs("div", { "data-dsh-desktop-setting-row": true, "data-dsh-trash-row": true, "data-dsh-session-id": session.sessionId, children: [
        react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [
          react_jsx_runtime.jsxs("span", { title: session.sessionId, children: [
            shortId(session.sessionId),
            session.archived ? react_jsx_runtime.jsx("span", { "data-dsh-trash-badge": true, children: t.archived }) : null,
          ] }),
          react_jsx_runtime.jsx("small", { "data-dsh-trash-detail": true, children: `${session.projectKey} · ${fmt(session.modifiedAt)}` }),
        ] }),
        react_jsx_runtime.jsxs("span", { "data-dsh-desktop-lan-actions": true, children: [
          session.archived && typeof bridge.unarchiveSession === "function" ? react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: busy, onClick: () => void act(() => bridge.unarchiveSession(session.sessionId)), children: t.unarchive }) : null,
          react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: busy, onClick: () => void act(() => bridge.deleteTrashSession(session.projectKey, session.sessionId)), children: t.sessionDelete }),
        ] }),
      ] }, session.sessionId + session.projectKey);
      const archivedSessions = (sessions ?? []).filter((session) => session.archived === true);
      const liveSessions = (sessions ?? []).filter((session) => session.archived !== true);
      const tabButton = (key, label, count) => react_jsx_runtime.jsx("button", {
        type: "button", role: "tab", "aria-selected": tab === key,
        "data-dsh-trash-tab": true, "data-active": tab === key || null,
        onClick: () => { setTab(key); setMessage(""); },
        children: `${label} (${count})`,
      }, key);
      const loaded = entries !== null;
      return react_jsx_runtime.jsxs("section", { "data-dsh-desktop-settings-group": true, "data-dsh-trash-section": true, children: [
        react_jsx_runtime.jsx("h4", { "data-dsh-desktop-settings-group-title": true, children: t.title }),
        react_jsx_runtime.jsx("small", { "data-dsh-health-copy": true, children: t.copy }),
        react_jsx_runtime.jsxs("div", { role: "tablist", "data-dsh-trash-tabs": true, children: [
          tabButton("items", t.items, (entries ?? []).length),
          tabButton("sessions", t.sessions, (sessions ?? []).length),
          react_jsx_runtime.jsx("span", { "data-dsh-trash-spacer": true }),
          react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: busy, onClick: () => void sync().then(() => setMessage(t.done), () => setMessage(t.syncFailed)), children: t.refresh }),
        ] }),
        tab === "items" ? react_jsx_runtime.jsxs(react.Fragment, { children: [
          loaded && (entries ?? []).length === 0 ? react_jsx_runtime.jsxs("div", { "data-dsh-trash-empty": true, children: [
            react_jsx_runtime.jsx("strong", { children: t.emptyTitle }),
            react_jsx_runtime.jsx("small", { children: t.emptyHint }),
          ] }) : null,
          (entries ?? []).map(itemRow),
          loaded && (entries ?? []).length > 0 && expiredCount > 0 ? react_jsx_runtime.jsx("div", { "data-dsh-desktop-lan-actions": true, style: { justifyContent: "flex-end", marginTop: "8px" }, children: rowActions(confirmExpired, {
            onConfirm: () => { setConfirmExpired(false); void act(() => bridge.purgeExpiredTrash()); },
            onCancel: () => setConfirmExpired(false),
            plain: react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: busy, onClick: () => setConfirmExpired(true), children: `${t.purgeExpired} (${expiredCount})` }),
          }) }) : null,
        ] }) : react_jsx_runtime.jsxs(react.Fragment, { children: [
          react_jsx_runtime.jsx("p", { "data-dsh-trash-message": true, children: t.sessionsNote }),
          loaded && (sessions ?? []).length === 0 ? react_jsx_runtime.jsxs("div", { "data-dsh-trash-empty": true, children: [
            react_jsx_runtime.jsx("strong", { children: t.emptyTitle }),
          ] }) : null,
          archivedSessions.length > 0 ? react_jsx_runtime.jsx("p", { "data-dsh-trash-group-label": true, children: `${t.archivedGroup} (${archivedSessions.length})` }) : null,
          archivedSessions.map(sessionRow),
          liveSessions.length > 0 ? react_jsx_runtime.jsx("p", { "data-dsh-trash-group-label": true, children: `${t.liveGroup} (${liveSessions.length})` }) : null,
          liveSessions.map(sessionRow),
        ] }),
        message ? react_jsx_runtime.jsx("p", { "data-dsh-trash-message": true, role: "status", children: message }) : null,
      ] });
    }

    /* 扩展设置分区：单独入口，排版与 Harness 设置页一致。 */
    function DesktopSettingsSection() {
      const zh = useChinese();
      const copy = zh ? COPY.zh : COPY.en;
      const bridge = typeof window !== "undefined" ? window.dshDesktop : undefined;
      return react_jsx_runtime.jsxs("div", {
        "data-dsh-desktop-settings-section": true,
        children: [
          react_jsx_runtime.jsx(DesktopSettings, { copy: copy, bridge: bridge }),
        ],
      });
    }

    function DesktopSettings({ copy, bridge }) {
      const [preferences, setPreferences] = react.useState(null);
      const [recording, setRecording] = react.useState(false);
      const [message, setMessage] = react.useState("");
      const [startup, setStartup] = react.useState(null);
      const [healthReport, setHealthReport] = react.useState(null);
      const [healthBusy, setHealthBusy] = react.useState(false);
      const [healthNetwork, setHealthNetwork] = react.useState(false);
      const [connectState, setConnectState] = react.useState(null);
      const [connectForm, setConnectForm] = react.useState({ enabled: false, appId: "", appSecret: "", workspace: "", detail: "compact", showStreamPreview: true, streamPreviewIntervalMs: 3000, cardMode: "rich", progressStyle: "card" });
      const connectRevision = react.useRef(0);
      const editConnect = (patch) => {
        connectRevision.current++;
        setConnectForm((current) => ({ ...current, ...patch }));
      };
      const [connectBusy, setConnectBusy] = react.useState("");
      const [connectMessage, setConnectMessage] = react.useState("");

      react.useEffect(() => {
        if (typeof bridge?.getDesktopPreferences !== "function") return;
        void bridge.getDesktopPreferences().then((value) => setPreferences(value));
      }, [bridge]);

      const refreshConnect = async () => {
        if (typeof bridge?.getConnectState !== "function") return null;
        const value = await bridge.getConnectState();
        if (value !== null) setConnectState(value);
        return value;
      };

      react.useEffect(() => {
        if (typeof bridge?.getConnectState !== "function") return undefined;
        let mounted = true;
        let initialized = false;
        let refreshVersion = 0;
        const refresh = async () => {
          const version = ++refreshVersion;
          const value = await bridge.getConnectState();
          if (!mounted || version !== refreshVersion || value === null) return;
          setConnectState(value);
          if (!initialized) {
            initialized = true;
            if (connectRevision.current === 0) setConnectForm({ enabled: value.enabled === true, appId: value.appId ?? "", appSecret: "", workspace: value.workspace ?? "", detail: value.detail ?? "compact", showStreamPreview: value.showStreamPreview ?? true, streamPreviewIntervalMs: value.streamPreviewIntervalMs ?? 3000, cardMode: value.cardMode ?? "rich", progressStyle: value.progressStyle ?? "card" });
          }
        };
        const poll = () => void refresh().catch(() => { if (mounted) setConnectMessage(copy.connectUnavailable); });
        poll();
        const timer = setInterval(poll, 1000);
        return () => { mounted = false; clearInterval(timer); };
      }, [bridge]);

      const saveConnect = async () => {
        if (typeof bridge?.saveConnectSettings !== "function") {
          setConnectMessage(copy.connectUnavailable);
          return;
        }
        setConnectBusy("save");
        setConnectMessage("");
        const revision = connectRevision.current;
        const submittedSecret = connectForm.appSecret;
        try {
          const result = await bridge.saveConnectSettings(connectForm);
          if (result === null) return;
          setConnectState(result.state);
          if (result.ok) {
            const value = result.state;
            if (revision === connectRevision.current) {
              setConnectForm({ enabled: value.enabled === true, appId: value.appId ?? "", appSecret: "", workspace: value.workspace ?? "", detail: value.detail ?? "compact", showStreamPreview: value.showStreamPreview ?? true, streamPreviewIntervalMs: value.streamPreviewIntervalMs ?? 3000, cardMode: value.cardMode ?? "rich", progressStyle: value.progressStyle ?? "card" });
            } else {
              setConnectForm((current) => ({ ...current, appSecret: current.appSecret === submittedSecret ? "" : current.appSecret }));
            }
            setConnectMessage(copy.connectSaved);
          } else {
            setConnectMessage(result.reason === "invalid-workspace" ? copy.connectInvalidWorkspace
              : result.reason === "invalid-input" ? copy.connectInvalid
              : copy.connectStorage);
          }
        } catch {
          setConnectMessage(copy.connectStorage);
        } finally {
          setConnectBusy("");
        }
      };

      const chooseConnectWorkspace = async () => {
        if (typeof bridge?.pickConnectWorkspace !== "function") {
          setConnectMessage(copy.connectUnavailable);
          return;
        }
        setConnectBusy("workspace");
        try {
          const picked = await bridge.pickConnectWorkspace();
          // Cancel is silent; an unusable directory must explain itself (#126).
          if (picked?.canceled === true) return;
          if (typeof picked?.workspace === "string" && picked.workspace !== "") {
            editConnect({ workspace: picked.workspace });
            setConnectMessage("");
            return;
          }
          setConnectMessage(copy.connectInvalidWorkspace);
        } catch {
          setConnectMessage(copy.connectStorage);
        } finally {
          setConnectBusy("");
        }
      };

      const connectAction = async (kind) => {
        const action = kind === "start" ? bridge?.startConnect : kind === "stop" ? bridge?.stopConnect : bridge?.restartConnect;
        if (typeof action !== "function") {
          setConnectMessage(copy.connectUnavailable);
          return;
        }
        setConnectBusy(kind);
        setConnectMessage("");
        try {
          const ok = await action();
          const value = await refreshConnect();
          if (!ok) setConnectMessage(value?.lastError ?? copy.connectStorage);
        } catch {
          setConnectMessage(copy.connectStorage);
        } finally {
          setConnectBusy("");
        }
      };

      const refreshStartup = async () => {
        if (typeof bridge?.getStartupStatus !== "function") return;
        const value = await bridge.getStartupStatus();
        if (value !== null) setStartup(value);
      };

      react.useEffect(() => {
        void refreshStartup();
        if (typeof bridge?.getStartupStatus !== "function") return undefined;
        const timer = setInterval(() => { void refreshStartup(); }, 1000);
        return () => clearInterval(timer);
      }, [bridge]);

      const update = async (patch) => {
        if (typeof bridge?.updateDesktopPreferences !== "function") return;
        const result = await bridge.updateDesktopPreferences(patch);
        if (result === null) return;
        if (result.ok) {
          setPreferences(result.preferences);
          setMessage(copy.saved);
        } else {
          setMessage(result.reason === "conflict" ? copy.conflict
            : result.reason === "invalid" ? copy.invalid
            : result.reason === "screen-permission" ? copy.screenCapturePermission
            : copy.unsupported);
        }
      };

      const runHealth = async () => {
        if (typeof bridge?.runHealthCheck !== "function") return;
        setHealthBusy(true);
        try {
          const report = await bridge.runHealthCheck({ includeNetwork: healthNetwork });
          if (report !== null) setHealthReport(report);
        } finally {
          setHealthBusy(false);
        }
      };

      const [lanState, setLanState] = react.useState(null);
      const [lanBusy, setLanBusy] = react.useState(false);
      const [safeBusy, setSafeBusy] = react.useState(false);
      const [marketStatus, setMarketStatus] = react.useState(null);
      const [marketBusy, setMarketBusy] = react.useState(false);
      const [marketConfirming, setMarketConfirming] = react.useState(false);
      const [marketProgress, setMarketProgress] = react.useState("");
      const [marketResult, setMarketResult] = react.useState(null);
      const [marketCopied, setMarketCopied] = react.useState(false);
      const [marketAskBusy, setMarketAskBusy] = react.useState(false);
      const [marketAskMessage, setMarketAskMessage] = react.useState("");

      react.useEffect(() => {
        if (typeof bridge?.getBundledPlugins !== "function") return;
        void bridge.getBundledPlugins().then((value) => {
          if (value !== null && value.dshMarket !== undefined) {
            setMarketStatus(value.dshMarket);
            if (value.lastInstall !== undefined) setMarketResult(value.lastInstall);
          }
        });
      }, [bridge]);

      react.useEffect(() => {
        if (typeof bridge?.onMarketInstallProgress !== "function") return undefined;
        return bridge.onMarketInstallProgress((progress) => setMarketProgress(progress));
      }, [bridge]);

      const marketAction = async () => {
        if (typeof bridge?.desktopAction !== "function") return;
        setMarketConfirming(false);
        setMarketBusy(true);
        setMarketProgress("preparing");
        setMarketResult(null);
        setMarketCopied(false);
        try {
          const result = await bridge.desktopAction("installDshMarket");
          if (result !== null && typeof result === "object") {
            if (result.installed === true) setMarketStatus({ name: "dshmarket", state: "installed", ...(result.version ? { version: result.version } : {}) });
            setMarketResult(result);
          } else if (result === true) {
            setMarketStatus({ name: "dshmarket", state: "installed" });
            setMarketResult({ status: "installed", installed: true });
          } else setMarketResult({ status: "unavailable", installed: false, reason: "unknown" });
          void refreshStartup();
        } finally {
          setMarketProgress("");
          setMarketBusy(false);
        }
      };

      const requestMarketAction = () => setMarketConfirming(true);

      const askMarketAi = async () => {
        if (typeof bridge?.askAi !== "function" || marketAskBusy) return;
        setMarketAskBusy(true);
        setMarketAskMessage("");
        try {
          const reason = typeof marketResult?.reason === "string" ? marketResult.reason : "unknown";
          const result = await bridge.askAi({
            surface: "market",
            code: `market.${reason}`,
            ...(typeof marketResult?.detail === "string" && marketResult.detail !== "" ? { detail: marketResult.detail } : {}),
          });
          setMarketAskMessage(result?.ok === true ? copy.marketAskCreated
            : result?.reason === "harness-unavailable" ? copy.marketAskUnavailable
            : result?.reason === "unsupported" ? copy.marketAskUnsupported
            : copy.marketAskFailed);
        } catch {
          setMarketAskMessage(copy.marketAskFailed);
        } finally {
          setMarketAskBusy(false);
        }
      };

      const copyMarketDetail = async () => {
        if (typeof marketResult?.detail !== "string" || marketResult.detail === "") return;
        try {
          await navigator.clipboard.writeText(marketResult.detail);
          setMarketCopied(true);
        } catch {
          setMarketCopied(false);
        }
      };

      const [balanceText, setBalanceText] = react.useState(null);
      const [kernel, setKernel] = react.useState(null);
      const [kernelBusy, setKernelBusy] = react.useState("");

      react.useEffect(() => {
        if (typeof bridge?.getBalance === "function") void bridge.getBalance().then((value) => { if (value !== null) setBalanceText(value.balance); });
        if (typeof bridge?.getKernelState !== "function") return;
        void bridge.getKernelState().then((value) => { if (value !== null) setKernel(value); });
      }, [bridge]);

      const kernelRefresh = () => {
        if (typeof bridge?.getKernelState !== "function") return Promise.resolve(null);
        return bridge.getKernelState().then((value) => { if (value !== null) setKernel(value); return value; });
      };

      const kernelAction = async (kind) => {
        if (typeof bridge?.desktopAction !== "function") return;
        setKernelBusy(kind);
        try {
          if (kind === "check") {
            const result = await bridge.desktopAction("kernelCheckUpdates");
            const state = await kernelRefresh();
            // A successful check must always say something: the registry
            // matching the running kernel is a result, not a silence.
            if (typeof result !== "object" || result.status === "check-failed" || result.latestVersion === undefined) setMessage(copy.kernelCheckFailed);
            else if (result.latestVersion === (state?.overlayVersion ?? state?.bundledVersion)) setMessage(copy.kernelUpToDate);
            else setMessage(copy.kernelAvailable.replace("{version}", result.latestVersion));
          } else if (kind === "install") {
            setMessage(copy.kernelInstalling);
            const result = await bridge.desktopAction("kernelInstall");
            if (typeof result !== "object") setMessage(copy.kernelFailed);
            else if (result.status === "ready") setMessage(copy.kernelReady.replace("{version}", result.version ?? ""));
            else if (result.status === "rolled-back") setMessage(copy.kernelRolledBack);
            else if (result.status === "switch-failed") setMessage(copy.kernelSwitchFailed);
            else if (result.status === "install-failed") setMessage(copy.kernelInstallFailed);
            else if (result.status === "unavailable") setMessage(copy.kernelUnavailable);
            else setMessage(copy.kernelFailed);
            kernelRefresh();
          } else if (kind === "restore") {
            const result = await bridge.desktopAction("kernelRestore");
            if (typeof result !== "object") setMessage(copy.kernelFailed);
            else if (result.status === "restored") setMessage(copy.kernelRestored);
            else if (result.status === "restore-failed") setMessage(copy.kernelRestoreFailed);
            else setMessage(copy.kernelFailed);
            kernelRefresh();
          }
        } finally {
          setKernelBusy("");
        }
      };

      const [runtimeState, setRuntimeState] = react.useState(null);
      const [runtimeVersionInput, setRuntimeVersionInput] = react.useState("");
      const [runtimeNameInput, setRuntimeNameInput] = react.useState("");
      const [runtimeCreateVersion, setRuntimeCreateVersion] = react.useState("");
      const [runtimeBusy, setRuntimeBusy] = react.useState("");

      const refreshRuntime = async () => {
        if (typeof bridge?.getRuntimeState !== "function") return null;
        const value = await bridge.getRuntimeState();
        if (value !== null) {
          setRuntimeState(value);
          setRuntimeCreateVersion((current) => current || value.runtimes[0] || "");
        }
        return value;
      };

      react.useEffect(() => { void refreshRuntime(); }, [bridge]);

      const runtimeInstall = async () => {
        const version = runtimeVersionInput.trim();
        if (version === "" || typeof bridge?.installRuntime !== "function") return;
        setRuntimeBusy("install");
        try {
          const result = await bridge.installRuntime(version);
          setMessage(result?.ok === true ? `${copy.runtimeManager} · ${version}` : copy.kernelInstallFailed);
          if (result?.ok === true) {
            setRuntimeCreateVersion(version);
            setRuntimeVersionInput("");
          }
          await refreshRuntime();
        } finally {
          setRuntimeBusy("");
        }
      };

      const runtimeCreate = async () => {
        const name = runtimeNameInput.trim();
        if (name === "" || runtimeCreateVersion === "" || typeof bridge?.createRuntimeEnvironment !== "function") return;
        setRuntimeBusy("create");
        try {
          const result = await bridge.createRuntimeEnvironment(name, runtimeCreateVersion);
          setMessage(result?.ok === true ? copy.saved : copy.kernelFailed);
          if (result?.ok === true) setRuntimeNameInput("");
          await refreshRuntime();
        } finally {
          setRuntimeBusy("");
        }
      };

      const runtimeProcess = async (id, action) => {
        const method = action === "start" ? bridge?.startRuntimeEnvironment : bridge?.stopRuntimeEnvironment;
        if (typeof method !== "function") return;
        setRuntimeBusy(`${action}:${id}`);
        try {
          const result = await method(id);
          if (result?.ok !== true) setMessage(result?.reason ?? copy.kernelFailed);
          await refreshRuntime();
        } finally {
          setRuntimeBusy("");
        }
      };

      const runtimeUninstall = async (version) => {
        if (typeof bridge?.uninstallRuntime !== "function") return;
        if (!window.confirm(copy.runtimeUninstallConfirm.replace("{version}", version))) return;
        setRuntimeBusy(`uninstall:${version}`);
        try {
          const result = await bridge.uninstallRuntime(version);
          setMessage(result?.ok === true ? copy.saved : result?.reason ?? copy.kernelFailed);
          await refreshRuntime();
        } finally {
          setRuntimeBusy("");
        }
      };

      const runtimeOpenEdition = (id) => {
        if (typeof bridge?.openEditionSource === "function") void bridge.openEditionSource(id);
      };

      const runtimeStatusLabel = (status) => ({
        stopped: copy.runtimeStopped,
        starting: copy.runtimeStarting,
        running: copy.runtimeRunning,
        failed: copy.runtimeFailed,
        "missing-runtime": copy.runtimeMissing,
      }[status] ?? status);

      const runtimeEditionTrust = (edition) => edition.trust === "official-verified" ? copy.runtimeOfficial : copy.runtimeCommunity;

      const refreshLanState = async () => {
        if (typeof bridge?.getLanState !== "function") return;
        const value = await bridge.getLanState();
        if (value !== null) setLanState(value);
      };

      react.useEffect(() => {
        void refreshLanState();
      }, [bridge]);

      const lanAction = async (action) => {
        if (typeof bridge?.desktopAction !== "function") return;
        setLanBusy(true);
        try {
          await bridge.desktopAction(action);
        } finally {
          setLanBusy(false);
          void refreshLanState();
        }
      };

      react.useEffect(() => {
        if (!recording) return undefined;
        const onKeyDown = (event) => {
          event.preventDefault();
          if (event.key === "Escape") {
            setRecording(false);
            return;
          }
          const shortcut = keyFromEvent(event);
          if (shortcut === undefined) return;
          setRecording(false);
          void update({ shortcut });
        };
        window.addEventListener("keydown", onKeyDown, true);
        return () => window.removeEventListener("keydown", onKeyDown, true);
      }, [recording, bridge]);

      const safeAction = async () => {
        if (typeof bridge?.desktopAction !== "function") return;
        setSafeBusy(true);
        try {
          await bridge.desktopAction(preferences?.safeMode === true ? "exitSafeMode" : "enterSafeMode");
        } finally {
          setSafeBusy(false);
        }
      };

      const [presets, setPresets] = react.useState([]);
      const [presetId, setPresetId] = react.useState("");
      const [presetBusy, setPresetBusy] = react.useState(false);

      const refreshPresets = async () => {
        if (typeof bridge?.listPresets !== "function") return;
        const list = await bridge.listPresets();
        if (list === null) return;
        setPresets(list);
        setPresetId((current) => list.some((preset) => preset.id === current) ? current : (list[0]?.id ?? ""));
      };

      react.useEffect(() => { void refreshPresets(); }, [bridge]);

      const presetAction = async (kind) => {
        if (typeof bridge?.listPresets !== "function") return;
        setPresetBusy(true);
        try {
          if (kind === "export") {
            if (presetId === "") {
              setMessage(copy.presetEmpty);
              return;
            }
            const result = await bridge.exportPreset(presetId);
            if (result?.saved === true) setMessage(copy.presetExported.replace("{name}", result.name ?? presetId));
            else if (result?.canceled !== true) setMessage(copy.presetInvalid);
          } else {
            const result = await bridge.importPreset();
            if (result === null) return;
            if (result.imported === true) setMessage(copy.presetImported.replace("{name}", result.name ?? ""));
            else if (result.skipped === true) setMessage(copy.presetSkipped.replace("{name}", result.name ?? ""));
            else if (result.invalid === true) setMessage(copy.presetInvalid);
            else if (result.canceled !== true) setMessage(copy.presetInvalid);
            void refreshPresets();
          }
        } finally {
          setPresetBusy(false);
        }
      };

      if (typeof bridge?.getDesktopPreferences !== "function") return react_jsx_runtime.jsx("p", { "data-dsh-connect-unavailable": true, children: copy.connectUnavailable });
      if (preferences === null) return null;
      const canLaunch = preferences.launchAtLoginAvailable === true;
      const market = marketStatus ?? startup?.market ?? { state: "missing" };
      const marketState = market.state ?? "missing";
      const marketProgressText = marketProgress === "preparing" ? copy.marketPreparing
        : marketProgress === "installing" ? copy.marketInstalling
        : marketProgress === "verifying" ? copy.marketVerifying
        : marketProgress === "restarting" ? copy.marketRestarting
        : "";
      const marketInstalledVersion = marketResult?.version ?? market.version;
      const marketResultText = marketResult?.status === "installed" ? (marketInstalledVersion ? copy.marketSuccess.replace("{version}", marketInstalledVersion) : copy.marketInstalledHint)
        : marketResult?.status === "restart-failed" ? copy.marketRestartFailed
        : marketResult?.reason === "network" ? copy.marketNetworkFailed
        : marketResult?.reason === "proxy" ? copy.marketProxyFailed
        : marketResult?.reason === "timeout" ? copy.marketTimeoutFailed
        : marketResult?.reason === "profile" ? copy.marketProfileFailed
        : marketResult?.reason === "incompatible" ? copy.marketIncompatibleFailed
        : marketResult?.reason === "install-script" ? copy.marketScriptFailed
        : marketResult?.reason === "spawn" ? copy.marketSpawnFailed
        : marketResult === null ? ""
        : copy.marketUnknownFailed;
      const marketResultState = marketResult === null ? "idle"
        : marketResult.installed === true ? "success"
        : "failure";
      const connectPhase = connectState?.phase ?? "disabled";
      const connectPhaseLabel = connectPhase === "ready" ? copy.connectServiceReady
        : connectPhase === "starting" ? copy.connectStarting
        : connectPhase === "degraded" ? copy.connectDegraded
        : connectPhase === "crashed" ? copy.connectCrashed
        : connectPhase === "stopped" ? copy.connectStopped
        : copy.connectDisabled;
      const connectMeta = connectState?.needsSecretReentry === true ? copy.connectSecretReentry : connectState?.secretConfigured === true
        ? copy.connectSecretStored + " · " + (connectState.credentialProtection === "safeStorage" ? copy.connectProtected : copy.connectFileFallback + " · " + copy.connectFilePlaintext)
        : copy.connectSecretMissing;
      const connectActive = connectPhase === "ready" || connectPhase === "starting" || connectPhase === "degraded";
      const connectHealthLabel = copy.connectChannel + ": " + ({ online: copy.connectOnline, offline: copy.connectOffline, connecting: copy.connectStarting }[connectState?.health?.channel] ?? copy.connectUnknown)
        + " · " + copy.connectDsh + ": " + ({ available: copy.connectModelAvailable, unavailable: copy.connectModelUnavailable }[connectState?.health?.dsh] ?? copy.connectModelUnknown);
      return react_jsx_runtime.jsxs("div", {
        "data-dsh-desktop-settings": true,
        children: [
          react_jsx_runtime.jsx("h3", { "data-dsh-desktop-settings-heading": true, children: copy.settingsTitle }),
          react_jsx_runtime.jsx("p", { "data-dsh-desktop-settings-copy": true, children: copy.settingsCopy }),
          typeof bridge?.runHealthCheck === "function" ? react_jsx_runtime.jsxs("section", { "data-dsh-desktop-settings-group": true, "data-dsh-desktop-health": true, children: [
            react_jsx_runtime.jsxs("div", { "data-dsh-health-head": true, children: [
              react_jsx_runtime.jsxs("span", { children: [
                react_jsx_runtime.jsx("h4", { "data-dsh-desktop-settings-group-title": true, children: copy.healthTitle }),
                react_jsx_runtime.jsx("small", { "data-dsh-health-copy": true, children: copy.healthCopy }),
              ] }),
              react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: healthBusy, onClick: () => void runHealth(), children: healthBusy ? copy.healthRunning : healthReport === null ? copy.healthRun : copy.healthAgain }),
            ] }),
            react_jsx_runtime.jsxs("label", { "data-dsh-health-network": true, children: [
              react_jsx_runtime.jsx("input", { "data-dsh-desktop-checkbox": true, type: "checkbox", checked: healthNetwork, disabled: healthBusy, onChange: (event) => setHealthNetwork(event.target.checked) }),
              react_jsx_runtime.jsx("span", { children: copy.healthNetwork }),
            ] }),
            healthReport === null ? null : react_jsx_runtime.jsx("ul", { "data-dsh-health-results": true, "aria-live": "polite", children: healthReport.results.map((result) => react_jsx_runtime.jsxs("li", { "data-dsh-health-result": result.id, children: [
              react_jsx_runtime.jsx("span", { "data-dsh-health-badge": true, "data-status": result.status, children: result.status === "ok" ? copy.healthOk : result.status === "warning" ? copy.healthWarning : copy.healthFailed }),
              react_jsx_runtime.jsx("strong", { "data-dsh-health-label": true, children: result.label }),
              react_jsx_runtime.jsx("span", { "data-dsh-health-detail": true, children: result.detail }),
              result.action ? react_jsx_runtime.jsx("span", { "data-dsh-health-action": true, children: result.action }) : null,
              result.repairUrl ? react_jsx_runtime.jsxs("span", { "data-dsh-health-repair": true, children: [
                react_jsx_runtime.jsx("a", { "data-dsh-health-repair-link": true, href: result.repairUrl, target: "_blank", rel: "noreferrer", children: copy.healthRepairGet }),
                result.repairUrlAlt ? react_jsx_runtime.jsx("a", { "data-dsh-health-repair-alt": true, href: result.repairUrlAlt, target: "_blank", rel: "noreferrer", children: copy.healthRepairAlt }) : null,
                react_jsx_runtime.jsx("small", { children: result.repairSteps ?? copy.healthRepairSteps }),
              ] }) : null,
            ] }, result.id)) }),
          ] }) : null,
          react_jsx_runtime.jsxs("section", { "data-dsh-desktop-settings-group": true, "data-dsh-desktop-group": "habits", children: [
            react_jsx_runtime.jsx("h4", { "data-dsh-desktop-settings-group-title": true, children: copy.groupHabits }),
          typeof bridge?.desktopAction === "function" ? react_jsx_runtime.jsxs("div", { "data-dsh-desktop-lan-row": true, "data-dsh-desktop-setting-row": true, children: [
            react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [copy.lanSettings, react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: copy.lanSettingsDetail })] }),
            react_jsx_runtime.jsxs("span", { "data-dsh-desktop-lan-actions": true, children: [
              react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: lanBusy, onClick: () => void lanAction("startLanPairing"), children: lanState?.running === true ? copy.lanShowQr : copy.lanStart }),
              lanState?.running === true ? react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-stop": true, "data-dsh-desktop-lan-target": true, disabled: lanBusy, onClick: () => void lanAction("stopLanPairing"), children: copy.lanStop }) : null,
            ] }),
          ] }) : null,
          typeof bridge?.listLanInterfaces === "function" ? react_jsx_runtime.jsx(LanNicSection, { copy: copy, bridge: bridge }) : null,
          react_jsx_runtime.jsxs("div", { "data-dsh-desktop-setting-row": true, "data-dsh-desktop-shortcut-row": true, children: [
            react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [copy.shortcut, recording ? react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: copy.shortcutHelp }) : null] }),
            react_jsx_runtime.jsxs("span", { "data-dsh-desktop-lan-actions": true, children: [
              react_jsx_runtime.jsxs("span", { "data-dsh-desktop-shortcut": true, children: recording ? copy.recording : preferences.shortcutLabel }),
              react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-record": true, disabled: recording, onClick: () => { setMessage(""); setRecording(true); }, children: recording ? "…" : copy.record }),
            ] }),
          ] }),
          preferences.notificationsAvailable === true ? react_jsx_runtime.jsxs("label", { "data-dsh-desktop-setting-row": true, children: [
            react_jsx_runtime.jsx("span", { "data-dsh-desktop-setting-label": true, children: copy.notifications }),
            react_jsx_runtime.jsx("input", { "data-dsh-desktop-checkbox": true, type: "checkbox", checked: preferences.notificationsEnabled === true, onChange: (event) => void update({ notificationsEnabled: event.target.checked }) }),
          ] }) : null,
          react_jsx_runtime.jsxs("label", { "data-dsh-desktop-setting-row": true, children: [
            react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [copy.deletionInterception, react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: copy.deletionInterceptionDetail })] }),
            react_jsx_runtime.jsx("input", { "data-dsh-desktop-checkbox": true, type: "checkbox", checked: preferences.agentDeletionInterception !== false, onChange: (event) => void update({ agentDeletionInterception: event.target.checked }) }),
          ] }),
          canLaunch ? react_jsx_runtime.jsxs("label", { "data-dsh-desktop-setting-row": true, children: [
            react_jsx_runtime.jsx("span", { "data-dsh-desktop-setting-label": true, children: copy.launchAtLogin }),
            react_jsx_runtime.jsx("input", { "data-dsh-desktop-checkbox": true, type: "checkbox", checked: preferences.launchAtLogin === true, onChange: (event) => void update({ launchAtLogin: event.target.checked }) }),
          ] }) : null,
          canLaunch && preferences.launchAtLogin === true ? react_jsx_runtime.jsxs("label", { "data-dsh-desktop-setting-row": true, children: [
            react_jsx_runtime.jsx("span", { "data-dsh-desktop-setting-label": true, children: copy.launchHidden }),
            react_jsx_runtime.jsx("input", { "data-dsh-desktop-checkbox": true, type: "checkbox", checked: preferences.launchHidden === true, onChange: (event) => void update({ launchHidden: event.target.checked }) }),
          ] }) : null,
          ] }),
          react_jsx_runtime.jsxs("section", { "data-dsh-desktop-settings-group": true, "data-dsh-desktop-group": "extensions", children: [
            react_jsx_runtime.jsx("h4", { "data-dsh-desktop-settings-group-title": true, children: copy.groupExtensions }),
            react_jsx_runtime.jsxs("label", { "data-dsh-desktop-setting-row": true, "data-dsh-whale-toggle": true, children: [
              react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [copy.whaleTitle, react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: copy.whaleDetail })] }),
              react_jsx_runtime.jsx("input", { "data-dsh-desktop-checkbox": true, type: "checkbox", checked: preferences.whaleWidgetEnabled === true, onChange: (event) => void update({ whaleWidgetEnabled: event.target.checked }) }),
            ] }),
            react_jsx_runtime.jsxs("label", { "data-dsh-desktop-setting-row": true, "data-dsh-whale-size": true, children: [
              react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [copy.whaleSize, react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: copy.whaleSizeDetail.replace("{size}", String(preferences.whaleCompanionSize ?? 160)) })] }),
              react_jsx_runtime.jsx("input", { "data-dsh-whale-size-range": true, type: "range", min: "80", max: "400", step: "10", value: preferences.whaleCompanionSize ?? 160, onChange: (event) => void update({ whaleCompanionSize: Number(event.target.value) }) }),
            ] }),
            react_jsx_runtime.jsxs("p", { "data-dsh-whale-hint": true, children: [
              copy.whaleRestartHint,
              typeof bridge?.desktopAction === "function" ? react_jsx_runtime.jsx("button", { type: "button", "data-dsh-whale-restart": true, onClick: () => void bridge.desktopAction("restartHarness"), children: copy.whaleRestartNow }) : null,
            ] }),
            typeof bridge?.openWhaleAuthor === "function" ? react_jsx_runtime.jsx("button", { type: "button", "data-dsh-whale-author": true, onClick: () => void bridge.openWhaleAuthor(), children: copy.whaleAuthor }) : null,
          ] }),
          react_jsx_runtime.jsxs("section", { "data-dsh-desktop-settings-group": true, "data-dsh-desktop-group": "services", children: [
            react_jsx_runtime.jsx("h4", { "data-dsh-desktop-settings-group-title": true, children: copy.groupServices }),
            typeof bridge?.getConnectState === "function" ? react_jsx_runtime.jsxs("div", { "data-dsh-desktop-connect": true, children: [
              react_jsx_runtime.jsxs("div", { "data-dsh-connect-head": true, children: [
                react_jsx_runtime.jsxs("span", { children: [
                  react_jsx_runtime.jsx("strong", { "data-dsh-desktop-setting-label": true, children: copy.connectTitle }),
                  react_jsx_runtime.jsx("small", { "data-dsh-connect-copy": true, children: copy.connectCopy }),
                ] }),
                react_jsx_runtime.jsx("span", { "data-dsh-connect-status": true, "data-state": connectPhase, children: connectPhaseLabel }),
              ] }),
              typeof bridge?.openConnectManager === "function" ? react_jsx_runtime.jsx("button", { type: "button", "data-primary": true, "data-dsh-connect-manager": true, onClick: () => void bridge.openConnectManager(), children: copy.connectManage }) : null,
              react_jsx_runtime.jsx("small", { "data-dsh-connect-health": true, children: connectHealthLabel }),
              connectState?.health?.errorCode === "model-key-missing" ? react_jsx_runtime.jsx("small", { "data-dsh-connect-message": true, "data-state": "error", children: copy.connectModelKeyMissing }) : null,
              react_jsx_runtime.jsxs("details", { "data-dsh-connect-advanced": true, children: [
              react_jsx_runtime.jsx("summary", { children: copy.connectAdvanced }),
              react_jsx_runtime.jsxs("fieldset", { "data-dsh-connect-fields": true, disabled: connectState === null, children: [
                react_jsx_runtime.jsxs("label", { "data-dsh-connect-field": true, children: [
                  react_jsx_runtime.jsx("span", { children: copy.connectEnabled }),
                  react_jsx_runtime.jsx("input", { "data-dsh-desktop-checkbox": true, type: "checkbox", checked: connectForm.enabled === true, onChange: (event) => editConnect({ enabled: event.target.checked }) }),
                ] }),
                react_jsx_runtime.jsxs("label", { "data-dsh-connect-field": true, children: [
                  react_jsx_runtime.jsx("span", { children: copy.connectAppId }),
                  react_jsx_runtime.jsx("input", { type: "text", value: connectForm.appId, autoComplete: "off", onChange: (event) => editConnect({ appId: event.target.value }) }),
                ] }),
                react_jsx_runtime.jsxs("label", { "data-dsh-connect-field": true, children: [
                  react_jsx_runtime.jsx("span", { children: copy.connectAppSecret }),
                  react_jsx_runtime.jsx("input", { type: "password", value: connectForm.appSecret, autoComplete: "new-password", placeholder: copy.connectAppSecretPlaceholder, onChange: (event) => editConnect({ appSecret: event.target.value }) }),
                ] }),
                react_jsx_runtime.jsxs("label", { "data-dsh-connect-field": true, children: [
                  react_jsx_runtime.jsx("span", { children: copy.connectWorkspace }),
                  react_jsx_runtime.jsxs("span", { "data-dsh-connect-workspace": true, children: [
                    react_jsx_runtime.jsx("input", { type: "text", value: connectForm.workspace, readOnly: true, placeholder: "/", "aria-label": copy.connectWorkspace, "aria-required": true, "aria-invalid": connectMessage === copy.connectInvalidWorkspace ? "true" : "false" }),
                    react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: connectBusy !== "", onClick: () => void chooseConnectWorkspace(), children: copy.connectChoose }),
                  ] }),
                ] }),
                // Field-level mirror of the workspace error (#124); the status
                // line below stays as the single shared result surface.
                connectMessage === copy.connectInvalidWorkspace
                  ? react_jsx_runtime.jsx("small", { "data-dsh-connect-workspace-error": true, role: "alert", children: copy.connectInvalidWorkspace })
                  : null,
                react_jsx_runtime.jsxs("label", { "data-dsh-connect-field": true, children: [
                  react_jsx_runtime.jsx("span", { children: copy.connectDetailTitle }),
                  react_jsx_runtime.jsxs("select", { value: connectForm.detail, onChange: (event) => editConnect({ detail: event.target.value }), children: [
                    react_jsx_runtime.jsx("option", { value: "full", children: copy.connectDetailFull }),
                    react_jsx_runtime.jsx("option", { value: "compact", children: copy.connectDetailCompact }),
                    react_jsx_runtime.jsx("option", { value: "quiet", children: copy.connectDetailQuiet }),
                  ] }),
                ] }),
                react_jsx_runtime.jsxs("label", { "data-dsh-connect-field": true, children: [
                  react_jsx_runtime.jsx("span", { children: copy.connectStreamPreview }),
                  react_jsx_runtime.jsx("input", { "data-dsh-desktop-checkbox": true, type: "checkbox", checked: connectForm.showStreamPreview, onChange: (event) => editConnect({ showStreamPreview: event.target.checked }) }),
                ] }),
                react_jsx_runtime.jsxs("label", { "data-dsh-connect-field": true, children: [
                  react_jsx_runtime.jsx("span", { children: copy.connectStreamPreviewInterval }),
                  react_jsx_runtime.jsxs("select", { value: connectForm.streamPreviewIntervalMs, disabled: !connectForm.showStreamPreview, onChange: (event) => editConnect({ streamPreviewIntervalMs: Number(event.target.value) }), children: [
                    ...[1500, 3000, 5000].map((value) => react_jsx_runtime.jsx("option", { value, children: `${value / 1000}s` }, value)),
                    ![1500, 3000, 5000].includes(connectForm.streamPreviewIntervalMs) ? react_jsx_runtime.jsx("option", { value: connectForm.streamPreviewIntervalMs, children: copy.connectPreviewCurrent.replace("{seconds}", String(connectForm.streamPreviewIntervalMs / 1000)) }) : null,
                  ] }),
                ] }),
                react_jsx_runtime.jsxs("label", { "data-dsh-connect-field": true, children: [
                  react_jsx_runtime.jsx("span", { children: copy.connectCardModeTitle }),
                  react_jsx_runtime.jsxs("select", { value: connectForm.cardMode, onChange: (event) => editConnect({ cardMode: event.target.value }), children: [
                    react_jsx_runtime.jsx("option", { value: "legacy", children: copy.connectCardModeLegacy }),
                    react_jsx_runtime.jsx("option", { value: "rich", children: copy.connectCardModeRich }),
                  ] }),
                ] }),
                react_jsx_runtime.jsxs("label", { "data-dsh-connect-field": true, children: [
                  react_jsx_runtime.jsx("span", { children: copy.connectProgressStyleTitle }),
                  react_jsx_runtime.jsxs("select", { value: connectForm.progressStyle, onChange: (event) => editConnect({ progressStyle: event.target.value }), children: [
                    react_jsx_runtime.jsx("option", { value: "legacy", children: copy.connectProgressStyleLegacy }),
                    react_jsx_runtime.jsx("option", { value: "compact", children: copy.connectProgressStyleCompact }),
                    react_jsx_runtime.jsx("option", { value: "card", children: copy.connectProgressStyleCard }),
                  ] }),
                ] }),
              ] }),
              react_jsx_runtime.jsx("small", { "data-dsh-connect-copy": true, children: copy.connectQuietHint }),
              react_jsx_runtime.jsxs("div", { "data-dsh-connect-actions": true, children: [
                react_jsx_runtime.jsx("button", { type: "button", "data-primary": true, disabled: connectBusy !== "" || connectState === null, onClick: () => void saveConnect(), children: connectBusy === "save" ? "…" : copy.connectSave }),
                react_jsx_runtime.jsx("button", { type: "button", disabled: connectBusy !== "" || connectState?.secretConfigured !== true, onClick: () => void connectAction(connectActive ? "stop" : "start"), children: connectActive ? copy.connectStop : copy.connectStart }),
                react_jsx_runtime.jsx("button", { type: "button", disabled: connectBusy !== "" || connectState?.enabled !== true || connectState?.secretConfigured !== true, onClick: () => void connectAction("restart"), children: connectBusy === "restart" ? "…" : copy.connectRestart }),
              ] }),
              ] }),
              react_jsx_runtime.jsx("small", { "data-dsh-connect-meta": true, children: connectMeta }),
              connectState?.lastError ? react_jsx_runtime.jsx("small", { "data-dsh-connect-message": true, "data-state": "error", children: copy.connectLastError + ": " + connectState.lastError }) : null,
              connectMessage === "" ? null : react_jsx_runtime.jsx("small", { "data-dsh-connect-message": true, "data-state": connectMessage === copy.connectSaved ? "ok" : "error", role: "status", children: connectMessage }),
            ] }) : react_jsx_runtime.jsx("p", { "data-dsh-connect-unavailable": true, children: copy.connectUnavailable }),
            typeof bridge?.getBundledPlugins === "function" ? react_jsx_runtime.jsxs("div", { "data-dsh-desktop-setting-row": true, children: [
              react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [copy.market, react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: copy.marketDetail })] }),
              react_jsx_runtime.jsxs("span", { "data-dsh-desktop-lan-actions": true, children: [
                react_jsx_runtime.jsx("span", { "data-dsh-desktop-setting-detail": true, children: marketState === "installed" ? `${copy.marketInstalledHint}${market.version ? ` · ${market.version}` : ""}` : marketState === "damaged" ? copy.marketDamaged : copy.marketMissing }),
                marketConfirming ? react_jsx_runtime.jsxs("span", { "data-dsh-market-risk": true, children: [
                  react_jsx_runtime.jsx("small", { children: copy.marketRisk }),
                  react_jsx_runtime.jsxs("span", { "data-dsh-desktop-lan-actions": true, children: [
                    react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: marketBusy, onClick: () => void marketAction(), children: copy.marketConfirm }),
                    react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: marketBusy, onClick: () => setMarketConfirming(false), children: copy.marketCancel }),
                  ] }),
                ] }) : react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: marketBusy, onClick: requestMarketAction, children: marketBusy ? copy.marketWorking : marketState === "installed" ? copy.marketReinstall : copy.marketInstall }),
              ] }),
              marketProgressText === "" && marketResultText === "" ? null : react_jsx_runtime.jsxs("span", { "data-dsh-market-operation": true, "data-state": marketBusy ? "progress" : marketResultState, role: "status", children: [
                react_jsx_runtime.jsx("small", { "data-dsh-market-progress": marketProgress || undefined, children: marketBusy ? marketProgressText : marketResultText }),
                !marketBusy && marketResult?.installed !== true && typeof bridge?.askAi === "function" ? react_jsx_runtime.jsxs("span", { "data-dsh-market-ask-row": true, children: [
                  react_jsx_runtime.jsx("button", { type: "button", "data-dsh-market-ask": true, disabled: marketAskBusy, onClick: () => void askMarketAi(), children: marketAskBusy ? copy.marketAskBusy : copy.marketAsk }),
                  marketAskMessage === "" ? null : react_jsx_runtime.jsx("small", { "data-dsh-market-ask-message": true, role: "status", children: marketAskMessage }),
                ] }) : null,
                !marketBusy && typeof marketResult?.detail === "string" && marketResult.detail !== "" ? react_jsx_runtime.jsxs("details", { "data-dsh-market-technical": true, children: [
                  react_jsx_runtime.jsx("summary", { children: copy.marketTechnical }),
                  react_jsx_runtime.jsx("code", { children: marketResult.detail }),
                  react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, onClick: () => void copyMarketDetail(), children: marketCopied ? copy.marketCopied : copy.marketCopy }),
                ] }) : null,
              ] }),
            ] }) : null,
            balanceText !== null ? react_jsx_runtime.jsxs("div", { "data-dsh-desktop-setting-row": true, children: [
              react_jsx_runtime.jsx("span", { "data-dsh-desktop-setting-label": true, children: copy.balance }),
              react_jsx_runtime.jsxs("span", { "data-dsh-desktop-lan-actions": true, children: [
                react_jsx_runtime.jsx("span", { "data-dsh-desktop-shortcut": true, children: balanceText }),
                react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, onClick: () => void bridge.desktopAction("openRecharge"), children: copy.recharge }),
              ] }),
            ] }) : null,
          ] }),
          react_jsx_runtime.jsxs("section", { "data-dsh-desktop-settings-group": true, "data-dsh-desktop-group": "recovery", children: [
            react_jsx_runtime.jsx("h4", { "data-dsh-desktop-settings-group-title": true, children: copy.groupRecovery }),
            react_jsx_runtime.jsxs("div", { "data-dsh-desktop-setting-row": true, children: [
              react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [copy.safeMode, react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: copy.safeModeDetail })] }),
              react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: safeBusy, onClick: () => void safeAction(), children: preferences?.safeMode === true ? copy.safeModeExit : copy.safeModeStart }),
            ] }),
          ] }),
          react_jsx_runtime.jsxs("details", { "data-dsh-desktop-advanced": true, children: [
            react_jsx_runtime.jsxs("summary", { children: [
              react_jsx_runtime.jsx("span", { children: copy.advancedTitle }),
              react_jsx_runtime.jsx("small", { children: copy.advancedDetail }),
            ] }),
          react_jsx_runtime.jsxs("section", { "data-dsh-desktop-settings-group": true, children: [
            react_jsx_runtime.jsx("h4", { "data-dsh-desktop-settings-group-title": true, children: copy.groupOptional }),
          react_jsx_runtime.jsxs("label", { "data-dsh-desktop-setting-row": true, children: [
            react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [copy.screenCapture, react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: copy.screenCaptureDetail })] }),
            react_jsx_runtime.jsx("input", { "data-dsh-desktop-checkbox": true, type: "checkbox", checked: preferences.screenCapture === true, onChange: (event) => void update({ screenCapture: event.target.checked }) }),
          ] }),
          kernel !== null ? react_jsx_runtime.jsxs("div", { "data-dsh-desktop-setting-row": true, children: [
            react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [copy.kernel, react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: `${kernel.overlayVersion ?? kernel.bundledVersion ?? "?"}（${kernel.overlayVersion ? copy.kernelOverlay : copy.kernelBundled}）` })] }),
            react_jsx_runtime.jsxs("span", { "data-dsh-desktop-lan-actions": true, children: [
              react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: kernelBusy !== "", onClick: () => void kernelAction("check"), children: kernelBusy === "check" ? "…" : copy.kernelCheck }),
              kernel.latestVersion && kernel.latestVersion !== (kernel.overlayVersion ?? kernel.bundledVersion) ? react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: kernelBusy !== "", onClick: () => void kernelAction("install"), children: kernelBusy === "install" ? "…" : copy.kernelInstall }) : null,
              kernel.overlayVersion ? react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: kernelBusy !== "", onClick: () => void kernelAction("restore"), children: copy.kernelRestore }) : null,
            ] }),
          ] }) : null,
          typeof bridge?.getRuntimeState === "function" ? react_jsx_runtime.jsxs("div", { "data-dsh-runtime-panel": true, children: [
            react_jsx_runtime.jsxs("div", { "data-dsh-desktop-setting-label": true, children: [
              copy.runtimeManager,
              react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: copy.runtimeManagerDetail }),
            ] }),
            runtimeState?.editions?.length ? react_jsx_runtime.jsxs(react.Fragment, { children: [
              react_jsx_runtime.jsx("small", { "data-dsh-runtime-status": true, children: copy.runtimeCatalog }),
              runtimeState.editions.map((edition) => react_jsx_runtime.jsxs("div", { "data-dsh-runtime-row": true, children: [
                react_jsx_runtime.jsxs("span", { children: [edition.name, react_jsx_runtime.jsx("small", { children: `${edition.publisher} · ${runtimeEditionTrust(edition)} · ${edition.isolation.join("/")}` })] }),
                react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, onClick: () => runtimeOpenEdition(edition.id), children: copy.runtimeOpen }),
              ] }, edition.id)),
            ] }) : null,
            react_jsx_runtime.jsxs("div", { "data-dsh-runtime-form": true, children: [
              react_jsx_runtime.jsx("input", { type: "text", value: runtimeVersionInput, placeholder: copy.runtimeVersionPlaceholder, onChange: (event) => setRuntimeVersionInput(event.target.value), onKeyDown: (event) => { if (event.key === "Enter") void runtimeInstall(); } }),
              react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: runtimeBusy !== "" || runtimeVersionInput.trim() === "", onClick: () => void runtimeInstall(), children: runtimeBusy === "install" ? "…" : copy.runtimeInstall }),
            ] }),
            runtimeState === null ? react_jsx_runtime.jsx("small", { "data-dsh-runtime-status": true, children: copy.runtimeEmpty }) : react_jsx_runtime.jsxs(react.Fragment, { children: [
              runtimeState.runtimes.length === 0 ? react_jsx_runtime.jsx("small", { "data-dsh-runtime-status": true, children: copy.runtimeEmpty }) : null,
              react_jsx_runtime.jsxs("div", { "data-dsh-runtime-form": true, children: [
                react_jsx_runtime.jsx("input", { type: "text", value: runtimeNameInput, placeholder: copy.runtimeNamePlaceholder, onChange: (event) => setRuntimeNameInput(event.target.value) }),
                react_jsx_runtime.jsx("select", { value: runtimeCreateVersion, disabled: runtimeState.runtimes.length === 0, onChange: (event) => setRuntimeCreateVersion(event.target.value), children: runtimeState.runtimes.map((version) => react_jsx_runtime.jsx("option", { value: version, children: version }, version)) }),
                react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: runtimeBusy !== "" || runtimeNameInput.trim() === "" || runtimeCreateVersion === "", onClick: () => void runtimeCreate(), children: runtimeBusy === "create" ? "…" : copy.runtimeCreate }),
              ] }),
              runtimeState.runtimes.map((version) => {
                const usedByRunning = runtimeState.environments.some((environment) => environment.runtimeVersion === version && (environment.status === "running" || environment.status === "starting"));
                return react_jsx_runtime.jsxs("div", { "data-dsh-runtime-row": true, children: [
                  react_jsx_runtime.jsxs("span", { children: [version, react_jsx_runtime.jsx("small", { children: `${runtimeState.environments.filter((environment) => environment.runtimeVersion === version).length} ${copy.runtimeManager}` })] }),
                  react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: runtimeBusy !== "" || usedByRunning, onClick: () => void runtimeUninstall(version), children: runtimeBusy === `uninstall:${version}` ? "…" : copy.runtimeUninstall }),
                ] }, `runtime-${version}`);
              }),
              runtimeState.environments.map((environment) => react_jsx_runtime.jsxs("div", { "data-dsh-runtime-row": true, children: [
                react_jsx_runtime.jsxs("span", { children: [environment.name, react_jsx_runtime.jsx("small", { children: `${environment.runtimeVersion} · ${runtimeStatusLabel(environment.status)}` })] }),
                react_jsx_runtime.jsxs("span", { "data-dsh-desktop-lan-actions": true, children: [
                  environment.status === "running" || environment.status === "starting" ? react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: runtimeBusy !== "", onClick: () => void runtimeProcess(environment.id, "stop"), children: runtimeBusy === `stop:${environment.id}` ? "…" : copy.runtimeStop }) : environment.status === "missing-runtime" ? null : react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: runtimeBusy !== "", onClick: () => void runtimeProcess(environment.id, "start"), children: runtimeBusy === `start:${environment.id}` ? "…" : copy.runtimeStart }),
                ] }),
              ] }, environment.id)),
            ] }),
          ] }) : null,
          typeof bridge?.listPresets === "function" ? react_jsx_runtime.jsxs("div", { "data-dsh-desktop-setting-row": true, children: [
            react_jsx_runtime.jsxs("span", { "data-dsh-desktop-setting-label": true, children: [copy.presetsTitle, react_jsx_runtime.jsx("small", { "data-dsh-desktop-setting-detail": true, children: copy.presetsDetail })] }),
            react_jsx_runtime.jsxs("span", { "data-dsh-desktop-lan-actions": true, children: [
              react_jsx_runtime.jsx("select", { "data-dsh-preset-select": true, value: presetId, disabled: presetBusy || presets.length === 0, onChange: (event) => setPresetId(event.target.value), children: presets.map((preset) => react_jsx_runtime.jsx("option", { value: preset.id, children: preset.name }, preset.id)) }),
              react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: presetBusy, onClick: () => void presetAction("export"), children: copy.presetsExport }),
              react_jsx_runtime.jsx("button", { type: "button", "data-dsh-desktop-lan-target": true, disabled: presetBusy, onClick: () => void presetAction("import"), children: copy.presetsImport }),
            ] }),
          ] }) : null,
          ] }),
          ] }),
          message === "" ? null : react_jsx_runtime.jsx("p", { "data-dsh-desktop-status": true, role: "status", children: message }),
        ],
      });
    }

    function FeishuSettingsSection() {
      const copy = useChinese() ? COPY.zh : COPY.en;
      const bridge = typeof window !== "undefined" ? window.dshDesktop : undefined;
      const [busy, setBusy] = react.useState(false);
      const [message, setMessage] = react.useState("");
      const openManager = async () => {
        setBusy(true);
        setMessage("");
        try {
          if (await bridge?.openConnectManager?.() !== true) setMessage(copy.connectUnavailable);
        } catch { setMessage(copy.connectUnavailable); }
        finally { setBusy(false); }
      };
      return react_jsx_runtime.jsx("div", { "data-dsh-desktop-settings-section": true, "data-dsh-desktop-settings": true, "data-dsh-feishu-settings": true, children:
        react_jsx_runtime.jsxs("section", { "data-dsh-desktop-settings-group": true, style: { gridColumn: "1 / -1" }, children: [
          react_jsx_runtime.jsx("h4", { "data-dsh-desktop-settings-group-title": true, children: copy.feishuEntry }),
          react_jsx_runtime.jsx("p", { children: copy.feishuEntryDetail }),
          react_jsx_runtime.jsx("button", { type: "button", "data-dsh-connect-manager": true, "data-primary": true, disabled: busy || typeof bridge?.openConnectManager !== "function", onClick: () => void openManager(), children: copy.connectManage }),
          react_jsx_runtime.jsx("p", { children: copy.feishuBoundary }),
          message ? react_jsx_runtime.jsx("p", { "data-dsh-desktop-status": true, role: "status", children: message }) : null,
        ] }),
      });
    }

    function guideProgressOf(state, startup, preferences) {
      const sessions = Object.values(state?.byId ?? {});
      return [
        startup?.harnessPhase === "ready",
        sessions.some((session) => typeof session?.cwd === "string" && session.cwd.trim() !== ""),
        sessions.some((session) => session?.running === true || session?.blank === false),
        preferences?.firstTaskCompleted === true,
      ];
    }

    function FirstSuccessGuide({ copy, progress, onDismiss, floatingRef, floatingStyle }) {
      const labels = [copy.guideRuntime, copy.guideWorkspace, copy.guideModel, copy.guideTask];
      return react_jsx_runtime.jsxs("section", { ref: floatingRef, style: floatingStyle, "data-dsh-first-success-guide": true, "aria-label": copy.guideTitle, children: [
        react_jsx_runtime.jsxs("div", { "data-dsh-guide-head": true, children: [
          react_jsx_runtime.jsxs("span", { children: [
            react_jsx_runtime.jsx("span", { "data-dsh-controls-eyebrow": true, children: copy.guideEyebrow }),
            react_jsx_runtime.jsx("h2", { "data-dsh-guide-title": true, children: copy.guideTitle }),
          ] }),
          react_jsx_runtime.jsx("button", { type: "button", "data-dsh-guide-close": true, "aria-label": copy.guideClose, title: copy.guideClose, onClick: onDismiss, children: "×" }),
        ] }),
        react_jsx_runtime.jsx("p", { "data-dsh-guide-intro": true, children: copy.guideIntro }),
        react_jsx_runtime.jsx("ol", { "data-dsh-guide-steps": true, children: labels.map((label, index) => react_jsx_runtime.jsxs("li", { "data-dsh-guide-step": true, "data-step": String(index + 1), "data-done": progress[index] || null, children: [
          react_jsx_runtime.jsx("span", { children: label }),
          react_jsx_runtime.jsx("small", { "data-dsh-guide-state": true, children: progress[index] ? copy.guideDone : copy.guidePending }),
        ] }, label)) }),
        react_jsx_runtime.jsx("p", { "data-dsh-guide-foot": true, children: copy.guideMarketOptional }),
      ] });
    }

    function SafeModeBanner({ copy, bridge }) {
      const [active, setActive] = react.useState(false);
      const [suspects, setSuspects] = react.useState([]);
      const [busy, setBusy] = react.useState(false);
      react.useEffect(() => {
        if (typeof bridge?.getDesktopPreferences !== "function") return undefined;
        let mounted = true;
        // Safe Mode restarts the harness, so this component remounts on every
        // toggle; one read at mount is enough to keep the banner in sync.
        void bridge.getDesktopPreferences().then((value) => {
          if (value !== null && mounted) setActive(value.safeMode === true);
        });
        if (typeof bridge?.getRecoverySuspects === "function") {
          void bridge.getRecoverySuspects().then((value) => {
            if (mounted && Array.isArray(value)) setSuspects(value);
          });
        }
        return () => { mounted = false; };
      }, [bridge]);
      const suspect = suspects[0];
      if (!active && suspect === undefined) return null;
      const pluginName = typeof suspect?.name === "string" && suspect.name !== "" ? suspect.name : undefined;
      return react_jsx_runtime.jsxs("div", {
        "data-dsh-safe-mode-banner": true, role: "status",
        children: [
          react_jsx_runtime.jsx("span", { children: active ? copy.safeModeBanner : copy.quarantineBanner }),
          suspect === undefined ? null : react_jsx_runtime.jsx("span", { "data-dsh-safe-mode-suspect": true, children: (active ? copy.safeModeSuspect : copy.quarantineSuspect).replace("{id}", suspect.id).replace("{name}", suspect.name ?? "") }),
          active ? react_jsx_runtime.jsx("button", { type: "button", disabled: busy, onClick: () => {
            setBusy(true);
            void bridge?.desktopAction?.("exitSafeMode").finally(() => setBusy(false));
          }, children: copy.safeModeExit }) : pluginName === undefined || typeof bridge?.updatePlugin !== "function" ? null : react_jsx_runtime.jsx("button", { type: "button", "data-dsh-quarantine-update": true, disabled: busy, onClick: () => {
            setBusy(true);
            void bridge.updatePlugin(pluginName).finally(() => setBusy(false));
          }, children: busy ? copy.quarantineWorking : copy.quarantineUpdate }),
        ],
      });
    }

    /**
     * 浮层里的单个功能：标记 + 名称一行。2026-11-04 起不再渲染副标题
     * 描述——展开后的菜单此前被每行两段文字撑得过长，用户要求每个功能
     * 只占一行，用途交给设置页的说明承载。
     */
    function PanelAction({ mark, label, primary = false, disabled = false, onClick }) {
      return react_jsx_runtime.jsxs("button", {
        type: "button",
        "data-dsh-controls-action": true,
        "data-dsh-controls-action-primary": primary || null,
        disabled: disabled,
        onClick: onClick,
        children: [
          react_jsx_runtime.jsx("span", { "data-dsh-controls-action-mark": true, "aria-hidden": "true", children: mark }),
          react_jsx_runtime.jsx("strong", { "data-dsh-controls-action-title": true, children: label }),
          react_jsx_runtime.jsx("span", { "data-dsh-controls-action-arrow": true, "aria-hidden": "true", children: "›" }),
        ],
      });
    }

    /**
     * 飞书快捷控制视图：把主进程的只读状态折成“当前应用 / 桌面进程 /
     * 飞书通道 / DSH 任务”，进程就绪不会被当成通道在线。纯函数；调用方只
     * 渲染结果，不会在这里触发任何连接或模型请求。
     */
    function connectFeishuQuickView(connect, safeMode, copy) {
      const phase = connect?.phase ?? "disabled";
      const channel = connect?.health?.channel ?? "unknown";
      const dsh = connect?.health?.dsh ?? "unknown";
      const named = typeof connect?.applicationName === "string" && connect.applicationName !== "" ? connect.applicationName : null;
      const appId = typeof connect?.appId === "string" && connect.appId !== "" ? connect.appId : null;
      const applicationName = named ?? appId;
      const active = phase === "ready" || phase === "starting" || phase === "degraded";
      // `enabled` is the saved intent, not a precondition for a manual start:
      // after an explicit close the same button must be able to reopen it.
      const configured = connect?.secretConfigured === true && connect?.needsSecretReentry !== true;
      const enabled = connect?.enabled === true;
      const hint = safeMode === true ? copy.feishuSafeModeHint
        : connect?.needsSecretReentry === true ? copy.feishuSecretReentryHint
        : connect?.secretConfigured !== true ? copy.feishuConfigureHint
        : connect?.enabled !== true ? copy.feishuDisabledHint
        : phase === "crashed" || phase === "degraded" || (phase === "starting" && typeof connect?.lastError === "string" && connect.lastError !== "")
          ? copy.feishuCrashHint
        : phase === "ready" ? copy.feishuReadyHint
        : copy.feishuStoppedHint;
      return {
        application: applicationName ?? copy.feishuNoApplication,
        applicationName,
        processLabel: ({ disabled: copy.connectDisabled, stopped: copy.connectStopped, starting: copy.connectStarting,
          ready: copy.connectServiceReady, degraded: copy.connectDegraded, crashed: copy.connectCrashed })[phase] ?? copy.connectUnknown,
        processState: phase,
        channelLabel: ({ online: copy.connectOnline, offline: copy.connectOffline, connecting: copy.connectStarting })[channel] ?? copy.connectUnknown,
        channelState: channel,
        dshLabel: ({ available: copy.connectModelAvailable, unavailable: copy.connectModelUnavailable })[dsh] ?? copy.connectModelUnknown,
        dshState: dsh,
        active,
        configured,
        enabled,
        canStart: configured && !active && safeMode !== true,
        canStop: active,
        canRestart: configured && enabled && phase !== "starting" && safeMode !== true,
        hint,
      };
    }

    /* NIC 勾选（#65）：选择局域网入口监听哪些网卡，空 = 自动。 */
    function LanNicSection({ copy, bridge }) {
      const zh = useChinese();
      const [interfaces, setInterfaces] = react.useState(null);
      const [selected, setSelected] = react.useState(null);
      const [busy, setBusy] = react.useState(false);
      react.useEffect(() => {
        if (typeof bridge?.listLanInterfaces !== "function") return;
        void bridge.listLanInterfaces().then((list) => { if (Array.isArray(list)) setInterfaces(list); });
        if (typeof bridge?.getDesktopPreferences === "function") {
          void bridge.getDesktopPreferences().then((value) => {
            if (value !== null && Array.isArray(value.lanListenAddresses)) setSelected(value.lanListenAddresses);
          });
        }
      }, [bridge]);
      if (interfaces === null) return null;
      const toggle = (address) => {
        const current = new Set(selected ?? []);
        if (current.has(address)) current.delete(address);
        else current.add(address);
        const next = [...current];
        setSelected(next);
        setBusy(true);
        void bridge.updateDesktopPreferences({ lanListenAddresses: next }).finally(() => setBusy(false));
      };
      const rows = interfaces.map((entry) => react_jsx_runtime.jsx("label", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
        react_jsx_runtime.jsx("input", { type: "checkbox", checked: (selected ?? []).includes(entry.address), onChange: () => toggle(entry.address) }),
        react_jsx_runtime.jsx("span", { children: entry.address + "  ·  " + entry.name })
      ] }, entry.address));
      return react_jsx_runtime.jsxs("div", { "data-dsh-lan-nic": true, style: { marginTop: "10px" }, children: [
        react_jsx_runtime.jsx("p", { style: { fontSize: "12px", color: "#8b90a0", margin: "0 0 6px" }, children: zh ? "勾选要监听的网卡（保存后 LAN 重启生效；不勾 = 自动）" : "Pick NICs to listen on (applies after LAN restart; none = auto)" }),
        rows,
        selected !== null && selected.length === 0 ? react_jsx_runtime.jsx("p", { style: { fontSize: "11px", color: "#8b90a0", margin: "4px 0 0" }, children: zh ? "未勾选：自动监听所有可达网卡" : "None selected: every reachable NIC listens automatically" }) : null
      ] });
    }

    function DesktopControls({ useSessions }) {
      const zh = useChinese();
      const copy = zh ? COPY.zh : COPY.en;
      const bridge = typeof window !== "undefined" ? window.dshDesktop : undefined;
      const [open, setOpen] = react.useState(false);
      const [busy, setBusy] = react.useState("");
      const [preferences, setPreferences] = react.useState(null);
      const [lanState, setLanState] = react.useState(null);
      const [connectState, setConnectState] = react.useState(null);
      const [connectLoaded, setConnectLoaded] = react.useState(false);
      const [connectBusy, setConnectBusy] = react.useState("");
      const [connectMessage, setConnectMessage] = react.useState("");
      const [entryPosition, setEntryPosition] = react.useState(loadEntryPosition);
      const [dragging, setDragging] = react.useState(false);
      const dragRef = react.useRef(null);
      const triggerRef = react.useRef(null);
      const floatingRef = react.useRef(null);
      const [floatingStyle, setFloatingStyle] = react.useState(undefined);
      // One status line for every extension action in the panel (#125/#128):
      // failures must be visible where the action was taken, never silent.
      const [actionError, setActionError] = react.useState("");
      // Installed plugins that declared a companion window (ADR 0043).
      const [companions, setCompanions] = react.useState([]);
      const suppressClickRef = react.useRef(false);
      const [startup, setStartup] = react.useState(null);
      const sessionState = useSessions((state) => state);
      const status = react.useMemo(() => publicStatusOf(sessionState), [sessionState]);
      const guideProgress = react.useMemo(() => guideProgressOf(sessionState, startup, preferences), [sessionState, startup, preferences]);

      react.useLayoutEffect(() => {
        if (entryPosition === null) return undefined;
        const keepEntryVisible = () => {
          const bounds = triggerRef.current?.getBoundingClientRect();
          if (!bounds) return;
          const left = clamp(bounds.left, 8, window.innerWidth - bounds.width - 8);
          const top = clamp(bounds.top, 8, window.innerHeight - bounds.height - 8);
          if (left !== bounds.left || top !== bounds.top) {
            setEntryPosition({ left: left, top: top });
            saveEntryPosition({ left: left, top: top });
          }
        };
        keepEntryVisible();
        window.addEventListener("resize", keepEntryVisible);
        return () => window.removeEventListener("resize", keepEntryVisible);
      }, [entryPosition]);

      react.useLayoutEffect(() => {
        const place = () => {
          const trigger = triggerRef.current, panel = floatingRef.current;
          if (!trigger || !panel) return;
          const anchor = trigger.getBoundingClientRect(), bounds = panel.getBoundingClientRect();
          const margin = 8;
          const left = clamp(anchor.right - bounds.width, margin, window.innerWidth - bounds.width - margin);
          const below = anchor.bottom + margin;
          const top = clamp(below + bounds.height <= window.innerHeight - margin ? below : anchor.top - bounds.height - margin,
            margin, window.innerHeight - bounds.height - margin);
          setFloatingStyle({ left: left + "px", top: top + "px" });
        };
        place();
        const observer = new ResizeObserver(place);
        if (floatingRef.current) observer.observe(floatingRef.current);
        window.addEventListener("resize", place);
        return () => { observer.disconnect(); window.removeEventListener("resize", place); };
      }, [open, entryPosition, preferences?.firstRunGuideDismissed, preferences?.firstTaskCompleted]);

      react.useEffect(() => {
        if (typeof bridge?.reportSessionStatus !== "function" || status === undefined) return;
        void bridge.reportSessionStatus(status).then(() => {
          if (typeof bridge?.getDesktopPreferences !== "function") return;
          void bridge.getDesktopPreferences().then((value) => { if (value !== null) setPreferences(value); });
        });
      }, [bridge, status]);

      react.useEffect(() => {
        if (typeof bridge?.getDesktopPreferences !== "function") return undefined;
        void bridge.getDesktopPreferences().then((value) => { if (value !== null) setPreferences(value); });
        return undefined;
      }, [bridge]);

      react.useEffect(() => {
        if (typeof bridge?.getStartupStatus !== "function") return undefined;
        const refresh = () => void bridge.getStartupStatus().then((value) => { if (value !== null) setStartup(value); });
        refresh();
        if (!open) return undefined;
        const timer = setInterval(refresh, 1000);
        return () => clearInterval(timer);
      }, [open, bridge]);

      react.useEffect(() => {
        // Mirror the native extension surfaces: the pairing entry reflects the
        // live LAN state (start / show QR + stop) each time the panel opens.
        if (!open || typeof bridge?.getLanState !== "function") return undefined;
        void bridge.getLanState().then((value) => { if (value !== null) setLanState(value); });
        return undefined;
      }, [open, bridge]);

      react.useEffect(() => {
        // Read-only status poll while the panel is open. Opening, hovering or
        // reading state must never start the Sidecar or call a model.
        if (!open || typeof bridge?.getConnectState !== "function") return undefined;
        let mounted = true;
        let version = 0;
        const refresh = async () => {
          const current = ++version;
          try {
            const value = await bridge.getConnectState();
            if (mounted && current === version) { setConnectState(value); setConnectLoaded(true); }
          } catch {
            if (mounted) setConnectMessage(copy.connectUnavailable);
          }
        };
        void refresh();
        const timer = setInterval(() => void refresh(), 1000);
        return () => { mounted = false; clearInterval(timer); };
      }, [open, bridge]);

      react.useEffect(() => {
        if (!open) return undefined;
        const onKeyDown = (event) => {
          if (event.key === "Escape") { setOpen(false); triggerRef.current?.focus(); }
        };
        // Click-outside dismiss (#123). Pointerdown (capture) so an inner
        // button's click is never unmounted before it runs; the trigger and
        // the floating panel keep their own semantics (toggle / no-op).
        const onPointerDown = (event) => {
          const target = event.target;
          if (typeof Node === "undefined" || !(target instanceof Node)) return;
          if (floatingRef.current?.contains(target) === true) return;
          if (triggerRef.current?.contains(target) === true) return;
          setOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("pointerdown", onPointerDown, true);
        return () => {
          document.removeEventListener("keydown", onKeyDown);
          document.removeEventListener("pointerdown", onPointerDown, true);
        };
      }, [open]);

      const actionLabel = (action) => ({
        startLanPairing: copy.lanStart, showLanPairing: copy.lanShowQr, stopLanPairing: copy.lanStop,
        enterSafeMode: copy.safeModeStart, exitSafeMode: copy.safeModeExit, restartHarness: copy.restartHarness,
        checkForUpdates: copy.checkUpdates, openLogs: copy.openLogs, exportDiagnostics: copy.exportDiagnostics,
        showAbout: copy.about, openStar: copy.star,
      })[action] ?? action;

      const invoke = async (action) => {
        if (typeof bridge?.desktopAction !== "function") {
          setActionError(copy.actionBridgeUnavailable);
          return false;
        }
        setBusy(action);
        setActionError("");
        try {
          // Every non-true result and every rejection is surfaced; a false
          // result must never look like a successful no-op (#125).
          if (await bridge.desktopAction(action) === true) { setOpen(false); return true; }
          setActionError(`${copy.actionFailed}${copy.actionFailedSeparator}${actionLabel(action)}`);
          return false;
        } catch {
          setActionError(`${copy.actionFailed}${copy.actionFailedSeparator}${actionLabel(action)}`);
          return false;
        } finally {
          setBusy("");
        }
      };

      react.useEffect(() => {
        if (!open || typeof bridge?.listCompanions !== "function") { setCompanions([]); return undefined; }
        let mounted = true;
        void bridge.listCompanions().then((list) => {
          if (mounted && Array.isArray(list)) setCompanions(list);
        }).catch(() => { if (mounted) setCompanions([]); });
        return () => { mounted = false; };
      }, [open, bridge]);

      const toggleCompanion = async (id) => {
        if (typeof bridge?.toggleCompanion !== "function") {
          setActionError(copy.actionBridgeUnavailable);
          return;
        }
        setBusy("companion:" + id);
        setActionError("");
        try {
          if (await bridge.toggleCompanion(id) !== true) {
            setActionError(`${copy.actionFailed}${copy.actionFailedSeparator}${copy.companionGroup}`);
          }
        } catch {
          setActionError(`${copy.actionFailed}${copy.actionFailedSeparator}${copy.companionGroup}`);
        } finally {
          setBusy("");
        }
      };

      const openConnectManager = async () => {
        if (typeof bridge?.openConnectManager !== "function") {
          setActionError(copy.actionBridgeUnavailable);
          return;
        }
        setBusy("connectManager");
        setActionError("");
        try {
          if (await bridge.openConnectManager() === true) { setOpen(false); return; }
          setActionError(`${copy.actionFailed}${copy.actionFailedSeparator}${copy.feishuEntry}`);
        } catch {
          setActionError(`${copy.actionFailed}${copy.actionFailedSeparator}${copy.feishuEntry}`);
        } finally { setBusy(""); }
      };

      const connectAction = async (kind) => {
        const action = kind === "start" ? bridge?.startConnect : kind === "stop" ? bridge?.stopConnect : bridge?.restartConnect;
        if (typeof action !== "function") {
          setConnectMessage(copy.connectUnavailable);
          return;
        }
        setConnectBusy(kind);
        setConnectMessage("");
        try {
          const ok = await action();
          // Refresh once after the explicit action so the panel tells the
          // truth immediately instead of waiting for the next poll.
          const value = typeof bridge?.getConnectState === "function" ? await bridge.getConnectState() : null;
          if (value !== null) { setConnectState(value); setConnectLoaded(true); }
          if (!ok) setConnectMessage((kind === "stop" ? copy.feishuStopFailed : copy.feishuStartFailed) + (value?.lastError ?? copy.connectUnknown));
        } catch {
          setConnectMessage((kind === "stop" ? copy.feishuStopFailed : copy.feishuStartFailed) + copy.connectUnknown);
        } finally {
          setConnectBusy("");
        }
      };

      const onEntryPointerDown = (event) => {
        if (open || event.button !== 0) return;
        const container = event.currentTarget.parentElement;
        if (container === null) return;
        const bounds = container.getBoundingClientRect();
        // Attach synchronously: effect-mounted listeners can miss the first
        // moves of a fast drag, and a real pointer can leave the trigger.
        const move = (moveEvent) => {
          const drag = dragRef.current;
          if (drag === null) return;
          const dx = moveEvent.clientX - drag.startX;
          const dy = moveEvent.clientY - drag.startY;
          if (!drag.moved && Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
          drag.moved = true;
          const margin = 8;
          const left = clamp(drag.left + dx, margin, window.innerWidth - drag.width - margin);
          const top = clamp(drag.top + dy, margin, window.innerHeight - drag.height - margin);
          drag.left = left;
          drag.top = top;
          drag.startX = moveEvent.clientX;
          drag.startY = moveEvent.clientY;
          setEntryPosition({ left: left, top: top });
        };
        const end = () => {
          const drag = dragRef.current;
          dragRef.current = null;
          setDragging(false);
          document.removeEventListener("pointermove", move, true);
          document.removeEventListener("pointerup", end, true);
          document.removeEventListener("pointercancel", end, true);
          // A drag also concludes with a click event; absorb only that one.
          suppressClickRef.current = drag === null ? false : drag.moved;
          if (drag?.moved === true) saveEntryPosition({ left: drag.left, top: drag.top });
        };
        dragRef.current = {
          startX: event.clientX,
          startY: event.clientY,
          left: bounds.left,
          top: bounds.top,
          width: bounds.width,
          height: bounds.height,
          moved: false,
        };
        document.addEventListener("pointermove", move, true);
        document.addEventListener("pointerup", end, true);
        document.addEventListener("pointercancel", end, true);
        setDragging(true);
        event.preventDefault();
      };

      const onEntryClick = () => {
        if (suppressClickRef.current === true) {
          suppressClickRef.current = false;
          return;
        }
        setActionError("");
        setOpen((current) => !current);
      };

      const dismissGuide = async () => {
        if (typeof bridge?.updateDesktopPreferences !== "function") return;
        const result = await bridge.updateDesktopPreferences({ firstRunGuideDismissed: true });
        if (result?.ok === true) setPreferences(result.preferences);
      };

      const entryStyle = entryPosition === null
        ? undefined
        : { left: String(entryPosition.left) + "px", top: String(entryPosition.top) + "px", right: "auto" };
      const quick = connectLoaded ? connectFeishuQuickView(connectState, preferences?.safeMode === true, copy) : null;

      return react_jsx_runtime.jsxs(react.Fragment, {
        children: [
          react_jsx_runtime.jsx(SafeModeBanner, { copy: copy, bridge: bridge }),
          react_jsx_runtime.jsxs("div", {
        "data-dsh-desktop-controls": true,
        style: entryStyle,
        children: [
          react_jsx_runtime.jsxs("button", {
            ref: triggerRef,
            type: "button", "data-dsh-controls-trigger": true, "aria-expanded": open,
            "aria-controls": "dsh-desktop-controls-panel", "aria-label": copy.trigger,
            "data-dsh-controls-dragging": dragging || null,
            onPointerDown: onEntryPointerDown,
            onClick: onEntryClick,
            children: [
              react_jsx_runtime.jsx("span", { "data-dsh-controls-mark": true, "aria-hidden": "true", children: "⋮" }),
              react_jsx_runtime.jsx("span", { "data-dsh-controls-label": true, children: copy.trigger }),
            ],
          }),
          !open && preferences !== null && preferences.firstRunGuideDismissed !== true && preferences.firstTaskCompleted !== true
            ? react_jsx_runtime.jsx(FirstSuccessGuide, { copy: copy, progress: guideProgress, onDismiss: () => void dismissGuide(), floatingRef: floatingRef, floatingStyle: floatingStyle })
            : null,
          open ? react_jsx_runtime.jsxs("section", { ref: floatingRef, style: floatingStyle, id: "dsh-desktop-controls-panel", "data-dsh-controls-panel": true, role: "dialog", "aria-label": copy.title, children: [
            react_jsx_runtime.jsxs("header", { "data-dsh-controls-panel-head": true, children: [
              react_jsx_runtime.jsxs("div", { "data-dsh-controls-title-row": true, children: [
                react_jsx_runtime.jsx("h2", { "data-dsh-controls-heading": true, children: copy.title }),
                react_jsx_runtime.jsx("p", { "data-dsh-controls-status": true, "data-dsh-controls-stage": startup?.harnessStage ?? null, "data-dsh-controls-phase": startup?.harnessPhase ?? null, role: "status", title: startup?.statusLabel ?? copy.ready, children: startup?.statusLabel ?? copy.ready }),
              ] }),
              react_jsx_runtime.jsx("p", { "data-dsh-controls-panel-copy": true, title: copy.panelCopy, children: copy.panelCopy }),
            ] }),
            typeof bridge?.desktopAction === "function" ? react_jsx_runtime.jsxs(react.Fragment, { children: [
              react_jsx_runtime.jsxs("section", { "data-dsh-controls-group": "connect", children: [
                react_jsx_runtime.jsx("h3", { "data-dsh-controls-group-label": true, children: copy.panelConnect }),
                typeof bridge?.getConnectState === "function" ? (quick === null
                  ? react_jsx_runtime.jsx("p", { "data-dsh-feishu-loading": true, role: "status", children: copy.feishuLoading })
                  : react_jsx_runtime.jsxs("div", { "data-dsh-feishu-quick": true, "data-state": quick.processState, role: "group", "aria-label": copy.feishuQuickTitle, children: [
                    react_jsx_runtime.jsxs("div", { "data-dsh-feishu-quick-head": true, children: [
                      react_jsx_runtime.jsx("strong", { children: copy.feishuQuickTitle }),
                      react_jsx_runtime.jsx("span", { "data-dsh-feishu-quick-app": true, title: quick.application, children: copy.feishuApplication + ": " + quick.application }),
                    ] }),
                    react_jsx_runtime.jsxs("div", { "data-dsh-feishu-quick-grid": true, children: [
                      react_jsx_runtime.jsxs("span", { "data-dsh-feishu-process": true, "data-state": quick.processState, children: [
                        react_jsx_runtime.jsx("small", { children: copy.feishuProcess }),
                        react_jsx_runtime.jsx("strong", { children: quick.processLabel }),
                      ] }),
                      react_jsx_runtime.jsxs("span", { "data-dsh-feishu-channel": true, "data-state": quick.channelState, children: [
                        react_jsx_runtime.jsx("small", { children: copy.connectChannel }),
                        react_jsx_runtime.jsx("strong", { children: quick.channelLabel }),
                      ] }),
                      react_jsx_runtime.jsxs("span", { "data-dsh-feishu-dsh": true, "data-state": quick.dshState, children: [
                        react_jsx_runtime.jsx("small", { children: copy.connectDsh }),
                        react_jsx_runtime.jsx("strong", { children: quick.dshLabel }),
                      ] }),
                    ] }),
                    react_jsx_runtime.jsx("p", { "data-dsh-feishu-hint": true, role: "status", "aria-live": "polite", children: quick.hint }),
                    connectMessage === "" ? null : react_jsx_runtime.jsx("small", { "data-dsh-feishu-message": true, role: "alert", children: connectMessage }),
                    react_jsx_runtime.jsxs("div", { "data-dsh-feishu-quick-actions": true, children: [
                      quick.canStop
                        ? react_jsx_runtime.jsx("button", { type: "button", "data-dsh-feishu-stop": true, "data-primary": true, disabled: connectBusy !== "", onClick: () => void connectAction("stop"), children: connectBusy === "stop" ? copy.feishuWorking : copy.feishuStop })
                        : react_jsx_runtime.jsx("button", { type: "button", "data-dsh-feishu-start": true, "data-primary": true, disabled: !quick.canStart || connectBusy !== "", title: quick.hint, onClick: () => void connectAction("start"), children: connectBusy === "start" ? copy.feishuWorking : copy.feishuStart }),
                      quick.configured && quick.enabled && !quick.canStop
                        ? react_jsx_runtime.jsx("button", { type: "button", "data-dsh-feishu-restart": true, disabled: !quick.canRestart || connectBusy !== "", onClick: () => void connectAction("restart"), children: connectBusy === "restart" ? copy.feishuWorking : copy.feishuRestart })
                        : null,
                      typeof bridge?.openConnectManager === "function" ? react_jsx_runtime.jsx("button", { type: "button", "data-dsh-feishu-manage": true, disabled: connectBusy !== "", onClick: () => void openConnectManager(), children: copy.feishuManage }) : null,
                    ] }),
                  ] })) : null,
                react_jsx_runtime.jsxs("div", { "data-dsh-controls-actions": true, "data-dsh-controls-actions-wide": true, children: [
                  // The quick card already carries its own "Manage" button
                  // (same manager destination). Keep the FS row only when the
                  // card is unavailable, so the connect group drops one
                  // duplicated row instead of offering the same action twice.
                  typeof bridge?.openConnectManager === "function" && quick === null ? react_jsx_runtime.jsx(PanelAction, { mark: "FS", label: copy.feishuEntry, disabled: busy !== "", onClick: () => void openConnectManager() }) : null,
                  lanState?.running === true ? react_jsx_runtime.jsxs(react.Fragment, { children: [
                    react_jsx_runtime.jsx(PanelAction, { mark: "QR", label: copy.lanShowQr, primary: true, disabled: busy !== "", onClick: () => void invoke("showLanPairing") }),
                    react_jsx_runtime.jsx(PanelAction, { mark: "OFF", label: copy.lanStop, disabled: busy !== "", onClick: () => void invoke("stopLanPairing") }),
                  ] }) : react_jsx_runtime.jsx(PanelAction, { mark: "LAN", label: copy.lanStart, primary: true, disabled: busy !== "", onClick: () => void invoke("startLanPairing") }),
                ] }),
              ] }),
              react_jsx_runtime.jsxs("section", { "data-dsh-controls-group": "recovery", children: [
                react_jsx_runtime.jsx("h3", { "data-dsh-controls-group-label": true, children: copy.panelRecovery }),
                react_jsx_runtime.jsxs("div", { "data-dsh-controls-actions": true, children: [
                  react_jsx_runtime.jsx(PanelAction, { mark: "SAFE", label: preferences?.safeMode === true ? copy.safeModeExit : copy.safeModeStart, disabled: busy !== "", onClick: () => void invoke(preferences?.safeMode === true ? "exitSafeMode" : "enterSafeMode") }),
                  react_jsx_runtime.jsx(PanelAction, { mark: "↻", label: copy.restartHarness, disabled: busy !== "", onClick: () => void invoke("restartHarness") }),
                ] }),
              ] }),
              react_jsx_runtime.jsxs("section", { "data-dsh-controls-group": "maintenance", children: [
                react_jsx_runtime.jsx("h3", { "data-dsh-controls-group-label": true, children: copy.panelMaintenance }),
                react_jsx_runtime.jsxs("div", { "data-dsh-controls-actions": true, children: [
                  react_jsx_runtime.jsx(PanelAction, { mark: "↑", label: copy.checkUpdates, disabled: busy !== "", onClick: () => void invoke("checkForUpdates") }),
                  react_jsx_runtime.jsx(PanelAction, { mark: "LOG", label: copy.openLogs, disabled: busy !== "", onClick: () => void invoke("openLogs") }),
                  react_jsx_runtime.jsx(PanelAction, { mark: "TXT", label: copy.exportDiagnostics, disabled: busy !== "", onClick: () => void invoke("exportDiagnostics") }),
                ] }),
              ] }),
              companions.length === 0 ? null : react_jsx_runtime.jsxs("section", { "data-dsh-controls-group": "companions", children: [
                react_jsx_runtime.jsx("h3", { "data-dsh-controls-group-label": true, children: copy.companionGroup }),
                react_jsx_runtime.jsx("div", { "data-dsh-controls-actions": true, children: companions.map((item) => react_jsx_runtime.jsx(PanelAction, { mark: "◎", label: item.title, disabled: busy !== "", onClick: () => void toggleCompanion(item.id) }, item.id)) }),
              ] }),
              react_jsx_runtime.jsxs("section", { "data-dsh-controls-group": "info", children: [
                react_jsx_runtime.jsx("h3", { "data-dsh-controls-group-label": true, children: copy.panelInfo }),
                react_jsx_runtime.jsx("div", { "data-dsh-controls-actions": true, children: [react_jsx_runtime.jsx(PanelAction, { mark: "i", label: copy.about, disabled: busy !== "", onClick: () => void invoke("showAbout") }), react_jsx_runtime.jsx(PanelAction, { mark: "★", label: copy.star, disabled: busy !== "", onClick: () => void invoke("openStar") }),] }),
              ] }),
            ] }) : react_jsx_runtime.jsx("p", { "data-dsh-controls-hint": true, children: copy.unavailable }),
            actionError === "" ? null : react_jsx_runtime.jsx("p", { "data-dsh-controls-error": true, role: "alert", children: actionError }),
          ] }) : null,
        ],
      }),
        ],
      });
    }

    const inject = ["slots", "sessions"];
    function apply(ctx) {
      ctx.effect(() => {
        const bridge = typeof window !== "undefined" ? window.dshDesktop : undefined;
        let disposed = false;
        const scope = bridge?.getStartupStatus?.();
        const unsubscribe = bridge?.onTrashChanged?.((change) => {
          void Promise.resolve(scope).then(status => {
            if (!disposed && status?.dshHome === change.home) return ctx.sessions.refresh();
          }).catch(() => {});
        });
        return () => { disposed = true; unsubscribe?.(); };
      });
      ctx.slots.inject("shell.overlay", () => ctx.slots.register({
        name: "shell.overlay", id: "dsh-desktop-controls", order: 100, label: "Desktop controls",
      }, DesktopControls));
      // 独立桌面设置分区（与通用/模型/插件并列），排版随 Harness 设置页。
      ctx.slots.inject("settings.section", () => ctx.slots.register({
        name: "settings.section", id: "dsh-desktop-controls", order: 20,
        label: () => document.documentElement.lang.toLowerCase().startsWith("zh") ? "桌面设置" : "Desktop settings",
      }, DesktopSettingsSection));
      ctx.slots.inject("settings.section", () => ctx.slots.register({
        name: "settings.section", id: "dsh-desktop-feishu", order: 22,
        label: () => document.documentElement.lang.toLowerCase().startsWith("zh") ? "飞书连接" : "Feishu connections",
      }, FeishuSettingsSection));
      // 桌面垃圾桶分区：删除资源的查看 / 还原 / 清除。
      ctx.slots.inject("settings.section", () => ctx.slots.register({
        name: "settings.section", id: "dsh-desktop-trash", order: 21,
        label: () => document.documentElement.lang.toLowerCase().startsWith("zh") ? "垃圾桶" : "Trash",
      }, (props) => TrashSection({ ...props, sessionsService: ctx.sessions })));
    }

    exports.apply = apply;
    exports.inject = inject;
    return module.exports;
  },
});
