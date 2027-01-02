(function () {
  if (window.__bolsoApp_mover) return;
  window.__bolsoApp_mover = true;
  var chrome = window.BolsoShim.make("mover", "1.18.12");
  var style = document.createElement("style");
  style.textContent = "/* \"⇄ ย้าย\" button on product list rows + its quantity box */\n:where(#bolso-mover-pop, #bolso-health, .bm-adv, .bm-stocknote, .bm-rowbtn, #bm-healthbtn, #bolso-mover-bar) {\n  --font: -apple-system, BlinkMacSystemFont, \"Thonburi\", system-ui, sans-serif;\n  --sheet: #f5f5f7;\n  --card: #fff;\n  --ink: #1d1d1f;\n  --secondary: #5c5c63;\n  --line: #d5d5db;\n  --tint: #0065d1;\n  --online: #6638bd;\n  --control: #e6e6eb;\n  --positive: #146c3b;\n  --negative: #ba2424;\n  --warning: #854500;\n  --action: #0065d1;\n  --destructive: #c52828;\n  --shadow: 0 18px 60px #10182a26, 0 3px 12px #10182a10;\n}\n@media (prefers-color-scheme: dark) {\n  :where(#bolso-mover-pop, #bolso-health) {\n    color-scheme: dark;\n    --sheet: #1c1c1e;\n    --card: #2c2c2e;\n    --ink: #f5f5f7;\n    --secondary: #c2c2ca;\n    --line: #525257;\n    --tint: #80baff;\n    --online: #c7aaff;\n    --control: #414145;\n    --positive: #77df9f;\n    --negative: #ff928c;\n    --warning: #ffc680;\n    --shadow: 0 18px 60px #0007, 0 3px 12px #0005;\n  }\n}\n.bm-rowbtn { position: absolute; top: calc(100% + 6px); box-sizing: border-box; height: 28px; padding: 0 8px; border: 1px solid var(--line); border-radius: 4px; background: var(--card); color: var(--ink); font: 500 12px -apple-system, \"Sukhumvit Set\", \"Noto Sans Thai\", sans-serif; cursor: pointer; white-space: nowrap; }\n.bm-rowbtn:hover { background: #f3f3f5; }\n.bm-rowbtn.bm-reduce { color: var(--negative); }\n#bolso-mover-pop {\n  position: fixed;\n  z-index: 2147483001;\n  display: flex;\n  flex-direction: column;\n  max-height: min(820px, 92vh);\n  overflow: auto;\n  overscroll-behavior: contain;\n  background: var(--sheet);\n  color: var(--ink);\n  border: 1px solid #80808038;\n  border-radius: 22px;\n  box-shadow: var(--shadow);\n  font: 14px/1.45 var(--font);\n  font-variant-numeric: tabular-nums;\n}\n#bolso-mover-pop, #bolso-mover-pop * { box-sizing: border-box; }\n#bolso-mover-pop :focus-visible { outline: 3px solid var(--tint); outline-offset: 1px; }\n#bolso-mover-pop button { font-family: inherit; font-size: inherit; line-height: inherit; cursor: pointer; color: inherit; }\n#bolso-mover-pop button:disabled { cursor: default; opacity: 0.4; }\n#bolso-mover-pop .bp-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 16px 16px 12px; font-size: 18px; line-height: 1.35; overflow-wrap: anywhere; }\n#bolso-mover-pop .bp-head b { flex: 1; }\n#bolso-mover-pop .bp-x { flex: none; border: none; background: var(--control); color: var(--secondary); border-radius: 50%; width: 32px; height: 32px; font-size: 22px; line-height: 1; }\n#bolso-mover-pop .bp-pad { padding: 8px 16px; }\n#bolso-mover-pop .bp-list { overflow-y: auto; min-height: min(120px, 28vh); padding: 4px 16px; scroll-padding: 8px; }\n#bolso-mover-pop .bp-var { padding: 12px; margin-bottom: 8px; background: var(--card); border-radius: 16px; overflow-wrap: anywhere; }\n#bolso-mover-pop .bp-unknown { box-shadow: inset 0 0 0 1px var(--negative); }\n#bolso-mover-pop .bp-done { background: color-mix(in srgb, var(--positive) 8%, var(--card)); }\n#bolso-mover-pop .bp-name { font-weight: 600; font-size: 15px; margin-bottom: 4px; }\n#bolso-mover-pop .bp-line { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 4px; }\n#bolso-mover-pop .bp-step { display: flex; align-items: center; gap: 8px; }\n#bolso-mover-pop .bp-step b { min-width: 22px; text-align: center; font-size: 16px; }\n#bolso-mover-pop .bp-step button { width: 32px; height: 32px; border: 1px solid var(--line); border-radius: 8px; background: var(--card); font-size: 18px; line-height: 1; }\n#bolso-mover-pop .bp-muted { color: var(--secondary); font-weight: 400; font-size: 13px; }\n#bolso-mover-pop .bp-err { color: var(--negative); font-size: 13px; }\n#bolso-mover-pop .bp-ok { color: var(--positive); font-weight: 600; font-size: 13px; }\n#bolso-mover-pop .bp-foot { padding: 12px 16px 16px; position: sticky; bottom: 0; background: var(--sheet); }\n#bolso-mover-pop .bp-go { width: 100%; border: none; border-radius: 12px; min-height: 46px; padding: 12px; background: var(--action); color: #fff; font-size: 16px; font-weight: 600; }\n#bolso-mover-pop .bp-form { display: flex; flex-direction: column; gap: 12px; padding: 0 16px 12px; font-size: 13px; color: var(--secondary); }\n#bolso-mover-pop .bp-form label { display: flex; flex-direction: column; gap: 4px; }\n#bolso-mover-pop .bp-in { min-width: 0; max-width: 100%; background: var(--card); color: var(--ink); font-family: inherit; font-size: 15px; min-height: 38px; padding: 8px 12px; border: 1px solid var(--line); border-radius: 8px; }\n#bolso-mover-pop .bp-preview { padding: 8px 16px; border-top: 1px solid var(--control); }\n#bolso-mover-pop .bp-prow { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 4px 0; font-size: 13px; }\n#bolso-mover-pop .bp-hint { padding-top: 4px; }\n#bolso-mover-pop .bp-link { display: block; width: 100%; margin-top: 8px; border: none; background: none; color: var(--tint); font-size: 13px; }\n#bolso-mover-pop .bp-pin { width: 80px; padding: 4px 8px; text-align: right; font-weight: 600; color: var(--ink); }\n#bolso-mover-pop .bp-pin.bp-manual { border-color: var(--tint); color: var(--tint); background: var(--card); }\n#bolso-mover-pop .bp-check { flex-direction: row !important; align-items: center; gap: 8px !important; font-size: 13px; color: var(--ink); cursor: pointer; }\n/* \"＋ เติมทั้งคู่\" (restock BL + BFF split by %) */\n#bolso-mover-pop .bp-share { display: flex; justify-content: space-between; font-size: 13px; color: var(--ink); }\n#bolso-mover-pop .bp-presets { display: flex; gap: 4px; flex-wrap: wrap; }\n#bolso-mover-pop .bp-presets button { border: none; border-radius: 8px; background: var(--card); color: var(--tint); padding: 4px 8px; min-height: 32px; font-size: 13px; }\n#bolso-mover-pop .bp-split { font-size: 13px; color: var(--ink); }\n#bolso-mover-pop .bp-split b { color: var(--online); }\n/* note inside Shipnity's own \"เพิ่มสต็อก\" dialog for BFF products */\n.bm-stocknote { margin: 0 16px 8px; padding: 8px 12px; border-radius: 8px; background: var(--sheet); color: var(--ink); font: 13px/1.5 var(--font); overflow-wrap: anywhere; }\n.bm-stocknote.bm-checked { color: var(--positive); }\n.bm-stocknote-go { margin-left: 8px; padding: 4px 8px; border: 1px solid var(--tint); border-radius: 4px; background: var(--card); color: var(--tint); font-family: inherit; font-size: 12px; font-weight: 600; cursor: pointer; }\n/* move box: \"ทั้งหมด\" per variant, move qty in the create box */\n#bolso-mover-pop .bp-max, #bolso-mover-pop .bp-step button.bp-max { width: auto; height: 32px; padding: 0 8px; font-size: 13px; line-height: inherit; background: var(--control); border: none; border-radius: 8px; color: var(--tint); }\n#bolso-mover-pop .bp-movein { padding-top: 0; }\n#bolso-mover-pop .bp-mq { color: var(--tint); }\n/* bar while several rows are ticked */\n#bolso-mover-bar { position: fixed; right: 24px; bottom: 24px; z-index: 2147482000; padding: 10px 16px; border: none; border-radius: 12px; background: var(--action); color: #fff; font: 600 14px -apple-system, \"Sukhumvit Set\", \"Noto Sans Thai\", sans-serif; box-shadow: 0 6px 20px rgba(0, 0, 0, .18); cursor: pointer; }\n/* \"เช็กข้อมูล\" next to Shipnity's Excel button on the product list */\n#bm-healthbtn { height: 36px; margin-right: 12px; padding: 0 14px; border: 1px solid var(--line); border-radius: 4px; background: var(--card); color: var(--ink); font: 500 14px -apple-system, \"Sukhumvit Set\", \"Noto Sans Thai\", sans-serif; cursor: pointer; white-space: nowrap; }\n#bm-healthbtn:hover { background: #f3f3f5; }\n#bm-healthbtn.bm-warn { color: var(--warning); }\n:where(.bm-rowbtn, #bm-healthbtn, #bolso-mover-bar, .bm-stocknote button, #bolso-health :is(button, a, summary, input, select), .bm-adv :is(button, a)):focus-visible { outline: 3px solid var(--tint, Highlight); outline-offset: 2px; }\n\n/* Stock checks and history share one sheet and navigation. */\n#bolso-health { position: fixed; inset: 0; z-index: 2147483000; display: flex; justify-content: center; padding: clamp(8px, 3vw, 24px); background: rgba(17, 24, 39, 0.45); color: var(--ink); font: 14px/1.5 var(--font); font-variant-numeric: tabular-nums; }\n#bolso-health, #bolso-health * { box-sizing: border-box; }\n#bolso-health .bh-box { width: min(100%, 960px); min-width: 0; display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: 16px; background: var(--card); box-shadow: var(--shadow); }\n#bolso-health .bh-head { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; gap: 12px; padding: 16px clamp(12px, 3vw, 24px) 12px; border-bottom: 1px solid var(--control); }\n#bolso-health .bh-title { display: block; margin: 0; color: var(--ink); font-family: inherit; font-size: clamp(18px, 3vw, 22px); line-height: 1.35; font-weight: 600; }\n#bolso-health .bh-tools { grid-column: 1 / -1; display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }\n#bolso-health .bh-nav { display: flex; flex: 0 1 auto; gap: 4px; padding: 4px; background: var(--control); border-radius: 12px; }\n#bolso-health .bh-nav .bh-btn { border-color: transparent; background: transparent; }\n#bolso-health .bh-nav button[aria-current=\"page\"] { background: var(--card); color: var(--ink); box-shadow: 0 1px 2px rgba(17, 24, 39, 0.1); }\n#bolso-health .bh-body { min-height: 0; overflow: auto; overscroll-behavior: contain; padding: 12px clamp(12px, 3vw, 24px) 20px; overflow-wrap: anywhere; }\n#bolso-health .bh-pad { padding: 16px 0; }\n#bolso-health .bh-grow { flex: 1; }\n#bolso-health .bh-muted, #bolso-health .bh-hint { color: var(--secondary); font-size: 13px; }\n#bolso-health .bh-err { color: var(--negative); font-size: 13px; }\n#bolso-health .bh-ok { color: var(--positive); font-weight: 600; font-size: 13px; }\n#bolso-health .bh-zero { color: var(--secondary); font-weight: 400; font-size: 13px; }\n#bolso-health .bh-x { width: 32px; height: 32px; flex: none; padding: 0; border: 0; border-radius: 8px; background: var(--control); color: var(--ink); font-family: inherit; font-size: 18px; line-height: 1; cursor: pointer; }\n#bolso-health .bh-x:hover { filter: brightness(.94); }\n#bolso-health .bh-btn { min-height: 32px; padding: 4px 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--card); color: var(--ink); font-family: inherit; font-size: 13px; font-weight: 500; cursor: pointer; overflow-wrap: anywhere; }\n#bolso-health .bh-btn:hover:not(:disabled) { background: var(--sheet); }\n#bolso-health .bh-btn:disabled { opacity: 0.4; cursor: default; }\n#bolso-health .bh-sec { border: 1px solid var(--line); border-radius: 12px; margin-top: 12px; background: var(--card); }\n#bolso-health .bh-sec summary { display: flex; justify-content: space-between; align-items: center; gap: 8px; min-height: 44px; padding: 12px; cursor: pointer; font-weight: 600; }\n#bolso-health .bh-count { color: var(--ink); font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; }\n#bolso-health button .bh-count { color: var(--warning); }\n#bolso-health .bh-section-tools { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 0 12px 12px; }\n#bolso-health .bh-hint { flex: 1 1 240px; }\n#bolso-health .bh-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; padding: 8px 12px; border-top: 1px solid var(--control); font-size: 13px; }\n#bolso-health .bh-row a { color: var(--tint); text-decoration: none; }\n#bolso-health .bh-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-width: 0; }\n#bolso-health .bh-quick { border-color: var(--tint); background: var(--card); color: var(--tint); }\n#bolso-health .bh-op .bh-quick { border-color: #0065d1; background: #0065d1; color: #fff; }\n#bolso-health .bh-op .bh-quick:hover:not(:disabled) { background: #0065d1; filter: brightness(.94); }\n#bolso-health .bh-ghost { border-color: var(--line); color: var(--secondary); }\n#bolso-health .bh-pct { display: inline-flex; align-items: center; gap: 4px; max-width: 100%; color: var(--ink); }\n#bolso-health .bh-pct :is(input[type=\"number\"], select) { min-height: 32px; max-width: 100%; padding: 4px 8px; border: 1px solid var(--line); border-radius: 8px; background: var(--card); color: var(--ink); font-family: inherit; font-size: inherit; }\n#bolso-health .bh-pct input[type=\"number\"] { width: 5em; }\n#bolso-health .bh-pct input[type=\"checkbox\"] { width: auto; margin: 0; accent-color: var(--action); }\n#bolso-health .bh-halt { margin-top: 12px; padding: 12px; border-radius: 12px; background: color-mix(in srgb, var(--negative) 10%, var(--card)); color: var(--negative); font-weight: 600; }\n#bolso-health .bh-more { display: block; width: calc(100% - 24px); margin: 0 12px 12px; min-height: 36px; border: none; border-radius: 8px; background: var(--sheet); color: var(--tint); padding: 8px 12px; cursor: pointer; font-family: inherit; font-size: 13px; font-weight: 500; }\n#bolso-health .bh-warn { color: var(--warning); font-weight: 600; font-size: 13px; }\n#bolso-health .bh-history-filter { display: flex; flex-direction: column; gap: 4px; }\n#bolso-health .bh-op { border-top: 1px solid var(--control); }\n#bolso-health .bh-op .bh-row { border-top: none; }\n#bolso-health .bh-opmore { padding: 0 12px 12px 32px; font-size: 13px; display: flex; flex-direction: column; gap: 4px; }\n#bolso-health .bh-msg { word-break: break-word; }\n\n/* Chrome product detail advice */\n.bm-adv { box-sizing: border-box; background: var(--card); border-radius: 4px; padding: 24px clamp(16px, 5vw, 40px); margin-top: 12px; color: var(--ink); font: 16px/1.6 -apple-system, \"Sukhumvit Set\", \"Noto Sans Thai\", sans-serif; font-variant-numeric: tabular-nums; }\n.bm-adv-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; color: var(--ink); }\n.bm-adv-head h2 { margin: 0; color: var(--ink); font-family: inherit; font-size: 22px; line-height: 1.35; font-weight: 600; }\n.bm-adv-close { flex: none; width: 32px; height: 32px; border: 0; border-radius: 4px; background: var(--sheet); color: var(--ink); font-family: inherit; font-size: 16px; cursor: pointer; }\n.bm-adv-body { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 12px 24px; padding: 12px 0; }\n.bm-adv-row { min-width: 0; overflow-wrap: anywhere; padding-top: 8px; border-top: 1px solid var(--control); }\n.bm-adv-name { display: block; margin: 0 0 4px; color: var(--ink); font-family: inherit; font-size: inherit; line-height: inherit; font-weight: 600; }\n.bm-adv-group { margin-top: 4px; }\n.bm-adv-warehouses { display: flex; flex-wrap: wrap; gap: 4px 12px; }\n.bm-adv-bl, .bm-adv-bff { color: var(--secondary); }\n.bm-adv-order, .bm-adv-error { color: var(--negative); }\n.bm-adv-muted { color: var(--secondary); }\n.bm-adv-chips { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; }\n.bm-adv-chip { padding: 0; border: 0; background: none; font-size: 15px; line-height: 1.4; }\n.bm-adv-good { color: var(--positive); }\n.bm-adv-warn { color: var(--warning); }\n.bm-adv-bad { color: var(--negative); }\n.bm-adv-info { color: var(--secondary); }\n.bm-adv-link { color: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; white-space: nowrap; }\n.bm-adv-foot { display: block; padding-top: 8px; border-top: 1px solid var(--control); font-size: 14px; }\n@media (pointer: coarse) {\n  #bolso-health :is(.bh-btn, .bh-x, .bh-more), .bm-adv-close, .bm-stocknote-go { min-height: 44px; }\n  #bolso-health .bh-x, .bm-adv-close { min-width: 44px; }\n}\n#bolso-mover-pop .bp-sales { margin-top: 4px; }\n\n/* ลดสต็อก box (\"－ ลดสต็อก\" row button + Android app's product screen) */\n#bolso-mover-pop .bp-rhead { flex: 1; display: flex; flex-direction: column; gap: 0; min-width: 0; }\n#bolso-mover-pop .bp-rhead b { font-size: 16px; }\n#bolso-mover-pop .bp-rlabel { font-size: 13px; font-weight: 600; color: var(--ink); }\n#bolso-mover-pop .bp-seg { display: flex; gap: 4px; padding: 4px; background: var(--control); border-radius: 12px; }\n#bolso-mover-pop .bp-segbtn { flex: 1; min-height: 40px; border: none; border-radius: 9px; background: transparent; color: var(--secondary); font-size: 14px; }\n#bolso-mover-pop .bp-segbtn.is-on, #bolso-mover-pop .bp-segbtn[aria-pressed=\"true\"] { background: var(--card); color: var(--ink); font-weight: 600; box-shadow: 0 1px 2px rgba(17, 24, 39, 0.1); }\n#bolso-mover-pop .bp-opts { display: flex; flex-direction: column; gap: 8px; }\n#bolso-mover-pop .bp-opt { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); text-align: left; font-size: 14px; color: var(--ink); }\n#bolso-mover-pop .bp-opt.is-on { border: 1px solid var(--ink); background: var(--card); font-weight: 600; }\n#bolso-mover-pop .bp-optname { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n#bolso-mover-pop .bp-radio { width: 16px; height: 16px; border-radius: 50%; border: 1.5px solid var(--line); flex-shrink: 0; box-sizing: border-box; }\n#bolso-mover-pop .bp-opt.is-on .bp-radio { border: 5px solid var(--ink); }\n#bolso-mover-pop .bp-rqty { margin-top: 4px; }\n#bolso-mover-pop .bp-rstep { background: var(--control); border-radius: 12px; padding: 4px; gap: 0; }\n#bolso-mover-pop .bp-rstep button { width: 44px; height: 44px; border: none; border-radius: 9px; font-size: 20px; }\n#bolso-mover-pop .bp-rstep b { min-width: 44px; font-size: 20px; }\n#bolso-mover-pop .bp-go.bp-danger { background: var(--destructive); color: white; min-height: 46px; font-size: 16px; border-radius: 12px; }\n\n/* Restock: align incoming, shop and online counts on one baseline. */\n#bolso-mover-pop .bp-fill { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); }\n#bolso-mover-pop .bp-fill :is(.bp-seg, .bp-ratio) { grid-column: 1 / -1; }\n#bolso-mover-pop .bp-ratio[hidden] { display: none; }\n#bolso-mover-pop .bp-range { width: 100%; margin: 4px 0; height: 26px; accent-color: var(--tint); }\n#bolso-mover-pop .bp-quantities { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 12px 0 8px; }\n#bolso-mover-pop .bp-quantities label { font-size: 13px; font-weight: 600; }\n#bolso-mover-pop .bp-bl { color: var(--tint); }\n#bolso-mover-pop .bp-bff { color: var(--online); }\n#bolso-mover-pop .bp-quantities .bp-pin {\n  width: 100%;\n  margin-top: 4px;\n  text-align: center;\n  color: inherit;\n  font-size: 18px;\n  font-weight: 600;\n  background: color-mix(in srgb, currentColor 5%, var(--card));\n}\n#bolso-mover-pop .bp-quantities input::-webkit-inner-spin-button { appearance: none; }\n#bolso-mover-pop .bp-quantities input:disabled { opacity: .65; }\n#bolso-mover-pop .bp-go:disabled { background: var(--control); color: var(--secondary); opacity: 1; }\n#bolso-mover-pop button:enabled:hover { filter: brightness(.94); }\n#bolso-mover-pop .bp-line, #bolso-mover-pop .bp-prow { flex-wrap: wrap; }\n@media (pointer: coarse) {\n  #bolso-mover-pop :is(button, .bp-in, .bp-step button, .bp-step button.bp-max, .bp-segbtn) { min-height: 44px; }\n  #bolso-mover-pop :is(.bp-step button, .bp-x) { min-width: 44px; }\n}\n@media (max-height: 560px) {\n  #bolso-mover-pop .bp-list { overflow: visible; flex: none; min-height: 0; }\n  #bolso-mover-pop .bp-foot { position: static; }\n}\n\n/* Android app only (added to the Stock Mover bundle by bundle.js): on a phone, Shipnity's product table is\n   ~1100px wide, so price / stock / the \"เติมสต็อก\" + \"⇄ ย้าย\" buttons sit off screen. Each row becomes a card. */\n/* No 🩺 data check in the app (owner 2026-11-26): hide its button next to the Excel button. */\n#bm-healthbtn { display: none !important; }\n[data-bolso-report-page] #wc-navbar-container { display: none !important; }\n\n.bolso-native-engine #bolso-health[hidden] { display: none; }\n.bolso-native-engine #bolso-health .bh-head { flex-wrap: wrap; }\n.bolso-native-engine #bolso-mover-pop {\n  left: 50% !important;\n  top: 50% !important;\n  width: min(420px, calc(100% - 24px)) !important;\n  max-height: calc(100% - 24px);\n  transform: translate(-50%, -50%);\n  overflow-y: auto;\n}\n\n@media (max-width: 760px) {\n  /* Nothing may push the page wider than the phone: the header row (\"จัดการสินค้าด้วย Excel\" + 🩺 + search +\n     \"เพิ่มสินค้า\") doesn't wrap in Shipnity and was 632px wide on a 392px phone, so the whole page slid sideways. */\n  html, body { overflow-x: hidden !important; }\n  main .d-flex:has(> #bm-healthbtn) { flex-wrap: wrap !important; gap: 8px !important; }\n  main .d-flex.flex-wrap > * { max-width: 100%; min-width: 0; }\n  #bm-healthbtn { margin: 0 !important; }\n  .v-data-table--products colgroup { display: none !important; }\n  .v-data-table--products .v-data-table__wrapper { overflow-x: hidden !important; }\n  .v-data-table--products table { width: 100% !important; min-width: 0 !important; table-layout: auto !important; }\n  .v-data-table--products thead { display: none !important; }\n  .v-data-table--products tbody > tr {\n    display: grid !important;\n    grid-template-columns: 34px 64px minmax(0, 1fr);\n    grid-template-areas: \"chk img info\" \"act act act\";\n    align-items: start;\n    padding: 10px 6px 12px;\n    border-bottom: 1px solid #e5e7eb;\n    height: auto !important;\n  }\n  .v-data-table--products tbody > tr > td {\n    display: block !important;\n    width: auto !important;\n    min-width: 0 !important;\n    height: auto !important;\n    padding: 0 4px !important;\n    border: 0 !important;\n  }\n  .v-data-table--products tbody > tr > td:nth-child(1) { grid-area: chk; }\n  .v-data-table--products tbody > tr > td:nth-child(2) { grid-area: img; }\n  .v-data-table--products tbody > tr > td:nth-child(2) * { max-width: 60px !important; max-height: 60px !important; }\n  .v-data-table--products tbody > tr > td:nth-child(3) { grid-area: info; }\n  .v-data-table--products tbody > tr > td:nth-child(4) { grid-area: act; padding-top: 8px !important; }\n\n  /* code / name / price / stock / reserved / left: code and name on their own lines, then the numbers labelled */\n  .v-data-table--products td:nth-child(3) > .d-flex:first-child { flex-wrap: wrap; gap: 2px 12px !important; margin-bottom: 4px !important; }\n  .v-data-table--products td:nth-child(3) > .d-flex:first-child > div:nth-child(-n+2) { flex: 1 1 100%; width: auto !important; }\n  .v-data-table--products td:nth-child(3) > .d-flex:first-child > div:nth-child(n+3) { width: auto !important; text-align: left !important; font-size: 13px; color: #4b5563; }\n  .v-data-table--products td:nth-child(3) > .d-flex:first-child > div:nth-child(3)::before { content: \"ราคา \"; }\n  .v-data-table--products td:nth-child(3) > .d-flex:first-child > div:nth-child(4)::before { content: \"สต็อก \"; }\n  .v-data-table--products td:nth-child(3) > .d-flex:first-child > div:nth-child(5)::before { content: \"จอง \"; }\n  .v-data-table--products td:nth-child(3) > .d-flex:first-child > div:nth-child(6)::before { content: \"เหลือ \"; }\n  .v-data-table--products td:nth-child(3) .pa-6 { padding: 4px !important; }\n\n  /* action row: Shipnity's buttons, then Stock Mover's in one wrapping line (not stacked under เติมสต็อก) */\n  .v-data-table--products td:nth-child(4) > div { justify-content: flex-start !important; padding: 0 !important; margin: 0 !important; height: auto !important; }\n  .v-data-table--products td:nth-child(4) > div > div { flex-wrap: wrap; gap: 6px !important; }\n  .v-data-table--products .bm-rowbtn { position: static !important; width: auto !important; height: 34px; padding: 0 12px; font-size: 13px; }\n\n  #bolso-mover-bar { right: 12px; bottom: 12px; }\n  #bolso-health { padding: 8px 4px; }\n}\n";
  (document.head || document.documentElement).appendChild(style);
// ---- mover.js
// Pure logic for moving stock between the paired Shipnity products:
// BL<n> lives in warehouse "bolso", BFF<n> in "BOLSO OFFICIAL" (same <n> ignoring leading zeros,
// variants too: BL43581 <-> BFF43581, BL0001508 <-> BFF1508).
// No DOM / chrome APIs here so it runs under node for tests.
(function (root) {
  const SIDES = {
    bolso: { prefix: 'BL', stockName: 'bolso', label: 'Bolso (BL)' },
    official: { prefix: 'BFF', stockName: 'BOLSO OFFICIAL', label: 'Bolso Official (BFF)' },
  };

  const PAIR_ALIASES = Object.freeze({ BFF27291: '2729', BFF27292: '2730', BFF18891: '1889', BFF18892: '1888' });
  function isAliasCode(code) {
    const c = String(code || '').toUpperCase().replace(/^(BFF|BL)0*(\d+)$/, '$1$2');
    return Object.hasOwn(PAIR_ALIASES, c) ||
      Object.values(PAIR_ALIASES).some((base) => c === 'BL' + base || c === 'BFF' + base) ||
      Object.keys(PAIR_ALIASES).some((k) => c === k.slice(0, -1));
  }
  function pairCode(prefix, base) {
    base = baseCode(base);
    return (prefix === 'BFF' && Object.keys(PAIR_ALIASES).find((c) => PAIR_ALIASES[c] === base)) || prefix + base;
  }

  // "BL4359", "bff4359", "4359", "BL0001508" -> "4359"/"1508". Leading zeros are dropped because
  // the pairs aren't padded the same way (BFF1508 <-> BL0001508). Returns null if it isn't one of ours.
  function baseCode(raw) {
    const c = String(raw || '').trim().toUpperCase().replace(/\s+/g, '');
    const m = c.match(/^(?:BFF|BL)?(\d+)$/);
    if (!m) return null;
    const n = m[1].replace(/^0+(?=\d)/, '');
    return PAIR_ALIASES[c.replace(/^(BFF|BL)0*(\d+)$/, '$1$2')] || n;
  }

  // Does a Shipnity code belong to this side + number? ("BL", "1508", "BL0001508") -> true
  function codeMatches(prefix, base, code) {
    const m = String(code || '').toUpperCase().match(/^(BFF|BL)0*(\d+)$/);
    return !!m && m[1] === prefix && m[1] + m[2] === pairCode(prefix, base);
  }

  // Is this product code on the given side? ("BL", "BL4290") -> true, ("BL", "BFF4290") -> false.
  // Used so a variant mis-coded BL42901 under product BFF4290 is not taken for BL4290's variant.
  function sameSide(prefix, code) {
    const m = String(code || '').toUpperCase().match(/^(BFF|BL)\d/);
    return !!m && m[1] === prefix;
  }

  // One line = "<code> [qty]", separated by space/tab/comma/x/=/*. Qty defaults to 1.
  // Same code twice is summed.
  function parseLines(text) {
    const items = [];
    const errors = [];
    const byBase = new Map();
    String(text || '').split(/\r?\n/).forEach((line, i) => {
      const s = line.trim();
      if (!s) return;
      const m = s.match(/^(\S+?)(?:[\s,=*×xX]+(\S+))?$/);
      if (!m) {
        errors.push({ line: i + 1, text: s, error: 'รูปแบบไม่ถูกต้อง (ใส่ รหัส จำนวน)' });
        return;
      }
      const parts = m.slice(1).filter(Boolean);
      const base = baseCode(parts[0]);
      if (!base) {
        errors.push({ line: i + 1, text: s, error: 'รหัสต้องขึ้นต้นด้วย BL หรือ BFF' });
        return;
      }
      let qty = 1;
      if (parts.length > 1) {
        qty = Number(parts[1]);
        if (!Number.isInteger(qty) || qty <= 0) {
          errors.push({ line: i + 1, text: s, error: 'จำนวนต้องเป็นเลขจำนวนเต็มมากกว่า 0' });
          return;
        }
      }
      if (byBase.has(base)) byBase.get(base).qty += qty;
      else {
        const it = { base, qty };
        byBase.set(base, it);
        items.push(it);
      }
    });
    return { items, errors };
  }

  function codesFor(base, from) {
    const to = from === 'bolso' ? 'official' : 'bolso';
    return { from, to, fromCode: pairCode(SIDES[from].prefix, base), toCode: pairCode(SIDES[to].prefix, base) };
  }

  // sub: { id, code, name, productId, productName, stocks: [{stockId, name, inventory, available}] } or null
  // Returns a row the UI can show; row.ok says whether it can be moved.
  function planRow(item, from, fromSub, toSub, stockIds) {
    const c = codesFor(item.base, from);
    const row = { ...c, qty: item.qty, fromSub, toSub, ok: false, error: null };
    if (fromSub && !fromSub.variants) row.fromCode = fromSub.code;
    if (toSub && !toSub.variants) row.toCode = toSub.code;
    if (!fromSub) row.error = 'ไม่พบรหัส ' + c.fromCode;
    else if (!toSub) row.error = 'ไม่พบรหัส ' + c.toCode + ' (ต้องสร้างสินค้าฝั่งนี้ก่อน)';
    else if (fromSub.variants) row.error = fromSub.code + ' มีหลายตัวเลือก ใส่รหัสตัวเลือกแทน: ' + fromSub.variants.join(', ');
    else if (toSub.variants) row.error = toSub.code + ' มีหลายตัวเลือก แต่ ' + fromSub.code + ' ไม่มี — ย้ายเองในหน้าสินค้า';
    else {
      const src = stockOf(fromSub, stockIds[from]);
      const dst = stockOf(toSub, stockIds[c.to]);
      row.cost = moveCost(fromSub, toSub);
      row.fromBefore = src.available;
      row.toBefore = dst.inventory;
      row.fromAfter = src.available - item.qty;
      row.toAfter = dst.inventory + item.qty;
      if (src.available < item.qty) row.error = 'ของไม่พอ: ' + row.fromCode + ' ในคลัง ' + SIDES[from].stockName + ' เหลือ ' + src.available;
      else row.ok = true;
    }
    return row;
  }

  function stockOf(sub, stockId) {
    const s = (sub.stocks || []).find((x) => String(x.stockId) === String(stockId));
    return s || { inventory: 0, available: 0 };
  }

  // Shipnity keeps each warehouse's stock in per-supplier rows (batches) and sells them FIFO.
  // Take qty from the source's oldest rows first, split across rows when one isn't enough.
  // The destination gets the same supplier per part, as its own row (rows are never merged).
  // batches: [{ stockId, supplierId, available, createdAt }] -> [{ supplierId, qty }]
  function fifoParts(batches, stockId, qty) {
    const rows = (batches || [])
      // Rows with no supplier count too, in date order (their part has supplierId null).
      .filter((b) => String(b.stockId) === String(stockId) && b.available > 0)
      .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    const parts = [];
    let left = qty;
    for (const r of rows) {
      if (!left) break;
      const n = Math.min(left, r.available);
      const sup = r.supplierId || null;
      const same = parts.find((p) => p.supplierId === sup);
      if (same) same.qty += n;
      else parts.push({ supplierId: sup, qty: n });
      left -= n;
    }
    if (left) {
      const none = parts.find((p) => p.supplierId === null);
      if (none) none.qty += left;
      else parts.push({ supplierId: null, qty: left }); // no batch info: caller fills the supplier
    }
    return parts;
  }

  // REMOVE takes from the source rows as they are (a row with no supplier is removed without one);
  // ADD needs a supplier, so a part with none gets `fill` (the last known supplier, or one the user picked).
  // -> parts [{ qty, supplierId (for ADD, may still be null), removeSupplierId }]
  function withSuppliers(parts, fill) {
    return parts.map((p) => ({ qty: p.qty, removeSupplierId: p.supplierId || null, supplierId: p.supplierId || fill || null }));
  }

  // A variant (side + number) inside products already fetched, with the same rules as the search
  // (only products of that side, variant code ignoring leading zeros). -> { p, s } or null.
  function subInProducts(products, prefix, base) {
    const strict = isAliasCode(pairCode(prefix, base));
    let hit = null;
    for (const p of products || []) {
      if (!sameSide(prefix, p.code)) continue;
      for (const s of p.subproducts || []) {
        if (!codeMatches(prefix, base, s.code)) continue;
        if (!strict) return { p, s };
        if (hit && (hit.s.id !== s.id || hit.p.id !== p.id)) throw new Error('พบรหัสแบบสินค้าซ้ำ: ' + pairCode(prefix, base));
        hit = { p, s };
      }
    }
    return hit;
  }

  // Cost of the newest stock row that has one, by createdAt (Shipnity lists rows newest first, but the
  // order isn't relied on). batches: [{ cost, createdAt }] -> number (0 when no row has a cost).
  function latestCost(batches) {
    let best = null;
    for (const b of batches || []) {
      const c = Number(b.cost) || 0;
      if (c > 0 && (!best || String(b.createdAt) > String(best.createdAt))) best = { cost: c, createdAt: b.createdAt };
    }
    return best ? best.cost : 0;
  }

  // Both sides get the same unit cost; if one is missing or 0, the larger one wins.
  function moveCost(fromSub, toSub) {
    return Math.max(Number(fromSub.cost) || 0, Number(toSub.cost) || 0);
  }

  // BL price x multiplier, whole baht (default 1.45: 79 -> 115, 129 -> 187).
  function bffPrice(blPrice, mult) {
    return Math.round((Number(blPrice) || 0) * mult);
  }

  // The variants a BL product shows in the create form: its own variants, or itself when it has none.
  function blVariants(bl) {
    const subs = bl.subproducts || [];
    if (subs.length > 1 || (subs[0] && subs[0].code !== bl.code)) return subs;
    return [{ code: bl.code, name: '', price: bl.price }];
  }

  // New BFF product from a BL one: same digits (padding kept), variants copied by name.
  // No picture/barcode, stock 0 -- like the existing BFF products.
  // bl: { code, name, price, productCategoryId, productBrandId, subproducts: [{ code, name, price }] }
  // prices: { <BL variant code>: BFF price }
  function bffFromBl(bl, name, prices) {
    const swap = (code) => String(code).replace(/^BL/i, 'BFF');
    const vs = blVariants(bl);
    const input = { code: swap(bl.code), name: name.trim(), price: prices[vs[0].code] };
    if (bl.productCategoryId) input.productCategoryId = bl.productCategoryId;
    if (bl.productBrandId) input.productBrandId = bl.productBrandId;
    if (vs.length > 1 || vs[0].code !== bl.code) input.subproducts = vs.map((s) => ({ code: swap(s.code), name: s.name, price: prices[s.code] }));
    return input;
  }

  // Restock both sides at once: blPct % of the total goes to BL (rounded), the rest to BFF.
  function splitQty(total, blPct) {
    const t = Math.max(0, Math.floor(Number(total) || 0));
    const bl = Math.min(t, Math.max(0, Math.round((t * (Number(blPct) || 0)) / 100)));
    return { bl, bff: t - bl };
  }

  const MIN_SHARE = 30;

  // Whole-piece targets, with the fractional piece left on BL. Use an exact sales ratio.
  function balanceQty(incoming, blStock, bffStock, blSales, bffSales) {
    const count = (value) => {
      const n = Number(value);
      return Number.isFinite(n) && n > 0 ? BigInt(Math.floor(n)) : 0n;
    };
    const total = count(incoming);
    const bl = count(blStock);
    const bff = count(bffStock);
    let sales = count(bffSales);
    let denominator = count(blSales) + sales;
    const min = BigInt(MIN_SHARE);
    if (!denominator) {
      sales = 1n;
      denominator = 2n;
    } else if (sales * 100n < denominator * min) {
      sales = min;
      denominator = 100n;
    } else if (sales * 100n > denominator * (100n - min)) {
      sales = 100n - min;
      denominator = 100n;
    }
    const needed = (bl + bff + total) * sales / denominator - bff;
    const bffAdd = needed < 0n ? 0n : needed > total ? total : needed;
    return { bl: Number(total - bffAdd), bff: Number(bffAdd) };
  }

  function note(row) {
    return 'ย้ายสต็อก ' + row.fromCode + ' → ' + row.toCode + ' (' + row.qty + ')';
  }

  // ---- checking a write whose outcome was unknown, from Shipnity's stock history ----
  // step: { action: 'ADD'|'REMOVE', subId, stockId, qty, parts: [{ qty }], at (ms, just before sending, on the
  //   SERVER's clock — checkOp corrects for the computer's clock) }
  // rows: stockHistoryList nodes { id, action: 'add_stock'|'remove_stock', stockChange, stockId, subproductId, createdAt }
  // used: Set of row ids already matched to another step. -> { landed, rows }
  // A mutation is all-or-nothing and writes one row per detail line (one per supplier part). So the step landed
  // only when each part has a row of EXACTLY its size (or one row has exactly the total), of that kind, for that
  // variant and warehouse, made after it was sent (`lead` ms of slack for clock rounding). Rows are never added
  // up and rows from before sending are not preferred: a hand edit of 10, or 1 + 2, is not our lost 3.
  function matchHistory(step, rows, used, lead) {
    const kind = step.action === 'ADD' ? 'add_stock' : 'remove_stock';
    const from = step.at - (lead == null ? 15e3 : lead);
    const to = step.at + 5 * 60e3; // an answer that never came still lands within seconds
    const cand = (rows || [])
      .filter((r) => !used.has(String(r.id)) && r.action === kind && String(r.subproductId) === String(step.subId)
        && String(r.stockId) === String(step.stockId))
      .map((r) => ({ r, t: new Date(r.createdAt).getTime() }))
      .filter((x) => x.t >= from && x.t <= to)
      // rows after sending first (earliest first), then the slack before it (closest first)
      .sort((a, b) => ((a.t >= step.at) !== (b.t >= step.at) ? (a.t >= step.at ? -1 : 1) : a.t >= step.at ? a.t - b.t : b.t - a.t));
    const sizes = (step.parts && step.parts.length ? step.parts.map((p) => Number(p.qty) || 0) : [Number(step.qty) || 0]).filter((n) => n > 0);
    const take = (want) => {
      const got = [];
      const mine = new Set();
      for (const n of want) {
        const hit = cand.find((x) => !mine.has(x.r.id) && Math.abs(Number(x.r.stockChange) || 0) === n);
        if (!hit) return null;
        mine.add(hit.r.id);
        got.push(hit.r);
      }
      return got;
    };
    let got = sizes.length ? take(sizes) : null;
    if (!got && sizes.length > 1) got = take([sizes.reduce((a, b) => a + b, 0)]);
    if (!got) return { landed: false, rows: [] };
    got.forEach((r) => used.add(String(r.id)));
    return { landed: true, rows: got };
  }

  // What happened to an operation, from each step's landed flag (true / false).
  // op.kind: 'move' | 'warehouse' (REMOVE source, ADD destination, maybe ADD put-back) or 'fill' (one ADD).
  // -> { state: 'done' | 'nothing' | 'half', text, actions: ['complete', 'revert'] | ['retry'] | [] }
  function opVerdict(op) {
    const s = op.steps || [];
    // A finish entry (ทำต่อ / คืนต้นทาง / เติมใหม่) is one ADD. It has nothing to undo or redo by itself: when it
    // didn't land, the original entry stays open with its own buttons. (Judging it like a move offered
    // "คืนต้นทาง" for an ADD that had landed, i.e. adding it a second time.)
    if (op.kind === 'finish') {
      const a = s[0];
      return a && a.landed
        ? { state: 'done', text: 'เพิ่ม ' + a.code + ' +' + a.qty + ' เข้าแล้ว', actions: [] }
        : { state: 'nothing', text: a ? 'เพิ่ม ' + a.code + ' +' + a.qty + ' ไม่เข้า — กดปุ่มที่รายการเดิมได้อีกครั้ง' : 'ยังไม่ได้ส่งคำสั่ง', actions: [] };
    }
    if (op.kind === 'fill') {
      const a = s[0];
      if (!a) return { state: 'nothing', text: 'ยังไม่ได้ส่งคำสั่ง', actions: ['retry'] };
      return a.landed
        ? { state: 'done', text: 'เติม ' + a.code + ' +' + a.qty + ' เข้าแล้ว', actions: [] }
        : { state: 'nothing', text: 'เติม ' + a.code + ' +' + a.qty + ' ไม่เข้า', actions: ['retry'] };
    }
    // ลดสต็อก (Android app): one REMOVE. Landed = done; nothing to complete, and never offer "คืนต้นทาง"
    // (that would ADD the pieces back after a reduce that did what staff asked).
    if (op.kind === 'reduce') {
      const a = s[0];
      return a && a.landed
        ? { state: 'done', text: 'ลด ' + a.code + ' −' + a.qty + ' แล้ว', actions: [] }
        : { state: 'nothing', text: a ? 'ลด ' + a.code + ' −' + a.qty + ' ไม่เข้า — สต็อกไม่เปลี่ยน ลดใหม่ได้' : 'ยังไม่ได้ส่งคำสั่ง', actions: [] };
    }
    const r = s[0];
    const a = s[1];
    const p = s[2];
    if (!r || !r.landed) return { state: 'nothing', text: 'ยังไม่ได้หัก ' + (r ? r.code : '') + ' — สต็อกไม่เปลี่ยน ย้ายใหม่ได้', actions: [] };
    if (a && a.landed) return { state: 'done', text: 'ย้ายครบแล้ว: หัก ' + r.code + ' −' + r.qty + ' และเพิ่ม ' + a.code + ' +' + a.qty, actions: [] };
    if (p && p.landed) return { state: 'nothing', text: 'หักแล้วคืนให้แล้ว — สต็อกเท่าเดิม', actions: [] };
    return {
      state: 'half',
      text: 'หัก ' + r.code + ' −' + r.qty + ' แล้ว แต่ยังไม่ได้เพิ่ม' + (a ? ' ' + a.code : 'ฝั่งปลายทาง'),
      actions: a ? ['complete', 'revert'] : ['revert'],
    };
  }

  // How many to move to the side that sells: enough for `cover` days at the last `days` days' rate,
  // minus what it already has, at most what the other side has. sold 0 -> 0.
  function recommendQty(sold, days, cover, toAvail, fromAvail) {
    const perDay = (Number(sold) || 0) / days;
    if (!(perDay > 0)) return 0;
    const want = Math.ceil(perDay * cover) - Math.max(0, Number(toAvail) || 0);
    return Math.max(0, Math.min(want, Math.max(0, Number(fromAvail) || 0)));
  }

  // Sales are keyed by side + number (BFF + 41891), so padded codes meet unpadded ones.
  function salesKey(code) {
    const m = String(code || '').toUpperCase().match(/^(BFF|BL)0*(\d+)$/);
    return m ? m[1] + ':' + baseCode(code) : null;
  }

  const api = { PAIR_ALIASES, isAliasCode, pairCode, SIDES, baseCode, codeMatches, sameSide, withSuppliers, latestCost, subInProducts, matchHistory, opVerdict, recommendQty, salesKey, parseLines, codesFor, planRow, stockOf, fifoParts, moveCost, bffPrice, blVariants, bffFromBl, splitQty, MIN_SHARE, balanceQty, note };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Mover = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
// ---- shipnity-api.js
// Shipnity GraphQL calls for the stock mover. Runs in the content script on www.shipnity.com,
// so the logged-in session cookies are used (same approach as Bolso Restock Board).
(function () {
  let csrf = null;
  let stockIds = null; // { bolso: '14206', official: '147005' } found by warehouse name

  // Server clock minus this computer's clock (ms), from a response's Date header (1 s resolution). Stock history
  // times are the server's; the time we sent a write is the computer's. checkOp lines them up.
  let skewCache = null;
  function noteServerClock(res, t0, t1) {
    try {
      const d = res && res.headers && typeof res.headers.get === 'function' ? res.headers.get('date') : null;
      const sv = d ? Date.parse(d) : NaN;
      if (isFinite(sv)) skewCache = { at: Date.now(), v: Math.round(sv + 500 - (t0 + t1) / 2) };
    } catch (e) {}
  }
  async function serverSkew() {
    if (skewCache && Date.now() - skewCache.at < 30 * 60e3) return skewCache.v;
    try {
      const t0 = Date.now();
      let timer;
      const ctl = typeof AbortController === 'function' ? new AbortController() : null;
      try {
        if (ctl) timer = setTimeout(() => ctl.abort(), timeoutMs());
        const res = await (window.BolsoNativeFetch || fetch)('/get_csrf_token', { credentials: 'include', signal: ctl ? ctl.signal : undefined });
        noteServerClock(res, t0, Date.now());
      } finally {
        if (timer) clearTimeout(timer);
      }
    } catch (e) {}
    return skewCache ? skewCache.v : 0;
  }

  // One token request shared by every caller: the product list checks ~10 rows at once, and each used
  // to fetch its own token (11 /get_csrf_token per page load, measured 2026-11-05).
  let csrfPending = null;
  async function getCsrf(force) {
    if (csrf && !force) return csrf;
    if (!csrfPending) {
      csrfPending = (async () => {
        const t0 = Date.now();
        let res, timer;
        const ctl = typeof AbortController === 'function' ? new AbortController() : null;
        const stop = () => { if (timer) clearTimeout(timer); };
        try {
          if (ctl) timer = setTimeout(() => ctl.abort(), timeoutMs());
          res = await (window.BolsoNativeFetch || fetch)('/get_csrf_token', { credentials: 'include', signal: ctl ? ctl.signal : undefined });
          noteServerClock(res, t0, Date.now());
          if (!res.ok) throw new Error('ขอ CSRF token ไม่ได้ (' + res.status + ') — ล็อกอิน Shipnity อยู่ไหม?');
          csrf = (await res.json()).token;
          return csrf;
        } catch (e) {
          if (ctl && ctl.signal.aborted) throw new Error('Shipnity ไม่ตอบภายใน ' + Math.round(timeoutMs() / 1000) + ' วินาที');
          throw e;
        } finally {
          stop();
        }
      })().finally(() => { csrfPending = null; });
    }
    return csrfPending;
  }

  // An error whose outcome is UNKNOWN: the request may have reached Shipnity and been committed, but the answer
  // never came back whole (connection dropped, timeout, HTTP 5xx, unreadable body). Only a clear refusal (an answer with
  // errors, or HTTP 4xx) means nothing was written. A caller that changed stock must not "undo" on an unknown outcome.
  const unknown = (msg) => Object.assign(new Error(msg), { unknownOutcome: true });

  // A request that never answers (stalled phone connection) is given up after this long, as an UNKNOWN outcome:
  // otherwise a move/reduce box stayed on "กำลัง…" for ever and nothing reached the 📜 journal.
  const timeoutMs = () => Number(window.BolsoGqlTimeoutMs) || 60000;

  async function gql(query, variables, retried) {
    const token = await getCsrf();
    let res, timer;
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const stop = () => { if (timer) clearTimeout(timer); };
    try {
      if (ctl) timer = setTimeout(() => ctl.abort(), timeoutMs());
      res = await (window.BolsoNativeFetch || fetch)('/api/graphql', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token },
        body: JSON.stringify({ query, variables }),
        signal: ctl ? ctl.signal : undefined,
      });
    } catch (e) {
      stop();
      if (ctl && ctl.signal.aborted) throw unknown('Shipnity ไม่ตอบภายใน ' + Math.round(timeoutMs() / 1000) + ' วินาที');
      throw unknown('ติดต่อ Shipnity ไม่สำเร็จระหว่างส่งคำสั่ง (' + String((e && e.message) || e) + ')');
    }
    if (!res.ok) stop(); // the body is read (still under the timer) only for a 2xx answer
    if ((res.status === 401 || res.status === 403 || res.status === 422) && !retried) {
      await getCsrf(true);
      return gql(query, variables, true);
    }
    if (!res.ok) {
      const err = new Error('Shipnity ตอบ ' + res.status);
      // 5xx, 408 (timeout) and 499 (closed by the client) can arrive after the server already committed the change
      if (res.status >= 500 || res.status === 408 || res.status === 499) err.unknownOutcome = true;
      throw err;
    }
    let json;
    try {
      json = await res.json();
      if (!json || typeof json !== 'object') throw new Error('empty');
    } catch (e) {
      throw unknown('อ่านคำตอบของ Shipnity ไม่ได้');
    } finally {
      stop();
    }
    if (json.errors && json.errors.length) throw new Error('Shipnity: ' + json.errors[0].message);
    return json.data;
  }

  // batches = per-supplier stock rows used for FIFO. 500 so products with many restocks
  // (BL0001508 has 55) still list their oldest rows.
  const SUB_FIELDS = 'id code name currentCost productStocks{stockId inventory available stock{name}} batches(perPage:500){nodes{available createdAt stock{id} supplier{id name}}}';
  // Enough to tell whether a product exists (the per-row pair check on the product list).
  const LIGHT_FIELDS = 'id code name';

  // Find the warehouse ids by name, so it keeps working if Shipnity ids change.
  let stockIdsPending = null;
  async function getStockIds() {
    if (stockIds) return stockIds;
    if (!stockIdsPending) {
      stockIdsPending = (async () => {
        const data = await gql(`query($c:String){productList(search:$c,perPage:1){nodes{subproducts{productStocks{stockId stock{name}}}}}}`, { c: 'BL' });
        const ps = data.productList.nodes[0].subproducts[0].productStocks;
        const find = (name) => {
          const s = ps.find((x) => x.stock && x.stock.name.trim().toLowerCase() === name.toLowerCase());
          if (!s) throw new Error('ไม่พบคลัง "' + name + '" ใน Shipnity');
          return s.stockId;
        };
        stockIds = { bolso: find(Mover.SIDES.bolso.stockName), official: find(Mover.SIDES.official.stockName) };
        return stockIds;
      })().finally(() => { stockIdsPending = null; });
    }
    return stockIdsPending;
  }

  // pairOnly resolves a specific twin for planning/writes; default browsing preserves whole product rows.
  // Lookup by side + number, ignoring leading zeros (BL0001508 == BL1508). Matches a variant code first,
  // then a single-variant product. A product with several variants returns { variants } so the UI can ask for one.
  // Searches the plain code, then the 7-digit padded one, then the bare number (short numbers like
  // "96" match too many products for the last one alone).
  async function findSub(prefix, base, light, pairOnly = false) {
    base = Mover.baseCode(base);
    if (!base) return null;
    const target = Mover.pairCode(prefix, base);
    const digits = target.slice(prefix.length);
    const tries = [...new Set([target, prefix + digits.padStart(7, '0'), digits, prefix + base, prefix + base.padStart(7, '0'), base])];
    for (const c of tries) {
      const found = await findIn(prefix, base, c, light, pairOnly);
      if (found) return found;
    }
    return null;
  }

  async function findIn(prefix, base, search, light, pairOnly) {
    const data = await gql(`query($c:String){productList(search:$c,perPage:50){nodes{id code name subproducts{${light ? LIGHT_FIELDS : SUB_FIELDS}}}}}`, { c: search });
    // Only products of this side: BFF4290 has variants mis-coded BL42901/BL42902, which must not
    // be taken for BL4290's variants.
    const nodes = data.productList.nodes.filter((p) => Mover.sameSide(prefix, p.code));
    // The whole product comes back too (not enumerable), so plan() can find its other variants
    // without searching again. Light lookups don't carry stock rows, so they're never reused.
    const withRaw = (o, p) => (light ? o : Object.defineProperty(o, 'rawProduct', { value: p }));
    const exact = nodes.filter((p) => String(p.code).toUpperCase().replace(/^(BFF|BL)0*(\d+)$/, '$1$2') === prefix + base);
    if (Mover.isAliasCode(prefix + base) && exact.length > 1) throw new Error('พบรหัสสินค้าซ้ำ: ' + prefix + base);
    const p = exact[0];
    // Product-row browsing is deliberately separate from variant/pair resolution.
    if (!pairOnly && p && p.subproducts.length > 1) {
      return withRaw({ code: p.code, productName: p.name, variants: p.subproducts.map((s) => s.code + ' ' + s.name) }, p);
    }
    const hit = Mover.subInProducts(nodes, prefix, base);
    if (hit) return withRaw(toSub(hit.p, hit.s), hit.p);
    // An alias must never fall back to another variant or a synthetic same-number product.
    if (Mover.pairCode(prefix, base) !== prefix + base) return null;
    if (!p) return null;
    if (p.subproducts.length === 1) return withRaw(toSub(p, p.subproducts[0]), p);
    return withRaw({ code: p.code, productName: p.name, variants: p.subproducts.map((s) => s.code + ' ' + s.name) }, p);
  }

  // Supplier of the latest stock entry for this variant, so the move keeps the same supplier.
  let suppliers = null;
  let suppliersPending = null;
  async function supplierList() {
    if (suppliers) return suppliers;
    if (!suppliersPending) {
      suppliersPending = gql('query{supplierList{nodes{id name}}}', {})
        .then((d) => (suppliers = d.supplierList.nodes))
        .finally(() => { suppliersPending = null; });
    }
    return suppliersPending;
  }
  async function lastSupplierId(sub) {
    const data = await gql(`query($id:ID!){product(id:$id){stockHistoryList(perPage:20){nodes{supplierName subproduct{id}}}}}`, { id: sub.productId });
    const h = data.product.stockHistoryList.nodes.find((x) => x.subproduct && String(x.subproduct.id) === String(sub.id) && x.supplierName);
    if (!h) return null;
    const list = await supplierList();
    const s = list.find((x) => x.name === h.supplierName);
    return s ? s.id : null;
  }

  function toSub(p, s) {
    return {
      id: s.id,
      code: s.code,
      name: s.name,
      productId: p.id,
      productCode: p.code,
      productName: p.name,
      cost: s.currentCost || 0,
      stocks: (s.productStocks || []).map((x) => ({ stockId: x.stockId, name: x.stock && x.stock.name, inventory: x.inventory, available: x.available })),
      batches: ((s.batches && s.batches.nodes) || []).map((b) => ({
        stockId: b.stock && b.stock.id,
        supplierId: b.supplier && b.supplier.id,
        supplierName: b.supplier && b.supplier.name,
        available: b.available,
        createdAt: b.createdAt,
      })),
    };
  }

  // seed: products already fetched (e.g. the clicked one, from findSub(...).rawProduct).
  // Variants of a product already in hand are taken from it instead of searching again
  // (a 5-variant product took 13 searches, 2026-11-05). If the same variant code exists in two
  // products of one side, the one already in hand wins (before: whichever the search listed first).
  // Aliased pairs reject ambiguous matches on either side.
  async function plan(items, from, seed) {
    const ids = await getStockIds();
    const pool = (seed || []).filter(Boolean);
    const look = async (prefix, base) => {
      const hit = Mover.subInProducts(pool, prefix, base);
      if (hit) return toSub(hit.p, hit.s);
      const r = await findSub(prefix, base, false, true);
      if (r && r.rawProduct && !pool.includes(r.rawProduct)) pool.push(r.rawProduct);
      return r;
    };
    const one = async (it) => {
      const c = Mover.codesFor(it.base, from);
      const [fromSub, toSub] = await Promise.all([look(Mover.SIDES[c.from].prefix, it.base), look(Mover.SIDES[c.to].prefix, it.base)]);
      const row = Mover.planRow(it, from, fromSub, toSub, ids);
      if (row.ok) {
        const raw = Mover.fifoParts(fromSub.batches, ids[c.from], it.qty);
        const last = raw.some((p) => !p.supplierId) ? await lastSupplierId(fromSub) : null;
        row.parts = Mover.withSuppliers(raw, it.addSupplierId || last);
        // Stock rows with no supplier (e.g. stock typed in when the product was made): Shipnity
        // can't ADD without one, so the UI must ask for a supplier before anything is written.
        row.needSupplier = row.parts.some((p) => !p.supplierId);
      }
      return row;
    };
    if (!items.length) return [];
    // Seeded with both sides' products: all variants at once. Otherwise the first variant fills the
    // pool for both sides and the rest then mostly need no search.
    const sides = new Set(pool.map((p) => (Mover.sameSide('BFF', p.code) ? 'BFF' : 'BL')));
    if (sides.size >= 2) return Promise.all(items.map(one));
    const first = await one(items[0]);
    return [first, ...(await Promise.all(items.slice(1).map(one)))];
  }

  const CHANGE = `mutation($input:ProductChangeStockInput!){productChangeStock(input:$input){errors product{id}}}`;

  // ---- op journal: every stock write is recorded step by step, so an unknown outcome can be checked later ----
  // op: { id, kind: 'move'|'warehouse'|'fill'|'finish'|'reduce', title, at, user, steps: [step], status, msg, ref }
  // step: { action, productId, subId, code, stockId, qty, parts, cost, note, at, state: 'sending'|'ok'|'unknown'|'refused' }
  let journal = null; // fn(op), set by journal.js in the extension pages
  function setJournal(fn) { journal = fn; }
  let meName = null;
  async function whoAmI() {
    if (meName == null) meName = gql('query{me{id name}}', {}).then((d) => (d.me && d.me.name) || '', () => '');
    return meName;
  }
  function newOp(kind, title, extra) {
    return { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), kind, title, at: Date.now(), steps: [], ...(extra || {}) };
  }
  // Runs fn; the op is saved to the journal when at least one write was sent (status ok / error / unknown).
  async function runOp(op, fn) {
    try {
      const r = await fn();
      op.status = 'ok';
      return r;
    } catch (e) {
      op.status = e && e.unknownOutcome && op.steps.some((x) => x.state === 'unknown') ? 'unknown' : 'error';
      op.msg = String((e && e.message) || e);
      if (e && typeof e === 'object') e.op = op;
      throw e;
    } finally {
      if (op.steps.length && journal) {
        try { op.user = await whoAmI(); } catch (x) {}
        try { journal(op); } catch (x) {}
      }
    }
  }

  // One mutation per side, one detail line per supplier part.
  async function changeStock(sub, stockId, parts, action, cost, note, op) {
    const details = parts.map((p) => {
      const d = { subproductId: sub.id, stockId, quantity: p.qty, action, cost, note };
      // REMOVE goes to the row as it is (no supplier when the row has none); ADD uses supplierId.
      const sup = action === 'REMOVE' && 'removeSupplierId' in p ? p.removeSupplierId : p.supplierId;
      if (sup) d.supplierId = sup;
      // Shipnity answers 500 to an ADD without a supplier (BL4454, 2026-11-04): never send one.
      else if (action === 'ADD') throw new Error('ไม่มี supplier สำหรับเพิ่มสต็อก');
      return d;
    });
    const step = op ? {
      action, productId: sub.productId, subId: sub.id, code: sub.code, stockId: String(stockId),
      qty: parts.reduce((n, p) => n + (Number(p.qty) || 0), 0),
      parts: parts.map((p) => ({ qty: p.qty, supplierId: p.supplierId || null, removeSupplierId: 'removeSupplierId' in p ? p.removeSupplierId : undefined })),
      cost, note, at: Date.now(), state: 'sending',
    } : null;
    if (step) op.steps.push(step);
    try {
      const data = await gql(CHANGE, { input: { id: sub.productId, details } });
      if (!data || !data.productChangeStock) throw unknown('Shipnity ไม่คืนผลของคำสั่งเปลี่ยนสต็อก');
      const errs = data.productChangeStock.errors;
      if (errs && (Array.isArray(errs) ? errs.length : Object.keys(errs).length)) throw new Error('Shipnity: ' + JSON.stringify(errs));
      if (step) step.state = 'ok';
    } catch (e) {
      if (step) step.state = e && e.unknownOutcome ? 'unknown' : 'refused';
      throw e;
    }
  }


  // REMOVE from the source, then ADD to the destination; put the REMOVE back only when the ADD was REFUSED.
  // If the ADD's outcome is unknown (the answer was lost) the destination may already hold the stock: putting the source
  // back then would create stock out of nothing (10+0 → 10+3 → 13). So we stop and say exactly what to check.
  // The same goes for an unknown REMOVE (no ADD is sent) and an unknown put-back. Nothing here is retried.
  // o: { fromSub, toSub, fromId, toId, parts, cost, note, qty, fromCode, toCode, putBackNote, addFailed(e), putBackFailed(e, e2), putBackOk(e) }
  async function removeThenAdd(o) {
    const stop = (msg) => Object.assign(new Error(msg), { unknownOutcome: true, stop: true });
    try {
      await changeStock(o.fromSub, o.fromId, o.parts, 'REMOVE', o.cost, o.note, o.op);
    } catch (e) {
      if (e.unknownOutcome) throw stop('ไม่ทราบว่าหักสต็อก ' + o.fromCode + ' ' + o.qty + ' ชิ้นสำเร็จหรือไม่ (' + e.message + ') — ยังไม่ได้เพิ่มฝั่ง ' + o.toCode + ' และไม่ได้ลองใหม่ เช็คสต็อก ' + o.fromCode + ' ใน Shipnity ก่อน');
      throw e;
    }
    try {
      await changeStock(o.toSub, o.toId, o.parts, 'ADD', o.cost, o.note, o.op);
    } catch (e) {
      if (e.unknownOutcome) {
        throw stop('ไม่ทราบว่าเพิ่มฝั่ง ' + o.toCode + ' ' + o.qty + ' ชิ้นสำเร็จหรือไม่ (' + e.message + ') — หักจาก ' + o.fromCode + ' ไปแล้ว แต่ยังไม่ได้คืนและไม่ได้ลองใหม่ (กลัวสต็อกเพิ่มซ้ำ) เช็คสต็อก ' + o.fromCode + ' และ ' + o.toCode + ' ใน Shipnity แล้วแก้มือ');
      }
      try {
        await changeStock(o.fromSub, o.fromId, o.parts, 'ADD', o.cost, o.putBackNote, o.op);
      } catch (e2) {
        if (e2.unknownOutcome) throw stop(o.addFailed(e) + ' และไม่ทราบว่าคืนสต็อก ' + o.fromCode + ' สำเร็จหรือไม่ (' + e2.message + ') — ไม่ได้ลองใหม่ เช็คสต็อกใน Shipnity แล้วแก้มือ ' + o.qty + ' ชิ้น');
        throw new Error(o.putBackFailed(e));
      }
      throw new Error(o.addFailed(e) + ' คืนสต็อกให้แล้ว (' + e.message + ')');
    }
  }

  // A product only shows in a warehouse (and can be stocked there) once it's added to it —
  // what Settings > คลังสินค้า > เพิ่มสินค้าในคลัง does, with the same mutation. A BFF made by
  // "＋ สร้าง BFF" is in no warehouse until then (BFF4454, 2026-11-05).
  const linked = new Set(); // "productId:stockId" known to be linked
  async function isLinked(productId, stockId) {
    if (linked.has(productId + ':' + stockId)) return true;
    const data = await gql('query($ids:[ID!],$s:ID){productList(ids:$ids,stockId:$s){nodes{id}}}', { ids: [productId], s: String(stockId) });
    const ok = data.productList.nodes.length > 0;
    if (ok) linked.add(productId + ':' + stockId);
    return ok;
  }
  // Adds the product to the warehouse when it isn't there yet; true when it had to.
  async function linkStock(productId, stockId) {
    if (await isLinked(productId, stockId)) return false;
    const data = await gql('mutation($input:CreateStockProductInput!){createStockProduct(input:$input){stockProduct{id} errors}}', { input: { productId, stockId: String(stockId) } });
    const errs = data.createStockProduct.errors;
    if (errs && (Array.isArray(errs) ? errs.length : Object.keys(errs).length)) throw new Error('เพิ่มสินค้าเข้าคลังไม่สำเร็จ: ' + JSON.stringify(errs));
    if (!(await isLinked(productId, stockId))) throw new Error('เพิ่มสินค้าเข้าคลังไม่สำเร็จ');
    return true;
  }

  // The checks before the first stock write (lookups, supplier, warehouse link) write no stock, so an
  // error there is never an "unknown outcome" even when Shipnity answered 5xx: the UI may simply try
  // again instead of locking the variant as if stock had maybe been written.
  async function beforeWrite(fn) {
    try {
      return await fn();
    } catch (e) {
      if (!e || !e.unknownOutcome) throw e;
      const clean = new Error(e.message + ' (ยังไม่ได้แก้สต็อก ลองใหม่ได้)');
      for (const k of Object.keys(e)) if (k !== 'unknownOutcome' && k !== 'stop') clean[k] = e[k];
      throw clean;
    }
  }

  // Re-checks the source right before writing, then REMOVE from source and ADD to destination.
  // If the ADD fails the REMOVE is put back, so stock never disappears.
  // The FIFO parts are worked out again from the fresh rows, in case something sold meanwhile.
  async function moveRow(row) {
    const { ids, parts } = await beforeWrite(async () => {
      const ids = await getStockIds();
      const fresh = await findSub(Mover.SIDES[row.from].prefix, Mover.baseCode(row.fromCode), false, true);
      if (!fresh || fresh.variants) throw new Error('ไม่พบ ' + row.fromCode + ' แล้ว');
      if (row.checkOrderSource) row.checkOrderSource(fresh, ids);
      const avail = Mover.stockOf(fresh, ids[row.from]).available;
      if (avail < row.qty) throw new Error('ของไม่พอแล้ว: เหลือ ' + avail);
      const raw = Mover.fifoParts(fresh.batches, ids[row.from], row.qty);
      const fill = raw.some((p) => !p.supplierId) ? (row.addSupplierId || (await lastSupplierId(fresh))) : null;
      const parts = Mover.withSuppliers(raw, fill);
      // Checked before the REMOVE: with no supplier the ADD (and the put-back) would fail.
      if (parts.some((p) => !p.supplierId)) throw Object.assign(new Error('สต็อก ' + row.fromCode + ' ไม่มี supplier — เลือก supplier ก่อน (ยังไม่ได้ย้ายอะไร)'), { needSupplier: true });
      // Destination product must be in the destination warehouse before anything is removed.
      await linkStock(row.toSub.productId, ids[row.to]);
      return { ids, parts };
    });
    row = { ...row, parts };
    const note = Mover.note(row);
    const op = newOp('move', 'ย้าย ' + row.fromCode + ' → ' + row.toCode + ' ' + row.qty + ' ชิ้น', { from: row.fromCode, to: row.toCode, qty: row.qty });
    await runOp(op, () => removeThenAdd({ op,
      fromSub: row.fromSub, toSub: row.toSub, fromId: ids[row.from], toId: ids[row.to], parts: row.parts, cost: row.cost, note, qty: row.qty,
      fromCode: row.fromCode, toCode: row.toCode, putBackNote: 'คืนสต็อก: ย้ายไม่สำเร็จ',
      addFailed: () => 'เพิ่มฝั่ง ' + row.toCode + ' ไม่สำเร็จ',
      putBackFailed: (e) => 'เพิ่มฝั่ง ' + row.toCode + ' ไม่สำเร็จ และคืนสต็อก ' + row.fromCode + ' ไม่สำเร็จ — ต้องแก้มือ ' + row.qty + ' ชิ้น (' + e.message + ')',
    }));
    return op;
  }

  // Moves BL → BFF variant by variant (create + move). items: [{ base, qty, code }] → one result line per item:
  // { code, qty, ok } | { code, qty, error } | { code, qty, unknown, error } | { code, qty, skipped, error }. After a move whose outcome is UNKNOWN
  // (see removeThenAdd) nothing more is moved: the remaining items are reported as skipped, so staff check the stock first.
  // A move that was clearly refused does not stop the next one. onResult(line) is called as each line is ready.
  async function moveMany(items, onResult) {
    const out = [];
    let halted = null;
    for (const it of items) {
      const line = { code: it.code, qty: it.qty };
      if (halted) {
        line.skipped = true;
        line.error = 'ไม่ได้ย้าย: หยุดเพราะ ' + halted.code + ' ไม่ทราบผล — เช็คสต็อกใน Shipnity ก่อน';
      } else {
        try {
          const [row] = await plan([{ base: it.base, qty: it.qty }], 'bolso');
          if (!row.ok) throw new Error(row.error);
          await moveRow(row);
          line.ok = true;
        } catch (e) {
          line.error = String(e.message || e);
          if (e.unknownOutcome || e.stop) {
            line.unknown = true; // the screen shows this as "outcome unknown", not as a plain failure
            halted = line;
          }
        }
      }
      out.push(line);
      if (onResult) onResult(line);
    }
    return out;
  }

  async function getProduct(code) {
    const data = await gql(`query($c:String){productList(search:$c,perPage:20){nodes{id code name price productCategoryId productBrandId pictureUrl productImages{pictureUrl} subproducts{code name price pictureUrl productStocks{stockId available}}}}}`, { c: code });
    return data.productList.nodes.find((p) => p.code === code) || null;
  }

  // GraphQL multipart upload (what Shipnity's own app sends via apollo-upload-client):
  // operations JSON with null where each file goes, a map of file -> variable path, then the files.
  async function gqlUpload(query, variables, files, retried) {
    const token = await getCsrf();
    const form = new FormData();
    form.append('operations', JSON.stringify({ query, variables }));
    form.append('map', JSON.stringify(Object.fromEntries(files.map((f, i) => [String(i), [f.path]]))));
    files.forEach((f, i) => form.append(String(i), f.blob, f.name));
    let res, timer;
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const stop = () => { if (timer) clearTimeout(timer); };
    try {
      if (ctl) timer = setTimeout(() => ctl.abort(), timeoutMs());
      res = await (window.BolsoNativeFetch || fetch)('/api/graphql', { method: 'POST', credentials: 'include', headers: { 'X-CSRF-Token': token }, body: form, signal: ctl ? ctl.signal : undefined });
    } catch (e) {
      stop();
      if (ctl && ctl.signal.aborted) throw unknown('Shipnity ไม่ตอบภายใน ' + Math.round(timeoutMs() / 1000) + ' วินาที');
      throw e;
    }
    if (!res.ok) stop();
    if ((res.status === 401 || res.status === 403 || res.status === 422) && !retried) {
      await getCsrf(true);
      return gqlUpload(query, variables, files, true);
    }
    if (!res.ok) throw new Error('Shipnity ตอบ ' + res.status);
    let json;
    try {
      json = await res.json();
    } catch (e) {
      if (ctl && ctl.signal.aborted) throw unknown('Shipnity ไม่ตอบภายใน ' + Math.round(timeoutMs() / 1000) + ' วินาที');
      throw e;
    } finally {
      stop();
    }
    if (json.errors && json.errors.length) throw new Error('Shipnity: ' + json.errors[0].message);
    return json.data;
  }

  async function downloadPicture(url) {
    const res = await (window.BolsoNativeFetch || fetch)(new URL(url, location.href), { credentials: 'omit' });
    if (!res.ok) throw new Error('โหลดรูปไม่ได้ (' + res.status + ')');
    const blob = await res.blob();
    const ext = (blob.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
    return { blob, name: 'picture.' + ext };
  }

  // pictures: [{ path: 'picture' | 'productImages.N.picture' | 'subproducts.N.picture', url }] (paths under input)
  async function createProduct(input, pictures) {
    const q = `mutation($input:CreateProductInput!){createProduct(input:$input){errors product{id code}}}`;
    let data;
    if (pictures && pictures.length) {
      const vars = JSON.parse(JSON.stringify({ input }));
      const files = [];
      for (const p of pictures) {
        const keys = p.path.split('.');
        let o = vars.input;
        keys.slice(0, -1).forEach((k, i) => {
          if (o[k] == null) o[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
          o = o[k];
        });
        o[keys[keys.length - 1]] = null;
        files.push({ path: 'variables.input.' + p.path, ...(await downloadPicture(p.url)) });
      }
      data = await gqlUpload(q, vars, files);
    } else {
      data = await gql(q, { input });
    }
    const r = data.createProduct;
    const errs = r.errors;
    if (errs && (Array.isArray(errs) ? errs.length : Object.keys(errs).length)) throw new Error('Shipnity: ' + JSON.stringify(errs));
    if (!r.product) throw new Error('Shipnity ไม่ได้สร้างสินค้า');
    return r.product;
  }

  // Plain restock of one side (what Shipnity's "+ เติมสต็อก" does), as its own supplier row.
  async function addStock(sub, side, qty, cost, supplierId, note) {
    const ids = await beforeWrite(async () => {
      const ids = await getStockIds();
      await linkStock(sub.productId, ids[side]);
      return ids;
    });
    const op = newOp('fill', 'เติม ' + sub.code + ' +' + qty + ' (' + Mover.SIDES[side].stockName + ')', { to: sub.code, qty });
    await runOp(op, () => changeStock(sub, ids[side], [{ supplierId, qty }], 'ADD', cost, note, op));
    return op;
  }

  // Every BL/BFF product with the fields the data check needs (no batches: too heavy for ~2000 products).
  // Pages of 500 until a short page; BL and BFF searched separately and merged by id.
  async function loadAllProducts(onProgress) {
    const fields = 'id code name price subproducts{id code name price barcode currentCost productStocks{stockId inventory available}}';
    const byId = new Map();
    // 4 pages at a time per search, both searches at once (~3 s instead of ~20 s one by one).
    const one = async (s, page) => {
      const data = await gql(`query($s:String,$p:Int){productList(search:$s,perPage:500,page:$p){nodes{${fields}}}}`, { s, p: page });
      const nodes = data.productList.nodes;
      nodes.forEach((n) => byId.set(n.id, n));
      if (onProgress) onProgress(byId.size);
      return nodes.length;
    };
    await Promise.all(['BL', 'BFF'].map(async (s) => {
      for (let start = 1; start < 50; start += 4) {
        const counts = await Promise.all([0, 1, 2, 3].map((i) => one(s, start + i)));
        if (counts.some((n) => n < 500)) break;
      }
    }));
    return [...byId.values()].filter((p) => /^(BL|BFF)\d/i.test(p.code));
  }

  // Same variant, one warehouse to the other (stock put in the wrong warehouse). FIFO from the source,
  // same supplier per part; the REMOVE is put back if the ADD fails.
  async function moveWarehouse(prefix, variantCode, fromSide, toSide, qty) {
    const { ids, sub, parts } = await beforeWrite(async () => {
      const ids = await getStockIds();
      const sub = await findSub(prefix, Mover.baseCode(variantCode), false, true);
      if (!sub || sub.variants) throw new Error('ไม่พบ ' + variantCode);
      const avail = Mover.stockOf(sub, ids[fromSide]).available;
      if (avail < qty) throw new Error('ของไม่พอแล้ว: เหลือ ' + avail);
      const raw = Mover.fifoParts(sub.batches, ids[fromSide], qty);
      const parts = Mover.withSuppliers(raw, raw.some((p) => !p.supplierId) ? await lastSupplierId(sub) : null);
      if (parts.some((p) => !p.supplierId)) throw new Error('สต็อกนี้ไม่มี supplier — ใช้ปุ่มย้ายในหน้าสินค้าแล้วเลือก supplier (ยังไม่ได้ย้ายอะไร)');
      await linkStock(sub.productId, ids[toSide]);
      return { ids, sub, parts };
    });
    const cost = sub.cost;
    const note = 'ย้ายคลัง ' + sub.code + ': ' + Mover.SIDES[fromSide].stockName + ' → ' + Mover.SIDES[toSide].stockName + ' (' + qty + ')';
    const op = newOp('warehouse', note, { from: sub.code, to: sub.code, qty });
    await runOp(op, () => removeThenAdd({ op,
      fromSub: sub, toSub: sub, fromId: ids[fromSide], toId: ids[toSide], parts, cost, note, qty,
      fromCode: sub.code + ' (' + Mover.SIDES[fromSide].stockName + ')', toCode: sub.code + ' (' + Mover.SIDES[toSide].stockName + ')',
      putBackNote: 'คืนสต็อก: ย้ายคลังไม่สำเร็จ',
      addFailed: () => 'ย้ายเข้าไม่สำเร็จ',
      putBackFailed: (e) => 'ย้ายเข้าไม่สำเร็จ และคืนสต็อกไม่สำเร็จ — ต้องแก้มือ ' + qty + ' ชิ้น (' + e.message + ')',
    }));
    return op;
  }

  // ลดสต็อก (Android app only): take qty out of one side's warehouse, oldest supplier rows first (the same FIFO
  // parts a move REMOVEs). side: 'bolso' (BL) | 'official' (BFF); base: variant number. One REMOVE, never retried:
  // an unknown outcome is thrown as-is (stop) and lands in the 📜 journal for checking.
  async function reduceStock(side, base, qty, note) {
    const n = Number(qty);
    if (!Number.isInteger(n) || n <= 0) throw new Error('จำนวนต้องเป็น 1 ขึ้นไป');
    if (!Mover.SIDES[side]) throw new Error('ไม่รู้จักฝั่ง ' + side);
    const { ids, sub, parts } = await beforeWrite(async () => {
      const ids = await getStockIds();
      const sub = await findSub(Mover.SIDES[side].prefix, String(base), false, true);
      if (!sub) throw new Error('ไม่พบ ' + Mover.SIDES[side].prefix + base);
      if (sub.variants) throw new Error(sub.code + ' มีหลายแบบ เลือกแบบก่อน');
      const avail = Mover.stockOf(sub, ids[side]).available;
      if (n > avail) throw new Error('ของไม่พอ: ' + sub.code + ' มี ' + avail + ' (ยังไม่ได้ลด)');
      const parts = Mover.withSuppliers(Mover.fifoParts(sub.batches, ids[side], n), null);
      if (parts.reduce((t, p) => t + p.qty, 0) !== n) throw new Error('แถวสต็อกของ ' + sub.code + ' ไม่ครบ ' + n + ' ชิ้น (ยังไม่ได้ลด)');
      return { ids, sub, parts };
    });
    const op = newOp('reduce', 'ลดสต็อก ' + sub.code + ' −' + n + ' (' + Mover.SIDES[side].stockName + ')', { from: sub.code, qty: n });
    await runOp(op, async () => {
      try {
        await changeStock(sub, ids[side], parts, 'REMOVE', sub.cost, note || 'ลดสต็อก (Bolso app)', op);
      } catch (e) {
        if (e && e.unknownOutcome) {
          throw Object.assign(new Error('ไม่ทราบว่าลด ' + sub.code + ' ' + n + ' ชิ้นสำเร็จหรือไม่ (' + e.message + ') — ไม่ได้ลองใหม่ เช็คสต็อกใน Shipnity ก่อน'), { unknownOutcome: true, stop: true });
        }
        throw e;
      }
    });
    return op;
  }

  // ---- unknown outcomes: check them against Shipnity's stock history, then finish or undo ----
  async function historyOf(productId) {
    const data = await gql('query($id:ID!){product(id:$id){stockHistoryList(perPage:100){nodes{id action stockChange stockId subproductId createdAt}}}}', { id: productId });
    return (data.product && data.product.stockHistoryList.nodes) || [];
  }

  // -> { op (steps carry `landed`), verdict: Mover.opVerdict(...) }. Steps answered ok are landed, refused ones not;
  // steps whose answer was lost (or never came) are looked up in the history.
  // others: other logged ops. Their writes that were answered ok are matched to history rows FIRST, so a later
  // move/retry of the same amount can't be taken for this op's lost write.
  async function checkOp(op, others) {
    const byProduct = {};
    for (const st of op.steps) if (st.state !== 'ok' && st.state !== 'refused') byProduct[st.productId] = true;
    const hist = {};
    const [skew] = await Promise.all([serverSkew(), ...Object.keys(byProduct).map(async (pid) => { hist[pid] = await historyOf(pid); })]);
    const onServer = (st) => ({ ...st, at: st.at + skew }); // send time on the server's clock
    const used = new Set();
    // Other entries' writes known to have landed — answered ok, or unknown but found by their own check — are
    // matched FIRST. Unknown ones nobody has checked yet can't be told apart from ours: noted as `pending`.
    const pending = [];
    for (const o of others || []) {
      if (!o || o.id === op.id) continue;
      (o.steps || []).forEach((st, i) => {
        const seen = o.check && o.check.steps && o.check.steps[i];
        if ((st.state === 'ok' || (st.state === 'unknown' && seen && seen.landed)) && hist[st.productId]) Mover.matchHistory(onServer(st), hist[st.productId], used);
        else if (st.state === 'unknown' && !seen) pending.push(st);
      });
    }
    const steps = op.steps.map((st) => {
      if (st.state === 'ok') return { ...st, landed: true };
      if (st.state === 'refused') return { ...st, landed: false };
      const m = Mover.matchHistory(onServer(st), hist[st.productId], used);
      return { ...st, landed: m.landed, seenAt: m.rows[0] && m.rows[0].createdAt };
    });
    const checked = { ...op, steps };
    // One of OUR unknown writes overlaps an unchecked unknown write of another entry (same variant, warehouse,
    // action, within the matching window): a history row could belong to either, so don't guess.
    const overlap = op.steps.some((st) => st.state !== 'ok' && st.state !== 'refused' && pending.some((o) =>
      o.action === st.action && String(o.subId) === String(st.subId) && String(o.stockId) === String(st.stockId) && Math.abs(o.at - st.at) < 7 * 60e3));
    if (overlap) {
      return { op: checked, verdict: { state: 'unsure', text: 'มีอีกรายการที่ยังไม่ทราบผลของตัวเดียวกันในช่วงเวลาเดียวกัน — กด "เช็กอีกครั้ง" ที่รายการนั้นก่อน หรือดูใน Shipnity', actions: [] } };
    }
    // Entries made by pressing ทำต่อ / คืนต้นทาง / เติมใหม่ on THIS one: if one went through, this one is settled
    // (its own history still looks half done); if one is still unclear, don't offer the buttons again yet.
    const finishes = (others || []).filter((o) => o && o.kind === 'finish' && o.ref === op.id);
    const doneBy = finishes.find((o) => o.status === 'ok' || (o.check && o.check.state === 'done'));
    if (doneBy) return { op: checked, verdict: { state: 'done', text: 'จัดการแล้วด้วย "' + doneBy.title + '"', actions: [] } };
    if (finishes.some((o) => o.status === 'unknown' && !(o.check && o.check.state === 'nothing'))) {
      return { op: checked, verdict: { state: 'unsure', text: 'รายการ "ทำต่อ/คืนต้นทาง" ของอันนี้ยังไม่ทราบผล — เช็กรายการนั้นก่อน', actions: [] } };
    }
    return { op: checked, verdict: Mover.opVerdict(checked) };
  }

  const FINISH_TTL = 2 * 60e3;
  const finishingLocal = new Map();

  // action: 'complete' (ADD the destination that never got it), 'revert' (put the source back), 'retry' (fill again).
  // Re-checks first, so a second click or another tab can't do it twice. The new write is its own op (ref = op.id).
  async function finishOp(op, action, others) {
    const now = Date.now();
    const prev = (op && op.finishing && Number(op.finishing.at)) || finishingLocal.get(op && op.id) || 0;
    if (op && op.resolved) throw new Error('สถานะเปลี่ยนแล้ว: รายการนี้จัดการไปแล้ว');
    if (prev && now - prev < FINISH_TTL) throw new Error('สถานะเปลี่ยนแล้ว: รายการนี้กำลังทำต่ออยู่ในอีกแท็บ (หรือเพิ่งทำไป)');
    if (op && op.id) finishingLocal.set(op.id, now);
    try {
      const { op: checked, verdict } = await checkOp(op, others);
      if (!verdict.actions.includes(action)) throw new Error('สถานะเปลี่ยนแล้ว: ' + verdict.text);
      let target;
      let note;
      if (action === 'complete') { target = checked.steps[1]; note = (target.note || '') + ' (ทำต่อจากที่ค้าง)'; }
      else if (action === 'revert') { target = { ...checked.steps[0], action: 'ADD' }; note = 'คืนสต็อก: ยกเลิกการย้ายที่ค้าง (' + op.title + ')'; }
      else { target = checked.steps[0]; note = (target.note || '') + ' (เติมใหม่)'; }
      const sub = { id: target.subId, productId: target.productId, code: target.code };
      await beforeWrite(() => linkStock(sub.productId, target.stockId));
      const parts = target.parts.map((p) => ({ qty: p.qty, supplierId: p.supplierId }));
      const fop = newOp('finish', ({ complete: 'ทำต่อ: ', revert: 'ยกเลิก: ', retry: 'เติมใหม่: ' })[action] + op.title, { ref: op.id, qty: target.qty });
      await runOp(fop, () => changeStock(sub, target.stockId, parts, 'ADD', target.cost, note, fop));
      return fop;
    } catch (e) {
      if (op && op.id && !(e && e.unknownOutcome)) finishingLocal.delete(op.id);
      throw e;
    }
  }

  // Pieces sold per side+number (Mover.salesKey) in the last `days` days, cancelled ones left out.
  // ~760 orders / 8 pages for 30 days, ~1.6 s (2026-11-05). A new order arriving while paging can push one
  // order onto the next page: each order is counted once.
  async function salesByKey(days) {
    const start = new Date(Date.now() - days * 86400e3).toISOString();
    const Q = 'query($s:Time,$p:Int){orderList(startDate:$s,cancelled:false,page:$p,perPage:100){pagesCount nodes{id purchases{quantity cancelled subproduct{code}}}}}';
    const first = await gql(Q, { s: start, p: 1 });
    const nodes = first.orderList.nodes.slice();
    const pages = first.orderList.pagesCount || 1;
    for (let p = 2; p <= pages; p += 4) {
      const batch = [p, p + 1, p + 2, p + 3].filter((x) => x <= pages);
      (await Promise.all(batch.map((pp) => gql(Q, { s: start, p: pp })))).forEach((d) => nodes.push(...d.orderList.nodes));
    }
    const seen = new Set();
    const out = {};
    for (const o of nodes) {
      if (o.id != null) { if (seen.has(o.id)) continue; seen.add(o.id); }
      for (const pu of o.purchases || []) {
        if (pu.cancelled || !pu.subproduct) continue;
        const k = Mover.salesKey(pu.subproduct.code);
        if (k) out[k] = (out[k] || 0) + (pu.quantity || 0);
      }
    }
    return out;
  }

  // Ids of BL/BFF products added to a warehouse (for the data check's "not in warehouse" section).
  async function linkedIds(stockId) {
    const out = new Set();
    await Promise.all(['BL', 'BFF'].map(async (s) => {
      for (let page = 1; page < 20; page++) {
        const data = await gql('query($s:String,$st:ID,$p:Int){productList(search:$s,stockId:$st,perPage:1000,page:$p){nodes{id}}}', { s, st: String(stockId), p: page });
        data.productList.nodes.forEach((n) => out.add(n.id));
        if (data.productList.nodes.length < 1000) break;
      }
    }));
    return out;
  }

  // ---- quick fixes from the data check (edits, not stock moves) ----
  const FULL = 'id code name price subproducts{id code name price barcode currentCost batches(perPage:500){nodes{id cost available createdAt stock{id}}}}';
  async function productById(id) {
    const data = await gql(`query($ids:[ID!]){productList(ids:$ids){nodes{${FULL}}}}`, { ids: [id] });
    const p = data.productList.nodes[0];
    if (!p) throw new Error('ไม่พบสินค้า');
    return p;
  }

  // Changes some variants' code / barcode / price (and optionally the product price).
  // Sends every variant with its current values plus the change, so nothing else can be lost,
  // then reads the product back: if the variant count changed or a value didn't take, it throws
  // with stop: true so the caller halts the remaining fixes.
  // changes: { <subproduct id>: { code?, barcode?, price? } }
  async function updateVariants(productId, changes, productPrice) {
    const before = await productById(productId);
    for (const sid of Object.keys(changes)) if (!before.subproducts.some((s) => String(s.id) === String(sid))) throw new Error('ไม่พบตัวเลือกนี้แล้ว');
    const input = {
      id: productId,
      subproducts: before.subproducts.map((s) => ({ id: s.id, code: s.code, name: s.name, price: s.price, barcode: s.barcode || '', ...(changes[s.id] || {}) })),
    };
    if (productPrice != null) input.price = productPrice;
    const data = await gql('mutation($input:UpdateProductInput!){updateProduct(input:$input){errors product{id}}}', { input });
    const errs = data.updateProduct.errors;
    if (errs && (Array.isArray(errs) ? errs.length : Object.keys(errs).length)) throw new Error('Shipnity: ' + JSON.stringify(errs));
    const after = await productById(productId);
    const bad = (msg) => Object.assign(new Error('ตรวจหลังแก้ไม่ตรง: ' + msg + ' — หยุดแก้ที่เหลือแล้ว เช็ก ' + before.code + ' ในหน้าสินค้า'), { stop: true });
    if (after.subproducts.length !== before.subproducts.length) throw bad('จำนวนตัวเลือก ' + before.subproducts.length + ' → ' + after.subproducts.length);
    if (after.name !== before.name || after.code !== before.code) throw bad('ชื่อ/รหัสสินค้าเปลี่ยน');
    const norm = (k, v) => (k === 'price' ? Number(v) || 0 : String(v == null ? '' : v));
    for (const b of before.subproducts) {
      const s = after.subproducts.find((x) => String(x.id) === String(b.id));
      if (!s) throw bad('ตัวเลือก ' + b.code + ' หายไป');
      const want = { ...b, ...(changes[b.id] || {}) };
      for (const k of ['code', 'name', 'price', 'barcode']) {
        if (norm(k, s[k]) !== norm(k, want[k])) throw bad(b.code + ' ' + k + ' = ' + s[k] + ' (ควรเป็น ' + want[k] + ')');
      }
    }
    if (productPrice != null && Number(after.price) !== Number(productPrice)) throw bad('ราคาสินค้า = ' + after.price);
  }

  // Cost 0 rows of one variant that still hold stock get the given cost (updateBatch, per row).
  async function fixZeroCost(productId, variantCode, cost) {
    const p = await productById(productId);
    const s = p.subproducts.find((x) => x.code === variantCode);
    if (!s) throw new Error('ไม่พบ ' + variantCode);
    if (!(cost > 0)) {
      // No twin cost: the variant's own latest non-zero row cost.
      cost = Mover.latestCost(s.batches.nodes);
    }
    if (!(cost > 0)) throw new Error('ไม่รู้ต้นทุน — ใส่เองในหน้าสินค้า');
    const rows = s.batches.nodes.filter((b) => !(Number(b.cost) > 0) && Number(b.available) > 0);
    if (!rows.length) return { cost, rows: 0 };
    for (const b of rows) {
      const data = await gql('mutation($input:UpdateBatchInput!){updateBatch(input:$input){errors batch{id cost}}}', { input: { id: productId, batchId: b.id, newCost: cost } });
      const errs = data.updateBatch.errors;
      if (errs && (Array.isArray(errs) ? errs.length : Object.keys(errs).length)) throw new Error('Shipnity: ' + JSON.stringify(errs));
      if (data.updateBatch.batch && Number(data.updateBatch.batch.cost) !== cost) throw Object.assign(new Error('ตรวจหลังแก้ไม่ตรง: ต้นทุนแถวเป็น ' + data.updateBatch.batch.cost + ' — หยุดแก้ที่เหลือแล้ว'), { stop: true });
    }
    return { cost, rows: rows.length };
  }

  window.ShipnityApi = { gql, getStockIds, findSub, plan, moveRow, moveMany, reduceStock, getProduct, createProduct, supplierList, lastSupplierId, addStock, loadAllProducts, moveWarehouse, setJournal, whoAmI, checkOp, finishOp, salesByKey, productById, updateVariants, fixZeroCost, isLinked, linkStock, linkedIds };
})();

;
// ---- journal.js
// 📜 History of every stock write the extension made (moves, restocks, warehouse moves, finishing/undoing),
// kept in chrome.storage.local as one key per op ("oplog:<id>", newest 400 kept), shared by all Shipnity tabs.
// An op whose outcome was UNKNOWN is checked against Shipnity's stock history a few seconds later, by itself:
// if it clearly went through (or clearly didn't) it's marked as cleared; if it's half done, it stays open with
// "finish" / "undo" buttons in the 🩺 page's 📜 tab.
(function () {
  if (window.top !== window) return;
  const PREFIX = 'oplog:';
  const MAX = 400;
  const CHECK_AFTER = 4000;

  const notify = (type, detail) => window.dispatchEvent(new CustomEvent(type, { detail }));

  async function list() {
    const all = await chrome.storage.local.get(null);
    return Object.keys(all).filter((k) => k.startsWith(PREFIX)).map((k) => all[k]).sort((a, b) => b.at - a.at);
  }

  async function prune() {
    const l = await list();
    if (l.length > MAX) await chrome.storage.local.remove(l.slice(MAX).map((o) => PREFIX + o.id));
  }

  async function save(op) {
    await chrome.storage.local.set({ [PREFIX + op.id]: JSON.parse(JSON.stringify(op)) });
    prune().catch(() => {});
    notify('bolso-journal:changed', { id: op.id });
  }

  async function get(id) {
    const g = await chrome.storage.local.get(PREFIX + id);
    return g[PREFIX + id] || null;
  }

  async function update(id, patch, quiet) {
    const op = await get(id);
    if (!op) return null;
    const next = { ...op, ...patch };
    await chrome.storage.local.set({ [PREFIX + id]: next });
    if (!quiet) notify('bolso-journal:changed', { id });
    return next;
  }

  // Check one op against the stock history and store the answer. Clear outcomes are marked resolved.
  async function check(id) {
    const op = await get(id);
    if (!op) return null;
    return checkOne(op, await list(), false);
  }

  // Several at once (the 📜 tab opening): the list is read once and kept up to date in memory between checks
  // (a later check must see what an earlier one found), and one "changed" goes out at the end instead of one
  // per entry — each made the 🩺 page re-read the whole storage and redraw (2 reads + 1 redraw per entry).
  async function checkMany(ids) {
    if (!ids || !ids.length) return [];
    const all = await list();
    const out = [];
    for (const id of ids) {
      const i = all.findIndex((o) => o.id === id);
      if (i < 0) continue;
      try {
        const next = await checkOne(all[i], all, true);
        if (next) {
          all[i] = next;
          if (next.kind === 'finish' && next.ref) {
            const j = all.findIndex((o) => o.id === next.ref);
            if (j >= 0) all[j] = (await get(next.ref)) || all[j]; // its original may have been closed
          }
          out.push(next);
        }
      } catch (e) {} // one failing check doesn't stop the others; it stays as it was
    }
    if (ids.length) notify('bolso-journal:changed', { ids });
    return out;
  }

  async function checkOne(op, others, quiet) {
    const { op: checked, verdict } = await ShipnityApi.checkOp(op, others);
    const patch = { check: { at: Date.now(), state: verdict.state, text: verdict.text, actions: verdict.actions, steps: checked.steps.map((s) => ({ landed: s.landed, seenAt: s.seenAt || null })) } };
    // Only clear answers close an entry by themselves (not 'half', not 'unsure'; a fill that didn't land keeps
    // its "เติมใหม่" button).
    if ((verdict.state === 'done' || verdict.state === 'nothing') && !op.resolved && !(op.kind === 'fill' && verdict.state === 'nothing')) {
      patch.resolved = { at: Date.now(), text: 'เช็กอัตโนมัติ: ' + verdict.text };
    }
    const next = await update(op.id, patch, quiet);
    // A finish entry that turned out to have landed also closes the entry it finished.
    if (op.kind === 'finish' && op.ref && verdict.state === 'done') {
      const orig = await get(op.ref);
      if (orig && !orig.resolved) await update(op.ref, { resolved: { at: Date.now(), text: 'เช็กแล้ว: ' + op.title + ' เข้าแล้ว', by: op.id } }, quiet);
    }
    notify('bolso-journal:checked', { id: op.id, verdict });
    return next;
  }

  const FINISH_TTL = 2 * 60e3;
  const TAB_ID = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function withFinishLock(id, fn) {
    const nav = (typeof navigator !== 'undefined' && navigator) || (typeof window !== 'undefined' && window && window.navigator);
    if (nav && nav.locks && typeof nav.locks.request === 'function') {
      return nav.locks.request('bolso-finish-' + id, fn);
    }
    return Promise.resolve().then(fn);
  }

  // Do what the check offers (complete / revert / retry), then mark the original as resolved.
  // Cross-tab lock + `finishing` storage marker prevents two 🩺 tabs from both finishing the same op.
  async function finish(id, action) {
    const claim = { at: Date.now(), by: TAB_ID };
    const op = await withFinishLock(id, async () => {
      const cur = await get(id);
      if (!cur) throw new Error('ไม่พบรายการ');
      if (cur.resolved) throw new Error('สถานะเปลี่ยนแล้ว: รายการนี้จัดการไปแล้ว (' + (cur.resolved.text || 'เสร็จแล้ว') + ')');
      if (cur.finishing && Date.now() - Number(cur.finishing.at) < FINISH_TTL) {
        throw new Error('สถานะเปลี่ยนแล้ว: รายการนี้กำลังทำต่ออยู่ในอีกแท็บ (หรือเพิ่งทำไป) — รอสักครู่แล้วกดเช็กอีกครั้ง');
      }
      await update(id, { finishing: claim }, true);
      return cur;
    });
    let fop;
    try {
      const { finishing, ...cleanOp } = op;
      fop = await ShipnityApi.finishOp(cleanOp, action, await list());
    } catch (e) {
      if (!(e && e.unknownOutcome)) await update(id, { finishing: null }, true).catch(() => {});
      throw e;
    }
    await update(id, {
      finishing: { at: Date.now(), by: TAB_ID },
      resolved: { at: Date.now(), text: ({ complete: 'ทำต่อจนครบแล้ว', revert: 'คืนต้นทางแล้ว', retry: 'เติมใหม่แล้ว' })[action], by: fop.id },
    });
    return fop;
  }

  async function markChecked(id, text) {
    return update(id, { resolved: { at: Date.now(), text: text || 'เช็กเองแล้ว' } });
  }

  async function openUnknown() {
    return (await list()).filter((o) => o.status === 'unknown' && !o.resolved);
  }

  ShipnityApi.setJournal((op) => {
    save(op).then(() => {
      if (op.status === 'unknown') setTimeout(() => check(op.id).catch(() => {}), CHECK_AFTER);
    }).catch(() => {});
  });

  window.BolsoJournal = { list, get, save, update, check, checkMany, finish, markChecked, openUnknown };

  // Sales of the last 30 days per side+number (ShipnityApi.salesByKey), cached 30 min in chrome.storage so the
  // move box and the 🩺 page don't each read ~760 orders. get(fresh) skips the cache (🩺 โหลดใหม่).
  const SALES_TTL = 30 * 60e3;
  let salesPending = null;
  async function salesGet(fresh) {
    if (!fresh) {
      try {
        const g = await chrome.storage.local.get('salesCache');
        if (g.salesCache && Date.now() - g.salesCache.at < SALES_TTL) return g.salesCache.map;
      } catch (e) {}
    }
    if (!salesPending) {
      salesPending = ShipnityApi.salesByKey(30).then((map) => {
        chrome.storage.local.set({ salesCache: { at: Date.now(), map } }).catch(() => {});
        return map;
      }).finally(() => { salesPending = null; });
    }
    return salesPending;
  }
  window.BolsoSales = { get: salesGet, days: 30 };
})();

;
// ---- health.js
// Data check for the BL/BFF catalog (pure logic, no Shipnity calls; tested by test/health.test.js).
// products: productList nodes { id code name price barcode subproducts[{ id code name price barcode currentCost productStocks[{stockId inventory available}] }] }
// ids: { bolso, official } warehouse ids.
(function () {
  const M = typeof module !== 'undefined' && module.exports ? require('./mover.js') : window.Mover;
  const sideOf = (code) => { const m = String(code || '').toUpperCase().match(/^(BFF|BL)\d/); return m ? m[1] : null; };
  const baseOf = (code) => sideOf(code) ? M.baseCode(code) : null;
  const inStock = (s, id) => (s.productStocks || []).find((x) => String(x.stockId) === String(id)) || { inventory: 0, available: 0 };

  // links (optional): { bolso: Set(product id), official: Set(product id) } = products added to each warehouse.
  // opts (optional): { sales: { 'BFF:41891': sold, ... }, days: 30, cover: 14, recommend: Mover.recommendQty }
  //   -> bffOut rows get sold/rec, and lowCover lists BFF variants that won't last `cover` days while BL has stock.
  function analyze(products, ids, links, opts) {
    const o = opts || {};
    const sales = o.sales || null;
    const r = { notLinked: [], lowCover: [], wrongStock: [], bffOut: [], zeroCost: [], price: [], wrongSide: [], mismatch: [], noBarcode: [], noPair: [], negative: [], dupes: [] };
    const bySide = { BL: new Map(), BFF: new Map() }; // product base -> product
    const varBy = { BL: new Map(), BFF: new Map() }; // variant base -> { p, s }
    const codes = new Map();

    for (const p of products) {
      const side = sideOf(p.code);
      const base = baseOf(p.code);
      if (!side) continue;
      if (base) bySide[side].set(base, p);
      // BFF must be in BOLSO OFFICIAL, BL in bolso, or Shipnity can't stock it there.
      const home = side === 'BFF' ? 'official' : 'bolso';
      if (links && links[home] && !links[home].has(p.id)) r.notLinked.push({ id: p.id, product: p.code, code: p.code, name: p.name, to: home });
      for (const s of p.subproducts || []) {
        const code = String(s.code || '');
        codes.set(code.toUpperCase(), (codes.get(code.toUpperCase()) || []).concat(p.code));
        // Single-variant products name their variant "main": show the product name instead.
        const vname = s.name && s.name !== 'main' ? p.name + ' · ' + s.name : p.name;
        const row = { id: p.id, product: p.code, code, name: vname };
        const vside = sideOf(code);
        if (vside && vside !== side) r.wrongSide.push({ ...row, should: side });
        const vb = baseOf(code);
        if (vb && vside === side) varBy[side].set(vb, { p, s });
        // Stock in the other side's warehouse: BFF goes in BOLSO OFFICIAL, BL in bolso.
        const other = side === 'BFF' ? inStock(s, ids.bolso) : inStock(s, ids.official);
        if (other.inventory > 0 || other.available > 0) {
          r.wrongStock.push({ ...row, side, from: side === 'BFF' ? 'bolso' : 'official', to: side === 'BFF' ? 'official' : 'bolso', inventory: other.inventory, available: other.available });
        }
        // 2026-11-21: check positive `available` (not `inventory`) to match ShipnityApi.fixZeroCost,
        // which only updates batches with available > 0; otherwise reserved-only items can never be cleared.
        const total = (s.productStocks || []).reduce((n, x) => n + Math.max(0, Number(x.available) || 0), 0);
        if (total > 0 && !(Number(s.currentCost) > 0)) r.zeroCost.push({ ...row, side, qty: total });
        if ((s.productStocks || []).some((x) => Number(x.inventory) < 0 || Number(x.available) < 0)) r.negative.push({ ...row, qty: Math.min(...s.productStocks.map((x) => Math.min(Number(x.inventory) || 0, Number(x.available) || 0))) });
        if (side === 'BL' && !String(s.barcode || '').trim()) r.noBarcode.push(row);
      }
    }
    for (const [code, ps] of codes) if (code && ps.length > 1) r.dupes.push({ code, products: ps });

    for (const [base, bff] of bySide.BFF) {
      const aliases = (bff.subproducts || []).filter((s) => M.PAIR_ALIASES[String(s.code).toUpperCase().replace(/^(BFF|BL)0*(\d+)$/, '$1$2')]);
      if (aliases.length) {
        for (const sub of bff.subproducts || []) {
          const twin = varBy.BL.get(baseOf(sub.code));
          if (!twin) { r.noPair.push({ id: bff.id, product: bff.code, code: sub.code, name: bff.name }); continue; }
          const blPrice = Number(twin.s.price == null ? twin.p.price : twin.s.price) || 0;
          const bffPrice = Number(sub.price == null ? bff.price : sub.price) || 0;
          if (blPrice > 0 && bffPrice > 0 && bffPrice <= blPrice) r.price.push({ id: bff.id, blId: twin.p.id, product: twin.p.code, bff: sub.code, variantCode: sub.code, name: twin.p.name, blPrice, bffPrice });
        }
        continue;
      }
      const bl = bySide.BL.get(base);
      if (!bl) { r.noPair.push({ id: bff.id, product: bff.code, code: bff.code, name: bff.name }); continue; }
      // Only variant codes of the product's own side (a mis-coded BL42901 under BFF4290 doesn't count).
      const own = (p, side) => new Set((p.subproducts || []).filter((s) => sideOf(s.code) === side).map((s) => baseOf(s.code)).filter(Boolean));
      const bls = own(bl, 'BL');
      const bffs = own(bff, 'BFF');
      const onlyBl = [...bls].filter((b) => !bffs.has(b));
      const onlyBff = [...bffs].filter((b) => !bls.has(b));
      if (onlyBl.length || onlyBff.length) r.mismatch.push({ id: bl.id, bffId: bff.id, product: bl.code, bff: bff.code, name: bl.name, onlyBl, onlyBff });
      const blPrice = Number(bl.price) || 0;
      const bffPrice = Number(bff.price) || 0;
      if (blPrice > 0 && bffPrice > 0 && bffPrice <= blPrice) r.price.push({ id: bff.id, blId: bl.id, product: bl.code, bff: bff.code, name: bl.name, blPrice, bffPrice });
    }

    // BFF (Shopee) sold out while the BL twin still has stock: move some over.
    for (const [base, { p, s }] of varBy.BFF) {
      const twin = varBy.BL.get(base);
      if (!twin) continue;
      const bffAvail = inStock(s, ids.official).available;
      const blAvail = inStock(twin.s, ids.bolso).available;
      const name = s.name && s.name !== 'main' ? p.name + ' · ' + s.name : p.name;
      const sold = sales ? sales['BFF:' + base] || 0 : null;
      const rec = sales && o.recommend ? o.recommend(sold, o.days, o.cover, Math.max(0, bffAvail), blAvail) : null;
      const row = { id: twin.p.id, product: twin.p.code, code: s.code, blCode: twin.s.code, name, blAvail, bffAvail, sold, rec };
      if (bffAvail <= 0 && blAvail > 0) r.bffOut.push(row);
      // Not out yet, but at the last `days` days' rate it runs out within `cover` days and BL has some to give.
      else if (sales && sold > 0 && blAvail > 0 && rec > 0) {
        row.daysLeft = Math.floor(bffAvail / (sold / o.days));
        r.lowCover.push(row);
      }
    }
    r.lowCover.sort((a, b) => a.daysLeft - b.daysLeft || b.sold - a.sold);
    if (sales) r.bffOut.sort((a, b) => b.sold - a.sold || b.blAvail - a.blAvail);

    // Quick-fix data. Wrong-side code: same digits with the product's prefix, unless that number
    // already exists on the right side (e.g. BFF1999 already has a BFF1999 variant) -> fix by hand.
    for (const x of r.wrongSide) {
      const pairedCode = M.pairCode(x.should, baseOf(x.code));
      x.newCode = pairedCode !== x.should + baseOf(x.code) || M.PAIR_ALIASES[String(x.code).toUpperCase().replace(/^(BFF|BL)0*(\d+)$/, '$1$2')]
        ? pairedCode : String(x.code).replace(/^(BFF|BL)/i, x.should);
      if (varBy[x.should].has(baseOf(x.code))) x.blocked = x.should + baseOf(x.code) + ' มีอยู่แล้ว';
    }
    // Cost 0: take the twin's cost on the other side (same cost both sides, owner's rule).
    for (const x of r.zeroCost) {
      const twin = varBy[x.side === 'BL' ? 'BFF' : 'BL'].get(baseOf(x.code));
      const c = twin && Number(twin.s.currentCost);
      if (c > 0) x.suggest = c;
    }

    const byQty = (a, b) => (b.qty || b.available || b.blAvail || 0) - (a.qty || a.available || a.blAvail || 0);
    r.wrongStock.sort(byQty);
    if (!sales) r.bffOut.sort(byQty);
    r.zeroCost.sort(byQty);
    return r;
  }

  const api = { analyze, sideOf, baseOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.BolsoHealth = api;
})();

;
// ---- rowbutton.js
// Buttons under "เติมสต็อก" on the product list (shipnity.com/product/p):
// - "ย้าย" on BL/BFF rows whose pair exists: small box with -/+ per variant -> ยืนยัน.
//   Direction comes from the code: a BL row moves to BFF, a BFF row moves to BL.
// - "เติมทั้งคู่" under it on the same rows: one total per variant, suggest a split for BL/BFF -> restock both.
// - "สร้าง BFF" on BL rows with no BFF yet: name + prices (BL x multiplier, each editable) -> create.
// - "ลดสต็อก" under them on BL/BFF rows: pick side + variant, qty 1..available -> remove stock.
(function () {
  if (window.top !== window) return;
  const M = window.Mover;
  let pop = null; // { el, anchor, from, base, variants: [{ base, label, row, qty, status }], busy }

  const isList = () => /^\/product\/p\/?$/.test(location.pathname);

  function rowCode(tr) {
    const cell = tr.children[2];
    if (!cell) return null;
    const first = cell.innerText.trim().split(/\s+/)[0] || '';
    return /^(BL|BFF)\d+$/i.test(first) ? first.toUpperCase() : null;
  }

  // Only rows whose other side exists (same number) get a button. code -> true/false, or a pending Promise.
  // Last answers are kept in chrome.storage, so after the page reloads (it does after every move)
  // the buttons show at once; each code is still checked again in the background.
  const paired = new Map();
  let saved = {};
  let saveTimer = null;
  const savedReady = chrome.storage.local.get('pairCache').then((g) => { saved = g.pairCache || {}; }).catch(() => {});
  function remember(code, ok) {
    saved[code] = ok;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => chrome.storage.local.set({ pairCache: saved }), 1000);
  }
  function checkPair(code) {
    if (paired.has(code)) return;
    const other = code.startsWith('BFF') ? 'BL' : 'BFF';
    const p = ShipnityApi.findSub(other, M.baseCode(code), true, true) // light: existence only
      .then((sub) => { paired.set(code, !!sub); remember(code, !!sub); })
      .catch(() => setTimeout(() => { paired.delete(code); addButtons(); }, 5000)) // retry later, not in a tight loop
      .then(addButtons);
    paired.set(code, p);
  }
  // Shown while the fresh check is still running.
  const stateOf = (code) => { const v = paired.get(code); return v === true || v === false ? v : saved[code]; };

  function addButtons() {
    updateBar();
    if (!isList()) return;
    for (const tr of document.querySelectorAll('.v-data-table__wrapper tbody > tr')) {
      const code = rowCode(tr);
      if (code && !paired.has(code)) checkPair(code);
      const state = code && stateOf(code);
      const kinds = state === true ? ['move', 'fill', 'reduce']
        : state === false ? (code.startsWith('BL') ? ['create', 'reduce'] : ['reduce'])
        : [];
      const keys = kinds.map((k) => code + ':' + k);
      const old = [...tr.querySelectorAll('.bm-rowbtn')];
      if (old.length === keys.length && old.every((b, i) => b.dataset.key === keys[i])) continue;
      old.forEach((b) => b.remove());
      if (!kinds.length) continue;
      const fill = [...tr.querySelectorAll('button')].find((b) => /เติมสต็อก/.test(b.textContent));
      if (!fill) continue;
      // Stacked right under "เติมสต็อก", same width. Absolutely placed so Shipnity's own layout is untouched.
      const box = fill.parentElement;
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      kinds.forEach((kind, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bm-rowbtn' + (kind === 'create' ? ' bm-create' : kind === 'fill' ? ' bm-fill2' : kind === 'reduce' ? ' bm-reduce' : '');
        btn.dataset.key = keys[i];
        btn.textContent = kind === 'create' ? 'สร้าง BFF' : kind === 'fill' ? 'เติมทั้งคู่' : kind === 'reduce' ? 'ลดสต็อก' : code.startsWith('BFF') ? 'ย้ายไป BL' : 'ย้ายไป BFF';
        btn.addEventListener('click', (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          if (kind === 'create') openCreate(btn, code);
          else if (kind === 'fill') openFill(btn, code);
          else if (kind === 'reduce') openReduce(btn, code);
          else open(btn, code);
        });
        btn.style.left = fill.offsetLeft + 'px';
        btn.style.width = fill.offsetWidth + 'px';
        btn.style.top = 'calc(100% + ' + (6 + i * 34) + 'px)';
        box.appendChild(btn);
      });
    }
  }

  let timer = null;
  new MutationObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(addButtons, 300);
  }).observe(document.body, { childList: true, subtree: true });
  savedReady.then(addButtons);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  }

  // codes: one product code, or several (rows ticked in Shipnity's table). Each product moves
  // the way its code says: BL -> BFF, BFF -> BL.
  async function open(anchor, codes) {
    codes = [].concat(codes);
    if (writing()) return;
    close();
    const multi = codes.length > 1;
    const from = codes[0].startsWith('BFF') ? 'official' : 'bolso';
    const el = document.createElement('div');
    el.id = 'bolso-mover-pop';
    document.body.appendChild(el);
    // 2026-11-21: bind to local `p` and bail out if this box was closed or replaced while awaiting.
    const p = { el, anchor, from, code: codes[0], codes, multi, variants: null, busy: true, error: null };
    pop = p;
    render();
    try {
      const groups = await Promise.all(codes.map(async (code) => {
        const side = code.startsWith('BFF') ? 'official' : 'bolso';
        const base = M.baseCode(code);
        // Both sides' products at once (the pair has the same number), handed to plan() so it
        // doesn't search each variant again.
        const otherPrefix = side === 'official' ? M.SIDES.bolso.prefix : M.SIDES.official.prefix;
        const [sub, twin] = await Promise.all([ShipnityApi.findSub(M.SIDES[side].prefix, base, false, code.replace(/^(BL|BFF)0*(\d+)$/, '$2') !== base), ShipnityApi.findSub(otherPrefix, base, false, true).catch(() => null)]);
        if (pop !== p) return [];
        const list = sub && sub.variants
          ? sub.variants.map((v) => ({ base: M.baseCode(v.split(' ')[0]), label: v.split(' ').slice(1).join(' ') })).filter((v) => v.base)
          : [{ base, label: '' }];
        if (!list.length || (!sub && !list[0].base)) throw new Error('ไม่พบรหัส ' + code);
        const rows = await ShipnityApi.plan(list.map((v) => ({ base: v.base, qty: 1 })), side, [sub && sub.rawProduct, twin && twin.rawProduct]);
        return list.map((v, i) => ({ ...v, from: side, row: rows[i], qty: !multi && list.length === 1 && rows[i].fromBefore > 0 ? 1 : 0 }));
      }));
      if (pop !== p) return;
      p.variants = groups.flat();
      // Some source stock has no supplier (Shipnity can't add stock without one): ask for one.
      if (p.variants.some((v) => v.row && v.row.needSupplier)) {
        const suppliers = await ShipnityApi.supplierList();
        if (pop !== p) return;
        p.suppliers = suppliers;
        p.addSupplierId = '';
      }
    } catch (e) {
      if (pop !== p) return;
      p.error = String(e.message || e);
    }
    if (pop !== p) return;
    p.busy = false;
    render();
    addSales(p);
  }

  // Sales of the receiving side (BL -> BFF: BFF's Shopee sales) and how many to move so it lasts `cover`
  // days (Mover.recommendQty). Shown under each variant with a "ใช้" button; never changes a quantity by itself.
  async function addSales(p) {
    if (!window.BolsoSales || !p || !p.variants) return;
    let sales;
    try { sales = await BolsoSales.get(false); } catch (e) { return; }
    let cover = 14;
    try { cover = Number((await chrome.storage.local.get('coverDays')).coverDays) || 14; } catch (e) {}
    let ids;
    try { ids = await ShipnityApi.getStockIds(); } catch (e) { return; }
    if (pop !== p || !p.variants) return;
    p.cover = cover;
    for (const v of p.variants) {
      if (!v.row || (!v.row.ok && !/ของไม่พอ/.test(v.row.error || ''))) continue;
      const fromSide = v.from || p.from;
      const toPrefix = fromSide === 'bolso' ? 'BFF' : 'BL';
      v.sold = sales[toPrefix + ':' + v.base] || 0;
      // What the receiving side can still SELL (available, as on the 🩺 page), not its inventory: reserved
      // pieces are already sold.
      const toAvail = v.row.toSub ? M.stockOf(v.row.toSub, ids[fromSide === 'bolso' ? 'official' : 'bolso']).available : v.row.toBefore;
      v.rec = M.recommendQty(v.sold, BolsoSales.days, cover, toAvail, v.row.fromBefore);
    }
    p.hasSales = true;
    if (!p.busy) render();
  }
  document.addEventListener('change', (ev) => {
    const s = pop && !pop.mode && ev.target.closest && ev.target.closest('#bolso-mover-pop select[data-ms]');
    if (s) { pop.addSupplierId = s.value; render(); }
  });
  // For the data check page (healthpage.js, same content-script world) and the Android app's product screen.
  // openReduce is also wired to the "ลดสต็อก" row button on Chrome (/product/p).
  if (window.__bolsoNativeEngine) window.BolsoNativeMover = { error: () => pop && pop.error };
  window.BolsoMoverUI = { open, openCreate: (anchor, code) => openCreate(anchor, code), openFill: (anchor, code) => openFill(anchor, code), openReduce: (anchor, code) => openReduce(anchor, code) };

  // Bar shown while rows are ticked in Shipnity's table: move all ticked BL/BFF products at once.
  let bar = null;
  function tickedCodes() {
    return [...document.querySelectorAll('.v-data-table__wrapper tbody > tr')]
      .filter((tr) => tr.classList.contains('v-data-table__selected') || tr.querySelector('.v-data-table__checkbox .mdi-checkbox-marked'))
      .map(rowCode).filter((c) => c && stateOf(c) === true);
  }
  function updateBar() {
    const codes = isList() ? tickedCodes() : [];
    if (codes.length < 2) { if (bar) { bar.remove(); bar = null; } return; }
    if (!bar) {
      bar = document.createElement('button');
      bar.type = 'button';
      bar.id = 'bolso-mover-bar';
      bar.addEventListener('click', (ev) => { ev.stopPropagation(); open(bar, tickedCodes()); });
      document.body.appendChild(bar);
    }
    bar.textContent = 'ย้ายสต็อก ' + codes.length + ' สินค้าที่เลือก';
  }
  document.addEventListener('click', () => setTimeout(updateBar, 60), true);

  // journal.js checks an unknown outcome by itself a few seconds later: show its answer on that variant.
  window.addEventListener('bolso-journal:checked', (ev) => {
    if (!ev.detail) return;
    const vd = ev.detail.verdict;
    // 2026-11-21: if the journal confirms a pending fill outcome, update or clear its saved lock.
    // For a blUnknown entry confirmed 'done', convert it into a normal half-done BFF partial; confirmed 'nothing' clears it.
    if (vd && (vd.state === 'done' || vd.state === 'nothing') && ev.detail.id) {
      partialQueue = partialQueue.then(() => withPartialLock(async () => {
        const g = await chrome.storage.local.get(PARTIAL_KEY);
        const map = { ...((g && g[PARTIAL_KEY]) || {}) };
        let changed = false;
        for (const [base, sp] of Object.entries(map)) {
          if (!sp || sp.opId !== ev.detail.id) continue;
          if (sp.blUnknown) {
            if (vd.state === 'done' && Number(sp.bff) > 0) {
              const next = { bl: Number(sp.bl) || 0, bff: Number(sp.bff), cost: sp.cost, supplierId: sp.supplierId, at: Date.now() };
              map[base] = next;
              partialMem[base] = next;
            } else {
              delete map[base];
              delete partialMem[base];
            }
            changed = true;
          } else if (sp.unknown && vd.state === 'nothing' && Number(sp.bl) > 0) {
            const next = { bl: Number(sp.bl), bff: Number(sp.bff) || 0, cost: sp.cost, supplierId: sp.supplierId, at: Date.now() };
            map[base] = next;
            partialMem[base] = next;
            changed = true;
          } else if (vd.state === 'done' || (sp.unknown && !(Number(sp.bl) > 0) && vd.state === 'nothing')) {
            delete map[base];
            delete partialMem[base];
            changed = true;
          }
        }
        if (changed) await chrome.storage.local.set({ [PARTIAL_KEY]: map });
      })).catch(() => { partialSyncOk = false; });
    }
    if (!pop) return;
    if (pop.mode === 'reduce' && pop.opId && pop.opId === ev.detail.id && vd) {
      pop.status = String(pop.status || '').replace(/ — ระบบกำลังเช็กผลให้…$/, '') + ' — เช็กแล้ว: ' + vd.text;
      renderReduce();
      return;
    }
    const v = (pop.variants || pop.vars || []).find((x) => x.opId && x.opId === ev.detail.id);
    if (!v) return;
    if (pop.mode === 'fill' && v.blUnknown && vd) {
      if (vd.state === 'done') {
        v.blUnknown = false;
        v.unknown = false;
        v.opId = null;
        if (v.partial && Number(v.partial.bff) > 0) {
          v.status = 'ค้างจากครั้งก่อน: เติม BL +' + v.partial.bl + ' แล้ว เหลือ BFF +' + v.partial.bff + ' (กดอีกครั้งจะเติมเฉพาะ BFF)';
        } else {
          v.done = v.partial || { bl: 0, bff: 0 };
          v.partial = null;
          v.status = 'done';
        }
        renderFill();
        return;
      }
      if (vd.state === 'nothing') {
        v.partial = null;
        v.blUnknown = false;
        v.unknown = false;
        v.opId = null;
      }
    } else if (pop.mode === 'fill' && v.unknown && vd && vd.state === 'nothing' && v.partial && Number(v.partial.bl) > 0) {
      v.unknown = false;
      v.opId = null;
      v.status = 'ค้างจากครั้งก่อน: เติม BL +' + v.partial.bl + ' แล้ว เหลือ BFF +' + v.partial.bff + ' (กดอีกครั้งจะเติมเฉพาะ BFF)';
      renderFill();
      return;
    } else if (pop.mode === 'fill' && v.unknown && v.partial && !(Number(v.partial.bl) > 0) && vd && vd.state === 'nothing') {
      v.partial = null;
      v.unknown = false;
      v.opId = null;
    }
    v.status = String(v.status || '').replace(/ — ระบบกำลังเช็กผลให้…$/, '') + ' — เช็กแล้ว: ' + vd.text
      + (vd.state === 'half' ? ' → กด เช็กข้อมูล › ประวัติ เพื่อทำต่อหรือคืนต้นทาง' : '');
    if (pop.mode === 'fill') renderFill(); else if (!pop.mode) render();
  });

  // ---- restock both BL and BFF ----
  // Variants of the clicked product as bases ("4359", "43581", ...), from whichever side was clicked.
  async function variantBases(code) {
    const side = code.startsWith('BFF') ? 'official' : 'bolso';
    const base = M.baseCode(code);
    const otherPrefix = side === 'official' ? M.SIDES.bolso.prefix : M.SIDES.official.prefix;
    const [sub, twin] = await Promise.all([ShipnityApi.findSub(M.SIDES[side].prefix, base, false, code.replace(/^(BL|BFF)0*(\d+)$/, '$2') !== base), ShipnityApi.findSub(otherPrefix, base, false, true).catch(() => null)]);
    if (!sub) throw new Error('ไม่พบรหัส ' + code);
    const list = sub.variants
      ? sub.variants.map((v) => ({ base: M.baseCode(v.split(' ')[0]), label: v.split(' ').slice(1).join(' ') })).filter((v) => v.base)
      : [{ base, label: '' }];
    list.seed = [sub.rawProduct, twin && twin.rawProduct]; // both products, so plan() needn't search them again
    return list;
  }

  // From Shipnity's "เพิ่มสต็อก" dialog (addstock-main.js) for a BFF never stocked in BOLSO OFFICIAL.
  window.addEventListener('bolso-mover:fill-bff', (ev) => {
    const code = String(ev.detail && ev.detail.code || '').toUpperCase();
    const tr = [...document.querySelectorAll('.v-data-table__wrapper tbody > tr')].find((r) => rowCode(r) === code);
    const anchor = (tr && (tr.querySelector('.bm-rowbtn.bm-fill2') || [...tr.querySelectorAll('button')].find((b) => /เติมสต็อก/.test(b.textContent)))) || document.body;
    openFill(anchor, code, 0);
  });

  // 2026-11-21: persist half-done "fill both" state (BL added, BFF refused/unknown) in chrome.storage.local
  // so closing/reopening the box or reloading never drops v.partial and double-adds BL.
  const PARTIAL_KEY = 'fillPartial';
  const partialMem = {};
  let partialSyncOk = true;
  let partialQueue = Promise.resolve();
  // Cross-tab lock so two Shipnity tabs don't clobber each other's fillPartial entries.
  function withPartialLock(fn) {
    const nav = (typeof navigator !== 'undefined' && navigator) || (typeof window !== 'undefined' && window && window.navigator);
    if (nav && nav.locks && typeof nav.locks.request === 'function') {
      return nav.locks.request('bolso-fillPartial', fn);
    }
    return fn();
  }
  function savePartial(base, val) {
    if (val) partialMem[base] = val;
    else delete partialMem[base];
    partialQueue = partialQueue.then(() => withPartialLock(async () => {
      const g = await chrome.storage.local.get(PARTIAL_KEY);
      const map = { ...((g && g[PARTIAL_KEY]) || {}) };
      if (val) map[base] = val;
      else delete map[base];
      await chrome.storage.local.set({ [PARTIAL_KEY]: map });
    })).catch(() => { partialSyncOk = false; });
    return partialQueue;
  }
  async function loadPartials() {
    await partialQueue;
    if (partialSyncOk) {
      try {
        const g = await chrome.storage.local.get(PARTIAL_KEY);
        return (g && g[PARTIAL_KEY]) || {};
      } catch (e) {}
    }
    return { ...partialMem };
  }

  async function openFill(anchor, code, share) {
    if (writing()) return;
    close();
    const el = document.createElement('div');
    el.id = 'bolso-mover-pop';
    document.body.appendChild(el);
    // 2026-11-21: bind to local `p` and bail out if this box was closed or replaced while awaiting.
    const p = { el, anchor, mode: 'fill', code, vars: null, busy: true, error: null };
    pop = p;
    renderFill();
    try {
      if (!fillIds) fillIds = await ShipnityApi.getStockIds();
      if (pop !== p) return;
      const [list, got, suppliers, partials] = await Promise.all([variantBases(code), chrome.storage.local.get('fillShare'), ShipnityApi.supplierList(), loadPartials()]);
      if (pop !== p) return;
      // plan() with BL as source just to look up both sides; qty doesn't matter here.
      const rows = await ShipnityApi.plan(list.map((v) => ({ base: v.base, qty: 1 })), 'bolso', list.seed);
      if (pop !== p) return;
      p.vars = list.map((v, i) => ({ ...v, bl: rows[i].fromSub, bff: rows[i].toSub, total: '', status: null }))
        .map((v) => ({ ...v, bl: v.bl && !v.bl.variants ? v.bl : null, bff: v.bff && !v.bff.variants ? v.bff : null }))
        // BFF-only (from Shipnity's dialog) works without a BL pair.
        .map((v) => ({ ...v, missing: !v.bff ? 'ไม่พบ BFF' : !v.bl && share !== 0 ? 'ไม่พบ BL' : null }))
        .map((v) => {
          const raw = !v.missing && partials[v.base] ? partials[v.base] : null;
          const sp = raw && (Number(raw.bff) > 0 || (raw.blUnknown && Number(raw.bl) > 0)) ? raw : null;
          if (!sp) return v;
          const bl = Number(sp.bl) || 0;
          const bff = Number(sp.bff) || 0;
          return {
            ...v,
            total: String(bl + bff),
            partial: { bl, bff, cost: sp.cost, supplierId: sp.supplierId },
            unknown: !!sp.unknown,
            blUnknown: !!sp.blUnknown,
            opId: sp.opId || null,
            status: sp.blUnknown
              ? 'ไม่ทราบว่าเติม BL +' + bl + ' สำเร็จหรือไม่' + (bff ? ' (ยังไม่ได้เติม BFF +' + bff + ')' : '') + ' — เช็คสต็อกใน Shipnity หรือ เช็กข้อมูล › ประวัติ ก่อน'
              : sp.unknown
                ? (bl > 0 ? 'เติม BL +' + bl + ' แล้ว · ' : '') + 'ไม่ทราบว่าเติม BFF +' + bff + ' สำเร็จหรือไม่ — เช็คสต็อกใน Shipnity หรือ เช็กข้อมูล › ประวัติ ก่อน'
                : 'ค้างจากครั้งก่อน: เติม BL +' + bl + ' แล้ว เหลือ BFF +' + bff + ' (กดอีกครั้งจะเติมเฉพาะ BFF)',
          };
        });
      const first = p.vars.find((v) => !v.missing);
      if (!first) throw new Error(share === 0 ? 'ไม่พบสินค้า ' + code : 'ไม่พบสินค้าคู่ BL/BFF');
      p.suppliers = suppliers;
      const savedVar = p.vars.find((v) => v.partial);
      const savedSup = savedVar && savedVar.partial.supplierId && suppliers.some((s) => String(s.id) === String(savedVar.partial.supplierId))
        ? savedVar.partial.supplierId : null;
      const supplierId = savedSup || (await ShipnityApi.lastSupplierId(first.bl || first.bff)) || (suppliers[0] && suppliers[0].id) || '';
      if (pop !== p) return;
      p.supplierId = supplierId;
      p.cost = savedVar && savedVar.partial.cost != null && savedVar.partial.cost !== ''
        ? String(savedVar.partial.cost)
        : String((first.bl ? M.moveCost(first.bl, first.bff) : first.bff.cost) || '');
      p.share = String(share != null ? share : got.fillShare != null ? got.fillShare : 50);
      p.oneOff = share != null;
      p.manualShare = p.oneOff;
    } catch (e) {
      if (pop !== p) return;
      p.error = String(e.message || e);
    }
    if (pop !== p) return;
    p.busy = false;
    renderFill();
    if (!p.error && !p.oneOff) loadFillSales(p);
  }

  async function loadFillSales(p) {
    let sales = null;
    try {
      if (window.BolsoSales) sales = await BolsoSales.get(false);
    } catch (e) {}
    if (pop !== p) return;
    p.sales = sales || null;
    if (!p.busy) refreshFill();
  }

  function stockIn(sub, side) {
    return M.stockOf(sub, (fillIds || {})[side]).inventory;
  }
  let fillIds = null;
  if (!window.__bolsoNativeEngine && isList()) ShipnityApi.getStockIds().then((ids) => (fillIds = ids)).catch(() => {}); // only where the buttons live

  function fillSold(p, sub) {
    return (p.sales && p.sales[M.salesKey(sub.code)]) || 0;
  }

  function fillSplit(v, p) {
    const frozen = p.frozenSplits && p.frozenSplits.get(v);
    if (frozen) return frozen;
    if (v.split) return v.split;
    if (p.manualShare) return M.splitQty(v.total, p.share);
    return M.balanceQty(v.total, stockIn(v.bl, 'bolso'), stockIn(v.bff, 'official'),
      fillSold(p, v.bl), fillSold(p, v.bff));
  }

  // Once BL went in, only the original BFF amount is left.
  function todoOf(v, p = pop) {
    return v.partial ? { bl: 0, bff: v.partial.bff } : fillSplit(v, p);
  }

  function splitText(v) {
    if (v.partial) return `<span class="bp-split">BL <b>+${v.partial.bl}</b> ✓ แล้ว · BFF <b>+${v.partial.bff}</b> รอเติม</span>`;
    if (v.split) return 'กำหนดจำนวนเอง';
    if (pop.manualShare) return 'แบ่งตามเปอร์เซ็นต์ที่เลือก';
    if (pop.busy) return 'ใช้จำนวนที่ยืนยันแล้ว';
    if (pop.sales === undefined) return 'ใช้สต็อกตอนนี้ · กำลังโหลดขาย 30 วัน';
    if (!pop.sales) return 'โหลดขาย 30 วันไม่ได้ · ใช้สต็อกตอนนี้';
    return `ขาย 30 วัน BL ${esc(fillSold(pop, v.bl))} · BFF ${esc(fillSold(pop, v.bff))}`;
  }

  function fillSplitInputs(v, i) {
    if (v.partial) return '';
    const s = fillSplit(v, pop);
    return `
      ${['bl', 'bff'].map((side) => `<label class="bp-part bp-${side}">${side.toUpperCase()} +
        <input class="bp-in bp-pin" data-part="${side}" data-i="${i}" type="number" min="0" max="${s.bl + s.bff}" step="1" value="${s[side]}" ${pop.busy || !(s.bl + s.bff) ? 'disabled' : ''}>
      </label>`).join('')}`;
  }

  function fillVarHtml(v, i) {
    const label = v.label || (v.bl && v.bl.productName) || '';
    const head = `<div class="bp-name">${esc(v.bl && !v.bl.variants ? v.bl.code : 'BL')} + ${esc(v.bff && !v.bff.variants ? v.bff.code : 'BFF')} ${label ? '<span class="bp-muted">' + esc(label) + '</span>' : ''}</div>`;
    if (v.missing) return `<div class="bp-var bp-bad">${head}<div class="bp-err">${esc(v.missing)}</div></div>`;
    if (v.status === 'done') return `<div class="bp-var bp-done">${head}<div class="bp-ok">✓ เติมแล้ว BL +${v.done.bl} · BFF +${v.done.bff}</div></div>`;
    // Unknown outcome: locked, never re-sent from this box (it may already be in Shipnity).
    if (v.unknown) return `<div class="bp-var bp-bad bp-unknown">${head}<div class="bp-err">⚠ ${esc(v.status)}</div>${v.partial ? `<div class="bp-line"><span class="bp-muted">เช็ก/เติม BFF เองแล้ว?</span><button type="button" class="bp-max" data-act="clearpartial" data-i="${i}" ${pop.busy ? 'disabled' : ''}>ล้างค้าง</button></div>` : ''}</div>`;
    return `<div class="bp-var">${head}
      <div class="bp-muted">มีอยู่ BL ${v.bl ? stockIn(v.bl, 'bolso') : '–'} · BFF ${stockIn(v.bff, 'official')}</div>
      ${v.partial ? '' : `<div class="bp-quantities">
        <label>รับเข้า<input class="bp-in bp-pin" data-q="${i}" type="number" min="0" step="1" placeholder="รวม" value="${esc(v.total)}" ${pop.busy ? 'disabled' : ''}></label>
        ${fillSplitInputs(v, i)}
      </div>`}
      <div class="bp-line bp-muted" data-split="${i}">${splitText(v)}</div>
      ${v.partial ? `<div class="bp-line"><span class="bp-muted">ถ้าเติม BFF เองไปแล้ว:</span><button type="button" class="bp-max" data-act="clearpartial" data-i="${i}" ${pop.busy ? 'disabled' : ''}>ล้างค้าง</button></div>` : ''}
      ${v.status ? '<div class="bp-err">✗ ' + esc(v.status) + '</div>' : ''}
    </div>`;
  }

  function fillTotals() {
    return (pop.vars || []).filter((v) => !v.missing && v.status !== 'done' && !v.unknown)
      .reduce((n, v) => { const s = todoOf(v); return { bl: n.bl + s.bl, bff: n.bff + s.bff }; }, { bl: 0, bff: 0 });
  }

  function fillReady() {
    const t = fillTotals();
    return t.bl + t.bff > 0 && Number(pop.cost) >= 0 && pop.cost !== '' && pop.supplierId;
  }

  function goText() {
    const t = fillTotals();
    return pop.busy ? 'กำลังเติม…' : 'เติม ' + (t.bl + t.bff) + ' ชิ้น (BL ' + t.bl + ' · BFF ' + t.bff + ')';
  }

  function renderFill() {
    if (!pop) return;
    const vs = pop.vars || [];
    // A journal verdict for another row can rebuild the form while staff are typing.
    const active = document.activeElement;
    const editing = !pop.busy && active && active.closest?.('#bolso-mover-pop') === pop.el;
    const list = editing && pop.el.querySelector('.bp-list');
    const scrollTop = list && list.scrollTop;
    let body = '';
    if (pop.error && !vs.length) body = '<div class="bp-err bp-pad">' + esc(pop.error) + '</div>';
    else if (!vs.length) body = '<div class="bp-muted bp-pad">กำลังดึงข้อมูล…</div>';
    else {
      const allDone = vs.some((v) => v.status === 'done') && vs.every((v) => v.missing || v.status === 'done' || (!Number(v.total) && !v.partial && !v.unknown));
      const share = Number(pop.share);
      body = `<div class="bp-form bp-fill">
          <label>ผู้จัดจำหน่าย<select class="bp-in" data-f="supplierId" ${pop.busy ? 'disabled' : ''}>${pop.suppliers.map((s) =>
            `<option value="${esc(s.id)}" ${String(s.id) === String(pop.supplierId) ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>
          <label>ต้นทุนต่อชิ้น (฿)<input class="bp-in" data-f="cost" type="number" min="0" step="any" value="${esc(pop.cost)}" ${pop.busy ? 'disabled' : ''}></label>
          ${pop.oneOff ? '' : `<div class="bp-seg" role="group" aria-label="วิธีแบ่งสต็อก">
            <button class="bp-segbtn" data-act="auto-fill" aria-pressed="${!pop.manualShare}" ${pop.busy ? 'disabled' : ''}>แนะนำรายตัวเลือก</button>
            <button class="bp-segbtn" data-act="manual-fill" aria-pressed="${pop.manualShare}" ${pop.busy ? 'disabled' : ''}>กำหนดเปอร์เซ็นต์</button>
          </div>`}
          <div class="bp-ratio" ${pop.manualShare ? '' : 'hidden'}>
            <div class="bp-share"><span>BL <b data-sv="bl">${share}%</b></span><span>BFF <b data-sv="bff">${100 - share}%</b></span></div>
            <input class="bp-range" aria-label="เปอร์เซ็นต์ BL" data-f="share" type="range" min="0" max="100" step="5" value="${share}" ${pop.busy ? 'disabled' : ''}>
            <div class="bp-presets">${[[50, '50/50'], [70, '70/30'], [30, '30/70'], [100, 'BL หมด'], [0, 'BFF หมด']].map(([v, t]) =>
              `<button data-act="share" data-v="${v}" ${pop.busy ? 'disabled' : ''}>${t}</button>`).join('')}</div>
          </div>
        </div>
        <div class="bp-list">${vs.map(fillVarHtml).join('')}</div>
        ${pop.error ? '<div class="bp-err bp-pad">✗ ' + esc(pop.error) + '</div>' : ''}
        <div class="bp-foot">${allDone
          ? '<button class="bp-go" disabled>✓ เสร็จ กำลังรีเฟรช…</button>'
          : `<button class="bp-go" data-act="fillgo" ${pop.busy || !fillReady() ? 'disabled' : ''}>${goText()}</button>`}</div>`;
    }
    pop.el.innerHTML = `<div class="bp-head" id="bm-mover-title"><b>${pop.oneOff ? 'เติมสต็อก BFF' : 'เติมทั้งคู่'}</b><button class="bp-x" aria-label="ปิด" data-act="close">×</button></div>${body}`;
    if (editing) {
      const { q, part, i, f } = active.dataset;
      const selector = q != null ? `[data-q="${q}"]` : part ? `[data-part="${part}"][data-i="${i}"]` : f ? `[data-f="${f}"]` : null;
      const next = selector && pop.el.querySelector(selector);
      if (next && !next.disabled) {
        if (list) pop.el.querySelector('.bp-list').scrollTop = scrollTop;
        next.focus({ preventScroll: true });
      }
    }
    place();
  }

  // Update in place so typing keeps its focus, including when the sales request settles.
  function refreshFill(activeInput) {
    pop.vars.forEach((v, i) => {
      const el = pop.el.querySelector('[data-split="' + i + '"]');
      if (!el) return;
      el.innerHTML = splitText(v);
      if (v.partial) return;
      const s = fillSplit(v, pop);
      for (const side of ['bl', 'bff']) {
        const input = pop.el.querySelector('[data-part="' + side + '"][data-i="' + i + '"]');
        if (!input) continue;
        input.max = s.bl + s.bff;
        input.disabled = !(s.bl + s.bff);
        if (input !== activeInput) input.value = s[side];
      }
    });
    const ratio = pop.el.querySelector('.bp-ratio');
    if (ratio) ratio.hidden = !pop.manualShare;
    for (const button of pop.el.querySelectorAll('.bp-fill .bp-segbtn')) {
      button.setAttribute('aria-pressed', String((button.dataset.act === 'manual-fill') === pop.manualShare));
    }
    const bl = pop.el.querySelector('[data-sv="bl"]');
    const bff = pop.el.querySelector('[data-sv="bff"]');
    if (bl) bl.textContent = Number(pop.share) + '%';
    if (bff) bff.textContent = 100 - Number(pop.share) + '%';
    const range = pop.el.querySelector('[data-f="share"]');
    if (range && range.value !== String(pop.share)) range.value = pop.share;
    const go = pop.el.querySelector('[data-act="fillgo"]');
    if (go) { go.disabled = !fillReady(); go.textContent = goText(); }
  }

  async function fillGo() {
    if (!fillReady()) return;
    if (!(Number(pop.cost) > 0) && !confirm('ต้นทุนเป็น 0 — รายงานกำไรจะเพี้ยน\nเติมต่อด้วยต้นทุน 0 ใช่ไหม?')) return;
    const p = pop;
    // Snapshot every variant before the first write; sales may load while a request is in flight.
    const fills = p.vars.filter((v) => !v.missing && v.status !== 'done' && !v.unknown)
      .map((v) => {
        const todo = todoOf(v, p);
        return { v, s: todo, full: v.partial || todo };
      });
    p.frozenSplits = new Map(fills.map(({ v, s }) => [v, s]));
    p.busy = true;
    p.error = null;
    renderFill();
    const cost = Number(p.cost);
    let halted = false;
    for (const { v, s, full } of fills) {
      if (halted && (s.bl || s.bff)) { v.status = 'ยังไม่ได้เติม — หยุดเพราะรายการก่อนหน้าไม่ทราบผล'; continue; }
      if (!s.bl && !s.bff) continue;
      const note = 'เติมสต็อก BL +' + full.bl + ' / BFF +' + full.bff + ' ชิ้น';
      if (s.bl && !v.bl) { v.status = 'ไม่มี BL คู่ — ใช้ "BFF หมด"'; if (pop === p) renderFill(); continue; }
      v.status = null;
      try {
        if (s.bl) {
          await ShipnityApi.addStock(v.bl, 'bolso', s.bl, cost, p.supplierId, note);
          if (s.bff) {
            v.partial = { bl: s.bl, bff: s.bff, cost, supplierId: p.supplierId }; // BL is in; remember before trying BFF
            await savePartial(v.base, { ...v.partial, at: Date.now() });
          }
        }
        if (s.bff) await ShipnityApi.addStock(v.bff, 'official', s.bff, cost, p.supplierId, note);
        const hadPartial = !!v.partial;
        v.status = 'done';
        v.done = full;
        v.partial = null;
        if (hadPartial) await savePartial(v.base, null);
      } catch (e) {
        if (e.unknownOutcome) {
          // The add may already be in Shipnity (answer lost / 5xx): pressing again could add it twice.
          // Lock this variant and stop the rest; the owner checks the stock in Shipnity first.
          const wasBl = !v.partial && s.bl > 0;
          const side = v.partial ? 'BFF +' + v.partial.bff : s.bl ? 'BL +' + s.bl : 'BFF +' + s.bff;
          const prefix = v.partial ? 'เติม BL +' + v.partial.bl + ' แล้ว · ' : '';
          v.unknown = true;
          v.opId = e.op && e.op.id;
          if (wasBl) {
            v.blUnknown = true;
            v.partial = { bl: s.bl, bff: s.bff, cost, supplierId: p.supplierId };
            await savePartial(v.base, { ...v.partial, unknown: true, blUnknown: true, opId: v.opId || null, at: Date.now() });
          } else if (v.partial || s.bff > 0) {
            if (!v.partial) v.partial = { bl: 0, bff: s.bff, cost, supplierId: p.supplierId };
            await savePartial(v.base, { ...v.partial, unknown: true, opId: v.opId || null, at: Date.now() });
          }
          v.status = prefix + 'ไม่ทราบว่าเติม ' + side + ' สำเร็จหรือไม่ (' + String(e.message || e)
            + ') — ไม่ได้ลองใหม่' + (v.opId ? ' — ระบบกำลังเช็กผลให้…' : ' เช็คสต็อกใน Shipnity ก่อน แล้วค่อยเติมส่วนที่ขาดเอง');
          halted = true;
        } else {
          v.status = (v.partial ? 'เติม BL +' + v.partial.bl + ' แล้ว แต่ BFF ไม่สำเร็จ (กดอีกครั้งจะเติมเฉพาะ BFF): ' : '') + String(e.message || e);
        }
      }
      if (pop === p) renderFill();
    }
    if (p.manualShare && !p.oneOff) chrome.storage.local.set({ fillShare: Number(p.share) });
    p.frozenSplits = null;
    p.busy = false;
    if (pop === p) renderFill();
    const tried = p.vars.filter((v) => v.status);
    if (tried.length && tried.every((v) => v.status === 'done')) reloadSoon(p);
  }

  function setFillShare(share) {
    pop.manualShare = share != null;
    if (pop.manualShare) pop.share = share;
    pop.vars.forEach((v) => { v.split = null; });
    refreshFill();
  }

  document.addEventListener('input', (ev) => {
    if (!pop || pop.mode !== 'fill' || pop.busy || !ev.target.closest) return;
    const f = ev.target.closest('#bolso-mover-pop [data-f]');
    const q = ev.target.closest('#bolso-mover-pop [data-q]');
    const part = ev.target.closest('#bolso-mover-pop [data-part]');
    if (f && f.dataset.f === 'share') return setFillShare(f.value);
    if (f) pop[f.dataset.f] = f.value;
    else if (q) {
      const v = pop.vars[q.dataset.q];
      if (!v || v.partial || v.unknown || v.status === 'done') return;
      v.total = q.value;
      v.split = null;
    } else if (part) {
      const v = pop.vars[part.dataset.i];
      if (!v || v.missing || v.partial || v.unknown || v.status === 'done') return;
      const s = fillSplit(v, pop);
      const total = s.bl + s.bff;
      const qty = Math.min(total, Math.max(0, Math.floor(Number(part.value) || 0)));
      v.split = part.dataset.part === 'bl' ? { bl: qty, bff: total - qty } : { bl: total - qty, bff: qty };
      if (part.value !== '' && Number(part.value) !== qty) part.value = qty;
    } else return;
    pop.edited = true;
    refreshFill(part);
  });
  document.addEventListener('change', (ev) => {
    const f = pop && pop.mode === 'fill' && ev.target.closest && ev.target.closest('#bolso-mover-pop select[data-f]');
    if (f && !pop.busy) { pop[f.dataset.f] = f.value; refreshFill(); }
    const part = pop && pop.mode === 'fill' && !pop.busy && ev.target.closest && ev.target.closest('#bolso-mover-pop [data-part]');
    if (part) refreshFill();
  });

  // ---- create BFF from a BL row ----
  async function openCreate(anchor, code) {
    if (writing()) return;
    close();
    const el = document.createElement('div');
    el.id = 'bolso-mover-pop';
    document.body.appendChild(el);
    // 2026-11-21: bind to local `p` and bail out if this box was closed or replaced while awaiting.
    const p = { el, anchor, mode: 'create', code, bl: null, busy: true, error: null, created: null };
    pop = p;
    renderCreate();
    try {
      const [bl, got] = await Promise.all([ShipnityApi.getProduct(code), chrome.storage.local.get(['bffMult', 'bffPics'])]);
      if (pop !== p) return;
      if (!bl) throw new Error('ไม่พบรหัส ' + code);
      p.bl = bl;
      p.name = 'BOLSO ' + bl.name.replace(/^BOLSO\s+/i, '');
      p.mult = String(got.bffMult || 1.45);
      p.prices = {}; // BL variant code -> price typed by hand (kept when the multiplier changes)
      p.vars = M.blVariants(bl);
      p.withPics = got.bffPics !== false;
      // BL stock per variant, so some can be moved to the new BFF right after it's made.
      if (!fillIds) fillIds = await ShipnityApi.getStockIds();
      if (pop !== p) return;
      p.moveQty = {}; // BL variant code -> units to move after creating
      p.blAvail = {};
      for (const v of p.vars) {
        const src = (bl.subproducts || []).find((x) => x.code === v.code) || (bl.subproducts || [])[0];
        const st = src && (src.productStocks || []).find((x) => String(x.stockId) === String(fillIds.bolso));
        p.blAvail[v.code] = st ? Number(st.available) || 0 : 0;
      }
    } catch (e) {
      if (pop !== p) return;
      p.error = String(e.message || e);
    }
    if (pop !== p) return;
    p.busy = false;
    renderCreate();
  }

  // Price per variant: typed by hand, else BL price x multiplier. '' when neither is usable.
  function priceOf(v) {
    if (pop.prices[v.code] != null) return pop.prices[v.code];
    const m = Number(pop.mult);
    return pop.mult !== '' && m > 0 ? String(M.bffPrice(v.price, m)) : '';
  }

  function createInput() {
    if (!pop.name.trim()) return null;
    const prices = {};
    for (const v of pop.vars) {
      const p = Number(priceOf(v));
      if (priceOf(v) === '' || !(p > 0)) return null;
      prices[v.code] = p;
    }
    return M.bffFromBl(pop.bl, pop.name, prices);
  }

  // BL pictures to copy, as paths under the create input: main picture, extra pictures, and
  // variant pictures (same order as input.subproducts, which follows pop.vars).
  function blPictures(p) {
    const cur = p || pop;
    const bl = cur.bl;
    const pics = [];
    if (bl.pictureUrl) pics.push({ path: 'picture', url: bl.pictureUrl });
    (bl.productImages || []).filter((im) => im.pictureUrl).forEach((im, i) => pics.push({ path: 'productImages.' + i + '.picture', url: im.pictureUrl }));
    if (cur.vars.length > 1 || cur.vars[0].code !== bl.code) {
      cur.vars.forEach((v, i) => {
        const src = bl.subproducts.find((x) => x.code === v.code);
        if (src && src.pictureUrl) pics.push({ path: 'subproducts.' + i + '.picture', url: src.pictureUrl });
      });
    }
    return pics;
  }

  function previewHtml() {
    return pop.vars.map((v) => {
      const bff = String(v.code).replace(/^BL/i, 'BFF');
      return `<div class="bp-prow"><span><b>${esc(bff)}</b> <span class="bp-muted">${esc(v.name)}</span></span>
        <span class="bp-muted">${v.price} →
          <input class="bp-in bp-pin ${pop.prices[v.code] != null ? 'bp-manual' : ''}" data-p="${esc(v.code)}" type="number" min="0" step="1" value="${esc(priceOf(v))}" ${pop.busy ? 'disabled' : ''}></span></div>
        ${pop.blAvail[v.code] > 0 ? `<div class="bp-prow bp-movein"><span class="bp-muted">ย้ายของจาก BL ไปด้วย (BL มี ${pop.blAvail[v.code]})</span>
          <input class="bp-in bp-pin bp-mq" data-m="${esc(v.code)}" type="number" min="0" max="${pop.blAvail[v.code]}" step="1" placeholder="0" value="${esc(pop.moveQty[v.code] || '')}" ${pop.busy ? 'disabled' : ''}></div>` : ''}`;
    }).join('') + (createInput() ? '' : '<div class="bp-muted bp-hint">ใส่ชื่อและราคาให้ครบก่อน</div>');
  }

  // After typing: refresh the other price boxes (not the one being typed in) and the button.
  function refreshPrices(except) {
    for (const el of pop.el.querySelectorAll('[data-p]')) {
      if (el === except) continue;
      const v = pop.vars.find((x) => x.code === el.dataset.p);
      el.value = priceOf(v);
      el.classList.toggle('bp-manual', pop.prices[v.code] != null);
    }
    const hint = pop.el.querySelector('.bp-hint');
    if (hint) hint.style.display = createInput() ? 'none' : '';
    const go = pop.el.querySelector('[data-act="create"]');
    if (go) { go.disabled = !createInput(); go.textContent = createLabel(); }
  }

  function createLabel() {
    if (pop.busy) return 'กำลังสร้าง…';
    const units = Object.values(pop.moveQty || {}).reduce((n, q) => n + (q || 0), 0);
    return 'สร้าง ' + String(pop.code).replace(/^BL/i, 'BFF') + (units ? ' + ย้าย ' + units + ' ชิ้น' : '');
  }

  function renderCreate() {
    if (!pop) return;
    const bl = pop.bl;
    let body = '';
    if (pop.error && !bl) body = '<div class="bp-err bp-pad">' + esc(pop.error) + '</div>';
    else if (!bl) body = '<div class="bp-muted bp-pad">กำลังดึงข้อมูล…</div>';
    else if (pop.created) {
      const moved = pop.moved || [];
      const units = moved.filter((m) => m.ok).reduce((n, m) => n + m.qty, 0);
      body = `<div class="bp-pad"><div class="bp-ok">✓ สร้าง ${esc(pop.created.code)} แล้ว${units ? ' และย้ายของจาก BL มา ' + units + ' ชิ้น' : moved.length ? '' : ' (สต็อก 0)'}</div>
        ${pop.linkOk ? '<div class="bp-muted">✓ เพิ่มเข้าคลัง BOLSO OFFICIAL + bolso แล้ว</div>' : ''}
        ${pop.linkError ? '<div class="bp-err">✗ ' + esc(pop.linkError) + ' — เพิ่มเองที่ ตั้งค่า › คลังสินค้า</div>' : ''}
        ${pop.busy ? '<div class="bp-muted">กำลังย้ายของ…</div>' : ''}
        ${moved.filter((m) => !m.ok).map((m) => m.unknown
          ? '<div class="bp-err">⚠ ย้าย ' + esc(m.code) + ' ' + m.qty + ' ชิ้น <b>ไม่ทราบผล</b> (อาจย้ายแล้ว): ' + esc(m.error) + '</div>'
          : '<div class="bp-err">✗ ย้าย ' + esc(m.code) + ' ' + m.qty + ' ชิ้นไม่สำเร็จ: ' + esc(m.error) + '</div>').join('')}</div>
        <div class="bp-foot"><button class="bp-go" data-act="tomove" ${pop.busy ? 'disabled' : ''}>ย้ายสต็อกไป ${esc(pop.created.code)}</button>
        <button class="bp-link" data-act="finish" ${pop.busy ? 'disabled' : ''}>ปิดและรีเฟรชหน้า</button></div>`;
    } else {
      body = `<div class="bp-form">
          <label>ชื่อสินค้า BFF<input class="bp-in" data-f="name" value="${esc(pop.name)}" ${pop.busy ? 'disabled' : ''}></label>
          <label>ราคา BFF = ราคา BL ×<input class="bp-in" data-f="mult" type="number" min="0" step="0.05" value="${esc(pop.mult)}" ${pop.busy ? 'disabled' : ''}></label>
          <div class="bp-muted">BL: ${esc(bl.name)} · ${bl.price} บาท · แก้ราคาแต่ละตัวได้ในช่องด้านล่าง</div>
          ${blPictures().length
            ? `<label class="bp-check"><input type="checkbox" data-f="withPics" ${pop.withPics ? 'checked' : ''} ${pop.busy ? 'disabled' : ''}>
                เอารูปจาก BL มาด้วย (${blPictures().length} รูป)</label>`
            : '<div class="bp-muted">BL ไม่มีรูป</div>'}
        </div>
        <div class="bp-list bp-preview">${previewHtml()}</div>
        ${pop.error ? '<div class="bp-err bp-pad">✗ ' + esc(pop.error) + '</div>' : ''}
        <div class="bp-foot"><button class="bp-go" data-act="create" ${pop.busy || !createInput() ? 'disabled' : ''}>${esc(createLabel())}</button></div>`;
    }
    redraw(pop.el, `<div class="bp-head" id="bm-mover-title"><b>สร้างสินค้า BFF จาก ${esc(pop.code)}</b><button class="bp-x" aria-label="ปิด" data-act="close">×</button></div>${body}`);
    place();
  }

  async function create() {
    const input = createInput();
    if (!input) return;
    pop.busy = true;
    pop.error = null;
    renderCreate();
    const p = pop;
    try {
      // Re-check right before creating so a double click or another tab can't make a duplicate.
      if (await ShipnityApi.getProduct(input.code)) throw new Error(input.code + ' มีอยู่แล้ว');
      p.created = await ShipnityApi.createProduct(input, p.withPics ? blPictures(p) : []);
      // A new product is in no warehouse yet: add it to BOLSO OFFICIAL and bolso, like the
      // existing BFF products (what Settings > คลังสินค้า > เพิ่มสินค้าในคลัง does).
      try {
        if (!fillIds) fillIds = await ShipnityApi.getStockIds();
        for (const side of ['official', 'bolso']) await ShipnityApi.linkStock(p.created.id, fillIds[side]);
        p.linkOk = true;
      } catch (e) {
        p.linkError = String(e.message || e);
      }
      chrome.storage.local.set({ bffMult: Number(p.mult), bffPics: !!p.withPics });
      paired.set(p.code, true);
      remember(p.code, true);
      addButtons();
    } catch (e) {
      p.error = String(e.message || e);
    }
    // Then move the units asked for, variant by variant (same FIFO move as the ย้าย button).
    if (p.created) {
      p.moved = [];
      if (pop === p) renderCreate();
      // One shared, tested routine (ShipnityApi.moveMany): after a move with an UNKNOWN outcome the rest are not moved.
      const items = p.vars
        .filter((v) => p.moveQty[v.code])
        .map((v) => ({ base: M.baseCode(v.code), qty: p.moveQty[v.code], code: String(v.code).replace(/^BL/i, 'BFF') }));
      await ShipnityApi.moveMany(items, (line) => {
        p.moved.push(line);
        if (pop === p) renderCreate();
      });
    }
    p.busy = false;
    if (pop === p) renderCreate();
  }

  // Typing never re-renders the form, so the box being typed in keeps focus.
  document.addEventListener('input', (ev) => {
    if (!pop || pop.mode !== 'create' || !ev.target.closest) return;
    const f = ev.target.closest('#bolso-mover-pop [data-f]');
    const p = ev.target.closest('#bolso-mover-pop [data-p]');
    const m = ev.target.closest('#bolso-mover-pop [data-m]');
    if (m || f || p) pop.edited = true;
    if (m) {
      pop.moveQty[m.dataset.m] = Math.max(0, Math.min(pop.blAvail[m.dataset.m] || 0, Math.floor(Number(m.value) || 0)));
      refreshPrices(ev.target);
      return;
    }
    if (f) pop[f.dataset.f] = f.type === 'checkbox' ? f.checked : f.value;
    else if (p) {
      // Clearing a box goes back to the multiplier price.
      if (p.value === '') delete pop.prices[p.dataset.p];
      else pop.prices[p.dataset.p] = p.value;
    } else return;
    refreshPrices(ev.target);
  });

  // ---- ลดสต็อก ("ลดสต็อก" row button on Chrome + Android app via BolsoMoverUI.openReduce) ----
  // Pick side (BL bolso / BFF official) and variant, 1..available, then one REMOVE (ShipnityApi.reduceStock).
  function availIn(s, stockId) {
    return (s.productStocks || []).filter((x) => String(x.stockId) === String(stockId)).reduce((n, x) => n + (Number(x.available) || 0), 0);
  }
  async function openReduce(anchor, code) {
    if (writing()) return;
    close();
    code = String(code || '').toUpperCase();
    const el = document.createElement('div');
    el.id = 'bolso-mover-pop';
    document.body.appendChild(el);
    const p = { el, anchor, mode: 'reduce', code, base: M.baseCode(code), side: code.startsWith('BFF') ? 'official' : 'bolso', sides: null, pick: {}, qty: 1, busy: true, error: null };
    pop = p;
    renderReduce();
    try {
      if (!p.base) throw new Error('ไม่รู้จักรหัส ' + code);
      const [ids, bl, bff] = await Promise.all([ShipnityApi.getStockIds(), ShipnityApi.findSub('BL', p.base, false, p.side !== 'bolso'), ShipnityApi.findSub('BFF', p.base, false, p.side !== 'official' || code.replace(/^(BL|BFF)0*(\d+)$/, '$2') !== p.base)]);
      if (pop !== p) return;
      const listOf = (sub, side) => {
        if (!sub) return null;
        const prefix = M.SIDES[side].prefix;
        const raw = sub.rawProduct;
        const subs = sub.variants && raw ? raw.subproducts : null;
        if (!subs) return [{ base: M.baseCode(sub.code) || p.base, code: sub.code, label: '', avail: M.stockOf(sub, ids[side]).available }];
        return subs.filter((s) => M.sameSide(prefix, s.code) && M.baseCode(s.code))
          .map((s) => ({ base: M.baseCode(s.code), code: s.code, label: s.name || '', avail: availIn(s, ids[side]) }));
      };
      p.name = (bl && bl.productName) || (bff && bff.productName) || '';
      p.sides = { bolso: listOf(bl, 'bolso'), official: listOf(bff, 'official') };
      // This BFF product's variants have twins in separate BL products.
      if (bff && bff.variants && bff.rawProduct && bff.rawProduct.subproducts.some((s) =>
        M.PAIR_ALIASES[String(s.code).toUpperCase().replace(/^(BL|BFF)0*(\d+)$/, '$1$2')])) {
        const twins = await Promise.all(p.sides.official.map((v) => ShipnityApi.findSub('BL', v.base, false, true)));
        if (pop !== p) return;
        const options = twins.flatMap((sub) => listOf(sub, 'bolso') || []);
        p.sides.bolso = options.length ? options : null;
      }
      if (!p.sides.bolso && !p.sides.official) throw new Error('ไม่พบสินค้า ' + code);
      if (!p.sides[p.side]) p.side = p.sides.bolso ? 'bolso' : 'official';
      for (const s of ['bolso', 'official']) {
        const list = p.sides[s] || [];
        const i = list.findIndex((v) => v.avail > 0);
        p.pick[s] = i < 0 ? 0 : i;
      }
    } catch (e) {
      if (pop !== p) return;
      p.error = String(e.message || e);
    }
    if (pop !== p) return;
    p.busy = false;
    renderReduce();
  }

  function reduceVar(p) {
    const list = (p.sides && p.sides[p.side]) || [];
    return list[p.pick[p.side]] || null;
  }

  function renderReduce() {
    if (!pop || pop.mode !== 'reduce') return;
    const p = pop;
    const v = reduceVar(p);
    const max = v ? v.avail : 0;
    p.qty = Math.max(1, Math.min(p.qty, Math.max(1, max)));
    let body = '';
    if (!p.sides && p.error) body = '<div class="bp-err bp-pad">' + esc(p.error) + '</div>';
    else if (!p.sides) body = '<div class="bp-muted bp-pad">กำลังดึงข้อมูล…</div>';
    else if (p.done) body = `<div class="bp-pad"><div class="bp-ok">✓ ลด ${esc(p.done.code)} ${p.done.qty} ชิ้นแล้ว</div></div><div class="bp-foot"><button class="bp-go" disabled>✓ เสร็จ กำลังรีเฟรช…</button></div>`;
    else {
      const lock = p.busy || p.unknown;
      const seg = ['bolso', 'official'].map((s) => `<button type="button" class="bp-segbtn${p.side === s ? ' is-on' : ''}" data-act="rside" data-v="${s}" ${lock || !p.sides[s] ? 'disabled' : ''}>${s === 'bolso' ? 'ร้าน · BL' : 'Shopee · BFF'}${p.sides[s] ? '' : ' (ไม่มี)'}</button>`).join('');
      const list = p.sides[p.side] || [];
      const opts = list.length > 1 ? `<div class="bp-rlabel">แบบ</div><div class="bp-opts">${list.map((x, i) => `<button type="button" class="bp-opt${i === p.pick[p.side] ? ' is-on' : ''}" data-act="rvar" data-i="${i}" ${lock || x.avail <= 0 ? 'disabled' : ''}>
          <span class="bp-radio"></span><span class="bp-optname">${esc(x.label || x.code)}</span><span class="${x.avail <= 0 ? 'bp-err' : 'bp-muted'}">${x.avail <= 0 ? 'หมด' : 'มี ' + x.avail}</span></button>`).join('')}</div>` : '';
      body = `<div class="bp-form">
          <div class="bp-rlabel">ลดจากฝั่ง</div><div class="bp-seg">${seg}</div>
          ${opts}
          ${v ? `<div class="bp-line bp-rqty"><div><div class="bp-rlabel">${esc(v.code)}${list.length > 1 ? '' : ''}</div>
              <div class="bp-muted">${max > 0 ? 'มี ' + max + ' → เหลือ <b>' + (max - p.qty) + '</b>' : 'ไม่มีของฝั่งนี้'}</div></div>
            <span class="bp-step bp-rstep">
              <button type="button" data-act="rdec" aria-label="ลดจำนวน" ${lock || max <= 0 || p.qty <= 1 ? 'disabled' : ''}>−</button>
              <b>${max > 0 ? p.qty : 0}</b>
              <button type="button" data-act="rinc" aria-label="เพิ่มจำนวน" ${lock || max <= 0 || p.qty >= max ? 'disabled' : ''}>+</button>
            </span></div>` : ''}
          ${p.status ? '<div class="bp-err">' + (p.unknown ? '⚠ ' : '✗ ') + esc(p.status) + '</div>' : ''}
          ${p.error ? '<div class="bp-err">✗ ' + esc(p.error) + '</div>' : ''}
        </div>
        <div class="bp-foot">${p.unknown ? '' : `<button class="bp-go bp-danger" data-act="reducego" ${lock || !v || max <= 0 ? 'disabled' : ''}>${p.busy ? 'กำลังลด…' : 'ยืนยันลด ' + (max > 0 ? p.qty : 0) + ' ชิ้น'}</button>`}</div>`;
    }
    redraw(p.el, `<div class="bp-head" id="bm-mover-title"><div class="bp-rhead"><b>ลดสต็อก</b><span class="bp-muted">${esc(p.name ? p.name + ' · ' + p.base : p.code)}</span></div><button class="bp-x" aria-label="ปิด" data-act="close">×</button></div>${body}`);
    place();
  }

  async function reduceGo() {
    const p = pop;
    const v = reduceVar(p);
    if (!v || p.busy || p.unknown || !(v.avail > 0)) return;
    const qty = p.qty;
    p.busy = true;
    p.status = null;
    p.error = null;
    renderReduce();
    try {
      await ShipnityApi.reduceStock(p.side, v.base, qty);
      p.done = { code: v.code, qty };
      p.edited = false;
      p.busy = false;
      if (pop === p) renderReduce();
      reloadSoon(p);
      return;
    } catch (e) {
      // Unknown outcome: maybe already reduced. Lock the box (no second press) and point to the 📜 journal.
      if (e && e.unknownOutcome) { p.unknown = true; p.opId = e.op && e.op.id; }
      p.status = String((e && e.message) || e);
    }
    p.busy = false;
    if (pop === p) renderReduce();
  }

  function close() {
    const p = pop;
    pop = null;
    if (!p) return;
    const restore = p.el.contains?.(document.activeElement);
    p.el.remove();
    if (restore && p.anchor?.isConnected) p.anchor.focus?.({ preventScroll: true });
  }

  // A box whose write (move / fill / create / reduce) is in flight is never replaced by another box: its
  // outcome — above all "ไม่ทราบผล" — would be shown in a detached box and staff would do it again.
  function writing() { return !!(pop && pop.writing); }
  async function guardWrite(fn) {
    const p = pop;
    if (!p || p.writing) return;
    p.writing = true;
    try { await fn(); } finally { p.writing = false; }
  }

  // Replace the box's markup; if a control inside it had focus, put focus back on the same control.
  function redraw(el, html) {
    const active = document.activeElement;
    const key = active && el.contains?.(active) && active.dataset ? { ...active.dataset } : null;
    el.innerHTML = html;
    if (!key || !Object.keys(key).length) return;
    const same = [...el.querySelectorAll('button, input, select')].find((node) => {
      const d = node.dataset || {};
      const keys = Object.keys(key);
      return Object.keys(d).length === keys.length && keys.every((k) => d[k] === key[k]);
    });
    if (same && !same.disabled) same.focus({ preventScroll: true });
  }

  function place() {
    const w = Math.min(428, window.innerWidth - 16);
    pop.el.style.width = w + 'px';
    pop.el.setAttribute?.('role', 'dialog');
    pop.el.setAttribute?.('aria-labelledby', 'bm-mover-title');
    if (!pop.focusedHead) {
      if (document.activeElement && (document.activeElement === document.body || document.activeElement === pop.anchor)) {
        pop.el.querySelector('.bp-x')?.focus?.({ preventScroll: true });
      }
      pop.focusedHead = true;
    }
    // No anchor (or it was re-drawn away by Shipnity's table): centre the box instead of failing,
    // which would leave it stuck on "กำลังดึงข้อมูล…".
    if (!pop.anchor || !pop.anchor.isConnected) {
      const h0 = pop.el.offsetHeight;
      Object.assign(pop.el.style, { left: Math.max(8, (window.innerWidth - w) / 2) + 'px', top: Math.max(8, (window.innerHeight - h0) / 3) + 'px', width: w + 'px' });
      return;
    }
    const r = pop.anchor.getBoundingClientRect();
    const left = Math.max(8, Math.min(window.innerWidth - w - 8, r.right - w));
    const below = r.bottom + 6;
    const h = pop.el.offsetHeight;
    const top = below + h > window.innerHeight - 8 ? Math.max(8, r.top - h - 6) : below;
    Object.assign(pop.el.style, { left: left + 'px', top: top + 'px', width: w + 'px' });
  }

  function variantHtml(v, i) {
    const r = v.row;
    const label = v.label || (r.fromSub && r.fromSub.productName) || '';
    const head = `<div class="bp-name">${esc(r.fromCode)} → ${esc(r.toCode)} ${label ? '<span class="bp-muted">' + esc(label) + '</span>' : ''}</div>`;
    if (v.status === 'done') return `<div class="bp-var bp-done">${head}<div class="bp-ok">✓ ย้ายแล้ว ${v.moved} ชิ้น</div></div>`;
    // Unknown outcome: locked, never re-sent from this box (part of it may already be in Shipnity).
    if (v.unknown) return `<div class="bp-var bp-bad bp-unknown">${head}<div class="bp-err">⚠ ${esc(v.status)}</div></div>`;
    const bad = r.error && !/ของไม่พอ/.test(r.error) ? r.error : r.fromBefore <= 0 ? 'ไม่มีของฝั่งนี้' : null;
    if (bad) return `<div class="bp-var bp-bad">${head}<div class="bp-err">${esc(bad)}</div></div>`;
    const max = r.fromBefore;
    return `<div class="bp-var">${head}
      <div class="bp-line">
        <span class="bp-muted">เหลือ ${max} · อีกฝั่ง ${r.toBefore}${v.qty ? ' → <b>' + (r.toBefore + v.qty) + '</b>' : ''}</span>
        <span class="bp-step">
          <button data-act="dec" data-i="${i}" aria-label="ลดจำนวน" ${pop.busy || v.qty <= 0 ? 'disabled' : ''}>−</button>
          <b>${v.qty}</b>
          <button data-act="inc" data-i="${i}" aria-label="เพิ่มจำนวน" ${pop.busy || v.qty >= max ? 'disabled' : ''}>+</button>
          <button class="bp-max" data-act="max" data-i="${i}" ${pop.busy || v.qty >= max ? 'disabled' : ''}>ทั้งหมด</button>
        </span>
      </div>
      ${v.sold != null ? `<div class="bp-line bp-sales"><span class="bp-muted">${esc(r.toCode)} ขาย ${v.sold}/30 วัน · แนะนำย้าย <b>${v.rec}</b></span>
        ${v.rec > 0 && v.rec !== v.qty ? `<button class="bp-max" data-act="rec" data-i="${i}" ${pop.busy ? 'disabled' : ''}>ใช้ ${v.rec}</button>` : ''}</div>` : ''}
      ${v.status && v.status !== 'done' ? '<div class="bp-err">✗ ' + esc(v.status) + '</div>' : ''}
    </div>`;
  }

  function render() {
    if (!pop) return;
    const to = pop.from === 'bolso' ? 'official' : 'bolso';
    const vs = pop.variants || [];
    const units = vs.reduce((n, v) => n + (v.status === 'done' || v.unknown ? 0 : v.qty), 0);
    const allDone = vs.length && !vs.some((v) => v.unknown) && vs.every((v) => v.status === 'done' || !v.qty) && vs.some((v) => v.status === 'done');
    redraw(pop.el, `
      <div class="bp-head" id="bm-mover-title"><b>${pop.multi ? 'ย้าย ' + pop.codes.length + ' สินค้า (BL → BFF / BFF → BL ตามรหัส)' : 'ย้าย ' + esc(M.SIDES[pop.from].label) + ' → ' + esc(M.SIDES[to].label)}</b><button class="bp-x" aria-label="ปิด" data-act="close">×</button></div>
      ${(pop.multi || (pop.hasSales && vs.length > 1)) && vs.length && !pop.busy ? `<div class="bp-pad bp-presets">${pop.hasSales ? `<button data-act="allrec">ใส่ตามยอดขาย (พอ ${pop.cover} วัน)</button>` : ''}<button data-act="allmax">ใส่ทั้งหมดทุกตัว</button><button data-act="allzero">ล้าง</button></div>` : ''}
      ${pop.error ? '<div class="bp-err bp-pad">' + esc(pop.error) + '</div>' : ''}
      ${!pop.variants && !pop.error ? '<div class="bp-muted bp-pad">กำลังดึงข้อมูล…</div>' : ''}
      ${pop.suppliers ? `<div class="bp-form"><label>สต็อกต้นทางบางแถวไม่มี supplier — เลือก supplier ให้ฝั่งที่รับ
        <select class="bp-in" data-ms ${pop.busy ? 'disabled' : ''}><option value="">— เลือก supplier —</option>${pop.suppliers.map((s) =>
          `<option value="${esc(s.id)}" ${String(s.id) === String(pop.addSupplierId) ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label></div>` : ''}
      <div class="bp-list">${vs.map(variantHtml).join('')}</div>
      ${vs.length ? `<div class="bp-foot">${allDone
        ? '<button class="bp-go" disabled>✓ เสร็จ กำลังรีเฟรช…</button>'
        : `<button class="bp-go" data-act="go" ${pop.busy || !units || (pop.suppliers && !pop.addSupplierId) ? 'disabled' : ''}>${pop.busy ? 'กำลังย้าย…' : pop.suppliers && !pop.addSupplierId ? 'เลือก supplier ก่อน' : 'ยืนยันย้าย ' + units + ' ชิ้น'}</button>`}</div>` : ''}`);
    place();
  }

  async function go() {
    const todo = pop.variants.filter((v) => v.qty > 0 && v.status !== 'done' && !v.unknown);
    if (!todo.length) return;
    pop.busy = true;
    render();
    const p = pop;
    const pick = p.addSupplierId || null;
    const planOne = (v, seed) => ShipnityApi.plan([{ base: v.base, qty: v.qty, addSupplierId: pick }], v.from || p.from, seed).then((r) => r[0]).catch((e) => e);
    const fresh = new Array(todo.length);
    const seenProd = new Set();
    const firstIdx = [];
    const restIdx = [];
    todo.forEach((v, i) => {
      const pid = (v.row && v.row.fromSub && v.row.fromSub.productId) || ('idx:' + i);
      if (!seenProd.has(pid)) { seenProd.add(pid); firstIdx.push(i); }
      else restIdx.push(i);
    });
    const seed = [];
    await Promise.all(firstIdx.map(async (i) => {
      const r = await planOne(todo[i]);
      fresh[i] = r;
      if (r && !(r instanceof Error)) {
        if (r.fromSub && r.fromSub.rawProduct) seed.push(r.fromSub.rawProduct);
        if (r.toSub && r.toSub.rawProduct) seed.push(r.toSub.rawProduct);
      }
    }));
    if (restIdx.length) {
      await Promise.all(restIdx.map(async (i) => { fresh[i] = await planOne(todo[i], seed); }));
    }
    const log = []; // moved rows
    let halted = false;
    for (let i = 0; i < todo.length; i++) {
      const v = todo[i];
      const row = fresh[i] instanceof Error ? null : fresh[i];
      if (halted) v.status = 'ยังไม่ได้ย้าย — หยุดเพราะรายการก่อนหน้าไม่ทราบผล';
      else if (!row) v.status = String(fresh[i].message || fresh[i]);
      else if (!row.ok) v.status = row.error;
      else {
        try {
          await ShipnityApi.moveRow({ ...row, addSupplierId: pick });
          v.status = 'done';
          v.moved = row.qty;
          v.row = { ...v.row, fromBefore: row.fromAfter, toBefore: row.toAfter };
          log.push(row);
        } catch (e) {
          v.status = String(e.message || e);
          // Unknown outcome (answer lost / 5xx): pressing again could move it twice. Lock it, stop the rest.
          if (e.unknownOutcome) { v.unknown = true; v.qty = 0; halted = true; v.opId = e.op && e.op.id; v.status += ' — ระบบกำลังเช็กผลให้…'; }
          // Found out only now (more units reach a row with no supplier): show the picker.
          if (e.needSupplier && !p.suppliers) {
            p.suppliers = await ShipnityApi.supplierList().catch(() => null);
            p.addSupplierId = '';
          }
        }
      }
      if (pop === p) render();
    }
    p.busy = false;
    if (log.length && todo.every((v) => v.status === 'done')) p.edited = false;
    if (pop === p) render();
    if (log.length && todo.every((v) => v.status === 'done')) reloadSoon(p);
  }


  // After a fully successful write: show the ✓ for a moment, then refresh the table's numbers.
  // Any failure keeps the box open so the error stays readable.
  function reloadSoon(p) {
    if (document.getElementById('bolso-health')) {
      setTimeout(() => { if (!p || pop === p) close(); window.dispatchEvent(new Event('bolso-mover:changed')); }, 1200);
      return;
    }
    setTimeout(() => { if (!writing() && (!pop || !p || pop === p)) (window.__bolsoNativeEngine ? close() : location.reload()); }, 1200);
  }

  document.addEventListener('click', (ev) => {
    if (!pop) return;
    const act = ev.target.closest('#bolso-mover-pop [data-act]');
    if (act) {
      const a = act.dataset.act;
      const v = pop.variants && pop.variants[act.dataset.i];
      if (a === 'close') { if (!pop.busy) close(); }
      else if (pop.mode === 'reduce') {
        if (a === 'rside' && !pop.busy && pop.sides && pop.sides[act.dataset.v]) { pop.side = act.dataset.v; pop.qty = 1; renderReduce(); }
        else if (a === 'rvar' && !pop.busy) { pop.pick[pop.side] = Number(act.dataset.i) || 0; pop.qty = 1; renderReduce(); }
        else if (a === 'rinc') { pop.qty += 1; pop.edited = true; renderReduce(); }
        else if (a === 'rdec') { pop.qty -= 1; pop.edited = true; renderReduce(); }
        else if (a === 'reducego') guardWrite(reduceGo);
      }
      else if (a === 'create') guardWrite(create);
      else if (a === 'fillgo') guardWrite(fillGo);
      else if (a === 'clearpartial' && pop.mode === 'fill') {
        const fv = pop.vars && pop.vars[act.dataset.i];
        if (fv && fv.partial && !pop.busy && confirm('ล้างรายการค้างของ ' + (fv.bff ? fv.bff.code : fv.base) + ' ใช่ไหม?\n(ทำเมื่อเช็กหรือเติมฝั่ง BFF เองแล้วเท่านั้น)')) {
          fv.partial = null;
          fv.unknown = false;
          fv.blUnknown = false;
          fv.opId = null;
          fv.total = '';
          fv.split = null;
          fv.status = null;
          savePartial(fv.base, null);
          renderFill();
        }
      }
      else if (a === 'share' && !pop.busy) setFillShare(act.dataset.v);
      else if (a === 'manual-fill' && !pop.busy && !pop.manualShare) { setFillShare(pop.share); place(); }
      else if (a === 'auto-fill' && !pop.busy && !pop.oneOff) { setFillShare(null); place(); }
      else if (a === 'tomove') { const { anchor, code } = pop; open(anchor, code); }
      else if (a === 'finish') { if (!pop.busy && !writing()) (window.__bolsoNativeEngine ? close() : location.reload()); } // the Vue table doesn't know stock changed
      else if (a === 'inc' && v) { v.qty = Math.min(v.qty + 1, v.row.fromBefore); pop.edited = true; render(); }
      else if (a === 'dec' && v) { v.qty = Math.max(0, v.qty - 1); pop.edited = true; render(); }
      else if (a === 'max' && v) { v.qty = v.row.fromBefore; pop.edited = true; render(); }
      else if (a === 'rec' && v) { v.qty = Math.min(v.rec || 0, v.row.fromBefore); pop.edited = true; render(); }
      else if (a === 'allrec') {
        pop.variants.forEach((x) => { if (x.status !== 'done' && !x.unknown && x.rec != null && x.row && x.row.fromBefore > 0) x.qty = Math.min(x.rec, x.row.fromBefore); });
        pop.edited = true;
        render();
      }
      else if (a === 'allmax' || a === 'allzero') {
        pop.variants.forEach((x) => { if (x.status !== 'done' && !x.unknown && x.row && x.row.ok !== false && x.row.fromBefore > 0) x.qty = a === 'allmax' ? x.row.fromBefore : 0; });
        pop.edited = a !== 'allzero';
        render();
      }
      else if (a === 'go') guardWrite(go);
      return;
    }
    if (!pop.edited && !pop.busy && !ev.target.closest('#bolso-mover-pop') && !ev.target.closest('.bm-rowbtn')) close();
  });
  // Keep keyboard navigation inside the editor, including after the last quantity.
  document.addEventListener('keydown', (ev) => {
    if (!pop || !pop.el.contains(ev.target)) return;
    if (ev.key === 'Escape') {
      ev.stopPropagation();
      if (!ev.isComposing && !pop.edited && !pop.busy && !writing()) close();
      return;
    }
    if (ev.key !== 'Tab' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const controls = [...pop.el.querySelectorAll('input:enabled, select:enabled, button:enabled')]
      .filter((el) => el.tabIndex >= 0 && el.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (ev.target !== (ev.shiftKey ? first : last)) return;
    ev.preventDefault();
    (ev.shiftKey ? last : first).focus();
  });
  window.addEventListener('scroll', () => pop && place(), true);
  window.addEventListener('resize', () => pop && place());
})();

;
// ---- codefill.js
// Shipnity's "เพิ่มสินค้า" form (shipnity.com/product/p/create) starts with an empty product code.
// Fill it with the next BL number (latest 4-digit BL/BFF code + 1, deleted products included), and give
// each สินค้าย่อย row <code><row no.> (BL4459 -> BL44591, BL44592, ...) like the existing products.
// Barcodes get the same value, as on the existing BL products. Also auto-fill แต้มสะสม = Math.floor(price / 20)
// and หมวดหมู่ from words in the product name (fallback "อื่นๆ"). Only empty or auto-filled fields are touched;
// a value the user typed or picked is never overwritten.
// On /product/p/<id>/edit, clicking "เพิ่มสินค้าย่อย" fills empty codes on new rows using the next
// numeric suffix (including variants seen before deletion). Only BL variants get an automatic barcode.
(function () {
  if (window.top !== window) return;
  const isCreate = () => /^\/product\/p\/create\/?$/.test(location.pathname);

  const CATEGORY_ALIASES = [
    ['สร้อย', 'สร้อยคอ'],
    ['บีนนี่', 'หมวกไหมพรม'],
    ['แว่น', 'แว่นตา'],
    ['longsleeve', 'เสื้อแขนยาว'],
    ['sweater', 'เสื้อแขนยาว'],
    ['oversize', 'เสื้อ Oversize'],
    ['earcuff', 'ต่างหู'],
  ];

  function pointsFor(price) {
    if (price === '' || price == null) return null;
    const s = String(price).replace(/,/g, '').trim();
    if (!s) return null;
    const n = Number(s);
    if (!Number.isFinite(n) || n < 0) return null;
    return Math.floor(n / 20);
  }

  function pickCategory(name, categories) {
    const lower = String(name == null ? '' : name).trim().toLowerCase();
    if (!lower) return null;
    const names = (categories || []).map((c) => (typeof c === 'string' ? c : c && c.name)).filter(Boolean);
    const byLower = new Map();
    for (const cat of names) {
      const k = cat.trim().toLowerCase();
      if (k && !byLower.has(k)) byLower.set(k, cat);
    }
    let best = null;
    const consider = (len, direct, cat) => {
      if (!best || len > best.len || (len === best.len && direct && !best.direct)) {
        best = { len, direct, cat };
      }
    };
    for (const [k, cat] of byLower) {
      if (k === 'อื่นๆ') continue;
      if (lower.includes(k)) consider(k.length, true, cat);
    }
    for (const [alias, target] of CATEGORY_ALIASES) {
      const cat = byLower.get(target.toLowerCase());
      if (cat && lower.includes(alias)) consider(alias.length, false, cat);
    }
    return best ? best.cat : (byLower.get('อื่นๆ') || null);
  }

  window.BolsoCodeFill = { pickCategory, pointsFor };

  // Per-form state, reset on leaving /product/p/create or when a new form mounts (SPA navigation).
  const MAX_CAT_ATTEMPTS = 3;
  let next = null;
  let cats = null;
  let formBox = null;
  let expanded = false;
  let catPicked = null;
  let catOwned = true;
  let catPicking = false;
  let catTimer = null;
  let catLastName = '';
  let catDoneName = null;
  let catAttemptsName = '';
  let catAttempts = 0;

  function resetForm() {
    next = null;
    cats = null;
    formBox = null;
    expanded = false;
    catPicked = null;
    catOwned = true;
    catLastName = '';
    catDoneName = null;
    catAttemptsName = '';
    catAttempts = 0;
    clearTimeout(catTimer);
    catTimer = null;
  }

  // Codes sorted A→Z descending as text, so the top 100 of each list hold the highest 4-digit ones
  // (BL4458 sorts above BL42071). 4-digit codes are the running sequence; 5/7-digit ones are old or
  // variant-like codes and are skipped.
  async function nextCode() {
    const lists = await Promise.all([false, true].flatMap((deleted) => ['BL', 'BFF'].map((s) =>
      ShipnityApi.gql('query($s:String,$d:Boolean){productList(search:$s,deleted:$d,sort:code_DESC,perPage:100){nodes{code}}}', { s, d: deleted }))));
    let max = 0;
    for (const d of lists) {
      for (const n of d.productList.nodes) {
        const m = String(n.code).toUpperCase().match(/^(?:BL|BFF)(\d{4})$/);
        if (m) max = Math.max(max, Number(m[1]));
      }
    }
    if (!max) throw new Error('no BL codes found');
    return 'BL' + (max + 1);
  }

  function getCategories() {
    if (!cats) {
      cats = ShipnityApi.gql('{productCategoryList(perPage:200){nodes{id name}}}')
        .then((d) => (d && d.productCategoryList && d.productCategoryList.nodes || []).map((n) => n.name).filter(Boolean))
        .catch(() => { cats = null; return null; });
    }
    return cats;
  }

  // Vue (Vuetify) listens to "input"; set through the native setter so v-model sees it.
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function put(input, value) {
    setter.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dataset.bmAuto = value;
  }

  // Fill when empty, or follow along while the box still holds what we put there.
  function fillBox(input, value) {
    if (!input || !value) return;
    if (input.value === '' || input.value === input.dataset.bmAuto) {
      if (input.value !== value) put(input, value);
    }
  }

  // The สินค้าย่อย rows are a table (one <tr> per variant); the main boxes are not in one.
  function isSubInput(input) {
    return !!input.closest('tr');
  }

  function subRows() {
    return [...document.querySelectorAll('main tr input[placeholder="รหัสสินค้า"]')].map((code) => ({
      code,
      barcode: code.closest('tr').querySelector('input[placeholder="บาร์โค้ด"]'),
    }));
  }

  function mainInput(placeholder) {
    return [...document.querySelectorAll('main input[placeholder="' + placeholder + '"]')].find((i) => !isSubInput(i));
  }

  function mainBoxes() {
    return {
      code: mainInput('รหัสสินค้า'),
      barcode: mainInput('บาร์โค้ด'),
      price: mainInput('ราคาขาย'),
      name: mainInput('ชื่อสินค้า'),
    };
  }

  function findLabel(text) {
    return [...document.querySelectorAll('main label')].find((l) => (l.textContent || '').trim() === text) || null;
  }

  function fieldBox(labelText) {
    const label = findLabel(labelText);
    return label && label.parentElement && label.parentElement.parentElement || null;
  }

  function pointsInput() {
    const box = fieldBox('แต้มสะสม');
    return box && box.querySelector('input.snt-number-field__input') || null;
  }

  function categoryBox() {
    const box = fieldBox('หมวดหมู่');
    return box && (box.querySelector('.snt-autocomplete') || box) || null;
  }

  function currentCategory(box) {
    const sel = box && box.querySelector('.v-select__selections');
    return sel ? (sel.textContent || '').trim() : '';
  }

  function currentName() {
    const el = mainInput('ชื่อสินค้า');
    return el ? el.value.trim() : '';
  }

  // Both แต้มสะสม and หมวดหมู่ live inside the collapsed "รายละเอียดเพิ่มเติม" section; open once per form.
  function expandMore() {
    if (expanded) return;
    if (findLabel('แต้มสะสม')) { expanded = true; return; }
    const hits = [...document.querySelectorAll('main *')].filter((el) => (el.textContent || '').trim() === 'รายละเอียดเพิ่มเติม');
    const el = hits[hits.length - 1];
    if (!el) return;
    expanded = true;
    const btn = (el.closest && el.closest('button, .v-expansion-panel-header, [role="button"]')) || el;
    btn.click();
  }

  function fillPoints(priceEl) {
    if (!priceEl) return;
    const pts = pointsFor(priceEl.value);
    if (pts === null) return;
    fillBox(pointsInput(), String(pts));
  }

  function scheduleCategory(nameEl) {
    if (!isCreate() || !catOwned) return;
    const name = nameEl ? nameEl.value.trim() : currentName();
    if (name !== catLastName) {
      catLastName = name;
      catAttemptsName = name;
      catAttempts = 0;
      clearTimeout(catTimer);
      catTimer = null;
      if (name) catTimer = setTimeout(pickCategoryNow, 800);
    } else if (name && name !== catDoneName && !(name === catAttemptsName && catAttempts >= MAX_CAT_ATTEMPTS) && !catTimer && !catPicking) {
      catTimer = setTimeout(pickCategoryNow, 800);
    }
  }

  async function pickCategoryNow() {
    catTimer = null;
    if (catPicking || !catOwned || !isCreate()) return;
    const form = formBox;
    if (!form) return;
    catPicking = true;
    let attempted = currentName();
    try {
      const list = await getCategories();
      if (!list || formBox !== form || !isCreate() || !catOwned) return;
      const box = categoryBox();
      if (!box) return;
      attempted = currentName();
      const want = pickCategory(attempted, list);
      if (!want) { catDoneName = attempted; return; }
      const shown = currentCategory(box);
      if (shown && shown !== catPicked) { catOwned = false; return; }
      if (shown === want) { catDoneName = attempted; return; }
      if (attempted !== catAttemptsName) { catAttemptsName = attempted; catAttempts = 0; }
      if (catAttempts >= MAX_CAT_ATTEMPTS) return;
      catAttempts++;

      document.dispatchEvent(new CustomEvent('bolso-codefill-category', { detail: want }));
      await sleep(300);
      if (formBox !== form || !isCreate() || !catOwned) return;
      const nowShown = currentCategory(categoryBox() || box);
      if (nowShown === want) {
        catPicked = want;
        catDoneName = attempted;
      } else if (nowShown && nowShown !== catPicked) {
        catOwned = false;
      }
    } finally {
      catPicking = false;
      const latest = currentName();
      if (isCreate() && catOwned && latest && latest !== catDoneName && !(latest === catAttemptsName && catAttempts >= MAX_CAT_ATTEMPTS) && (formBox !== form || latest !== attempted) && !catTimer) {
        catTimer = setTimeout(pickCategoryNow, 800);
      }
    }
  }

  async function fill() {
    if (!isCreate()) { resetForm(); return; }
    const main = mainBoxes();
    if (!main.code) return;
    if (main.code !== formBox) { resetForm(); formBox = main.code; }
    expandMore();
    fillPoints(main.price);
    getCategories();
    scheduleCategory(main.name);
    if (!next) next = nextCode().catch((e) => { next = null; throw e; });
    let code;
    try {
      code = await next;
    } catch (e) {
      return; // Shipnity didn't answer; try again on the next DOM change
    }
    if (main.code !== formBox || !isCreate()) return;
    fillBox(main.code, code);
    const base = main.code.value.trim() || code;
    fillBox(main.barcode, base);
    subRows().forEach((r, i) => {
      fillBox(r.code, base + (i + 1));
      fillBox(r.barcode, r.code.value.trim() || base + (i + 1));
    });
  }

  let editForm = null;

  function currentEditForm() {
    const path = location.pathname;
    const main = /^\/product\/p\/[^/]+\/edit\/?$/.test(path) && mainInput('รหัสสินค้า');
    if (editForm && (editForm.path !== path || editForm.main !== main)) {
      clearTimeout(editForm.timer);
      editForm = null;
    }
    if (main && !editForm) editForm = { path, main, highest: new Map() };
    return editForm;
  }

  function editSuffixes(base, rows) {
    const pattern = new RegExp('^' + base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\d+)$', 'i');
    let highest = null;
    let hasCode = false;
    for (const { code } of rows) {
      if (!code.value || code.value.toLowerCase() === base.toLowerCase()) continue;
      hasCode = true;
      const match = pattern.exec(code.value);
      if (!match) continue;
      const suffix = BigInt(match[1]);
      if (highest === null || suffix > highest) highest = suffix;
    }
    return { highest, hasCode };
  }

  function rememberEditSuffix(form, rows) {
    const base = form.main.value.trim();
    if (!base) return;
    const { highest } = editSuffixes(base, rows);
    const key = base.toLowerCase();
    if (highest !== null && highest > (form.highest.get(key) ?? 0n)) form.highest.set(key, highest);
  }

  function watchEditForm() {
    const form = currentEditForm();
    if (form && !form.clicked) rememberEditSuffix(form, subRows());
  }

  document.addEventListener('click', (ev) => {
    const button = ev.target?.closest?.('button');
    if (!button || !button.textContent.includes('เพิ่มสินค้าย่อย')) return;
    const form = currentEditForm();
    if (!form) return;
    if (!form.snapshot) {
      const rows = subRows();
      if (!form.clicked) rememberEditSuffix(form, rows);
      form.clicked = true;
      form.snapshot = new Set(rows.map(({ code }) => code));
    }
    clearTimeout(form.timer);
    form.timer = setTimeout(() => {
      if (currentEditForm() !== form) return;
      const snapshot = form.snapshot;
      form.snapshot = null;
      const base = form.main.value.trim();
      if (!base) return;
      const rows = subRows();
      const { highest, hasCode } = editSuffixes(base, rows);
      if (hasCode && highest === null) return;
      const remembered = form.highest.get(base.toLowerCase()) ?? 0n;
      let suffix = highest !== null && highest > remembered ? highest : remembered;
      for (const { code, barcode } of rows) {
        if (snapshot.has(code) || code.value !== '') continue;
        suffix += 1n;
        const value = base + suffix;
        put(code, value);
        if (/^BL/i.test(base) && barcode?.value === '') put(barcode, value);
      }
    }, 300);
  }, true);

  let timer = null;
  const later = () => { clearTimeout(timer); timer = setTimeout(fill, 300); };
  new MutationObserver(() => {
    watchEditForm();
    later();
  }).observe(document.body, { childList: true, subtree: true });
  // Typing a different main code renumbers the variant codes that were filled automatically;
  // staff edits to code/barcode/points release bmAuto; price/name inputs drive points/category.
  document.addEventListener('input', (ev) => {
    if (!isCreate()) return;
    const t = ev.target;
    if (!t) return;
    if (ev.isTrusted) {
      if (t.matches && t.matches('main input[placeholder="รหัสสินค้า"], main input[placeholder="บาร์โค้ด"]')) {
        delete t.dataset.bmAuto;
        later();
        return;
      }
      if (t === pointsInput()) {
        delete t.dataset.bmAuto;
        return;
      }
    }
    if (t.matches && t.matches('main input[placeholder="ราคาขาย"]') && !isSubInput(t)) {
      later();
    } else if (t.matches && t.matches('main input[placeholder="ชื่อสินค้า"]') && !isSubInput(t)) {
      if (!formBox) later();
      scheduleCategory(t);
    }
  }, true);
  watchEditForm();
  fill();
})();

;
// ---- healthpage.js
// "🩺 เช็กข้อมูล BL/BFF": full-screen check of the whole BL/BFF catalog, over any Shipnity page
// opened with #bolso-health (the extension icon opens https://www.shipnity.com/product/p#bolso-health).
// Each fixable section has "⚡ Quick Fix" (all rows, asks first) and a button per row (try one first).
(function () {
  if (window.top !== window) return;
  const H = window.BolsoHealth;
  const M = window.Mover;
  let root = null;
  let state = null;
  let returnFocus = null;

  const SECTIONS = [
    { key: 'notLinked', icon: '🏚', title: 'สินค้าไม่อยู่ในคลังของตัวเอง', hint: 'BFF ต้องอยู่ในคลัง BOLSO OFFICIAL · BL ในคลัง bolso — ไม่งั้นเติม/ย้ายเข้าไม่ได้ (แบบ ตั้งค่า › คลังสินค้า › เพิ่มสินค้าในคลัง)', open: true },
    { key: 'wrongStock', icon: '🔴', title: 'ของอยู่ผิดคลัง', hint: 'BFF ต้องอยู่ BOLSO OFFICIAL · BL ต้องอยู่ bolso — ย้ายเข้าคลังที่ถูก (FIFO, supplier เดิม)', open: true },
    { key: 'bffOut', icon: '🔁', title: 'BFF หมด แต่ BL มีของ', hint: 'Shopee ขายไม่ได้ — ย้ายจาก BL ไป BFF', open: true },
    { key: 'lowCover', icon: '📈', title: 'BFF ใกล้หมด (ตามยอดขาย)', hint: 'ยอดขาย 30 วันของ BFF แล้วของที่เหลือขายได้ไม่ถึงจำนวนวันที่ตั้ง — ย้ายจาก BL ให้พอ', open: true },
    { key: 'wrongSide', icon: '🏷', title: 'รหัสตัวเลือกผิดฝั่ง', hint: 'เปลี่ยนรหัสตัวเลือกให้ขึ้นต้นเหมือนสินค้า (เลขเดิม)', open: true },
    { key: 'zeroCost', icon: '💰', title: 'มีของแต่ต้นทุนเป็น 0', hint: 'Quick Fix ใส่ต้นทุนของคู่ BL/BFF (ต้นทุนเท่ากันทั้งสองฝั่ง) · ตัวที่ไม่มีคู่ให้อ้างอิง กดทีละแถวเพื่อใช้ต้นทุนแถวอื่นของตัวเดียวกัน — แก้เฉพาะแถว supplier ที่ยังมีของ' },
    { key: 'price', icon: '💸', title: 'ราคา BFF ไม่แพงกว่า BL', hint: 'ตั้งราคา BFF = ราคา BL × ตัวคูณ (ตัวเดียวกับปุ่มสร้าง BFF)' },
    { key: 'noBarcode', icon: '📇', title: 'BL ไม่มีบาร์โค้ด', hint: 'ใส่บาร์โค้ด = รหัสตัวเลือก (แบบสินค้า BL ที่มีอยู่)' },
    { key: 'negative', icon: '➖', title: 'สต็อกติดลบ', hint: 'ต้องนับของจริงแล้วแก้ในหน้าสินค้า (แก้อัตโนมัติไม่ได้)' },
    { key: 'dupes', icon: '👯', title: 'รหัสซ้ำ', hint: 'ถ้าเกิดจากรหัสผิดฝั่ง แก้หมวด รหัสตัวเลือกผิดฝั่ง แล้วจะหายเอง' },
    { key: 'mismatch', icon: '🧩', title: 'ตัวเลือก BL กับ BFF ไม่ตรงกัน', hint: 'ต้องเลือกเองว่าจะเพิ่ม/ลบตัวเลือกฝั่งไหน — แก้ในหน้าสินค้า' },
    { key: 'noPair', icon: '🔗', title: 'BFF ที่ไม่มี BL คู่', hint: 'เช็กว่าตั้งใจไหม' },
  ];
  const PAGE = 100;

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const link = (id, text) => `<a href="/product/p/${esc(id)}/" target="_blank" rel="noopener">${esc(text)}</a>`;
  const stockName = (side) => M.SIDES[side].stockName;
  const bffPriceOf = (blPrice) => M.bffPrice(blPrice, state.mult);
  // How many a 🔁/📈 row moves: by sales (enough for `cover` days, from analyze) or a % of BL.
  const bySales = () => state.mode === 'sales' && !!state.sales;
  const moveQtyOf = (x, key) => (key === 'lowCover' || bySales() ? (x.rec || 0) : Math.max(1, Math.ceil(x.blAvail * state.pct / 100)));
  const EDIT_KINDS = ['notLinked', 'wrongSide', 'zeroCost', 'price', 'noBarcode'];

  // ---- what each fixable section does ----
  async function variantId(productId, code) {
    const p = await ShipnityApi.productById(productId);
    const s = p.subproducts.find((v) => v.code === code);
    if (!s) throw new Error('ไม่พบ ' + code + ' แล้ว');
    return { p, s };
  }

  // 🔁 / 📈: move BL -> BFF, the amount from moveQtyOf (sales or %).
  function moveFix(key) {
    return {
      can: (x) => x.blAvail > 0 && moveQtyOf(x, key) > 0,
      btn: (x) => (moveQtyOf(x, key) > 0 ? 'ย้าย ' + moveQtyOf(x, key) + ' ชิ้น' : 'ไม่มียอดขาย'),
      all: (n) => (key === 'lowCover' || bySales() ? 'ย้ายตามยอดขาย (พอขาย ' + state.cover + ' วัน)' : 'ย้าย ' + state.pct + '% ของ BL') + ' ไป BFF ' + n + ' รายการ',
      run: async (x) => {
        const qty = moveQtyOf(x, key);
        const [row] = await ShipnityApi.plan([{ base: M.baseCode(x.blCode), qty }], 'bolso');
        if (!row.ok) throw new Error(row.error);
        await ShipnityApi.moveRow(row);
        return 'ย้ายไป ' + x.code + ' ' + qty + ' ชิ้นแล้ว';
      },
    };
  }

  const FIX = {
    notLinked: {
      can: () => true,
      btn: (x) => 'เพิ่มเข้าคลัง ' + stockName(x.to),
      all: (n) => 'เพิ่ม ' + n + ' สินค้าเข้าคลังของตัวเอง',
      run: async (x) => { await ShipnityApi.linkStock(x.id, state.ids[x.to]); return 'อยู่ในคลัง ' + stockName(x.to) + ' แล้ว'; },
    },
    wrongStock: {
      can: (x) => x.available > 0,
      btn: (x) => 'ย้ายเข้า ' + stockName(x.to),
      all: (n) => 'ย้าย ' + n + ' รายการเข้าคลังที่ถูก',
      run: async (x) => { await ShipnityApi.moveWarehouse(x.side, x.code, x.from, x.to, x.available); return 'ย้ายเข้า ' + stockName(x.to) + ' ' + x.available + ' ชิ้นแล้ว'; },
    },
    bffOut: moveFix('bffOut'),
    lowCover: moveFix('lowCover'),
    wrongSide: {
      can: (x) => !x.blocked,
      btn: (x) => 'เปลี่ยนเป็น ' + x.newCode,
      all: (n) => 'เปลี่ยนรหัส ' + n + ' ตัวเลือก',
      run: async (x) => {
        const { s } = await variantId(x.id, x.code);
        await ShipnityApi.updateVariants(x.id, { [s.id]: { code: x.newCode } });
        return 'เปลี่ยนเป็น ' + x.newCode + ' แล้ว';
      },
    },
    zeroCost: {
      can: () => true,
      // Quick Fix only where the pair's cost is known; the others try their own rows one by one.
      quick: (x) => x.suggest > 0,
      btn: (x) => (x.suggest ? 'ใส่ต้นทุน ' + x.suggest : 'ใช้ต้นทุนแถวอื่น'),
      all: (n) => 'ใส่ต้นทุน ' + n + ' ตัวเลือก',
      run: async (x) => {
        const r = await ShipnityApi.fixZeroCost(x.id, x.code, x.suggest);
        return r.rows ? 'ต้นทุน ' + r.cost + ' (' + r.rows + ' แถว) แล้ว' : 'ไม่มีแถวที่ยังมีของ';
      },
    },
    price: {
      can: (x) => bffPriceOf(x.blPrice) > x.bffPrice,
      btn: (x) => 'ตั้งเป็น ' + bffPriceOf(x.blPrice),
      all: (n) => 'ตั้งราคา BFF ใหม่ ' + n + ' สินค้า (BL × ' + state.mult + ')',
      run: async (x) => {
        const [bff, bl] = await Promise.all([ShipnityApi.productById(x.id), ShipnityApi.productById(x.blId)]);
        const changes = {};
        for (const s of bff.subproducts) {
          if (x.variantCode && s.code !== x.variantCode) continue;
          const twin = bl.subproducts.find((b) => M.baseCode(b.code) === M.baseCode(s.code));
          const p = bffPriceOf(twin && twin.price != null ? twin.price : bl.price);
          if (!(p > 0)) throw new Error('ไม่พบราคา BL ของ ' + s.code);
          changes[s.id] = { price: p };
        }
        const price = bffPriceOf(bl.price);
        if (!x.variantCode && !(price > 0)) throw new Error('ไม่พบราคา BL ของ ' + bl.code);
        await ShipnityApi.updateVariants(x.id, changes, x.variantCode ? undefined : price);
        return 'ราคา ' + price + ' แล้ว';
      },
    },
    noBarcode: {
      can: () => true,
      btn: () => 'บาร์โค้ด = รหัส',
      all: (n) => 'ใส่บาร์โค้ด ' + n + ' ตัวเลือก',
      run: async (x) => {
        const { s } = await variantId(x.id, x.code);
        if (String(s.barcode || '').trim()) return 'มีบาร์โค้ดแล้ว (' + s.barcode + ')';
        await ShipnityApi.updateVariants(x.id, { [s.id]: { barcode: x.code } });
        return 'บาร์โค้ด ' + x.code + ' แล้ว';
      },
    },
  };

  function info(key, x) {
    const name = `<span class="bh-muted">${esc(x.name || '')}</span>`;
    switch (key) {
      case 'notLinked': return `<b>${link(x.id, x.code)}</b> ${name}<span class="bh-grow"></span><span class="bh-muted">ไม่อยู่ในคลัง ${esc(stockName(x.to))}</span>`;
      case 'wrongStock': return `<b>${link(x.id, x.code)}</b> ${name}<span class="bh-grow"></span><span>อยู่ใน ${esc(stockName(x.from))} <b>${x.inventory}</b>${x.available !== x.inventory ? ' (ย้ายได้ ' + x.available + ')' : ''}</span>`;
      case 'bffOut': return `<b>${link(x.id, x.blCode)}</b> → ${esc(x.code)} ${name}<span class="bh-grow"></span>${salesText(x)}<span>BL มี <b>${x.blAvail}</b></span>`;
      case 'lowCover': return `<b>${link(x.id, x.blCode)}</b> → ${esc(x.code)} ${name}<span class="bh-grow"></span>${salesText(x)}<span>BFF เหลือ <b>${x.bffAvail}</b> (~${x.daysLeft} วัน) · BL มี <b>${x.blAvail}</b></span>`;
      case 'zeroCost': return `<b>${link(x.id, x.code)}</b> ${name}<span class="bh-grow"></span><span>มี ${x.qty} ชิ้น</span>`;
      case 'negative': return `<b>${link(x.id, x.code || '(ไม่มีรหัส)')}</b> ${name}<span class="bh-grow"></span><span class="bh-err">${x.qty}</span>`;
      case 'price': return `<b>${link(x.id, x.bff)}</b> ${name}<span class="bh-grow"></span><span>BL ${x.blPrice} · BFF <b>${x.bffPrice}</b></span>`;
      case 'wrongSide': return `<b>${link(x.id, x.product)}</b> มีตัวเลือก <b>${esc(x.code)}</b> ${name}<span class="bh-grow"></span>${x.blocked ? `<span class="bh-err">${esc(x.blocked)} — แก้เอง</span>` : ''}`;
      case 'dupes': return `<b>${esc(x.code)}</b><span class="bh-grow"></span><span class="bh-muted">ใน ${esc(x.products.join(', '))}</span>`;
      case 'mismatch': return `<b>${link(x.id, x.product)}</b> ↔ ${link(x.bffId, x.bff)} ${name}<span class="bh-grow"></span>
          <span class="bh-muted">${x.onlyBl.length ? 'มีแต่ BL: ' + esc(x.onlyBl.join(', ')) : ''}${x.onlyBl.length && x.onlyBff.length ? ' · ' : ''}${x.onlyBff.length ? 'มีแต่ BFF: ' + esc(x.onlyBff.join(', ')) : ''}</span>`;
      default: return `<b>${link(x.id, x.code)}</b> ${name}`;
    }
  }

  function salesText(x) {
    return x.sold == null ? '' : `<span class="bh-muted">ขาย ${x.sold}/30 วัน</span>`;
  }

  function rowHtml(key, x, i) {
    const st = state.status[key + i];
    const fix = FIX[key];
    let tail = '';
    if (st) tail = `<span class="${st.ok ? 'bh-ok' : st.wait ? 'bh-muted' : 'bh-err'}">${st.ok ? '✓ ' : st.wait ? '' : '✗ '}${esc(st.text)}</span>`;
    let btns = '';
    // After a ⛔ stop every fix stays off until โหลดใหม่ (fixOne would ignore the click anyway).
    if (fix && !(st && st.ok)) btns += `<button class="bh-btn" data-fix="${key}:${i}" ${fix.can(x) && !state.busy && !state.halted ? '' : 'disabled'} ${state.halted ? 'title="หยุดแก้แล้ว — กดโหลดใหม่ก่อน"' : ''}>${esc(fix.btn(x))}</button>`;
    // Also off after ⛔: the stop may be an unknown-outcome move of this very row.
    if ((key === 'bffOut' || key === 'lowCover') && !(st && st.ok)) btns += `<button class="bh-btn bh-ghost" data-move="${esc(x.product)}" ${state.halted || state.busy ? 'disabled' : ''} ${state.halted ? 'title="หยุดแก้แล้ว — กดโหลดใหม่ก่อน"' : ''}>เลือกจำนวนเอง</button>`;
    return info(key, x) + (btns ? `<div class="bh-actions">${btns}</div>` : '') + tail;
  }

  function todoOf(key) {
    const fix = FIX[key];
    return fix ? state.r[key].map((x, i) => i).filter((i) => fix.can(state.r[key][i]) && (!fix.quick || fix.quick(state.r[key][i])) && !(state.status[key + i] || {}).ok) : [];
  }

  // 🔁 picks sales or %; 📈 is always by sales. Both share the "enough for N days" box.
  function moveControls(withMode) {
    const s = state;
    const dis = s.busy ? 'disabled' : '';
    const cover = `พอขาย <input type="number" min="1" max="90" step="1" data-cover value="${s.cover}" ${dis}> วัน`;
    if (!withMode) return `<label class="bh-pct">${cover}</label>`;
    if (!s.sales) return `<label class="bh-pct">ย้าย <input type="number" aria-label="เปอร์เซ็นต์ของ BL" min="1" max="100" step="5" data-pct value="${s.pct}" ${dis}>% ของ BL</label> <span class="bh-err">โหลดยอดขายไม่ได้</span>`;
    return `<label class="bh-pct"><select aria-label="วิธีคำนวณจำนวนย้าย" data-mode ${dis}><option value="sales" ${s.mode === 'sales' ? 'selected' : ''}>ย้ายตามยอดขาย</option><option value="pct" ${s.mode === 'pct' ? 'selected' : ''}>ย้ายเป็น % ของ BL</option></select></label>
      <label class="bh-pct">${s.mode === 'sales' ? cover : `<input type="number" aria-label="เปอร์เซ็นต์ของ BL" min="1" max="100" step="5" data-pct value="${s.pct}" ${dis}>%`}</label>`;
  }

  function renderSheet(body) {
    const s = state;
    const historyView = s.view === 'history';
    const previousBody = root.querySelector('.bh-body');
    const view = historyView ? 'history' : 'check';
    const sameView = previousBody?.dataset?.viewBody === view;
    const active = document.activeElement;
    const activeControls = 'button, a, input, select, summary';
    const activeIndex = sameView && root.contains?.(active)
      ? [...root.querySelectorAll(activeControls)].indexOf(active) : -1;
    const scrollTop = sameView ? previousBody.scrollTop : 0;
    const time = s.r ? new Date(s.at).toLocaleTimeString('th-TH') : '';
    root.innerHTML = `<section class="bh-box" role="dialog" aria-modal="true" aria-labelledby="bm-health-title">
      <header class="bh-head">
        <div><h2 class="bh-title" id="bm-health-title">เช็กข้อมูล BL / BFF</h2>
        ${s.r ? '<div class="bh-muted">' + s.total + ' สินค้า · ตรวจล่าสุด ' + time + '</div>' : ''}</div>
        <button type="button" class="bh-x" data-close aria-label="ปิดเช็กข้อมูล">×</button>
        <div class="bh-tools">
          <nav class="bh-nav" aria-label="มุมมองสต็อก">
            <button type="button" class="bh-btn" data-view="check" ${historyView ? '' : 'aria-current="page"'}>เช็กข้อมูล</button>
            <button type="button" class="bh-btn" data-view="history" ${historyView ? 'aria-current="page"' : ''}>ประวัติ${s.openUnknown ? ' <b class="bh-count" aria-label="รอตรวจ ' + s.openUnknown + '">' + s.openUnknown + '</b>' : ''}</button>
          </nav>
          ${historyView ? '' : `<button type="button" class="bh-btn" data-reload ${s.loading || s.busy ? 'disabled' : ''}>โหลดใหม่</button>`}
        </div>
      </header>
      <div class="bh-body" data-view-body="${view}">${body}</div></section>`;
    const nextBody = root.querySelector('.bh-body');
    if (nextBody) nextBody.scrollTop = scrollTop;
    if (activeIndex !== -1) {
      const next = root.querySelectorAll(activeControls)[activeIndex];
      if (next && !next.disabled && next.tagName === active.tagName
          && Object.entries(active.dataset).every(([key, value]) => next.dataset[key] === value)) {
        next.focus({ preventScroll: true });
      } else root.querySelector('[aria-current="page"]')?.focus?.({ preventScroll: true });
    } else if (!sameView) root.querySelector('[aria-current="page"]')?.focus?.({ preventScroll: true });
  }

  function render() {
    if (!root || root.hidden) return;
    const s = state;
    if (s.view === 'history') return renderHistory();
    let body;
    if (s.error) body = `<div class="bh-err bh-pad" role="alert">${esc(s.error)}</div>`;
    else if (s.loading) body = `<div class="bh-pad bh-muted" role="status">กำลังโหลดสินค้า… ${s.count || 0} รายการ</div>`;
    else {
      body = (s.halted ? `<div class="bh-halt" role="alert">${esc(s.halted)}<br><span class="bh-muted">ปุ่มแก้ทั้งหมดปิดไว้ — เช็กใน Shipnity แล้วกด โหลดใหม่</span></div>` : '') + SECTIONS.map((sec) => {
        const list = s.r[sec.key];
        const n = s.shown[sec.key] || PAGE;
        const todo = todoOf(sec.key);
        const extra = sec.key === 'bffOut' && list.length ? moveControls(true) : sec.key === 'lowCover' && list.length ? moveControls(false) : '';
        const quick = FIX[sec.key] && list.length
          ? `<button class="bh-btn bh-quick" data-quick="${sec.key}" ${todo.length && !s.busy && !s.halted ? '' : 'disabled'}>Quick Fix (${todo.length})</button>` : '';
        const open = list.length && (s.opened[sec.key] != null ? s.opened[sec.key] : sec.open);
        return `<details class="bh-sec" ${open ? 'open' : ''} data-sec="${sec.key}">
          <summary><span>${esc(sec.title)}</span><b class="${list.length ? 'bh-count' : 'bh-zero'}">${list.length || 'ปกติ'}</b></summary>
          <div class="bh-section-tools"><span class="bh-hint">${esc(sec.hint || '')}</span>${extra}${quick}</div>
          ${list.slice(0, n).map((x, i) => `<div class="bh-row">${rowHtml(sec.key, x, i)}</div>`).join('')}
          ${list.length > n ? `<button class="bh-more" data-more="${sec.key}">แสดงอีก ${Math.min(PAGE, list.length - n)} (จาก ${list.length - n})</button>` : ''}
        </details>`;
      }).join('');
    }
    renderSheet(body);
  }

  // ---- 📜 history (journal.js) ----
  const ACT = { complete: 'ทำต่อให้ครบ', revert: 'คืนต้นทาง', retry: 'เติมใหม่' };
  function opHtml(op) {
    const t = new Date(op.at).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' });
    const open = op.status === 'unknown' && !op.resolved;
    const icon = op.resolved && op.status !== 'ok' ? '✔' : op.status === 'ok' ? '✓' : op.status === 'unknown' ? '⚠' : '✗';
    const cls = op.status === 'ok' ? 'bh-ok' : open ? 'bh-warn' : op.resolved ? 'bh-muted' : 'bh-err';
    const status = op.resolved ? 'ตรวจแล้ว' : op.status === 'ok' ? 'สำเร็จ' : open ? 'รอตรวจผล' : 'ไม่สำเร็จ';
    const busy = state.histBusy === op.id;
    let more = '';
    if (op.status !== 'ok' && op.msg) more += `<div class="bh-muted bh-msg">${esc(op.msg.slice(0, 220))}</div>`;
    if (op.check) more += `<div class="${(op.check.state === 'half' || op.check.state === 'unsure') && !op.resolved ? 'bh-warn' : 'bh-muted'}">${esc(op.check.text)} <span class="bh-muted">(เช็ก ${new Date(op.check.at).toLocaleTimeString('th-TH')})</span></div>`;
    if (op.resolved) more += `<div class="bh-muted">✔ ${esc(op.resolved.text)}</div>`;
    let btns = '';
    // A clear failure only needs to be acknowledged (it is listed under "เฉพาะที่ยังต้องดู" until then).
    if (op.status === 'error' && !op.resolved) btns = `<button class="bh-btn bh-ghost" data-hact="mark:${op.id}" ${busy ? 'disabled' : ''}>เช็กเองแล้ว</button>`;
    if (open || (op.kind === 'fill' && op.check && op.check.state === 'nothing' && !op.resolved)) {
      const acts = (op.check && op.check.actions) || [];
      btns = acts.map((a, idx) => `<button class="bh-btn ${idx ? 'bh-ghost' : 'bh-quick'}" data-hact="${a}:${op.id}" ${busy ? 'disabled' : ''}>${ACT[a]}</button>`).join('')
        + `<button class="bh-btn" data-hact="check:${op.id}" ${busy ? 'disabled' : ''}>${busy ? 'กำลังเช็ก…' : 'เช็กอีกครั้ง'}</button>`
        + `<button class="bh-btn bh-ghost" data-hact="mark:${op.id}" ${busy ? 'disabled' : ''}>เช็กเองแล้ว</button>`;
    }
    return `<div class="bh-op"><div class="bh-row"><b class="${cls} bh-op-status"><span aria-hidden="true">${icon}</span> ${status}</b><span class="bh-muted">${esc(t)}${op.user ? ' · ' + esc(op.user) : ''}</span><b>${esc(op.title || op.kind)}</b><span class="bh-grow"></span>${btns ? `<div class="bh-actions">${btns}</div>` : ''}</div>${more ? '<div class="bh-opmore">' + more + '</div>' : ''}</div>`;
  }

  function renderHistory() {
    const s = state;
    const all = s.hist || [];
    const list = s.histFilter === 'open' ? all.filter((o) => (o.status === 'unknown' || o.status === 'error') && !o.resolved) : all;
    const body = !s.hist ? '<div class="bh-pad bh-muted" role="status">กำลังโหลดประวัติ…</div>'
      : `<div class="bh-history-filter bh-pad">
           <label class="bh-pct"><input type="checkbox" data-hfilter ${s.histFilter === 'open' ? 'checked' : ''}> เฉพาะที่ยังต้องดู</label>
           <div class="bh-muted">แสดง ${Math.min(list.length, 200)} จาก ${all.length} รายการในเครื่องนี้</div>
           <div class="bh-muted">⚠ = Shipnity ไม่ตอบชัด ระบบเช็กกับประวัติสต็อกให้เอง</div>
         </div>
         ${list.length ? list.slice(0, 200).map(opHtml).join('') : '<div class="bh-pad bh-muted">ยังไม่มีรายการ</div>'}`;
    renderSheet(body);
  }

  async function loadHistory(recheck, fromEvent) {
    if (!window.BolsoJournal || !state) return;
    const s = state;
    const hist = await BolsoJournal.list();
    if (state !== s) return;
    const prevUnknown = s.openUnknown;
    s.hist = hist;
    s.openUnknown = hist.filter((o) => o.status === 'unknown' && !o.resolved).length;
    if (!fromEvent || s.view === 'history' || s.openUnknown !== prevUnknown) render();
    if (fromEvent) updateBadge(s.openUnknown);
    if (!recheck) return;
    // Open unknowns not checked in the last minute: check them now, as one batch (one storage read, one redraw).
    const due = s.hist.filter((o) => o.status === 'unknown' && !o.resolved && (!o.check || Date.now() - o.check.at > 60e3)).map((o) => o.id);
    if (!due.length) return;
    try { await BolsoJournal.checkMany(due); } catch (e) {}
    if (state !== s) return;
    s.hist = await BolsoJournal.list();
    if (state !== s) return;
    s.openUnknown = s.hist.filter((o) => o.status === 'unknown' && !o.resolved).length;
    render();
  }

  async function histAction(act, id) {
    if (state.histBusy) return;
    const op = state.hist.find((o) => o.id === id);
    if (!op) return;
    if (act !== 'check' && act !== 'mark' && !confirm(ACT[act] + ': ' + op.title + '\n\n' + ((op.check && op.check.text) || '') + '\n\nระบบจะเช็กกับประวัติสต็อกอีกครั้งก่อนทำ')) return;
    if (act === 'mark' && !confirm('ทำเครื่องหมายว่าเช็กเองแล้ว (ไม่แก้สต็อก)?')) return;
    state.histBusy = id;
    render();
    try {
      if (act === 'check') await BolsoJournal.check(id);
      else if (act === 'mark') await BolsoJournal.markChecked(id);
      else await BolsoJournal.finish(id, act);
    } catch (e) {
      alert('ไม่สำเร็จ: ' + String(e.message || e));
    }
    state.histBusy = null;
    await loadHistory(false);
  }

  let loadSeq = 0;
  async function load() {
    if (!state) return;
    const s = state;
    const seq = ++loadSeq;
    s.loading = true;
    s.error = null;
    s.count = 0;
    render();
    try {
      const ids = await ShipnityApi.getStockIds();
      const [products, inBolso, inOfficial, sales] = await Promise.all([ShipnityApi.loadAllProducts((n) => {
        if (state !== s || seq !== loadSeq) return;
        s.count = n;
        const el = root && root.querySelector('.bh-body .bh-muted');
        if (el) el.textContent = 'กำลังโหลดสินค้า… ' + n + ' รายการ';
      }), ShipnityApi.linkedIds(ids.bolso), ShipnityApi.linkedIds(ids.official),
      window.BolsoSales ? BolsoSales.get(true).catch(() => null) : null]);
      if (state !== s || seq !== loadSeq || !root) return;
      s.ids = ids;
      s.data = { products, links: { bolso: inBolso, official: inOfficial } };
      s.sales = sales;
      analyzeNow();
      s.total = products.length;
      s.at = Date.now();
      s.status = {};
      s.halted = null;
    } catch (e) {
      if (state !== s || seq !== loadSeq) return;
      s.error = String(e.message || e);
    }
    if (state !== s || seq !== loadSeq) return;
    s.loading = false;
    render();
  }

  function analyzeNow() {
    const d = state.data;
    state.r = H.analyze(d.products, state.ids, d.links, state.sales ? { sales: state.sales, days: 30, cover: state.cover, recommend: M.recommendQty } : null);
  }

  async function fixOne(key, i) {
    const x = state.r[key][i];
    if (!x || state.halted) return false;
    state.status[key + i] = { wait: true, text: 'กำลังแก้…' };
    render();
    const label = FIX[key].btn(x) + ' — ' + (x.code || x.bff || x.product);
    try {
      state.status[key + i] = { ok: true, text: await FIX[key].run(x) };
    } catch (e) {
      state.status[key + i] = { text: String(e.message || e) };
      if (e.stop) state.halted = String(e.message || e);
    }
    // Stock moves log themselves (shipnity-api); product edits are logged here.
    if (EDIT_KINDS.includes(key) && window.BolsoJournal) {
      const st = state.status[key + i];
      let user = '';
      try { user = await ShipnityApi.whoAmI(); } catch (e) {}
      BolsoJournal.save({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), kind: 'fix', title: 'Quick Fix: ' + label, at: Date.now(), user, steps: [], status: st.ok ? 'ok' : 'error', msg: st.ok ? st.text : st.text }).catch(() => {});
    }
    render();
    return !state.halted;
  }

  async function quickFix(key) {
    const todo = todoOf(key);
    if (!todo.length || !confirm('Quick Fix: ' + FIX[key].all(todo.length) + '?\n\nแก้ทีละรายการ ถ้าเจออะไรผิดปกติจะหยุดเอง')) return;
    state.busy = true;
    for (const i of todo) if (!(await fixOne(key, i))) break;
    state.busy = false;
    render();
  }

  async function show(readOnly) {
    if (root) return;
    const el = document.createElement('div');
    el.id = 'bolso-health';
    if (readOnly) el.hidden = true;
    returnFocus = document.activeElement;
    root = el;
    document.body.appendChild(el);
    let got = {};
    try { got = await chrome.storage.local.get(['bffMult', 'healthPct', 'healthMode', 'coverDays']); } catch (e) {}
    if (root !== el) return;
    state = { shown: {}, status: {}, opened: {}, mult: Number(got.bffMult) || 1.45, pct: Number(got.healthPct) || 50,
      mode: got.healthMode === 'pct' ? 'pct' : 'sales', cover: Number(got.coverDays) || 14, view: location.hash === '#bolso-health-history' ? 'history' : 'check' };
    const loading = load();
    if (!readOnly) loadHistory(state.view === 'history');
    return loading;
  }

  function hide() {
    if (!root) return;
    root.remove();
    root = null;
    const target = returnFocus?.isConnected && returnFocus !== document.body ? returnFocus : document.getElementById('bm-healthbtn');
    target?.focus?.();
    returnFocus = null;
    if (/^#bolso-health/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
  }

  document.addEventListener('click', (ev) => {
    if (!root || !state || !ev.target.closest || !ev.target.closest('#bolso-health')) return;
    const t = ev.target;
    const q = t.closest('[data-quick]');
    if (q) { quickFix(q.dataset.quick); return; }
    const hv = t.closest('[data-view]');
    if (hv) { state.view = hv.dataset.view; render(); if (state.view === 'history') loadHistory(true); return; }
    const ha = t.closest('[data-hact]');
    if (ha) { const [act, id] = ha.dataset.hact.split(':'); histAction(act, id); return; }
    if (t.closest('[data-close]')) { if (!state.busy) hide(); }
    else if (t.closest('[data-reload]')) load();
    else if (t.closest('[data-fix]')) {
      const [key, i] = t.closest('[data-fix]').dataset.fix.split(':');
      if (!state.busy) { state.busy = true; fixOne(key, Number(i)).then(() => { state.busy = false; render(); }); }
    } else if (t.closest('[data-more]')) { const k = t.closest('[data-more]').dataset.more; state.shown[k] = (state.shown[k] || PAGE) + PAGE; state.opened[k] = true; render(); }
    else if (t.closest('[data-move]')) {
      const b = t.closest('[data-move]');
      ev.stopPropagation(); // keep the move box from closing on this click
      window.BolsoMoverUI.open(b, b.dataset.move);
    }
  });
  document.addEventListener('change', (ev) => {
    if (!root || !state || !ev.target.closest || !ev.target.closest('#bolso-health')) return;
    const t = ev.target;
    if (t.matches('[data-pct]')) {
      state.pct = Math.max(1, Math.min(100, Math.round(Number(t.value) || 50)));
      try { chrome.storage.local.set({ healthPct: state.pct }); } catch (e) {}
    } else if (t.matches('[data-cover]')) {
      state.cover = Math.max(1, Math.min(90, Math.round(Number(t.value) || 14)));
      try { chrome.storage.local.set({ coverDays: state.cover }); } catch (e) {}
      if (state.data) {
        const prevLow = new Map();
        (state.r && state.r.lowCover || []).forEach((x, i) => {
          const st = state.status['lowCover' + i];
          if (st) prevLow.set(x.code, st);
          delete state.status['lowCover' + i];
        });
        analyzeNow();
        (state.r && state.r.lowCover || []).forEach((x, i) => {
          if (prevLow.has(x.code)) state.status['lowCover' + i] = prevLow.get(x.code);
        });
      }
    } else if (t.matches('[data-mode]')) {
      state.mode = t.value === 'pct' ? 'pct' : 'sales';
      try { chrome.storage.local.set({ healthMode: state.mode }); } catch (e) {}
    } else if (t.matches('[data-hfilter]')) {
      state.histFilter = t.checked ? 'open' : 'all';
    } else return;
    render();
  });
  window.addEventListener('bolso-journal:changed', () => {
    if (root && state && !state.histBusy) loadHistory(false, true);
    else updateBadge();
  });
  document.addEventListener('toggle', (ev) => {
    const d = ev.target;
    if (root && state && d.matches && d.matches('#bolso-health details[data-sec]')) state.opened[d.dataset.sec] = d.open;
  }, true);
  window.addEventListener('bolso-mover:changed', () => { if (root && state && !state.loading && !state.busy) load(); });
  window.addEventListener('keydown', (ev) => {
    if (!root || document.getElementById('bolso-mover-pop')) return;
    if (ev.key === 'Escape' && !(state && state.busy)) { hide(); return; }
    if (ev.key !== 'Tab' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const controls = [...root.querySelectorAll('button:enabled, a[href], input:enabled, select:enabled, summary')]
      .filter((el) => el.getClientRects().length);
    if (!controls.length) return;
    const edge = ev.shiftKey ? controls.at(0) : controls.at(-1);
    if (root.contains(document.activeElement) && document.activeElement !== edge) return;
    ev.preventDefault();
    (ev.shiftKey ? controls.at(-1) : controls.at(0)).focus();
  });

  // "🩺 เช็กข้อมูล" button on the product list, next to Shipnity's "จัดการสินค้าด้วย Excel".
  function addHeaderButton() {
    if (!/^\/product\/p\/?$/.test(location.pathname) || document.getElementById('bm-healthbtn')) return;
    const excel = [...document.querySelectorAll('main button, main a')].find((b) => /จัดการสินค้าด้วย Excel/.test(b.textContent));
    if (!excel) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'bm-healthbtn';
    btn.textContent = 'เช็กข้อมูล BL/BFF';
    btn.addEventListener('click', (ev) => { ev.preventDefault(); if (location.hash === '#bolso-health') show(); else location.hash = '#bolso-health'; });
    excel.insertAdjacentElement('afterend', btn);
    updateBadge();
  }
  // ⚠ n on the 🩺 button while some unknown outcomes are still open.
  async function updateBadge(knownCount) {
    const btn = document.getElementById('bm-healthbtn');
    if (!btn || !window.BolsoJournal) return;
    let n = 0;
    if (typeof knownCount === 'number') n = knownCount;
    else { try { n = (await BolsoJournal.openUnknown()).length; } catch (e) {} }
    btn.textContent = 'เช็กข้อมูล BL/BFF' + (n ? ' ⚠ ' + n : '');
    btn.classList.toggle('bm-warn', n > 0);
  }
  let btnTimer = null;
  new MutationObserver(() => { clearTimeout(btnTimer); btnTimer = setTimeout(addHeaderButton, 300); }).observe(document.body, { childList: true, subtree: true });
  addHeaderButton();

  const check = () => { if (/^#bolso-health(-history)?$/.test(location.hash)) show(); };
  window.addEventListener('hashchange', check);
  if (window.__bolsoNativeEngine) window.BolsoNativeHealth = {
    show, hide, sections: SECTIONS, info, fixOne,
    status: (key, i) => state && state.status[key + i],
    halted: () => state && state.halted,
    fixLabel: (key, x) => {
      if (!FIX[key]) return null;
      const s = state;
      if (!state) state = { shown: {}, status: {}, opened: {}, mult: 1.45, pct: 50, mode: 'sales', cover: 14 };
      try { return { btn: FIX[key].btn(x), can: !!FIX[key].can(x) }; }
      finally { state = s; }
    },
    result: () => state ? { total: state.total, result: state.r, error: state.error } : { total: 0, result: null, error: null }
  };
  check();
})();

;
// ---- advice.js
(function (root) {
  const M = typeof module !== 'undefined' && module.exports ? require('./mover.js') : root.Mover;
  const DAY = 86400e3;

  function toMs(value) {
    if (value == null) return NaN;
    if (value instanceof Date) return value.getTime();
    return typeof value === 'number' ? value : Date.parse(value);
  }

  function fmtNum(n) {
    const rounded = Math.round((Number(n) || 0) * 100) / 100;
    return rounded.toLocaleString('en-US');
  }

  function fmtBaht(n) {
    return n < 0 ? '-฿' + fmtNum(-n) : '฿' + fmtNum(n);
  }

  function advise({ sold30, sold7, available, leadDays = 14, coverDays = 30 }) {
    const perDay = sold30 / 30;
    const daysLeft = sold30 > 0 ? Math.floor(available * 30 / sold30) : Infinity;
    const leftOnArrival = Math.max(0, available - sold30 * leadDays / 30);
    const orderQty = sold30 > 0 ? Math.max(0, Math.ceil(sold30 * coverDays / 30 - leftOnArrival - 1e-9)) : 0;

    const recentRate = sold7 * 30 / 7;
    let trend = 'flat';
    if (sold7 >= 3 && recentRate >= sold30 * 1.3) trend = 'up';
    else if (sold30 >= 3 && recentRate <= sold30 * 0.7) trend = 'down';

    return { perDay, daysLeft, orderQty, trend };
  }

  function tally(orders, keys, now = Date.now()) {
    const keySet = keys instanceof Set ? keys : new Set((keys || []).filter(Boolean));
    const nowMs = toMs(now);
    const cut7 = nowMs - 7 * DAY;
    const cut30 = nowMs - 30 * DAY;
    const cut60 = nowMs - 60 * DAY;
    const seen = new Set();
    const channels = {};
    let sold7 = 0;
    let sold30 = 0;
    let sold60 = 0;
    let lastSold = null;
    let lastMs = -Infinity;

    if (!keySet.size) return { sold7, sold30, sold60, lastSold, channels };

    for (const order of orders || []) {
      if (!order || order.cancelled) continue;
      if (order.id != null) {
        const oid = String(order.id);
        if (seen.has(oid)) continue;
        seen.add(oid);
      }
      const t = toMs(order.createdAt);
      if (!Number.isFinite(t) || t < cut60) continue;
      const channel = String(order.contactMethod || '').trim() || 'ไม่ระบุ';
      let matched = false;
      for (const purchase of order.purchases || []) {
        if (!purchase || purchase.cancelled || !purchase.subproduct) continue;
        const qty = Number(purchase.quantity) || 0;
        if (qty <= 0) continue;
        const k = M.salesKey(purchase.subproduct.code);
        if (!k || !keySet.has(k)) continue;
        matched = true;
        sold60 += qty;
        if (t >= cut30) sold30 += qty;
        if (t >= cut7) sold7 += qty;
        channels[channel] = (channels[channel] || 0) + qty;
      }
      if (matched && t > lastMs) {
        lastMs = t;
        lastSold = typeof order.createdAt === 'string' ? order.createdAt : new Date(t).toISOString();
      }
    }
    return { sold7, sold30, sold60, lastSold, channels };
  }

  function deadStock({ sold60, available, daysLeft, cost }) {
    const avail = Number(available) || 0;
    if (avail <= 0) return null;
    const tiedUp = Math.round(avail * (Number(cost) || 0));
    if ((Number(sold60) || 0) === 0) {
      return {
        kind: 'dead',
        tiedUp,
        level: 'red',
        text: `ไม่มีขาย 60 วัน · เงินจม ฿${fmtNum(tiedUp)} · ลองลดราคา/จัดโปร`,
      };
    }
    if (Number.isFinite(daysLeft) && daysLeft > 120) {
      return {
        kind: 'overstock',
        tiedUp,
        daysLeft,
        level: 'amber',
        text: `ของพอขาย ~${daysLeft} วัน (เยอะไป) · เงินจม ฿${fmtNum(tiedUp)}`,
      };
    }
    return null;
  }

  function topChannels(channels, limit = 3) {
    const merged = new Map();
    for (const [rawName, rawQty] of Object.entries(channels || {})) {
      const qty = Number(rawQty) || 0;
      if (qty <= 0) continue;
      const name = String(rawName || '').trim() || 'ไม่ระบุ';
      merged.set(name, (merged.get(name) || 0) + qty);
    }
    const items = [...merged.entries()]
      .map(([name, qty]) => ({ name, qty }))
      .sort((a, b) => b.qty - a.qty || a.name.localeCompare(b.name))
      .slice(0, limit);
    return {
      items,
      text: items.length ? 'ขายดีที่: ' + items.map((c) => `${c.name} ${c.qty}`).join(' · ') : '',
    };
  }

  function sideMargin(price, cost) {
    if (price == null || !(Number(price) > 0) || !(cost > 0)) return null;
    const p = Number(price);
    const profit = p - cost;
    const pct = Math.round((profit / p) * 100);
    return { price: p, cost, profit, pct };
  }

  function marginAdvice({ blPrice, bffPrice, price, cost, blCost, bffCost, mult = 1.45 }) {
    const cBl = (Number(blCost) > 0 ? Number(blCost) : Number(cost)) || 0;
    const cBff = (Number(bffCost) > 0 ? Number(bffCost) : Number(cost)) || 0;
    const effectiveCost = Number(cost) > 0 ? Number(cost) : (cBl || cBff);
    const bl = sideMargin(blPrice, cBl);
    const bff = sideMargin(bffPrice, cBff);
    const generic = blPrice == null && bffPrice == null ? sideMargin(price, effectiveCost) : null;

    const parts = [];
    if (bl) parts.push(`BL ${fmtBaht(bl.profit)} (${bl.pct}%)`);
    if (bff) parts.push(`BFF ${fmtBaht(bff.profit)} (${bff.pct}%)`);
    if (!parts.length && generic) parts.push(`${fmtBaht(generic.profit)} (${generic.pct}%)`);
    const text = parts.length ? 'กำไร/ชิ้น ' + parts.join(' · ') : '';

    const warnings = [];
    if (!(effectiveCost > 0)) {
      warnings.push({ kind: 'zeroCost', level: 'red', text: '⚠ ต้นทุนเป็น 0' });
    }
    let expectedBff = null;
    if (Number(blPrice) > 0 && Number(bffPrice) > 0) {
      expectedBff = M.bffPrice(Number(blPrice), mult);
      if (Number(bffPrice) < expectedBff) {
        warnings.push({
          kind: 'lowBffPrice',
          level: 'amber',
          text: `⚠ ราคา BFF ต่ำกว่า BL×${mult} (ควร ฿${fmtNum(expectedBff)})`,
        });
      }
    }
    if (effectiveCost > 0) {
      const hasLoss = (blPrice != null && cBl > 0 && Number(blPrice) <= cBl)
        || (bffPrice != null && cBff > 0 && Number(bffPrice) <= cBff)
        || (blPrice == null && bffPrice == null && price != null && Number(price) <= effectiveCost);
      if (hasLoss) {
        warnings.push({ kind: 'loss', level: 'red', text: '⚠ ขายขาดทุน' });
      }
    }
    return { bl, bff, text, warnings, expectedBff };
  }

  function rankVariants(rows) {
    const list = rows || [];
    if (list.length < 2) {
      return list.map(() => ({ best: false, worst: false, share: null, badge: '', shareText: '', level: null }));
    }
    const total30 = list.reduce((sum, r) => sum + (Number(r.sold30) || 0), 0);
    const max30 = Math.max(...list.map((r) => Number(r.sold30) || 0));
    const hasSiblingSold3 = list.some((r) => Math.max(Number(r.sold60) || 0, Number(r.sold30) || 0) >= 3);
    return list.map((r) => {
      const s30 = Number(r.sold30) || 0;
      const s60 = Number(r.sold60) || 0;
      const best = max30 > 0 && s30 === max30;
      const worst = !best && s60 === 0 && hasSiblingSold3;
      const share = total30 > 0 ? Math.round((s30 * 100) / total30) : null;
      const shareText = share != null ? `(${share}% ของยอดตัวนี้)` : '';
      const badge = best ? 'ขายดีสุดในตัวนี้' : worst ? 'ขายน้อยสุด พิจารณาเลิกสั่ง' : '';
      const level = best ? 'green' : worst ? 'amber' : null;
      return { best, worst, share, badge, shareText, level };
    });
  }

  function lastSale(lastSold, now = Date.now()) {
    const t = toMs(lastSold);
    if (!lastSold || !Number.isFinite(t)) {
      return { daysAgo: null, text: 'ขายล่าสุด: เกิน 60 วัน' };
    }
    const nowMs = toMs(now);
    const daysAgo = Math.max(0, Math.floor((nowMs - t) / DAY));
    const d = new Date(t);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const when = daysAgo === 0 ? 'วันนี้' : `${daysAgo} วันก่อน`;
    return { daysAgo, text: `ขายล่าสุด ${when} (${dd}/${mm})` };
  }

  function dataIssues({ side, barcode, hasTwin, available, bl, bff, stocks, cost }) {
    const issues = [];
    if (side === 'BL' && !String(barcode || '').trim()) issues.push('BL ไม่มีบาร์โค้ด');
    if (side && !hasTwin) issues.push('ไม่มีคู่ BL/BFF');
    if (
      (Number(available) || 0) < 0
      || (Number(bl) || 0) < 0
      || (Number(bff) || 0) < 0
      || (stocks || []).some((s) => Number(s.available) < 0)
    ) {
      issues.push('สต็อกติดลบ');
    }
    if (!(Number(cost) > 0)) issues.push('ต้นทุนเป็น 0');
    return issues;
  }

  const api = { advise, tally, deadStock, topChannels, marginAdvice, rankVariants, lastSale, dataIssues };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BolsoAdvice = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
// ---- advicepage.js
(function () {
  if (window.__bolsoApp_mover || window.top !== window) return;

  const M = window.Mover;
  const api = window.ShipnityApi;
  const { advise, tally, deadStock, topChannels, marginAdvice, rankVariants, lastSale, dataIssues } = window.BolsoAdvice;
  const productId = () => location.pathname.match(/^\/product\/p\/(?!(?:create|new)\/?$)([^/]+)\/?$/)?.[1];
  const availableOf = (stocks = []) => stocks.reduce((total, stock) => total + (Number(stock.available) || 0), 0);
  const arrows = { up: '↗', flat: '→', down: '↘' };
  const levelClass = { green: 'bm-adv-good', amber: 'bm-adv-warn', red: 'bm-adv-bad', info: 'bm-adv-info' };
  const ORDERS_60_QUERY = 'query($s:Time,$p:Int){orderList(startDate:$s,cancelled:false,page:$p,perPage:100){pagesCount nodes{id createdAt contactMethod purchases{quantity cancelled subproduct{code}}}}}';
  let currentId;
  let card;

  function add(parent, tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    parent.appendChild(el);
    return el;
  }

  async function fetchOrders60(now) {
    const start = new Date(now - 60 * 86400e3).toISOString();
    const first = await api.gql(ORDERS_60_QUERY, { s: start, p: 1 });
    const nodes = (first.orderList.nodes || []).slice();
    const pages = first.orderList.pagesCount || 1;
    for (let p = 2; p <= pages; p += 4) {
      const batch = [p, p + 1, p + 2, p + 3].filter((x) => x <= pages);
      (await Promise.all(batch.map((pp) => api.gql(ORDERS_60_QUERY, { s: start, p: pp }))))
        .forEach((d) => nodes.push(...(d.orderList.nodes || [])));
    }
    const seen = new Set();
    return nodes.filter((o) => {
      if (o.id == null) return true;
      const oid = String(o.id);
      if (seen.has(oid)) return false;
      seen.add(oid);
      return true;
    });
  }

  async function getBffMult() {
    try {
      const got = await chrome.storage.local.get('bffMult');
      return Number(got && got.bffMult) || 1.45;
    } catch (e) {
      return 1.45;
    }
  }

  async function stockFor(product, variants) {
    if (variants.every((variant) => Array.isArray(variant.productStocks))) return variants;
    // productById currently supplies batches. Use the stock totals from getProduct.
    const stocked = await api.getProduct(product.code);
    if (!stocked || String(stocked.id) !== String(product.id)) throw new Error('ไม่พบสต็อกสินค้า');
    return stocked.subproducts;
  }

  async function twinPriceOf(twin, twinKey, twinProducts) {
    if (!twin) return null;
    if (twin.price != null) return Number(twin.price);
    if (!twin.productCode || typeof api.getProduct !== 'function') return null;
    if (!twinProducts.has(twin.productCode)) {
      twinProducts.set(twin.productCode, Promise.resolve(api.getProduct(twin.productCode)).catch(() => null));
    }
    const twinProduct = await twinProducts.get(twin.productCode);
    if (!twinProduct) return null;
    const sub = (twinProduct.subproducts || []).find((s) => s.code === twin.code || (twinKey && M.salesKey(s.code) === twinKey));
    if (sub && sub.price != null) return Number(sub.price);
    return twinProduct.price != null ? Number(twinProduct.price) : null;
  }

  async function variantAdvice(variant, product, stockedVariants, orders, mult, now, twinProducts) {
    const { code, name } = variant;
    const key = M.salesKey(code);
    const side = M.sameSide('BL', product.code) ? 'BL' : M.sameSide('BFF', product.code) ? 'BFF' : key?.split(':')[0];
    const base = side && M.baseCode(code);
    const other = side === 'BL' ? 'BFF' : 'BL';
    // The stock-bearing lookup handles padded codes and variants under aliased parent products.
    const twin = base ? await api.findSub(other, base, false, true) : null;
    const twinKey = base && M.salesKey(M.pairCode(other, base));
    const matchedTwin = twin && !twin.variants && M.salesKey(twin.code) === twinKey ? twin : null;
    const stockedSub = stockedVariants.find((sub) => sub.code === code);
    const ownStocks = variant.productStocks ?? stockedSub?.productStocks;
    if (!Array.isArray(ownStocks)) throw new Error('ไม่พบสต็อกตัวเลือก ' + code);
    const own = availableOf(ownStocks);
    const paired = matchedTwin ? availableOf(matchedTwin.stocks) : 0;
    const bl = side === 'BL' ? own : paired;
    const bff = side === 'BFF' ? own : paired;
    const ownKey = base && M.salesKey(M.pairCode(side, base));
    const available = own + paired;

    const stats = tally(orders, [ownKey, twinKey].filter(Boolean), now);
    const core = advise({ sold30: stats.sold30, sold7: stats.sold7, available });

    const ownBatches = Array.isArray(variant.batches) ? variant.batches : (variant.batches && variant.batches.nodes) || [];
    const ownCost = M.latestCost(ownBatches) || Number(variant.currentCost) || 0;
    const twinCost = matchedTwin ? (M.latestCost(matchedTwin.batches) || Number(matchedTwin.cost || matchedTwin.currentCost) || 0) : 0;
    const cost = ownCost || twinCost;

    const ownPrice = variant.price != null ? Number(variant.price)
      : stockedSub && stockedSub.price != null ? Number(stockedSub.price)
      : product.price != null ? Number(product.price) : null;
    const twinPrice = await twinPriceOf(matchedTwin, twinKey, twinProducts);
    const blPrice = side === 'BL' ? ownPrice : side === 'BFF' ? twinPrice : null;
    const bffPrice = side === 'BFF' ? ownPrice : side === 'BL' ? twinPrice : null;
    const blCost = side === 'BL' ? ownCost : side === 'BFF' ? twinCost : 0;
    const bffCost = side === 'BFF' ? ownCost : side === 'BL' ? twinCost : 0;

    return {
      code,
      name: name === 'main' || !name ? product.name : name,
      side,
      bl,
      bff,
      available,
      sold7: stats.sold7,
      sold30: stats.sold30,
      sold60: stats.sold60,
      ...core,
      dead: deadStock({ sold60: stats.sold60, available, daysLeft: core.daysLeft, cost }),
      channels: topChannels(stats.channels),
      margin: marginAdvice({ blPrice, bffPrice, price: side ? null : ownPrice, cost, blCost, bffCost, mult }),
      lastSale: lastSale(stats.lastSold, now),
      issues: dataIssues({
        side,
        barcode: variant.barcode,
        hasTwin: Boolean(matchedTwin),
        available,
        bl,
        bff,
        stocks: [...ownStocks, ...(matchedTwin?.stocks || [])],
        cost,
      }),
    };
  }

  function renderRow(body, row) {
    const el = add(body, 'div', 'bm-adv-row', '');
    add(el, 'h3', 'bm-adv-name', [row.code, row.name].filter(Boolean).join(' · '));

    const sales = add(el, 'div', 'bm-adv-group', '');
    const salesLine = add(sales, 'div', '', `ขาย 7 วัน ${row.sold7} · ขาย 30 วัน ${row.sold30} ${arrows[row.trend]}`);
    if (row.rank && row.rank.shareText) add(salesLine, 'small', 'bm-adv-muted', ' ' + row.rank.shareText);
    add(sales, 'div', 'bm-adv-muted', row.lastSale.text);

    const stockGroup = add(el, 'div', 'bm-adv-group', '');
    add(stockGroup, 'div', '', `เหลือ ${row.available} ชิ้น`);
    if (row.side) {
      const warehouses = add(stockGroup, 'div', 'bm-adv-warehouses', '');
      add(warehouses, 'span', 'bm-adv-bl', `BL ${row.bl}`);
      add(warehouses, 'span', 'bm-adv-bff', `BFF ${row.bff}`);
    }
    if (row.sold30 <= 0) {
      add(stockGroup, 'div', 'bm-adv-muted', 'ยังไม่มียอดขาย');
    } else {
      const order = add(stockGroup, 'div', '', `อยู่ได้ ~${row.daysLeft} วัน · `);
      if (row.orderQty > 0) add(order, 'strong', 'bm-adv-order', `ควรสั่ง ${row.orderQty}`);
      else add(order, 'span', 'bm-adv-muted', 'พอแล้ว');
    }

    const chips = [];
    if (row.rank && row.rank.badge) chips.push({ level: row.rank.level, text: row.rank.badge });
    if (row.bff <= 0 && row.bl > 0) chips.push({ level: 'green', text: 'BFF หมด ย้ายจาก BL ได้' });
    if (row.dead) chips.push({ level: row.dead.level, text: row.dead.text });
    if (row.channels && row.channels.text) chips.push({ level: 'info', text: row.channels.text });
    if (row.margin && row.margin.text) {
      const hasLoss = row.margin.warnings.some((w) => w.kind === 'loss');
      chips.push({ level: hasLoss ? 'red' : 'green', text: row.margin.text });
    }
    for (const w of (row.margin && row.margin.warnings) || []) {
      chips.push({ level: w.level, text: w.text });
    }

    if (chips.length || (row.issues && row.issues.length)) {
      const list = add(el, 'div', 'bm-adv-chips', '');
      for (const chip of chips) {
        add(list, 'div', 'bm-adv-chip ' + (levelClass[chip.level] || 'bm-adv-info'), chip.text);
      }
      if (row.issues && row.issues.length) {
        const issueLine = add(list, 'div', 'bm-adv-chip bm-adv-bad', `${row.issues.join(' · ')} · `);
        const link = add(issueLine, 'a', 'bm-adv-link', 'เปิดเช็กสุขภาพ');
        link.href = '/product/p#bolso-health';
      }
    }
  }

  async function show(id) {
    const el = card = document.createElement('aside');
    el.className = 'bm-adv';
    el.setAttribute('aria-labelledby', 'bm-advice-title');
    const head = add(el, 'div', 'bm-adv-head', '');
    const title = add(head, 'h2', '', 'ยอดขายและจำนวนควรสั่ง (BL+BFF)');
    title.id = 'bm-advice-title';
    const close = add(head, 'button', 'bm-adv-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'ปิดคำแนะนำ');
    close.addEventListener('click', () => { el.remove(); card = null; });
    const body = add(el, 'div', 'bm-adv-body', 'กำลังคำนวณยอดขาย…');
    add(el, 'small', 'bm-adv-foot bm-adv-muted', 'สั่งแล้วของถึง ~14 วัน · สั่งให้พอขาย 30 วัน');
    const stillHere = () => card === el && productId() === id;

    try {
      const now = Date.now();
      const [product, orders, mult] = await Promise.all([api.productById(id), fetchOrders60(now), getBffMult()]);
      if (!stillHere()) return;
      const variants = product.subproducts || [];
      const stocked = await stockFor(product, variants);
      if (!stillHere()) return;
      const twinProducts = new Map();
      const rows = await Promise.all(
        variants.map((variant) => variantAdvice(variant, product, stocked, orders, mult, now, twinProducts))
      );
      if (!stillHere()) return;
      const ranks = rankVariants(rows);
      body.textContent = rows.length ? '' : 'ไม่พบตัวเลือกสินค้า';
      rows.forEach((row, i) => renderRow(body, { ...row, rank: ranks[i] }));
    } catch (error) {
      if (!stillHere()) return;
      body.textContent = 'โหลดคำแนะนำไม่สำเร็จ: ' + (error.message || error);
      body.classList.add('bm-adv-error');
    }
  }

  function productColumn() {
    let detailsHeading;
    let stockHeading;
    for (const heading of document.querySelectorAll('*')) {
      const ownText = [...heading.childNodes].filter((node) => node.nodeType === 3)
        .map((node) => node.textContent).join('').trim();
      if (ownText === 'รายละเอียดสินค้า') detailsHeading ??= heading;
      if (ownText === 'ข้อมูลคลังสินค้า') stockHeading ??= heading;
      if (detailsHeading && stockHeading) break;
    }
    if (!detailsHeading || !stockHeading) return null;

    const detailsAncestors = new Set();
    for (let el = detailsHeading; el; el = el.parentElement) detailsAncestors.add(el);
    for (let el = stockHeading; el; el = el.parentElement) {
      if (detailsAncestors.has(el)) return el;
    }
    return null;
  }

  function checkPage() {
    const id = productId();
    if (id !== currentId) {
      currentId = id;
      card?.remove();
      card = null;
      if (id) show(id);
    }
    if (card && (!card.isConnected || card.parentElement.lastElementChild !== card)) {
      productColumn()?.appendChild(card);
    }
  }

  checkPage();
  setInterval(checkPage, 250);
})();

;
// ---- app: mobile-ui.js
// App-only product browser; appended after the Stock Mover extension scripts.
(function (root) {
  'use strict';
  const fallback = {
    baseCode: c => { const m = String(c || '').toUpperCase().match(/^(?:BL|BFF)?(\d+)$/); return m ? m[1].replace(/^0+(?=\d)/, '') : null; },
    sameSide: (p, c) => String(c || '').toUpperCase().startsWith(p),
    codeMatches: (p, b, c) => fallback.sameSide(p, c) && fallback.baseCode(c) === b
  };
  const mover = () => root.Mover || fallback;
  const side = c => mover().baseCode(c) !== null ? (mover().sameSide('BL', c) ? 'bl' : mover().sameSide('BFF', c) ? 'bff' : null) : null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
  function stockAvail(sub, id) {
    return (sub.productStocks || []).filter(s => String(s.stockId) === String(id)).reduce((n, s) => n + (Number(s.available) || 0), 0);
  }
  function sideAvail(product, stockId) { return ((product && product.subproducts) || []).reduce((n, s) => n + stockAvail(s, stockId), 0); }
  function stockLevel(n) {
    const v = Number(n);
    if (!Number.isFinite(v) || v <= 0) return 'out';
    return v <= 2 ? 'low' : 'ok';
  }
  function complete(card, ids) {
    const variants = new Map();
    for (const s of ['bl', 'bff']) {
      ((card[s] && card[s].subproducts) || []).forEach((v, i) => {
        const base = mover().baseCode(v.code);
        const key = base !== null && mover().sameSide(s.toUpperCase(), v.code) ? base : s + ':' + i;
        if (!variants.has(key)) variants.set(key, { name: v.name || v.code || '', blCode: null, bffCode: null, blAvail: 0, bffAvail: 0, pictureUrl: null });
        const row = variants.get(key);
        if (!row.pictureUrl && v.pictureUrl) row.pictureUrl = v.pictureUrl;
        row[s + 'Code'] = v.code;
        row[s + 'Avail'] += stockAvail(v, s === 'bl' ? ids.bolso : ids.official);
      });
    }
    return Object.assign({}, card, { variants: Array.from(variants.values()), blAvail: sideAvail(card.bl, ids.bolso), bffAvail: sideAvail(card.bff, ids.official) });
  }
  // Split only explicitly aliased variants into their own paired cards; keep the real product id.
  function pairProducts(nodes) {
    return (nodes || []).flatMap(p => {
      const aliases = mover().PAIR_ALIASES || {};
      const subs = (p.subproducts || []).filter(s => aliases[String(s.code).toUpperCase().replace(/^(BL|BFF)0*(\d+)$/, '$1$2')]);
      return subs.length === (p.subproducts || []).length && subs.length
        ? subs.map(s => ({ ...p, code: s.code, subproducts: [s] })) : [p];
    });
  }
  function buildCards(nodes, ids) {
    const cards = new Map();
    pairProducts(nodes).forEach((p, i) => {
      const s = side(p.code), base = s ? mover().baseCode(p.code) : null;
      const key = s ? 'pair:' + base : 'other:' + (p.id == null ? i : p.id);
      if (!cards.has(key)) cards.set(key, { base, bl: null, bff: null, other: null });
      cards.get(key)[s || 'other'] = p;
    });
    return Array.from(cards.values(), c => complete(c, ids));
  }
  function pickTwin(nodes, prefix, base) { return pairProducts(nodes).find(p => mover().codeMatches(prefix, base, p.code)) || null; }
  function mergeTwin(card, nodes, ids) {
    const next = Object.assign({}, card);
    if (!next.bl) next.bl = pickTwin(nodes, 'BL', card.base);
    if (!next.bff) next.bff = pickTwin(nodes, 'BFF', card.base);
    return complete(next, ids);
  }
  function normalizeFilter(mode) {
    const m = String(mode || '').trim().toLowerCase();
    if (m === 'low' || m === 'low-bff' || m === 'low_bff' || m === 'bff-low' || m === 'bff_low' || m === 'lowbff' || m === 'bfflow' || mode === 'BFF ใกล้หมด') return 'low';
    if (m === 'missing' || m === 'no-bff' || m === 'no_bff' || m === 'missing-bff' || m === 'missing_bff' || m === 'bff-missing' || m === 'bff_missing' || m === 'nobff' || m === 'missingbff' || mode === 'ยังไม่มี BFF') return 'missing';
    return 'all';
  }
  function isMissingBff(card, twinState) {
    if (!card || !card.bl || card.bff) return false;
    if (twinState == null) return Boolean(card.missingTwin || card.noBff || card.twinStatus === 'done');
    let entry;
    if (typeof twinState === 'function') entry = twinState(card);
    else if (typeof twinState.get === 'function') {
      const k1 = 'BFF:' + card.base, k2 = card.base, k3 = card.bl.code;
      entry = twinState.has(k1) ? twinState.get(k1) : twinState.has(k2) ? twinState.get(k2) : twinState.get(k3);
    } else if (typeof twinState.has === 'function') {
      return twinState.has('BFF:' + card.base) || twinState.has(card.base) || twinState.has(card.bl.code);
    } else if (typeof twinState === 'object') {
      const k1 = 'BFF:' + card.base, k2 = card.base, k3 = card.bl.code;
      entry = k1 in twinState ? twinState[k1] : k2 in twinState ? twinState[k2] : twinState[k3];
    }
    if (entry == null) return false;
    if (typeof entry === 'boolean') return entry;
    if (typeof entry === 'string') return entry === 'done' || entry === 'missing' || entry === 'none';
    if (typeof entry === 'object') return (entry.status === 'done' || entry.done === true) && !entry.product;
    return false;
  }
  function filterCards(cards, mode, twinState) {
    const arr = Array.isArray(cards) ? cards : [];
    const kind = normalizeFilter(mode);
    if (kind === 'low') return arr.filter(c => Boolean(c && c.bl && c.bff) && Number(c.bffAvail) <= 2 && Number(c.blAvail) > 0);
    if (kind === 'missing') return arr.filter(c => isMissingBff(c, twinState));
    return arr.slice();
  }
  // The other side of a card, searched like the desktop mover's findSub: plain code, 7-digit padded, bare number.
  // Shipnity's search does not find BFF0004478 for "BFF4478", so one search alone said "ยังไม่มี BFF" for a real twin.
  const TWIN_FIELDS = 'id code name price pictureUrl subproducts{id code name pictureUrl productStocks{stockId inventory available}}';
  const TWIN_QUERY = 'query($c:String){productList(search:$c,perPage:20){nodes{' + TWIN_FIELDS + '}}}';
  async function findTwin(gql, prefix, base) {
    const target = mover().pairCode ? mover().pairCode(prefix, base) : prefix + base;
    const digits = target.slice(prefix.length);
    for (const c of [...new Set([target, prefix + digits.padStart(7, '0'), digits, prefix + base, prefix + base.padStart(7, '0'), base])]) {
      const data = await gql(TWIN_QUERY, { c });
      const found = pickTwin(data && data.productList && data.productList.nodes, prefix, base);
      if (found) return found;
    }
    return null;
  }
  const listQuery = 'query($s:String,$p:Int){productList(search:$s,perPage:20,page:$p,sort:code_DESC){nodes{' + TWIN_FIELDS + '}}}';
  async function loadPage(gql, search, page) {
    return (await gql(listQuery, { s: search || 'BL', p: page })).productList.nodes;
  }
  const helpers = { buildCards, mergeTwin, pickTwin, sideAvail, esc, stockLevel, filterCards, findTwin, loadPage };
  root.BolsoMobile = helpers;
  if (typeof module !== 'undefined') module.exports = helpers;
  if (typeof document === 'undefined') return;

  const cache = new Map(), queue = [], expanded = new Set();
  const chipDefs = [
    { mode: 'all', label: 'ทั้งหมด' },
    { mode: 'low', label: 'BFF ใกล้หมด' },
    { mode: 'missing', label: 'ยังไม่มี BFF' }
  ];
  let active = 0, epoch = 0, nodes = [], ids, page = 0, more = true, loading = false, error = '', q = '', filter = 'all', timer;
  let screen, header, list, footer, input, clearBtn, chipsBar, observer;
  try { q = root.sessionStorage.getItem('bmMobileQ') || ''; } catch (_) {}
  try { filter = normalizeFilter(root.sessionStorage.getItem('bmMobileFilter')); } catch (_) {}

  function pump() {
    while (active < 4 && queue.length) {
      const job = queue.shift(); active++;
      Promise.resolve().then(() => findTwin(root.ShipnityApi.gql, job.prefix, job.base)).then(product => {
        job.product = product; job.status = 'done';
      }).catch(e => { job.status = 'error'; job.error = e.message || String(e); }).finally(() => { active--; render(); pump(); });
    }
  }
  function twin(card) {
    if (card.other || (card.bl && card.bff)) return null;
    const prefix = card.bl ? 'BFF' : 'BL', key = prefix + ':' + card.base;
    if (!cache.has(key)) { const job = { prefix, base: card.base, status: 'loading' }; cache.set(key, job); queue.push(job); }
    return cache.get(key);
  }
  function button(label, action, cls) {
    return '<button type="button" class="bm-btn' + (cls ? ' ' + cls : '') + '" data-action="' + action + '">' + label + '</button>';
  }
  function cardKey(card, p) {
    return card.base != null ? String(card.base) : 'other:' + String((p && (p.id || p.code)) || '');
  }
  // Stock box per side, tinted by level, with a word as well as the colour (ชิ้น / ใกล้หมด / หมด).
  function stockBoxHtml(card, s, missing) {
    const label = s === 'bl' ? '🏠 ร้าน · BL' : '🛍 Shopee · BFF';
    if (card[s]) {
      const n = card[s + 'Avail'], lv = stockLevel(n);
      const unit = lv === 'ok' ? 'ชิ้น' : lv === 'low' ? 'ใกล้หมด' : 'หมด';
      return '<div class="bm-stock-box bm-box-' + lv + '"><div class="bm-stock-label">' + label + '</div>' +
        '<div class="bm-stock-row"><span class="bm-stock-val">' + esc(n) + '</span><span class="bm-stock-unit">' + unit + '</span></div></div>';
    }
    if (missing) {
      return '<div class="bm-stock-box bm-box-missing"><div class="bm-stock-label">' + label + '</div>' +
        '<div class="bm-stock-row"><span class="bm-stock-missing">ยังไม่มี</span></div></div>';
    }
    return '<div class="bm-stock-box bm-box-none"><div class="bm-stock-label">' + label + '</div>' +
      '<div class="bm-stock-row"><span class="bm-stock-val">…</span></div></div>';
  }
  function pillHtml(code, n) {
    return code ? '<span class="bm-pill bm-pill-' + stockLevel(n) + '">' + esc(n) + '</span>' : '<span class="bm-pill bm-pill-none">—</span>';
  }
  function buildCardHtml(card, job, isOpen) {
    const p = card.bl || card.bff || card.other;
    const pic = (card.bl && card.bl.pictureUrl) || (card.bff && card.bff.pictureUrl) || (p && p.pictureUrl) || '';
    const missing = Boolean(job && job.status === 'done' && !job.product);
    const priceText = p && p.price != null && p.price !== '' ? '฿' + esc(p.price) : '';
    let html = '<div class="bm-summary">';
    if (pic) html += '<img class="bm-thumb" width="60" height="60" loading="lazy" alt="" src="' + esc(pic) + '">';
    else html += '<div class="bm-thumb bm-thumb-empty" aria-hidden="true">📦</div>';
    html += '<div class="bm-meta"><div class="bm-name">' + esc(p ? p.name : '') + '</div>' +
      '<div class="bm-submeta"><span class="bm-codes">' +
      [card.bl, card.bff, card.other].filter(Boolean).map(x => '<span class="bm-code">' + esc(x.code) + '</span>').join('') +
      '</span>' + (priceText ? '<span class="bm-price">' + priceText + '</span>' : '') + '</div></div></div>';

    if (!card.other) {
      html += '<div class="bm-stock">' + stockBoxHtml(card, 'bl', missing) + stockBoxHtml(card, 'bff', missing) + '</div>';

      const hasMulti = [card.bl, card.bff].some(x => x && (x.subproducts || []).length > 1) || card.variants.length > 1;
      if (hasMulti) {
        html += '<div class="bm-variants-panel' + (isOpen ? ' is-open' : '') + '">' +
          '<button type="button" class="bm-var-toggle" data-action="toggle-variants" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
          '<span>' + esc(card.variants.length) + ' แบบย่อย</span><span class="bm-var-hint">' + (isOpen ? 'ซ่อน ▴' : 'ดู ▾') + '</span></button>' +
          '<div class="bm-variants"' + (isOpen ? '' : ' hidden') + '>' +
          '<div class="bm-var-row bm-var-head"><span class="bm-var-name">แบบ</span><span class="bm-var-col">ร้าน BL</span><span class="bm-var-col">Shopee BFF</span></div>' +
          card.variants.map(v => '<div class="bm-var-row"><span class="bm-var-name">' + esc(v.name) + '</span>' +
            pillHtml(v.blCode, v.blAvail) + pillHtml(v.bffCode, v.bffAvail) + '</div>').join('') +
          '</div></div>';
      }

      if (card.bl && card.bff) {
        html += '<div class="bm-actions">' +
          button('ย้าย BL → BFF', 'bl', 'bm-btn-primary bm-grow') +
          button('BFF → BL', 'bff', 'bm-btn-outline') +
          button('＋ เติม', 'fill', 'bm-btn-soft') +
          '</div>';
      } else if (card.bl && missing) {
        html += '<div class="bm-actions">' + button('＋ สร้าง BFF ให้สินค้านี้', 'create', 'bm-btn-green bm-grow') + '</div>';
      } else if (card.bff && missing) {
        html += '<div class="bm-no-pair">ไม่มีคู่ BL</div>';
      }
      if (card.bl || card.bff) html += '<div class="bm-sub-actions">' + button('－ ลดสต็อก', 'reduce', 'bm-btn-quiet') + '</div>';
    }
    if (job && job.status === 'error') {
      html += '<div class="bm-inline-error"><div class="bm-error">โหลดไม่ได้: ' + esc(job.error) + '</div>' +
        button('ลองอีกครั้ง', 'retry', 'bm-btn-outline') + '</div>';
    }
    html += '<div class="bm-error bm-card-status" role="status"></div>';
    return html;
  }
  function bindCardEvents(el) {
    el.addEventListener('click', event => {
      const btn = event.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const card = el._card, job = el._job, key = el._key;
      if (action === 'toggle-variants') {
        if (expanded.has(key)) expanded.delete(key);
        else expanded.add(key);
        const isOpen = expanded.has(key);
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const hint = btn.querySelector('.bm-var-hint');
        if (hint) hint.textContent = isOpen ? 'ซ่อน ▴' : 'ดู ▾';
        const wrap = el.querySelector('.bm-variants-panel');
        if (wrap) wrap.classList.toggle('is-open', isOpen);
        const panel = el.querySelector('.bm-variants');
        if (panel) panel.hidden = !isOpen;
        el.dataset.sig = el._baseSig + '|' + (isOpen ? '1' : '0');
        return;
      }
      if (action === 'retry' && job) {
        job.status = 'loading'; queue.push(job); render(); pump(); return;
      }
      const method = action === 'fill' ? 'openFill' : action === 'create' ? 'openCreate' : action === 'reduce' ? 'openReduce' : 'open';
      const targetProd = action === 'bff' ? card.bff : action === 'reduce' ? (card.bl || card.bff) : card.bl;
      const code = targetProd && targetProd.code;
      const status = el.querySelector('.bm-card-status') || el.lastElementChild;
      try {
        if (!root.BolsoMoverUI || typeof root.BolsoMoverUI[method] !== 'function') throw new Error('ยังไม่พร้อมใช้งาน กรุณาลองใหม่');
        Promise.resolve(root.BolsoMoverUI[method](btn, code)).catch(e => { status.textContent = 'เปิดไม่ได้: ' + (e.message || e); });
      } catch (e) { status.textContent = 'เปิดไม่ได้: ' + e.message; }
    });
  }
  function updateChips(allCards, ready) {
    if (!chipsBar) return;
    chipDefs.forEach(def => {
      const count = filterCards(allCards, def.mode, cache).length;
      const btn = chipsBar.querySelector('button[data-filter="' + def.mode + '"]');
      if (!btn) return;
      const activeChip = filter === def.mode;
      btn.classList.toggle('is-active', activeChip);
      btn.setAttribute('aria-pressed', activeChip ? 'true' : 'false');
      const countEl = btn.querySelector('.bm-chip-count');
      if (countEl) countEl.textContent = ready === false ? '…' : String(count);
    });
  }
  function renderSkeletons() {
    if (!list) return;
    if (list.querySelector('.bm-skeleton')) return;
    let html = '';
    for (let i = 0; i < 3; i++) {
      html += '<div class="bm-card bm-skeleton" aria-hidden="true">' +
        '<div class="bm-summary"><div class="bm-skel-box bm-skel-thumb"></div>' +
        '<div class="bm-meta"><div class="bm-skel-box bm-skel-line-lg"></div><div class="bm-skel-box bm-skel-line-sm"></div></div></div>' +
        '<div class="bm-stock"><div class="bm-skel-box bm-skel-stock"></div><div class="bm-skel-box bm-skel-stock"></div></div>' +
        '<div class="bm-skel-box bm-skel-btn"></div></div>';
    }
    list.innerHTML = html;
  }
  // kind 'filter': a chip shows nothing in what is loaded; else nothing found for the search.
  function emptyHtml(kind) {
    if (kind === 'filter') {
      const title = filter === 'low' ? 'ไม่มี BFF ใกล้หมด' : 'ไม่มีสินค้าที่ยังไม่มี BFF';
      return '<div class="bm-empty"><div class="bm-empty-icon bm-empty-ok" aria-hidden="true">✓</div><div class="bm-empty-title">' + title + '</div>' +
        '<div class="bm-empty-hint">ในสินค้าที่โหลดมาตอนนี้</div>' +
        '<button type="button" class="bm-btn bm-btn-dark" data-empty="all">ดูทั้งหมด</button></div>';
    }
    return '<div class="bm-empty"><div class="bm-empty-icon" aria-hidden="true">🔎</div><div class="bm-empty-title">ไม่พบสินค้า' + (q ? ' “' + esc(q) + '”' : '') + '</div>' +
      '<div class="bm-empty-hint">ลองค้นด้วยเลขรหัส เช่น 4470 หรือชื่อสินค้า</div>' +
      (q ? '<button type="button" class="bm-btn bm-btn-outline" data-empty="clear">ล้างคำค้น</button>' : '') + '</div>';
  }
  function render() {
    if (!list) { renderFooter(); return; }
    const prevScroll = screen ? screen.scrollTop : 0;
    if (loading && !nodes.length) {
      updateChips([], false);
      renderSkeletons();
      renderFooter();
      return;
    }
    if (!ids) {
      updateChips([]);
      list.innerHTML = '';
      renderFooter();
      return;
    }
    // No search: the 'BL' query also matches names like "CABLE" — show only BL/BFF products then.
    const rawCards = buildCards(nodes, ids).filter(c => q || !c.other);
    const allCards = rawCards.map(original => {
      const job = twin(original);
      return job && job.product ? mergeTwin(original, [job.product], ids) : original;
    });
    updateChips(allCards);
    const visibleCards = filterCards(allCards, filter, cache);

    if (!visibleCards.length && nodes.length > 0 && !loading && !error) {
      list.innerHTML = emptyHtml(filter !== 'all' && allCards.length ? 'filter' : 'search');
      renderFooter();
      if (screen && screen.scrollTop !== prevScroll) screen.scrollTop = prevScroll;
      pump();
      return;
    }

    const existing = new Map();
    list.querySelectorAll('article.bm-card[data-key]').forEach(el => existing.set(el.dataset.key, el));
    const nextEls = visibleCards.map(card => {
      const p = card.bl || card.bff || card.other;
      const key = cardKey(card, p);
      const job = (card.other || (card.bl && card.bff)) ? null : cache.get((card.bl ? 'BFF:' : 'BL:') + card.base);
      const isOpen = expanded.has(key);
      const baseSig = [
        key,
        card.bl ? card.bl.code : '',
        card.bff ? card.bff.code : '',
        card.other ? card.other.code : '',
        card.blAvail,
        card.bffAvail,
        card.variants ? card.variants.length : 0,
        job ? job.status + ':' + (job.error || '') : ''
      ].join('|');
      const sig = baseSig + '|' + (isOpen ? '1' : '0');
      let el = existing.get(key);
      if (!el) {
        el = document.createElement('article');
        el.className = 'bm-card';
        el.dataset.key = key;
        bindCardEvents(el);
      }
      el._card = card;
      el._job = job;
      el._key = key;
      el._baseSig = baseSig;
      if (el.dataset.sig !== sig) {
        el.innerHTML = buildCardHtml(card, job, isOpen);
        el.dataset.sig = sig;
      }
      return el;
    });

    // Remove skeletons / empty message / stale cards and place cards in order without rebuilding unchanged DOM
    const nextSet = new Set(nextEls);
    Array.from(list.children).forEach(child => {
      if (!child.dataset || !child.dataset.key || !nextSet.has(child)) child.remove();
    });
    nextEls.forEach((el, idx) => {
      const current = list.children[idx];
      if (current !== el) list.insertBefore(el, current || null);
    });

    renderFooter();
    if (screen && screen.scrollTop !== prevScroll) screen.scrollTop = prevScroll;
    pump();
  }
  function renderFooter() {
    if (!footer) return;
    if (loading) {
      footer.innerHTML = '<div class="bm-loading"><span class="bm-spinner" aria-hidden="true"></span>กำลังโหลด…</div>';
    } else if (error) {
      footer.innerHTML = '<div class="bm-card bm-error-card"><div class="bm-error">โหลดไม่ได้: ' + esc(error) + '</div>' +
        button('ลองอีกครั้ง', 'load', 'bm-btn-outline') + '</div>';
    } else if (more) {
      footer.innerHTML = button('โหลดเพิ่ม', 'load', 'bm-btn-outline bm-btn-more');
    } else if (!nodes.length) {
      footer.innerHTML = emptyHtml('search');
    } else {
      footer.innerHTML = '';
    }
  }
  async function load(token) {
    if (loading || !more) return;
    loading = true; error = '';
    if (!nodes.length) render(); else renderFooter();
    const next = page + 1, search = q;
    try {
      const api = root.ShipnityApi;
      if (!api) throw new Error('ระบบสินค้ายังไม่พร้อม');
      const home = ids || await api.getStockIds();
      if (token !== epoch) return;
      ids = home;
      const batch = await loadPage(api.gql, search, next);
      if (token !== epoch) return;
      const seen = new Set(nodes.map(p => String(p.id)));
      nodes = nodes.concat(batch.filter(p => !seen.has(String(p.id))));
      page = next; more = batch.length >= 20;
    } catch (e) { if (token === epoch) error = e.message || String(e); }
    finally { if (token === epoch) { loading = false; render(); } }
  }
  function clearQueue() {
    while (queue.length) {
      const job = queue.pop();
      const key = job.prefix + ':' + job.base;
      if (cache.get(key) === job) cache.delete(key);
    }
  }
  function reset() { epoch++; clearQueue(); nodes = []; page = 0; more = true; loading = false; error = ''; load(epoch); }
  function setFilter(mode) {
    const nextMode = normalizeFilter(mode);
    if (nextMode === filter) return;
    filter = nextMode;
    try { root.sessionStorage.setItem('bmMobileFilter', filter); } catch (_) {}
    render();
  }
  function clearSearch() {
    input.value = '';
    q = '';
    clearBtn.hidden = true;
    try { root.sessionStorage.setItem('bmMobileQ', ''); } catch (_) {}
    clearTimeout(timer);
    reset();
  }
  // "ล้างคำค้น" / "ดูทั้งหมด" in an empty state (list or footer). true when the click was one of them.
  function emptyAction(e) {
    const b = e.target.closest('button[data-empty]');
    if (!b) return false;
    if (b.dataset.empty === 'clear') clearSearch();
    else setFilter('all');
    return true;
  }
  function mount() {
    if (!document.body) return;
    if (!document.getElementById('bm-mobile-style')) {
      const style = document.createElement('style'); style.id = 'bm-mobile-style';
      style.textContent = `
#bm-mobile{position:fixed;inset:0;z-index:2147482500;background:#f3f4f6;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:"Noto Sans Thai","Sukhumvit Set",-apple-system,sans-serif;color:#111827;font-size:15px;line-height:1.45}
#bm-mobile[hidden]{display:none}
#bm-mobile *{box-sizing:border-box}
#bm-mobile .bm-header{position:sticky;top:0;background:#fff;padding:12px 16px;display:flex;flex-direction:column;gap:10px;z-index:10;border-bottom:1px solid #e5e7eb;transition:box-shadow .15s ease}
#bm-mobile .bm-header.is-scrolled{box-shadow:0 4px 12px rgba(17,24,39,.08);border-bottom-color:transparent}
#bm-mobile .bm-header-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
#bm-mobile .bm-title{font-size:22px;font-weight:700;color:#111827;margin:0;line-height:1.25}
#bm-mobile .bm-legend{font-size:12px;color:#6b7280}
#bm-mobile .bm-web{min-height:44px;padding:8px 12px;border:none;border-radius:10px;background:#f3f4f6;color:#374151;font:inherit;font-size:13px;font-weight:500;cursor:pointer;flex-shrink:0}
#bm-mobile .bm-search-wrap{position:relative;display:flex;align-items:center;width:100%}
#bm-mobile .bm-search-icon{position:absolute;left:12px;font-size:15px;pointer-events:none;line-height:1}
#bm-mobile .bm-search-input{min-width:0;width:100%;min-height:46px;font:inherit;font-size:16px;color:#111827;background:#f3f4f6;padding:10px 46px 10px 38px;border:1px solid #e5e7eb;border-radius:12px;outline:none}
#bm-mobile .bm-search-input::placeholder{color:#9ca3af}
#bm-mobile .bm-search-input:focus{border:2px solid #2563eb;padding:9px 45px 9px 37px}
#bm-mobile .bm-search-input::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none;display:none}
#bm-mobile .bm-clear{position:absolute;right:2px;width:44px;height:44px;padding:0;border:none;background:transparent;font:inherit;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
#bm-mobile .bm-clear span{width:28px;height:28px;border-radius:50%;background:#d1d5db;color:#fff;font-size:13px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
#bm-mobile .bm-clear[hidden]{display:none}
#bm-mobile .bm-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;-ms-overflow-style:none}
#bm-mobile .bm-chips::-webkit-scrollbar{display:none}
#bm-mobile .bm-chip{min-height:40px;padding:6px 10px;border:1px solid #e5e7eb;border-radius:999px;background:#fff;color:#111827;font:inherit;font-size:13px;font-weight:600;white-space:nowrap;display:inline-flex;align-items:center;gap:5px;cursor:pointer;flex-shrink:0}
#bm-mobile .bm-chip-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
#bm-mobile .bm-chip-count{display:inline-block;min-width:20px;padding:1px 7px;border-radius:999px;background:#f3f4f6;color:#4b5563;font-size:12px;font-weight:700;text-align:center}
#bm-mobile .bm-chip[data-filter="low"] .bm-chip-dot{background:#f59e0b}
#bm-mobile .bm-chip[data-filter="low"] .bm-chip-count{background:#fef3c7;color:#b45309}
#bm-mobile .bm-chip[data-filter="missing"] .bm-chip-dot{background:#8b5cf6}
#bm-mobile .bm-chip[data-filter="missing"] .bm-chip-count{background:#ede9fe;color:#6d28d9}
#bm-mobile .bm-chip.is-active{background:#111827;border-color:#111827;color:#fff}
#bm-mobile .bm-chip.is-active .bm-chip-count{background:rgba(255,255,255,.2);color:#fff}
#bm-mobile .bm-list{display:flex;flex-direction:column;gap:12px;padding:12px 12px 0}
#bm-mobile .bm-card{padding:14px;background:#fff;border-radius:16px;box-shadow:0 1px 3px rgba(17,24,39,.06);overflow-wrap:anywhere;display:flex;flex-direction:column;gap:12px}
#bm-mobile .bm-summary{display:flex;gap:12px;align-items:flex-start}
#bm-mobile .bm-thumb{width:60px;height:60px;border-radius:12px;object-fit:cover;flex-shrink:0;background:#f3f4f6}
#bm-mobile .bm-thumb-empty{display:flex;align-items:center;justify-content:center;font-size:24px;border:1px solid #e5e7eb}
#bm-mobile .bm-meta{min-width:0;flex:1;display:flex;flex-direction:column;gap:6px}
#bm-mobile .bm-name{font-size:16px;font-weight:600;color:#111827;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#bm-mobile .bm-submeta{display:flex;align-items:center;justify-content:space-between;gap:6px}
#bm-mobile .bm-codes{display:flex;flex-wrap:wrap;gap:6px;min-width:0}
#bm-mobile .bm-code{padding:2px 6px;border-radius:6px;background:#f3f4f6;color:#4b5563;font-size:12px;font-weight:500}
#bm-mobile .bm-price{font-size:15px;font-weight:700;color:#111827;flex-shrink:0}
#bm-mobile .bm-stock{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#bm-mobile .bm-stock-box{border:1px solid #e5e7eb;background:#f9fafb;border-radius:12px;padding:8px 12px 10px}
#bm-mobile .bm-stock-label{font-size:12px;font-weight:500;color:#4b5563}
#bm-mobile .bm-stock-row{display:flex;align-items:baseline;gap:6px;margin-top:2px}
#bm-mobile .bm-stock-val{font-size:26px;font-weight:700;line-height:1.2}
#bm-mobile .bm-stock-unit{font-size:12px;font-weight:600}
#bm-mobile .bm-box-ok{background:#f0fdf4;border-color:#bbf7d0;color:#15803d}
#bm-mobile .bm-box-low{background:#fffbeb;border-color:#fde68a;color:#b45309}
#bm-mobile .bm-box-out{background:#fef2f2;border-color:#fecaca;color:#dc2626}
#bm-mobile .bm-box-none{color:#9ca3af}
#bm-mobile .bm-box-missing{background:#fff;border:1px dashed #c4b5fd}
#bm-mobile .bm-stock-missing{font-size:18px;font-weight:700;color:#6d28d9;line-height:1.6}
#bm-mobile .bm-variants-panel{border:1px solid #e5e7eb;border-radius:12px;overflow:hidden}
#bm-mobile .bm-var-toggle{width:100%;min-height:44px;padding:0 12px;border:none;background:#f9fafb;color:#111827;font:inherit;font-size:14px;font-weight:600;display:flex;align-items:center;justify-content:space-between;cursor:pointer}
#bm-mobile .bm-variants-panel.is-open .bm-var-toggle{border-bottom:1px solid #e5e7eb}
#bm-mobile .bm-var-hint{font-size:13px;font-weight:500;color:#2563eb}
#bm-mobile .bm-variants[hidden]{display:none}
#bm-mobile .bm-var-row{display:flex;align-items:center;gap:8px;padding:8px 12px;border-top:1px solid #f3f4f6;font-size:14px}
#bm-mobile .bm-var-head{border-top:none;padding-top:6px;padding-bottom:6px;font-size:12px;font-weight:500;color:#6b7280}
#bm-mobile .bm-var-name{flex:1;min-width:0}
#bm-mobile .bm-var-col{width:72px;text-align:center;flex-shrink:0}
#bm-mobile .bm-pill{width:72px;flex-shrink:0;text-align:center;padding:3px 0;border-radius:999px;font-weight:700}
#bm-mobile .bm-pill-ok{background:#dcfce7;color:#15803d}
#bm-mobile .bm-pill-low{background:#fef3c7;color:#b45309}
#bm-mobile .bm-pill-out{background:#fee2e2;color:#dc2626}
#bm-mobile .bm-pill-none{background:#f3f4f6;color:#9ca3af}
#bm-mobile .bm-actions{display:flex;gap:8px}
#bm-mobile .bm-sub-actions{display:flex;margin-top:-4px}
#bm-mobile .bm-btn{min-height:46px;padding:0 12px;border-radius:12px;border:1px solid transparent;background:#fff;color:#111827;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap}
#bm-mobile .bm-grow{flex:1;min-width:0}
#bm-mobile .bm-btn-primary{background:#2563eb;color:#fff;font-size:15px}
#bm-mobile .bm-btn-outline{border-color:#d1d5db;color:#374151}
#bm-mobile .bm-btn-soft{background:#eff6ff;color:#1d4ed8}
#bm-mobile .bm-btn-green{background:#16a34a;color:#fff;font-size:15px}
#bm-mobile .bm-btn-dark{background:#111827;color:#fff;min-height:44px;padding:0 18px}
#bm-mobile .bm-btn-quiet{min-height:38px;padding:0 14px;border-radius:10px;border-color:#e5e7eb;color:#6b7280;font-size:13px;font-weight:500}
#bm-mobile .bm-btn-more{min-width:160px}
#bm-mobile .bm-btn:active{filter:brightness(.95)}
#bm-mobile .bm-no-pair{padding:10px;border-radius:10px;background:#f9fafb;color:#6b7280;font-size:13px;text-align:center}
#bm-mobile .bm-inline-error{display:flex;flex-direction:column;gap:8px}
#bm-mobile .bm-error{color:#dc2626;font-size:13px}
#bm-mobile .bm-card-status:empty{display:none}
#bm-mobile .bm-footer{padding:16px 12px;text-align:center;padding-bottom:calc(20px + env(safe-area-inset-bottom))}
#bm-mobile .bm-loading{display:inline-flex;align-items:center;justify-content:center;gap:8px;color:#6b7280;font-size:14px;min-height:44px}
#bm-mobile .bm-spinner{width:16px;height:16px;border:2px solid #d1d5db;border-top-color:#2563eb;border-radius:50%;display:inline-block;animation:bm-spin .7s linear infinite}
#bm-mobile .bm-empty{padding:28px 20px 20px;background:#fff;border-radius:16px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px}
#bm-mobile .bm-empty-icon{font-size:34px;line-height:1.2}
#bm-mobile .bm-empty-ok{color:#16a34a;font-weight:700}
#bm-mobile .bm-empty-title{font-size:17px;font-weight:700;color:#111827}
#bm-mobile .bm-empty-hint{font-size:13px;color:#6b7280;margin-bottom:6px}
#bm-mobile .bm-error-card{align-items:center;text-align:center}
@keyframes bm-spin{to{transform:rotate(360deg)}}
@keyframes bm-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
#bm-mobile .bm-skel-box{background:linear-gradient(90deg,#e5e7eb 25%,#f3f4f6 50%,#e5e7eb 75%);background-size:200% 100%;animation:bm-shimmer 1.4s ease-in-out infinite;border-radius:6px}
#bm-mobile .bm-skel-thumb{width:60px;height:60px;border-radius:12px;flex-shrink:0}
#bm-mobile .bm-skel-line-lg{height:16px;width:75%;margin-top:4px}
#bm-mobile .bm-skel-line-sm{height:12px;width:45%;margin-top:4px}
#bm-mobile .bm-skel-stock{height:64px;border-radius:12px}
#bm-mobile .bm-skel-btn{height:46px;border-radius:12px}
`;
      document.head.appendChild(style);
    }
    screen = document.createElement('section'); screen.id = 'bm-mobile'; screen.setAttribute('aria-label', 'สินค้า Bolso');
    const chipsHtml = chipDefs.map(def => {
      const isAct = filter === def.mode;
      return '<button type="button" class="bm-chip' + (isAct ? ' is-active' : '') + '" data-filter="' + def.mode + '" aria-pressed="' + (isAct ? 'true' : 'false') + '">' +
        (def.mode === 'all' ? '' : '<span class="bm-chip-dot" aria-hidden="true"></span>') +
        '<span>' + esc(def.label) + '</span><span class="bm-chip-count">…</span></button>';
    }).join('');
    screen.innerHTML =
      '<header class="bm-header">' +
        '<div class="bm-header-top"><div><h1 class="bm-title">สินค้า</h1><div class="bm-legend">BL = ร้าน · BFF = Shopee</div></div>' +
          '<button type="button" class="bm-web">🌐 เว็บ Shipnity</button></div>' +
        '<div class="bm-search-wrap">' +
          '<span class="bm-search-icon" aria-hidden="true">🔍</span>' +
          '<input type="search" class="bm-search-input" aria-label="ค้นหารหัส หรือชื่อสินค้า" placeholder="ค้นหารหัส หรือชื่อสินค้า">' +
          '<button type="button" class="bm-clear" aria-label="ล้างคำค้น" hidden><span aria-hidden="true">✕</span></button>' +
        '</div>' +
        '<div class="bm-chips" role="group" aria-label="ตัวกรองสินค้า">' + chipsHtml + '</div>' +
      '</header>' +
      '<div class="bm-list"></div>' +
      '<div class="bm-footer" role="status"></div>';
    document.body.appendChild(screen);
    header = screen.querySelector('.bm-header');
    input = screen.querySelector('.bm-search-input'); input.value = q;
    clearBtn = screen.querySelector('.bm-clear'); clearBtn.hidden = !q;
    chipsBar = screen.querySelector('.bm-chips');
    list = screen.querySelector('.bm-list');
    footer = screen.querySelector('.bm-footer');

    screen.addEventListener('scroll', () => {
      if (header) header.classList.toggle('is-scrolled', screen.scrollTop > 2);
    }, { passive: true });

    screen.querySelector('.bm-web').onclick = () => { root.location.hash = ''; };

    input.addEventListener('input', () => {
      q = input.value;
      clearBtn.hidden = !q;
      try { root.sessionStorage.setItem('bmMobileQ', q); } catch (_) {}
      clearTimeout(timer); epoch++; clearQueue(); loading = true; renderFooter();
      timer = setTimeout(reset, 400);
    });

    clearBtn.addEventListener('click', clearSearch);

    chipsBar.addEventListener('click', e => {
      const btn = e.target.closest('button[data-filter]');
      if (btn) setFilter(btn.dataset.filter);
    });

    list.addEventListener('click', emptyAction);
    footer.addEventListener('click', e => { if (!emptyAction(e) && e.target.closest('button')) load(epoch); });

    if (typeof root.IntersectionObserver === 'function') {
      observer = new root.IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting) && page > 0 && !loading && more && !error) {
          load(epoch);
        }
      }, { root: screen, rootMargin: '200px' });
      observer.observe(footer);
    }

    reset();
  }
  function sync() {
    const loc = root.location;
    document.documentElement?.toggleAttribute('data-bolso-report-page', loc.hostname === 'www.shipnity.com' && /^\/reports\/(?:table_report|report2)/.test(loc.pathname));
    const visible = loc.hostname === 'www.shipnity.com' && /^\/product\/p\/?$/.test(loc.pathname) && loc.hash === '#bolso-mobile';
    if (visible && !screen) mount();
    if (screen) screen.hidden = !visible;
  }
  root.addEventListener('hashchange', sync);
  root.addEventListener('popstate', sync);
  root.navigation?.addEventListener('currententrychange', sync);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync, { once: true });
  else sync();
})(typeof window !== 'undefined' ? window : globalThis);

;
// ---- app: order-stock.js
// The order form can sell only from bolso. A matching BFF variant is a possible
// replenishment source, never an order line, even if it has stock in both warehouses.
(function (root) {
  if (!root.__bolsoNativeEngine) return;
  const { Mover, ShipnityApi: api } = root;
  const text = value => String(value == null ? '' : value).trim();
  const stockName = side => Mover.SIDES[side].stockName.toLowerCase();
  const blocked = new Set();
  const changed = () => new Error('ข้อมูลสินค้า ราคา หรือคลังเปลี่ยนแล้ว กรุณาค้นหาใหม่');
  const checkFirst = () => Object.assign(new Error('มีรายการย้ายที่ยังไม่ทราบผล กรุณาตรวจสต๊อกใน Shipnity ก่อนย้ายอีกครั้ง'), { checkStock: true });

  // Batch twin lookups instead of fetching each variant on the UI thread.
  const fields = 'nodes{id code name pictureUrl subproducts{id code name price pictureUrl productStocks{stockId available stock{name}}}}';
  async function products(terms) {
    const nodes = [];
    const queries = [...new Set(terms)];
    for (let at = 0; at < queries.length; at += 8) {
      const group = queries.slice(at, at + 8);
      const vars = {};
      const selections = group.map((term, i) => {
        vars['q' + i] = term;
        return 'p' + i + ':productList(search:$q' + i + ',perPage:30){' + fields + '}';
      });
      const params = Object.keys(vars).map(key => '$' + key + ':String');
      const data = await api.gql('query(' + params.join(',') + '){' + selections.join(' ') + '}', vars);
      group.forEach((_, i) => nodes.push(...data['p' + i].nodes));
    }
    return nodes;
  }

  function codes(prefix, base) {
    const code = Mover.pairCode(prefix, base);
    return [code, prefix + code.slice(prefix.length).padStart(7, '0')];
  }

  function warehouse(variant, side) {
    const rows = (variant.productStocks || []).filter(row =>
      text(row.stock && row.stock.name).toLowerCase() === stockName(side));
    if (rows.length !== 1 || !text(rows[0].stockId) || !text(rows[0].available)) return null;
    const { stockId, stock, available } = rows[0];
    if (!Number.isSafeInteger(+available) || +available < 0) return null;
    return { stockId: text(stockId), warehouse: text(stock.name), available: +available };
  }

  // Keep every distinct variant for a base, including those without usable stock,
  // so a duplicate never silently becomes the selected source or destination.
  function collect(nodes, pairs, items, twinsOnly = false) {
    for (const p of nodes) {
      for (const v of p.subproducts || []) {
        const id = text(v.id);
        const code = text(v.code);
        const official = /^BFF/i.test(text(p.code)) || /^BFF/i.test(code);
        const side = official ? 'official' : 'bolso';
        const prefix = Mover.SIDES[side].prefix;
        const base = Mover.baseCode(code);
        const paired = base && Mover.sameSide(prefix, p.code) && Mover.codeMatches(prefix, base, code);
        if ((!paired && official) || (twinsOnly && (!paired || !pairs.has(base)))) continue;
        const stock = warehouse(v, side);
        const item = id && stock && { id, code, ...stock };
        if (paired) {
          if (!pairs.has(base)) pairs.set(base, { bolso: new Map(), official: new Map() });
          pairs.get(base)[side].set(text(p.id) + ':' + id, item);
        }
        if (official || !item || !text(v.price) || !Number.isFinite(+v.price) || +v.price < 0) continue;
        Object.assign(item, {
          name: text(p.name), option: text(v.name), code: code || text(p.code), price: +v.price,
          pictureUrl: text(v.pictureUrl), productPicture: text(p.pictureUrl)
        });
        items.set(id, item);
      }
    }
  }

  function sourceFor(pair) {
    if (!pair || pair.bolso.size !== 1 || pair.official.size !== 1) return null;
    const [to] = pair.bolso.values();
    const [from] = pair.official.values();
    if (!to || !from || to.id === from.id || to.stockId === from.stockId || to.price == null) return null;
    const { id, code, stockId, available } = from;
    return { id, code, stockId, available };
  }

  async function search(keyword) {
    if (!text(keyword)) throw new Error('กรอกชื่อหรือรหัสสินค้า');
    const pairs = new Map(), items = new Map();
    const term = text(keyword);
    const sku = /^(BL|BFF)\d+$/i.exec(term);
    const query = sku ? [term, ...codes(sku[1].toUpperCase(), Mover.baseCode(term))] : [term];
    collect(await products(query), pairs, items);
    const twins = [];
    for (const [base, pair] of pairs) {
      if (twins.length >= 60) break;
      if (!pair.bolso.size) twins.push(...codes('BL', base));
      if (!pair.official.size) twins.push(...codes('BFF', base));
    }
    if (twins.length) collect(await products(twins), pairs, items, true);
    let missingBolso = false;
    for (const [base, pair] of pairs) {
      const source = sourceFor(pair);
      if (source && source.available > 0 && !blocked.has(base)) {
        const [item] = pair.bolso.values();
        item.source = source;
      }
      if (pair.official.size && ![...pair.bolso.values()].some(item => item && item.price != null)) missingBolso = true;
    }
    return { items: [...items.values()].filter(item => item.available > 0 || item.source), missingBolso };
  }

  function matches(item, expected) {
    return item && item.id === expected.id && item.code === expected.code && item.stockId === expected.stockId;
  }

  async function exact(base, request) {
    const pairs = new Map([[base, { bolso: new Map(), official: new Map() }]]);
    const terms = [request.code, request.source.code, ...codes('BL', base), ...codes('BFF', base)];
    collect(await products(terms), pairs, new Map(), true);
    const pair = pairs.get(base);
    const source = sourceFor(pair);
    const [item] = pair.bolso.values();
    if (!matches(item, request) || item.price !== request.price || !matches(source, request.source)) throw changed();
    return { item, source };
  }

  function verifySub(sub, expected, side, ids, min) {
    const stock = sub && Mover.stockOf(sub, expected.stockId);
    if (!sub || !text(sub.productId) || text(sub.id) !== expected.id || text(sub.code) !== expected.code ||
        !Mover.sameSide(Mover.SIDES[side].prefix, sub.productCode) || text(ids[side]) !== expected.stockId ||
        text(stock.name).toLowerCase() !== stockName(side) || !Number.isSafeInteger(+stock.available) ||
        +stock.available < min) throw changed();
  }

  async function move(request) {
    const { code, source, qty } = request;
    const base = Mover.baseCode(code);
    if (!base || !Mover.codeMatches('BL', base, code) || !source || !Mover.codeMatches('BFF', base, source.code) ||
        !Number.isSafeInteger(qty) || qty <= 0) throw new Error('ตรวจสอบรหัสสินค้าและจำนวนที่ต้องการย้าย');
    if (blocked.has(base)) throw checkFirst();
    const unknown = await root.BolsoJournal.openUnknown();
    if (unknown.some(op => op.steps.some(step => [request.id, source.id].includes(text(step.subId))))) throw checkFirst();
    const before = await exact(base, request);
    if (before.source.available < qty) throw new Error('BFF เหลือ ' + before.source.available + ' ชิ้น กรุณาค้นหาใหม่');
    const [row] = await api.plan([{ base, qty }], 'official');
    if (!row.ok) throw new Error(row.error);
    if (row.needSupplier) throw new Error('ยังไม่ได้ย้าย กรุณาเลือกผู้ขายเพื่อย้ายจากหน้าสินค้า');
    const ids = await api.getStockIds();
    if (row.from !== 'official' || row.to !== 'bolso' || row.qty !== qty) throw changed();
    verifySub(row.toSub, request, 'bolso', ids, 0);
    verifySub(row.fromSub, source, 'official', ids, qty);
    row.checkOrderSource = (fresh, warehouses) => {
      verifySub(fresh, source, 'official', warehouses, qty);
      if (text(fresh.productId) !== text(row.fromSub.productId) || text(warehouses.bolso) !== request.stockId) throw changed();
    };
    try {
      // The existing mover owns FIFO, supplier, compensation, and journal writes.
      await api.moveRow(row);
    } catch (e) {
      const steps = e.op && e.op.steps || [];
      const removed = steps.some(step => step.action === 'REMOVE' && step.state === 'ok');
      const restored = steps.some(step => step.action === 'ADD' && step.state === 'ok' && text(step.subId) === source.id);
      if (e.stop || e.unknownOutcome || (removed && !restored)) {
        blocked.add(base);
        throw checkFirst();
      }
      throw e;
    }
    try {
      const after = await exact(base, request);
      if (after.item.available !== before.item.available + qty ||
          after.source.available !== before.source.available - qty) throw changed();
      if (after.source.available > 0) after.item.source = after.source;
      return { moved: true, item: after.item };
    } catch (_) {
      return { moved: true, error: 'ย้ายแล้ว แต่ยืนยันยอดคงเหลือไม่ได้ กรุณาค้นหาใหม่ อย่ากดย้ายซ้ำ' };
    }
  }

  root.BolsoOrderStock = { search, move };
})(window);

;
// ---- app: native-bridge.js
// App-only data and dialog adapters for the blank, same-origin WebView.
(function (root) {
  if (!root.__bolsoNativeEngine) return;

  const mobile = root.BolsoMobile;
  const health = root.BolsoNativeHealth;
  let sample, reportSample, key, healthRead, healthState, activeFix, activeDialog, loginRedirects = 0;
  root.BolsoNativeFetch = async function (url, ...args) {
    const response = await root.fetch(url, ...args);
    const path = url.startsWith('/') ? url : new URL(url).pathname;
    if ((path === '/get_csrf_token' || path === '/api/graphql') && response.redirected &&
        /\/(?:login|log-in|sign_in|signin|sign-in)(?:[/?#]|$)/i.test(response.url)) loginRedirects++;
    return response;
  };

  function errorResult(error, before) {
    const message = String(error && (error.message || error) || '');
    return { error: message, loginNeeded: loginRedirects !== before ||
      /\b401\b|\bunauthenticated\b|\bunauthorized\b|กรุณาเข้าสู่ระบบ Shipnity|no (?:active )?session|(?:login|sign.?in) required|not (?:logged|signed) in/i.test(message) ||
      /CSRF token.*\(403\)/i.test(message) };
  }

  async function loadProducts({ search = '', page = 1, firstPage = page } = {}) {
    const before = loginRedirects;
    try {
      search = search.trim();
      const api = root.ShipnityApi;
      const ids = sample ? sample.ids : await api.getStockIds();
      const nodes = [];
      let more = false;
      const matches = sample && sample.nodes.filter(p =>
        [p.code, p.name, ...p.subproducts.map(s => s.code)].some(s => s.toLowerCase().includes(search.toLowerCase())));
      const pageSize = sample ? 3 : 20;
      for (let p = firstPage; p <= page; p++) {
        const batch = sample ? matches.slice((p - 1) * pageSize, p * pageSize) : await mobile.loadPage(api.gql, search, p);
        nodes.push(...batch);
        more = sample ? matches.length > p * pageSize : batch.length >= pageSize;
        if (!more) { page = p; break; }
      }
      const cards = mobile.buildCards(nodes, ids).filter(c => search || !c.other);
      let next = 0;
      await Promise.all(Array.from({ length: Math.min(4, cards.length) }, async () => {
        while (next < cards.length) {
          const i = next++;
          const card = cards[i];
          if (card.other || (card.bl && card.bff)) continue;
          const prefix = card.bl ? 'BFF' : 'BL';
          try {
            const twin = sample ? mobile.pickTwin(sample.nodes, prefix, card.base) : await mobile.findTwin(api.gql, prefix, card.base);
            if (twin) cards[i] = mobile.mergeTwin(card, [twin], ids);
            else card.missingTwin = true;
          } catch (e) {
            const failure = errorResult(e, before);
            if (failure.loginNeeded) throw e;
            card.twinError = failure.error;
          }
        }
      }));
      const low = new Set(mobile.filterCards(cards, 'low'));
      const missing = new Set(mobile.filterCards(cards, 'missing'));
      for (const card of cards) {
        card.key = card.base == null ? 'other:' + (card.other.id || card.other.code) : 'pair:' + card.base;
        card.lowBff = low.has(card);
        card.missingBff = missing.has(card);
      }
      return { search, page, more, nodes, ids, cards };
    } catch (e) {
      return errorResult(e, before);
    }
  }

  function formatHealth(data) {
    const row = document.createElement('div');
    const sections = health.sections.map(({ key, icon, title, hint, open }) => {
      const list = (data.result && data.result[key]) || [];
      const rows = list.map((item, i) => {
        row.innerHTML = health.info(key, item);
        const text = [...row.childNodes].map(node => node.textContent.trim()).filter(Boolean).join(' · ');
        const fix = health.fixLabel(key, item);
        const move = key === 'bffOut' || key === 'lowCover' ? (item.product || item.blCode || null) : null;
        return { i, text, fix, move };
      });
      return { key, icon, title, hint, open: !!open, count: rows.length, rows };
    });
    return { total: data.total, result: data.result, sections };
  }

  async function readHealth() {
    const before = loginRedirects;
    try {
      if (!sample) await health.show(true);
      const data = sample ? sample.health : health.result();
      if (data.error) throw new Error(data.error);
      if (!sample) healthState = data.result;
      return formatHealth(data);
    } catch (e) {
      return errorResult(e, before);
    } finally {
      if (!sample) health.hide();
    }
  }

  function loadHealth() {
    if (!healthRead) healthRead = (activeFix ? activeFix.then(readHealth) : readHealth()).finally(() => { healthRead = null; });
    return healthRead;
  }

  async function fixRow(id, section, i) {
    if (sample) { send(id, { ok: false, text: 'ตัวอย่าง', halted: null }); return; }
    if (activeFix || activeDialog || healthRead || orderBusy) {
      send(id, { ok: false, text: 'กำลังทำงานอื่นอยู่', halted: health.halted() || null });
      return;
    }
    const current = health.result();
    if (!healthState || !current.result || current.result !== healthState) {
      if (current.result && !current.error) {
        const refreshed = formatHealth(current);
        healthState = current.result;
        send(id, { ok: false, text: 'ข้อมูลถูกโหลดใหม่แล้ว กรุณากดอีกครั้ง', halted: health.halted() || null, total: refreshed.total, sections: refreshed.sections });
      } else {
        send(id, { ok: false, text: 'ยังไม่ได้โหลดข้อมูลล่าสุด กรุณากดโหลดใหม่', halted: health.halted() || null });
      }
      return;
    }
    if (health.halted()) {
      send(id, { ok: false, text: health.halted(), halted: health.halted() });
      return;
    }
    const list = current.result[section];
    const item = list && list[i];
    if (!item || !health.fixLabel(section, item)) {
      send(id, { ok: false, text: 'ไม่พบรายการที่แก้ได้', halted: health.halted() || null });
      return;
    }
    const before = loginRedirects;
    let done;
    activeFix = new Promise(resolve => { done = resolve; });
    try {
      await health.fixOne(section, i);
      root.BolsoShim.flushAll();
      const st = health.status(section, i) || {};
      const halted = health.halted() || null;
      if (!st.ok) {
        const err = errorResult(st.text || 'แก้ไม่สำเร็จ', before);
        if (err.loginNeeded) {
          send(id, { ok: false, text: err.error, halted, loginNeeded: true, error: err.error });
          return;
        }
      }
      send(id, { ok: !!st.ok, text: st.text || halted || 'แก้ไม่สำเร็จ', halted });
    } catch (e) {
      const err = errorResult(e, before);
      send(id, { ok: false, text: err.error, halted: health.halted() || null, loginNeeded: err.loginNeeded, error: err.error });
    } finally {
      activeFix = null;
      done();
    }
  }

  function send(id, data) {
    root.BolsoAndroid.nativeResult(key, id, JSON.stringify(data));
  }

  let orderBusy = false;
  async function orderStock(id, options) {
    if (!key || sample || activeFix || activeDialog || healthRead || orderBusy) {
      send(id, { error: sample ? 'โหมดตัวอย่าง' : 'กำลังทำงานอื่นอยู่' });
      return;
    }
    const before = loginRedirects;
    orderBusy = true;
    let result;
    try {
      if (options.action === 'search') result = await root.BolsoOrderStock.search(options.keyword);
      else if (options.action === 'move') result = await root.BolsoOrderStock.move(options);
      else result = { error: 'คำสั่งไม่ถูกต้อง' };
    } catch (e) {
      result = errorResult(e, before);
      if (e && e.checkStock) result.unknown = true;
    } finally {
      orderBusy = false;
      if (options && options.action === 'move') {
        try { root.BolsoShim.flushAll(); } catch (_) {}
      }
    }
    send(id, result);
  }

  async function openAction(id, action, code) {
    if (activeDialog || activeFix || orderBusy || sample) { send(id, { closed: true }); return; }
    const isHealth = action === 'health';
    const ui = root.BolsoMoverUI;
    if (!isHealth && (!code || !['open', 'openFill', 'openCreate', 'openReduce'].includes(action) || !ui || !ui[action])) {
      send(id, { fallback: true });
      return;
    }
    const dialogId = isHealth ? 'bolso-health' : 'bolso-mover-pop';
    const element = () => document.getElementById(dialogId);
    let cancelled = false, dialog, observer;
    try {
      if (healthRead) {
        activeDialog = dialog = { close: () => {
          cancelled = true;
          activeDialog = null;
          send(id, { closed: true });
        } };
        await healthRead;
        if (cancelled) return;
        activeDialog = dialog = null;
      }
      const before = loginRedirects;
      const opening = isHealth ? health.show() : ui[action](null, code);
      if (!element()) throw new Error('dialog missing');
      observer = new MutationObserver(() => {
        if (!element() && !document.getElementById('bolso-mover-pop')) finish({ closed: true });
      });
      function finish(data) {
        observer.disconnect();
        activeDialog = null;
        root.BolsoShim.flushAll();
        send(id, data);
      }
      activeDialog = dialog = { close: () => {
        const pop = document.getElementById('bolso-mover-pop');
        const dialog = pop || element();
        const close = dialog && dialog.querySelector(pop ? '[data-act="close"]' : '[data-close]');
        if (close) close.click();
      } };
      observer.observe(document.body, { childList: true, subtree: true });
      await opening;
      if (!element()) return;
      const error = isHealth ? health.result().error : root.BolsoNativeMover.error();
      if (error) {
        const result = errorResult(error, before);
        if (result.loginNeeded) {
          activeDialog.close();
          finish(result);
        }
      }
    } catch (e) {
      // A dialog that already opened may have started work. Keep its normal close path.
      if (!cancelled && !element() && (!dialog || activeDialog === dialog)) {
        if (observer) observer.disconnect();
        activeDialog = null;
        send(id, { fallback: true });
      }
    }
  }

  // Warming Home never loads the catalog or order history. A foreground request
  // owns the report, including errors, login state and the full snapshot.
  let activeReport;
  function warmReport() {
    if (!key || sample || reportSample || orderBusy || activeDialog || activeFix || healthRead || activeReport) return;
    root.BolsoReportData.warmToday();
  }

  function clearReportWarm() {
    activeReport = null;
    root.BolsoReportData?.clearWarm();
  }

  async function loadReport(screen, options) {
    const before = loginRedirects;
    try {
      if (reportSample) return screen === 'report' ? reportSample.report : reportSample.storefront;
      const api = root.BolsoReportData;
      const data = screen === 'report' ? await api.load(options) : await api.storefront(options);
      return data || { error: 'กรุณาโหลดรายงานใหม่' };
    } catch (e) {
      const result = errorResult(e, before);
      if (!result.loginNeeded && (!e || e.name !== 'AbortError') && root.ShipnityApi && typeof root.ShipnityApi.gql === 'function') {
        try {
          await root.ShipnityApi.gql('query{productList(perPage:1){nodes{code}}}');
        } catch (probeError) {
          if (errorResult(probeError, before).loginNeeded) return { error: result.error, loginNeeded: true };
        }
        return errorResult(e, before);
      }
      return result;
    }
  }

  async function requestReport(id, screen, options) {
    if (screen !== 'report' || !options?.previewToday || options.warehouse ||
        options.dailyMonth || options.section || options.range !== 'year') {
      if (screen === 'report') clearReportWarm();
      send(id, await loadReport(screen, options));
      return;
    }
    // Returning Home and immediately reopening must not cancel and restart the
    // long stock and channel reads. Only the latest subscriber gets the result.
    const now = new Date();
    const businessDay = root.BolsoReport.bangkokTodayISO(now) + '/' + root.BolsoReport.dayClosed(now);
    if (options.useWarm && activeReport?.day === businessDay && now - activeReport.start < 60000) {
      activeReport.id = id;
      if (activeReport.preview) send(id, { todayPreview: activeReport.preview });
      return;
    }
    const job = activeReport = { id, day: businessDay, start: now };
    const onToday = preview => {
      if (activeReport !== job) return;
      job.preview = preview;
      send(job.id, { todayPreview: preview });
    };
    const result = await loadReport(screen, { ...options, onToday });
    if (activeReport !== job) return;
    activeReport = null;
    send(job.id, result);
  }

  root.BolsoNative = {
    configure(storeKey, fixture, reportFixture) { key = storeKey; sample = fixture; reportSample = reportFixture; },
    loadProducts,
    loadHealth,
    async request(id, screen, options) {
      if (screen === 'report' || screen === 'report-storefront') await requestReport(id, screen, options);
      else send(id, screen === 'products' ? await loadProducts(options) : await loadHealth());
    },
    warmReport,
    clearReportWarm,
    openAction,
    orderStock,
    fixRow,
    closeAction() { if (activeDialog) activeDialog.close(); },
  };
})(window);

;
})();
