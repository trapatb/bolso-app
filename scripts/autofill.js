(function () {
  if (window.__bolsoApp_autofill) return;
  window.__bolsoApp_autofill = true;
  var chrome = window.BolsoShim.make("autofill", "1.34.1");
  var style = document.createElement("style");
  style.textContent = "#bolso-autofill {\n  position: fixed;\n  right: 16px;\n  bottom: 84px;\n  z-index: 2147483000;\n  font-family: -apple-system, \"Sukhumvit Set\", \"Noto Sans Thai\", sans-serif;\n  font-size: 14px;\n  color: #1f2937;\n}\n#bolso-autofill button { font: inherit; cursor: pointer; }\n#bolso-autofill .ba-fab { border: none; border-radius: 999px; padding: 10px 16px; font-weight: 700; color: #fff; background: #0ea5e9; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2); }\n#bolso-autofill .ba-panel { width: 360px; max-height: 70vh; display: flex; flex-direction: column; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18); overflow: hidden; }\n#bolso-autofill .ba-wide { width: 440px; }\n#bolso-autofill .ba-head { display: flex; align-items: center; gap: 6px; padding: 10px 12px; border-bottom: 1px solid #f3f4f6; }\n#bolso-autofill .ba-head b { flex: 1; }\n#bolso-autofill .ba-x { border: none; background: #f3f4f6; border-radius: 6px; width: 28px; height: 28px; }\n#bolso-autofill .ba-list { overflow-y: auto; padding: 0 10px 10px; }\n#bolso-autofill .ba-card { display: block; padding: 10px; margin-top: 8px; border: 1px solid #e5e7eb; border-radius: 8px; }\n#bolso-autofill .ba-card.ba-picked { border-color: #0ea5e9; }\n#bolso-autofill .ba-backdrop { display: none; }\n#bolso-autofill .ba-badge { display: inline-block; background: #fff; color: #0284c7; border-radius: 999px; padding: 1px 8px; font-size: 12px; font-weight: 700; margin-left: 4px; }\n#bolso-autofill .ba-toast { margin-bottom: 8px; padding: 8px 12px; border-radius: 8px; background: #0f172a; color: #fff; font-size: 13px; font-weight: 600; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2); }\n#bolso-autofill .ba-bar { display: flex; justify-content: space-between; align-items: center; padding: 6px 12px 0; font-size: 12px; color: #374151; }\n#bolso-autofill .ba-all { border: none; background: none; color: #0284c7; font-weight: 600; padding: 0; }\n#bolso-autofill .ba-retry { margin-top: 6px; padding: 3px 10px; border: 1px solid #fca5a5; border-radius: 999px; background: #fff; color: #b91c1c; font-size: 12px; }\n#bolso-autofill .ba-pick { display: flex; gap: 10px; align-items: flex-start; cursor: pointer; }\n#bolso-autofill .ba-pick > div { flex: 1; min-width: 0; }\n#bolso-autofill .ba-dim { opacity: 0.6; }\n#bolso-autofill .ba-row { display: flex; justify-content: space-between; gap: 8px; }\n#bolso-autofill .ba-addr { font-size: 13px; color: #4b5563; margin: 4px 0; word-break: break-word; }\n#bolso-autofill .ba-go { border: none; border-radius: 8px; padding: 6px 12px; color: #fff; background: #0ea5e9; font-weight: 600; }\n#bolso-autofill .ba-go:disabled { background: #9ca3af; cursor: default; }\n#bolso-autofill .ba-foot { padding: 8px 12px; border-top: 1px solid #f3f4f6; font-size: 12px; color: #6b7280; display: flex; flex-direction: column; gap: 6px; }\n#bolso-autofill .ba-note { margin: 8px 10px 0; padding: 8px; border-radius: 8px; background: #fef2f2; color: #b91c1c; font-size: 13px; }\n#bolso-autofill .ba-empty { padding: 16px 4px; color: #6b7280; text-align: center; }\n#bolso-autofill .ba-chips { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 12px 0; font-size: 12px; }\n#bolso-autofill .ba-chip { background: #f3f4f6; border-radius: 999px; padding: 2px 8px; cursor: pointer; }\n#bolso-autofill .ba-tag { display: inline-block; font-size: 11px; background: #eef2ff; color: #3730a3; border-radius: 4px; padding: 1px 6px; margin: 2px 4px 0 0; }\n#bolso-autofill .ba-warn { background: #fef3c7; color: #92400e; }\n#bolso-autofill .ba-done { background: #dcfce7; color: #166534; }\n/* LINE: keep clear of the Shipnity side panel on the right */\n#bolso-autofill.ba-line { right: 420px; bottom: 110px; }\n#bolso-autofill .ba-bad { background: #fee2e2; color: #991b1b; font-weight: 600; }\n#bolso-autofill .ba-flash { margin: 4px 0 6px; padding: 6px 8px; border-radius: 6px; font-size: 12px; }\n#bolso-autofill .ba-flash.ba-remote { background: #fee2e2; color: #991b1b; font-weight: 600; }\n#bolso-autofill .ba-flash.ba-tourism { background: #fef3c7; color: #92400e; }\n#bolso-autofill .ba-flash small { font-weight: 400; }\n#bolso-autofill .ba-sec { margin-top: 10px; }\n#bolso-autofill .ba-sec > b { display: block; font-size: 13px; color: #374151; }\n#bolso-autofill .ba-prod { padding: 8px; margin-top: 6px; border: 1px solid #e5e7eb; border-radius: 8px; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }\n#bolso-autofill .ba-said { width: 100%; font-size: 13px; color: #4b5563; }\n#bolso-autofill .ba-prod select { flex: 1; min-width: 0; max-width: 100%; padding: 4px; border: 1px solid #d1d5db; border-radius: 6px; font: inherit; font-size: 13px; }\n#bolso-autofill .ba-prod input[type=number] { width: 52px; padding: 4px; border: 1px solid #d1d5db; border-radius: 6px; font: inherit; }\n#bolso-autofill .ba-qty-ask { width: 100%; padding: 6px; border-radius: 6px; background: #fef3c7; color: #92400e; font-size: 12px; }\n#bolso-autofill .ba-qty-ask button { margin: 4px 4px 0 0; padding: 3px 8px; border: 1px solid #d97706; border-radius: 6px; background: #fff; color: #92400e; font: inherit; cursor: pointer; }\n#bolso-autofill .ba-empty-s { font-size: 12px; color: #92400e; }\n#bolso-autofill .ba-sec .ba-go { margin-top: 8px; width: 100%; }\n#bolso-autofill .ba-ok { margin: 8px 10px 0; padding: 8px; border-radius: 8px; background: #dcfce7; color: #166534; font-size: 13px; }\n#bolso-autofill .ba-card-text { width: 100%; box-sizing: border-box; margin-top: 6px; padding: 6px; border: 1px solid #d1d5db; border-radius: 6px; font: inherit; font-size: 13px; resize: vertical; }\n#bolso-autofill .ba-pay { background: #16a34a; }\n#bolso-autofill .ba-auto { margin: 8px 10px 0; background: #f59e0b; font-size: 15px; padding: 8px 12px; }\n#bolso-autofill .ba-fabs { display: flex; gap: 8px; align-items: center; }\n#bolso-autofill .ba-toggle { border: 1px solid #d1d5db; border-radius: 999px; padding: 6px 12px; background: #fff; color: #6b7280; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12); }\n#bolso-autofill .ba-toggle.ba-on { background: #f59e0b; border-color: #f59e0b; color: #fff; }\n#bolso-autofill .ba-head .ba-toggle { box-shadow: none; padding: 3px 10px; font-size: 12px; }\n/* ⚡ ออโต้ at the top of the Whalebox page, left of Chat Orders' status pill (right is set by chat.js) */\n#bolso-autofill-top { position: fixed; top: 8px; right: 16px; z-index: 2147483000; font-family: -apple-system, \"Sukhumvit Set\", \"Noto Sans Thai\", sans-serif; }\n#bolso-autofill-top button { font: inherit; cursor: pointer; border: 1px solid #d1d5db; border-radius: 999px; padding: 3px 12px; background: #fff; color: #6b7280; font-weight: 600; font-size: 12px; }\n#bolso-autofill-top .ba-on { background: #f59e0b; border-color: #f59e0b; color: #fff; }\n\n/* Android app only (added to the autofill bundle by bundle.js): turns booking.js's panel into a phone bottom sheet\n   matching design/shipping-screens.png (390px wide). Chrome on the computer never loads this file. */\n#bolso-autofill {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 16px;\n  z-index: 2147483000;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  pointer-events: none;\n  font-family: \"Noto Sans Thai\", system-ui, -apple-system, sans-serif;\n  font-size: 14px;\n  color: #0f172a;\n}\n#bolso-autofill > * { pointer-events: auto; }\n\n/* Floating blue pill button at the bottom with a waiting-order count badge (frame 1) */\n#bolso-autofill .ba-fab {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  border: none;\n  border-radius: 999px;\n  padding: 12px 18px;\n  font-size: 15px;\n  font-weight: 700;\n  color: #fff;\n  background: #1d4ed8;\n  box-shadow: 0 8px 24px rgba(29, 78, 216, 0.35);\n}\n#bolso-autofill .ba-badge {\n  display: inline-block;\n  background: #fff;\n  color: #1d4ed8;\n  border-radius: 999px;\n  padding: 2px 10px;\n  font-size: 12px;\n  font-weight: 700;\n  line-height: 1.4;\n}\n\n/* Dark top toast shown right after filling orders into Shippop / iShip (frame 4) */\n#bolso-autofill .ba-toast {\n  position: fixed;\n  top: 14px;\n  left: 14px;\n  right: 14px;\n  max-width: 390px;\n  margin: 0 auto;\n  padding: 12px 16px;\n  border-radius: 14px;\n  background: #0f172a;\n  color: #f8fafc;\n  font-size: 14px;\n  font-weight: 600;\n  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.32);\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n#bolso-autofill .ba-toast::before {\n  content: \"✓\";\n  color: #22c55e;\n  font-weight: 800;\n  font-size: 16px;\n}\n\n/* Bottom sheet + dim backdrop (frames 2–4) */\n#bolso-autofill .ba-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.45);\n}\n#bolso-autofill .ba-panel,\n#bolso-autofill .ba-panel.ba-wide {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  width: 100%;\n  max-width: 480px;\n  max-height: 85vh;\n  margin: 0 auto;\n  background: #fff;\n  border: none;\n  border-radius: 22px 22px 0 0;\n  box-shadow: 0 -8px 32px rgba(15, 23, 42, 0.22);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n#bolso-autofill .ba-panel::before {\n  content: \"\";\n  width: 38px;\n  height: 4px;\n  border-radius: 999px;\n  background: #cbd5e1;\n  margin: 10px auto 2px;\n  flex-shrink: 0;\n}\n#bolso-autofill .ba-head {\n  padding: 10px 16px 8px;\n  border-bottom: none;\n  align-items: center;\n  gap: 8px;\n}\n#bolso-autofill .ba-head b {\n  font-size: 17px;\n  line-height: 1.3;\n  color: #0f172a;\n}\n#bolso-autofill .ba-x {\n  width: 34px;\n  height: 34px;\n  border-radius: 999px;\n  background: #f1f5f9;\n  color: #334155;\n  font-size: 16px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n\n/* Channel filter chips */\n#bolso-autofill .ba-chips {\n  padding: 2px 16px 10px;\n  gap: 8px;\n  border-bottom: 1px solid #f1f5f9;\n}\n#bolso-autofill .ba-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  color: #475569;\n  font-size: 13px;\n  font-weight: 500;\n}\n#bolso-autofill .ba-chip:has(input:checked),\n#bolso-autofill .ba-chip.ba-on {\n  background: #eff6ff;\n  border-color: #93c5fd;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n#bolso-autofill .ba-chip input {\n  accent-color: #1d4ed8;\n  margin: 0;\n}\n\n/* \"เลือกแล้ว N จาก M · เลือกทั้งหมด\" bar (Shippop) */\n#bolso-autofill .ba-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 16px 4px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #0f172a;\n}\n#bolso-autofill .ba-all {\n  border: none;\n  background: none;\n  color: #1d4ed8;\n  font-weight: 700;\n  font-size: 13px;\n  padding: 2px 4px;\n}\n\n/* Order cards */\n#bolso-autofill .ba-list {\n  padding: 4px 16px 14px;\n  background: #f8fafc;\n  flex: 1;\n  overflow-y: auto;\n}\n#bolso-autofill .ba-card {\n  padding: 12px 14px;\n  margin-top: 10px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 14px;\n  background: #fff;\n}\n#bolso-autofill .ba-card:has(input:checked),\n#bolso-autofill .ba-card.ba-picked {\n  border-color: #1d4ed8;\n  background: #f8faff;\n  box-shadow: 0 0 0 1px rgba(29, 78, 216, 0.12);\n}\n#bolso-autofill .ba-pick input {\n  width: 18px;\n  height: 18px;\n  margin-top: 2px;\n  accent-color: #1d4ed8;\n  flex-shrink: 0;\n}\n#bolso-autofill .ba-row b {\n  font-size: 15px;\n  color: #0f172a;\n}\n#bolso-autofill .ba-row span {\n  font-size: 13px;\n  color: #475569;\n  font-variant-numeric: tabular-nums;\n}\n#bolso-autofill .ba-addr {\n  font-size: 13px;\n  color: #334155;\n  margin: 4px 0 6px;\n}\n#bolso-autofill .ba-tag {\n  font-size: 12px;\n  padding: 2px 8px;\n  border-radius: 6px;\n  background: #f1f5f9;\n  color: #334155;\n  font-weight: 500;\n}\n#bolso-autofill .ba-tag.ba-warn {\n  background: #fef3c7;\n  color: #b45309;\n  font-weight: 600;\n}\n#bolso-autofill .ba-tag.ba-bad {\n  background: #fee2e2;\n  color: #b91c1c;\n  font-weight: 600;\n}\n#bolso-autofill .ba-tag.ba-done {\n  background: #dcfce7;\n  color: #15803d;\n  font-weight: 600;\n}\n\n/* Error note + retry button */\n#bolso-autofill .ba-note {\n  margin: 10px 16px 0;\n  padding: 12px 14px;\n  border-radius: 12px;\n  border: 1px solid #fecaca;\n  background: #fef2f2;\n  color: #991b1b;\n  font-size: 13px;\n  line-height: 1.45;\n}\n#bolso-autofill .ba-retry {\n  margin-top: 8px;\n  padding: 6px 12px;\n  border-radius: 999px;\n  border: 1px solid #fca5a5;\n  background: #fff;\n  color: #b91c1c;\n  font-size: 13px;\n  font-weight: 600;\n}\n\n/* Sticky footer + primary blue action button */\n#bolso-autofill .ba-foot {\n  padding: 12px 16px 16px;\n  border-top: 1px solid #e2e8f0;\n  background: #fff;\n  gap: 8px;\n  align-items: center;\n  text-align: center;\n}\n#bolso-autofill .ba-go {\n  width: 100%;\n  padding: 14px 16px;\n  border-radius: 14px;\n  background: #1d4ed8;\n  color: #fff;\n  font-size: 16px;\n  font-weight: 700;\n}\n#bolso-autofill .ba-go:disabled {\n  background: #c7d2fe;\n  color: #fff;\n}\n";
  (document.head || document.documentElement).appendChild(style);
// ---- flash-areas.js
// Flash Express surcharge areas, copied from https://www.flashexpress.com/fle/outer/remote (2026-10-31).
// Row: postcode|อำเภอ|จังหวัด|ตำบล,ตำบล,…  A postcode can be only partly in the list, so the ตำบล decides.
// Refresh by re-copying that page when Flash changes it (the page sits behind a bot check, so it can't be fetched live).
(function (root) {
  const REMOTE = `
71180|ทองผาภูมิ|กาญจนบุรี|ชะแล,ท่าขนุน,ลิ่นถิ่น,ปิล๊อก,สหกรณ์นิคม,ห้วยเขย่ง,หินดาด
71240|สังขละบุรี|กาญจนบุรี|ปรังเผล,ไล่โว่,หนองลู
50260|ดอยเต่า|เชียงใหม่|บงตัน,ดอยเต่า,ท่าเดื่อ,มืดกา,บ้านแอ่น,โปงทุ่ง
50270|แม่แจ่ม|เชียงใหม่|แม่นาจร,แม่ศึก,กองแขก,ช่างเคิ่ง,ปางหินฝน,ท่าผา,บ้านทับ
50310|อมก๋อย|เชียงใหม่|ยางเปียง,แม่ตื่น,ม่อนจอง,สบโขง,นาเกียน,อมก๋อย
50350|เวียงแหง|เชียงใหม่|เปียงหลวง,เมืองแหง,แสนไห
55130|ทุ่งช้าง|น่าน|ปอน,งอบ,และ,ทุ่งช้าง
55130|เฉลิมพระเกียรติ|น่าน|ห้วยโก๋น,ขุนน่าน
55220|บ่อเกลือ|น่าน|บ่อเกลือเหนือ,บ่อเกลือใต้,ภูฟ้า,ดงพญา
58110|แม่สะเรียง|แม่ฮ่องสอน|บ้านกาศ,แม่สะเรียง,แม่คง,แม่เหาะ,แม่ยวม,เสาหิน,ป่าแป๋
58110|สบเมย|แม่ฮ่องสอน|ป่าโปง,แม่สามแลบ,สบเมย,แม่คะตวน,กองก๋อย,แม่สวด
58120|แม่ลาน้อย|แม่ฮ่องสอน|แม่ลาน้อย,แม่ลาหลวง,ท่าผาปุ้ม,แม่โถ,ห้วยห้อม,แม่นาจาง,สันติคีรี,ขุนแม่ลาน้อย
58130|ปาย|แม่ฮ่องสอน|เวียงใต้,เวียงเหนือ,แม่นาเติง,แม่ฮี้,ทุ่งยาว,เมืองแปง,โป่งสา
58130|กัลยาณิวัฒนา|เชียงใหม่|บ้านจันทร์,แม่แดด,แจ่มหลวง
58140|ขุนยวม|แม่ฮ่องสอน|แม่อูคอ,แม่กิ๊,แม่ยวมน้อย,ขุนยวม,แม่เงา,เมืองปอน
58150|ปางมะผ้า|แม่ฮ่องสอน|นาปู่ป้อม,สบป่อง,ถ้ำลอด,ปางมะผ้า
63170|อุ้มผาง|ตาก|อุ้มผาง,แม่จัน,หนองหลวง,โมโกร,แม่ละมุ้ง,แม่กลอง
67260|น้ำหนาว|เพชรบูรณ์|โคกมน,น้ำหนาว,วังกวาง,หลักด่าน
63150|ท่าสองยาง|ตาก|แม่ต้าน,ท่าสองยาง,แม่หละ,แม่สอง,แม่อุสุ,แม่วะหลวง
82150|คุระบุรี|พังงา|บางวัน,เกาะพระทอง,แม่นางขาว,คุระ
94000|เมืองปัตตานี|ปัตตานี|รูสะมิแล,กะมิยอ,บาราโหม,บาราเฮาะ,ปะกาฮะรัง,อาเนาะรู,ปุยุด,คลองมานิง,ตันหยงลุโละ,สะบารัง,ตะลุโบะ,บานา,จะบังติกอ
94110|สายบุรี|ปัตตานี|ตะลุบัน,ตะบิ้ง,ปะเสยะวอ,บางเก่า,บือเระ,เตราะบอน,กะดุนง,ละหาร,มะนังดาลำ,แป้น
94120|โคกโพธิ์|ปัตตานี|ป่าบอน,ทรายขาว,โคกโพธิ์,นาเกตุ,บางโกระ,ช้างให้ตก,ท่าเรือ,มะกรูด
94130|ปะนาเระ|ปัตตานี|ปะนาเระ,ท่าข้าม,บ้านนอก,ท่าน้ำ,คอกกระบือ,พ่อมิ่ง,บ้านกลาง,บ้านน้ำบ่อ,ดอน
94140|ทุ่งยางแดง|ปัตตานี|ปากู,ตะโละแมะนา,พิเทน,น้ำดำ
94140|มายอ|ปัตตานี|มายอ,ถนน,ตรัง,ลุโบะยิไร,กระเสาะ,เกาะจัน,ปะโด,สาคอบน,สาคอใต้,สะกำ,ปานัน,กระหวะ
94150|ยะหริ่ง|ปัตตานี|บางปู,ตะโละ,ตันหยงดาลอ,ตาแกะ,ตอหลัง,ตาลีอายร์,ยามู,สาบัน,จะรัง,ปิยามุมัง,หนองแรต,ปุลากง,มะนังยง,ราตาปันยัง,แหลมโพธิ์,ตะโละกาโปร์,ตันหยงจึงงา
94160|ยะรัง|ปัตตานี|สะดาวา,กอลำ,ระแว้ง,ปิตูมุดี,ยะรัง,สะนอ,วัด,เมาะมาวี,กระโด,ประจัน,คลองใหม่,เขาตูม
94170|หนองจิก|ปัตตานี|ดาโต๊ะ,ตุยง,ท่ากำชำ,บ่อทอง,คอลอตันหยง,ดอนรัก,บางเขา,ปุโละปุโย,เกาะเปาะ,บางตาวา,ยาบี,ลิปะสะโง
94180|แม่ลาน|ปัตตานี|แม่ลาน,ม่วงเตี้ย,ป่าไร่
94180|โคกโพธิ์|ปัตตานี|ปากล่อ,ทุ่งพลา,ควนโนรี,นาประดู่
94220|ไม้แก่น|ปัตตานี|ไทรทอง,ไม้แก่น,ตะโละไกรทอง,ดอนทราย
94230|กะพ้อ|ปัตตานี|กะรุบี,ตะโละดือรามัน,ปล่องหอย
95000|เมืองยะลา|ยะลา|ยุโป,ตาเซะ,ยะลา,ท่าสาป,หน้าถ้ำ,เปาะเส้ง,สะเตง,บุดี,บันนังสาเรง,สะเตงนอก
95000|กรงปินัง|ยะลา|ปุโรง,กรงปินัง,สะเอะ,ห้วยกระทิง
95110|เบตง|ยะลา|เบตง,ยะรม,อัยเยอร์เวง,ธารน้ำทิพย์,ตาเนาะแมเราะ
95120|กาบัง|ยะลา|กาบัง,บาละ
95120|ยะหา|ยะลา|กาตอง,ตาชี,บาโงยซิแน,บาโร๊ะ,ปะแต,ยะหา,ละแอ
95130|บันนังสตา|ยะลา|เขื่อนบางลาง,ตลิ่งชัน,ตาเนาะปูเต๊ะ,ถ้ำทะลุ,บันนังสตา,บาเจาะ
95140|รามัน|ยะลา|เกะรอ,เนินงาม,โกตาบารู,กอตอตือร๊ะ,ตะโล๊ะหะลอ,ท่าธง,บาโงย,บาลอ,บือมัง,ยะต๊ะ,วังพญา,อาซ่อง,กายูบอเกาะ,กาลอ,กาลูปัง,จะกว๊ะ
95150|ธารโต|ยะลา|ธารโต,คีรีเขต,บ้านแหร
96000|เมืองนราธิวาส|นราธิวาส|บางนาค,ลำภู,มะนังตายอ,บางปอ,กะลุวอ,กะลุวอเหนือ,โคกเคียน
96110|ตากใบ|นราธิวาส|เจ๊ะเห,ไพรวัน,พร่อน,บางขุนทอง,ศาลาใหม่,เกาะสะท้อน,นานาค,โฆษิต
96120|สุไหงโก-ลก|นราธิวาส|ปาเสมัส,ปูโยะ,มูโนะ,สุไหงโก-ลก
96130|ระแงะ|นราธิวาส|ตันหยงมัส,ตันหยงลิมอ,กาลิซา,บาโงสะโต,เฉลิม,มะรือโบตก,บองอ
96130|เจาะไอร้อง|นราธิวาส|จวบ,บูกิต,มะรือโบออก
96140|สุไหงปาดี|นราธิวาส|โต๊ะเด็ง,ปะลุรู,สุไหงปาดี,ริโก๋,กาวะ,สากอ
96150|รือเสาะ|นราธิวาส|สุวารี,รือเสาะ,สาวอ,สามัคคี,เรียง,บาตง,ลาโละ,รือเสาะออก,โคกสะตอ
96160|แว้ง|นราธิวาส|เอราวัณ,กายูคละ,แม่ดง,แว้ง,โละจูด,ฆอเลาะ
96170|บาเจาะ|นราธิวาส|บาเจาะ,ลุโบะสาวอ,กาเยาะมาตี,ปะลุกาสาเมาะ,บาเระเหนือ,บาเระใต้
96180|ยี่งอ|นราธิวาส|ยี่งอ,จอเบาะ,ลุโบะบือซา,ละหาร,ลุโบะบายะ,ตะปอเยาะ
96190|สุคิริน|นราธิวาส|ภูเขาทอง,มาโมง,ร่มไทร,สุคิริน,เกียร์
96210|ศรีสาคร|นราธิวาส|ซากอ,ศรีสาคร,ตะมะยูง,เชิงคีรี,กาหลง,ศรีบรรพต
96220|จะแนะ|นราธิวาส|จะแนะ,ดุซงญอ,ผดุงมาตร,ช้างเผือก
96220|ระแงะ|นราธิวาส|บองอ
94190|มายอ|ปัตตานี|ลางา,กระหวะ
94190|ยะหริ่ง|ปัตตานี|บาโลย,ตันหยงจึงงา
94190|ปะนาเระ|ปัตตานี|ควน,ดอน
94190|สายบุรี|ปัตตานี|ทุ่งคล้า
95160|เมืองยะลา|ยะลา|ลำใหม่,ลำพะยา,พร่อน,ลิดล
95170|ธารโต|ยะลา|แม่หวาด`;

  // Tourism economic zone: +30 ฿ for 0-7 kg (islands: fixed +30 ฿)
  const TOURISM = `
20120|เกาะสีชัง|ชลบุรี|ท่าเทววงษ์
20150|บางละมุง|ชลบุรี|นาเกลือ,หนองปรือ
20260|บางละมุง|ชลบุรี|หนองปรือ
21160|เมืองระยอง|ระยอง|เพ
23000|เกาะกูด|ตราด|เกาะกูด,เกาะหมาก
23170|เกาะช้าง|ตราด|เกาะช้าง,เกาะช้างใต้
81000|เมืองกระบี่|กระบี่|กระบี่น้อย,ปากน้ำ,ทับปริก,เขาคราม,เขาทอง,ไสไทย,คลองประสงค์,กระบี่ใหญ่,หนองทะเล,อ่าวนาง
81120|เกาะลันตา|กระบี่|เกาะกลาง,คลองยาง
81130|เหนือคลอง|กระบี่|เกาะศรีบอยา
81150|เกาะลันตา|กระบี่|เกาะลันตาใหญ่,เกาะลันตาน้อย,ศาลาด่าน
81180|เมืองกระบี่|กระบี่|หนองทะเล,อ่าวนาง
81210|เมืองกระบี่|กระบี่|อ่าวนาง
82000|เมืองพังงา|พังงา|เกาะปันหยี
82110|ตะกั่วป่า|พังงา|บางนายสี,โคกเคียน,ตะกั่วป่า,บางไทร,ตำตัว,บางม่วง
82130|ตะกั่วทุ่ง|พังงา|ถ้ำ,กระโสม,กะไหล,คลองเคียน,ท่าอยู่
82140|ตะกั่วทุ่ง|พังงา|หล่อยูง,โคกกลอย,ท่าอยู่,คลองเคียน
82160|เกาะยาว|พังงา|เกาะยาวน้อย,เกาะยาวใหญ่
82190|ตะกั่วป่า|พังงา|เกาะคอเขา,คึกคัก,บางม่วง
82220|ตะกั่วป่า|พังงา|คึกคัก
83000|เกาะยาว|พังงา|พรุใน
83000|เมืองภูเก็ต|ภูเก็ต|ตลาดใหญ่,เกาะแก้ว,รัษฎา,วิชิต,ตลาดเหนือ,ฉลอง
83100|เมืองภูเก็ต|ภูเก็ต|กะรน,ราไวย์
83110|ถลาง|ภูเก็ต|ป่าคลอก,ศรีสุนทร,เชิงทะเล,เทพกระษัตรี,ไม้ขาว,สาคู
83120|กะทู้|ภูเก็ต|กะทู้,กมลา
83130|เมืองภูเก็ต|ภูเก็ต|ราไวย์,ฉลอง
83150|กะทู้|ภูเก็ต|ป่าตอง,กะทู้,กมลา
84140|เกาะสมุย|สุราษฎร์ธานี|ลิปะน้อย,หน้าเมือง,ตลิ่งงาม,อ่างทอง
84220|ดอนสัก|สุราษฎร์ธานี|ดอนสัก
84220|เกาะสมุย|สุราษฎร์ธานี|อ่างทอง
84280|เกาะพะงัน|สุราษฎร์ธานี|เกาะพะงัน,บ้านใต้
84310|เกาะสมุย|สุราษฎร์ธานี|มะเร็ต
84320|เกาะสมุย|สุราษฎร์ธานี|บ่อผุด
84330|เกาะสมุย|สุราษฎร์ธานี|แม่น้ำ
84360|เกาะพะงัน|สุราษฎร์ธานี|เกาะเต่า
85000|เมืองระนอง|ระนอง|ปากน้ำ,เกาะพยาม
91000|เมืองสตูล|สตูล|ปูยู,เกาะสาหร่าย,ตำมะลัง
92110|กันตัง|ตรัง|เกาะลิบง
92120|ปะเหลียน|ตรัง|เกาะสุกร`;

  function index(text) {
    const byPc = {};
    for (const line of text.trim().split('\n')) {
      const [pc, district, province, subs] = line.split('|');
      (byPc[pc] = byPc[pc] || []).push({ district, province, subs: subs.split(',') });
    }
    return byPc;
  }
  const AREAS = [
    { kind: 'remote', label: 'Flash พื้นที่ห่างไกล', byPc: index(REMOTE) },
    { kind: 'tourism', label: 'Flash พื้นที่ท่องเที่ยว (+30฿)', byPc: index(TOURISM) },
  ];

  // Whether a ตำบล/แขวง name appears in the address as a word (after ต. / ตำบล / แขวง or at a word boundary).
  function mentions(address, sub) {
    const a = ' ' + address.replace(/\s+/g, ' ') + ' ';
    const s = sub.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(?:ต\\.|ตำบล|แขวง|\\s)\\s*' + s + '(?=\\s|อ\\.|อำเภอ|เขต|,|$)').test(a);
  }

  // → null, or { kind, label, sure, where }. sure=false when only the postcode matches
  // (that postcode is partly in the list and the ตำบล couldn't be confirmed).
  function check(postcode, address) {
    const pc = String(postcode || '').trim();
    for (const area of AREAS) {
      const groups = area.byPc[pc];
      if (!groups) continue;
      for (const g of groups) {
        const sub = g.subs.find((s) => mentions(address || '', s));
        if (sub) return { kind: area.kind, label: area.label, sure: true, where: `ต.${sub} อ.${g.district} จ.${g.province}` };
      }
      return { kind: area.kind, label: area.label, sure: false, where: groups.map((g) => `อ.${g.district}`).join(' / ') };
    }
    return null;
  }

  const api = { check };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FlashAreas = api;
})(typeof self !== 'undefined' ? self : this);

;
// ---- channels.js
// Which Shipnity sales channels (order.contactMethod) the Shippop / iShip lists tick by default.
// Chat channels the shop answers itself; LINE MyShop shows up in Shipnity as "Line Shopping".
// Pure functions: loaded as a content script (self.BoChannels) and by node tests (module.exports).
(function (root) {
  const DEFAULT_CHANNELS = ['instagram', 'line_oa', 'facebook', 'Line Shopping', ''];
  // channels added to the defaults after the first release: added once to a list the staff already saved
  const ADDED_LATER = ['Line Shopping'];

  // saved: the staff's saved list (or undefined); added: the ADDED_LATER entries already handed out
  // → { channels, added, changed }
  function withDefaults(saved, added) {
    if (!Array.isArray(saved)) return { channels: DEFAULT_CHANNELS.slice(), added: ADDED_LATER.slice(), changed: false };
    const done = Array.isArray(added) ? added : [];
    const fresh = ADDED_LATER.filter((c) => !done.includes(c));
    if (!fresh.length) return { channels: saved, added: done, changed: false };
    const channels = saved.concat(fresh.filter((c) => !saved.includes(c)));
    return { channels, added: done.concat(fresh), changed: true };
  }

  const api = { DEFAULT_CHANNELS, ADDED_LATER, withDefaults };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BoChannels = api;
})(typeof self !== 'undefined' ? self : this);

;
// ---- ready.js
// Pure rules for which Shipnity orders are ready to book on Shippop (normal) vs iShip (COD / SPX / EMS).
// Loaded as a content script (self.BoReady), in the service worker (importScripts), and in node tests (module.exports).
(function (root) {
  const nodeFlash = typeof module !== 'undefined' && module.exports ? require('./flash-areas.js') : null;
  const READY = ['PRINT', 'PACK']; // paid, not shipped yet
  const isCod = (o) => /COD/i.test(o.shippingType || '');
  // Shopee Xpress (used when Flash charges a remote-area fee) goes through iShip, COD or not
  const isSpx = (o) => /shopee|spx/i.test(o.shippingType || '');
  // EMS (Thailand Post) goes through iShip too (owner 2026-11-30), COD or not
  const isEms = (o) => /(^|[^a-z])ems([^a-z]|$)|อีเอ็มเอส/i.test(o.shippingType || '');
  const wants = {
    shippop: (o) => !isCod(o) && !isSpx(o) && !isEms(o),
    iship: (o) => isCod(o) || isSpx(o) || isEms(o),
  };

  function products(o) {
    return (o.purchases || []).map((p) => p.name + (p.quantity > 1 ? ' x' + p.quantity : '')).join(', ');
  }

  function flash(o, check) {
    const fn = check || (root && root.FlashAreas && root.FlashAreas.check) || (nodeFlash && nodeFlash.check);
    return fn ? fn(o.postcode, o.addressWithoutZipcode) : null;
  }

  function isDefault(o, channels, sent, flashCheck) {
    // a confirmed Flash remote area is left unticked: it should go by Shopee Xpress instead
    const f = flash(o, flashCheck);
    return (
      READY.includes(o.status) &&
      (channels || []).includes(o.contactMethod || '') &&
      !(sent && sent[o.invoiceNumber]) &&
      (isSpx(o) || isEms(o) || !(f && f.kind === 'remote' && f.sure))
    );
  }

  function readyLists(orders, channels, sent, flashCheck) {
    const base = (orders || [])
      .filter((o) => o.status !== 'CLOSED' && o.shippingType !== 'หน้าร้าน' && isDefault(o, channels, sent, flashCheck))
      .sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0));
    return {
      shippop: base.filter(wants.shippop),
      iship: base.filter(wants.iship),
    };
  }

  const api = { READY, isCod, isSpx, isEms, wants, products, flash, isDefault, readyLists };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BoReady = api;
})(typeof self !== 'undefined' ? self : this);

