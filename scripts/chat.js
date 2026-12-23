// App-only mobile chat screen over Whalebox (chat.whalebox.co). Plain JS IIFE, no frameworks.
(function (root) {
  'use strict';
  if (root.__bolsoChat) return;

  const PAGE_ID = '260679961473061';
  const IG_SHOP_ID = '17841408162430742';
  const FB_SHOP_ID = PAGE_ID;
  const BASE = 'https://www.whalebox.co/pages/' + PAGE_ID + '/chats';
  const CSRF_URL = 'https://www.whalebox.co/get_csrf_token';
  const THAI_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const AVATAR_COLORS = ['#F59E0B', '#10B981', '#8B5CF6', '#EC4899', '#3B82F6', '#14B8A6', '#EF4444', '#6366F1'];
  const STATUS_TH = {
    paid: 'ชำระแล้ว', shipped: 'ส่งแล้ว', sent: 'ส่งแล้ว', delivered: 'ส่งแล้ว', completed: 'สำเร็จ',
    cancelled: 'ยกเลิก', canceled: 'ยกเลิก', unpaid: 'รอชำระ', pending: 'รอดำเนินการ',
    waiting: 'รอชำระ', confirmed: 'ยืนยันแล้ว', packing: 'กำลังแพ็ค', draft: 'ร่าง'
  };
  const STORAGE_PLATFORM = 'bolsoChatPlatform';
  const STORAGE_OPEN = 'bolsoChatOpen';
  const STORAGE_MODE = 'bolsoChatMode';
  const STORAGE_MODE_AT = 'bolsoChatModeAt';
  const NATIVE_MODE_TTL_MS = 30 * 60 * 1000;

  function normalizePlatform(p) {
    const s = String(p || '').toLowerCase();
    return (s === 'messenger' || s === 'facebook' || s === 'fb') ? 'messenger' : 'instagram';
  }
  function platformLabel(p) {
    return normalizePlatform(p) === 'messenger' ? 'Facebook' : 'Instagram';
  }
  function isShopId(id) {
    const s = id == null ? '' : String(id);
    return s === IG_SHOP_ID || s === FB_SHOP_ID;
  }
  function isMine(msg) {
    return Boolean(msg && msg.from && isShopId(msg.from.id));
  }
  function extractCustomerId(chat, platform) {
    if (!chat) return '';
    const p = normalizePlatform(platform);
    const parts = (chat.participants && Array.isArray(chat.participants.data)) ? chat.participants.data : [];
    const senders = (chat.senders && Array.isArray(chat.senders.data)) ? chat.senders.data : [];
    if (p === 'messenger') {
      const s = senders.find((x) => x && x.id != null && !isShopId(x.id)) || senders[0];
      if (s && s.id != null) return String(s.id);
      const o = parts.find((x) => x && x.id != null && !isShopId(x.id));
      if (o && o.id != null) return String(o.id);
    } else {
      const o = parts.find((x) => x && x.id != null && !isShopId(x.id));
      if (o && o.id != null) return String(o.id);
      const s = senders.find((x) => x && x.id != null && !isShopId(x.id)) || senders[0];
      if (s && s.id != null) return String(s.id);
    }
    if (chat.customer_id != null) return String(chat.customer_id);
    if (chat.facebook_id != null) return String(chat.facebook_id);
    return '';
  }
  function extractCustomerName(chat, platform) {
    if (!chat) return 'ลูกค้า';
    if (chat.name && String(chat.name).trim()) return String(chat.name).trim();
    const cid = extractCustomerId(chat, platform);
    const list = []
      .concat((chat.participants && chat.participants.data) || [])
      .concat((chat.senders && chat.senders.data) || []);
    const hit = list.find((x) => x && (cid ? String(x.id) === cid : !isShopId(x.id)));
    if (hit && (hit.name || hit.username)) return String(hit.name || hit.username).trim();
    return 'ลูกค้า';
  }
  function extractUsername(chat, platform) {
    if (!chat) return '';
    if (typeof chat.username === 'string' && chat.username.trim()) return chat.username.trim();
    const cid = extractCustomerId(chat, platform);
    const list = []
      .concat((chat.participants && Array.isArray(chat.participants.data)) ? chat.participants.data : [])
      .concat((chat.senders && Array.isArray(chat.senders.data)) ? chat.senders.data : []);
    const hit = list.find((x) => x && !isShopId(x.id) && (cid ? String(x.id) === cid : true) && x.username != null && String(x.username).trim());
    return hit ? String(hit.username).trim() : '';
  }
  function latestMessage(chat) {
    const list = (chat && chat.messages && Array.isArray(chat.messages.data)) ? chat.messages.data : [];
    return list[0] || null;
  }
  function isLastFromCustomer(chat) {
    const latest = latestMessage(chat);
    return Boolean(latest && latest.from && latest.from.id != null && String(latest.from.id) !== '' && !isMine(latest));
  }
  function extractSnippet(chat) {
    const latest = latestMessage(chat);
    if (!latest) return '';
    const text = typeof latest.message === 'string' ? latest.message.trim().replace(/\s+/g, ' ') : '';
    let fallback = '📷 รูปภาพ';
    if (!text) {
      const attList = (latest.attachments && Array.isArray(latest.attachments.data)) ? latest.attachments.data : [];
      if (attList.length) {
        if (attList.some(isVideoAttachment)) fallback = '🎬 วิดีโอ';
        else if (attList.some((a) => a && (a.image_data || /^image\//i.test(String(a.mime_type || ''))))) fallback = '📷 รูปภาพ';
        else fallback = '📎 ไฟล์แนบ';
      }
    }
    return (isMine(latest) ? 'คุณ: ' : '') + (text || fallback);
  }
  function parseTime(v) {
    if (v == null || v === '') return NaN;
    if (v instanceof Date) return v.getTime();
    if (typeof v === 'number') return v < 1e12 ? v * 1000 : v;
    const s = String(v).trim();
    if (/^\d+$/.test(s)) {
      const n = Number(s);
      return n < 1e12 ? n * 1000 : n;
    }
    return Date.parse(s);
  }
  function extractReadRaw(info) {
    return info && typeof info === 'object'
      ? (info.facebook_read_at ?? info.facebookReadAt ?? info.read_at ?? info.readAt)
      : info;
  }
  function hasUnreadCount(chat) {
    if (!chat || typeof chat !== 'object') return false;
    const raw = chat.unread_count ?? chat.unreadCount;
    return typeof raw !== 'boolean' && Number(raw) > 0;
  }
  function isUnread(chat, info) {
    if (!chat || typeof chat !== 'object') return false;
    if (hasUnreadCount(chat)) return true;
    if (!isLastFromCustomer(chat)) return false;
    const updatedRaw = chat.updated_time ?? chat.updatedTime;
    const readMs = parseTime(extractReadRaw(info));
    if (!Number.isFinite(readMs)) return true;
    const updatedMs = parseTime(updatedRaw);
    if (!Number.isFinite(updatedMs)) return false;
    return readMs < updatedMs;
  }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function dayDiff(d, ref) {
    const a = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate()).getTime();
    const b = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    return Math.round((a - b) / 86400000);
  }
  function formatClock(ts) {
    const ms = parseTime(ts);
    if (!Number.isFinite(ms)) return '';
    const d = new Date(ms);
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function formatShortDate(ts) {
    const ms = parseTime(ts);
    if (!Number.isFinite(ms)) return '';
    const d = new Date(ms);
    return d.getDate() + ' ' + THAI_MONTHS[d.getMonth()];
  }
  function formatTimeLabel(ts, now) {
    const ms = parseTime(ts);
    if (!Number.isFinite(ms)) return '';
    const d = new Date(ms);
    const ref = now != null ? new Date(parseTime(now) || now) : new Date();
    const diff = dayDiff(d, ref);
    if (diff === 0) return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    if (diff === 1) return 'เมื่อวาน';
    return d.getDate() + ' ' + THAI_MONTHS[d.getMonth()];
  }
  function formatDateSeparator(ts, now) {
    const ms = parseTime(ts);
    if (!Number.isFinite(ms)) return '';
    const d = new Date(ms);
    const ref = now != null ? new Date(parseTime(now) || now) : new Date();
    const diff = dayDiff(d, ref);
    if (diff === 0) return 'วันนี้';
    if (diff === 1) return 'เมื่อวาน';
    return d.getDate() + ' ' + THAI_MONTHS[d.getMonth()];
  }
  function dateKey(ts) {
    const ms = parseTime(ts);
    if (!Number.isFinite(ms)) return '';
    const d = new Date(ms);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function avatarColor(id) {
    const s = String(id == null ? '' : id);
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return AVATAR_COLORS[(h >>> 0) % AVATAR_COLORS.length];
  }
  function avatarLetter(name) {
    const s = String(name || '').trim();
    return s ? Array.from(s)[0].toUpperCase() : '?';
  }
  function listUrl(platform, nextPage) {
    const u = BASE + '.json?platform=' + encodeURIComponent(normalizePlatform(platform)) + '&status=0';
    return nextPage ? u + '&next=' + encodeURIComponent(nextPage) : u;
  }
  function shipnityInfoUrl() {
    return BASE + '/shipnity_info';
  }
  function conversationUrl(threadId, cursor) {
    const u = BASE + '/' + encodeURIComponent(threadId) + '/conversation.json';
    return cursor ? u + '?next=' + encodeURIComponent(cursor) : u;
  }
  function ordersUrl(threadId, customerId, platform) {
    const pageUid = normalizePlatform(platform) === 'instagram' ? IG_SHOP_ID : FB_SHOP_ID;
    return BASE + '/' + encodeURIComponent(threadId) + '/orders.json?facebook_id=' +
      encodeURIComponent(customerId) + '&facebook_page_uid=' + encodeURIComponent(pageUid);
  }
  function readUrl(customerId) {
    return BASE + '/' + encodeURIComponent(customerId) + '/read';
  }
  function sendUrl(customerId) {
    return BASE + '/' + encodeURIComponent(customerId) + '/send_message';
  }
  function buildSendBody(opts) {
    const body = {
      message: opts.message,
      customer_name: opts.customerName || '',
      customer: String(opts.customerId),
      tid: opts.tid
    };
    if (normalizePlatform(opts.platform) === 'instagram') body.platform = 'instagram';
    return body;
  }
  function isLoginPath(pathname) {
    const p = String(pathname || '');
    return p.startsWith('/login') || p.startsWith('/users/sign_in');
  }
  function shouldStayHidden(pathname, mode, ageMs) {
    if (mode !== 'native') return false;
    if (isLoginPath(pathname)) return false;
    if (typeof ageMs !== 'number' || !Number.isFinite(ageMs)) return false;
    return ageMs <= NATIVE_MODE_TTL_MS;
  }
  function pickChatRow(candidates, name) {
    const target = String(name == null ? '' : name).trim().toLowerCase();
    if (!target || !Array.isArray(candidates)) return -1;
    let bestIdx = -1;
    let bestSize = Infinity;
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      if (!c) continue;
      const raw = String(c.text == null ? '' : c.text).trim().toLowerCase();
      const stripped = raw.replace(/^ใหม่\s*/, '');
      if (!raw.startsWith(target) && !stripped.startsWith(target)) continue;
      const sz = typeof c.size === 'number' && Number.isFinite(c.size) ? c.size : raw.length;
      if (bestIdx === -1 || sz < bestSize) {
        bestIdx = i;
        bestSize = sz;
      }
    }
    return bestIdx;
  }
  function matchesPlatformHtml(html, plat) {
    const p = String(plat == null ? '' : plat).trim().toLowerCase();
    const s = String(html == null ? '' : html);
    if (p === 'instagram') return /instagram/i.test(s);
    if (p === 'facebook' || p === 'messenger') return /mdi-facebook|facebook/i.test(s) && !/instagram/i.test(s);
    return false;
  }
  function pickPlatformItem(items, plat) {
    const p = String(plat == null ? '' : plat).trim().toLowerCase();
    if (p !== 'instagram' && p !== 'facebook' && p !== 'messenger') return -1;
    if (!Array.isArray(items)) return -1;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (!it) continue;
      if (!/bolso/i.test(String(it.text == null ? '' : it.text))) continue;
      if (matchesPlatformHtml(it.html, p)) return i;
    }
    return -1;
  }
  function isSafeMediaUrl(url) {
    return typeof url === 'string' && /^(https?:\/\/|blob:)/i.test(url.trim());
  }
  function isVideoAttachment(a) {
    if (!a || typeof a !== 'object') return false;
    return Boolean(a.video_data) || /^video\//i.test(String(a.mime_type || ''));
  }
  function extractImages(msg) {
    const out = [];
    if (msg && msg._localPreview) {
      out.push({ url: msg._localPreview, previewUrl: msg._localPreview });
      return out;
    }
    const list = (msg && msg.attachments && Array.isArray(msg.attachments.data)) ? msg.attachments.data : [];
    for (const a of list) {
      if (isVideoAttachment(a)) continue;
      const img = a && a.image_data;
      if (!img) continue;
      const url = img.url || img.preview_url || '';
      const previewUrl = img.preview_url || img.url || '';
      if (isSafeMediaUrl(url) && isSafeMediaUrl(previewUrl)) {
        out.push({ url, previewUrl, width: img.width, height: img.height });
      }
    }
    return out;
  }
  function extractVideos(msg) {
    const out = [];
    const list = (msg && msg.attachments && Array.isArray(msg.attachments.data)) ? msg.attachments.data : [];
    for (const a of list) {
      if (!isVideoAttachment(a)) continue;
      const vd = a.video_data;
      const url = (vd && vd.url) || a.file_url || '';
      const previewRaw = (vd && vd.preview_url) || '';
      if (isSafeMediaUrl(url)) {
        const item = { url, previewUrl: isSafeMediaUrl(previewRaw) ? previewRaw : '' };
        if (vd && vd.width != null) item.width = vd.width;
        if (vd && vd.height != null) item.height = vd.height;
        out.push(item);
      }
    }
    return out;
  }
  function countOtherAttachments(msg) {
    const list = (msg && msg.attachments && Array.isArray(msg.attachments.data)) ? msg.attachments.data : [];
    let count = 0;
    for (const a of list) {
      if (!a || typeof a !== 'object') continue;
      if (a.image_data || isVideoAttachment(a)) continue;
      count++;
    }
    return count;
  }
  function attachmentFallbackLabel(msg) {
    if (msg && msg._file) return '📷 รูปภาพ';
    const list = (msg && msg.attachments && Array.isArray(msg.attachments.data)) ? msg.attachments.data : [];
    if (list.some(isVideoAttachment)) return '🎬 วิดีโอ';
    if (list.some((a) => a && (a.image_data || /^image\//i.test(String(a.mime_type || ''))))) return '📷 รูปภาพ';
    return '📎 ไฟล์แนบ';
  }
  function linkifyParts(text) {
    const s = String(text == null ? '' : text);
    if (!s) return [];
    const out = [];
    const re = /https?:\/\/[^\s<>"']+/g;
    let last = 0, m;
    while ((m = re.exec(s)) !== null) {
      if (m.index > last) out.push({ type: 'text', value: s.slice(last, m.index) });
      let href = m[0], trail = '';
      while (/[.,!?;:)\]]$/.test(href)) {
        const ch = href.slice(-1);
        if (ch === ')' && (href.match(/\(/g) || []).length >= (href.match(/\)/g) || []).length) break;
        trail = ch + trail;
        href = href.slice(0, -1);
      }
      if (/^https?:\/\/\S+/.test(href)) {
        out.push({ type: 'link', href, label: href });
        last = m.index + href.length;
      } else {
        out.push({ type: 'text', value: m[0] });
        last = m.index + m[0].length;
      }
    }
    if (last < s.length) out.push({ type: 'text', value: s.slice(last) });
    return out;
  }
  function formatOrderStatus(order) {
    if (!order) return '';
    if (order.cancelled) return 'ยกเลิก';
    const raw = order.status == null ? '' : String(order.status).trim();
    if (!raw) return '';
    return STATUS_TH[raw.toLowerCase()] || raw;
  }
  function formatOrderPrice(price) {
    if (price == null || price === '') return '';
    const n = Number(price);
    return (Number.isFinite(n) ? n.toLocaleString('en-US') : String(price)) + '฿';
  }
  function formatOrderSummary(order) {
    if (!order) return '';
    const inv = order.invoice_number || order.invoiceNumber || '';
    const price = formatOrderPrice(order.price);
    const status = formatOrderStatus(order);
    const date = formatShortDate(order.created_at || order.createdAt);
    const main = [inv, price, status].filter(Boolean).join(' · ');
    if (!main && !date) return '';
    return 'ล่าสุด ' + main + (date ? (main ? ' (' + date + ')' : date) : '');
  }
  function formatOrdersPill(loaded, count) {
    return loaded ? ('🧾 ออเดอร์ ' + (Number(count) || 0)) : '🧾 ออเดอร์';
  }
  function shouldApplyOrders(reqEpoch, curEpoch, reqChatId, currentChat) {
    if (!currentChat || reqChatId == null || currentChat.id == null) return false;
    return Number.isFinite(reqEpoch) && reqEpoch === curEpoch && String(currentChat.id) === String(reqChatId);
  }
  function mergeMessages(existing, incoming) {
    const byId = new Map();
    const locals = [];
    for (const m of (existing || [])) {
      if (!m) continue;
      if (m._localId && (!m.id || m.id === m._localId)) locals.push(m);
      else if (m.id != null) byId.set(String(m.id), m);
    }
    const inc = incoming || [];
    for (const m of inc) {
      if (!m) continue;
      if (m.id != null) byId.set(String(m.id), m);
    }
    const keptLocals = locals.filter((l) => {
      if (l.id && byId.has(String(l.id))) return false;
      if (l._status === 'sent' && !l._file) {
        const lt = parseTime(l.created_time);
        const dup = inc.some((m) => isMine(m) && (m.message || '') === (l.message || '') && Math.abs(parseTime(m.created_time) - lt) < 60000);
        if (dup) return false;
      }
      return true;
    });
    const merged = Array.from(byId.values()).concat(keptLocals);
    merged.sort((a, b) => {
      const ta = parseTime(a.created_time), tb = parseTime(b.created_time);
      if (Number.isFinite(ta) && Number.isFinite(tb) && ta !== tb) return ta - tb;
      return 0;
    });
    return merged;
  }
  function isSavedOrderText(text) {
    return /\(\s*[\d,]+(\.\d+)?\s*฿\s*\)/.test(String(text == null ? '' : text));
  }
  function stockNeedsBolso(stockText) {
    const s = String(stockText == null ? '' : stockText).trim().toLowerCase();
    return Boolean(s) && s !== 'bolso';
  }

  const helpers = {
    BASE, CSRF_URL, PAGE_ID, IG_SHOP_ID, FB_SHOP_ID, AVATAR_COLORS, THAI_MONTHS,
    normalizePlatform, platformLabel, isMine, isLastFromCustomer, extractCustomerId, extractCustomerName, extractUsername,
    extractSnippet, isUnread, formatTimeLabel, formatDateSeparator, formatClock,
    formatShortDate, avatarColor, avatarLetter, listUrl, shipnityInfoUrl,
    conversationUrl, ordersUrl, readUrl, sendUrl, buildSendBody,
    isLoginPath, shouldStayHidden, pickChatRow, pickPlatformItem, extractImages, extractVideos, linkifyParts, formatOrderStatus,
    formatOrderPrice, formatOrderSummary, formatOrdersPill, shouldApplyOrders, mergeMessages,
    isSavedOrderText, stockNeedsBolso
  };
  root.BolsoChat = helpers;
  if (typeof module !== 'undefined' && module.exports) module.exports = helpers;

  if (typeof document === 'undefined') return;
  try { if (root.top && root.top !== root) return; } catch (_) { return; }
  if (!root.location || root.location.hostname !== 'chat.whalebox.co') return;
  root.__bolsoChat = true;

  // ---- DOM helper (never uses innerHTML)
  function h(tag, attrs) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'className') el.className = v;
        else if (k === 'text') el.textContent = String(v);
        else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
        else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
        else if (k === 'hidden') el.hidden = Boolean(v);
        else if (k === 'disabled') el.disabled = Boolean(v);
        else el.setAttribute(k, v === true ? '' : String(v));
      }
    }
    for (let i = 2; i < arguments.length; i++) {
      const c = arguments[i];
      if (c == null || c === false) continue;
      if (Array.isArray(c)) {
        for (const x of c) if (x != null && x !== false) el.appendChild(typeof x === 'object' ? x : document.createTextNode(String(x)));
      } else {
        el.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
      }
    }
    return el;
  }
  function clearEl(el) {
    while (el && el.firstChild) el.removeChild(el.firstChild);
  }
  function makeAvatar(id, name, sizeClass) {
    return h('div', {
      className: 'bc-avatar ' + (sizeClass || ''),
      style: { background: avatarColor(id || name) },
      text: avatarLetter(name),
      'aria-hidden': 'true'
    });
  }

  // ---- Storage helpers
  function lsGet(k, def) { try { const v = root.localStorage.getItem(k); return v == null ? def : v; } catch (_) { return def; } }
  function lsSet(k, v) { try { root.localStorage.setItem(k, v); } catch (_) {} }
  function ssGet(k) { try { return root.sessionStorage.getItem(k); } catch (_) { return null; } }
  function ssSet(k, v) { try { root.sessionStorage.setItem(k, v); } catch (_) {} }
  function ssDel(k) { try { root.sessionStorage.removeItem(k); } catch (_) {} }

  // ---- Viewport management
  let savedViewports = null;
  function setMobileViewport() {
    const head = document.head || document.documentElement;
    if (!head) return;
    const existing = Array.from(document.querySelectorAll('meta[name="viewport"]'));
    if (savedViewports === null) savedViewports = existing.map((m) => m.getAttribute('content') || '');
    for (const m of existing) m.remove();
    const meta = document.createElement('meta');
    meta.setAttribute('name', 'viewport');
    meta.setAttribute('content', 'width=device-width, initial-scale=1');
    meta.setAttribute('data-bolso-viewport', '1');
    head.appendChild(meta);
  }
  function restoreViewport() {
    const head = document.head || document.documentElement;
    if (!head || savedViewports === null) return;
    for (const m of Array.from(document.querySelectorAll('meta[data-bolso-viewport="1"]'))) m.remove();
    for (const content of savedViewports) {
      const meta = document.createElement('meta');
      meta.setAttribute('name', 'viewport');
      meta.setAttribute('content', content);
      head.appendChild(meta);
    }
    savedViewports = null;
  }

  // ---- Styles
  function injectStyle() {
    if (document.getElementById('bolso-chat-style')) return;
    const style = document.createElement('style');
    style.id = 'bolso-chat-style';
    style.textContent = [
      '#bolso-chat{position:fixed;inset:0;z-index:2147483000;background:#F2F3F5;color:#111827;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans Thai","Sukhumvit Set",sans-serif;font-size:15px;line-height:1.4;display:flex;flex-direction:column;overflow:hidden;-webkit-font-smoothing:antialiased}',
      '#bolso-chat[hidden]{display:none}',
      '#bolso-chat *{box-sizing:border-box}',
      '#bolso-chat button,#bolso-chat input,#bolso-chat textarea{font:inherit}',
      '#bolso-chat .bc-view{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0;width:100%;overflow:hidden}',
      '#bolso-chat .bc-view[hidden]{display:none}',
      '#bolso-chat .bc-list-head{background:#F2F4F7;padding:12px 20px 14px;display:flex;flex-direction:column;gap:12px;flex-shrink:0}',
      '#bolso-chat .bc-top-row{display:flex;align-items:center;justify-content:space-between}',
      '#bolso-chat .bc-title{font-size:26px;font-weight:700;color:#0B1220;margin:0;line-height:1.2}',
      '#bolso-chat .bc-icon-btn{width:44px;height:44px;border:none;border-radius:999px;background:transparent;color:#0B1220;font-size:20px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;padding:0}',
      '#bolso-chat .bc-icon-btn:active{background:#F3F4F6}',
      '#bolso-chat .bc-spin{animation:bc-spin .7s linear infinite}',
      '@keyframes bc-spin{to{transform:rotate(360deg)}}',
      '#bolso-chat .bc-seg{display:grid;grid-template-columns:1fr 1fr;background:#E4E8EE;border-radius:14px;padding:3px 4px;gap:4px}',
      '#bolso-chat .bc-seg-btn{min-height:44px;border:solid transparent;border-width:1px 0;border-radius:11px;background:transparent;color:#5B6270;font-size:15px;font-weight:600;padding:0 10px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}',
      '#bolso-chat .bc-seg-btn.is-active{background:#fff padding-box;color:#0B1220;box-shadow:0 1px 3px rgba(11,18,32,.12)}',
      '#bolso-chat .bc-seg-badge{font-size:12px;font-weight:700;color:#0B1220}',
      '#bolso-chat .bc-search-wrap{position:relative;display:flex;align-items:center}',
      '#bolso-chat .bc-search-ico{position:absolute;left:14px;font-size:14px;color:#5B6270;pointer-events:none}',
      '#bolso-chat .bc-search{width:100%;height:50px;border:1px solid #E3E6EB;border-radius:16px;background:#fff;color:#0B1220;padding:0 48px 0 38px;font-size:16px}',
      '#bolso-chat .bc-search::placeholder{color:#5B6270}',
      '#bolso-chat .bc-search-clear{position:absolute;right:2px;width:44px;height:44px;border:none;background:transparent;color:#5B6270;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}',
      '#bolso-chat .bc-search-clear[hidden]{display:none}',
      '#bolso-chat .bc-list-scroll{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#F2F4F7;padding:0 20px 14px}',
      '#bolso-chat .bc-list-card{background:#fff;border-radius:18px;padding:4px 0}',
      '#bolso-chat .bc-row{position:relative;width:100%;border:none;border-radius:18px;background:#fff;padding:14px 16px;display:flex;align-items:flex-start;gap:12px;text-align:left;cursor:pointer}',
      '#bolso-chat .bc-row+.bc-row::before{content:"";position:absolute;top:0;left:16px;right:16px;border-top:1px solid #E3E6EB}',
      '#bolso-chat .bc-row:active{background:#F9FAFB}',
      '#bolso-chat .bc-avatar{width:48px;height:48px;border-radius:50%;color:#fff;font-size:19px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;user-select:none}',
      '#bolso-chat .bc-avatar-sm{width:38px;height:38px;font-size:16px}',
      '#bolso-chat .bc-row-mid{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}',
      '#bolso-chat .bc-row-heading{display:flex;align-items:center;gap:6px}',
      '#bolso-chat .bc-row-name{min-width:0;font-size:16px;font-weight:600;color:#0B1220;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#bolso-chat .bc-channel{flex:none;display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:8px;background:#E8EFFD;color:#1D4ED8;font-size:12px;font-weight:600}',
      '#bolso-chat .bc-channel.is-ig{background:#FBE8F3;color:#A3216B}',
      '#bolso-chat .bc-row-snip{font-size:14px;color:#5B6270;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#bolso-chat .bc-row.is-unread .bc-row-name{font-weight:700}',
      '#bolso-chat .bc-row.is-unread .bc-row-snip{font-weight:600;color:#0B1220}',
      '#bolso-chat .bc-row-right{flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:6px;min-width:44px}',
      '#bolso-chat .bc-row-time{font-size:13px;color:#5B6270;white-space:nowrap;font-variant-numeric:tabular-nums}',
      '#bolso-chat .bc-unread-badge{min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#1F5FE0;color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center}',
      '#bolso-chat .bc-state{padding:24px 16px;text-align:center;color:#6B7280;font-size:14px;display:flex;flex-direction:column;align-items:center;gap:10px}',
      '#bolso-chat .bc-retry-btn{min-height:44px;border:1px solid #E3E6EB;background:#fff;color:#0B1220;border-radius:10px;padding:8px 16px;font-size:14px;font-weight:600;cursor:pointer}',
      '#bolso-chat .bc-conv-head{background:#fff;border-bottom:1px solid #E5E7EB;padding:8px 12px 8px 4px;display:flex;align-items:center;gap:8px;flex-shrink:0;width:100%;max-width:100%;min-width:0;position:static;margin:0}',
      '#bolso-chat .bc-back{width:38px;height:38px;border:none;background:transparent;color:#111827;font-size:28px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;padding:0}',
      '#bolso-chat .bc-conv-avatar{flex-shrink:0}',
      '#bolso-chat .bc-conv-meta{flex:1 1 0;min-width:0;overflow:hidden;display:flex;flex-direction:column}',
      '#bolso-chat .bc-conv-name{display:block;min-width:0;font-size:16px;font-weight:700;color:#111827;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#bolso-chat .bc-conv-plat{font-size:12px;color:#6B7280;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#bolso-chat .bc-orders-pill{border:none;border-radius:999px;background:#F3F4F6;color:#111827;padding:7px 12px;font-size:13px;font-weight:600;line-height:1.2;white-space:nowrap;cursor:pointer;flex:0 0 auto;flex-shrink:0;width:auto;max-width:none;overflow:visible;margin:0}',
      '#bolso-chat .bc-order-strip{background:#EEF4FF;border-bottom:1px solid #E5E7EB;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-shrink:0}',
      '#bolso-chat .bc-order-strip-txt{flex:1;min-width:0;font-size:13px;font-weight:600;color:#1D4ED8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}',
      '#bolso-chat .bc-create-btn{border:none;border-radius:999px;background:#1F5EFF;color:#fff;padding:6px 12px;font-size:13px;font-weight:600;white-space:nowrap;cursor:pointer;flex-shrink:0}',
      '#bolso-chat .bc-msgs{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px 14px;display:flex;flex-direction:column;gap:6px;background:#F2F3F5}',
      '#bolso-chat .bc-date-sep{align-self:center;font-size:12px;color:#6B7280;margin:8px 0 4px;padding:2px 10px}',
      '#bolso-chat .bc-msg-wrap{display:flex;flex-direction:column;max-width:80%;gap:3px}',
      '#bolso-chat .bc-msg-wrap.is-theirs{align-self:flex-start;align-items:flex-start}',
      '#bolso-chat .bc-msg-wrap.is-mine{align-self:flex-end;align-items:flex-end}',
      '#bolso-chat .bc-bubble{padding:10px 14px;font-size:15px;line-height:1.42;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere}',
      '#bolso-chat .bc-msg-wrap.is-theirs .bc-bubble{background:#fff;color:#111827;border-radius:18px 18px 18px 4px;box-shadow:0 1px 1px rgba(17,24,39,.04)}',
      '#bolso-chat .bc-msg-wrap.is-mine .bc-bubble{background:#1F5EFF;color:#fff;border-radius:18px 18px 4px 18px}',
      '#bolso-chat .bc-msg-wrap.is-failed .bc-bubble{background:#EF4444;cursor:pointer}',
      '#bolso-chat .bc-bubble a{color:inherit;text-decoration:underline}',
      '#bolso-chat .bc-msg-wrap.is-theirs .bc-bubble a{color:#1F5EFF}',
      '#bolso-chat .bc-img-btn{border:none;padding:0;background:transparent;cursor:pointer;border-radius:16px;overflow:hidden;display:block;max-width:230px}',
      '#bolso-chat .bc-img{display:block;max-width:230px;max-height:280px;min-width:120px;min-height:90px;object-fit:cover;background:#D1D5DB;border-radius:16px}',
      '#bolso-chat .bc-video-btn{border:none;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;max-width:100%}',
      '#bolso-chat .bc-video-btn .bc-img{max-width:100%;border-radius:10px}',
      '#bolso-chat .bc-msg-foot{font-size:11px;color:#6B7280;padding:0 4px}',
      '#bolso-chat .bc-msg-foot.is-err{color:#DC2626;font-weight:600;cursor:pointer}',
      '#bolso-chat .bc-composer{background:#fff;border-top:1px solid #E5E7EB;padding:8px 10px;display:flex;align-items:flex-end;gap:8px;flex-shrink:0}',
      '#bolso-chat .bc-cam-btn{width:40px;height:40px;border:none;border-radius:50%;background:#F3F4F6;color:#111827;font-size:18px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;padding:0}',
      '#bolso-chat .bc-input{flex:1;min-width:0;min-height:40px;max-height:120px;border:none;border-radius:20px;background:#F3F4F6;color:#111827;padding:9px 14px;font-size:15px;line-height:1.35;resize:none;outline:none;overflow-y:auto}',
      '#bolso-chat .bc-input::placeholder{color:#9CA3AF}',
      '#bolso-chat .bc-send-btn{width:40px;height:40px;border:none;border-radius:50%;background:#1F5EFF;color:#fff;font-size:17px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;padding:0}',
      '#bolso-chat .bc-send-btn:disabled{opacity:.45;cursor:default}',
      '#bolso-chat .bc-backdrop{position:fixed;inset:0;z-index:2147483010;background:rgba(17,24,39,.52);display:flex;align-items:flex-end;justify-content:center}',
      '#bolso-chat .bc-backdrop[hidden]{display:none}',
      '#bolso-chat .bc-sheet{width:100%;max-height:82%;background:#fff;border-radius:22px 22px 0 0;padding:10px 16px 20px;display:flex;flex-direction:column;gap:12px;overflow:hidden}',
      '#bolso-chat .bc-handle{width:40px;height:4px;border-radius:999px;background:#D1D5DB;align-self:center;flex-shrink:0}',
      '#bolso-chat .bc-sheet-title{font-size:18px;font-weight:700;color:#111827;margin:0}',
      '#bolso-chat .bc-sheet-list{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:10px}',
      '#bolso-chat .bc-order-card{border:1px solid #E5E7EB;background:#F9FAFB;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:4px}',
      '#bolso-chat .bc-order-card.is-cancelled{opacity:.55}',
      '#bolso-chat .bc-order-top{font-size:15px;font-weight:700;color:#111827}',
      '#bolso-chat .bc-order-sub{font-size:13px;color:#6B7280}',
      '#bolso-chat .bc-sheet-cta{width:100%;height:48px;border:none;border-radius:14px;background:#1F5EFF;color:#fff;font-size:16px;font-weight:700;cursor:pointer;flex-shrink:0}',
      '#bolso-chat .bc-sheet-note{font-size:12px;color:#6B7280;text-align:center;margin-top:-6px}',
      '#bolso-chat .bc-viewer{position:fixed;inset:0;z-index:2147483020;background:rgba(0,0,0,.9);display:flex;align-items:center;justify-content:center;padding:16px}',
      '#bolso-chat .bc-viewer[hidden]{display:none}',
      '#bolso-chat .bc-viewer img,#bolso-chat .bc-viewer video{max-width:100%;max-height:100%;object-fit:contain;border-radius:8px}',
      '#bolso-chat .bc-viewer-close{position:absolute;top:14px;right:14px;width:40px;height:40px;border:none;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:20px;cursor:pointer}',
      '#bolso-chat-pill{position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:2147483000;border:none;border-radius:999px;background:#1F5EFF;color:#fff;padding:5px 12px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans Thai",sans-serif;font-size:12px;font-weight:700;box-shadow:0 4px 14px rgba(31,94,255,.35);cursor:pointer}',
      '#bolso-chat-pill[hidden]{display:none}',
      '#bolso-chat-toast{position:fixed;top:44px;left:12px;max-width:calc(100vw - 24px);z-index:2147483001;background:rgba(17,24,39,.92);color:#fff;border-radius:12px;padding:8px 12px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans Thai",sans-serif;font-size:13px;line-height:1.35;box-shadow:0 4px 12px rgba(0,0,0,.25);pointer-events:none}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
  }

  // ---- API client (credentials:'include', CSRF caching + retry on 403/422, 401 hides overlay)
  let csrfToken = null;
  let loggedOut = false;

  function makeAuthErr() {
    const e = new Error('unauthorized');
    e.unauthorized = true;
    return e;
  }
  async function fetchCsrf(force) {
    if (csrfToken && !force) return csrfToken;
    const res = await root.fetch(CSRF_URL, { credentials: 'include' });
    if (res.status === 401) { handleUnauthorized(); throw makeAuthErr(); }
    if (!res.ok) throw new Error('CSRF ' + res.status);
    const data = await res.json();
    csrfToken = data && data.token ? String(data.token) : '';
    return csrfToken;
  }
  async function apiGet(url) {
    const res = await root.fetch(url, { credentials: 'include' });
    if (res.status === 401) { handleUnauthorized(); throw makeAuthErr(); }
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }
  async function apiPost(url, payload, isForm) {
    const send = async (tok) => {
      const headers = { 'X-CSRF-Token': tok };
      if (!isForm) headers['Content-Type'] = 'application/json';
      return root.fetch(url, {
        method: 'POST',
        credentials: 'include',
        headers,
        body: isForm ? payload : JSON.stringify(payload)
      });
    };
    let tok = await fetchCsrf(false);
    let res = await send(tok);
    if (res.status === 403 || res.status === 422) {
      csrfToken = null;
      tok = await fetchCsrf(true);
      res = await send(tok);
    }
    if (res.status === 401) { handleUnauthorized(); throw makeAuthErr(); }
    let data = null;
    try { data = await res.json(); } catch (_) {}
    return { ok: res.ok, status: res.status, data };
  }

  // ---- App state
  let overlay, pill, listView, convView, listScroll, searchInput, searchClear, refreshBtn;
  let segIg, segFb, segIgBadge, segFbBadge;
  let convAvatar, convNameEl, convPlatEl, ordersPill, orderStripTxt, msgsEl, composerInput, sendBtn, fileInput;
  let sheetBackdrop, sheetTitle, sheetList, viewerEl, viewerCloseBtn, viewerMedia;

  let platform = normalizePlatform(lsGet(STORAGE_PLATFORM, 'instagram'));
  let searchQ = '';
  let chats = [];
  let nextPage = null;
  let listLoading = false;
  let listError = '';
  let listEpoch = 0;
  let unreadMap = new Map();

  let activeChat = null; // { id, customerId, name, platform }
  let pushedHistory = false;
  let messages = [];
  let msgCursor = null;
  let convLoading = false;
  let convOlderLoading = false;
  let convPolling = false;
  let convError = '';
  let convEpoch = 0;
  let ordersEpoch = 0;
  let orders = [];
  let ordersLoading = false;
  let ordersLoaded = false;
  let ordersError = '';

  let listTimer = null;
  let convTimer = null;
  let autoOpenTimer = null;
  let autoOpenDelay = null;
  let autoOpenCartTimer = null;
  let autoOpenSeq = 0;
  let autoOpenAttempted = false;
  let toastEl = null;
  let toastTimer = null;
  let stockWatchTimer = null;
  let stockMenuTimer = null;
  let handledStockKey = null;

  function clearToast() {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    if (toastEl) { toastEl.remove(); toastEl = null; }
  }
  function showAutoOpenToast() {
    clearToast();
    if (!document.body) return;
    injectStyle();
    toastEl = h('div', {
      id: 'bolso-chat-toast',
      role: 'status',
      text: 'ไม่พบแชทนี้ในรายการ — เลือกเพจ/แชทเองได้เลย'
    });
    document.body.appendChild(toastEl);
    toastTimer = setTimeout(clearToast, 6000);
  }
  function stopAutoOpen() {
    autoOpenSeq++;
    if (autoOpenDelay) { clearTimeout(autoOpenDelay); autoOpenDelay = null; }
    if (autoOpenTimer) { clearInterval(autoOpenTimer); autoOpenTimer = null; }
    if (autoOpenCartTimer) { clearInterval(autoOpenCartTimer); autoOpenCartTimer = null; }
  }

  function isOverlayOpen() {
    return Boolean(overlay && !overlay.hidden);
  }
  function stopPolls() {
    if (listTimer) { clearInterval(listTimer); listTimer = null; }
    if (convTimer) { clearInterval(convTimer); convTimer = null; }
  }
  function startPolls() {
    stopPolls();
    if (!isOverlayOpen()) return;
    listTimer = setInterval(() => {
      if (document.visibilityState === 'visible' && isOverlayOpen() && !activeChat && !listLoading) {
        loadList({ poll: true });
      }
    }, 20000);
    convTimer = setInterval(() => {
      if (document.visibilityState === 'visible' && isOverlayOpen() && activeChat && !convLoading && !convPolling) {
        loadConversation({ poll: true });
      }
    }, 10000);
  }
  function handleUnauthorized() {
    loggedOut = true;
    stopPolls();
    stopAutoOpen();
    stopStockWatch();
    clearToast();
    closeViewer();
    if (overlay) overlay.hidden = true;
    if (pill) pill.hidden = true;
    restoreViewport();
  }

  // ---- List rendering & loading
  function getUnreadInfo(chat) {
    if (!chat) return null;
    const byId = unreadMap.get(String(chat.id));
    if (byId && extractReadRaw(byId) != null) return byId;
    const cid = extractCustomerId(chat, platform);
    if (cid && unreadMap.has('c:' + cid)) return unreadMap.get('c:' + cid);
    return byId || null;
  }
  function isRowUnread(chat) {
    if (!chat) return false;
    if (hasUnreadCount(chat)) return true;
    const cid = extractCustomerId(chat, platform);
    const hasInfo = unreadMap.has(String(chat.id)) || Boolean(cid && unreadMap.has('c:' + cid));
    return hasInfo && isUnread(chat, getUnreadInfo(chat));
  }
  function renderSegments() {
    const isIg = platform === 'instagram';
    segIg.classList.toggle('is-active', isIg);
    segFb.classList.toggle('is-active', !isIg);
    segIg.setAttribute('aria-pressed', String(isIg));
    segFb.setAttribute('aria-pressed', String(!isIg));
    let unreadCount = 0;
    for (const c of chats) {
      if (isRowUnread(c)) unreadCount++;
    }
    segIgBadge.textContent = isIg && unreadCount > 0 ? String(unreadCount) : '';
    segFbBadge.textContent = !isIg && unreadCount > 0 ? String(unreadCount) : '';
  }
  function renderList() {
    renderSegments();
    clearEl(listScroll);
    const q = searchQ.trim().toLowerCase();
    const visible = q ? chats.filter((c) => extractCustomerName(c, platform).toLowerCase().includes(q)) : chats;

    if (!visible.length) {
      if (listLoading) {
        listScroll.appendChild(h('div', { className: 'bc-state', text: 'กำลังโหลดแชท…' }));
      } else if (listError) {
        listScroll.appendChild(h('div', { className: 'bc-state' },
          h('div', { text: 'โหลดแชทไม่ได้: ' + listError }),
          h('button', { type: 'button', className: 'bc-retry-btn', text: 'ลองอีกครั้ง', onClick: () => loadList({ reset: true }) })
        ));
      } else {
        listScroll.appendChild(h('div', { className: 'bc-state', text: q ? 'ไม่พบชื่อลูกค้าที่ค้นหา' : 'ไม่มีแชทในขณะนี้' }));
      }
      return;
    }

    const frag = document.createDocumentFragment();
    const channel = platformLabel(platform);
    const channelClass = 'bc-channel' + (platform === 'instagram' ? ' is-ig' : '');
    for (const chat of visible) {
      const cid = extractCustomerId(chat, platform);
      const name = extractCustomerName(chat, platform);
      const username = extractUsername(chat, platform);
      const snippet = extractSnippet(chat);
      const unread = isRowUnread(chat);
      const count = hasUnreadCount(chat) ? Number(chat.unread_count ?? chat.unreadCount) : null;
      const row = h('button', {
        type: 'button',
        className: 'bc-row' + (unread ? ' is-unread' : ''),
        onClick: () => openChat({ id: String(chat.id), customerId: cid, name, username, platform }, true)
      },
        makeAvatar(cid || chat.id, name),
        h('div', { className: 'bc-row-mid' },
          h('div', { className: 'bc-row-heading' },
            h('span', { className: 'bc-row-name', text: name }),
            h('span', { className: channelClass, text: channel })
          ),
          h('div', { className: 'bc-row-snip', text: snippet })
        ),
        h('div', { className: 'bc-row-right' },
          h('div', { className: 'bc-row-time', text: formatTimeLabel(chat.updated_time) }),
          unread ? h('span', {
            className: 'bc-unread-badge',
            'aria-label': count == null ? 'ยังไม่อ่าน' : 'ยังไม่อ่าน ' + count + ' ข้อความ',
            text: count ?? '!'
          }) : null
        )
      );
      frag.appendChild(row);
    }
    listScroll.appendChild(h('div', { className: 'bc-list-card' }, frag));
    if (listLoading) {
      listScroll.appendChild(h('div', { className: 'bc-state', text: 'กำลังโหลดเพิ่ม…' }));
    } else if (listError) {
      listScroll.appendChild(h('div', { className: 'bc-state' },
        h('div', { text: 'โหลดเพิ่มไม่ได้: ' + listError }),
        h('button', { type: 'button', className: 'bc-retry-btn', text: 'ลองอีกครั้ง', onClick: () => loadList({ more: true }) })
      ));
    }
  }
  function setUnreadIfNewer(key, item) {
    const prev = unreadMap.get(key);
    const prevMs = parseTime(extractReadRaw(prev));
    const nextMs = parseTime(extractReadRaw(item));
    if (Number.isFinite(prevMs) && (!Number.isFinite(nextMs) || nextMs < prevMs)) return;
    unreadMap.set(key, item);
  }
  async function fetchUnreadFor(pageChats, epoch) {
    const ids = pageChats.map((c) => c && c.id).filter(Boolean);
    if (!ids.length) return;
    try {
      const res = await apiPost(shipnityInfoUrl(), { chats: ids }, false);
      if (epoch !== listEpoch || !res || !res.ok) return;
      const items = (res.data && (res.data.result || res.data.results)) || [];
      const seenThreads = new Set();
      for (const item of items) {
        if (!item) continue;
        const tid = item.facebook_thread_id || item.facebookThreadId;
        const fid = item.facebook_id || item.facebookId;
        if (tid != null) { setUnreadIfNewer(String(tid), item); seenThreads.add(String(tid)); }
        if (fid != null) setUnreadIfNewer('c:' + String(fid), item);
      }
      for (const c of pageChats) {
        if (!c || !c.id) continue;
        const id = String(c.id);
        const cid = extractCustomerId(c, platform);
        if (!seenThreads.has(id) && !unreadMap.has(id) && !(cid && unreadMap.has('c:' + cid))) {
          unreadMap.set(id, { facebook_read_at: null });
        }
      }
      renderList();
    } catch (e) {
      if (e && e.unauthorized) return;
    }
  }
  async function loadList(opts) {
    const o = opts || {};
    if (o.more && (!nextPage || listLoading)) return;
    const epoch = o.reset ? ++listEpoch : listEpoch;
    if (o.reset) {
      chats = [];
      nextPage = null;
      unreadMap = new Map();
    }
    listLoading = true;
    listError = '';
    if (!o.poll) {
      refreshBtn.classList.add('bc-spin');
      renderList();
    }
    try {
      const data = await apiGet(listUrl(platform, o.more ? nextPage : null));
      if (epoch !== listEpoch) return;
      const results = Array.isArray(data && data.results) ? data.results : [];
      if (o.more) {
        const seen = new Set(chats.map((c) => String(c.id)));
        chats = chats.concat(results.filter((c) => !seen.has(String(c.id))));
        nextPage = data && data.next_page ? data.next_page : null;
      } else if (o.poll) {
        const freshIds = new Set(results.map((c) => String(c.id)));
        chats = results.concat(chats.filter((c) => !freshIds.has(String(c.id))));
        if (!nextPage && data && data.next_page) nextPage = data.next_page;
      } else {
        chats = results;
        nextPage = data && data.next_page ? data.next_page : null;
      }
      listLoading = false;
      refreshBtn.classList.remove('bc-spin');
      renderList();
      fetchUnreadFor(results, epoch);
    } catch (e) {
      if (epoch !== listEpoch) return;
      listLoading = false;
      refreshBtn.classList.remove('bc-spin');
      if (e && e.unauthorized) return;
      if (!o.poll) {
        listError = (e && e.message) || 'เชื่อมต่อไม่ได้';
        renderList();
      }
    }
  }

  // ---- Conversation & Orders
  function renderOrderStrip() {
    ordersPill.textContent = formatOrdersPill(ordersLoaded, orders.length);
    if (ordersLoading && !ordersLoaded) {
      orderStripTxt.textContent = 'กำลังโหลดออเดอร์…';
    } else if (ordersError) {
      orderStripTxt.textContent = 'โหลดออเดอร์ไม่ได้ · แตะเพื่อลองใหม่';
    } else if (orders.length > 0) {
      orderStripTxt.textContent = formatOrderSummary(orders[0]) || ('ออเดอร์ ' + orders.length + ' รายการ');
    } else {
      orderStripTxt.textContent = 'ยังไม่มีออเดอร์';
    }
  }
  function renderOrdersSheet() {
    if (!activeChat) return;
    sheetTitle.textContent = 'ออเดอร์ของ ' + activeChat.name;
    clearEl(sheetList);
    if (ordersLoading && !ordersLoaded) {
      sheetList.appendChild(h('div', { className: 'bc-state', text: 'กำลังโหลดออเดอร์…' }));
      return;
    }
    if (ordersError) {
      sheetList.appendChild(h('div', { className: 'bc-state' },
        h('div', { text: 'โหลดออเดอร์ไม่ได้: ' + ordersError }),
        h('button', { type: 'button', className: 'bc-retry-btn', text: 'ลองอีกครั้ง', onClick: () => loadOrders(activeChat, ++ordersEpoch) })
      ));
      return;
    }
    if (!orders.length) {
      sheetList.appendChild(h('div', { className: 'bc-state', text: 'ลูกค้านี้ยังไม่มีออเดอร์' }));
      return;
    }
    for (const o of orders) {
      const inv = o.invoice_number || o.invoiceNumber || 'ออเดอร์';
      const price = formatOrderPrice(o.price);
      const status = formatOrderStatus(o);
      const date = formatShortDate(o.created_at || o.createdAt);
      const items = Array.isArray(o.purchases)
        ? o.purchases.map((p) => {
            if (!p) return '';
            const n = p.name || '';
            const q = p.quantity != null ? ' ×' + p.quantity : '';
            return (n + q).trim();
          }).filter(Boolean)
        : [];
      const topText = [inv, price, status].filter(Boolean).join(' · ');
      const subText = [date].concat(items).filter(Boolean).join(' · ');
      sheetList.appendChild(h('div', { className: 'bc-order-card' + (o.cancelled ? ' is-cancelled' : '') },
        h('div', { className: 'bc-order-top', text: topText }),
        subText ? h('div', { className: 'bc-order-sub', text: subText }) : null
      ));
    }
  }
  function buildTextNodes(text) {
    const frag = document.createDocumentFragment();
    for (const part of linkifyParts(text)) {
      if (part.type === 'link') {
        frag.appendChild(h('a', { href: part.href, target: '_blank', rel: 'noopener noreferrer', text: part.label }));
      } else {
        frag.appendChild(document.createTextNode(part.value));
      }
    }
    return frag;
  }
  function renderMessages(scrollMode) {
    const prevHeight = msgsEl.scrollHeight;
    const prevTop = msgsEl.scrollTop;
    const nearBottom = (msgsEl.scrollHeight - msgsEl.scrollTop - msgsEl.clientHeight) < 100;
    clearEl(msgsEl);

    if (convOlderLoading) {
      msgsEl.appendChild(h('div', { className: 'bc-state', text: 'กำลังโหลดข้อความเก่า…' }));
    }
    if (convLoading && !messages.length) {
      msgsEl.appendChild(h('div', { className: 'bc-state', text: 'กำลังโหลดข้อความ…' }));
      return;
    }
    if (convError && !messages.length) {
      msgsEl.appendChild(h('div', { className: 'bc-state' },
        h('div', { text: 'โหลดข้อความไม่ได้: ' + convError }),
        h('button', { type: 'button', className: 'bc-retry-btn', text: 'ลองอีกครั้ง', onClick: () => loadConversation({ reset: true }) })
      ));
      return;
    }

    let lastMineIdx = -1;
    for (let i = messages.length - 1; i >= 0; i--) {
      if (isMine(messages[i])) { lastMineIdx = i; break; }
    }

    const frag = document.createDocumentFragment();
    let prevDay = '';
    for (let i = 0; i < messages.length; i++) {
      const m = messages[i];
      const dk = dateKey(m.created_time);
      if (dk && dk !== prevDay) {
        prevDay = dk;
        const sep = formatDateSeparator(m.created_time);
        if (sep) frag.appendChild(h('div', { className: 'bc-date-sep', text: sep }));
      }
      const mine = isMine(m);
      const failed = m._status === 'failed';
      const sending = m._status === 'sending';
      const wrap = h('div', { className: 'bc-msg-wrap ' + (mine ? 'is-mine' : 'is-theirs') + (failed ? ' is-failed' : '') });
      const imgs = extractImages(m);
      for (const img of imgs) {
        wrap.appendChild(h('button', {
          type: 'button',
          className: 'bc-img-btn',
          onClick: () => openViewer(img.url, 'image')
        }, h('img', { className: 'bc-img', src: img.previewUrl, alt: 'รูปภาพ', loading: 'lazy' })));
      }
      const videos = extractVideos(m);
      for (const vid of videos) {
        wrap.appendChild(h('button', {
          type: 'button',
          className: 'bc-bubble bc-video-btn',
          onClick: () => openViewer(vid.url, 'video')
        },
          vid.previewUrl ? h('img', { className: 'bc-img', src: vid.previewUrl, alt: 'วิดีโอ', loading: 'lazy' }) : null,
          h('span', { className: 'bc-video-label', text: '🎬 วิดีโอ' })
        ));
      }
      const otherCount = countOtherAttachments(m);
      if (otherCount > 0) {
        wrap.appendChild(h('div', { className: 'bc-bubble', text: '📎 ไฟล์แนบ' }));
      }
      const text = typeof m.message === 'string' ? m.message : '';
      if (text || (!imgs.length && !videos.length && !otherCount)) {
        const bubble = h('div', {
          className: 'bc-bubble',
          onClick: failed ? () => retrySend(m) : null
        });
        bubble.appendChild(text ? buildTextNodes(text) : document.createTextNode(attachmentFallbackLabel(m)));
        wrap.appendChild(bubble);
      }
      if (failed) {
        wrap.appendChild(h('div', {
          className: 'bc-msg-foot is-err',
          text: 'ส่งไม่สำเร็จ · แตะเพื่อลองใหม่',
          onClick: () => retrySend(m)
        }));
      } else if (sending) {
        wrap.appendChild(h('div', { className: 'bc-msg-foot', text: 'กำลังส่ง…' }));
      } else if (mine && i === lastMineIdx) {
        const t = formatClock(m.created_time);
        wrap.appendChild(h('div', { className: 'bc-msg-foot', text: (t ? t + ' · ' : '') + 'ส่งแล้ว' }));
      }
      frag.appendChild(wrap);
    }
    msgsEl.appendChild(frag);

    if (scrollMode === 'bottom' || (scrollMode === 'auto' && nearBottom)) {
      msgsEl.scrollTop = msgsEl.scrollHeight;
    } else if (scrollMode === 'preserve') {
      msgsEl.scrollTop = prevTop + (msgsEl.scrollHeight - prevHeight);
    }
  }
  async function loadConversation(opts) {
    if (!activeChat) return;
    const o = opts || {};
    if (o.older && (!msgCursor || convOlderLoading)) return;
    if (o.poll && (convLoading || convPolling)) return;
    const epoch = o.reset ? ++convEpoch : convEpoch;
    if (o.reset) {
      messages = [];
      msgCursor = null;
      convLoading = true;
      convOlderLoading = false;
      convPolling = false;
      convError = '';
      renderMessages('bottom');
    } else if (o.older) {
      convOlderLoading = true;
      renderMessages('none');
    } else if (o.poll) {
      convPolling = true;
    }
    try {
      const data = await apiGet(conversationUrl(activeChat.id, o.older ? msgCursor : null));
      if (epoch !== convEpoch || !activeChat) return;
      const incoming = Array.isArray(data && data.results) ? data.results.slice().reverse() : [];
      messages = mergeMessages(messages, incoming);
      if (o.older || o.reset) msgCursor = (data && (data.cursor || data.next_page)) || null;
      if (o.older) convOlderLoading = false;
      else if (o.poll) convPolling = false;
      else convLoading = false;
      convError = '';
      renderMessages(o.reset ? 'bottom' : o.older ? 'preserve' : 'auto');
    } catch (e) {
      if (epoch !== convEpoch) return;
      if (o.older) convOlderLoading = false;
      else if (o.poll) convPolling = false;
      else convLoading = false;
      if (e && e.unauthorized) return;
      if (!o.poll) {
        convError = (e && e.message) || 'เชื่อมต่อไม่ได้';
        renderMessages('none');
      }
    }
  }
  async function loadOrders(chat, epoch) {
    orders = [];
    ordersLoading = true;
    ordersLoaded = false;
    ordersError = '';
    renderOrderStrip();
    if (!sheetBackdrop.hidden) renderOrdersSheet();
    try {
      const data = await apiGet(ordersUrl(chat.id, chat.customerId, chat.platform));
      if (!shouldApplyOrders(epoch, ordersEpoch, chat.id, activeChat)) return;
      orders = Array.isArray(data && data.results) ? data.results : [];
      ordersLoading = false;
      ordersLoaded = true;
      renderOrderStrip();
      if (!sheetBackdrop.hidden) renderOrdersSheet();
    } catch (e) {
      if (!shouldApplyOrders(epoch, ordersEpoch, chat.id, activeChat)) return;
      ordersLoading = false;
      if (e && e.unauthorized) return;
      ordersError = (e && e.message) || 'เชื่อมต่อไม่ได้';
      renderOrderStrip();
      if (!sheetBackdrop.hidden) renderOrdersSheet();
    }
  }
  function markChatRead(chat) {
    if (!chat) return;
    const hit = chats.find((c) => String(c.id) === String(chat.id));
    if (hit) {
      if (hit.unread_count != null) hit.unread_count = 0;
      if (hit.unreadCount != null) hit.unreadCount = 0;
    }
    if (!chat.customerId) return;
    const nowIso = new Date().toISOString();
    unreadMap.set(String(chat.id), { facebook_read_at: nowIso });
    unreadMap.set('c:' + String(chat.customerId), { facebook_read_at: nowIso });
    apiPost(readUrl(chat.customerId), {}, false).catch(() => {});
  }
  function openChat(chat, push) {
    activeChat = {
      id: String(chat.id),
      customerId: String(chat.customerId || ''),
      name: chat.name || 'ลูกค้า',
      username: chat.username || '',
      platform: normalizePlatform(chat.platform || platform)
    };
    ssSet(STORAGE_OPEN, JSON.stringify(activeChat));
    if (push) {
      try { root.history.pushState({ bolsoChat: activeChat.id }, ''); pushedHistory = true; } catch (_) { pushedHistory = false; }
    }
    clearEl(convAvatar);
    convAvatar.appendChild(makeAvatar(activeChat.customerId || activeChat.id, activeChat.name, 'bc-avatar-sm'));
    convNameEl.textContent = activeChat.name;
    convPlatEl.textContent = platformLabel(activeChat.platform);
    listView.hidden = true;
    convView.hidden = false;
    sheetBackdrop.hidden = true;
    closeViewer();
    composerInput.value = '';
    composerInput.style.height = 'auto';
    updateSendBtn();
    const ordEpoch = ++ordersEpoch;
    markChatRead(activeChat);
    loadConversation({ reset: true });
    loadOrders(activeChat, ordEpoch);
    startPolls();
  }
  function closeConversation() {
    activeChat = null;
    pushedHistory = false;
    convEpoch++;
    ordersEpoch++;
    convLoading = false;
    convOlderLoading = false;
    convPolling = false;
    ssDel(STORAGE_OPEN);
    sheetBackdrop.hidden = true;
    closeViewer();
    convView.hidden = true;
    listView.hidden = false;
    renderList();
    startPolls();
  }
  function closeViewer() {
    if (viewerMedia) {
      try { if (typeof viewerMedia.pause === 'function') viewerMedia.pause(); } catch (_) {}
      viewerMedia.removeAttribute('src');
      viewerMedia.remove();
      viewerMedia = null;
    }
    if (viewerEl) viewerEl.hidden = true;
  }
  function openViewer(url, type) {
    if (!isSafeMediaUrl(url)) return;
    closeViewer();
    viewerMedia = type === 'video'
      ? h('video', {
          controls: true,
          autoplay: true,
          playsinline: true,
          src: url,
          onClick: (e) => e.stopPropagation()
        })
      : h('img', { alt: 'รูปภาพเต็ม', src: url });
    clearEl(viewerEl);
    viewerEl.appendChild(viewerMedia);
    viewerEl.appendChild(viewerCloseBtn);
    viewerEl.hidden = false;
  }
  function isOwnElement(el) {
    let cur = el;
    while (cur) {
      if (cur === overlay || cur === pill) return true;
      const id = cur.id || '';
      if (id === 'bolso-chat' || id === 'bolso-chat-pill' || id.startsWith('bolso-chat-')) return true;
      if (typeof cur.className === 'string' && /(?:^|\s)bc-/.test(cur.className)) return true;
      cur = cur.parentNode;
    }
    return false;
  }
  function elementHtml(el) {
    if (!el) return '';
    if (typeof root.XMLSerializer === 'function' && el.childNodes) {
      try {
        const ser = new root.XMLSerializer();
        let out = '';
        for (let i = 0; i < el.childNodes.length; i++) out += ser.serializeToString(el.childNodes[i]);
        return out;
      } catch (_) {}
    }
    const parts = [];
    const walk = (n) => {
      if (!n) return;
      if (typeof n.className === 'string' && n.className) parts.push(n.className);
      if (n.id) parts.push(n.id);
      if (typeof n.getAttribute === 'function') {
        for (const k of ['class', 'src', 'alt', 'href', 'title', 'aria-label', 'style']) {
          const v = n.getAttribute(k);
          if (v) parts.push(v);
        }
      }
      if (n.src) parts.push(n.src);
      if (n.alt) parts.push(n.alt);
      if (n.href) parts.push(n.href);
      if (n.attributes && typeof n.attributes.length === 'number') {
        for (let i = 0; i < n.attributes.length; i++) {
          const a = n.attributes[i];
          if (a && a.value) parts.push(a.name + '=' + a.value);
        }
      }
      if (n.children) {
        for (let i = 0; i < n.children.length; i++) walk(n.children[i]);
      }
    };
    walk(el);
    return parts.join(' ');
  }
  function findPageSwitcherSlot() {
    if (!document || typeof document.querySelectorAll !== 'function') return null;
    let slots;
    try { slots = document.querySelectorAll('.v-input__slot'); } catch (_) { return null; }
    for (let i = 0; i < slots.length; i++) {
      const el = slots[i];
      if (!el || el.hidden || isOwnElement(el)) continue;
      if (/bolso\s+store/i.test(String(el.textContent || ''))) return el;
    }
    return null;
  }
  function pickPageMenuItem(wantPlat) {
    if (!document || typeof document.querySelectorAll !== 'function') return null;
    const selectors = ['.menuable__content__active .v-list-item', '.v-menu__content .v-list-item'];
    for (const sel of selectors) {
      let raw;
      try { raw = document.querySelectorAll(sel); } catch (_) { continue; }
      if (!raw || !raw.length) continue;
      const nodes = [];
      const items = [];
      for (let i = 0; i < raw.length; i++) {
        const el = raw[i];
        if (!el || el.hidden || isOwnElement(el)) continue;
        nodes.push(el);
        items.push({ text: String(el.textContent || ''), html: elementHtml(el) });
      }
      const idx = pickPlatformItem(items, wantPlat);
      if (idx >= 0) return nodes[idx];
    }
    return null;
  }
  function isElementHidden(el) {
    let cur = el;
    while (cur && cur !== document) {
      if (cur.hidden) return true;
      if (cur.style && (cur.style.display === 'none' || cur.style.visibility === 'hidden')) return true;
      try {
        if (typeof root.getComputedStyle === 'function') {
          const cs = root.getComputedStyle(cur);
          if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return true;
        }
      } catch (_) {}
      cur = cur.parentNode;
    }
    return false;
  }
  function findWhaleboxSearchInput() {
    if (!document || typeof document.querySelectorAll !== 'function') return null;
    let inputs;
    try { inputs = document.querySelectorAll('input'); } catch (_) { return null; }
    for (let i = 0; i < inputs.length; i++) {
      const el = inputs[i];
      if (!el || isOwnElement(el) || isElementHidden(el)) continue;
      if (el.type === 'hidden' || (typeof el.getAttribute === 'function' && el.getAttribute('type') === 'hidden')) continue;
      const ph = (typeof el.placeholder === 'string' && el.placeholder) ||
        (typeof el.getAttribute === 'function' ? (el.getAttribute('placeholder') || '') : '');
      if (String(ph).includes('ค้นหา')) return el;
    }
    return null;
  }
  function setWhaleboxSearchValue(input, value) {
    try {
      const InputCtor = root.HTMLInputElement || (typeof HTMLInputElement !== 'undefined' ? HTMLInputElement : null);
      const desc = InputCtor && InputCtor.prototype
        ? Object.getOwnPropertyDescriptor(InputCtor.prototype, 'value')
        : null;
      if (desc && typeof desc.set === 'function') desc.set.call(input, value);
      else input.value = value;
    } catch (_) {
      try { input.value = value; } catch (__) {}
    }
    try { if (typeof input.focus === 'function') input.focus(); } catch (_) {}
    try {
      if (typeof input.dispatchEvent === 'function') {
        const EventCtor = root.Event || (typeof Event !== 'undefined' ? Event : null);
        const ev = typeof EventCtor === 'function'
          ? new EventCtor('input', { bubbles: true })
          : { type: 'input', bubbles: true };
        input.dispatchEvent(ev);
      }
    } catch (_) {}
  }
  function findCartButton() {
    if (!document || typeof document.querySelectorAll !== 'function') return null;
    let icons;
    try { icons = document.querySelectorAll('.chat-navigation i.mdi-cart'); } catch (_) { return null; }
    if (!icons) return null;
    for (let i = 0; i < icons.length; i++) {
      const icon = icons[i];
      if (!icon || typeof icon.closest !== 'function') continue;
      const btn = icon.closest('button');
      if (!btn || isOwnElement(btn) || isElementHidden(btn)) continue;
      if (typeof btn.getBoundingClientRect === 'function') {
        try {
          const r = btn.getBoundingClientRect();
          if (r && (r.width <= 0 || r.height <= 0)) continue;
        } catch (_) {}
      }
      return btn;
    }
    return null;
  }
  function startAutoOpenCart() {
    stopAutoOpen();
    const seq = autoOpenSeq;
    const startedAt = Date.now();
    const tryCart = () => {
      if (seq !== autoOpenSeq || isOverlayOpen() || !String(root.location.pathname || '').startsWith('/messages/')) {
        if (autoOpenCartTimer) { clearInterval(autoOpenCartTimer); autoOpenCartTimer = null; }
        return true;
      }
      if (Date.now() - startedAt >= 8000) {
        if (autoOpenCartTimer) { clearInterval(autoOpenCartTimer); autoOpenCartTimer = null; }
        return true;
      }
      const btn = findCartButton();
      if (btn) {
        if (autoOpenCartTimer) { clearInterval(autoOpenCartTimer); autoOpenCartTimer = null; }
        try { if (typeof btn.click === 'function') btn.click(); } catch (_) {}
        return true;
      }
      return false;
    };
    if (!tryCart()) {
      autoOpenCartTimer = setInterval(tryCart, 300);
    }
  }
  function autoOpenWhaleboxChat(name, wantPlatform, username) {
    stopAutoOpen();
    clearToast();
    const seq = autoOpenSeq;
    const displayName = String(name == null ? '' : name).trim();
    const uname = String(username == null ? '' : username).trim();
    const wantPlat = String(wantPlatform == null ? '' : wantPlatform).trim().toLowerCase();
    const useUsername = wantPlat === 'instagram' && Boolean(uname);
    const searchTerm = useUsername ? uname : displayName;
    if (!searchTerm) return;
    const searchLower = searchTerm.toLowerCase();
    const fallbackName = useUsername && displayName && displayName.toLowerCase() !== searchLower ? displayName : '';
    const fallbackLower = fallbackName ? fallbackName.toLowerCase() : '';
    const validPlat = wantPlat === 'instagram' || wantPlat === 'facebook' || wantPlat === 'messenger';
    let pollStartedAt = 0;
    let pageSwitchTried = false;
    let searchTried = false;
    let clickedRow = false;

    const onMessages = () => String(root.location.pathname || '').startsWith('/messages/');
    const isDone = () => seq !== autoOpenSeq || isOverlayOpen() || onMessages();
    const finishDone = () => {
      if (seq !== autoOpenSeq) return;
      if (!isOverlayOpen() && clickedRow && onMessages()) startAutoOpenCart();
      else stopAutoOpen();
    };

    const maybeSwitchPage = (onReady) => {
      if (!validPlat || pageSwitchTried) return false;
      const slot = findPageSwitcherSlot();
      if (!slot) return false;
      pageSwitchTried = true;
      if (matchesPlatformHtml(elementHtml(slot), wantPlat)) return false;
      try { if (typeof slot.click === 'function') slot.click(); } catch (_) {}
      autoOpenDelay = setTimeout(() => {
        autoOpenDelay = null;
        if (isDone()) { finishDone(); return; }
        const item = pickPageMenuItem(wantPlat);
        if (!item) { onReady(); return; }
        try { if (typeof item.click === 'function') item.click(); } catch (_) {}
        autoOpenDelay = setTimeout(() => {
          autoOpenDelay = null;
          if (isDone()) { finishDone(); return; }
          onReady();
        }, 1500);
      }, 700);
      return true;
    };

    const maybeSearch = (onReady) => {
      if (searchTried) return false;
      const input = findWhaleboxSearchInput();
      if (!input) return false;
      searchTried = true;
      setWhaleboxSearchValue(input, searchTerm);
      autoOpenDelay = setTimeout(() => {
        autoOpenDelay = null;
        if (isDone()) { finishDone(); return; }
        onReady();
      }, 1500);
      return true;
    };

    const tryClick = () => {
      if (isDone()) {
        finishDone();
        return;
      }
      if (Date.now() - pollStartedAt >= 12000) {
        stopAutoOpen();
        showAutoOpenToast();
        return;
      }
      if (maybeSwitchPage(startSearch)) {
        if (autoOpenTimer) { clearInterval(autoOpenTimer); autoOpenTimer = null; }
        return;
      }
      if (maybeSearch(startPolling)) {
        if (autoOpenTimer) { clearInterval(autoOpenTimer); autoOpenTimer = null; }
        return;
      }
      if (!document.body || typeof document.body.querySelectorAll !== 'function') return;
      const all = document.body.querySelectorAll('*');
      const nodes = [];
      const candidates = [];
      for (let i = 0; i < all.length; i++) {
        const el = all[i];
        if (!el || el.hidden || isOwnElement(el)) continue;
        const tag = el.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'INPUT' || tag === 'TEXTAREA') continue;
        const tc = el.textContent || '';
        const tcLower = tc.toLowerCase();
        if (!tc || (!tcLower.includes(searchLower) && !(fallbackLower && tcLower.includes(fallbackLower)))) continue;
        const text = el.innerText != null ? String(el.innerText) : String(tc);
        const raw = text.trim().toLowerCase();
        const stripped = raw.replace(/^ใหม่\s*/, '');
        const matchSearch = raw.startsWith(searchLower) || stripped.startsWith(searchLower);
        const matchFallback = fallbackLower && (raw.startsWith(fallbackLower) || stripped.startsWith(fallbackLower));
        if (!matchSearch && !matchFallback) continue;
        const desc = typeof el.querySelectorAll === 'function'
          ? el.querySelectorAll('*').length
          : (el.children ? el.children.length : 0);
        nodes.push(el);
        candidates.push({ text, size: desc * 100000 + text.length });
      }
      let idx = pickChatRow(candidates, searchTerm);
      if (idx < 0 && fallbackName) idx = pickChatRow(candidates, fallbackName);
      if (idx < 0) return;
      const el = nodes[idx];
      if (typeof el.click === 'function') {
        clickedRow = true;
        el.click();
      }
      if (!onMessages() && typeof el.closest === 'function') {
        const anc = el.closest('a, li, [role=button], div[onclick]');
        if (anc && anc !== el && !isOwnElement(anc) && typeof anc.click === 'function') {
          clickedRow = true;
          anc.click();
        }
      }
      if (onMessages()) {
        finishDone();
      }
    };

    const startPolling = () => {
      if (isDone()) { finishDone(); return; }
      pollStartedAt = Date.now();
      tryClick();
      if (!isDone() && !autoOpenTimer && !autoOpenDelay) {
        autoOpenTimer = setInterval(tryClick, 300);
      }
    };

    const startSearch = () => {
      if (isDone()) { finishDone(); return; }
      searchTried = false;
      if (!maybeSearch(startPolling)) {
        startPolling();
      }
    };

    if (!maybeSwitchPage(startSearch)) {
      startSearch();
    }
  }
  function elText(el) {
    if (!el) return '';
    return el.innerText != null ? String(el.innerText) : String(el.textContent || '');
  }
  function findStockSelect() {
    if (!document || typeof document.querySelectorAll !== 'function') return null;
    let labels;
    try { labels = document.querySelectorAll('label'); } catch (_) { return null; }
    for (let i = 0; i < labels.length; i++) {
      const lbl = labels[i];
      if (!lbl || isOwnElement(lbl) || isElementHidden(lbl)) continue;
      if (!elText(lbl).includes('สต็อกสินค้า')) continue;
      const parent = lbl.parentElement || lbl.parentNode;
      if (!parent || typeof parent.querySelector !== 'function') continue;
      const sel = parent.querySelector('.v-select');
      if (sel && !isOwnElement(sel) && !isElementHidden(sel)) return sel;
    }
    return null;
  }
  function findOrderSelect() {
    if (!document || typeof document.querySelectorAll !== 'function') return null;
    let selects;
    try { selects = document.querySelectorAll('.v-select'); } catch (_) { return null; }
    for (let i = 0; i < selects.length; i++) {
      const sel = selects[i];
      if (!sel || isOwnElement(sel) || isElementHidden(sel)) continue;
      const lbl = typeof sel.querySelector === 'function' ? sel.querySelector('label') : null;
      if (lbl && elText(lbl).trim() === 'ออเดอร์') return sel;
    }
    return null;
  }
  function isNativeMode() {
    return Boolean(!loggedOut && !isOverlayOpen() && pill && !pill.hidden && root.location && root.location.hostname === 'chat.whalebox.co');
  }
  function stopStockWatch() {
    if (stockWatchTimer) { clearInterval(stockWatchTimer); stockWatchTimer = null; }
    if (stockMenuTimer) { clearTimeout(stockMenuTimer); stockMenuTimer = null; }
    handledStockKey = null;
  }
  function ensureBolsoStock() {
    if (!isNativeMode()) return;
    const stockSelect = findStockSelect();
    const orderSelect = findOrderSelect();
    if (!stockSelect || !orderSelect) {
      handledStockKey = null;
      return;
    }
    const orderText = elText(orderSelect);
    if (isSavedOrderText(orderText)) {
      handledStockKey = null;
      return;
    }
    const key = orderText.trim().replace(/\s+/g, ' ');
    if (key === handledStockKey) return;
    const stockText = elText(stockSelect);
    if (!stockNeedsBolso(stockText)) return;
    const slot = typeof stockSelect.querySelector === 'function' ? stockSelect.querySelector('.v-input__slot') : null;
    if (!slot || typeof slot.click !== 'function') return;
    handledStockKey = key;
    if (stockMenuTimer) { clearTimeout(stockMenuTimer); stockMenuTimer = null; }
    try { slot.click(); } catch (_) { return; }
    stockMenuTimer = setTimeout(() => {
      stockMenuTimer = null;
      if (!isNativeMode()) return;
      if (!document || typeof document.querySelectorAll !== 'function') return;
      let items;
      try { items = document.querySelectorAll('.v-menu__content.menuable__content__active .v-list-item'); } catch (_) { return; }
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (!item || item.hidden || isOwnElement(item)) continue;
        if (elText(item).trim().toLowerCase() === 'bolso') {
          try { if (typeof item.click === 'function') item.click(); } catch (_) {}
          return;
        }
      }
    }, 400);
  }
  function startStockWatch() {
    if (stockWatchTimer) return;
    if (!isNativeMode()) return;
    ensureBolsoStock();
    stockWatchTimer = setInterval(() => {
      if (!isNativeMode()) { stopStockWatch(); return; }
      ensureBolsoStock();
    }, 1500);
  }
  function goNativeOrder() {
    if (!activeChat) return;
    ssSet(STORAGE_OPEN, JSON.stringify(activeChat));
    ssSet(STORAGE_MODE, 'native');
    ssSet(STORAGE_MODE_AT, String(Date.now()));
    stopPolls();
    overlay.hidden = true;
    restoreViewport();
    ensurePill();
    pill.hidden = false;
    startStockWatch();
    if ((root.location.pathname || '') !== '/') {
      root.location.href = 'https://chat.whalebox.co/';
    } else if (activeChat.name || activeChat.username) {
      autoOpenAttempted = true;
      autoOpenWhaleboxChat(activeChat.name, normalizePlatform(activeChat.platform), activeChat.username);
    }
  }

  // ---- Sending text & images
  function makeTid() {
    return 'b' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
  }
  function updateListSnippet(chatId, text, chatPlatform) {
    const hit = chats.find((c) => String(c.id) === String(chatId));
    if (!hit) return;
    const nowIso = new Date().toISOString();
    hit.updated_time = nowIso;
    hit.messages = { data: [{ message: text, from: { id: normalizePlatform(chatPlatform || platform) === 'instagram' ? IG_SHOP_ID : FB_SHOP_ID } }] };
    if (hit.unread_count != null) hit.unread_count = 0;
    if (hit.unreadCount != null) hit.unreadCount = 0;
    unreadMap.set(String(chatId), { facebook_read_at: nowIso });
  }
  async function dispatchSend(localMsg) {
    if (!activeChat) return;
    const chat = activeChat;
    const tid = makeTid();
    localMsg._status = 'sending';
    renderMessages('bottom');
    try {
      let res;
      if (localMsg._file) {
        const fd = new root.FormData();
        fd.append('file', localMsg._file);
        fd.append('customer_name', chat.name || '');
        fd.append('customer', String(chat.customerId));
        fd.append('tid', tid);
        if (normalizePlatform(chat.platform) === 'instagram') fd.append('platform', 'instagram');
        res = await apiPost(sendUrl(chat.customerId), fd, true);
      } else {
        const body = buildSendBody({
          message: localMsg.message,
          customerName: chat.name,
          customerId: chat.customerId,
          tid,
          platform: chat.platform
        });
        res = await apiPost(sendUrl(chat.customerId), body, false);
      }
      const d = res.data || {};
      const bad = !res.ok || Number(d.status) >= 400 || Boolean(d.error);
      if (bad) {
        localMsg._status = 'failed';
        if (activeChat && activeChat.id === chat.id) renderMessages('auto');
        return;
      }
      if (d.mid) localMsg.id = String(d.mid);
      localMsg._status = 'sent';
      updateListSnippet(chat.id, localMsg._file ? '' : localMsg.message, chat.platform);
      if (activeChat && activeChat.id === chat.id) {
        renderMessages('auto');
        setTimeout(() => { if (isOverlayOpen() && activeChat && activeChat.id === chat.id) loadConversation({ poll: true }); }, 1500);
      } else if (!activeChat && isOverlayOpen()) {
        renderList();
      }
    } catch (e) {
      if (e && e.unauthorized) return;
      localMsg._status = 'failed';
      if (activeChat && activeChat.id === chat.id) renderMessages('auto');
    }
  }
  function sendText() {
    if (!activeChat) return;
    const text = composerInput.value.trim();
    if (!text) return;
    composerInput.value = '';
    composerInput.style.height = 'auto';
    updateSendBtn();
    const localId = 'tmp_' + makeTid();
    const msg = {
      id: localId,
      _localId: localId,
      _status: 'sending',
      message: text,
      from: { id: normalizePlatform(activeChat.platform) === 'instagram' ? IG_SHOP_ID : FB_SHOP_ID },
      created_time: new Date().toISOString()
    };
    messages.push(msg);
    dispatchSend(msg);
  }
  function sendImage(file) {
    if (!activeChat || !file) return;
    const localId = 'tmp_' + makeTid();
    let preview = '';
    try { if (root.URL && root.URL.createObjectURL) preview = root.URL.createObjectURL(file); } catch (_) {}
    const msg = {
      id: localId,
      _localId: localId,
      _status: 'sending',
      _file: file,
      _localPreview: preview,
      message: '',
      from: { id: normalizePlatform(activeChat.platform) === 'instagram' ? IG_SHOP_ID : FB_SHOP_ID },
      created_time: new Date().toISOString()
    };
    messages.push(msg);
    dispatchSend(msg);
  }
  function retrySend(msg) {
    if (!msg || msg._status !== 'failed') return;
    dispatchSend(msg);
  }
  function updateSendBtn() {
    if (sendBtn && composerInput) sendBtn.disabled = !composerInput.value.trim();
  }

  // ---- Mounting UI
  function ensurePill() {
    if (pill) return;
    injectStyle();
    pill = h('button', {
      id: 'bolso-chat-pill',
      type: 'button',
      text: '← แชทแบบใหม่',
      hidden: true,
      onClick: () => {
        stopAutoOpen();
        stopStockWatch();
        autoOpenAttempted = false;
        ssDel(STORAGE_MODE);
        ssDel(STORAGE_MODE_AT);
        pill.hidden = true;
        showOverlay();
      }
    });
    document.body.appendChild(pill);
  }
  function mountOverlay() {
    if (overlay) return;
    injectStyle();

    refreshBtn = h('button', {
      type: 'button', className: 'bc-icon-btn', 'aria-label': 'รีเฟรช', text: '↻',
      onClick: () => loadList({ reset: true })
    });
    segIgBadge = h('span', { className: 'bc-seg-badge' });
    segFbBadge = h('span', { className: 'bc-seg-badge' });
    segIg = h('button', {
      type: 'button', className: 'bc-seg-btn',
      onClick: () => switchPlatform('instagram')
    }, 'Instagram', segIgBadge);
    segFb = h('button', {
      type: 'button', className: 'bc-seg-btn',
      onClick: () => switchPlatform('messenger')
    }, 'Facebook', segFbBadge);

    searchInput = h('input', {
      type: 'search', className: 'bc-search', placeholder: 'ค้นหาชื่อลูกค้า', 'aria-label': 'ค้นหาชื่อลูกค้า',
      onInput: () => {
        searchQ = searchInput.value;
        searchClear.hidden = !searchQ;
        renderList();
      }
    });
    searchClear = h('button', {
      type: 'button', className: 'bc-search-clear', 'aria-label': 'ล้าง', text: '✕', hidden: true,
      onClick: () => { searchInput.value = ''; searchQ = ''; searchClear.hidden = true; renderList(); }
    });
    listScroll = h('div', {
      className: 'bc-list-scroll',
      onScroll: () => {
        if (nextPage && !listLoading && listScroll.scrollTop + listScroll.clientHeight >= listScroll.scrollHeight - 160) {
          loadList({ more: true });
        }
      }
    });
    listView = h('div', { className: 'bc-view' },
      h('header', { className: 'bc-list-head' },
        h('div', { className: 'bc-top-row' },
          h('h1', { className: 'bc-title', text: 'แชท' }),
          refreshBtn
        ),
        h('div', { className: 'bc-seg', role: 'group', 'aria-label': 'ช่องทางแชท' }, segIg, segFb),
        h('div', { className: 'bc-search-wrap' },
          h('span', { className: 'bc-search-ico', 'aria-hidden': 'true', text: '🔍' }),
          searchInput,
          searchClear
        )
      ),
      listScroll
    );

    convAvatar = h('div', { className: 'bc-conv-avatar' });
    convNameEl = h('div', { className: 'bc-conv-name' });
    convPlatEl = h('div', { className: 'bc-conv-plat' });
    ordersPill = h('button', {
      type: 'button', className: 'bc-orders-pill', text: formatOrdersPill(false, 0),
      onClick: () => { sheetBackdrop.hidden = false; renderOrdersSheet(); }
    });
    orderStripTxt = h('div', {
      className: 'bc-order-strip-txt', text: 'กำลังโหลดออเดอร์…',
      onClick: () => {
        if (ordersError) {
          loadOrders(activeChat, ++ordersEpoch);
          return;
        }
        sheetBackdrop.hidden = false;
        renderOrdersSheet();
      }
    });
    msgsEl = h('div', {
      className: 'bc-msgs',
      onScroll: () => {
        if (msgsEl.scrollTop < 60 && msgCursor && !convOlderLoading && !convLoading) {
          loadConversation({ older: true });
        }
      }
    });
    fileInput = h('input', {
      type: 'file', accept: 'image/*', hidden: true,
      onChange: () => {
        const f = fileInput.files && fileInput.files[0];
        fileInput.value = '';
        if (f) sendImage(f);
      }
    });
    composerInput = h('textarea', {
      className: 'bc-input', rows: '1', placeholder: 'พิมพ์ข้อความ...', 'aria-label': 'พิมพ์ข้อความ',
      onInput: () => {
        composerInput.style.height = 'auto';
        composerInput.style.height = Math.min(composerInput.scrollHeight, 120) + 'px';
        updateSendBtn();
      },
      onFocus: () => {
        setTimeout(() => {
          if (msgsEl.scrollHeight - msgsEl.scrollTop - msgsEl.clientHeight < 180) msgsEl.scrollTop = msgsEl.scrollHeight;
        }, 180);
      }
    });
    sendBtn = h('button', {
      type: 'button', className: 'bc-send-btn', 'aria-label': 'ส่ง', text: '➤', disabled: true,
      onClick: sendText
    });
    convView = h('div', { className: 'bc-view', hidden: true },
      h('header', { className: 'bc-conv-head' },
        h('button', {
          type: 'button', className: 'bc-back', 'aria-label': 'กลับ', text: '‹',
          onClick: () => {
            if (pushedHistory) root.history.back();
            else closeConversation();
          }
        }),
        convAvatar,
        h('div', { className: 'bc-conv-meta' }, convNameEl, convPlatEl),
        ordersPill
      ),
      h('div', { className: 'bc-order-strip' },
        orderStripTxt,
        h('button', { type: 'button', className: 'bc-create-btn', text: '＋ สร้างออเดอร์', onClick: goNativeOrder })
      ),
      msgsEl,
      h('div', { className: 'bc-composer' },
        fileInput,
        h('button', { type: 'button', className: 'bc-cam-btn', 'aria-label': 'ส่งรูป', text: '📷', onClick: () => fileInput.click() }),
        composerInput,
        sendBtn
      )
    );

    sheetTitle = h('h2', { className: 'bc-sheet-title' });
    sheetList = h('div', { className: 'bc-sheet-list' });
    const sheet = h('div', { className: 'bc-sheet', onClick: (e) => e.stopPropagation() },
      h('div', { className: 'bc-handle' }),
      sheetTitle,
      sheetList,
      h('button', { type: 'button', className: 'bc-sheet-cta', text: '＋ สร้างออเดอร์ใหม่', onClick: goNativeOrder }),
      h('div', { className: 'bc-sheet-note', text: 'เปิดหน้าสร้างออเดอร์เดิมของ Whalebox ของแชทนี้' })
    );
    sheetBackdrop = h('div', {
      className: 'bc-backdrop', hidden: true,
      onClick: () => { sheetBackdrop.hidden = true; }
    }, sheet);

    viewerCloseBtn = h('button', {
      type: 'button', className: 'bc-viewer-close', 'aria-label': 'ปิด', text: '✕',
      onClick: (e) => { e.stopPropagation(); closeViewer(); }
    });
    viewerEl = h('div', {
      className: 'bc-viewer', hidden: true,
      onClick: closeViewer
    }, viewerCloseBtn);

    overlay = h('section', { id: 'bolso-chat', 'aria-label': 'แชท Bolso' },
      listView, convView, sheetBackdrop, viewerEl
    );
    document.body.appendChild(overlay);
  }
  function switchPlatform(next) {
    const p = normalizePlatform(next);
    if (p === platform) return;
    platform = p;
    lsSet(STORAGE_PLATFORM, platform);
    loadList({ reset: true });
  }
  function showOverlay() {
    if (!document.body) return;
    stopAutoOpen();
    stopStockWatch();
    clearToast();
    autoOpenAttempted = false;
    ssDel(STORAGE_MODE);
    ssDel(STORAGE_MODE_AT);
    setMobileViewport();
    mountOverlay();
    overlay.hidden = false;
    if (pill) pill.hidden = true;
    let saved = null;
    try { saved = JSON.parse(ssGet(STORAGE_OPEN) || 'null'); } catch (_) {}
    if (saved && saved.id && saved.platform && normalizePlatform(saved.platform) !== platform) {
      platform = normalizePlatform(saved.platform);
      lsSet(STORAGE_PLATFORM, platform);
    }
    loadList({ reset: true });
    if (saved && saved.id) {
      openChat(saved, true);
    } else {
      convView.hidden = true;
      listView.hidden = false;
      startPolls();
    }
  }
  function startIfReady() {
    if (!document.body) return;
    const path = root.location.pathname || '';
    if (isLoginPath(path)) {
      stopPolls();
      stopAutoOpen();
      stopStockWatch();
      if (overlay) overlay.hidden = true;
      if (pill) pill.hidden = true;
      return;
    }
    if (loggedOut) return;
    const modeAtRaw = ssGet(STORAGE_MODE_AT);
    const modeAt = modeAtRaw != null && modeAtRaw !== '' ? Number(modeAtRaw) : NaN;
    const ageMs = Number.isFinite(modeAt) ? Date.now() - modeAt : NaN;
    if (shouldStayHidden(path, ssGet(STORAGE_MODE), ageMs)) {
      stopPolls();
      if (overlay) overlay.hidden = true;
      restoreViewport();
      ensurePill();
      pill.hidden = false;
      startStockWatch();
      if (path === '/' && !autoOpenAttempted) {
        let saved = null;
        try { saved = JSON.parse(ssGet(STORAGE_OPEN) || 'null'); } catch (_) {}
        if (saved && (saved.name || saved.username)) {
          autoOpenAttempted = true;
          autoOpenWhaleboxChat(saved.name, saved.platform ? normalizePlatform(saved.platform) : '', saved.username);
        }
      }
      return;
    }
    stopAutoOpen();
    stopStockWatch();
    autoOpenAttempted = false;
    ssDel(STORAGE_MODE);
    ssDel(STORAGE_MODE_AT);
    if (!isOverlayOpen()) showOverlay();
  }

  root.addEventListener('popstate', () => {
    if (isOverlayOpen() && activeChat) closeConversation();
    else startIfReady();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || !isOverlayOpen()) return;
    if (activeChat && !convLoading && !convPolling) loadConversation({ poll: true });
    else if (!activeChat && !listLoading) loadList({ poll: true });
  });
  root.addEventListener('load', () => {
    if (loggedOut && !isLoginPath(root.location.pathname)) loggedOut = false;
    startIfReady();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startIfReady, { once: true });
  else startIfReady();
})(typeof window !== 'undefined' ? window : globalThis);