;
// ---- shippop-view.js
// Shared Shippop list parsing for the content script, service worker and Node tests.
(function (root) {
  const entities = { amp: '&', nbsp: ' ', ensp: ' ', emsp: ' ', thinsp: ' ', lt: '<', gt: '>', quot: '"',
    apos: "'", period: '.', comma: ',', hyphen: '-', ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’' };
  const text = (s) => s.replace(/\s+/g, ' ').trim();
  function cellText(html) {
    return text(html.replace(/<br\b[^>]*>/gi, ' ').replace(/<[^>]*>/g, '')
      .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, key) => {
        if (key[0] !== '#') return Object.hasOwn(entities, key) ? entities[key] : entity;
        const value = /^#x/i.test(key) ? parseInt(key.slice(2), 16) : Number(key.slice(1));
        return value > 0 && value <= 0x10ffff ? String.fromCodePoint(value) : entity;
      }));
  }

  function* tables(html) {
    let doc;
    if (typeof DOMParser !== 'undefined') {
      try {
        doc = new DOMParser().parseFromString(html, 'text/html');
      } catch (e) {
        // The page may enforce Trusted Types for DOMParser.
      }
    }
    if (doc) {
      for (const table of doc.querySelectorAll('table')) {
        yield Array.from(table.rows)
          .filter((row) => row.parentElement.tagName !== 'TFOOT')
          .map((row) => ({
            heading: row.parentElement.tagName === 'THEAD' || Array.from(row.cells).some((cell) => cell.tagName === 'TH'),
            cells: Array.from(row.cells, (cell) => text(cell.textContent)),
          }));
      }
      return;
    }
    // shortcut: reads ordinary list tables without a full HTML parser, extend when a live fixture needs more markup.
    const clean = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
    for (const [, table] of clean.matchAll(/<table\b[^>]*>((?:(?!<table\b)[\s\S])*?)<\/table\s*>/gi)) {
      const body = table.replace(/<tfoot\b[^>]*>[\s\S]*?<\/tfoot\s*>/gi, '');
      const headerEnd = body.search(/<\/thead\s*>/i);
      yield Array.from(body.matchAll(/<tr\b[^>]*>([\s\S]*?)(?=<\/tr\s*>|<tr\b|$)/gi), (match) => ({
        heading: match.index < headerEnd || /<th\b/i.test(match[1]),
        cells: Array.from(match[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)(?=<\/t[dh]\s*>|<t[dh]\b|$)/gi), ([, cell]) => cellText(cell)),
      }));
    }
  }

  function parseRows(html) {
    if (typeof html !== 'string') return [];
    for (const rows of tables(html)) {
      const header = rows.findIndex(({ heading, cells }, i) => (heading || i === 0) && cells.some((cell) => /ชื่อผู้รับ/.test(cell)));
      if (header < 0) continue;
      const columns = rows[header].cells;
      const name = columns.findIndex((cell) => /ชื่อผู้รับ/.test(cell));
      const track = columns.findIndex((cell) => /เลขพัสดุ|tracking/i.test(cell));
      const date = columns.findIndex((cell) => /วันที่/.test(cell));
      return rows.slice(header + 1).filter(({ cells }) => cells.length > name)
        .map(({ cells }) => ({ name: cells[name], track: cells[track] || '', date: cells[date] || '' }));
    }
    return [];
  }

  function normName(s) {
    return String(s || '').normalize('NFC').trim().replace(/^(?:k(?:\s*\.|\s+|$)|คุณ)/i, '')
      .replace(/[\s\p{P}\u200b-\u200d]/gu, '').toLowerCase();
  }

  const months = ['มค มกราคม', 'กพ กุมภาพันธ์', 'มีค มีนาคม', 'เมย เมษายน', 'พค พฤษภาคม', 'มิย มิถุนายน',
    'กค กรกฎาคม', 'สค สิงหาคม', 'กย กันยายน', 'ตค ตุลาคม', 'พย พฤศจิกายน', 'ธค ธันวาคม'];
  const dayMs = 86400e3;
  function isRecent(dateText, now = Date.now(), days = 3) {
    const date = String(dateText || '').replace(/[๐-๙]/g, (n) => n.charCodeAt(0) - 0x0e50).trim();
    const today = new Date(Number(now) + 7 * 3600e3); // Bangkok runs on UTC+7 year-round.
    let year, month, day;
    const iso = date.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?=\D|$)/);
    const numeric = date.match(/^(\d{1,2})\s*[/.–-]\s*(\d{1,2})(?:\s*[/.–-]\s*(\d{4}|\d{2}))?(?=\D|$)/);
    const thai = date.match(/^(\d{1,2})\s*([\u0e01-\u0e3a\u0e40-\u0e4e.]+)(?:\s*(?:พ\.ศ\.\s*)?(\d{4}|\d{2}))?(?=\D|$)/);
    if (iso) [, year, month, day] = iso.map(Number);
    else if (numeric) [, day, month, year] = numeric.map(Number);
    else if (thai) {
      day = Number(thai[1]);
      const label = thai[2].replace(/\./g, '');
      month = months.findIndex((labels) => labels.split(' ').includes(label)) + 1;
      year = Number(thai[3]);
    } else return true;
    if (!month || month > 12 || day < 1 || day > 31) return true;
    if (!year) {
      year = today.getUTCFullYear();
      const monthDiff = month - 1 - today.getUTCMonth();
      if (monthDiff > 6) year--;
      else if (monthDiff < -6) year++;
    } else if (year >= 2400) year -= 543;
    else if (year < 100) year += year >= 50 ? 1957 : 2000;
    const dateMs = Date.UTC(year, month - 1, day);
    if (new Date(dateMs).getUTCDate() !== day) return true;
    const age = (Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) - dateMs) / dayMs;
    return age >= 0 && age < days;
  }

  function dupFor(order, rows, now = Date.now()) {
    const name = normName(order.name);
    return (name && rows.find((row) => normName(row.name) === name && isRecent(row.date, now))) || null;
  }

  function dupReason({ track, date }) {
    const details = [track, date].filter(Boolean).join(' ');
    return 'ชื่อผู้รับซ้ำใน Shippop' + (details ? ' (' + details + ')' : '') + ' — ลืมสแกนแทรคใน Shipnity?';
  }

  // Whole tokens preserve the existing invoice guard for both plain and punctuated invoices.
  function invoicesInView(html, invoices) {
    const tokens = new Set(html.match(/[A-Za-z0-9_]+/g) || []);
    return new Set(invoices.filter((inv) => {
      if (!inv) return false;
      if (/^[A-Za-z0-9_]+$/.test(inv)) return tokens.has(inv);
      const escaped = String(inv).replace(/[$.*+?^{}()|[\]\\]/g, '\\$&');
      return new RegExp('(^|[^A-Za-z0-9_])' + escaped + '($|[^A-Za-z0-9_])').test(html);
    }));
  }

  const api = { parseRows, normName, isRecent, dupFor, dupReason, invoicesInView };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BoShippopView = api;
})(typeof self !== 'undefined' ? self : this);

;
// ---- booking.js
// "ดึงออเดอร์จาก Shipnity" on the courier booking sites: lists recent LINE/IG/FB orders
// and fills the receiver form. Staff press บันทึก/สร้างรายการ and confirm themselves.
//  - business.shippop.com/order/create/: normal orders, many receiver rows at once
//  - app.iship.cloud/shipment/create:    COD orders, one shipment per form
// Filled orders are remembered as sent once the booking goes through.
(function () {
  if (window.top !== window) return;
  const DEFAULT_CHANNELS = self.BoChannels.DEFAULT_CHANNELS; // channels.js (IG, LINE OA, Facebook, LINE MyShop, none)
  const { isCod, isSpx, isEms, wants, products, flash, isDefault } = self.BoReady; // ready.js (shared with background)
  const STATUS_TH = { PRINT: 'รอพิมพ์', PACK: 'รอแพ็ก', TRANSFER: 'รอตรวจเงิน', CLOSED: 'ส่งแล้ว' };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // A booking started by background.js bookingAuto() expires after 10 minutes, so a page left open
  // overnight can never press บันทึก/ยืนยัน for old orders (2026-11-21).
  const AUTOBOOK_MS = 10 * 60e3;
  const flashTag = (f) =>
    f ? `<span class="ba-tag ${f.kind === 'remote' ? 'ba-bad' : 'ba-warn'}" title="${f.where}">${f.sure ? '' : 'อาจเป็น '}${f.label}</span>` : '';

  function setValue(el, v) {
    el.value = v;
    for (const t of ['input', 'keyup', 'change']) el.dispatchEvent(new Event(t, { bubbles: true }));
  }

  // How long a filled-but-not-saved form is remembered (owner 2026-11-27: "นานแค่ไหนก็จำว่าส่งแล้ว"). Was 3 h: a form
  // saved after lunch was never marked sent and the next booking run booked a second parcel. 30 days = as long as sent.
  const PENDING_KEEP_MS = 30 * 86400e3;

  async function savePending(where, invoices, inForm, auto) {
    const { pending } = await chrome.storage.local.get(['pending']);
    const now = Date.now();
    // Keep per-site pending lists so filling Shippop then iShip before confirming doesn't lose Shippop's invoices.
    const bySite = {};
    if (pending) {
      if (pending.bySite && typeof pending.bySite === 'object') {
        for (const [k, v] of Object.entries(pending.bySite)) {
          if (v && now - v.at <= PENDING_KEEP_MS) bySite[k] = v;
        }
      } else if (pending.where && now - pending.at <= PENDING_KEEP_MS) {
        bySite[pending.where] = { invoices: pending.invoices || [], at: pending.at };
      }
    }
    let merged = invoices;
    if (inForm && bySite[where] && Array.isArray(bySite[where].invoices)) {
      const kept = bySite[where].invoices.filter((inv) => inForm.has(inv));
      merged = [...new Set([...kept, ...invoices])];
    }
    bySite[where] = { invoices: merged, at: now, ...(auto ? { auto: true } : {}) }; // auto: filled by a booking run
    await chrome.storage.local.set({ pending: { where, invoices: merged, at: now, bySite } });
  }

  async function markSent(where, ref) {
    const { pending, sent: old } = await chrome.storage.local.get(['pending', 'sent']);
    if (!pending) return;
    const now = Date.now();
    const bySite = pending.bySite && typeof pending.bySite === 'object' ? { ...pending.bySite } : null;
    const entry = (bySite && bySite[where]) || (pending.where === where ? pending : null);
    if (!entry || now - entry.at > PENDING_KEEP_MS) return;
    const sent = old || {};
    for (const inv of entry.invoices || []) sent[inv] = { at: now, where, ref: ref || '' };
    for (const k of Object.keys(sent)) if (now - sent[k].at > 30 * 86400e3) delete sent[k];
    let nextPending = null;
    if (bySite) {
      delete bySite[where];
      const left = Object.entries(bySite).filter(([, v]) => v && now - v.at <= PENDING_KEEP_MS);
      if (left.length) {
        const [lastSite, lastEntry] = left[left.length - 1];
        nextPending = { where: lastSite, invoices: lastEntry.invoices, at: lastEntry.at, bySite: Object.fromEntries(left) };
      }
    }
    await chrome.storage.local.set({ sent, pending: nextPending });
  }

  // ---- Shippop auto booking (owner 2026-11-21: "ทำข้อ 2 เฉพาะ Shippop") ----
  // background.js writes autoBook once per bookingAuto() run. Only a fresh autoBook changes the page:
  // a manual booking (no autoBook, or older than 10 minutes) behaves exactly as before.
  const sameSet = (a, b) => {
    const A = [...new Set(a)].sort();
    const B = [...new Set(b)].sort();
    return A.length === B.length && A.every((x, i) => x === B[i]);
  };
  const freshAutoBook = (ab, step) => !!ab && ab.step === step && Date.now() - Number(ab.at || 0) <= AUTOBOOK_MS;
  // Never send a phone number to the hub / Telegram.
  const maskPhones = (s) => String(s || '').replace(/0\d{8,9}/g, '0********');
  const maskPageText = (s) => maskPhones(String(s || '').replace(/\s+/g, ' ').trim()).slice(0, 150);
  // 2026-11-22 (Hermes, live): an overdue account stops auto booking. Never pay and never click a payment link.
  const SHIPPOP_BLOCKED = 'บัญชี Shippop ถูกระงับ/ค้างชำระ — ต้องชำระก่อน';
  function shippopAccountBlocked() {
    const text = (document.body && document.body.innerText) || '';
    if (/ถูกระงับการใช้งาน/.test(text)) return SHIPPOP_BLOCKED;
    if (!document.getElementById('create') && /รายการค้างชำระ/.test(text)) return SHIPPOP_BLOCKED;
    return null;
  }

  // The review table is the #preview table that lists หมายเหตุ; the sender table above it has none.
  function reviewTable() {
    const tables = [...document.querySelectorAll('#preview table')];
    // The parcel table lists หมายเหตุ; when a page has no header text, the parcel table is the last one.
    return tables.find((t) => /หมายเหตุ/.test(t.textContent || '')) || tables[tables.length - 1] || null;
  }
  function reviewRows(table) {
    return [...table.querySelectorAll('tr')].filter((tr) => {
      const cells = [...(tr.cells || [])]; // HTMLCollection in a real page: no .map/.findIndex
      if (cells.length < 6) return false;
      const head = cells.map((c) => c.textContent || '').join(' ');
      return !/หมายเหตุ/.test(head) && /^\d+$/.test((cells[0].textContent || '').trim());
    });
  }
  function reviewColumn(table, re, fallback) {
    for (const tr of [...table.querySelectorAll('tr')]) {
      const cells = [...(tr.cells || [])]; // HTMLCollection in a real page: no .map/.findIndex
      if (!cells.length) continue;
      // Header rows only: data rows start with the parcel number (#).
      if (/^\d+$/.test((cells[0].textContent || '').trim())) continue;
      const i = cells.findIndex((c) => re.test(c.textContent || ''));
      if (i >= 0) return i;
    }
    return fallback;
  }
  const baht = (v) => {
    const m = String(v == null ? '' : v).replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
    return m ? Number(m[1]) : NaN;
  };
  async function reviewAfterNext(n) {
    for (let i = 0; i < 30; i++) {
      const table = reviewTable();
      const rows = table ? reviewRows(table) : [];
      if (table && rows.length === n) return { table, rows };
      await sleep(100);
    }
    const table = reviewTable();
    return { table, rows: table ? reviewRows(table) : [] };
  }

  // An element is on screen once it has a layout box; a page without layout (offline fakes) counts as shown.
  const isShown = (el) => !!el && (typeof el.getClientRects !== 'function' || el.getClientRects().length > 0);
  async function shownSoon(el, ms = 5000) {
    for (let t = 0; t < ms && !isShown(el); t += 100) await sleep(100);
    return isShown(el);
  }
  // ยืนยัน: name="add_more", not a backstep (ย้อนกลับ) button, and its text is ยืนยัน.
  function confirmButton() {
    const ok = (b) => !!b && !/\bbackstep\b/.test(String(b.className || '')) && String(b.textContent || '').trim() === 'ยืนยัน';
    const all = [...document.querySelectorAll('#preview button[name="add_more"]')];
    if (all.length) return all.find(ok) || null;
    const one = document.querySelector('#preview button[name="add_more"][value="0"]');
    return ok(one) ? one : null;
  }

  // /order/preview/: verify what booking.js filled, pick Flash FLE, check the price cap and COD,
  // and press ยืนยัน only when every check passed. Any doubt leaves the page for staff to finish.
  async function autoBookPreview() {
    const { autoBook } = await chrome.storage.local.get('autoBook');
    if (!freshAutoBook(autoBook, 'fill')) return; // manual booking or expired run: leave the page alone
    const invoices = (autoBook.invoices || []).map(String);
    const n = invoices.length;
    const failed = (reason) => chrome.storage.local.set({ autoBook: { ...autoBook, step: 'failed', reason } });
    try {
      const text = (document.body && document.body.innerText) || '';
      const m = text.match(/ขนส่งสินค้าเป็นจำนวน\s*(\d+)\s*รายการ/);
      // live 2026-11-23: the review page can leave out the count sentence. The table below is checked anyway
      // (row count, remarks = invoices, prices, COD), so a missing sentence continues; a wrong number still fails.
      if (m && Number(m[1]) !== n) return failed('จำนวนพัสดุ ' + m[1] + ' ไม่ตรงกับ ' + n + ' รายการ');

      const table = reviewTable();
      if (!table) return failed('ไม่พบตารางพัสดุ');
      const rows = reviewRows(table);
      if (rows.length !== n) return failed('ตารางมี ' + rows.length + ' แถว ไม่ตรงกับ ' + n + ' รายการ');
      const rcol = reviewColumn(table, /หมายเหตุ/, 5);
      const remarks = rows.map((tr) => ((tr.cells[rcol] && tr.cells[rcol].textContent) || '').trim());
      if (!sameSet(remarks, invoices)) return failed('หมายเหตุในตารางไม่ตรงกับรายการที่จะจอง');

      const fle = document.querySelector('.btn-select-courier[data-courier-code="FLE"]');
      if (!fle) return failed('ไม่พบปุ่ม Flash Express (FLE)');
      // 2026-11-22 (Hermes, live): a remote-area or special-fee Flash row needs a person; a delivery delay is
      // only reported in Telegram and does not stop the booking.
      const fleRow = document.querySelector('.FLE-row') ||
        (typeof fle.closest === 'function' ? fle.closest('tr') || fle.closest('.row') : null);
      // 2026-11-23 (live 10:25): only the VISIBLE row text may stop the run. The row the user saw said only
      // "จัดส่งล่าช้า", but textContent also carries hidden notes ("ค่าบริการพื้นที่พิเศษ") and stopped the run.
      // So textContent is not read here at all: no string innerText = no visible information -> continue.
      // live 2026-11-26 (09:43): the Flash row also holds collapsed .courier_detail panels with Flash's general terms
      // ("…สำหรับพื้นที่ห่างไกลจะต้องทำรายการล่วงหน้า…", "จัดส่งในพื้นที่ห่างไกล 3 - 4 วัน", "และพื้นที่พิเศษ"). In a
      // background tab innerText still returns them. Read only the main columns and the "สถานะ :" panel
      // (e.g. "สถานะ : ส่งได้ทุกรายการ"); the terms panel is never about these parcels.
      const fleText = flashRowText(fleRow);
      const remoteMatch = /พื้นที่ห่างไกล|ค่าบริการพื้นที่พิเศษ|พื้นที่พิเศษ/.exec(fleText);
      if (remoteMatch) {
        // Only the visible courier row is diagnostic evidence, never the page/receiver table.
        // Mask before clipping so a long number at a snippet boundary cannot leak partially.
        const rowText = fleText.replace(/\s+/g, ' ').trim().replace(/\d{9,}/g, '[เลข]');
        const at = rowText.indexOf(remoteMatch[0]);
        const start = Math.max(0, at - 60);
        const end = Math.min(rowText.length, at + remoteMatch[0].length + 60);
        const snippet = (start ? '...' : '') + rowText.slice(start, end) + (end < rowText.length ? '...' : '');
        return failed('Flash แจ้งพื้นที่ห่างไกล/ค่าบริการพิเศษ — ต้องให้คนตัดสินใจ' +
          ' · เจอ "' + remoteMatch[0] + '" ในแถว: "' + snippet + '"');
      }
      const delay = /จัดส่งล่าช้า/.test(fleText) ? 'Flash แจ้งจัดส่งล่าช้า' : '';
      // The price sits on the button even while Shippop's "แสดงราคา" switch is off, so it is read before any click.
      const price = baht(fle.dataset && fle.dataset.price != null ? fle.dataset.price : fle.getAttribute && fle.getAttribute('data-price'));
      if (!Number.isFinite(price)) return failed('อ่านราคา Flash ไม่ได้');
      const cap = Number.isFinite(Number(autoBook.maxPrice)) ? Number(autoBook.maxPrice) : 60 * n;
      if (price > cap) return failed('ค่าส่ง ฿' + price + ' เกินเพดาน ฿' + cap);

      // live 2026-11-26 (owner booking TK91 by hand, page read step by step): the review table, the courier list and
      // the ตรวจสอบรายการ box are three hidden/shown parts of this one page, in that order: ตกลง shows the courier list,
      // เลือกใช้บริการ on Flash shows the box with ยืนยัน. The old run pressed the hidden Flash button before ตกลง.
      const next = document.querySelector('.nextstep');
      if (!next) return failed('ไม่พบปุ่ม ตกลง');
      next.click();
      if (!(await shownSoon(fle))) return failed('กด ตกลง แล้วรายการขนส่งไม่ขึ้น');
      fle.click();
      const hidden = document.querySelector('[name="courier-code-val"]') || document.getElementById('courier-code-val');
      for (let i = 0; i < 20 && String((hidden && hidden.value) || '').trim() !== 'FLE'; i++) await sleep(50);
      if (!hidden || String(hidden.value).trim() !== 'FLE') return failed('เลือก Flash Express (FLE) ไม่สำเร็จ');
      const after = await reviewAfterNext(n);
      if (!after.table) return failed('ไม่พบตารางตรวจสอบหลังกด ตกลง');
      if (after.rows.length !== n) return failed('จำนวนแถวหลังกด ตกลง ไม่ตรงกับ ' + n + ' รายการ');
      const ccol = reviewColumn(after.table, /COD|เก็บเงินปลายทาง/, 9);
      if (after.rows.some((tr) => ((tr.cells[ccol] && tr.cells[ccol].textContent) || '').trim() !== '-')) {
        return failed('มีรายการ COD ในตาราง — ไม่ใช่ยอดโอน');
      }

      // The right button only. live 2026-11-26: two hidden "ย้อนกลับ" buttons (class backstep) carry the same
      // name="add_more" value="0" and come first, so the old selector pressed ย้อนกลับ and nothing was booked.
      const final = confirmButton();
      if (!final) return failed('ไม่พบปุ่ม ยืนยัน');
      if (!(await shownSoon(final))) return failed('เลือก Flash แล้วกล่องยืนยันไม่ขึ้น');
      await chrome.storage.local.set({ autoBook: { ...autoBook, step: 'confirming', price, ...(delay ? { delay } : {}) } });
      final.click();
    } catch (e) {
      return failed(maskPageText(e && e.message ? e.message : e));
    }
  }

  // /order/confirm/ (2026-11-21): the old behaviour (markSent on success) plus the result for
  // background waiting on autoBook. Any page without the success text is a failure for an auto booking;
  // the masked first 150 characters are reported, so staff can finish it by hand.
  async function handleShippopConfirm() {
    const m = document.body.innerText.match(/ทำรายการเรียบร้อยแล้ว[\s\S]*?#?(\d{5,})/);
    const { autoBook } = await chrome.storage.local.get('autoBook');
    const auto = autoBook && autoBook.step === 'confirming' ? autoBook : null;
    if (m) {
      await markSent('Shippop', m[1]);
      if (auto) await chrome.storage.local.set({ autoBook: { ...auto, step: 'done', ref: m[1], price: auto.price } });
    } else if (auto) {
      await chrome.storage.local.set({ autoBook: { ...auto, step: 'failed', reason: maskPageText(document.body.innerText) } });
    }
  }

  // ---- Shippop ----
  // 2026-11-22 (Hermes, live): after one receiver is filled, Shippop's own count_fields can stay 1 and the row keeps
  // class "last"; บันทึก then alert()s "กรุณากรอกข้อมูลด้วยค่ะ" and an unattended run freezes. Tab on the last
  // postcode moves "last" to a fresh blank row. Verify that before บันทึก, otherwise fail without pressing anything.
  const SHIPPOP_ROW_FIELDS = ['to_name[]', 'to_phone[]', 'to_address[]', 'to_postcode[]', 'to_remark[]'];
  async function initShippopLastRow(form) {
    const rowList = () => [...form.querySelectorAll('[name="to_name[]"]')].map((el) => el.closest('tr')).filter(Boolean);
    const filled = (tr) => SHIPPOP_ROW_FIELDS.some((n) => {
      const el = tr.querySelector(`[name="${n}"]`);
      return !!(el && String(el.value || '').trim());
    });
    const hasLast = (tr) => !!(tr.classList && typeof tr.classList.contains === 'function' && tr.classList.contains('last'));
    const list = rowList();
    const populated = list.filter(filled);
    const last = populated[populated.length - 1];
    const postcode = last && last.querySelector('[name="to_postcode[]"]');
    if (!postcode) return 'ไม่พบแถวผู้รับสุดท้าย — ยังไม่กดบันทึก';
    postcode.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', code: 'Tab', keyCode: 9, which: 9, bubbles: true }));
    for (let i = 0; i < 20; i++) { // 20 x 50 ms = 1 s
      const rows = rowList();
      const pop = rows.filter(filled);
      const blank = rows.filter((tr) => !filled(tr));
      if (pop.length && !pop.some(hasLast) && blank.length === 1 && hasLast(blank[0])) return null;
      await sleep(50);
    }
    return 'Shippop ยังไม่เลื่อนช่องกรอก (แถวสุดท้ายยังเป็น last) — ยังไม่กดบันทึก';
  }

  function shippopRows() {
    const form = document.getElementById('create');
    const emptyRow = () =>
      [...form.querySelectorAll('[name="to_name[]"]')].map((e) => e.closest('tr')).find((tr) => {
        const v = (n) => tr.querySelector(`[name="${n}"]`).value.trim();
        return !v('to_name[]') && !v('to_phone[]') && !v('to_address[]') && !v('to_postcode[]');
      });
    async function nextRow() {
      let tr = emptyRow();
      if (tr) return tr;
      // Shippop appends a new row on a keydown in the last postcode box once that row is filled.
      const pcs = form.querySelectorAll('[name="to_postcode[]"]');
      pcs[pcs.length - 1].dispatchEvent(new KeyboardEvent('keydown', { key: '0', bubbles: true }));
      for (let i = 0; i < 20 && !(tr = emptyRow()); i++) await sleep(50);
      return tr;
    }
    return async function fill(orders) {
      const eachField = document.getElementById('btn-eachfield');
      if (eachField && !form.querySelector('[name="to_name[]"]').offsetParent) eachField.click();
      const done = [];
      for (const o of orders) {
        const tr = await nextRow();
        if (!tr) break;
        const set = (n, v) => {
          const el = tr.querySelector(`[name="${n}"]`);
          if (el && v != null && v !== '') setValue(el, v);
        };
        set('to_name[]', o.name);
        set('to_phone[]', String(o.tel || '').replace(/\D/g, ''));
        set('to_address[]', o.addressWithoutZipcode);
        set('to_remark[]', o.invoiceNumber);
        set('to_postcode[]', o.postcode);
        done.push(o.invoiceNumber);
      }
      form.querySelector('[name="to_name[]"]').scrollIntoView({ block: 'center' });
      return done;
    };
  }

  // ---- iShip ----
  // owner 2026-12-06: check iShip's recent shipments list so orders booked elsewhere show as "ส่งเข้า iShip แล้ว"
  const ISHIP_DT_COLS = [
    'checkbox', 'order_date', 'track_no', 'custom_order_id', 'status_btn', 'name',
    'dst_name', 'dst_phone', 'dst_address', 'print_btn', 'cod_amount', 'remark', 'cancel_btn', 'detail_btn',
  ];
  const stripHtml = (s) => String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').trim();
  const bkkDate = (ms) => new Date(ms + 7 * 3600e3).toISOString().slice(0, 10);
  async function ishipListed(invoices) {
    if (typeof fetch !== 'function') return null;
    const wanted = [...new Set((invoices || []).map((x) => String(x || '').trim()).filter(Boolean))];
    if (!wanted.length) return new Set();
    try {
      const now = Date.now();
      const q = [
        'draw=1',
        ...ISHIP_DT_COLS.map((c, i) => `columns[${i}][data]=${c}&columns[${i}][name]=`),
        'order[0][column]=1', 'order[0][dir]=desc', 'start=0', 'length=200',
        'search[value]=', 'search[regex]=false', 'status_id=',
        'start_date=' + bkkDate(now - 14 * 86400e3),
        'end_date=' + bkkDate(now),
        'order_print=3', 'courier_filter=all', 'track_no=', 'search_type=tracking',
      ].join('&');
      const res = await fetch('/getdt-new-shipment?' + q, {
        credentials: 'same-origin',
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      });
      if (!res || !res.ok) return null;
      const body = typeof res.json === 'function' ? await res.json() : JSON.parse(await res.text());
      if (!body || !Array.isArray(body.data)) return null;
      const matchers = wanted.map((inv) => [
        inv,
        new RegExp('(^|[^A-Za-z0-9_-])' + inv.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^A-Za-z0-9_-])'),
      ]);
      const found = new Set();
      for (const row of body.data) {
        if (!row || stripHtml(row.status_btn).includes('ยกเลิก')) continue;
        const remark = stripHtml(row.remark);
        if (!remark) continue;
        for (const [inv, re] of matchers) if (re.test(remark)) found.add(inv);
      }
      return found;
    } catch (_) {
      return null;
    }
  }
  self.BoIshipListed = ishipListed;

  // owner 2026-12-06: parse SPX Express fee lines from one #compareCourierModel card
  function parseSpxCard(text) {
    const s = String(text || '').replace(/,/g, '');
    const pick = (re) => { const m = s.match(re); return m ? Number(m[1]) : null; };
    const remote = pick(/พื้นที่ห่างไกล\s*[:：]?\s*(\d+(?:\.\d+)?)\s*บาท/);
    const tourism = pick(/พื้นที่ท่องเที่ยว\s*[:：]?\s*(\d+(?:\.\d+)?)\s*บาท/);
    const total = pick(/รวม\s*[:：]?\s*(\d+(?:\.\d+)?)\s*บาท/);
    return remote != null && tourism != null && total != null ? { remote, tourism, total } : null;
  }
  self.BoIshipSpxParse = parseSpxCard;

  // owner 2026-12-06: auto-select SPX Express when remote & tourism fees are 0, else warn
  async function ishipPickSpx(inv) {
    const fallback = () => alert(inv + ' ส่ง Shopee Xpress — เลือกขนส่ง Shopee Express ใน iShip ก่อนกดสร้างรายการ (เช็คค่าพื้นที่ห่างไกลเองไม่ได้)');
    try {
      const compareBtn = [...document.querySelectorAll('a, button')].find((el) => qrText(el).includes('เปรียบเทียบค่าขนส่ง'));
      if (!compareBtn) return fallback();
      const onclickOf = (el) => String((typeof el.getAttribute === 'function' ? el.getAttribute('onclick') : '') || (typeof el.onclick === 'string' ? el.onclick : ''));
      const cardOf = (m, el) => {
        let c = el && (el.parentElement || el.parentNode);
        while (c && c !== m && !qrText(c).includes('พื้นที่ห่างไกล')) c = c.parentElement || c.parentNode;
        return c && c !== m ? c : null;
      };
      // owner 2026-12-06: remove stale courier cards from an earlier fill before clicking compare
      const oldModal = document.getElementById('compareCourierModel');
      if (oldModal) {
        for (const b of [...oldModal.querySelectorAll('[onclick]')]) {
          if (!onclickOf(b).includes('onselectcourier')) continue;
          const target = cardOf(oldModal, b) || b;
          if (typeof target.remove === 'function') target.remove();
          else target.parentNode?.removeChild?.(target);
        }
      }
      compareBtn.click();
      let modal = null, fees = null;
      for (let i = 0; i < 40; i++) {
        await sleep(200);
        modal = document.getElementById('compareCourierModel');
        if (!modal) continue;
        const btn = [...modal.querySelectorAll('[onclick]')].find((b) => onclickOf(b).includes('ShopeeExpress'));
        const card = cardOf(modal, btn);
        if (card) {
          fees = parseSpxCard(qrText(card));
          if (fees) break;
        }
      }
      modal?.querySelector('.close, [data-dismiss="modal"]')?.click();
      if (!fees) return fallback();
      if (fees.remote > 0 || fees.tourism > 0) {
        return alert('⚠️ ' + inv + ' SPX มีค่าพื้นที่ห่างไกล ฿' + fees.remote + (fees.tourism ? ' + ท่องเที่ยว ฿' + fees.tourism : '') + ' — ยังไม่เลือกขนส่ง ตรวจเองก่อน');
      }
      let sel = null, opt = null;
      for (const s of document.querySelectorAll('select')) {
        const o = [...(s.options || s.querySelectorAll?.('option') || [])].find((x) => /SPX Express/.test(x.textContent || x.text || ''));
        if (o && o.value) { sel = s; opt = o; break; }
      }
      if (!sel || !opt) return fallback();
      sel.value = opt.value;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      // shortcut: content script is isolated from page window.jQuery, so bootstrap-select label refresh is best-effort
      if (typeof window.jQuery === 'function') {
        try {
          const $s = window.jQuery(sel);
          $s.trigger?.('change');
          $s.selectpicker?.('refresh');
        } catch (_) {}
      }
      const chosen = typeof sel.selectedIndex === 'number' && sel.options
        ? sel.options[sel.selectedIndex]
        : [...(sel.options || sel.querySelectorAll?.('option') || [])].find((x) => x.value === sel.value);
      if (sel.value !== opt.value || !chosen || !/SPX Express/.test(chosen.textContent || chosen.text || '')) return fallback();
      alert(inv + ' ส่ง SPX Express — เลือกขนส่งให้แล้ว (ไม่มีค่าพื้นที่ห่างไกล/ท่องเที่ยว · ค่าส่ง ฿' + fees.total + ') ตรวจแล้วกดบันทึก');
    } catch (_) {
      fallback();
    }
  }

  async function ishipFill([o]) {
    // iShip's own "ช่วยแยกที่อยู่" splits one line into บ้านเลขที่ / ตำบล / อำเภอ / จังหวัด / รหัส ปณ.
    const openers = [...document.querySelectorAll('button[data-target="#addressExtractor"]')];
    openers[openers.length - 1].click(); // the receiver's one
    await sleep(600);
    const modal = document.getElementById('addressExtractor');
    const ta = modal.querySelector('textarea[name=origin_address]');
    ta.value = [o.name, o.addressWithoutZipcode, o.postcode, String(o.tel || '').replace(/\D/g, '')].join(' ');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    // Clear any previous shipment's postcode so the loop below waits for this extraction to finish.
    const zipEl = document.querySelector('[name=dst_zipcode]');
    if (zipEl) zipEl.value = '';
    [...modal.querySelectorAll('button')].find((b) => b.innerText.includes('แยกที่อยู่')).click();
    for (let i = 0; i < 40 && !(document.querySelector('[name=dst_zipcode]') || {}).value; i++) await sleep(100);

    // The label both ticks the box and opens the amount field (Bootstrap collapse); clicking the input alone leaves it hidden.
    // COD orders tick เก็บเงินปลายทาง; a transfer (Shopee Xpress paid already) leaves it off
    const wantCod = isCod(o);
    const cod = document.getElementById('cod_amountx');
    if (cod && cod.checked !== wantCod) document.querySelector('label[for=cod_amountx]').click();
    await sleep(500);
    const amount = document.querySelector('[name=cod_amount]');
    if (amount) {
      if (wantCod && o.codPrice) setValue(amount, o.codPrice);
      else if (amount.value) setValue(amount, '');
    }
    const remark = document.querySelector('textarea[name=remark]');
    if (remark) setValue(remark, o.invoiceNumber);

    // รายละเอียดสินค้า (COD only — required there, sent to the courier for สคบ.): one line with the order's products,
    // size 1x1x1, 1 kg, price = COD amount, สี / หมายเหตุ "-"
    const listed = () => [...document.querySelectorAll('#product_lists tr')].filter((tr) => tr.cells.length > 2);
    const productName = (products(o) || 'เครื่องประดับ').slice(0, 100);
    // iShip keeps the product rows of the previous shipment, even after a reload: clear all of them so
    // an older order's extra items or COD price can never carry over.
    for (let i = 0; i < 20; i++) {
      const old = listed().find((tr) => tr.querySelector('.btn-danger, [onclick^="removeProduct"]'));
      const del = old && old.querySelector('.btn-danger, [onclick^="removeProduct"]');
      if (!del) break;
      del.click();
      await sleep(300);
    }
    if (wantCod && !listed().length) {
      const item = {
        product_name: productName,
        product_qty: 1, product_width: 1, product_length: 1, product_height: 1, product_weight: 1,
        product_color: '-', product_price: o.codPrice, product_remark: '-',
      };
      for (const [id, v] of Object.entries(item)) {
        const el = document.getElementById(id);
        if (el && v) setValue(el, v);
      }
      // close the name box's saved-product suggestions so they don't catch the click
      const name = document.getElementById('product_name');
      name?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }));
      name?.blur();
      await sleep(400);
      document.getElementById('addProductToOrder')?.click();
      await sleep(500);
      if (!listed().length) alert('ใส่รายละเอียดสินค้าใน iShip ไม่สำเร็จ — กด บันทึก ในแถวสินค้าเอง');
    }
    document.querySelector('[name=dst_name]').scrollIntoView({ block: 'center' });
    if (isSpx(o)) await ishipPickSpx(o.invoiceNumber);
    else if (isEms(o)) setTimeout(() => alert(o.invoiceNumber + ' ส่ง EMS — เลือกขนส่ง ไปรษณีย์ไทย EMS ใน iShip ก่อนกดสร้างรายการ'), 300);
    return [o.invoiceNumber];
  }

  function flashRowText(row) {
    if (!row) return '';
    const kids = row.children ? [...row.children] : [];
    // no child panels (old markup): drop the general pickup rule line, as in 1.26.2
    if (!kids.length) return (typeof row.innerText === 'string' ? row.innerText : '').replace(/สำหรับพื้นที่ห่างไกล\s*จะต้องทำรายการล่วงหน้า[^\n]*/g, ' ');
    return kids.filter(c => !/\bcourier_detail\b/.test(String(c.className || '')) || /^\s*สถานะ\s*:/.test(c.textContent || ''))
      .map(c => c.textContent || '').join('\n');
  }
  const qrText = (el) => String(el && (el.innerText || el.textContent) || '').trim();
  function suspendedResult() {
    if (!/ถูกระงับการใช้งาน/.test(qrText(document.body))) return null;
    const link = [...document.querySelectorAll('a[href]')].find(a => qrText(a) === 'รายการค้างชำระ');
    return { ok: false, suspended: true, error: link ? 'บัญชี Shippop ถูกระงับ — ค้างชำระ' : SHIPPOP_BLOCKED, overdueUrl: link ? link.href : null };
  }
  const visibleBill = el => el && !el.hidden && el.getAttribute?.('aria-hidden') !== 'true' && (!el.getClientRects || el.getClientRects().length > 0);
  function billRows() {
    for (const table of document.querySelectorAll('table')) {
      const rows = [...table.querySelectorAll('tr')];
      const head = rows.find(r => [...(r.cells || [])].some(c => qrText(c) === 'เลขที่ใบแจ้งหนี้'));
      if (!head) continue;
      const names = [...head.cells].map(qrText);
      const cols = ['เลขที่ใบแจ้งหนี้', 'ประเภทใบแจ้งหนี้', 'วันที่ครบกำหนด', 'ยอดเงินค้างชำระ'].map(n => names.indexOf(n));
      if (cols.some(i => i < 0)) continue;
      // live 2026-11-26: the cell reads "ประจำเดือน พฤศจิกายน 69\nISP-…" → take the ISP number out of the text
      const invNo = r => qrText(r.cells?.[cols[0]]).match(/\bISP-\d+\b/)?.[0] || '';
      return rows.filter(r => r !== head && invNo(r)).map(row => ({ row, invoice: { no: invNo(row), type: qrText(row.cells[cols[1]]), due: qrText(row.cells[cols[2]]), amount: baht(qrText(row.cells[cols[3]])) } }));
    }
    return [];
  }
  // owner 2026-12-10: select all overdue invoices so Shippop issues one combined QR
  function billHeadControls() {
    const toggle = [...document.querySelectorAll('.checkbox-toggle')].find(b => visibleBill(b) && !b.disabled);
    const payAll = [...document.querySelectorAll('.btn-select-multiple-payment')].find(visibleBill);
    return toggle && payAll ? { toggle, payAll } : null;
  }
  const billRowCheckbox = (row) => row.querySelector?.('input[type="checkbox"]') || [...(row.querySelectorAll?.('input[type="checkbox"]') || [])].find(el => el.type === 'checkbox');
  function readBill() {
    const invoices = billRows().map(r => r.invoice);
    if (!invoices.length || invoices.some(i => !Number.isFinite(i.amount))) throw new Error('ไม่พบตารางใบแจ้งหนี้ค้างชำระ');
    return { invoices, total: invoices.reduce((sum, i) => sum + i.amount, 0), note: invoices.length > 1 && !billHeadControls() ? 'เปิด QR เฉพาะใบแจ้งหนี้แถวแรก: ' + invoices[0].no : '' };
  }
  function billPayButton(root) {
    return [...root.querySelectorAll('button, a, input[type="button"], input[type="submit"]')].find(b => visibleBill(b) && !b.disabled && qrText(b) === 'ชำระเงิน' && !/dropdown-toggle|caret/.test(b.className || '') && !/dropdown/.test(b.getAttribute?.('data-toggle') || b.getAttribute?.('data-bs-toggle') || ''));
  }
  const billDialogs = doc => [...doc.querySelectorAll('[role="dialog"], .modal')].filter(visibleBill);
  let billOpened = false;
  async function openBill() {
    if (billOpened) throw new Error('เปิดรายการชำระเงินแล้ว');
    const rows = billRows();
    const head = billHeadControls();
    const boxes = head ? rows.map(r => billRowCheckbox(r.row)) : [];
    const canAll = !!(head && boxes.length && boxes.every(Boolean));
    const fallback = rows.length && billPayButton(rows[0].row);
    if (!canAll && !fallback) throw new Error('ไม่พบปุ่มชำระเงินของใบแจ้งหนี้');
    billOpened = true;
    let all = false;
    if (canAll) {
      if (!boxes.every(cb => cb.checked)) {
        head.toggle.click();
        for (let i = 0; i < 10 && !boxes.every(cb => cb.checked); i++) await sleep(200);
        for (const cb of boxes) if (!cb.checked && !cb.disabled) {
          cb.click();
          if (cb.checked) cb.dispatchEvent?.(typeof Event === 'function' ? new Event('change', { bubbles: true }) : { type: 'change', bubbles: true });
        }
      }
      all = boxes.every(cb => cb.checked) && !head.payAll.disabled;
    }
    const button = all ? head.payAll : fallback;
    if (!button) throw new Error('ไม่พบปุ่มชำระเงินของใบแจ้งหนี้');
    button.click();
    for (let i = 0; i < 60; i++) {
      const modal = billDialogs(document).find(m => /สรุปรายการชำระเงิน/.test(qrText(m)));
      const confirm = modal && billPayButton(modal);
      if (confirm) { confirm.click(); return all ? { ok: true, all: true } : { ok: true }; }
      await sleep(250);
    }
    throw new Error('ไม่พบสรุปรายการชำระเงินภายใน 15 วินาที');
  }
  async function qrPng(el) {
    if (el.tagName === 'CANVAS') return el.toDataURL('image/png');
    const canvas = document.createElement('canvas');
    canvas.width = el.naturalWidth; canvas.height = el.naturalHeight;
    if (!canvas.width || !canvas.height) throw new Error('ภาพ QR ยังโหลดไม่เสร็จ');
    try { canvas.getContext('2d').drawImage(el, 0, 0); return canvas.toDataURL('image/png'); }
    catch (_) {
      const response = await fetch(el.src, { credentials: 'include', signal: AbortSignal.timeout(5000) });
      if (!response.ok) throw new Error('โหลดภาพ QR ไม่สำเร็จ');
      const bitmap = await createImageBitmap(await response.blob());
      const clean = document.createElement('canvas'); clean.width = bitmap.width; clean.height = bitmap.height;
      clean.getContext('2d').drawImage(bitmap, 0, 0); bitmap.close();
      return clean.toDataURL('image/png');
    }
  }
  async function readBillQr() {
    let orderNo = null, ref = null, qrError = 'ไม่พบ QR ภายใน 15 วินาที';
    for (let i = 0; i < 60; i++) {
      const docs = [document];
      for (const doc of docs) for (const frame of doc.querySelectorAll('iframe')) {
        try { if (frame.contentDocument && !docs.includes(frame.contentDocument)) docs.push(frame.contentDocument); } catch (_) {}
      }
      for (const doc of docs) {
        const roots = billDialogs(doc);
        if (doc !== document && /QR\s*Code/i.test(qrText(doc.body))) roots.push(doc.body);
        for (const root of roots) {
          const text = qrText(root);
          orderNo = text.match(/เลขที่ใบสั่งซื้อ\s*[:：]?\s*(\d+)/)?.[1] || orderNo;
          ref = text.match(/เลขที่อ้างอิง\s*[:：]?\s*(\d+)/)?.[1] || ref;
          if (!/QR\s*Code/i.test(text)) continue;
          const images = [...root.querySelectorAll('img, canvas')].filter(visibleBill);
          const el = images.find(e => /qr/i.test([e.alt, e.id, e.className, e.src].join(' '))) || (images.length === 1 ? images[0] : null);
          if (el) try { const qr = await qrPng(el); if (!qr.startsWith('data:image/png')) throw new Error('QR ไม่ใช่ PNG'); return { qr, qrKind: 'qr', orderNo, ref }; } catch (e) { qrError = String(e.message || e); }
        }
      }
      await sleep(250);
    }
    return { qr: null, qrKind: null, qrError, orderNo, ref };
  }
  if (location.host === 'business.shippop.com' && chrome.storage?.local) {
    chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
      const action = { shippopBillRead: readBill, shippopBillOpen: openBill, shippopBillQr: readBillQr }[msg?.type];
      if (!action) return false;
      Promise.resolve().then(action).then(reply, e => reply({ ok: false, qr: null, qrError: String(e.message || e) }));
      return true;
    });
    const suspended = suspendedResult();
    if (suspended) {
      chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
        if (msg?.type !== 'autoBookFill') return false;
        reply(suspended); return true;
      });
      if (location.pathname.startsWith('/order/preview')) chrome.storage.local.get('autoBook').then(({ autoBook }) => {
        if (freshAutoBook(autoBook, 'fill')) return chrome.storage.local.set({ autoBook: { ...autoBook, ...suspended, step: 'failed', reason: suspended.error } });
      }).catch(() => {});
      return;
    }
  }

  const path = location.pathname;
  let site;
  if (location.host === 'business.shippop.com') {
    if (path.startsWith('/order/confirm')) {
      // success → markSent as before; an auto booking also stores done/failed for background.js (2026-11-21)
      handleShippopConfirm().catch(() => {});
      return;
    }
    if (path.startsWith('/order/preview')) {
      // only a fresh autoBook acts here; staff bookings are left exactly as they were (2026-11-21)
      autoBookPreview().catch(() => {});
      return;
    }
    if (path.startsWith('/order/create')) {
      // 2026-11-22 (Hermes, live): no form means a restricted account or the dashboard. Answer autoBookFill
      // instead of leaving background with a dead tab; nothing is clicked (never a payment link).
      // Only pages with storage (the real content script) attach a listener: a bare login page stays untouched.
      const canReply = !!(chrome.storage && chrome.storage.local);
      const blocked = shippopAccountBlocked();
      if (blocked) {
        if (canReply) chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
          if (msg && msg.type === 'autoBookFill') { reply({ ok: false, error: blocked }); return true; }
          return false;
        });
        return;
      }
      if (!document.getElementById('create')) {
        if (canReply) chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
          if (msg && msg.type === 'autoBookFill') {
            reply({ ok: false, dashboard: true, error: 'Shippop เปิดหน้าแดชบอร์ดแทนหน้าสร้างพัสดุ' });
            return true;
          }
          return false;
        });
        return;
      }
      site = { name: 'Shippop', multi: true, wants: wants.shippop, fill: shippopRows(), save: 'บันทึก → ยืนยัน' };
    } else return;
  } else if (location.host === 'app.iship.cloud') {
    const form = document.getElementById('createOrderForm');
    if (!path.startsWith('/shipment/create') || !form) return;
    site = { name: 'iShip', multi: false, wants: wants.iship, fill: ishipFill, save: 'สร้างรายการ' };
    // No success page is known yet, so count the shipment as sent when the form is submitted.
    form.addEventListener('submit', () => markSent('iShip'));
  } else return;

  let state = { open: false, loading: false, loaded: false, error: '', toast: '', orders: [], picked: new Set(), channels: DEFAULT_CHANNELS, sent: {}, days: 2 };
  let loadPending = null;
  let loadCheckView = false;
  let toastTimer = null;

  const root = document.createElement('div');
  root.id = 'bolso-autofill';
  document.body.appendChild(root);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  }

  async function shippopView() {
    if (typeof fetch !== 'function') return null;
    try {
      const res = await fetch('/order/view/', { credentials: 'include' });
      const html = res?.ok ? await res.text() : null;
      return typeof html === 'string' ? html : null;
    } catch (e) {
      return null;
    }
  }

  function load(checkView = true) {
    if (checkView) loadCheckView = true;
    if (!loadPending) {
      loadPending = (async () => {
        state.loading = true;
        state.error = '';
        render();
        try {
          const got = await chrome.storage.local.get(['channels', 'sent', 'channelsAdded']);
          // a list saved before LINE MyShop ("Line Shopping") was a default gets it once; unticked later, it stays off
          const ch = self.BoChannels.withDefaults(got.channels, got.channelsAdded);
          if (ch.changed) await chrome.storage.local.set({ channels: ch.channels, channelsAdded: ch.added });
          else if (!got.channels) await chrome.storage.local.set({ channelsAdded: ch.added });
          state.channels = ch.channels;
          state.sent = got.sent || {};
          const res = await chrome.runtime.sendMessage({ type: 'shipnityOrders', days: state.days });
          state.loading = false;
          if (!res || !res.ok) {
            state.error = (res && res.error) || 'ดึงข้อมูลไม่ได้';
            return render();
          }
          state.orders = res.orders
            .filter((o) => o.status !== 'CLOSED' && o.shippingType !== 'หน้าร้าน' && site.wants(o))
            .sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0));
          if (loadCheckView && site.multi && state.orders.length) {
            const html = await shippopView();
            if (html !== null) {
              const { invoicesInView, parseRows, dupFor, dupReason } = self.BoShippopView;
              const listed = invoicesInView(html, state.orders.map((o) => o.invoiceNumber));
              const rows = parseRows(html);
              const now = Date.now();
              for (const o of state.orders) {
                const inv = o.invoiceNumber;
                if (state.sent[inv]) continue;
                if (listed.has(inv)) {
                  state.sent[inv] = { inView: true, where: 'Shippop' };
                  continue;
                }
                const dup = dupFor(o, rows, now);
                if (dup) state.sent[inv] = { dupName: true, where: 'Shippop', reason: dupReason(dup) };
              }
            }
          } else if (loadCheckView && site.name === 'iShip' && state.orders.length) {
            // owner 2026-12-06: mark orders already created in iShip so they show dimmed and unticked
            const listed = await ishipListed(state.orders.map((o) => o.invoiceNumber));
            if (listed) {
              for (const inv of listed) if (!state.sent[inv]) state.sent[inv] = { inView: true, where: 'iShip' };
            }
          }
          state.loaded = true;
          const ready = state.orders.filter((o) => isDefault(o, state.channels, state.sent)).map((o) => o.invoiceNumber);
          state.picked = new Set(site.multi ? ready : ready.slice(0, 1));
          render();
        } catch (e) {
          state.loading = false;
          state.error = String((e && e.message) || e || 'ดึงข้อมูลไม่ได้');
          render();
        }
      })().finally(() => { loadPending = null; loadCheckView = false; });
    }
    return loadPending;
  }

  function visible() {
    return state.orders.filter((o) => state.channels.includes(o.contactMethod || ''));
  }

  function allChannels() {
    return [...new Set([...DEFAULT_CHANNELS, ...state.orders.map((o) => o.contactMethod || '')])];
  }

  // ---- UI ----
  let filling = false;
  function render() {
    if (!state.open) {
      const waiting = state.loaded ? state.orders.filter((o) => isDefault(o, state.channels, state.sent)).length : null;
      const badge = waiting != null ? ` <span class="ba-badge">${waiting} รอส่ง</span>` : '';
      const toast = state.toast ? `<div class="ba-toast">${esc(state.toast)}</div>` : '';
      root.innerHTML = `${toast}<button class="ba-fab" data-act="open">📦 ดึงออเดอร์${site.multi ? ' ' : ' COD / SPX / EMS '}จาก Shipnity${badge}</button>`;
      return;
    }
    const vis = visible();
    const rows = vis
      .map((o) => {
        const sent = state.sent[o.invoiceNumber];
        const picked = state.picked.has(o.invoiceNumber);
        const sentLabel = sent
          ? sent.dupName ? esc(sent.reason)
            : sent.where === 'iShip' ? `ส่งเข้า iShip แล้ว${sent.ref ? ' #' + esc(sent.ref) : ''}`
            : sent.inView ? `อยู่ใน ${esc(sent.where || 'Shippop')} แล้ว`
            : `ส่ง ${esc(sent.where || 'Shippop')} แล้ว${sent.ref ? ' #' + esc(sent.ref) : ''}`
          : '';
        const tags = [
          `<span class="ba-tag">${esc(STATUS_TH[o.status] || o.status)}</span>`,
          `<span class="ba-tag">${esc(o.contactMethod || 'ไม่ระบุ')}</span>`,
          `<span class="ba-tag">${esc(o.shippingType)}</span>`,
          isCod(o) ? `<span class="ba-tag ba-warn">COD ฿${esc(o.codPrice)}</span>` : '',
          isSpx(o) && !site.multi ? '<span class="ba-tag ba-warn">SPX → ระบบเลือก SPX ให้ (ถ้าไม่มีค่าพื้นที่ห่างไกล)</span>' : '',
          isEms(o) && !site.multi ? '<span class="ba-tag ba-warn">EMS → เลือกขนส่ง ไปรษณีย์ไทย EMS</span>' : '',
          sent ? `<span class="ba-tag ba-done">${sentLabel}</span>` : '',
          !o.postcode || !o.tel ? '<span class="ba-tag ba-warn">ข้อมูลไม่ครบ</span>' : '',
          flashTag(flash(o)),
        ].join('');
        return `
        <label class="ba-card ba-pick ${sent ? 'ba-dim' : ''} ${picked ? 'ba-picked' : ''}">
          <input type="${site.multi ? 'checkbox' : 'radio'}" name="ba-pick" data-act="pick" data-inv="${esc(o.invoiceNumber)}" ${picked ? 'checked' : ''}>
          <div>
            <div class="ba-row"><b>${esc(o.invoiceNumber)} · ${esc(o.name)}</b><span>${esc(o.postcode)}</span></div>
            <div class="ba-addr">${esc(products(o))}</div>
            <div>${tags}</div>
          </div>
        </label>`;
      })
      .join('');
    const chips = allChannels()
      .map((c) => `<label class="ba-chip ${state.channels.includes(c) ? 'ba-on' : ''}"><input type="checkbox" data-act="chan" data-c="${esc(c)}" ${state.channels.includes(c) ? 'checked' : ''}> ${esc(c || 'ไม่ระบุ')}</label>`)
      .join('');
    const n = vis.filter((o) => state.picked.has(o.invoiceNumber)).length;
    const what = site.multi ? 'ยังไม่ส่ง' : 'COD / SPX / EMS ยังไม่ส่ง';
    const bar = site.multi && !state.loading && vis.length
      ? `<div class="ba-bar"><span>เลือกแล้ว ${n} จาก ${vis.length}</span><button type="button" class="ba-all" data-act="all">เลือกทั้งหมด</button></div>`
      : '';
    root.innerHTML = `
      <div class="ba-backdrop" data-act="close"></div>
      <div class="ba-panel ba-wide">
        <div class="ba-head"><b>ออเดอร์ Shipnity ${state.days} วันล่าสุด (${what})</b>
          <button class="ba-x" data-act="reload" title="โหลดใหม่">↻</button><button class="ba-x" data-act="close">✕</button></div>
        <div class="ba-chips">${chips}</div>
        ${bar}
        ${state.error ? `<div class="ba-note"><div>${esc(state.error)}</div><button type="button" class="ba-retry" data-act="reload">↻ ลองใหม่</button></div>` : ''}
        <div class="ba-list">${state.loading ? '<div class="ba-empty">กำลังโหลด…</div>' : rows || `<div class="ba-empty">ไม่มีออเดอร์${site.multi ? '' : ' COD / SPX / EMS '}ที่รอส่ง</div>`}</div>
        <div class="ba-foot">
          <button class="ba-go" data-act="fill" ${n && !filling ? '' : 'disabled'}>กรอก ${n} รายการลง ${site.name}</button>
          <div>ตรวจแล้วกด <b>${site.save}</b> เองนะ</div>
        </div>
      </div>`;
  }

  root.addEventListener('change', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'pick') {
      if (!site.multi) state.picked.clear();
      if (b.checked) state.picked.add(b.dataset.inv);
      else state.picked.delete(b.dataset.inv);
    } else if (b.dataset.act === 'chan') {
      const c = b.dataset.c;
      state.channels = b.checked ? [...state.channels, c] : state.channels.filter((x) => x !== c);
      chrome.storage.local.set({ channels: state.channels });
    }
    render();
  });

  root.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-act]');
    if (!b || b.tagName === 'INPUT') return;
    const act = b.dataset.act;
    if (act === 'open') {
      state.open = true;
      state.toast = '';
      load();
    } else if (act === 'reload') load();
    else if (act === 'close') state.open = false;
    else if (act === 'all') {
      const vis = visible();
      const unsent = vis.filter((o) => !state.sent[o.invoiceNumber]);
      const pool = unsent.length ? unsent : vis.filter((o) => !state.sent[o.invoiceNumber]?.dupName);
      const allOn = pool.every((o) => state.picked.has(o.invoiceNumber));
      for (const o of pool) {
        if (allOn) state.picked.delete(o.invoiceNumber);
        else state.picked.add(o.invoiceNumber);
      }
    } else if (act === 'fill') {
      if (filling) return;
      filling = true;
      try {
        const orders = visible().filter((o) => state.picked.has(o.invoiceNumber));
        const inForm = site.multi ? new Set([...document.getElementById('create').querySelectorAll('[name="to_remark[]"]')].map((x) => x.value.trim()).filter(Boolean)) : null;
        const done = await site.fill(orders);
        if (done.length) {
          await savePending(site.name, done, inForm);
          state.toast = `กรอกแล้ว ${done.length} รายการ — ตรวจแล้วกด ${site.save}`;
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => { state.toast = ''; render(); }, 5000);
        }
        state.open = false;
        render();
        if (done.length < orders.length) alert('กรอกได้ ' + done.length + ' จาก ' + orders.length + ' รายการ');
      } catch (err) {
        state.error = String((err && err.message) || err || 'กรอกไม่ได้');
        render();
      } finally {
        filling = false;
      }
      return;
    }
    render();
  });

  // Triggered by the Telegram hub's "fill" button via background.js: fills receiver rows only, never submits.
  async function fillReady(invoice) {
    if (filling) return { ok: false, error: 'กำลังกรอก ' + site.name + ' อยู่ — รอสักครู่' };
    filling = true;
    try {
      // always a fresh list: the tab may be hours old and orders booked since then are now in `sent`
      await load();
      if (state.error) return { ok: false, error: state.error };
      let orders;
      let inForm = null;
      if (site.multi) {
        // a second press before บันทึก must not add the same receivers again (remark = invoice number)
        inForm = new Set([...document.getElementById('create').querySelectorAll('[name="to_remark[]"]')].map((e) => e.value.trim()).filter(Boolean));
        orders = state.orders.filter((o) => isDefault(o, state.channels, state.sent) && !inForm.has(o.invoiceNumber));
        if (!orders.length) return { ok: false, error: inForm.size ? 'กรอกไว้ในแท็บ ' + site.name + ' แล้ว — ตรวจแล้วกดบันทึกได้เลย' : 'ไม่มีออเดอร์รอส่งใน ' + site.name };
      } else {
        if (!invoice) return { ok: false, error: 'ไม่ได้ระบุเลขที่ออเดอร์' };
        const o = state.orders.find((x) => x.invoiceNumber === invoice);
        if (!o) return { ok: false, error: 'ไม่เจอออเดอร์ ' + invoice + ' ในรายการ ' + site.name };
        orders = [o];
      }
      const done = await site.fill(orders);
      if (done.length) await savePending(site.name, done, inForm);
      return { ok: true, filled: done, missed: orders.length - done.length };
    } finally {
      filling = false;
    }
  }

  // 2026-11-21 (live, the first auto run hung): Shippop's บันทึก requires ตำบล/อำเภอ/จังหวัด, which are filled only by
  // picking from its address dropdown (ul.ac-list.suggestion, "ตำบล » อำเภอ » จังหวัด » รหัส"); without them the page
  // alert()s and waits for someone. Pick the one option with the order's postcode whose ตำบล is in the address;
  // anything else (no dropdown, none, two) → an error, and บันทึก is never pressed. → error text or null.
  // 2026-11-23 (live, TK34): when /address/collection/ has a single match, Shippop shows no ul.ac-list.suggestion and
  // fills hidden to_subdistrict[] / to_district[] / to_province[] / to_postcode[] directly. Clear those hidden fields
  // before firing input/keyup so stale values cannot count, then accept an auto-filled row only when postcode and ตำบล match.
  const thaiKey = (s) => String(s || '').replace(/\s+/g, '').replace(/^(ต\.|ตำบล|แขวง)/, '');
  async function pickAddress(tr, o) {
    const val = (n) => String(((tr.querySelector(`[name="${n}"]`) || {}).value) || '').trim();
    const input = tr.querySelector('[name="to_address[]"]');
    if (!input) return 'ไม่พบช่องที่อยู่ (' + o.invoiceNumber + ')';
    for (const n of ['to_subdistrict[]', 'to_district[]', 'to_province[]']) {
      const el = tr.querySelector(`[name="${n}"]`);
      if (el) el.value = '';
    }
    if (input.focus) input.focus();
    for (const t of ['input', 'keyup']) input.dispatchEvent(new Event(t, { bubbles: true }));
    const pc = String(o.postcode || '').trim();
    const addr = thaiKey(o.addressWithoutZipcode);
    let ul = null;
    let autoPicked = false;
    for (let i = 0; i < 100 && !ul && !autoPicked; i++) {
      const u = document.querySelector('ul.ac-list.suggestion');
      if (u && u.offsetParent !== null && u.children && u.children.length) ul = u;
      else if (val('to_subdistrict[]') && val('to_district[]') && val('to_province[]')) autoPicked = true;
      else await sleep(50);
    }
    if (!ul && autoPicked) {
      const sub = thaiKey(val('to_subdistrict[]'));
      if (val('to_postcode[]') !== pc || !sub || !addr.includes(sub)) {
        return 'เลือกตำบลให้ไม่ได้ (ไม่ตรง) ' + o.invoiceNumber;
      }
      return null;
    }
    if (!ul) return 'Shippop ไม่มีรายการตำบลให้เลือก (' + o.invoiceNumber + ')';
    const opts = [...ul.children]
      .map((li) => ({ li, p: String(li.innerText || li.textContent || '').split('»').map((x) => x.trim()) }))
      .filter((x) => x.p.length === 4 && x.p[3] === pc && thaiKey(x.p[0]) && addr.includes(thaiKey(x.p[0])));
    if (opts.length !== 1) return 'เลือกตำบลให้ไม่ได้ (' + (opts.length ? 'ตรงหลายตัว' : 'ไม่ตรง') + ') ' + o.invoiceNumber;
    opts[0].li.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    opts[0].li.click();
    for (let i = 0; i < 20 && !val('to_subdistrict[]'); i++) await sleep(50);
    if (!val('to_subdistrict[]') || !val('to_district[]') || !val('to_province[]')) return 'เลือกตำบลไม่สำเร็จ ' + o.invoiceNumber;
    if (val('to_postcode[]') !== pc) return 'รหัสไปรษณีย์ไม่ตรง ' + o.invoiceNumber;
    return null;
  }

  // Every receiver field counts as "in use" when clearing (hidden ตำบล/อำเภอ/จังหวัด too).
  const SHIPPOP_RECEIVER_FIELDS = [
    'to_name[]', 'to_phone[]', 'to_address[]', 'to_postcode[]', 'to_remark[]',
    'to_subaddress[]', 'to_subdistrict[]', 'to_district[]', 'to_province[]',
  ];
  function shippopRowsOf(form) {
    const seen = new Set();
    const out = [];
    for (const el of [...form.querySelectorAll('[name="to_name[]"]')]) {
      const tr = el.closest('tr');
      if (tr && !seen.has(tr)) { seen.add(tr); out.push(tr); }
    }
    return out;
  }
  const shippopVal = (tr, n) => {
    const el = tr.querySelector(`[name="${n}"]`);
    return String((el && el.value) || '').trim();
  };
  // Every receiver field counts as "in use", so a half-typed row is caught too (not just a remark).
  function shippopFilledRows(form) {
    const names = ['to_name[]', 'to_phone[]', 'to_address[]', 'to_postcode[]', 'to_remark[]'];
    const cols = names.map((n) => [...form.querySelectorAll(`[name="${n}"]`)]);
    const out = [];
    for (let i = 0; i < (cols[0] || []).length; i++) {
      if (cols.some((c) => String((c[i] && c[i].value) || '').trim())) out.push(String((cols[4][i] && cols[4][i].value) || '').trim());
    }
    return out;
  }

  // live 2026-11-23: a failed run of our own (the same invoices) leaves its rows in the form, and a reload keeps
  // them, so every retry was refused. Clear ONLY those rows: every filled row's remark must be one of
  // autoBook.invoices (a foreign remark or a half-typed row belongs to staff and is never touched). /order/view/
  // must be readable and must not already list an invoice — a reload is no help once it is booked. Never click
  // "ล้างข้อมูล": its confirm() would freeze an unattended run.
  // → true = cleared (fill as normal); false = the old reload refusal; string = report this error instead.
  async function clearOwnLeftovers(form, autoBook) {
    if (!autoBook || (autoBook.step !== 'failed' && autoBook.step !== 'fill')) return false;
    const invoices = Array.isArray(autoBook.invoices) ? autoBook.invoices.map(String).filter(Boolean) : [];
    if (!invoices.length) return false;
    const own = new Set(invoices);
    // A failed earlier booking run records its invoices in pending (savePending(..., auto) right before บันทึก). Those
    // rows are ours too, though the current autoBook no longer lists them; without this every retry only reloaded and
    // failed. Rows a staff fill left (pending without auto) are still never cleared.
    const { pending } = await chrome.storage.local.get('pending');
    const prev = pending && pending.bySite && pending.bySite.Shippop;
    if (prev && prev.auto && Array.isArray(prev.invoices)) for (const inv of prev.invoices) if (inv) own.add(String(inv));
    const rows = shippopRowsOf(form).filter((tr) => SHIPPOP_RECEIVER_FIELDS.some((n) => shippopVal(tr, n)));
    for (const tr of rows) {
      if (!own.has(shippopVal(tr, 'to_remark[]'))) return false; // a staff row: leave everything alone
    }
    let html;
    try {
      const res = await fetch('/order/view/', { credentials: 'include' });
      if (!res || !res.ok) return false;
      html = await res.text();
    } catch (e) {
      return false; // never clear blindly without checking the booking list
    }
    if (typeof html !== 'string') return false;
    // Whole token only, so TK50 never matches TK505 or X-TK50.
    const token = (inv) => new RegExp('(^|[^A-Za-z0-9_])' + inv.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^A-Za-z0-9_])');
    const found = invoices.find((inv) => token(inv).test(html));
    if (found) return 'มีออเดอร์ ' + found + ' ในรายการ Shippop แล้ว — ตรวจก่อนจองซ้ำ';
    for (const tr of rows) {
      for (const n of SHIPPOP_RECEIVER_FIELDS) {
        const el = tr.querySelector(`[name="${n}"]`);
        if (!el) continue;
        el.value = '';
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    if (shippopFilledRows(form).length) return false; // Shippop kept a value: keep the old refusal
    return true;
  }

  // Triggered by background.js bookingAuto(): fill exactly autoBook.invoices (never the whole list) and
  // press บันทึก. A form with old rows makes background.js reload the tab and ask again, so a stale receiver can
  // never ride along.
  async function autoBookFill() {
    const { autoBook } = await chrome.storage.local.get('autoBook');
    if (!freshAutoBook(autoBook, 'fill')) return { ok: false, error: 'ไม่มีรายการจองอัตโนมัติที่รอกรอก' };
    if (filling) return { ok: false, error: 'กำลังกรอก Shippop อยู่ — รอสักครู่' };
    filling = true;
    try {
      const form = document.getElementById('create');
      const blocked = shippopAccountBlocked();
      if (blocked) return { ok: false, error: blocked };
      // Every receiver field counts as "in use", so a half-typed row is cleared too (not just a remark).
      const filledRows = () => shippopFilledRows(form);
      // Old rows → ask background.js to reload the tab (never press "ล้างข้อมูล": a confirm() dialog there would
      // freeze the page with no one to answer it). Rows left by our own failed run are cleared first.
      if (filledRows().length) {
        const cleared = await clearOwnLeftovers(form, autoBook);
        if (cleared !== true) {
          // An invoice already on /order/view/ is not fixed by a reload: report the duplicate instead.
          if (typeof cleared === 'string') return { ok: false, error: cleared };
          return { ok: false, reload: true, error: 'ฟอร์มมีข้อมูลเดิม — ต้องโหลดหน้าใหม่' };
        }
      }
      await load(false);
      if (state.error) return { ok: false, error: state.error };
      const wanted = (autoBook.invoices || []).map(String);
      const orders = wanted.map((inv) => state.orders.find((o) => o.invoiceNumber === inv)).filter(Boolean);
      const missing = wanted.filter((inv) => !orders.some((o) => o.invoiceNumber === inv));
      if (missing.length) return { ok: false, error: 'ไม่เจอออเดอร์ ' + missing.join(', ') + ' ในรายการ Shippop' };
      const done = await site.fill(orders);
      if (done.length !== wanted.length) return { ok: false, error: 'กรอกได้ ' + done.length + ' จาก ' + wanted.length + ' รายการ' };
      const remarks = filledRows();
      if (remarks.length !== wanted.length || !sameSet(remarks, wanted)) return { ok: false, error: 'แถวในฟอร์มไม่ตรงกับรายการที่จะจอง' };
      // Anything Shippop's บันทึก would alert() about is checked here first: an alert would stop the run with no one there.
      for (const o of orders) {
        if (!/^0\d{8,9}$/.test(String(o.tel || '').replace(/\D/g, ''))) return { ok: false, error: 'เบอร์โทรไม่ถูกต้อง ' + o.invoiceNumber };
      }
      for (const el of [...form.querySelectorAll('[name="to_remark[]"]')]) {
        const o = orders.find((x) => x.invoiceNumber === String(el.value || '').trim());
        if (!o) continue;
        const err = await pickAddress(el.closest('tr'), o);
        if (err) return { ok: false, error: err };
      }
      const rowErr = await initShippopLastRow(form);
      if (rowErr) return { ok: false, error: rowErr };
      await savePending('Shippop', done, new Set(), true);
      const submit = [...document.querySelectorAll('#create button, #create input[type="submit"], #create a')].find((b) => (b.innerText || b.textContent || b.value || '').trim() === 'บันทึก');
      if (submit) submit.click();
      else if (typeof form.requestSubmit === 'function') form.requestSubmit();
      else if (typeof form.submit === 'function') form.submit();
      else return { ok: false, error: 'ไม่พบปุ่ม บันทึก' };
      return { ok: true, filled: done };
    } finally {
      filling = false;
    }
  }

  chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
    if (msg && msg.type === 'autoBookFill') {
      autoBookFill().then(reply, (e) => reply({ ok: false, error: String(e.message || e) }));
      return true;
    }
    if (!msg || msg.type !== 'fillReady') return false;
    fillReady(msg.invoice).then(reply, (e) => reply({ ok: false, error: String(e.message || e) }));
    return true;
  });

  render();
  document.documentElement.dataset.bolsoAutofill = chrome.runtime.getManifest().version;
})();

;
})();
