(function () {
  if (window.__bolsoApp_report) return;
  window.__bolsoApp_report = true;
  var chrome = window.BolsoShim.make("report", "0.8.2");
// ---- report.js
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.BolsoReport = api;
})(globalThis, function () {
  'use strict';
  const MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const WEEKDAYS_SHORT = ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'];
  const WEEKDAYS_FULL = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์', 'อาทิตย์'];
  const LABELS = ['ออนไลน์', 'ขายหน้าร้าน', 'ยอดขายรวม', 'ต้นทุนสินค้า', 'ค่าส่งสินค้า', 'ค่าใช้จ่ายในการขาย', 'ค่าใช้จ่ายในการบริหาร', 'ค่าใช้จ่ายอื่นๆ', 'คืนของ', 'กำไรขั้นต้น'];
  const entities = Object.assign(Object.create(null), {amp:'&', lt:'<', gt:'>', quot:'"', apos:"'", nbsp:' ', ensp:' ', emsp:' ', ndash:'–', mdash:'—', hellip:'…', bull:'•', copy:'©', reg:'®', trade:'™', euro:'€', pound:'£', yen:'¥', cent:'¢', minus:'−', laquo:'«', raquo:'»'});
  function decode(s) {
    return String(s).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, key) => {
      if (key[0] !== '#') return entities[key.toLowerCase()] ?? all;
      const n = key[1].toLowerCase() === 'x' ? parseInt(key.slice(2),16) : Number(key.slice(1));
      return n > 0 && n <= 0x10ffff && !(n >= 0xd800 && n <= 0xdfff) ? String.fromCodePoint(n) : '�';
    });
  }
  function plain(s) { return decode(String(s).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<[^>]*>/g,'')).replace(/\s+/g,' ').trim(); }
  function escapeHTML(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function attr(tag, name) {
    const m = tag.match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))','i'));
    return m ? decode(m[1] ?? m[2] ?? m[3]) : null;
  }
  function tables(html) { return [...html.matchAll(/<table\b([^>]*)>([\s\S]*?)<\/table>/gi)].map(m=>({classes:(attr(m[1],'class')||'').split(/\s+/), body:m[2]})); }
  function rows(html) { return [...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(m=>[...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map(c=>plain(c[1]))).filter(r=>r.length); }
  function number(s) {
    const raw = String(s).trim().replace(/,/g,'').replace(/\u00a0/g,'');
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) || !Number.isFinite(Number(raw))) throw new Error('รูปแบบตัวเลขไม่ถูกต้อง: '+String(s).slice(0,40));
    return Number(raw);
  }
  function guard(html) {
    if (typeof html !== 'string' || /<input\b[^>]*\btype\s*=\s*["']?password/i.test(html) || /<form\b[^>]*action\s*=\s*["'][^"']*(?:sign_in|login)/i.test(html)) throw new Error('ไม่พบหน้ารายงาน กรุณาเข้าสู่ระบบ Shipnity แล้วลองใหม่');
  }
  function parseYear(html) {
    guard(html);
    const table = tables(html).find(t=>t.classes.includes('table') && t.classes.includes('table-striped'));
    if (!table) throw new Error('ไม่พบตารางยอดขายรายเดือน');
    const rr=rows(table.body), header=rr[0];
    if (!header || header.length < 13 || MONTHS.some((m,i)=>(header[i+1] === 'ม.ย.' ? 'เม.ย.' : header[i+1]) !== m)) throw new Error('หัวตารางรายเดือนไม่ครบหรือรูปแบบเปลี่ยนไป');
    const data={};
    for (const label of LABELS) {
      const matches=rr.slice(1).filter(r=>r[0] === label);
      if (matches.length !== 1 || matches[0].length < 13) throw new Error('ข้อมูลแถว '+label+' ไม่ครบ');
      data[label]=matches[0].slice(1,13).map(number);
    }
    const select=[...html.matchAll(/<select\b([^>]*)>([\s\S]*?)<\/select>/gi)].find(m=>attr(m[1],'id') === 'stock');
    const warehouses=select ? [...select[2].matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi)].map(m=>({id:attr(m[1],'value') ?? plain(m[2]), name:plain(m[2])})) : [];
    return {rows:data, warehouses};
  }
  function daysInMonth(year, month) {
    if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) throw new Error('เดือนหรือปีไม่ถูกต้อง');
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
  }
  function weekdayIndex(year, month, day) {
    return (new Date(Date.UTC(year, month - 1, day)).getUTCDay() + 6) % 7;
  }
  function parseDaily(html, year, month) {
    guard(html);
    const expectedDays = daysInMonth(year, month);
    const table = tables(html).find(t => t.classes.includes('table') && t.classes.includes('table-striped'));
    if (!table) throw new Error('ไม่พบตารางยอดขายรายวัน');
    const rr = rows(table.body);
    if (!rr.length) throw new Error('ไม่พบข้อมูลในตารางยอดขายรายวัน');
    const header = rr[0];
    if (header.length < LABELS.length + 1) throw new Error('หัวตารางรายวันไม่ครบหรือรูปแบบเปลี่ยนไป');
    const colIdx = {};
    for (const label of LABELS) {
      const matches = [];
      for (let i = 1; i < header.length; i++) if (header[i] === label) matches.push(i);
      if (matches.length !== 1) throw new Error('หัวตารางรายวันขาดหรือซ้ำคอลัมน์ ' + label);
      colIdx[label] = matches[0];
    }
    const maxIdx = Math.max(...Object.values(colIdx));
    const bodyRows = rr.slice(1);
    if (bodyRows.length !== expectedDays) throw new Error('จำนวนวันในตารางรายวันไม่ตรงกับเดือนที่เลือก (' + bodyRows.length + '/' + expectedDays + ')');
    const days = [];
    for (let i = 0; i < expectedDays; i++) {
      const row = bodyRows[i];
      if (row.length <= maxIdx) throw new Error('ข้อมูลรายวันวันที่ ' + (i + 1) + ' ไม่ครบ');
      if (row[0] !== String(i + 1)) throw new Error('ลำดับวันในตารางรายวันไม่ถูกต้อง (พบ "' + row[0] + '" แทน ' + (i + 1) + ')');
      const values = {};
      for (const label of LABELS) values[label] = number(row[colIdx[label]]);
      const day = i + 1;
      const wd = weekdayIndex(year, month, day);
      days.push({
        day,
        iso: `${year}-${pad2(month)}-${pad2(day)}`,
        weekday: wd,
        weekdayShort: WEEKDAYS_SHORT[wd],
        weekdayFull: WEEKDAYS_FULL[wd],
        isWeekend: wd >= 5,
        storefront: values['ขายหน้าร้าน'],
        online: values['ออนไลน์'],
        total: values['ยอดขายรวม'],
        profit: values['กำไรขั้นต้น'],
        values,
      });
    }
    return { year, month, key: monthKey(year, month), daysCount: expectedDays, days };
  }
  function parseChart(html, id) {
    // Only inspect inline JavaScript, never execute it. Match the JSON argument using a string-aware scanner.
    const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1]).join('\n');
    const re=new RegExp('new\\s+Chartkick\\s*\\[\\s*["\']PieChart["\']\\s*\\]\\s*\\(\\s*["\']'+id+'["\']\\s*,\\s*','g');
    const m=re.exec(scripts);
    if (!m || scripts[re.lastIndex] !== '[') throw new Error('ไม่พบข้อมูลกราฟ '+id);
    const start=re.lastIndex; let depth=0, quoted=false, escaped=false;
    for (let i=start;i<scripts.length;i++) {
      const c=scripts[i];
      if (quoted) { if (escaped) escaped=false; else if(c==='\\') escaped=true; else if(c==='"') quoted=false; continue; }
      if(c==='"') quoted=true;
      else if(c==='[') depth++;
      else if(c===']' && --depth===0) {
        let value; try { value=JSON.parse(scripts.slice(start,i+1)); } catch { throw new Error('ข้อมูลกราฟไม่ใช่รูปแบบ JSON ที่ถูกต้อง'); }
        if (!Array.isArray(value) || value.some(v=>!Array.isArray(v) || v.length!==2 || !(v[0] === null || typeof v[0] === 'string') || !['string','number'].includes(typeof v[1]))) throw new Error('รูปแบบข้อมูลกราฟไม่ถูกต้อง');
        return value.map(([name,v])=>({name:name === null ? null : decode(name), value:number(v)}));
      }
    }
    throw new Error('ข้อมูลกราฟไม่ครบ');
  }
  function parseChannels(html) {
    guard(html);
    return merge(parseChart(html,'chart-2'));
  }
  function parsePeriod(html) {
    const channels=parseChannels(html), categories=parseChart(html,'chart-5');
    const table=tables(html).find(t=>t.classes.includes('datatable'));
    const products=[];
    if (table) {
      const rr=rows(table.body), expected=['รหัสสินค้า','ชื่อสินค้า','ราคา','จำนวน','ยอดขาย','กำไร'];
      if (rr.length) {
        const head=rr[0], idx=expected.map(v=>head.indexOf(v));
        if(idx.some(i=>i<0)) throw new Error('หัวตารางสินค้าไม่ครบ');
        for (const row of rr.slice(1)) {
          if(row.length===1 && /ไม่มี|ไม่พบ|No data/i.test(row[0])) continue;
          if(row.length <= Math.max(...idx)) throw new Error('ข้อมูลสินค้าไม่ครบ');
          products.push({code:row[idx[0]], name:row[idx[1]], price:number(row[idx[2]]), qty:number(row[idx[3]]), sales:number(row[idx[4]]), profit:number(row[idx[5]])});
        }
      }
    }
    return {channels, categories:merge(categories,true), products};
  }
  const POS='หน้าร้าน (POS)', OTHER='อื่นๆ';
  const pretty=Object.assign(Object.create(null),{shopee:'Shopee',tiktok:'TikTok',instagram:'Instagram',facebook:'Facebook',line_oa:'LINE OA', 'line oa':'LINE OA',line_shopping:'LINE Shopping','line shopping':'LINE Shopping',pos:POS,sale_page:'Sale Page','sale page':'Sale Page',other:OTHER});
  function merge(items, category=false) {
    const map=new Map();
    for(const item of items) {
      const trimmed=(item.name ?? '').trim(), key=trimmed.toLowerCase();
      const name=category ? (trimmed || 'ไม่ระบุหมวด') : (pretty[key] || trimmed || 'ไม่ระบุ');
      const canonical=name.toLowerCase();
      const old=map.get(canonical); if(old) old.value+=item.value; else map.set(canonical,{name,value:item.value});
    }
    return [...map.values()].sort((a,b)=>b.value-a.value);
  }
  function topGroups(items, limit=9) {
    const sorted=[...items].sort((a,b)=>b.value-a.value);
    if(sorted.length<=limit) return sorted;
    const top=sorted.slice(0,limit), rest=sorted.slice(limit).reduce((s,x)=>s+x.value,0), other=top.find(x=>x.name==='อื่นๆ');
    if(other) return top.map(x=>x===other ? {...x,value:x.value+rest} : x);
    return [...top,{name:'อื่นๆ',value:rest}];
  }
  const sum=(xs)=>xs.reduce((s,n)=>s+n,0);
  const pct=(now, before)=>before===0 ? null : (now-before)/Math.abs(before)*100;
  const ratio=(a,b)=>b===0 ? null : a/b*100;
  const money=(n,maximumFractionDigits=2)=>'฿'+n.toLocaleString('th-TH',{maximumFractionDigits});
  const wholeBaht=n=>money(n,0);
  const percent=n=>n===null ? '-' : n.toLocaleString('th-TH',{maximumFractionDigits:1})+'%';
  function bangkokDate(date=new Date()) {
    const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(date);
    const get=t=>Number(parts.find(p=>p.type===t).value);
    return {year:get('year'),month:get('month'),day:get('day')};
  }
  function dayClosed(date) {
    return new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(date)>='20:30';
  }
  const pad2=n=>String(n).padStart(2,'0');
  function bangkokTodayISO(date=new Date()) {
    const d=bangkokDate(date);
    return `${d.year}-${pad2(d.month)}-${pad2(d.day)}`;
  }
  function parseISODate(str) {
    if(typeof str!=='string') return null;
    const m=str.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if(!m) return null;
    const year=Number(m[1]),month=Number(m[2]),day=Number(m[3]);
    const utc=Date.UTC(year,month-1,day);
    const dt=new Date(utc);
    if(dt.getUTCFullYear()!==year || dt.getUTCMonth()+1!==month || dt.getUTCDate()!==day) return null;
    return {year,month,day,utc,iso:`${m[1]}-${m[2]}-${m[3]}`};
  }
  function formatISODateUTC(ms) {
    const dt=new Date(ms);
    return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth()+1)}-${pad2(dt.getUTCDate())}`;
  }
  function validateDateRange(start, end, now=new Date()) {
    const sRaw=typeof start==='string'?start.trim():'', eRaw=typeof end==='string'?end.trim():'';
    if(!sRaw || !eRaw) return {ok:false,error:'กรุณาเลือกวันเริ่มต้นและวันสิ้นสุดให้ครบ'};
    const s=parseISODate(sRaw), e=parseISODate(eRaw);
    if(!s || !e) return {ok:false,error:'รูปแบบวันที่ไม่ถูกต้อง'};
    if(s.iso>e.iso) return {ok:false,error:'วันเริ่มต้นต้องไม่มากกว่าวันสิ้นสุด'};
    const today=bangkokTodayISO(now);
    if(e.iso>today) return {ok:false,error:'ไม่สามารถเลือกวันที่เกินวันนี้ได้'};
    const days=Math.round((e.utc-s.utc)/86400e3)+1;
    return {ok:true,start:s.iso,end:e.iso,days};
  }
  function previousPeriod(start, end) {
    const s=parseISODate(start), e=parseISODate(end);
    if(!s || !e || s.iso>e.iso) throw new Error('ช่วงวันที่ไม่ถูกต้อง');
    const days=Math.round((e.utc-s.utc)/86400e3)+1;
    return {start:formatISODateUTC(s.utc-days*86400e3),end:formatISODateUTC(s.utc-86400e3),days};
  }
  function formatThaiDate(iso) {
    const d=parseISODate(iso);
    if(!d) return String(iso ?? '');
    return `${d.day} ${MONTHS[d.month-1]} ${d.year+543}`;
  }
  function formatThaiRange(start, end) {
    const a=formatThaiDate(start), b=formatThaiDate(end);
    return start===end ? a : `${a} – ${b}`;
  }
  function monthKey(year, month) {
    return `${year}-${pad2(month)}`;
  }
  function shiftMonth(year, month, delta) {
    const dt = new Date(Date.UTC(year, month - 1 + delta, 1));
    return { year: dt.getUTCFullYear(), month: dt.getUTCMonth() + 1 };
  }
  function prevMonth(year, month) {
    return shiftMonth(year, month, -1);
  }
  function formatThaiMonth(year, month) {
    return `${MONTHS[month - 1]} ${year + 543}`;
  }
  function last12Months(date = new Date()) {
    const now = bangkokDate(date), out = [];
    for (let i = 0; i < 12; i++) {
      const { year, month } = shiftMonth(now.year, now.month, -i);
      out.push({ year, month, key: monthKey(year, month), label: formatThaiMonth(year, month) });
    }
    return out;
  }
  function dailyReportParams({ year, month, stockId = '' } = {}) {
    const params = { month: String(month), year: String(year) };
    if (stockId) params.stock_id = stockId;
    return params;
  }
  function dailyReportUrl(opts = {}) {
    const params = dailyReportParams(opts);
    const q = Object.entries(params).map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(v)).join('&');
    return '/reports/table_report?' + q;
  }
  function report2Params({range, start, end, stock=''}={}) {
    const params=start && end
      ? {start, end_date:end, scope_type:'close', date_type:'transfer'}
      : {date_type:'transfer', range:range || 'year', scope_type:'close'};
    if(stock) params.stock=stock;
    return params;
  }
  function report2Url(opts={}) {
    const params=report2Params(opts);
    const q=Object.entries(params).map(([k,v])=>encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&');
    return '/reports/report2?'+q;
  }
  function monthlyChannelRanges(date) {
    const {year,month,day}=bangkokDate(date);
    return Array.from({length:month},(_,i)=>{
      const key=monthKey(year,i+1), partial=i+1===month;
      return {start:key+'-01',end:key+'-'+pad2(partial ? day : daysInMonth(year,i+1)),label:MONTHS[i],partial};
    });
  }
  function summarizeMonthlyChannels(monthly) {
    const channels=new Map([[POS.toLowerCase(),{name:POS,values:monthly.map(()=>0)}]]);
    monthly.forEach((items,i)=>{
      for(const {name,value} of items) {
        const key=name.toLowerCase();
        if(!channels.has(key)) channels.set(key,{name,values:monthly.map(()=>0)});
        channels.get(key).values[i]+=value;
      }
    });
    const storefront=channels.get(POS.toLowerCase()), other=channels.get(OTHER);
    const online=[...channels.values()].filter(x=>x!==storefront && x!==other)
      .map(x=>({...x,total:sum(x.values)})).sort((a,b)=>b.total-a.total);
    const panels=[storefront,...online.slice(0,5)];
    const rest=online.slice(5);
    if(other) rest.push(other);
    if(rest.length) panels.push({name:OTHER,values:monthly.map((_,i)=>sum(rest.map(x=>x.values[i])))});
    const grandTotal=sum(panels.map(x=>sum(x.values)));
    return panels.map(({name,values})=>{
      const total=sum(values), max=Math.max(...values.map(Math.abs)) || 1;
      return {name,values,total,share:ratio(total,grandTotal),
        heights:values.map(value=>Math.abs(value)/max*100),
        change:values.length>=3 ? pct(values.at(-2),values.at(-3)) : null};
    });
  }
  function monthlyChannelDrops(monthly) {
    if(monthly.length<3) return [];
    const latest=new Map(monthly.at(-2).map(({name,value})=>[name.toLowerCase(),value]));
    return monthly.at(-3).flatMap(({name,value:before})=>{
      if(name===OTHER || before<5000) return [];
      const current=latest.get(name.toLowerCase()) ?? 0;
      const lost=before-current;
      return current*5<=before*4 ? [{name,before,current,lost,drop:lost/before*100}] : [];
    }).sort((a,b)=>b.lost-a.lost);
  }
  function channelDropAdvice({month}, monthly) {
    if(month<3) return null;
    const title='ช่องทางที่ตกแรง', id='channel-drop';
    const comparison=MONTHS[month-2]+' เทียบ '+MONTHS[month-3];
    if(monthly?.status!=='ready') {
      const message=monthly?.status==='error' ? 'โหลดยอดขายแยกช่องทางไม่สำเร็จ' : 'กำลังโหลดยอดขายแยกช่องทาง';
      return {id,title,kind:'neutral',comparison,detail:message};
    }
    const marketplace='เช็กสต็อกและราคาสินค้าขายดี 3 รายการ แล้วสมัครแคมเปญรอบถัดไป';
    const post='โพสต์สินค้าขายดี 3 รายการบนช่องทางนี้ภายในสัปดาห์นี้';
    const actions=new Map([
      [POS,'จัดโปรหน้าร้านวันธรรมดา 1 วัน และเติมสินค้าขายดีขึ้นชั้น'],
      ['Shopee',marketplace],['TikTok',marketplace],['LINE Shopping',marketplace],
      ['Instagram',post],['Facebook',post],['LINE OA','บรอดแคสต์สินค้าขายดี 3 รายการภายในสัปดาห์นี้'],
    ]);
    const items=monthly.drops.map(({name,before,current,lost,drop})=>({
      title:name,
      detail:MONTHS[month-3]+' '+wholeBaht(before)+' → '+MONTHS[month-2]+' '+wholeBaht(current)+' · ลดลง '+percent(drop)+' · ยอดหาย '+wholeBaht(lost),
      drop,lost,
      action:actions.get(name) || 'ตรวจสต็อกและการแสดงสินค้าขายดี 3 รายการบนช่องทางนี้วันนี้',
    }));
    if(!items.length) return {id,title,kind:'good',comparison,detail:'ไม่มีช่องทางที่ยอดลดลงตามเกณฑ์'};
    return {id,title,kind:'bad',comparison,detail:comparison+' · ตามคลังที่เลือก',items,todayTitle:title+' · '+items[0].title,
      headline:'▼ '+percent(items[0].drop),fact:'ยอดหาย '+wholeBaht(items[0].lost),note:'ตรวจสินค้าขายดีของช่องทางนี้',
      todayDetail:items[0].detail,todayAction:items[0].action};
  }
  function compactSales(value) {
    const magnitude=Math.abs(value);
    const [divisor,suffix]=magnitude>=1e6 ? [1e6,'ล.'] : magnitude>=1e3 ? [1e3,'พัน'] : [1,''];
    return (value/divisor).toLocaleString('th-TH',{maximumFractionDigits:divisor===1?2:1})+suffix;
  }
  function comparePeriods(currentPeriod, previousPeriodData) {
    const sales=sum((currentPeriod.channels || []).map(x=>x.value));
    const prevSales=sum((previousPeriodData.channels || []).map(x=>x.value));
    const profit=sum((currentPeriod.products || []).map(p=>p.profit));
    const prevProfit=sum((previousPeriodData.products || []).map(p=>p.profit));
    const pieces=sum((currentPeriod.products || []).map(p=>p.qty));
    const prevPieces=sum((previousPeriodData.products || []).map(p=>p.qty));
    return {
      sales, prevSales, salesChange:pct(sales, prevSales),
      profit, prevProfit, profitChange:pct(profit, prevProfit),
      pieces, prevPieces, piecesChange:pct(pieces, prevPieces),
    };
  }
  function summarize(current, previous, date=new Date()) {
    const clock=bangkokDate(date), count=clock.month-1, end=count || 1;
    const total=(label,start=0,stop=end, prior=false)=>sum((prior ? previous : current).rows[label].slice(start,stop));
    const sales=total('ยอดขายรวม'), priorSales=total('ยอดขายรวม',0,end,true), profit=total('กำไรขั้นต้น'), priorProfit=total('กำไรขั้นต้น',0,end,true);
    const margin=ratio(profit,sales), priorMargin=ratio(priorProfit,priorSales), recentStart=Math.max(0,end-5);
    return {clock,count,end,total,sales,priorSales,profit,priorProfit,margin,priorMargin,salesChange:count ? pct(sales,priorSales):null,profitChange:count ? pct(profit,priorProfit):null,marginChange:count && margin!==null && priorMargin!==null ? margin-priorMargin:null,recentStart,recentSales:total('ยอดขายรวม',recentStart),recentChange:count ? pct(total('ยอดขายรวม',recentStart),total('ยอดขายรวม',recentStart,end,true)):null};
  }
  function dailyLookup(monthsList) {
    const map = new Map();
    for (const m of monthsList) {
      if (!m || !Array.isArray(m.days)) continue;
      for (const d of m.days) map.set(d.iso, d);
    }
    return map;
  }
  function summarizeTodayStorefront(currentMonthData, prevMonthData = null, date = new Date(), todayISO = bangkokTodayISO(date)) {
    const todayUTC = parseISODate(todayISO).utc;
    const yesterdayISO = formatISODateUTC(todayUTC - 86400e3);
    const lastWeekISO = formatISODateUTC(todayUTC - 7 * 86400e3);
    const map = dailyLookup([currentMonthData, prevMonthData]);
    const todayDay = map.get(todayISO);
    if (!todayDay) throw new Error('ไม่พบข้อมูลยอดขายหน้าร้านวันนี้');
    const yesterdayDay = map.get(yesterdayISO);
    if (!yesterdayDay) throw new Error('ไม่พบข้อมูลยอดขายหน้าร้านเมื่อวาน');
    const lastWeekDay = map.get(lastWeekISO);
    if (!lastWeekDay) throw new Error('ไม่พบข้อมูลวันเดียวกันสัปดาห์ก่อน');
    const todaySales = todayDay.storefront;
    const yesterdaySales = yesterdayDay.storefront;
    const lastWeekSales = lastWeekDay.storefront;
    return {
      todayISO,
      todayDay,
      todaySales,
      yesterdayISO,
      yesterdayDay,
      yesterdaySales,
      lastWeekISO,
      lastWeekDay,
      lastWeekSales,
      vsLastWeekPct: pct(todaySales, lastWeekSales),
      isPartial: todayISO === bangkokTodayISO(date) && !dayClosed(date),
    };
  }
  function storefrontWindow(date, today = bangkokTodayISO(date)) {
    const utc = parseISODate(today).utc;
    const days = Array.from({length:28}, (_, i) => formatISODateUTC(utc - (27 - i) * 86400e3));
    return {today, days, start:days[0]+'T00:00:00+07:00', end:today+'T23:59:59.999+07:00'};
  }
  function storefrontDetails(orders, {today,days}, warehouse) {
    const totals = () => ({sales:0,bills:0});
    const daily = new Map(days.map(day => [day,totals()]));
    const hours = Array.from({length:24}, (_,hour) => ({hour,...totals()}));
    const payments = ['เงินสด','โอน','ไม่ระบุ'].map(name => ({name,...totals()}));
    const seen = new Set(), products = new Map();
    const add = (group, price) => { group.sales += price; group.bills++; };
    if(!Array.isArray(orders)) throw new Error('รูปแบบรายการบิลไม่ถูกต้อง');
    for(const order of orders) {
      if(!order || typeof order.shippingType !== 'string' && order.shippingType !== null) {
        throw new Error('ไม่พบประเภทการจัดส่งของบิล');
      }
      if(order.shippingType !== 'หน้าร้าน' || warehouse && String(order.stockId) !== warehouse) continue;
      const time = Date.parse(order.createdAt), price = Number(order.price);
      if(order.id == null || !Number.isFinite(time) || order.price == null || String(order.price).trim()==='' || !Number.isFinite(price)) {
        throw new Error('ข้อมูลบิลหน้าร้านไม่ถูกต้อง');
      }
      const local = new Date(time + 7 * 3600e3);
      const day = local.toISOString().slice(0,10);
      if(!daily.has(day) || seen.has(String(order.id))) continue;
      seen.add(String(order.id));
      add(daily.get(day), price);
      add(hours[local.getUTCHours()], price);
      if(day === today) {
        const bank = String(order.orderBank ?? '').trim();
        add(payments[bank === 'cash' ? 0 : bank ? 1 : 2], price);
      }
      if(day < days.at(-7)) continue;
      if(!Array.isArray(order.purchases)) throw new Error('ไม่พบรายการสินค้าในบิลหน้าร้าน');
      for(const purchase of order.purchases) {
        if(purchase?.cancelled) continue;
        const qty = Number(purchase?.quantity);
        if(purchase?.quantity == null || String(purchase.quantity).trim()==='' || !Number.isFinite(qty) || qty < 0) {
          throw new Error('จำนวนสินค้าในบิลหน้าร้านไม่ถูกต้อง');
        }
        const code = purchase.subproduct?.code || purchase.code || '';
        const name = purchase.name || code || 'ไม่ระบุชื่อสินค้า';
        const key = code ? 'code:'+code : 'name:'+name;
        const item = products.get(key) || {code,name,quantity:0,weekQuantity:0,available:null,time:-Infinity};
        item.weekQuantity += qty;
        if(day === today) {
          item.quantity += qty;
          item.name = name;
          const stock = purchase.subproduct?.available;
          if(time >= item.time && stock != null && String(stock).trim()!=='' && Number.isFinite(Number(stock))) {
            item.available = Number(stock);
            item.time = time;
          }
        }
        products.set(key,item);
      }
    }
    const items = [...products.values()].filter(item => item.quantity > 0).map(({code,name,quantity,weekQuantity,available}) =>
      ({code,name,quantity,available,refill:available !== null && available <= Math.max(2,weekQuantity)}))
      .sort((a,b) => Number(b.refill) - Number(a.refill) || b.quantity - a.quantity);
    const chart = days.slice(-7).map((day,i) => {
      const previousDay = days.at(i-14);
      const {sales,bills} = daily.get(day);
      const {sales:previousSales,bills:previousBills} = daily.get(previousDay);
      return {day,sales,bills,previousDay,previousSales,previousBills};
    });
    const topHours = hours.filter(h => h.bills).sort((a,b) => b.sales-a.sales || b.bills-a.bills || a.hour-b.hour).slice(0,3);
    const withAverage = ({sales,bills}) => ({sales,bills,average:bills ? sales/bills : null});
    const current = withAverage(daily.get(today)), previous = withAverage(daily.get(days.at(-8)));
    let driver = 'ยอดขายเท่ากับวันเดียวกันสัปดาห์ก่อน';
    if(current.sales !== previous.sales) {
      const a = current.average ?? previous.average, b = previous.average ?? current.average;
      const countEffect = (current.bills - previous.bills) * (a+b)/2;
      const sizeEffect = (a-b) * (current.bills + previous.bills)/2;
      const main = Math.abs(countEffect) === Math.abs(sizeEffect) ? 'จำนวนบิลและยอดต่อบิลพอ ๆ กัน'
        : Math.abs(countEffect) > Math.abs(sizeEffect) ? 'จำนวนบิล' : 'ยอดเฉลี่ยต่อบิล';
      driver = 'ยอดขาย'+(current.sales > previous.sales ? 'เพิ่มขึ้น' : 'ลดลง')+' โดยมีผลหลักจาก'+main;
    }
    return {today,current,previous,driver,items,payments,chart,hours,topHours,
      weekdayAverage:sum([1,2,3].map(weeks => daily.get(days.at(-1-7*weeks)).sales))/3};
  }
  function storefrontTarget({today,current,weekdayAverage}, lastYear, daily) {
    const {year,month,day} = parseISODate(today);
    const completed = daily?.year===year && daily.month===month ? daily.days.slice(0,day-1) : [];
    if(Number.isFinite(lastYear) && lastYear > 0 && completed.length === day-1 && completed.every(d => Number.isFinite(d.storefront))) {
      const soldBefore = sum(completed.map(d => d.storefront));
      if(soldBefore + current.sales < lastYear && soldBefore < lastYear) {
        return {target:(lastYear-soldBefore)/(daysInMonth(year,month)-day+1),basis:'ยอดขายหน้าร้านเดือนเดียวกันปีก่อน'};
      }
    }
    return {target:weekdayAverage,basis:'เฉลี่ยวันเดียวกันใน 3 สัปดาห์ก่อน'};
  }
  function analyzeDailyMonth(monthData, date = new Date(), prevMonthData = null) {
    const today = bangkokDate(date);
    const todayISO = bangkokTodayISO(date);
    const closed = dayClosed(date);
    const isCurrentMonth = monthData.year === today.year && monthData.month === today.month;
    const days = monthData.days.map(d => {
      const isToday = d.iso === todayISO;
      const status = d.iso < todayISO || (isToday && closed) ? 'complete' : (isToday ? 'partial' : 'future');
      return { ...d, status, isComplete: status === 'complete', isToday, isFuture: status === 'future' };
    });
    const completeDays = days.filter(d => d.isComplete);
    const visibleDays = days.filter(d => !d.isFuture);
    const todayDay = isCurrentMonth ? (days.find(d => d.isToday) || null) : null;
    let yesterdayDay = null;
    if (isCurrentMonth) {
      const yesterdayISO = formatISODateUTC(Date.UTC(today.year, today.month - 1, today.day) - 86400e3);
      yesterdayDay = dailyLookup([monthData, prevMonthData]).get(yesterdayISO) || null;
    }
    const averagePerDay = completeDays.length ? sum(completeDays.map(d => d.storefront)) / completeDays.length : null;
    let bestDay = null;
    for (const d of completeDays) {
      if (!bestDay || d.storefront > bestDay.storefront) bestDay = d;
    }
    const weekdayStats = WEEKDAYS_FULL.map((name, idx) => {
      const matching = completeDays.filter(d => d.weekday === idx);
      const total = sum(matching.map(d => d.storefront));
      return {
        weekday: idx,
        shortName: WEEKDAYS_SHORT[idx],
        name,
        isWeekend: idx >= 5,
        count: matching.length,
        total,
        average: matching.length ? total / matching.length : null,
        isBest: false,
        isWeakest: false,
      };
    });
    const populated = weekdayStats.filter(w => w.count > 0);
    let bestWeekday = null, weakestWeekday = null;
    if (populated.length >= 2) {
      let maxW = populated[0], minW = populated[0];
      for (const w of populated) {
        if (w.average > maxW.average) maxW = w;
        if (w.average < minW.average) minW = w;
      }
      if (maxW.average > minW.average) {
        bestWeekday = maxW;
        weakestWeekday = minW;
        for (const w of populated) {
          if (w.average === maxW.average) w.isBest = true;
          if (w.average === minW.average) w.isWeakest = true;
        }
      }
    }
    const scaleMax = Math.max(1, ...visibleDays.map(d => Math.abs(d.storefront)));
    return {
      year: monthData.year,
      month: monthData.month,
      key: monthData.key,
      label: formatThaiMonth(monthData.year, monthData.month),
      isCurrentMonth,
      days,
      visibleDays,
      completeDays,
      completeCount: completeDays.length,
      todayDay,
      yesterdayDay,
      averagePerDay,
      bestDay,
      weekdayStats,
      bestWeekday,
      weakestWeekday,
      scaleMax,
    };
  }
  const LEAD_DAYS=14;
  const formatCoverDays=n=>n>0 && n<0.01 ? '<0.01' : n.toLocaleString('th-TH',{maximumFractionDigits:2});
  function restockPlan(bestsellers) {
    return bestsellers.filter(item=>item.daysLeft<LEAD_DAYS).map(item=>{
      const rate=item.sold30/30;
      const remaining=Math.max(0,item.available-rate*LEAD_DAYS);
      const lostDays=LEAD_DAYS-item.daysLeft;
      return {...item,lostDays,risk:rate*lostDays,orderQty:Math.ceil(item.sold30-remaining)};
    }).sort((a,b)=>b.risk-a.risk);
  }
  function nextCampaign(date) {
    const {year,month,day}=bangkokDate(date);
    const next=shiftMonth(year,month,day>month ? 1 : 0);
    const campaignDay=Date.UTC(next.year,next.month-1,next.month);
    return {label:next.month+'.'+next.month,iso:formatISODateUTC(campaignDay),
      daysUntil:(campaignDay-Date.UTC(year,month-1,day))/86400e3};
  }
  function campaignAdvice(date, stock, stockStatus) {
    const {label,iso,daysUntil}=nextCampaign(date), coverDays=daysUntil+3;
    const id='campaign', title='นับถอยหลังแคมเปญ', timing={label,daysUntil};
    const countdown=label+' · '+formatThaiDate(iso)+' · '+(daysUntil===0 ? 'วันนี้' : 'เหลือ '+daysUntil+' วัน');
    const detail=countdown+' · 20 อันดับขายดี 30 วัน · รวมทุกคลัง';
    if(stockStatus!=='ready') {
      const message=stockStatus==='error' ? 'โหลดข้อมูลสต็อกไม่สำเร็จ' : 'กำลังโหลดข้อมูลสต็อก';
      return {id,title,kind:'neutral',...timing,detail:detail+' · '+message,message};
    }
    const shortage=(stock.bestsellers || []).filter(item=>item.daysLeft<coverDays);
    if(!shortage.length) {
      const message='สต็อกพอตามอัตราขายปัจจุบัน';
      return {id,title,kind:'good',...timing,detail:detail+' · '+message,message};
    }
    const action=daysUntil<LEAD_DAYS
      ? 'สั่งใหม่จะมาไม่ทันแคมเปญ · งดดันโฆษณาสินค้าเหล่านี้ หรือย้ายสต็อกระหว่างคลัง'
      : 'เช็กสินค้าที่สั่งไว้ แล้วจัดหาสต็อกเพิ่มตามจำนวนที่ระบุ';
    const items=shortage.map(item=>({
      title:item.name,
      detail:'รหัส '+item.codeLabel+' · สต็อก '+item.available.toLocaleString('th-TH')+' ชิ้น · พอขาย '+formatCoverDays(item.daysLeft)+' วัน',
      quantity:Math.ceil((item.sold30*coverDays-item.available*30)/30),
    }));
    const summary='สต็อกไม่พอถึงแคมเปญ '+shortage.length+' รายการ';
    return {id,title,kind:'bad',...timing,detail:detail+' · '+summary+' · คำนวณให้พอถึงแคมเปญและเผื่ออีก 3 วันตามอัตราขายปัจจุบัน ช่วงแคมเปญมักขายได้มากขึ้น จำนวนนี้เป็นขั้นต่ำ',
      action,items,todayTitle:summary,todayDetail:countdown,headline:'ขาด '+items.length+' รายการ',
      note:daysUntil<LEAD_DAYS?'งดดันโฆษณาหรือย้ายสต็อก':'เช็กสินค้าที่สั่งไว้'};
  }
  function monthlyTarget(current, previous, date, daily) {
    const {year,month,day}=bangkokDate(date);
    const target=previous.rows['ยอดขายรวม'][month-1];
    if(target<=0) return null;
    const sold=current.rows['ยอดขายรวม'][month-1];
    const completedDays=dayClosed(date) ? day : day-1;
    const remainingDays=Math.max(1,daysInMonth(year,month)-completedDays);
    const completed=daily?.year===year && daily.month===month ? daily.days.slice(0,completedDays) : [];
    const average=completed.length ? sum(completed.map(d=>d.total))/completed.length : null;
    return {target,sold,remainingDays,average,needed:Math.max(0,target-sold)/remainingDays};
  }
  function todayPlan(tips, stockStatus) {
    const restock=tips.find(t=>t.id==='restock')?.items || [];
    const campaign=tips.find(t=>t.id==='campaign' && t.kind==='bad' && t.daysUntil<=LEAD_DAYS);
    const loss=tips.find(t=>t.id==='loss');
    const target=tips.find(t=>t.id==='monthly-target' && t.kind==='bad');
    const channel=tips.find(t=>t.id==='channel-drop' && t.kind==='bad');
    const items=[...(campaign ? restock.slice(0,1) : restock),campaign,loss,target,channel,
      ...(campaign ? restock.slice(1) : []),
      ...tips.filter(t=>t.kind==='bad' && !t.id),
      ...tips.filter(t=>t.kind==='todo'),
    ].filter(Boolean).slice(0,3).map(t=>({
      title:t.todayTitle || t.title,detail:t.todayDetail || t.detail,action:t.todayAction || t.action,
      label:t.label || ({campaign:'แคมเปญ',loss:'ขาดทุน','monthly-target':'เป้ารายเดือน','channel-drop':'ช่องทาง'})[t.id] || (t.kind==='bad'?'ต้องแก้':'ควรทำ'),
      tone:t.tone || (t.id==='loss'?'urgent':t.id==='campaign'?'soon':'other'),
      sku:t.sku,headline:t.headline || (t.kind==='bad'?'ตรวจยอดขาย':'อัปเดตข้อมูล'),
      fact:t.fact,note:t.note,
    }));
    const stockNote=stockStatus==='ready' ? '' : stockStatus==='error'
      ? 'โหลดข้อมูลสต็อกไม่สำเร็จ · ยังจัดลำดับการสั่งเติมไม่ได้'
      : 'กำลังโหลดข้อมูลสต็อก · ยังจัดลำดับการสั่งเติมไม่ได้';
    return {items,stockNote};
  }
  function advice(current, previous, period, date=new Date(), stock=null, daily=null, monthly=null, stockStatus=stock?'ready':'loading') {
    const money=wholeBaht;
    const s=summarize(current,previous,date), out=[], add=(kind,title,detail,action,extra)=>out.push({kind,title,detail,action,...extra});
    const signed=n=>percent(Math.abs(n));
    function movement(title,now,old,change,upAction,downAction,todayAction) {
      if(change===null || change===0) return;
      add(change>0?'good':'bad',title+(change>0?'เพิ่มขึ้น':'ลดลง')+' '+signed(change),money(now)+' เทียบกับ '+money(old)+' ในช่วงเดียวกันปีก่อน',change>0?upAction:downAction,{todayAction,headline:'▼ '+signed(change),note:'ตรวจยอดแยกช่องทางและสินค้า'});
    }
    if(s.count) {
      movement('ยอดขาย',s.sales,s.priorSales,s.salesChange,'ควรดูว่าช่องทางหรือสินค้าไหนดันยอด แล้วเตรียมสต็อกต่อ','ควรตรวจยอดขายแยกช่องทาง แล้วเลือกหนึ่งช่องทางมาทดลองปรับแผนสัปดาห์หน้า','นำสินค้าขายดี 1 รายการขึ้นหน้าแรกของช่องทางที่ยอดลดลงมากที่สุดวันนี้');
      if(s.marginChange!==null && Math.abs(s.marginChange)>=1) add(s.marginChange>0?'good':'bad','อัตรากำไรขั้นต้น'+(s.marginChange>0?'เพิ่มขึ้น':'ลดลง')+' '+Math.abs(s.marginChange).toFixed(1)+' จุด',percent(s.margin)+' เทียบกับ '+percent(s.priorMargin),s.marginChange>0?'รักษาราคาและต้นทุนของสินค้าขายดีไว้':'ควรตรวจราคา ส่วนลด และต้นทุนของสินค้าขายดี 5 อันดับ',{headline:'เช็กกำไร',note:'ตรวจราคาหลังหักส่วนลด 5 อันดับแรก',todayAction:'คำนวณกำไรต่อชิ้นหลังหักส่วนลดของสินค้าขายดี 5 อันดับ แล้วหยุดส่วนลดที่ทำให้ขาดทุน'});
      for(const label of ['ออนไลน์','ขายหน้าร้าน']) {
        const now=s.total(label), old=s.total(label,0,s.end,true), change=pct(now,old);
        if(change!==null && Math.abs(change)>5) {
          const drives=s.sales<s.priorSales && old-now>(s.priorSales-s.sales)/2;
          movement(label+(drives?' เป็นส่วนหลักของยอดขายที่ลดลง · ':''),now,old,change,label==='ขายหน้าร้าน'?'ควรดูว่าสินค้าไหนขายดีบนหน้าร้าน แล้วเติมสต็อกหน้าร้านให้พร้อมขายต่อ':'ควรดูว่าช่องทางออนไลน์และสินค้าไหนดันยอด แล้วเตรียมสต็อกต่อ',label==='ขายหน้าร้าน'?'ควรตรวจยอดขายแยกวันในสัปดาห์ และเช็กว่าสินค้าขายดีอยู่บนหน้าร้าน':'ควรตรวจยอดขายแต่ละช่องทางออนไลน์ และทดลองปรับรายการสินค้าขายดี 3 รายการ',label==='ขายหน้าร้าน'?'ย้ายสินค้าขายดี 3 รายการมาจัดแสดงใกล้จุดชำระเงินวันนี้':'นำสินค้าขายดี 3 รายการขึ้นหน้าแรกของช่องทางออนไลน์ที่ยอดลดลงมากที่สุด');
        }
      }
      if(s.count>=3) {
        const start=s.end-3, now=s.total('ยอดขายรวม',start), old=s.total('ยอดขายรวม',start,s.end,true);
        movement('ยอดขาย 3 เดือนเต็มล่าสุด ('+MONTHS[start]+'–'+MONTHS[s.end-1]+') ',now,old,pct(now,old),'ควรดูว่าช่องทางหรือสินค้าไหนดันยอดช่วง 3 เดือนนี้ แล้วเตรียมสต็อกต่อ','ควรตรวจเดือนที่ลดลงมากที่สุด และติดตามยอดขายรายสัปดาห์ในเดือนถัดไป','ตั้งเป้ายอดขายรายสัปดาห์สำหรับเดือนนี้ แล้วบันทึกยอดจริงเทียบเป้าทุกสัปดาห์');
        const shipping=ratio(s.total('ค่าส่งสินค้า',start),now), prior=ratio(s.total('ค่าส่งสินค้า',start,s.end,true),old);
        if(shipping!==null && prior!==null && shipping-prior>=2) add('bad','สัดส่วนค่าส่งเพิ่มขึ้น '+(shipping-prior).toFixed(1)+' จุด','3 เดือนเต็มล่าสุด '+percent(shipping)+' เทียบกับ '+percent(prior)+' ของยอดขาย · ค่าส่ง '+money(s.total('ค่าส่งสินค้า',start)),'ควรตรวจบิลค่าส่ง 10 ออเดอร์ล่าสุด และเงื่อนไขส่งฟรี',{headline:'เช็กค่าส่ง',note:'เทียบค่าส่งจริงกับที่เก็บจากลูกค้า',todayAction:'รวมส่วนต่างระหว่างค่าส่งจริงกับที่เก็บจากลูกค้าใน 10 ออเดอร์ล่าสุด'});
      }
      if(s.count>=2) {
        const now=current.rows['ยอดขายรวม'][s.end-1], old=current.rows['ยอดขายรวม'][s.end-2], change=pct(now,old);
        if(change!==null && Math.abs(change)>=10) add(change>0?'good':'bad','ยอดขาย '+MONTHS[s.end-1]+(change>0?' เพิ่มขึ้น ':' ลดลง ')+signed(change)+' จากเดือนก่อน',money(now)+' เทียบกับ '+money(old),change>0?'ควรดูว่าสินค้าหรือช่องทางไหนดันยอดเดือนนี้ แล้วเตรียมสต็อกต่อในเดือนถัดไป':'ควรตรวจยอดขายรายสัปดาห์และรายการสินค้าขายดีของสองเดือนนี้',{headline:'▼ '+signed(change),note:'นำสินค้าที่เคยขายดีกลับขึ้นหน้าแรก',todayAction:'นำสินค้าที่เคยขายดีแต่ยอดลดลงเดือนล่าสุด 1 รายการกลับมาขึ้นหน้าแรกวันนี้'});
      }
    }
    const rankedChannels=[...period.channels].sort((a,b)=>b.value-a.value);
    const channelTotal=sum(rankedChannels.map(x=>x.value)), first=rankedChannels[0], second=rankedChannels[1];
    if(first && channelTotal>0 && first.value/channelTotal>0.35) add('bad','ยอดขายกระจุกที่ '+first.name, money(first.value)+' หรือ '+percent(first.value/channelTotal*100)+' ของช่วงที่เลือก',second ? 'ทดลองเพิ่มยอดขายผ่าน '+second.name+' (ปัจจุบัน '+money(second.value)+') ด้วยสินค้าขายดี 3 รายการ':'ทดลองเพิ่มอีกหนึ่งช่องทาง และติดตามยอดขายแยกช่องทาง',{headline:'เพิ่มช่องทาง',note:'เริ่มจากสินค้าขายดี 3 รายการ',todayAction:'ลงขายสินค้าขายดี 3 รายการ'+(second?'ผ่าน '+second.name:'ในอีกหนึ่งช่องทาง')+' วันนี้'});
    const catTotal=sum(period.categories.map(x=>x.value)), unknown=period.categories.find(x=>x.name==='ไม่ระบุหมวด');
    if(unknown && catTotal>0 && unknown.value/catTotal>0.2) add('todo','เติมหมวดสินค้าให้ข้อมูลครบ',money(unknown.value)+' หรือ '+percent(unknown.value/catTotal*100)+' ของยอดขายหมวดสินค้าในช่วงที่เลือกยังไม่ระบุหมวด','เริ่มใส่หมวดให้สินค้าขายดี 10 รหัสใน Shipnity',{headline:'ใส่หมวดสินค้า'});
    if(['ค่าใช้จ่ายในการขาย','ค่าใช้จ่ายในการบริหาร','ค่าใช้จ่ายอื่นๆ'].every(label=>current.rows[label].slice(0,s.end).every(n=>n===0))) add('todo','กำไรนี้ยังไม่ใช่กำไรสุทธิหลังโฆษณาและค่าธรรมเนียม','ค่าใช้จ่ายในการขาย บริหาร และอื่นๆ เป็น '+money(0)+' ทั้งหมดในช่วงรายปีที่แสดง','ควรตรวจและบันทึกค่าโฆษณา ค่าธรรมเนียม และค่าใช้จ่ายจริงก่อนประเมินกำไรสุทธิ',{headline:'ลงค่าใช้จ่าย',todayTitle:'บันทึกค่าใช้จ่ายร้าน',todayAction:'ลงค่าโฆษณาและค่าธรรมเนียมจากใบแจ้งยอดล่าสุดใน Shipnity'});
    const loss=period.products.filter(p=>p.sales>0 && p.profit<0), missing=period.products.filter(p=>p.sales>0 && p.profit===p.sales);
    if(loss.length) add('bad','สินค้าขายแล้วขาดทุน '+loss.length+' รหัส','ช่วงที่เลือก · '+loss.slice(0,3).map(p=>p.code+' ('+money(p.profit)+')').join(', '),'ควรตรวจราคาขาย ส่วนลด และต้นทุนของรหัสเหล่านี้ก่อนขายรอบถัดไป',{id:'loss',headline:'ปรับราคา',note:'เช็กราคาหลังส่วนลดกับต้นทุน',todayAction:'ปรับราคาหลังส่วนลดของรหัสที่แสดงให้สูงกว่าต้นทุนก่อนขายรอบถัดไป'});
    if(missing.length) add('todo','ควรตรวจต้นทุนที่อาจยังไม่บันทึก '+missing.length+' รหัส','ช่วงที่เลือก · กำไรเท่ากับยอดขายรวม '+money(sum(missing.map(p=>p.sales))),'เติมต้นทุนและตรวจรหัส '+missing.slice(0,3).map(p=>p.code).join(', '),{headline:'เติมต้นทุน'});
    const best=[...period.products].filter(p=>p.sales>0 && p.profit>0).sort((a,b)=>b.profit-a.profit)[0];
    if(best) add('good','สินค้าทำกำไรสูงสุด: '+best.name,'รหัส '+best.code+' · กำไร '+money(best.profit)+' · ยอดขาย '+money(best.sales)+' ในช่วงที่เลือก','เช็กสต็อกรหัส '+best.code+' และวางแผนเติมสินค้าให้พร้อมขาย');
    const month=monthlyTarget(current,previous,date,daily?.currentMonth);
    if(month) {
      const {target,sold,remainingDays,average,needed}=month, reached=sold>=target;
      const onPace=average!==null && average>=needed;
      const closed=dayClosed(date);
      const sellingDay=closed && s.clock.day<daysInMonth(s.clock.year,s.clock.month) ? 'พรุ่งนี้' : 'วันนี้';
      add(reached || onPace?'good':'bad','เป้าเดือนนี้',
        'ตามคลังที่เลือก · เป้าจากยอดขายรวมเต็มเดือนเดียวกันปีก่อน '+money(target)+' · ขายแล้ว '+money(sold)+
        ' · ต้องขายเพิ่ม '+money(needed)+'/วัน (เหลือ '+remainingDays+' วัน'+(closed?'':' รวมวันนี้')+')'+
        ' · เฉลี่ยต่อวันที่จบแล้ว '+(average===null?'-':money(average)+'/วัน'),
        reached ? 'ถึงเป้าแล้ว · เกินเป้า '+money(sold-target) : onPace ? 'ตามแผน' : 'ตั้งเป้ายอดขาย'+sellingDay+'ที่ '+money(needed)+' แล้วแบ่งเป้าให้แต่ละช่องทางก่อนเริ่มขาย',
        {id:'monthly-target',month,reached,todayTitle:'เร่งยอดให้ถึงเป้าเดือนนี้',headline:money(needed)+'/วัน',
          fact:'เหลือ '+remainingDays+' วัน',note:'แบ่งเป้ายอดขาย'+sellingDay+'ตามช่องทาง'});
    }
    if(stock) {
      const urgent=restockPlan(stock.bestsellers || []);
      if(urgent.length) {
        const items=urgent.map(item=>({
          title:'สั่งเติม '+item.name,
          detail:'รหัส '+item.codeLabel+' · สต็อกรวมทุกคลัง '+item.available.toLocaleString('th-TH')+' ชิ้น · พอขาย '+formatCoverDays(item.daysLeft)+' วัน · ขาด '+formatCoverDays(item.lostDays)+' วัน',
          action:'ถ้ายังไม่ได้สั่ง ให้สั่ง '+item.orderQty.toLocaleString('th-TH')+' ชิ้นวันนี้',
          todayTitle:item.name,sku:item.codeLabel,
          tone:item.available<=0?'urgent':'soon',label:item.available<=0?'ของหมด สั่งด่วน':'ใกล้หมด',
          headline:'สั่ง '+item.orderQty.toLocaleString('th-TH')+' ชิ้น',
          fact:'เหลือ '+item.available.toLocaleString('th-TH')+' ชิ้น · ขาดขาย '+Math.ceil(item.lostDays)+' วัน',
          note:item.available<=0?'ถ้ายังไม่ได้สั่ง ให้สั่งวันนี้':'พอขายอีก '+Math.floor(item.daysLeft)+' วัน · ของใหม่มาใน '+LEAD_DAYS+' วัน',
        }));
        add('bad','สั่งเติมสินค้าขายดี '+urgent.length+' รายการ',
          '20 อันดับขายดี 30 วัน · รวมทุกคลัง · รอสินค้า '+LEAD_DAYS+' วัน',
          'จำนวนสั่งเผื่อขาย 30 วันหลังของมาถึง',{id:'restock',items});
      }
      const dead=stock.deadStock;
      if(dead && dead.itemCount>0) {
        const missingNote=dead.missingCostPieces>0 ? ' (ยังไม่รวม '+dead.missingCostPieces.toLocaleString('th-TH')+' ชิ้นที่ไม่มีต้นทุน)' : '';
        add('todo','สินค้าไม่ขยับ 90 วัน '+dead.itemCount.toLocaleString('th-TH')+' รายการ มูลค่า '+money(dead.totalValue),'รวม '+dead.totalPieces.toLocaleString('th-TH')+' ชิ้น · มูลค่าต้นทุน '+money(dead.totalValue)+missingNote+' · รวมทุกคลัง','ตรวจ 20 อันดับมูลค่าสูงสุดในตารางสินค้าไม่ขยับ คัดสินค้าเพิ่งรับเข้าออก แล้วจัดโปรหรือลดราคาเพื่อระบายสต็อก',{headline:'ระบายสต็อก',note:'คัดสินค้าเพิ่งรับเข้าออกก่อนจัดโปร'});
      }
    }
    if(daily) {
      const prevDaily=daily.prevMonth || daily;
      if(prevDaily && prevDaily.bestWeekday && prevDaily.weakestWeekday) {
        const best=prevDaily.bestWeekday, weak=prevDaily.weakestWeekday;
        add(
          'todo',
          'ยอดขายหน้าร้านรายวัน: วัน'+best.name+'สูงสุด · วัน'+weak.name+'ต่ำสุด',
          'เดือน'+prevDaily.label+' (เฉพาะวันที่จบแล้ว) · วัน'+best.name+'เฉลี่ย '+money(best.average)+'/วัน ('+best.count+' วัน) · วัน'+weak.name+'เฉลี่ย '+money(weak.average)+'/วัน ('+weak.count+' วัน)',
          'เตรียมสต็อกสินค้าขายดีและจัดรอบพนักงานให้พร้อมสำหรับวัน'+best.name+' และทดลองจัดโปรหน้าร้านเฉพาะวัน'+weak.name+'แล้ววัดยอดเฉลี่ยเทียบในเดือนถัดไป',
          {headline:'จัดโปรหน้าร้าน',note:'เลือกสินค้าที่มีกำไร 1 รายการ',todayTitle:'เพิ่มยอดหน้าร้านวัน'+weak.name,todayAction:'เลือกสินค้าที่มีกำไร 1 รายการสำหรับจัดโปรหน้าร้านวัน'+weak.name+'รอบถัดไป'}
        );
      }
    }
    const channelDrop=channelDropAdvice(s.clock,monthly);
    if(channelDrop) out.push(channelDrop);
    out.push(campaignAdvice(date,stock,stockStatus));
    return out;
  }
  return {MONTHS,WEEKDAYS_SHORT,WEEKDAYS_FULL,LABELS,decode,plain,escapeHTML,number,daysInMonth,weekdayIndex,parseYear,parseDaily,parseChart,parseChannels,parsePeriod,merge,topGroups,sum,pct,ratio,money,percent,bangkokDate,dayClosed,bangkokTodayISO,parseISODate,validateDateRange,previousPeriod,formatThaiDate,formatThaiRange,monthKey,shiftMonth,prevMonth,formatThaiMonth,last12Months,dailyReportParams,dailyReportUrl,report2Params,report2Url,monthlyChannelRanges,summarizeMonthlyChannels,monthlyChannelDrops,compactSales,comparePeriods,summarize,summarizeTodayStorefront,storefrontWindow,storefrontDetails,storefrontTarget,analyzeDailyMonth,LEAD_DAYS,restockPlan,nextCampaign,monthlyTarget,todayPlan,advice};
});

;
// ---- stock.js
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.BolsoStock = api;
})(globalThis, function () {
  'use strict';

  const PAIR_ALIASES = { BFF27291: 'BFF2729', BFF27292: 'BFF2730', BFF18891: 'BFF1889', BFF18892: 'BFF1888' };
  const CATALOG_QUERY = 'query($p:Int){productList(page:$p,perPage:100){pagesCount nodes{id code subproducts{code fullName available currentCost}}}}';
  const ORDERS_QUERY = 'query($s:Time,$p:Int){orderList(startDate:$s,cancelled:false,page:$p,perPage:100){pagesCount nodes{id createdAt purchases{quantity cancelled subproduct{code}}}}}';
  const STOREFRONT_QUERY = 'query($s:Time,$e:Time,$p:Int){orderList(startDate:$s,endDate:$e,dateType:created,cancelled:false,page:$p,perPage:100){pagesCount nodes{id createdAt price shippingType orderBank stockId purchases{code name quantity cancelled subproduct{code available}}}}}';
  const DAYS_HOT = 30;
  const DAYS_DEAD = 90;
  const PAGE_CONCURRENCY = 8;
  const GQL_TIMEOUT_MS = 60000;
  const ALLOWED_ORIGIN = 'https://www.shipnity.com';

  function codeKey(code) {
    const c = String(code || '').trim().toUpperCase();
    const m = c.match(/^(BFF|BL)0*(\d+)$/);
    const k = m ? m[1] + m[2] : c;
    return PAIR_ALIASES[k] || k;
  }

  function groupKey(code) {
    const m = codeKey(code).match(/^(?:BFF|BL)(\d+)$/);
    return m ? '#' + m[1] : codeKey(code);
  }

  function dedupeById(nodes) {
    const seen = new Set();
    const out = [];
    for (const node of nodes || []) {
      if (!node || typeof node !== 'object') continue;
      if (node.id != null) {
        const id = String(node.id);
        if (seen.has(id)) continue;
        seen.add(id);
      }
      out.push(node);
    }
    return out;
  }

  function parseCost(value) {
    if (value === null || value === undefined) return null;
    if (typeof value === 'string' && value.trim() === '') return null;
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? n : null;
  }

  function parseAvailable(value) {
    if (value === null || value === undefined || value === '') return 0;
    const n = Number(value);
    if (!Number.isFinite(n)) throw new Error('รูปแบบจำนวนสต็อกไม่ถูกต้อง');
    return n;
  }

  function buildCatalogGroups(productNodes) {
    const products = dedupeById(productNodes);
    const groups = new Map();
    for (const p of products) {
      for (const s of p.subproducts || []) {
        if (!s) continue;
        const rawCode = String(s.code || '').trim();
        const ck = codeKey(rawCode);
        if (!ck) continue;
        const gk = groupKey(rawCode);
        let group = groups.get(gk);
        if (!group) {
          group = { key: gk, variants: [], codeByKey: new Map() };
          groups.set(gk, group);
        }
        if (!group.codeByKey.has(ck)) group.codeByKey.set(ck, rawCode);
        group.variants.push({
          rawCode,
          codeKey: ck,
          isBL: /^BL\d+$/.test(ck),
          name: String(s.fullName || '').trim(),
          available: parseAvailable(s.available),
          currentCost: parseCost(s.currentCost),
        });
      }
    }
    return groups;
  }

  function aggregateSales(orderNodes, now = new Date()) {
    const orders = dedupeById(orderNodes);
    const nowMs = now instanceof Date ? now.getTime() : Number(now);
    const since90 = nowMs - DAYS_DEAD * 86400e3;
    const since30 = nowMs - DAYS_HOT * 86400e3;
    const sales = new Map();
    for (const o of orders) {
      const t = Date.parse(o.createdAt);
      if (Number.isNaN(t)) throw new Error('รูปแบบวันที่ออเดอร์ไม่ถูกต้อง');
      if (t < since90) continue;
      const in30 = t >= since30;
      for (const pu of o.purchases || []) {
        if (!pu || pu.cancelled || !pu.subproduct) continue;
        const rawCode = String(pu.subproduct.code || '').trim();
        const ck = codeKey(rawCode);
        if (!ck) continue;
        const qty = Number(pu.quantity ?? 0);
        if (!Number.isFinite(qty) || qty <= 0) continue;
        const gk = groupKey(rawCode);
        let entry = sales.get(gk);
        if (!entry) {
          entry = { key: gk, sold30: 0, sold90: 0, codeByKey: new Map() };
          sales.set(gk, entry);
        }
        entry.sold90 += qty;
        if (in30) entry.sold30 += qty;
        if (!entry.codeByKey.has(ck)) entry.codeByKey.set(ck, rawCode);
      }
    }
    return sales;
  }

  function codeOrder(ck) {
    if (/^BL\d+$/.test(ck)) return 0;
    if (/^BFF\d+$/.test(ck)) return 1;
    return 2;
  }

  function formatGroupCodes(catalogCodes, salesCodes) {
    const merged = new Map(catalogCodes);
    if (salesCodes) {
      for (const [ck, raw] of salesCodes.entries()) {
        if (!merged.has(ck)) merged.set(ck, raw);
      }
    }
    const entries = [...merged.entries()].sort((a, b) => codeOrder(a[0]) - codeOrder(b[0]) || a[0].localeCompare(b[0]));
    const codes = entries.map(([, raw]) => raw);
    return { codes, codeLabel: codes.join(' + ') };
  }

  function pickGroupName(variants, fallback) {
    const blNamed = variants.find((v) => v.isBL && v.name);
    if (blNamed) return blNamed.name;
    const anyNamed = variants.find((v) => v.name);
    return anyNamed ? anyNamed.name : fallback;
  }

  function bestsellerMetrics(sold30, rawAvailable) {
    const available = Math.max(0, rawAvailable);
    const daysLeft = sold30 > 0 ? (available * DAYS_HOT) / sold30 : Infinity;
    let status;
    if (available <= 0) status = 'หมด';
    else if (available * DAYS_HOT <= 15 * sold30) status = 'สั่งด่วน';
    else if (available * DAYS_HOT <= 30 * sold30) status = 'เฝ้าดู';
    else status = 'พอ';
    const diff = sold30 - available;
    const restock = diff > 1e-9 ? Math.ceil(diff - 1e-9) : 0;
    return { available, daysLeft, status, restock };
  }

  function computeDeadValue(variants, available) {
    const posSum = variants.reduce((s, v) => s + (v.available > 0 ? v.available : 0), 0);
    const scale = posSum > available && posSum > 0 ? available / posSum : 1;
    let value = 0;
    let valuedPieces = 0;
    let missingCostPieces = 0;
    for (const v of variants) {
      if (v.available <= 0) continue;
      const qty = v.available * scale;
      if (v.currentCost !== null) {
        value += qty * v.currentCost;
        valuedPieces += qty;
      } else {
        missingCostPieces += qty;
      }
    }
    return { value, valuedPieces, missingCostPieces };
  }

  function analyzeStock(productNodes, orderNodes, now = new Date()) {
    const groups = buildCatalogGroups(productNodes);
    const sales = aggregateSales(orderNodes, now);
    const bestsellersAll = [];
    const deadAll = [];

    for (const group of groups.values()) {
      const s = sales.get(group.key);
      const sold30 = s ? s.sold30 : 0;
      const sold90 = s ? s.sold90 : 0;
      const rawAvailable = group.variants.reduce((acc, v) => acc + v.available, 0);
      const { codes, codeLabel } = formatGroupCodes(group.codeByKey, s ? s.codeByKey : null);
      const name = pickGroupName(group.variants, codeLabel);

      if (sold30 > 0) {
        const m = bestsellerMetrics(sold30, rawAvailable);
        bestsellersAll.push({
          key: group.key,
          name,
          codes,
          codeLabel,
          sold30,
          available: m.available,
          daysLeft: m.daysLeft,
          status: m.status,
          restock: m.restock,
        });
      }

      if (rawAvailable > 0 && sold90 === 0) {
        const val = computeDeadValue(group.variants, rawAvailable);
        deadAll.push({
          key: group.key,
          name,
          codes,
          codeLabel,
          pieces: rawAvailable,
          value: val.value,
          valuedPieces: val.valuedPieces,
          missingCostPieces: val.missingCostPieces,
        });
      }
    }

    const bestsellers = bestsellersAll
      .sort((a, b) => b.sold30 - a.sold30 || a.available - b.available || a.key.localeCompare(b.key))
      .slice(0, 20);

    const deadSorted = deadAll.sort((a, b) => b.value - a.value || b.pieces - a.pieces || a.key.localeCompare(b.key));
    const deadStock = {
      itemCount: deadSorted.length,
      totalPieces: deadSorted.reduce((s, x) => s + x.pieces, 0),
      totalValue: deadSorted.reduce((s, x) => s + x.value, 0),
      missingCostPieces: deadSorted.reduce((s, x) => s + x.missingCostPieces, 0),
      items: deadSorted.slice(0, 20),
    };

    return { bestsellers, deadStock };
  }

  function makeAbortError() {
    const err = new Error('ยกเลิกการโหลดข้อมูล');
    err.name = 'AbortError';
    return err;
  }

  function isReadQuery(q) {
    return typeof q === 'string' && /^\s*query\b/.test(q) && !/\b(mutation|subscription)\b/i.test(q);
  }

  function createGraphQLClient({ fetchFn, origin = ALLOWED_ORIGIN, timeoutMs = GQL_TIMEOUT_MS } = {}) {
    let csrf = null;
    let csrfPending = null;
    let csrfController = null;
    let csrfWaiters = 0;

    function resolveSameOrigin(path) {
      const url = new URL(path, origin);
      if (url.origin !== ALLOWED_ORIGIN || url.origin !== origin) {
        throw new Error('ที่อยู่ API ไม่ถูกต้อง');
      }
      return url.href;
    }

    async function runTimed(outerSignal, fn) {
      if (outerSignal && outerSignal.aborted) throw makeAbortError();
      const ac = new AbortController();
      let timedOut = false;
      let timer = null;
      let rejectRace;
      const racePromise = new Promise((_, rej) => { rejectRace = rej; });
      const onAbort = () => {
        ac.abort();
        rejectRace(makeAbortError());
      };
      if (outerSignal) outerSignal.addEventListener('abort', onAbort, { once: true });
      if (timeoutMs > 0 && typeof setTimeout === 'function') {
        timer = setTimeout(() => {
          timedOut = true;
          ac.abort();
          rejectRace(new Error('หมดเวลารอข้อมูลจาก Shipnity (เกิน 60 วินาที)'));
        }, timeoutMs);
      }
      try {
        const work = Promise.resolve().then(() => fn(ac.signal, () => timedOut));
        work.catch(() => {});
        return await Promise.race([work, racePromise]);
      } catch (err) {
        if (timedOut) throw new Error('หมดเวลารอข้อมูลจาก Shipnity (เกิน 60 วินาที)');
        if (outerSignal && outerSignal.aborted) throw makeAbortError();
        throw err;
      } finally {
        if (timer !== null) clearTimeout(timer);
        if (outerSignal) outerSignal.removeEventListener('abort', onAbort);
      }
    }

    async function fetchCsrf(outerSignal) {
      const href = resolveSameOrigin('/get_csrf_token');
      return runTimed(outerSignal, async (signal, isTimedOut) => {
        let res;
        try {
          res = await fetchFn(href, { method: 'GET', credentials: 'same-origin', redirect: 'error', cache: 'no-store', signal });
        } catch (err) {
          if (isTimedOut() || (err && err.name === 'AbortError')) throw err;
          throw new Error('เชื่อมต่อ Shipnity ไม่สำเร็จ กรุณาตรวจอินเทอร์เน็ตและการเข้าสู่ระบบ');
        }
        if (!res.ok) throw new Error('ขอ CSRF token ไม่สำเร็จ (รหัส ' + res.status + ')');
        let json;
        try {
          json = await res.json();
        } catch (err) {
          if (isTimedOut() || (err && err.name === 'AbortError')) throw err;
          throw new Error('ข้อมูล CSRF token ไม่ถูกต้อง');
        }
        if (!json || typeof json.token !== 'string' || !json.token) {
          throw new Error('ไม่พบ CSRF token จาก Shipnity');
        }
        return json.token;
      });
    }

    async function getCsrf(failedToken, outerSignal) {
      if (outerSignal && outerSignal.aborted) throw makeAbortError();
      if (failedToken !== undefined && csrf === failedToken) {
        csrf = null;
      }
      if (csrf) return csrf;
      if (!csrfPending) {
        const ac = new AbortController();
        csrfController = ac;
        csrfWaiters = 0;
        const p = fetchCsrf(ac.signal)
          .then((t) => {
            if (csrfPending === p) csrf = t;
            return t;
          })
          .finally(() => {
            if (csrfPending === p) {
              csrfPending = null;
              csrfController = null;
              csrfWaiters = 0;
            }
          });
        p.catch(() => {});
        csrfPending = p;
      }
      const pending = csrfPending;
      const ac = csrfController;
      csrfWaiters++;
      let cleaned = false;
      const releaseWaiter = () => {
        if (cleaned) return;
        cleaned = true;
        if (csrfPending === pending) {
          csrfWaiters--;
          if (csrfWaiters === 0) {
            csrfPending = null;
            csrfController = null;
            ac.abort();
          }
        }
      };
      if (!outerSignal) {
        try {
          return await pending;
        } finally {
          cleaned = true;
          if (csrfPending === pending) csrfWaiters--;
        }
      }
      let onAbort;
      const abortPromise = new Promise((_, rej) => {
        onAbort = () => {
          releaseWaiter();
          rej(makeAbortError());
        };
        outerSignal.addEventListener('abort', onAbort, { once: true });
      });
      try {
        const token = await Promise.race([pending, abortPromise]);
        if (outerSignal.aborted) throw makeAbortError();
        return token;
      } finally {
        outerSignal.removeEventListener('abort', onAbort);
        if (!cleaned && csrfPending === pending) {
          cleaned = true;
          csrfWaiters--;
        }
      }
    }

    async function query(q, variables = {}, outerSignal, retried = false) {
      if (!isReadQuery(q)) throw new Error('อนุญาตเฉพาะคำสั่งอ่านข้อมูลเท่านั้น');
      const href = resolveSameOrigin('/api/graphql');
      const token = await getCsrf(undefined, outerSignal);
      const outcome = await runTimed(outerSignal, async (signal, isTimedOut) => {
        let res;
        try {
          res = await fetchFn(href, {
            method: 'POST',
            credentials: 'same-origin',
            redirect: 'error',
            cache: 'no-store',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token },
            body: JSON.stringify({ query: q, variables }),
            signal,
          });
        } catch (err) {
          if (isTimedOut() || (err && err.name === 'AbortError')) throw err;
          throw new Error('เชื่อมต่อ Shipnity ไม่สำเร็จ กรุณาตรวจอินเทอร์เน็ตและการเข้าสู่ระบบ');
        }
        if ((res.status === 401 || res.status === 403 || res.status === 422) && !retried) {
          return { retryAuth: true };
        }
        if (!res.ok) throw new Error('โหลดข้อมูลสต็อกไม่สำเร็จ (รหัส ' + res.status + ')');
        let json;
        try {
          json = await res.json();
        } catch (err) {
          if (isTimedOut() || (err && err.name === 'AbortError')) throw err;
          throw new Error('ข้อมูลสต็อกจาก Shipnity ไม่ใช่รูปแบบ JSON');
        }
        if (!json || typeof json !== 'object') {
          throw new Error('ข้อมูลสต็อกจาก Shipnity ไม่ถูกต้อง');
        }
        if (Array.isArray(json.errors) ? json.errors.length > 0 : Boolean(json.errors)) {
          const firstMsg = Array.isArray(json.errors) && json.errors[0] && json.errors[0].message ? String(json.errors[0].message) : '';
          throw new Error(firstMsg ? 'Shipnity แจ้งข้อผิดพลาด: ' + firstMsg : 'Shipnity แจ้งข้อผิดพลาดในการโหลดข้อมูลสต็อก');
        }
        if (!json.data || typeof json.data !== 'object') {
          throw new Error('ไม่พบข้อมูลสต็อกจาก Shipnity');
        }
        return { data: json.data };
      });
      if (outcome.retryAuth) {
        await getCsrf(token, outerSignal);
        return query(q, variables, outerSignal, true);
      }
      return outcome.data;
    }

    async function fetchAllPages(q, variables, listKey, outerSignal, concurrency = PAGE_CONCURRENCY) {
      const first = await query(q, { ...variables, p: 1 }, outerSignal);
      const page1 = first && first[listKey];
      if (!page1 || !Array.isArray(page1.nodes) || !Number.isInteger(page1.pagesCount) || page1.pagesCount < 0) {
        throw new Error('รูปแบบรายการข้อมูลจาก Shipnity ไม่ถูกต้อง');
      }
      const nodes = [...page1.nodes];
      const pages = [];
      for (let p = 2; p <= page1.pagesCount; p++) pages.push(p);
      for (let i = 0; i < pages.length; i += concurrency) {
        const batch = pages.slice(i, i + concurrency);
        const results = await Promise.all(batch.map((p) => query(q, { ...variables, p }, outerSignal)));
        for (const d of results) {
          const part = d && d[listKey];
          if (!part || !Array.isArray(part.nodes)) {
            throw new Error('รูปแบบรายการข้อมูลจาก Shipnity ไม่ถูกต้อง');
          }
          nodes.push(...part.nodes);
        }
      }
      return nodes;
    }

    async function loadStockData(outerSignal, now = new Date()) {
      if (outerSignal && outerSignal.aborted) throw makeAbortError();
      const child = new AbortController();
      const onAbort = () => child.abort();
      if (outerSignal) outerSignal.addEventListener('abort', onAbort, { once: true });
      const nowMs = now instanceof Date ? now.getTime() : Number(now);
      const start90 = new Date(nowMs - DAYS_DEAD * 86400e3).toISOString();
      try {
        const [products, orders] = await Promise.all([
          fetchAllPages(CATALOG_QUERY, {}, 'productList', child.signal),
          fetchAllPages(ORDERS_QUERY, { s: start90 }, 'orderList', child.signal),
        ]);
        return analyzeStock(products, orders, nowMs);
      } catch (err) {
        child.abort();
        throw err;
      } finally {
        if (outerSignal) outerSignal.removeEventListener('abort', onAbort);
      }
    }

    return { getCsrf, query, fetchAllPages, loadStockData };
  }

  return {
    PAIR_ALIASES,
    CATALOG_QUERY,
    ORDERS_QUERY,
    STOREFRONT_QUERY,
    DAYS_HOT,
    DAYS_DEAD,
    PAGE_CONCURRENCY,
    GQL_TIMEOUT_MS,
    codeKey,
    groupKey,
    dedupeById,
    parseCost,
    buildCatalogGroups,
    aggregateSales,
    bestsellerMetrics,
    computeDeadValue,
    analyzeStock,
    createGraphQLClient,
  };
});

;
// ---- content.js
(() => {
  'use strict';
  const R=globalThis.BolsoReport, S=globalThis.BolsoStock, e=R.escapeHTML;
  const win=typeof window!=='undefined' ? window : globalThis;
  const headless=win.__bolsoNativeEngine === true;
  if (!headless && document.getElementById('bolso-sales-report-root')) return;
  const OVERLAY_Z=1000, MENU_ID='wc-navbar-container';
  const PHONE_QUERY='(width < 700px)';
  const phone=win.matchMedia?.(PHONE_QUERY);
  const timeFormat=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const icons={
    today:'M3 11l9-7 9 7v9h-6v-6H9v6H3z',
    sales:'M4 20V10M10 20V4M16 20v-7M22 20H2',
    stock:'M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10',
    advice:'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z',
    reload:'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
    close:'M6 6l12 12M18 6L6 18',
  };
  const icon=name=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"></path></svg>`;
  const tabs={today:'วันนี้',sales:'ยอดขาย',stock:'สินค้า',advice:'แนะนำ'};
  let tab='today', salesView='year', stockView='best', stockFilter='';
  const showAllStock={best:false,dead:false};
  let host, shadow, screen, reopen, storefront, dialog, dialogHead, dialogBody, chartLabel;
  function mount() {
    host=document.createElement('div'); host.id='bolso-sales-report-root';
    shadow=host.attachShadow({mode:'open'});
    if(win.__bolsoApp_report) {
      // Older Android bundles still append their mobile CSS and enhancer to the outer shadow root.
      const reportMount=document.createElement('div');
      reportMount.id='bolso-report-layout';
      shadow.append(reportMount);
      shadow=reportMount.attachShadow({mode:'open'});
    }
    const style=document.createElement('style');
    style.textContent=`
    :host{--bg:#F5F7FA;--card:#FFFFFF;--ink:#14213D;--muted:#5A6478;--body:#4A5568;--line:#E3E8EF;--light:#EEF1F5;--border:#CBD5E1;--primary:#2563EB;--hero:#1E3A8A;--amber:#F59E0B;--partial:#93C5FD;--good:#15803D;--bad:#C2410C;--bad-bg:#FFF1E7;--bad-strong:#9A3412;--warn-bg:#FEF3C7;--warn:#92400E;--info-bg:#E0ECFF;--info:#1D4E89;--ok-bg:#DCFCE7;--box:#F1F4F9;--track:#E8EEF8}
    *{box-sizing:border-box}
    [hidden]{display:none!important}
    button,select,input{font:inherit;color:inherit}
    button,select,input[type=date]{cursor:pointer}
    :focus-visible{outline:3px solid var(--primary);outline-offset:2px}
    .screen,.float,.storefront-backdrop{font-family:"IBM Plex Sans Thai","Noto Sans Thai",system-ui,sans-serif;font-size:15px;line-height:1.45;color:var(--ink);color-scheme:light}
    .screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:${OVERLAY_Z};background:var(--bg);overflow:auto;overscroll-behavior:contain;pointer-events:auto;padding:24px 24px 64px}
    .wrap{max-width:1360px;margin:auto;display:flex;flex-direction:column;gap:20px}
    .float{position:fixed;right:24px;bottom:24px;z-index:${OVERLAY_Z};background:var(--ink);color:white;border:0;border-radius:28px;padding:13px 24px;box-shadow:0 4px 20px #0003;pointer-events:auto}
    .phone-only,.money-compact{display:none}
    .top,.daily-head,.advice-head,.goal-head,.drop-row,.storefront-head{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}
    .top{align-items:flex-end;gap:16px}
    h1{font-size:30px;letter-spacing:-.01em;margin:4px 0 2px}
    h2{font-size:18px;margin:0}
    h3{font-size:15px;margin:0 0 6px}
    .muted,.sub,.field,.kpi-title{color:var(--muted);font-size:13px}
    .sub{margin:2px 0 10px}
    .field{display:flex;flex-direction:column;gap:2px;min-width:0}
    .top select{min-width:170px;max-width:280px}
    .controls,.range-controls,.custom-range{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px}
    .controls button,select,.original,.retry,.kpi-retry,input[type=date],.custom-range button{min-height:40px;border:1px solid var(--border);background:var(--card);border-radius:10px;padding:0 12px}
    .controls button{display:inline-flex;align-items:center;justify-content:center;gap:6px}
    [data-action="reload"] svg,#storefront-meta:empty{display:none}
    .custom-range [data-action="custom-range"]{background:var(--primary);border-color:var(--primary);color:white;font-weight:600}
    .periods,.segments{display:flex;gap:2px;flex-wrap:wrap;background:var(--light);border-radius:10px;padding:3px}
    .periods button,.segments button{border:0;background:transparent;border-radius:8px;padding:0 12px;min-height:36px}
    .periods button[aria-pressed=true],.segments button[aria-pressed=true]{background:var(--card);font-weight:600}
    .range-error{color:var(--bad-strong);font-size:13px;margin-top:6px}
    .card{min-width:0;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:20px}
    .today-plan,.advice,.chart-side,.year-summary{min-width:0;overflow-wrap:anywhere}
    .advice-head{justify-content:flex-start;align-items:baseline;gap:12px;margin-bottom:12px}
    .advice-head h2{font-size:20px}
    .advice-head time,.today-stock-note{color:var(--muted);font-size:13px}
    .advice-top{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:14px}
    .today-task{display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:20px 20px 18px}
    .today-task h3{font-size:17px;margin:0}
    .today-task p{margin:0;color:var(--body);font-size:14px}
    .task-kind,.badge{display:inline-block;padding:3px 9px;border-radius:999px;font-size:12px;font-weight:600;background:var(--info-bg);color:var(--info)}
    .badge{white-space:nowrap}
    .urgent .task-kind,.badge-urgent,.badge-out{background:var(--bad-bg);color:var(--bad-strong)}
    .soon .task-kind,.badge-watch,.badge-partial{background:var(--warn-bg);color:var(--warn)}
    .badge-ok{background:var(--ok-bg);color:var(--good)}
    .today-task .task-note{width:100%;margin-top:auto;padding-top:10px;border-top:1px solid var(--light);font-weight:600;color:var(--primary)}
    .advice-figure,.big{font-size:34px;font-weight:700;line-height:1.15;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
    .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:14px}
    .kpis .big{font-size:32px}
    .kpi-chips,.month-kpi{display:contents}
    .kpi{display:flex;flex-direction:column;gap:4px}
    .kpi-head{display:flex;gap:6px;align-items:center;justify-content:space-between;flex-wrap:wrap}
    .kpi-sub,.change{font-size:13px;color:var(--body)}
    .change{font-weight:600}
    .good{color:var(--good)}.bad{color:var(--bad)}.neutral{color:var(--muted)}
    .storefront-kpi{padding:0;border:2px solid var(--primary);display:flex;flex-direction:column}
    .storefront-trigger{display:flex;flex:1;flex-direction:column;gap:4px;width:100%;min-width:0;text-align:left;background:none;border:0;border-radius:inherit;padding:18px 20px}
    .storefront-trigger .track{width:100%}
    .storefront-hint{font-size:13px;color:var(--primary);font-weight:600;margin-top:4px}
    .storefront-hint::after{content:" →"}
    .storefront-kpi .kpi-retry{align-self:flex-start;margin:0 20px 12px}
    .track{display:block;background:var(--track);height:6px;border-radius:6px;overflow:hidden;margin:4px 0}
    .fill{display:block;height:100%;background:var(--primary);border-radius:6px}
    .fill.amber{background:var(--amber)}
    .fill.behind{background:var(--bad)}
    .chart-row{display:grid;grid-template-columns:2fr minmax(265px,1fr);gap:14px}
    .chart-side{display:grid;align-content:start;gap:14px}
    .chart-side>div:empty,.goal-slot:empty{display:none}
    .advice-campaign{background:var(--ink);color:#E9EEF2;border-color:var(--ink)}
    .advice-campaign h3{font-size:13px;font-weight:500;color:#C9D2DC}
    .advice-campaign .advice-figure{color:white}
    .campaign-lead p{margin:8px 0 4px;font-size:14px}
    .campaign-row{display:flex;justify-content:space-between;gap:8px;margin-top:6px;font-size:14px}
    .campaign-row strong{white-space:nowrap;color:#FCD34D}
    .drop-row{padding:8px 0;border-bottom:1px solid var(--light);font-size:14px;justify-content:flex-start}
    .drop-row:last-child{border:0}
    .drop-row .badge{margin-left:auto}
    .drop-action{width:100%;font-size:13px;color:var(--body)}
    .advice-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
    .advice-toggle{border:0;border-radius:999px;padding:8px 14px;font-size:13px;font-weight:700}
    .advice-toggle[aria-expanded=true]{box-shadow:inset 0 0 0 2px currentColor}
    .advice-toggle::after{content:" ▾"}.advice-toggle[aria-expanded=true]::after{content:" ▴"}
    .campaign-toggle{background:#31415D;color:white;margin-top:10px}
    .advice article{border-top:1px solid var(--light);padding:10px 0}
    .advice article:first-child{margin-top:12px}
    .advice article p{margin:4px 0}
    .goal-slot{margin-top:14px}
    .goal-slot .card{background:var(--box);padding:12px 14px}
    .goal-total{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}
    .goal-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;font-size:13px;color:var(--body)}
    .goal-stats strong{display:block;font-size:19px}
    .chart-scroll,.table-scroll{overflow:auto}
    .chart,.chart-labels,.daily-chart,.daily-labels{display:flex;gap:6px;min-width:600px}
    .chart,.daily-chart{height:220px;align-items:stretch;border-bottom:1px solid var(--line);margin-top:16px}
    .month,.daily-col{flex:1;min-width:0;display:flex;gap:3px;align-items:flex-end}
    .chart-hit{border:0;padding:0;background:transparent}
    .chart-hit:focus-visible{outline-offset:-2px}
    .chart-label{position:fixed;z-index:${OVERLAY_Z+1};pointer-events:none;transform:translate(-50%,-100%);max-width:calc(100vw - 16px);padding:5px 8px;border-radius:6px;background:var(--ink);color:white;text-align:center;font:12px/1.45 "IBM Plex Sans Thai","Noto Sans Thai",system-ui,sans-serif;box-shadow:0 2px 8px #0003}
    .stack{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end}
    .bar,.daily-bar{flex:1;background:var(--primary);border-radius:3px 3px 0 0}
    .bar.chart-hit{min-height:4px}
    .stack .bar{flex:none;border-radius:0}
    .stack .bar:first-child{border-radius:3px 3px 0 0}
    .bar.prev,.dot.prev{background:var(--border)}
    .bar.store,.daily-bar.weekend,.dot.weekend{background:var(--amber)}
    .bar.negative,.daily-bar.negative,.monthly-channel-bar.negative{background:var(--bad)}
    .chart-labels span,.daily-label{flex:1;text-align:center;font-size:12px;color:var(--muted);padding-top:4px}
    .daily-chart,.daily-labels{min-width:var(--chart-width)}
    .daily-chart{height:150px;padding:16px 0 0}
    .daily-col{position:relative}
    .daily-bar.partial,.dot.partial{background:var(--partial);border:1px dashed var(--primary)}
    .daily-bar.partial.negative{background:var(--bad-bg);border-color:var(--bad)}
    .daily-partial-tag{position:absolute;bottom:100%;right:0;min-width:max-content;color:var(--primary);font-size:11px;font-weight:600}
    .daily-dow{display:block;font-size:11px}
    .daily-label.weekend,.weekend-row th{color:var(--warn)}
    .daily-label.today{color:var(--primary);font-weight:700}
    .daily-subhead{margin-top:14px}
    .legend{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:13px;color:var(--body);margin-top:8px}
    .dot{display:inline-block;width:10px;height:10px;margin-right:5px;border-radius:2px;background:var(--primary)}
    .scale,.note,.compare-prev,.cost-note,.code{color:var(--muted);font-size:12px}
    .note{border-top:1px solid var(--light);margin:12px 0 0;padding-top:8px}
    .split strong{font-size:18px;font-variant-numeric:tabular-nums}
    .year-summary,.compare-grid,.mini-kpis,.daily-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}
    .daily-kpis{grid-template-columns:repeat(4,minmax(0,1fr))}
    .daily-kpis.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}
    .compare-box,.mini-kpi,.split{background:var(--box);border-radius:10px;padding:12px;min-width:0;overflow-wrap:anywhere}
    .compare-box .big,.mini-kpi .big{font-size:22px}
    .monthly-channel-grid,.breakdown-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;margin-top:14px}
    .monthly-channel-panel{min-width:0;background:white;border:1px solid var(--light);padding:12px 14px;font-size:12px;overflow-wrap:anywhere}
    .monthly-channel-panel h3{font-size:14px;margin:0 0 4px}
    .monthly-channel-chart{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:2px;margin:6px 0}
    .monthly-channel-month{text-align:center;font-size:10px}
    .monthly-channel-plot{display:block;width:100%;height:56px;position:relative;border-bottom:1px solid var(--line)}
    .monthly-channel-bar{position:absolute;bottom:0;left:0;width:100%;height:var(--height);background:var(--partial);border-radius:2px}
    .monthly-channel-month.partial,.monthly-channel-partial{color:var(--primary);font-weight:600}
    .monthly-channel-month.partial .monthly-channel-bar{background:repeating-linear-gradient(-45deg,var(--partial) 0 3px,var(--info-bg) 3px 6px)}
    .monthly-channel-month.partial .negative{background:repeating-linear-gradient(-45deg,var(--bad) 0 3px,var(--bad-bg) 3px 6px)}
    .range-comparison{margin-top:14px}
    .bar-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 8px;padding:5px 0;font-size:13px}
    .bar-name,.code{overflow-wrap:anywhere}
    .bar-row .track,.product-metrics{grid-column:1/-1;margin:0}
    .amount,.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
    .stock-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
    .stock-grid>section:only-child{grid-column:1/-1}
    .stock-grid .table-scroll{margin-top:10px}
    [data-action="more-best"],[data-action="more-dead"]{margin-top:10px}
    .dead-table:not(.show-all) tbody tr:nth-child(n+6){display:none}
    table{width:100%;border-collapse:collapse;font-size:14px}
    th{text-align:left;font-weight:500;color:var(--muted);font-size:12px;padding:8px 10px;border-bottom:1px solid var(--line)}
    td{padding:9px 10px;border-bottom:1px solid var(--light)}
    td:first-child,th:first-child{padding-left:0}
    .product-name{overflow-wrap:anywhere;min-width:100px}
    td .cost-note{white-space:normal}
    .monthly{min-width:760px}
    .monthly th,.monthly td{white-space:nowrap}
    .monthly .emphasis{font-weight:700}
    .empty,.stock-loading{padding:18px 0;color:var(--muted);font-size:13px}
    .loading{text-align:center;padding:52px 0;color:var(--muted)}
    .error{max-width:700px;margin:8vh auto}
    .error h2{color:var(--bad-strong)}
    .error button{margin-right:8px}
    .storefront-backdrop{position:fixed;right:0;bottom:0;left:0;z-index:${OVERLAY_Z};display:flex;justify-content:center;align-items:center;padding:14px;background:#14213D80;pointer-events:auto}
    .storefront-dialog{width:min(100%,960px);max-height:100%;overflow:auto;overscroll-behavior:contain;padding:0 24px 24px;overflow-wrap:anywhere;border-radius:16px}
    .storefront-head{position:sticky;top:0;z-index:1;background:white;padding:18px 24px;margin-inline:-24px;border-bottom:1px solid var(--line)}
    .storefront-head h2{font-size:22px}
    .storefront-head>.controls{flex-wrap:nowrap}
    .storefront-head svg{width:18px;height:18px}
    .storefront-head [data-action="close-storefront"]{width:40px;padding:0}
    .storefront-dialog section{margin:12px 0}
    .storefront-dialog h3{font-size:16px;margin:0 0 5px}
    .storefront-dialog p{margin:4px 0}
    .storefront-dialog td,.storefront-dialog th{padding-block:6px}
    .storefront-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .storefront-summary{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:8px 0 16px}
    .storefront-summary section{background:var(--box);border-radius:12px;padding:14px;margin-bottom:0}
    .storefront-summary .storefront-goal{background:#EFF5FF}
    .storefront-summary h3,.payment-box small{color:var(--muted);font-size:13px;font-weight:500}
    .storefront-summary .big{display:block;font-size:30px}
    .payment-box strong,.payment-box small{display:block}
    .storefront-dialog progress{display:block;appearance:none;width:100%;height:6px;overflow:hidden;border:0;border-radius:6px;background:var(--track);margin:8px 0}
    .storefront-dialog progress::-webkit-progress-bar{background:var(--track)}
    .storefront-dialog progress::-webkit-progress-value{background:var(--primary);border-radius:6px}
    .storefront-driver{grid-column:1/-1;color:var(--body);font-size:13px}
    .storefront-items .badge{margin-left:4px}
    .storefront-more{margin-top:8px}
    .storefront-charts section{border:1px solid var(--light);border-radius:12px;padding:12px}
    .storefront-legend{gap:4px 10px}
    .storefront-plot{display:flex;gap:4px;padding-top:6px;font-size:12px}
    .storefront-col{flex:1;min-width:36px;text-align:center;white-space:nowrap}
    .storefront-bars{height:140px;position:relative;display:flex;justify-content:center;gap:3px;background:linear-gradient(to top,var(--line) 1px,transparent 1px)}
    .storefront-bars.signed{background:linear-gradient(to top,transparent calc(50% - 1px),var(--line) calc(50% - 1px),var(--line) 50%,transparent 50%)}
    .storefront-bar-slot{width:40%;max-width:26px;position:relative}
    .storefront-col time{display:block;padding-top:3px}
    .storefront-bar{position:absolute;bottom:0;left:0;width:100%;border-radius:3px 3px 0 0;background:var(--primary)}
    .signed .storefront-bar{bottom:50%}
    .signed .storefront-bar.negative{bottom:auto;top:50%;border-radius:0 0 3px 3px}
    .storefront-bar.prev,.storefront-bar.hour{background:var(--border)}
    .storefront-bar.peak{background:var(--primary)}
    .storefront-bar.negative{background:var(--bad)}
    .storefront-bar.negative.peak{background:var(--bad-strong);outline:1px solid var(--ink)}
    .storefront-bar.partial{background:var(--partial);border:1px dashed var(--primary)}
    .storefront-bar.partial.negative{background:var(--bad-bg);border-color:var(--bad)}
    .storefront-col.peak time{color:var(--primary);font-weight:700}

    @media(width >= 700px){
      .best-table:not(.show-all) tr:nth-child(n+6){display:none}
    }
    @media(700px <= width < 1050px){
      .kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
      .stock-grid{grid-template-columns:1fr}
    }
    @media ${PHONE_QUERY}{
      .phone-only{display:block}
      .desktop-only{display:none}
      .money,.big,.year-summary strong,.goal-stats strong,.storefront-summary strong{white-space:nowrap}
      .money-full{display:none}
      .money-compact{display:inline}
      .screen{padding:14px 16px calc(84px + env(safe-area-inset-bottom, 0px))}
      .wrap{gap:12px}
      .top{gap:8px}
      .top h1{font-size:22px}
      .top .controls{width:100%}
      .top .field{flex:1}
      .top select{min-width:0;max-width:none;width:100%}
      .top [data-action="reload"] svg{display:block;width:18px;height:18px}
      .top [data-action="reload"] span{display:none}
      .controls button,select,.original,.retry,.kpi-retry,input[type=date],.custom-range button,.periods button,.advice-toggle{min-height:44px}
      .card{padding:12px 14px}
      .phone-tabs{position:fixed;left:0;right:0;bottom:0;z-index:2;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:white;border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom, 0px)}
      .phone-tabs button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:68px;border:0;background:none;color:var(--muted);font-size:12px}
      .phone-tabs [aria-selected=true]{color:var(--primary);font-weight:600}
      .phone-tabs :focus-visible,.kpi-chips :focus-visible{outline-offset:-3px}
      .segments{display:flex;flex-wrap:nowrap;background:#E6EBF2;border-radius:12px}
      .segments button{flex:1;min-height:44px;border-radius:10px;font-size:14px;padding:0 4px}
      .kpis{display:flex;flex-direction:column;gap:10px;order:-2}
      .top{order:-3}
      .kpi-chips{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:2px}
      .kpi-chips .kpi{flex:0 0 154px;padding:10px;scroll-snap-align:start}
      .kpi-chips .big{font-size:20px}
      .kpi-chips .kpi-sub,.kpi-chips .change,.kpi-chips .kpi-title{font-size:12px}
      .storefront-kpi{padding:0;background:var(--hero);border:0;border-radius:18px;color:white}
      .storefront-trigger{padding:16px}
      .storefront-trigger .kpi-title,.storefront-trigger .kpi-sub,.storefront-trigger .neutral{color:#E0ECFF}
      .storefront-trigger .good{color:#BBF7D0}
      .storefront-trigger .bad{color:#FED7AA}
      .storefront-trigger .track{background:#4862A0}
      .storefront-trigger .big{font-size:38px}
      .storefront-trigger .fill{background:#FCD34D}
      .storefront-hint{color:white}
      .storefront-kpi .kpi-retry{color:var(--ink)}
      .today-plan{order:-1}
      .advice-head h2{font-size:17px}
      .advice-top{grid-template-columns:1fr;gap:8px}
      .today-task{position:relative;padding:10px 12px 10px 48px;gap:4px}
      .task-number{position:absolute;top:12px;left:12px;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--info-bg);color:var(--info);font-weight:700;font-size:13px}
      .today-task h3{font-size:15px}
      .today-task .advice-figure{font-size:18px}
      .today-task p,.today-task .task-note{font-size:13px;padding-top:2px;border:0}
      .chart-row,.chart-side,.stock-grid{display:contents}
      .campaign-slot .advice-figure{font-size:28px}
      .drop-slot{order:1}
      .go-advice{font-weight:600;color:var(--primary)}
      .chart,.chart-labels{min-width:0;gap:4px}
      .chart{height:134px}
      .chart-labels span{font-size:9px}
      .daily-chart{height:135px}
      .daily-kpis,.daily-kpis.cols-2,.year-summary{grid-template-columns:repeat(2,minmax(0,1fr))}
      .compare-grid{grid-template-columns:repeat(auto-fit,minmax(100px,1fr))}
      .daily-select{width:auto}
      .compare-box .big,.mini-kpi .big{font-size:16px}
      .mini-kpi,.compare-box{padding:9px}
      .periods{gap:4px;background:none;padding:0}
      .periods button,.stock-filters button{flex:0 0 auto;border:1px solid var(--border);background:white;border-radius:999px;font-size:13px;padding:0 9px}
      .periods button[aria-pressed=true],.stock-filters button[aria-pressed=true]{background:var(--primary);border-color:var(--primary);color:white}
      .range-controls{gap:8px}
      .custom-range input{max-width:100%;padding:0 5px}
      .custom-range .field{flex:1 1 110px}
      .stock-filters{display:flex;gap:6px;overflow-x:auto;padding:3px 2px}
      .stock-filters button{min-height:44px;padding:0 12px}
      .stock-filters :focus-visible{outline-offset:-3px}
      .stock-filters:has(~ .table-scroll tr[data-stock-status]:not([hidden]))~.no-filter-results{display:none}
      .card-rows{display:block;min-width:0}
      .card-rows thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
      .card-rows tbody{display:grid;gap:8px}
      .card-rows tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;border:1px solid var(--line);background:white;border-radius:12px;padding:10px 12px}
      .card-rows td,.card-rows th{min-width:0;border:0;padding:0;text-align:left;white-space:normal;overflow-wrap:anywhere}
      .card-rows td:first-child,.card-rows th[scope=row]{grid-column:1/-1;font-size:15px;font-weight:600}
      .card-rows td[data-label]::before{content:attr(data-label);display:block;color:var(--muted);font-size:11px;font-weight:400}
      .card-rows .stock-status{grid-row:1;grid-column:3;justify-self:end}
      .card-rows .product-name{grid-column:1/3}
      .best-table .restock{grid-column:1/-1;color:var(--warn);font-size:13px;font-weight:600}
      .best-table .restock::before{display:inline;margin-right:4px;color:inherit;font-size:inherit}
      .best-table .restock::after{content:" ชิ้น"}
      .best-table .restock-none{display:none}
      .dead-card .mini-kpis,.dead-card .mini-kpi{background:var(--ink);color:white}
      .dead-card .mini-kpis{border-radius:12px;gap:0}
      .dead-card .mini-kpi :is(.kpi-title,.cost-note){color:#C9D2DC}
      .dead-card .mini-kpi:last-child{grid-row:1;grid-column:1/-1}
      .dead-card .mini-kpi:last-child .big{font-size:28px}
      .dead-table td:last-child{grid-row:1;grid-column:3;text-align:right}
      .weekday-table td:first-child{font-weight:600}
      .monthly-card .table-scroll{margin-top:10px}
      .storefront-backdrop{align-items:flex-end;padding:0}
      .storefront-dialog{width:100%;max-height:calc(100% - 56px);border-radius:22px 22px 0 0;padding:0 16px calc(20px + env(safe-area-inset-bottom, 0px))}
      .storefront-head{padding:24px 16px 10px;margin-inline:-16px;flex-wrap:nowrap}
      .storefront-head::before{content:"";position:absolute;top:8px;left:calc(50% - 20px);width:40px;height:5px;background:var(--border);border-radius:3px}
      .storefront-head h2{font-size:20px}
      .storefront-head .muted{font-size:12px}
      .storefront-head .controls button{width:44px;min-width:44px;height:44px;padding:0;border-radius:12px}
      .storefront-head [data-action="refresh-storefront"] span{display:none}
      .storefront-summary{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .storefront-summary section,.storefront-summary .payment-box{padding:10px;margin-top:0}
      .storefront-summary .storefront-goal{grid-column:1/-1;padding:14px}
      .storefront-summary .storefront-bills h3,.storefront-summary .payment-box>span{font-size:12px;color:var(--muted)}
      .storefront-summary .storefront-bills .big,.storefront-summary .payment-box strong{font-size:18px}
      .storefront-summary .payment-box .money-compact{font-size:14px}
      .storefront-summary .storefront-payment,.storefront-summary .storefront-payment>.storefront-pair{display:contents}
      .storefront-payment h3{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
      .storefront-payment p{grid-column:1/-1}
      .storefront-summary .payment-box{background:var(--box);border-radius:12px}
      .storefront-items td:nth-child(2),.storefront-items td:nth-child(3){font-size:13px}
      .storefront-items .badge{display:block;margin:2px 0 0}
      .storefront-charts{grid-template-columns:1fr;gap:0}
      .storefront-bars{height:100px}
      .storefront-dialog .storefront-more{width:100%;color:var(--primary);border-color:var(--line)}
    }
  `;
    screen=document.createElement('section'); screen.className='screen'; screen.setAttribute('aria-label','รายงานยอดขายใหม่');
    reopen=document.createElement('button'); reopen.className='float'; reopen.textContent='รายงานใหม่'; reopen.hidden=true;
    storefront=document.createElement('div'); storefront.className='storefront-backdrop'; storefront.hidden=true;
    dialog=document.createElement('div'); dialog.className='card storefront-dialog';
    dialog.setAttribute('role','dialog'); dialog.setAttribute('aria-modal','true'); dialog.setAttribute('aria-labelledby','storefront-title');
    dialogHead=document.createElement('header'); dialogHead.className='storefront-head';
    dialogHead.innerHTML=`<div><h2 id="storefront-title">หน้าร้านวันนี้</h2><div class="muted" id="storefront-meta"></div></div><div class="controls"><button type="button" class="original" data-action="refresh-storefront" aria-label="รีเฟรช">${icon('reload')}<span>รีเฟรช</span></button><button type="button" class="original" data-action="close-storefront" aria-label="ปิดหน้าร้าน">${icon('close')}</button></div>`;
    dialogBody=document.createElement('div');
    dialog.append(dialogHead,dialogBody);
    dialog.setAttribute('tabindex','0');
    storefront.append(dialog);
    chartLabel=document.createElement('div');
    chartLabel.className='chart-label';
    chartLabel.hidden=true;
    chartLabel.setAttribute('aria-hidden','true');
    shadow.append(style,screen,reopen,storefront,chartLabel);
  }
  let currentTop=-1, observedMenu=null, opened=false;
  function applyOffset(top) {
    const safeTop=Number.isFinite(top) && top>0 ? top : 0;
    if(safeTop===currentTop) return;
    currentTop=safeTop;
    const px=`${safeTop}px`;
    host.style.cssText=`all:initial!important;position:fixed!important;top:${px}!important;right:0!important;bottom:0!important;left:0!important;z-index:${OVERLAY_Z}!important;pointer-events:none!important;`;
    screen.style.setProperty('top',px);
    storefront.style.setProperty('top',px);
  }
  function menuTop(menu) {
    if(!menu || typeof menu.getBoundingClientRect!=='function') return 0;
    const rect=menu.getBoundingClientRect();
    if(!rect) return 0;
    const height=Number.isFinite(rect.height) ? rect.height : (Number.isFinite(rect.bottom) && Number.isFinite(rect.top) ? rect.bottom-rect.top : 0);
    if(height<=0 || !Number.isFinite(rect.bottom) || rect.bottom<=0) return 0;
    return rect.bottom;
  }
  const ResizeObs=typeof win.ResizeObserver==='function' ? win.ResizeObserver : (typeof ResizeObserver==='function' ? ResizeObserver : null);
  const MutationObs=typeof win.MutationObserver==='function' ? win.MutationObserver : (typeof MutationObserver==='function' ? MutationObserver : null);
  const resizeObserver=!headless && ResizeObs ? new ResizeObs(()=>syncMenuOffset()) : null;
  function syncMenuOffset() {
    const menu=document.getElementById(MENU_ID);
    if(menu!==observedMenu) {
      if(resizeObserver && observedMenu && typeof resizeObserver.unobserve==='function') resizeObserver.unobserve(observedMenu);
      observedMenu=menu || null;
      if(resizeObserver && observedMenu && typeof resizeObserver.observe==='function') resizeObserver.observe(observedMenu);
    }
    if(opened) applyOffset(menuTop(observedMenu));
  }
  const gqlClient=S.createGraphQLClient({fetchFn:(u,o)=>headless && win.BolsoNativeFetch ? win.BolsoNativeFetch(u,o) : fetch(u,o),origin:location.origin});
  const storefrontCache=new Map();
  let storefrontRequest=null, storefrontData=null, storefrontItemsOpen=false;
  let saved=[],savedScroll={x:0,y:0},version=0,controller=null,warehouses=[];
  let stockVersion=0,stockController=null,stockLoad,stockState={status:'idle',data:null,error:null};
  let dailyBaseVersion=0,dailyBaseController=null,dailyBaseLoad=null,dailyViewVersion=0,dailyViewController=null,dailyViewLoad;
  let warmDaily=null;
  const dailyCache=new Map();
  let selectedDailyMonth='',userSelectedDailyMonth=false;
  let dailyBase={status:'idle',today:null,prevMonth:null,currentKey:'',prevKey:'',dateISO:'',error:null};
  let dailyView={status:'idle',key:'',data:null,error:null};
  const monthlyChannelCache=new Map();
  let monthlyChannels=null, monthlyChannelActive=0;
  let lastReport=null;
  const periods={today:'วันนี้',week:'สัปดาห์นี้',month:'เดือนนี้',year:'ปีนี้',all:'ทั้งหมด'};
  const initial=new URL(location.href);
  let warehouse=initial.searchParams.get('stock_id') || initial.searchParams.get('stock') || '', period='year';
  let customRange=null, draftStart='', draftEnd='', rangeError='';

  function storefrontTitle(iso,date) {
    return iso===R.bangkokTodayISO(date) ? 'หน้าร้านวันนี้' : 'หน้าร้าน '+shortDate(iso);
  }
  function shortDate(iso) {
    const {day,month}=R.parseISODate(iso);
    return day+' '+R.MONTHS[month-1];
  }
  function chartButton(cls,label,body='',styles='') {
    return `<button type="button" class="chart-hit ${cls}" aria-label="${e(label)}" title="${e(label)}"${styles ? ` style="${styles}"` : ''}>${body}</button>`;
  }
  let labeledBar=null;
  function hideChartLabel() {
    const wasVisible=!chartLabel.hidden;
    labeledBar=null;
    chartLabel.hidden=true;
    return wasVisible;
  }
  function showChartLabel(ev) {
    const bar=ev.target.closest?.('.chart-hit');
    if(!bar) { hideChartLabel(); return; }
    labeledBar=bar;
    chartLabel.textContent=bar.getAttribute('aria-label');
    chartLabel.hidden=false;
    positionChartLabel();
  }
  function positionChartLabel() {
    if(!labeledBar) return;
    const bar=labeledBar.querySelector('.storefront-bar, .daily-bar, .monthly-channel-bar') || labeledBar;
    const rect=bar.getBoundingClientRect();
    const half=chartLabel.offsetWidth/2;
    const x=Math.max(half+8,Math.min(win.innerWidth-half-8,(rect.left+rect.right)/2));
    chartLabel.style.setProperty('left',x+'px');
    chartLabel.style.setProperty('top',Math.max(chartLabel.offsetHeight+8,rect.top-6)+'px');
  }


  function syncViews() {
    const mobile=Boolean(phone?.matches);
    const subview=tab==='sales' ? `sales-${salesView}` : tab==='stock' ? `stock-${stockView}` : '';
    for(const panel of screen.querySelectorAll('[data-view]')) {
      panel.hidden=mobile && panel.dataset.view!==tab && panel.dataset.view!==subview;
    }
    for(const button of screen.querySelectorAll('[data-tab]')) {
      const selected=button.dataset.tab===tab;
      button.setAttribute('aria-selected',String(selected));
      button.tabIndex=selected ? 0 : -1;
    }
    for(const button of screen.querySelectorAll('[data-sales-view], [data-stock-view], [data-stock-filter]')) {
      const {salesView:sales,stockView:stock,stockFilter:filter}=button.dataset;
      button.setAttribute('aria-pressed',String(sales===salesView || stock===stockView || filter===stockFilter));
    }
    const heading=screen.querySelector('.phone-heading');
    if(heading && heading.textContent!==tabs[tab]) heading.textContent=tabs[tab];
    for(const row of screen.querySelectorAll('[data-stock-status]')) {
      row.hidden=mobile && !!stockFilter && row.dataset.stockStatus!==stockFilter;
    }
  }
  phone?.addEventListener('change',syncViews);

  function switchTab(next,focus=false) {
    tab=next;
    syncViews();
    screen.scrollTop=0;
    if(focus) screen.querySelector(`[data-tab="${tab}"]`)?.focus({preventScroll:true});
  }
  function tabBar() {
    return `<nav class="phone-tabs phone-only" role="tablist" aria-label="ส่วนของรายงาน">${Object.entries(tabs).map(([id,label])=>
      `<button type="button" role="tab" data-tab="${id}" aria-selected="${id===tab}" tabindex="${id===tab?0:-1}">${icon(id)}${label}</button>`).join('')}</nav>`;
  }
  function segments(key,active,choices) {
    return `<div class="segments phone-only" role="group" aria-label="${key==='sales'?'มุมมองยอดขาย':'มุมมองสินค้า'}">${choices.map(([id,label])=>
      `<button type="button" data-${key}-view="${id}" aria-pressed="${id===active}">${label}</button>`).join('')}</div>`;
  }

  function readScroll() {
    const x=Number.isFinite(win.scrollX) ? win.scrollX : (Number.isFinite(win.pageXOffset) ? win.pageXOffset : (document.documentElement?.scrollLeft || 0));
    const y=Number.isFinite(win.scrollY) ? win.scrollY : (Number.isFinite(win.pageYOffset) ? win.pageYOffset : (document.documentElement?.scrollTop || 0));
    return {x,y};
  }
  function open() {
    if(opened) return; opened=true;
    savedScroll=readScroll();
    if(typeof win.scrollTo==='function') win.scrollTo(0,0);
    saved=[document.documentElement,document.body].filter(Boolean).map(el=>({el,value:el.style.getPropertyValue('overflow'),priority:el.style.getPropertyPriority('overflow')}));
    saved.forEach(({el})=>el.style.setProperty('overflow','hidden','important'));
    syncMenuOffset();
    screen.hidden=false; reopen.hidden=true;
  }
  function close() {
    if(!opened) return; opened=false;
    closeStorefront();
    hideChartLabel();
    saved.forEach(({el,value,priority})=>value ? el.style.setProperty('overflow',value,priority) : el.style.removeProperty('overflow'));
    screen.hidden=true;reopen.hidden=false;
    if(typeof win.scrollTo==='function') win.scrollTo(savedScroll.x,savedScroll.y);
    reopen.focus({preventScroll:true});
  }
  function showRangeError(msg) {
    rangeError=msg;
    const el=screen.querySelector('#range-error');
    if(el) { el.textContent=msg; el.hidden=!msg; }
    else if(lastReport) render(lastReport);
  }
  function applyCustomRange() {
    const startInput=screen.querySelector('#custom-start');
    const endInput=screen.querySelector('#custom-end');
    const startVal=startInput ? startInput.value : draftStart;
    const endVal=endInput ? endInput.value : draftEnd;
    draftStart=startVal; draftEnd=endVal;
    const check=R.validateDateRange(startVal,endVal,new Date());
    if(!check.ok) { showRangeError(check.error); return; }
    rangeError='';
    customRange={start:check.start,end:check.end,days:check.days};
    load();
  }
  function wirePage() {
    applyOffset(0);
    document.documentElement.append(host);
    if(typeof win.addEventListener==='function') win.addEventListener('resize',syncMenuOffset);
    if(MutationObs && document.documentElement) {
      new MutationObs(()=>syncMenuOffset()).observe(document.documentElement,{childList:true,subtree:true});
    }
    wireControls();
  }
  function wireControls() {
    for(const surface of [screen,storefront]) {
      surface.addEventListener('focusin',showChartLabel);
      surface.addEventListener('scroll',positionChartLabel,true);
    }

    reopen.addEventListener('click',()=>{open();screen.querySelector('button')?.focus();});
    screen.addEventListener('click',ev=>{
      showChartLabel(ev);
      const button=ev.target.closest('button'); if(!button) return;
      const {tab:next,salesView:sales,stockView:stock,stockFilter:filter}=button.dataset;
      if(next) switchTab(next);
      if(sales || stock || filter!==undefined) {
        if(sales) salesView=sales;
        if(stock) stockView=stock;
        if(filter!==undefined) stockFilter=filter;
        syncViews();
      }
      if(button.dataset.action==='go-advice') switchTab('advice',true);
      if(button.dataset.action==='more-best' || button.dataset.action==='more-dead') {
        const table=button.dataset.action==='more-best'?'best':'dead';
        const expanded=showAllStock[table]=!showAllStock[table];
        const total=table==='best'?20:stockState.data.deadStock.items.length;
        screen.querySelector('#'+table+'-table')?.classList.toggle('show-all',expanded);
        button.setAttribute('aria-expanded',String(expanded));
        button.textContent=expanded?'ดู 5 อันดับแรก':`ดูทั้ง ${total} อันดับ`;
      }
      if(button.dataset.action==='reload') load(true);
      if(button.dataset.advice) {
        const id=button.dataset.advice;
        const panel=screen.querySelector('#advice-'+id);
        if(panel) {
          panel.hidden=!panel.hidden;
          if(panel.hidden) adviceOpen.delete(id); else adviceOpen.add(id);
          button.setAttribute('aria-expanded',String(!panel.hidden));
        }
      }
      if(button.dataset.action==='close') close();
      if(button.dataset.action==='retry') load();
      if(button.dataset.action==='retry-stock') loadStock();
      if(button.dataset.action==='retry-daily') retryDaily();
      if(button.dataset.action==='open-storefront') openStorefront();
      if(button.dataset.action==='retry-monthly-channels' && lastReport && monthlyChannels?.status==='error') {
        monthlyChannels=null;
        prepareMonthlyChannels(lastReport.date);
        updateMonthlyChannelsUI();
        pumpMonthlyChannels();
      }
      if(button.dataset.action==='custom-range') applyCustomRange();
      if(button.dataset.action==='clear-range' || button.dataset.period && (customRange || button.dataset.period!==period)) {
        if(button.dataset.action==='clear-range') draftStart=draftEnd='';
        customRange=null; rangeError=''; period=button.dataset.period || period; load();
      }
    });
    function onDateInput(ev) {
      if(ev.target.id==='custom-start') { draftStart=ev.target.value; if(rangeError) showRangeError(''); }
      if(ev.target.id==='custom-end') { draftEnd=ev.target.value; if(rangeError) showRangeError(''); }
    }
    screen.addEventListener('input',onDateInput);
    screen.addEventListener('change',ev=>{
      onDateInput(ev);
      if(ev.target.id==='warehouse'){
        warehouse=ev.target.value;
        monthlyChannels?.controller?.abort();
        monthlyChannels=null;
        resetDaily();
        load();
      }
      if(ev.target.id==='daily-month'){selectDailyMonth(ev.target.value);}
    });
    screen.addEventListener('keydown',ev=>{
      if(ev.key==='Escape' && storefront.hidden && !hideChartLabel()) close();
      if(!ev.target.dataset?.tab) return;
      const ids=Object.keys(tabs), index=ids.indexOf(tab);
      const next={ArrowLeft:ids.at(index-1),ArrowRight:ids[(index+1)%ids.length],Home:ids[0],End:ids.at(-1)}[ev.key];
      if(next) {
        ev.preventDefault();
        switchTab(next,true);
      }
    });
    function storefrontEscape(ev) {
      if(ev.key==='Escape' && !storefront.hidden) {
        ev.preventDefault();
        ev.stopPropagation();
        if(!hideChartLabel()) closeStorefront();
      }
    }
    if(typeof win.addEventListener==='function') win.addEventListener('keydown',storefrontEscape,true);
    storefront.addEventListener('click',ev=>{
      showChartLabel(ev);
      if(ev.target===storefront) {
        closeStorefront();
        return;
      }
      const action=ev.target.closest('button')?.dataset.action;
      if(action==='close-storefront') closeStorefront();
      if(action==='more-storefront-items') {
        const more=dialogBody.querySelector('#storefront-extra-items');
        if(more) {
          storefrontItemsOpen=more.hidden;
          more.hidden=!storefrontItemsOpen;
          const button=ev.target.closest('button');
          button.setAttribute('aria-expanded',String(storefrontItemsOpen));
          button.textContent=storefrontItemsOpen?'ดูน้อยลง':`ดูทั้งหมด (${storefrontData.details.items.length})`;
        }
      }
      if(action==='refresh-storefront' || action==='retry-storefront') {
        if(action==='retry-storefront') dialogHead.querySelector('[data-action="refresh-storefront"]')?.focus();
        loadStorefront(true);
      }
    });
    storefront.addEventListener('keydown',ev=>{
      storefrontEscape(ev);
      if(ev.key==='Tab') {
        const tabbable=dialog.querySelectorAll('button, [tabindex="0"]');
        const first=dialog, last=tabbable[tabbable.length-1];
        if(ev.shiftKey ? ev.target===first : ev.target===last) {
          ev.preventDefault();
          (ev.shiftKey ? last : first).focus();
        }
      }
    });
  }

  function openStorefront() {
    if(!storefront.hidden) return;
    storefront.hidden=false;
    screen.inert=true;
    dialog.scrollTop=0;
    storefrontItemsOpen=false;
    loadStorefront();
    dialogHead.querySelector('[data-action="close-storefront"]')?.focus();
  }
  function closeStorefront() {
    if(storefront.hidden) return;
    hideChartLabel();
    storefront.hidden=true;
    screen.inert=false;
    storefrontRequest?.abort();
    storefrontRequest=null;
    storefrontData=null;
    if(opened) {
      const trigger=screen.querySelector('[data-action="open-storefront"]');
      const focusTarget=phone?.matches && tab!=='today' ? screen.querySelector(`[data-tab="${tab}"]`) : trigger;
      focusTarget?.focus({preventScroll:true});
    }
  }
  async function loadStorefront(refresh=false) {
    const wh=warehouse, now=new Date(), dates=R.storefrontWindow(now,customRange?.end);
    const key=dailyCacheKey(wh,dates.today), cached=storefrontCache.get(key);
    const title=dialogHead.querySelector('#storefront-title');
    if(title) title.textContent=storefrontTitle(dates.today,now);
    hideChartLabel();
    storefrontRequest?.abort();
    storefrontRequest=null;
    if(!refresh && cached && now-cached.at<5*60e3 && storefrontClosed(dates.today,cached.at)===storefrontClosed(dates.today,now)) {
      storefrontData=cached;
      renderStorefront();
      return;
    }
    const request=new AbortController();
    storefrontRequest=request;
    storefrontData=null;
    storefrontCache.delete(key);
    const meta=dialogHead.querySelector('#storefront-meta');
    if(meta) meta.textContent='';
    dialogBody.innerHTML='<p class="loading" role="status">กำลังโหลดรายละเอียดหน้าร้าน…</p>';
    try {
      const details=await fetchStorefront(dates,wh,request.signal);
      if(request!==storefrontRequest || wh!==warehouse) return;
      if(!customRange && R.bangkokTodayISO()!==dates.today) {
        loadStorefront();
        return;
      }
      storefrontData={at:now,details};
      storefrontCache.set(key,storefrontData);
      renderStorefront();
    } catch(err) {
      if(request!==storefrontRequest || wh!==warehouse) return;
      request.abort();
      dialogBody.innerHTML=`<div role="alert"><p class="bad">โหลดรายละเอียดหน้าร้านไม่สำเร็จ</p><p>${e(err.message)}</p></div><button type="button" class="retry" data-action="retry-storefront">ลองใหม่</button>`;
    } finally {
      if(request===storefrontRequest) storefrontRequest=null;
    }
  }
  const storefrontClosed=(iso,at)=>iso<R.bangkokTodayISO(at) || R.dayClosed(at);
  async function fetchStorefront(dates,wh,signal) {
    const orders=await gqlClient.fetchAllPages(S.STOREFRONT_QUERY,{s:dates.start,e:dates.end},'orderList',signal);
    const detail=R.storefrontDetails(orders,dates,wh);
    if(headless && detail.current.sales>0) {
      const startOfDay=Date.parse(dates.today+'T00:00:00+07:00');
      const dayOrders=orders.filter(order=>Date.parse(order.createdAt)>=startOfDay);
      const {hours}=R.storefrontDetails(dayOrders,dates,wh);
      let bestSales=0;
      for(let start=hours.length-3; start>=0; start--) {
        const sales=R.sum(hours.slice(start,start+3).map(hour=>hour.sales));
        if(sales>bestSales) {
          bestSales=sales;
          detail.busyHours={start,end:start+3,share:sales/detail.current.sales*100};
        }
      }
    }
    return detail;
  }
  function storefrontLastYear(date) {
    const year=R.bangkokDate(lastReport.date).year;
    return date.year===year ? lastReport.previous.rows['ขายหน้าร้าน'][date.month-1] : null;
  }
  const dayLabel=closed=>closed?'ปิดยอดแล้ว':'ยังไม่จบวัน';
  const dayBadge=(closed,suffix='')=>`<span class="badge ${closed?'badge-ok':'badge-partial'}">${dayLabel(closed)}${suffix}</span>`;
  function moneyValue(value,digits=2) {
    if(value==null) return '-';
    const full=e(R.money(value,digits)), magnitude=Math.abs(value);
    if(magnitude<1000) return full;
    const compact=magnitude>=1e6 ? (value/1e6).toFixed(2)+' ล้าน' : R.compactSales(value);
    return `<span class="money" title="${e(R.money(value))}"><span class="money-full">${full}</span><span class="money-compact">฿${e(compact)}</span></span>`;
  }
  function popupTarget(details,wh) {
    const date=R.parseISODate(details.today);
    const daily=dailyCache.get(dailyCacheKey(wh,R.monthKey(date.year,date.month))) || dailyBase.currentMonth;
    return R.storefrontTarget(details,storefrontLastYear(date),daily);
  }
  function storefrontGoal(sales,{target,basis}) {
    return {target,basis,gap:sales-target,progress:target>0 ? Math.max(0,Math.min(100,sales/target*100)) : 0};
  }
  function renderStorefront() {
    if(!storefrontData) return;
    const {at,details}=storefrontData;
    const {today,current,previous,driver,items,payments,chart,hours,topHours}=details;
    const isToday=today===R.bangkokTodayISO();
    const closed=!isToday || R.dayClosed(at);
    const dayText=isToday?'วันนี้':shortDate(today);
    const {target,basis,gap:salesGap,progress}=storefrontGoal(current.sales,popupTarget(details,warehouse));
    const gap=-salesGap;
    const targetStatus=gap>0 ? (closed?'ขาดเป้า ':'เหลืออีก ')+moneyValue(gap)
      : gap<0 ? (closed?'ถึงเป้าแล้ว · ':'')+'เกินเป้า '+moneyValue(-gap)
      : target>0 || closed ? 'ถึงเป้าแล้ว' : 'ฐานเฉลี่ยไม่เป็นบวก';
    const num=value=>value===null ? '-' : e(value.toLocaleString('th-TH'));
    const hourLabel=hour=>String(hour).padStart(2,'0')+':00 น.';
    const atTime=timeFormat.format(at);
    const peak=new Set(topHours.map(h=>h.hour));
    const firstHour=hours.findIndex(h=>h.bills);
    const visibleHours=firstHour<0 ? [] : hours.slice(firstHour,hours.findLastIndex(h=>h.bills)+1);
    const plot=(label,columns)=>{
      const amounts=columns.flatMap(c=>c.bars.map(b=>b.sales));
      const max=Math.max(1,...amounts.map(Math.abs)), signed=amounts.some(x=>x<0);
      return `<div class="chart-scroll" tabindex="0" role="region" aria-label="${e(label)}"><div class="storefront-plot">${columns.map(c=>
        `<div class="storefront-col ${c.peak?'peak':''}"><div class="storefront-bars ${signed?'signed':''}">
          ${c.bars.map(b=>chartButton('storefront-bar-slot',b.tooltip,
            `<span class="storefront-bar ${b.cls} ${b.sales<0?'negative':''}" style="height:${Math.abs(b.sales)/max*(signed?50:100)}%"></span>`)).join('')}
          </div><time>${e(c.label)}</time></div>`).join('')}</div></div>`;
    };
    const weekChart=plot('ยอดขาย 7 วันเทียบสัปดาห์ก่อน',chart.map(d=>{
      const day=R.parseISODate(d.day);
      const isEnd=d.day===today;
      return {label:day.day+' '+R.MONTHS[day.month-1],bars:[
        {sales:d.sales,cls:isEnd && !closed?'partial':'',tooltip:R.formatThaiDate(d.day)+' · '+R.money(d.sales)+' · '+d.bills+' บิล'+(isEnd?' · '+dayLabel(closed):'')},
        {sales:d.previousSales,cls:'prev',tooltip:R.formatThaiDate(d.previousDay)+' · '+R.money(d.previousSales)+' · '+d.previousBills+' บิล'},
      ]};
    }));
    const hourChart=visibleHours.length ? plot('ยอดขายสะสมแยกตามชั่วโมง',visibleHours.map(h=>{
      const isPeak=peak.has(h.hour);
      return {label:hourLabel(h.hour).slice(0,5),peak:isPeak,bars:[
        {sales:h.sales,cls:isPeak?'peak':'hour',tooltip:hourLabel(h.hour)+' · '+R.money(h.sales)+' · '+h.bills+' บิล'+(isPeak?' · ขายดี':'')},
      ]};
    })) : '';
    const itemRows=entries=>entries.map(item=>
      `<tr><td>${e(item.name)}${item.code?`<div class="code">${e(item.code)}</div>`:''}</td><td class="num">${num(item.quantity)}</td><td class="num">${num(item.available)}${item.refill?' <span class="badge badge-watch">เติมหน้าร้าน</span>':''}</td></tr>`).join('');
    const extraItems=items.length>6
      ? `<tbody id="storefront-extra-items"${storefrontItemsOpen?'':' hidden'}>${itemRows(items.slice(6))}</tbody>` : '';
    const [cash,transfer,unknown]=payments;
    const whName=warehouse ? warehouses.find(w=>w.id===warehouse)?.name || ('คลังที่เลือก ('+warehouse+')') : 'ทุกคลัง';
    const meta=dialogHead.querySelector('#storefront-meta');
    const stamp=`${whName} · ข้อมูล ณ ${atTime} · ${dayLabel(closed)}${closed?'':' (ตัด 20:30)'}`;
    if(meta) meta.textContent=stamp;
    const paymentCells=[cash,transfer].map(p=>
      `<div class="payment-box"><span>${e(p.name)}</span><strong>${moneyValue(p.sales)}</strong><small>${num(p.bills)} บิล</small></div>`).join('');
    hideChartLabel();
    dialogBody.innerHTML=`
      ${current.bills?'':`<p>${dayText}ยังไม่มีบิลหน้าร้าน</p>`}
      <div class="storefront-pair storefront-summary"><section class="storefront-goal"><h3>เป้า${isToday?'':' '}${dayText}</h3><p>ขายแล้ว <strong class="big">${moneyValue(current.sales)}</strong> · เป้า ${moneyValue(target)}</p>
        <progress aria-label="ความคืบหน้าเป้า${isToday?'':' '}${dayText}" max="100" value="${progress}"></progress>
        <p>${targetStatus} · ${e(basis)}</p></section>
      <section class="storefront-bills"><h3>จำนวนบิลและยอดเฉลี่ยต่อบิล</h3>
        <p><strong class="big">${num(current.bills)} บิล</strong><span>เฉลี่ย <strong>${moneyValue(current.average)}</strong></span></p></section>
      <section class="storefront-payment"><h3>ช่องทางชำระเงิน</h3><div class="storefront-pair">${paymentCells}</div>
        ${unknown.bills ? `<p>ไม่ระบุ · ${moneyValue(unknown.sales)} · ${num(unknown.bills)} บิล</p>` : ''}</section>
      <div class="storefront-driver">วันเดียวกันสัปดาห์ก่อน ${num(previous.bills)} บิล · เฉลี่ย ${moneyValue(previous.average)}<br>${e(driver)}</div></div>
      <section><h3>ของที่ขาย${isToday?'':' '}${dayText}</h3>${items.length ? `<div class="table-scroll"><table class="storefront-items"><thead><tr>
        <th scope="col">สินค้า / รหัส</th><th scope="col" class="num">ขาย (ชิ้น)</th><th scope="col" class="num">คงเหลือ</th>
        </tr></thead><tbody>${itemRows(items.slice(0,6))}</tbody>${extraItems}</table></div>
        ${extraItems ? `<button type="button" class="kpi-retry storefront-more" data-action="more-storefront-items" aria-controls="storefront-extra-items" aria-expanded="${storefrontItemsOpen}">${storefrontItemsOpen?'ดูน้อยลง':`ดูทั้งหมด (${items.length})`}</button>` : ''}`
        : `<p>${dayText}ยังไม่มีรายการสินค้าที่ขาย</p>`}</section>
      <div class="storefront-pair storefront-charts"><section><h3>กราฟ 7 วันล่าสุด</h3><div class="legend storefront-legend"><span><i class="dot"></i>7 วันล่าสุด</span>
        <span><i class="dot prev"></i>วันเดียวกันสัปดาห์ก่อน</span><span><i class="dot${closed?'':' partial'}"></i>${dayText} · ${dayLabel(closed)}</span></div>${weekChart}</section>
      <section><h3>ช่วงเวลาที่ขายดี</h3><p>ยอดสะสม 28 วันตามเวลาไทย</p>
        <p>${topHours.length ? 'แนะนำให้จัดพนักงานเพิ่มช่วง '+e(topHours.map(h=>hourLabel(h.hour)).join(', ')) : 'ยังไม่มีบิลหน้าร้านในช่วง 28 วันนี้'}</p>
        ${hourChart}</section></div>`;

  }

  function warehouseOptions() {
    const opts=[{id:'',name:'ทุกคลัง'},...warehouses.filter(w=>w.id!=='')];
    if(warehouse && !opts.some(w=>w.id===warehouse)) opts.push({id:warehouse,name:'คลังที่เลือก ('+warehouse+')'});
    return opts;
  }
  function header(date) {
    const opts=warehouseOptions();
    const day=new Intl.DateTimeFormat('th-TH',{timeZone:'Asia/Bangkok',weekday:'short',day:'numeric',month:'short',year:'numeric'}).format(date);
    return `<header class="top"><div><div class="muted">BOLSO · ข้อมูลจาก Shipnity · อัปเดต ${e(timeFormat.format(date))} น.</div><h1 class="desktop-only">วันนี้ร้านไปได้ดีแค่ไหน</h1><h1 class="phone-heading phone-only">${tabs[tab]}</h1><div class="muted">${e(day)}</div></div>
      <div class="controls"><label class="field">คลังสินค้า<select id="warehouse" aria-label="เลือกคลังสินค้า">${opts.map(w=>`<option value="${e(w.id)}" ${w.id===warehouse?'selected':''}>${e(w.name)}</option>`).join('')}</select></label>
      <button type="button" data-action="reload" aria-label="โหลดใหม่">${icon('reload')}<span>โหลดใหม่</span></button><button class="original" data-action="close">ดูหน้าเดิม</button></div></header>`;
  }
  function rangeControls(date) {
    const todayISO=R.bangkokTodayISO(date);
    return `<div class="range-controls"><div class="periods" role="group" aria-label="ช่วงเวลา">${Object.entries(periods).map(([k,v])=>
      `<button type="button" data-period="${k}" aria-pressed="${!customRange && k===period}">${v}</button>`).join('')}</div>
      <div class="custom-range"><label class="field">ตั้งแต่<input type="date" id="custom-start" value="${e(draftStart)}" max="${e(todayISO)}" aria-label="วันเริ่มต้น"></label><label class="field">ถึง<input type="date" id="custom-end" value="${e(draftEnd)}" max="${e(todayISO)}" aria-label="วันสิ้นสุด"></label><button type="button" data-action="custom-range" aria-pressed="${Boolean(customRange)}">ดูช่วงนี้</button>${customRange?'<button type="button" data-action="clear-range">ล้างช่วงวันที่</button>':''}</div></div>
      <div class="range-error" id="range-error" role="alert" ${rangeError?'':'hidden'}>${e(rangeError)}</div>`;
  }
  function change(n,points=false) {return `<div class="change ${n===null?'neutral':n>=0?'good':'bad'}">${n===null?'-':(n>=0?'▲ ':'▼ ')+e(points ? Math.abs(n).toFixed(1)+' จุด' : R.percent(Math.abs(n)))}${n===null?' ไม่มีฐานเปรียบเทียบ':' จากปีก่อน'}</div>`;}
  function periodChange(n) {return n===null ? '<div class="change neutral">-</div>' : `<div class="change ${n>=0?'good':'bad'}">${n>=0?'▲ ':'▼ '}${e(R.percent(Math.abs(n)))} จากช่วงก่อนหน้า</div>`;}
  function card(title,body,sub='',cls='',view='') {return `<section class="card ${cls}"${view?` data-view="${view}"`: ''}><h2>${e(title)}</h2>${sub?`<p class="sub">${e(sub)}</p>`:''}${body}</section>`;}
  function bars(items,category=false) {
    if(!items.length) return '<p class="empty">ไม่มีข้อมูลในช่วงที่เลือก</p>';
    const grouped=breakdownGroups(items), max=Math.max(...grouped.map(x=>Math.abs(x.value)),1);
    return `<div class="bars">${grouped.map(x=>`<div class="bar-row"><span class="bar-name">${e(x.name)}</span><span class="amount">${e(R.money(x.value))} <small class="muted">${e(R.percent(x.share))}</small></span><div class="track"><div class="fill ${x.name===(category?'ไม่ระบุหมวด':'ไม่ระบุ')?'amber':''}" style="width:${Math.min(100,Math.abs(x.value)/max*100)}%"></div></div></div>`).join('')}</div>`;
  }
  function rangeLabelOf(activeRange, activePeriod) {
    return activeRange ? R.formatThaiRange(activeRange.start, activeRange.end) : periods[activePeriod];
  }
  const adviceOpen=new Set();
  const adviceMoney=value=>value===null ? '-' : e(R.money(value,0));
  function adviceData(report) {
    const stockData=stockState.status==='ready' ? stockState.data : null;
    const {prevMonth,currentMonth}=dailyBase;
    const tips=R.advice(report.current,report.previous,report.pdata,report.date,stockData,{prevMonth,currentMonth},monthlyChannels,stockState.status);
    const plan=R.todayPlan(tips,stockState.status);
    const target=tips.find(t=>t.id==='monthly-target');
    const campaign=tips.find(t=>t.id==='campaign');
    const drop=tips.find(t=>t.id==='channel-drop');
    const groups=[['bad','ต้องแก้','badge-urgent'],['good','ทำได้ดี','badge-ok'],['todo','ข้อมูลต้องเติม','badge-watch']]
      .map(([kind,label,cls])=>({kind,label,cls,items:tips.filter(t=>t!==target && t!==campaign && t!==drop && t.kind===kind)}));
    return {stockData,plan,target,campaign,drop,groups};
  }
  function adviceSections(report) {
    const {stockData,plan,target,campaign,drop,groups}=adviceData(report);
    const date=R.bangkokTodayISO(report.date);
    const today=`<div class="advice-head"><h2>ต้องทำวันนี้</h2><time datetime="${e(date)}">${e(R.formatThaiDate(date))}${stockData?' · สต็อกรวมทุกคลัง':''}</time></div>
      ${plan.stockNote ? `<p class="today-stock-note" role="status">${e(plan.stockNote)}</p>` : ''}
      ${plan.items.length ? `<div class="advice-top">${plan.items.map((t,i)=>`<section class="card today-task ${e(t.tone)}">
        <span class="task-number phone-only" aria-hidden="true">${i+1}</span><span class="task-kind">${e(t.label)}</span>
        <strong class="advice-figure">${e(t.headline)}</strong><h3>${e(t.title)}</h3>
        ${t.sku ? `<div class="code">${e(t.sku)}</div>` : ''}
        <p>${e(t.fact || t.detail)}</p><p class="task-note">${e(t.note || t.action)}</p></section>`).join('')}</div>`
        : '<p class="muted">ยังไม่มีรายการที่ต้องทำวันนี้</p>'}`;
    const toggle=(id,label,cls)=>`<button type="button" class="advice-toggle ${cls}" data-advice="${id}" aria-controls="advice-${id}" aria-expanded="${adviceOpen.has(id)}">${e(label)}</button>`;
    const rows=(id,body)=>`<div id="advice-${id}"${adviceOpen.has(id)?'':' hidden'}>${body}</div>`;
    const shortage=campaign.items || [];
    const campaignRows=items=>items.map(t=>`<div class="campaign-row" title="${e(t.detail)}"><span>${e(t.title)}</span><strong>ขาด ${e(t.quantity.toLocaleString('th-TH'))} ชิ้น</strong></div>`).join('');
    const campaignText=campaign.message || (campaign.daysUntil<R.LEAD_DAYS
      ? 'สั่งใหม่ไม่ทัน · งดดันโฆษณาหรือย้ายสต็อก' : 'เช็กออเดอร์ที่สั่งไว้ แล้วเตรียมสต็อกเพิ่ม');
    const campaignBody=`<section class="card advice-panel advice-campaign"><h3 title="${e([campaign.detail,campaign.action].filter(Boolean).join(' · '))}">แคมเปญ ${e(campaign.label)}</h3>
      <div class="campaign-lead"><strong class="advice-figure">${campaign.daysUntil ? `อีก ${campaign.daysUntil} วัน` : 'วันนี้'}</strong>
      <p${campaign.kind==='neutral'?' role="status"':''}>${e(campaignText)}</p></div>${campaignRows(shortage.slice(0,3))}
      ${shortage.length>3 ? toggle('campaign',`อีก ${shortage.length-3} รายการ`,'campaign-toggle')+rows('campaign',campaignRows(shortage.slice(3))) : ''}</section>`;
    const dropBody=drop ? `<section class="card advice-panel"><h3>${e(drop.title)} (${e(drop.comparison)})</h3>
      ${drop.items ? drop.items.map(t=>`<div class="drop-row" title="${e(t.detail)}"><strong>${e(t.title)}</strong>
        <span class="badge badge-urgent">▼ ${e(R.percent(t.drop))}</span><span>หาย ${adviceMoney(t.lost)}</span><div class="drop-action">→ ${e(t.action)}</div></div>`).join('')
      : `<p role="status">${e(drop.detail)}</p>`}</section>` : '';
    const tipBody=t=>`<p>${e(t.detail)}</p>${t.action ? `<p>${e(t.action)}</p>` : ''}`;
    const groupMarkup=groups.map(({kind,label,cls,items})=>{
      const body=items.map(t=>`<article><strong>${e(t.title)}</strong>${tipBody(t)}${t.items ?
        `<ul>${t.items.map(item=>`<li><strong>${e(item.title)}</strong>${tipBody(item)}</li>`).join('')}</ul>` : ''}</article>`).join('');
      return [toggle(kind,`${label} (${items.length})`,cls),rows(kind,body || '<p class="muted">ยังไม่มีข้อสรุปตามเกณฑ์จากข้อมูลที่แสดง</p>')];
    });
    return {today,campaign:campaignBody,drop:dropBody,goal:target ? adviceTarget(target) : '',month:target ? adviceTarget(target,true) : '',
      other:`<div class="advice-pills">${groupMarkup.map(g=>g[0]).join('')}</div>${groupMarkup.map(g=>g[1]).join('')}`};
  }
  function targetData({month,kind,reached,detail,action}) {
    const percent=month.sold/month.target*100;
    return {...month,kind,detail,action,percent,progress:Math.max(0,Math.min(100,percent)),
      status:reached?'ถึงเป้า':kind==='good'?'ตามแผน':'ต้องเร่ง'};
  }
  function adviceTarget(targetTip,compact=false) {
    const {sold,target,needed,average,remainingDays,kind,detail,action,percent,progress,status}=targetData(targetTip);
    const onPace=kind==='good';
    const track=`<div class="track" role="progressbar" aria-label="ความคืบหน้าเป้าเดือนนี้" aria-valuenow="${progress}" aria-valuetext="${e(R.percent(percent))}">
        <div class="fill ${onPace?'':'behind'}" style="width:${progress}%"></div></div>`;
    if(compact) return `<section class="card kpi"><div class="kpi-title">ยอดขายเดือนนี้ (เป้าเดือน)</div><div class="big">${moneyValue(sold,0)}</div>
      <div class="kpi-sub">จากเป้า ${moneyValue(target,0)} · <strong class="${onPace?'good':'bad'}">${status}</strong></div>${track}
      <div class="kpi-sub">ต้องขาย ${moneyValue(needed,0)}/วัน · ทำได้เฉลี่ย ${moneyValue(average,0)}</div></section>`;
    return `<section class="card advice-panel" title="${e(detail+' · '+action)}"><div class="goal-head"><h3>เป้าเดือนนี้</h3>
      <span class="badge ${onPace?'badge-ok':'badge-urgent'}">${status}</span></div>
      <div class="goal-total"><strong class="advice-figure">${moneyValue(sold,0)}</strong><span>จาก ${moneyValue(target,0)} (${e(R.percent(percent))})</span></div>
      ${track}
      <div class="goal-stats"><div><span>ต้องขายวันละ</span><strong>${moneyValue(needed,0)}</strong></div>
        <div><span>ตอนนี้เฉลี่ยวันละ</span><strong class="${onPace && average!==null?'good':''}">${moneyValue(average,0)}</strong></div>
        <div><span>เหลือ</span><strong>${remainingDays} วัน</strong></div></div></section>`;
  }
  function baseMonthKeys(date=new Date()) {
    const now=R.bangkokDate(date), prev=R.prevMonth(now.year,now.month);
    const currentKey=R.monthKey(now.year,now.month), prevKey=R.monthKey(prev.year,prev.month);
    return {now,prev,currentKey,prevKey,defaultKey:now.day===1 ? prevKey : currentKey};
  }
  function parseMonthKey(key) {
    const m=String(key || '').match(/^(\d{4})-(\d{2})$/);
    if(!m) return null;
    const year=Number(m[1]), month=Number(m[2]);
    return month>=1 && month<=12 ? {year,month,key:R.monthKey(year,month)} : null;
  }
  function dailyCacheKey(wh, key) { return `${wh}|${key}`; }
  function resetDaily() {
    dailyBaseVersion++; dailyViewVersion++;
    dailyBaseController?.abort(); dailyBaseController=null;
    dailyViewController?.abort(); dailyViewController=null;
    dailyCache.clear();
    dailyBase={status:'idle',today:null,prevMonth:null,currentKey:'',prevKey:'',dateISO:'',error:null};
    dailyView={status:'idle',key:selectedDailyMonth,data:null,error:null};
  }
  function updateAdviceUI() {
    const slots=[...screen.querySelectorAll('[data-advice-slot]')];
    if(!slots.length) return false;
    const sections=adviceSections(lastReport);
    for(const slot of slots) slot.innerHTML=sections[slot.dataset.adviceSlot];
    return true;
  }
  function storefrontKpi({date,activeRange,storefrontDay}) {
    const today=R.bangkokTodayISO(date), iso=activeRange?.end || today;
    const historical=iso!==today, closed=storefrontClosed(iso,date);
    const state=historical ? storefrontDay : dailyBase;
    const info={date:iso,historical,closed,title:storefrontTitle(iso,date),badge:dayLabel(closed)};
    if(state?.status!=='ready') return {...info,status:state?.status || 'idle',error:state?.error};
    const t=state.today, dow=t.todayDay.weekdayFull;
    const lwTitle=`เทียบวัน${dow}ที่ ${R.formatThaiDate(t.lastWeekISO)} (${R.money(t.lastWeekSales)})`;
    const pct=t.vsLastWeekPct, arrow=pct>0?'▲ ':pct<0?'▼ ':'';
    const day=R.parseISODate(t.todayISO);
    const previousDays=[...(state.prevMonth?.days || []),...state.currentMonth.days.slice(0,day.day-1)];
    const weekdayAverage=R.sum([7,14,21].map(n=>previousDays.at(-n)?.storefront ?? 0))/3;
    const target=R.storefrontTarget({today:t.todayISO,current:{sales:t.todaySales},weekdayAverage},storefrontLastYear(day),state.currentMonth);
    return {...info,status:'ready',t,dow,lwTitle,pct,arrow,...storefrontGoal(t.todaySales,target)};
  }
  function dailyKpiInner() {
    const info=storefrontKpi(lastReport);
    const {closed,historical,date:iso,t,dow,lwTitle,pct,arrow,target,basis,gap,progress}=info;
    const title=`<span class="kpi-head"><span class="kpi-title">${info.title}</span>${dayBadge(closed,!closed?' · ตัด 20:30':'')}</span>`;
    const button=body=>`<button type="button" class="storefront-trigger" data-action="open-storefront" aria-haspopup="dialog">${title}${body}<span class="storefront-hint">ดูรายละเอียด</span></button>`;
    if(info.status==='idle' || info.status==='loading') {
      return button('<span class="big muted">…</span><span class="kpi-sub">กำลังโหลดยอดขายรายวัน…</span>');
    }
    if(info.status==='error') {
      return button(`<span class="big muted">-</span><span class="change bad">โหลดข้อมูลรายวันไม่สำเร็จ</span><span class="kpi-sub">${e(info.error)}</span>`)+
        '<button type="button" class="kpi-retry" data-action="retry-daily">ลองใหม่</button>';
    }
    return button(`<span class="big">${moneyValue(t.todaySales)}</span>
      <span class="kpi-sub" title="${e(basis)}">เป้า ${moneyValue(target)} · <strong class="${gap>=0?'good':closed?'bad':'neutral'}">${gap>0?'เกิน ':gap<0?(closed?'ขาด ':'เหลืออีก '):''}${gap===0?(target>0?'ถึงเป้าแล้ว':'ฐานเฉลี่ยไม่เป็นบวก'):moneyValue(Math.abs(gap))}</strong></span>
      <span class="track" role="progressbar" aria-label="ความคืบหน้าเป้า${historical?' '+shortDate(iso):'วันนี้'}" aria-valuenow="${progress}"><span class="fill" style="width:${progress}%"></span></span>
      <span class="kpi-sub">${historical?shortDate(t.yesterdayISO):'เมื่อวาน'} ${moneyValue(t.yesterdaySales)}</span>
      <span class="change ${pct>0?'good':pct<0 && !t.isPartial?'bad':'neutral'}" title="${e(lwTitle)}">${arrow}${e(R.percent(pct===null?null:Math.abs(pct)))} เทียบวัน${e(dow)}สัปดาห์ก่อน</span>`);
  }
  function dailyCardBody(report) {
    const {currentKey,prevKey,defaultKey}=baseMonthKeys(report.date);
    const key=selectedDailyMonth || defaultKey;
    const isBase=key===currentKey || key===prevKey;
    const state=isBase ? (dailyView.key===key && dailyView.status!=='idle' ? dailyView : dailyBase) : dailyView;
    if(state.status==='idle' || state.status==='loading') {
      return '<div class="stock-loading" role="status">กำลังโหลดยอดขายหน้าร้านรายวันจาก Shipnity…</div>';
    }
    if(state.status==='error') {
      return `<div class="stock-error" role="alert"><p class="bad">โหลดยอดขายหน้าร้านรายวันไม่สำเร็จ: ${e(state.error)}</p><p class="muted">รายงานหลักด้านบนและด้านล่างยังใช้งานได้ตามปกติ · ไม่แสดงยอดขายเป็นศูนย์เพื่อป้องกันข้อมูลคลาดเคลื่อน</p><button type="button" class="retry" data-action="retry-daily">ลองใหม่</button></div>`;
    }
    const d=dailyView.status==='ready' && dailyView.key===key ? dailyView.data : null;
    if(!d) return '<div class="stock-loading" role="status">กำลังโหลดยอดขายหน้าร้านรายวันจาก Shipnity…</div>';
    const closed=d.todayDay?.isComplete;
    const boxes=[];
    if(d.isCurrentMonth) {
      boxes.push(`<div class="mini-kpi"><div class="kpi-head"><div class="kpi-title">วันนี้</div>${dayBadge(closed)}</div><div class="big">${moneyValue(d.todayDay?.storefront)}</div><div class="compare-prev">${d.todayDay?e(R.formatThaiDate(d.todayDay.iso))+' (วัน'+e(d.todayDay.weekdayFull)+')':'-'}</div></div>`);
      boxes.push(`<div class="mini-kpi"><div class="kpi-title">เมื่อวาน</div><div class="big">${moneyValue(d.yesterdayDay?.storefront)}</div><div class="compare-prev">${d.yesterdayDay?e(R.formatThaiDate(d.yesterdayDay.iso))+' (วัน'+e(d.yesterdayDay.weekdayFull)+')':'-'}</div></div>`);
    }
    boxes.push(`<div class="mini-kpi"><div class="kpi-title">เฉลี่ยต่อวัน</div><div class="big">${moneyValue(d.averagePerDay)}</div><div class="compare-prev">${d.completeCount?'จาก '+d.completeCount+' วันที่จบแล้ว':'ยังไม่มีวันที่จบแล้วในเดือนนี้'}</div></div>`);
    boxes.push(`<div class="mini-kpi"><div class="kpi-title">วันที่ขายดีที่สุด</div><div class="big">${moneyValue(d.bestDay?.storefront)}</div><div class="compare-prev">${d.bestDay?e(R.formatThaiDate(d.bestDay.iso))+' (วัน'+e(d.bestDay.weekdayFull)+')':'ยังไม่มีวันที่จบแล้วในเดือนนี้'}</div></div>`);
    const summaryHtml=`<div class="daily-kpis ${d.isCurrentMonth?'':'cols-2'}">${boxes.join('')}</div>`;
    const max=d.scaleMax, minW=Math.max(320,d.visibleDays.length*28);
    const legendHtml=`<div class="legend"><span><i class="dot"></i>จันทร์–ศุกร์</span><span><i class="dot weekend"></i>เสาร์–อาทิตย์</span>${d.isCurrentMonth?`<span><i class="dot${closed?(d.todayDay.isWeekend?' weekend':''):' partial'}"></i>วันนี้ (${dayLabel(closed)})</span>`:''}</div>`;
    const scaleHtml=`<div class="scale">ขนาดแท่งตามมูลค่า · สูงสุด ${e(R.money(max))} · กดที่แท่งเพื่อดูยอดขาย${d.isCurrentMonth?' · แสดงเฉพาะวันที่จบแล้วและวันนี้ (ไม่แสดงวันในอนาคต)':''}</div>`;
    const barsHtml=d.visibleDays.length
      ? `<div class="chart-scroll" tabindex="0" role="region" aria-label="กราฟรายวันแบบเลื่อน"><div class="daily-chart" style="--chart-width:${minW}px" role="group" aria-label="กราฟยอดขายหน้าร้านรายวัน ${e(d.label)}">${d.visibleDays.map(day=>{
          const pctH=Math.abs(day.storefront)/max*90;
          const partial=day.status==='partial';
          const hStyle=partial ? `height:${Math.max(4,pctH)}%` : (day.storefront===0 ? 'height:0%' : `height:${pctH}%;min-height:2px`);
          const barCls=`daily-bar${day.isWeekend?' weekend':''}${partial?' partial':''}${day.storefront<0?' negative':''}`;
          const tip=`${R.formatThaiDate(day.iso)} (วัน${day.weekdayFull}) · ${R.money(day.storefront)}${day.isToday?' · '+dayLabel(closed):''}`;
          return chartButton(`daily-col${day.isWeekend?' weekend':''}${day.isToday?' today':''}`,tip,
            `<span class="${barCls}" style="${hStyle}">${partial?`<span class="daily-partial-tag">${dayLabel(false)}</span>`:''}</span>`);
        }).join('')}</div><div class="daily-labels" style="--chart-width:${minW}px">${d.visibleDays.map(day=>`<div class="daily-label${day.isWeekend?' weekend':''}${day.isToday?' today':''}"><span class="daily-day">${day.day}</span><span class="daily-dow">${e(day.weekdayShort)}</span></div>`).join('')}</div></div>`
      : '<p class="empty">ไม่มีข้อมูลรายวันในเดือนที่เลือก</p>';
    const weekdayRows=d.weekdayStats.map(w=>{
      const mark=w.isBest ? '<span class="badge badge-ok">สูงสุด</span>' : (w.isWeakest ? '<span class="badge badge-urgent">ต่ำสุด</span>' : '<span class="muted">-</span>');
      return `<tr class="${w.isWeekend?'weekend-row':''}"><td>วัน${e(w.name)}</td><td class="num" data-label="จำนวนวันที่จบแล้ว">${w.count} วัน</td><td class="num" data-label="เฉลี่ยต่อวัน">${w.average===null?'-':e(R.money(w.average))}</td><td>${mark}</td></tr>`;
    }).join('');
    const weekdayHtml=`<h3 class="daily-subhead">เฉลี่ยยอดขายหน้าร้านตามวันในสัปดาห์</h3><div class="table-scroll"><table class="weekday-table card-rows"><thead><tr><th>วัน</th><th class="num">จำนวนวันที่จบแล้ว</th><th class="num">เฉลี่ยต่อวัน</th><th>อันดับ</th></tr></thead><tbody>${weekdayRows}</tbody></table></div>`;
    return summaryHtml+barsHtml+legendHtml+scaleHtml+weekdayHtml;
  }
  function dailyCard(report) {
    const months=R.last12Months(report.date);
    const activeKey=selectedDailyMonth || baseMonthKeys(report.date).defaultKey;
    const whName=warehouse ? ((warehouses.find(w=>w.id===warehouse) || {}).name || ('คลังที่เลือก ('+warehouse+')')) : 'ทุกคลัง';
    const sub=`คลัง: ${whName} · ตามคลังที่เลือก ไม่เปลี่ยนตามปุ่มช่วงเวลาหรือช่วงวันที่กำหนดเอง · ค่าเฉลี่ยและวันดีสุดนับเฉพาะวันที่จบแล้ว`;
    const select=`<select id="daily-month" class="daily-select" aria-label="เลือกเดือนยอดขายหน้าร้านรายวัน">${months.map(m=>`<option value="${e(m.key)}" ${m.key===activeKey?'selected':''}>${e(m.label)}</option>`).join('')}</select>`;
    return `<section class="card wide"><div class="daily-head"><div><h2>ยอดขายหน้าร้านรายวัน</h2><p class="sub">${e(sub)}</p></div>${select}</div><div id="bolso-daily-body-slot">${dailyCardBody(report)}</div></section>`;
  }
  function updateDailyUI() {
    if(headless) return;
    if(!lastReport) return;
    renderStorefront();
    if(storefront.hidden) hideChartLabel();
    const kpiSlot=screen.querySelector('#bolso-daily-kpi-slot');
    const dailyBodySlot=screen.querySelector('#bolso-daily-body-slot');
    if(kpiSlot && dailyBodySlot && updateAdviceUI()) {
      const hadFocus=shadow.activeElement?.dataset.action==='open-storefront';
      kpiSlot.innerHTML=dailyKpiInner();
      if(hadFocus) kpiSlot.querySelector('[data-action="open-storefront"]')?.focus({preventScroll:true});
      dailyBodySlot.innerHTML=dailyCardBody(lastReport);
    } else {
      render(lastReport);
    }
  }
  function monthlyChannelBody() {
    const {status,months,done,data,error}=monthlyChannels;
    if(status==='loading') {
      return `<div class="stock-loading" role="status">กำลังโหลดยอดขายแยกช่องทาง ${done}/${months.length} เดือน</div>`;
    }
    if(status==='error') {
      return `<div class="stock-error" role="alert"><p class="bad">โหลดยอดขายแยกช่องทางไม่สำเร็จ · ${e(error)}</p><button type="button" class="retry" data-action="retry-monthly-channels">ลองใหม่</button></div>`;
    }
    const current=months.at(-1), latest=months.at(-2), before=months.at(-3);
    return `<div class="monthly-channel-grid">${data.map(panel=>{
      const bars=R.MONTHS.map((label,i)=>{
        const month=months[i];
        if(!month) return `<div class="monthly-channel-month"><div class="monthly-channel-plot"></div>${e(label)}</div>`;
        const {partial}=month;
        const value=panel.values[i];
        const tip=`${label} ${R.money(value)}${partial?' · ยังไม่จบเดือน':''}`;
        return `<div class="monthly-channel-month${partial?' partial':''}">${chartButton('monthly-channel-plot',tip,
          `<span class="monthly-channel-bar${value<0?' negative':''}" style="--height:${panel.heights[i]}%"></span>`)}${e(label)}</div>`;
      }).join('');
      const comparison=before ? `${latest.label} เทียบ ${before.label}` : 'เทียบสองเดือนเต็มล่าสุด';
      const change=panel.change;
      return `<article class="mini-kpi monthly-channel-panel"><h3>${e(panel.name)}</h3><div><strong>${moneyValue(panel.total)}</strong> สะสมปีนี้ · ${e(R.percent(panel.share))} ของทุกช่องทาง</div><div class="monthly-channel-chart" role="group" aria-label="กราฟรายเดือน ${e(panel.name)}">${bars}</div><div class="monthly-channel-partial">${e(current.label)} ยังไม่จบเดือน</div><div class="change ${change===null?'neutral':change<0?'bad':'good'}">${e(comparison)} · ${change>0?'+':''}${e(R.percent(change))}</div></article>`;
    }).join('')}</div>`;
  }
  function updateMonthlyChannelsUI() {
    if(headless) return;
    if(!lastReport) return;
    if(storefront.hidden) hideChartLabel();
    const slot=screen.querySelector('#bolso-monthly-channels-slot');
    if(slot && updateAdviceUI()) {
      slot.innerHTML=monthlyChannelBody();
    } else render(lastReport);
  }
  function comparisonCard(report) {
    const {pdata,prevCustom,activeRange}=report;
    const {comparison:cmp,label:curLabel,previousLabel:prevLabel}=rangeData(report);
    const boxes=[
      ['ยอดขาย',moneyValue(cmp.sales),cmp.salesChange,moneyValue(cmp.prevSales)],
      ['กำไร',prevCustom || pdata.products.length ? moneyValue(cmp.profit) : '-',cmp.profitChange,moneyValue(cmp.prevProfit)],
      ['จำนวนชิ้น',prevCustom || pdata.products.length ? e(cmp.pieces.toLocaleString('th-TH'))+' ชิ้น' : '-',cmp.piecesChange,e(cmp.prevPieces.toLocaleString('th-TH'))+' ชิ้น'],
    ];
    const heading=prevCustom ? `<h3>เปรียบเทียบช่วงที่เลือกกับช่วงก่อนหน้า</h3><p class="sub">${e(curLabel)} เทียบช่วงก่อนหน้า ${e(prevLabel)} (${activeRange.days} วัน) · ปิดออเดอร์แล้ว นับตามวันโอน</p>` : '';
    return `<section class="range-comparison" aria-label="สรุปช่วงที่เลือก">${heading}<div class="compare-grid">${boxes.map(([title,val,delta,prevText])=>
      `<div class="compare-box"><div class="kpi-title">${e(title)}</div><div class="big">${val}</div>${prevCustom?periodChange(delta)+`<div class="compare-prev">ช่วงก่อนหน้า ${prevText}</div>`:''}</div>`).join('')}</div></section>`;
  }
  function statusBadge(status) {
    const cls=status==='หมด'?'badge-out':status==='สั่งด่วน'?'badge-watch':status==='เฝ้าดู'?'badge-info':'badge-ok';
    return `<span class="badge ${cls}">${e(status)}</span>`;
  }
  function stockCards() {
    if(stockState.status==='idle' || stockState.status==='loading') {
      return card('สินค้าขายดี กับสต็อก','<div class="stock-loading" role="status">กำลังโหลดข้อมูลสต็อกและออเดอร์ 30/90 วันจาก Shipnity…</div>','20 อันดับตามจำนวนชิ้นที่ขายได้ใน 30 วันล่าสุด · รวมทุกคลัง · ไม่เปลี่ยนตามช่วงวันที่หรือคลังที่เลือก','','stock-best')
        + card('สินค้าไม่ขยับ 90 วัน','<div class="stock-loading" role="status">กำลังโหลดข้อมูลสต็อกและออเดอร์ 90 วันจาก Shipnity…</div>','สินค้าที่มีสต็อกแต่ไม่มียอดขายใน 90 วันล่าสุด · รวมทุกคลัง · ไม่เปลี่ยนตามช่วงวันที่หรือคลังที่เลือก','','stock-dead');
    }
    if(stockState.status==='error') {
      return card('สินค้าขายดี กับสต็อก · สินค้าไม่ขยับ',`<div class="stock-error" role="alert"><p class="bad">โหลดข้อมูลสต็อกไม่สำเร็จ: ${e(stockState.error)}</p><p class="muted">รายงานยอดขายด้านบนยังใช้งานได้ตามปกติ · ไม่แสดงตารางสินค้าเพื่อป้องกันข้อมูลคลาดเคลื่อน</p><button type="button" class="retry" data-action="retry-stock">ลองใหม่</button></div>`,'รวมทุกคลัง · ข้อมูลคงที่ 30 และ 90 วันล่าสุด · ไม่เปลี่ยนตามช่วงวันที่หรือคลังที่เลือก','','stock');
    }
    const {bestsellers, deadStock}=stockState.data;
    const {best:showAllBest,dead:showAllDead}=showAllStock;
    const statuses=['','หมด','สั่งด่วน','เฝ้าดู','พอ'];
    const filters=`<div class="stock-filters phone-only" role="group" aria-label="กรองสถานะสต็อก">${statuses.map(status=>
      `<button type="button" data-stock-filter="${status}" aria-pressed="${status===stockFilter}">${status || 'ทั้งหมด'} ${status?bestsellers.filter(it=>it.status===status).length:bestsellers.length}</button>`).join('')}</div>`;
    const bestBody=bestsellers.length
      ? filters+`<div class="table-scroll"><table id="best-table" class="best-table card-rows${showAllBest?' show-all':''}"><thead><tr><th>สินค้า / รหัส</th><th class="num">ขาย 30 วัน</th><th class="num">คงเหลือ</th><th class="num">พอขาย (วัน)</th><th>สถานะ</th><th class="num">ควรเติม</th></tr></thead><tbody>${bestsellers.map(it=>`<tr data-stock-status="${e(it.status)}"><td class="product-name">${e(it.name)}<div class="code">${e(it.codeLabel)}</div></td><td class="num" data-label="ขาย 30 วัน">${e(it.sold30.toLocaleString('th-TH'))}</td><td class="num" data-label="คงเหลือ">${e(it.available.toLocaleString('th-TH'))}</td><td class="num" data-label="พอขาย (วัน)">${e(it.daysLeft.toLocaleString('th-TH',{maximumFractionDigits:1}))}</td><td class="stock-status">${statusBadge(it.status)}</td><td class="num restock${it.restock>0?'':' restock-none'}" data-label="แนะนำสั่ง">${it.restock>0?e(it.restock.toLocaleString('th-TH')):'-'}</td></tr>`).join('')}</tbody></table></div>
        <p class="phone-only empty no-filter-results">ไม่มีสินค้าในสถานะที่เลือก</p>
        ${bestsellers.length>5?`<button class="original desktop-only" type="button" data-action="more-best" aria-controls="best-table" aria-expanded="${showAllBest}">${showAllBest?'ดู 5 อันดับแรก':'ดูทั้ง 20 อันดับ'}</button>`:''}`
      : '<p class="empty">ไม่มียอดขายสินค้าใน 30 วันล่าสุด</p>';
    const bestCard=card('สินค้าขายดี 30 วัน กับสต็อก',bestBody,'20 อันดับตามจำนวนชิ้นที่ขายได้ใน 30 วันล่าสุด · รวมทุกคลัง · จับคู่ BL/BFF · ไม่เปลี่ยนตามช่วงวันที่หรือคลังที่เลือก · ควรเติม = ให้พอขาย 30 วัน','','stock-best');

    const missingSummary=deadStock.missingCostPieces>0
      ? `ไม่รวม ${deadStock.missingCostPieces.toLocaleString('th-TH')} ชิ้นที่ไม่มีต้นทุนบันทึก`
      : 'บันทึกต้นทุนครบทุกชิ้น (ไม่มีต้นทุน 0 ชิ้น)';
    const deadSummary=`<div class="mini-kpis"><div class="mini-kpi"><div class="kpi-title">จำนวนรายการ</div><div class="big">${e(deadStock.itemCount.toLocaleString('th-TH'))} รายการ</div></div><div class="mini-kpi"><div class="kpi-title">จำนวนชิ้นรวม</div><div class="big">${e(deadStock.totalPieces.toLocaleString('th-TH'))} ชิ้น</div></div><div class="mini-kpi"><div class="kpi-title">มูลค่าต้นทุนรวม</div><div class="big">${moneyValue(deadStock.totalValue)}</div><div class="cost-note">${e(missingSummary)}</div></div></div>`;
    const deadTable=deadStock.items.length
      ? `<div class="table-scroll"><table id="dead-table" class="dead-table card-rows${showAllDead?' show-all':''}"><thead><tr><th>สินค้า / รหัส</th><th class="num">สต็อกรวม</th><th class="num">มูลค่าต้นทุน</th></tr></thead><tbody>${deadStock.items.map(it=>{
          const valCell=it.valuedPieces===0
            ? '<span class="muted">ไม่มีต้นทุน</span>'
            : e(R.money(it.value))+(it.missingCostPieces>0?`<div class="cost-note">ไม่รวม ${e(it.missingCostPieces.toLocaleString('th-TH'))} ชิ้นไม่มีต้นทุน</div>`:'');
          return `<tr><td class="product-name">${e(it.name)}<div class="code">${e(it.codeLabel)}</div></td><td class="num" data-label="คงเหลือ">${e(it.pieces.toLocaleString('th-TH'))}</td><td class="num" data-label="ทุนจม">${valCell}</td></tr>`;
        }).join('')}</tbody></table></div>
        ${deadStock.items.length>5?`<button class="original" type="button" data-action="more-dead" aria-controls="dead-table" aria-expanded="${showAllDead}">${showAllDead?'ดู 5 อันดับแรก':`ดูทั้ง ${deadStock.items.length} อันดับ`}</button>`:''}`
      : '<p class="empty">ไม่มีสินค้าไม่ขยับใน 90 วันล่าสุด</p>';
    const deadCard=card('สินค้าไม่ขยับ 90 วัน',deadSummary+deadTable+'<p class="note">หมายเหตุ: สินค้าที่เพิ่งรับเข้าใหม่และยังไม่มียอดขายอาจแสดงอยู่ในรายการนี้ด้วย</p>','สินค้าที่มีสต็อกแต่ไม่มียอดขายใน 90 วันล่าสุด · รวมทุกคลัง · ไม่เปลี่ยนตามช่วงวันที่หรือคลังที่เลือก · แสดง 20 อันดับตามมูลค่าต้นทุน','dead-card','stock-dead');
    return bestCard+deadCard;
  }
  function updateStockUI() {
    if(headless) return;
    if(!lastReport) return;
    const stockSlot=screen.querySelector('#bolso-stock-slot');
    if(stockSlot && updateAdviceUI()) {
      stockSlot.innerHTML=stockCards();
      syncViews();
    } else {
      render(lastReport);
    }
  }
  function yearData({current,previous,date}) {
    const s=R.summarize(current,previous,date), year=s.clock.year, months=R.MONTHS.slice(0,s.end);
    return {s,year,months,cur:current.rows['ยอดขายรวม'].slice(0,s.end),prev:previous.rows['ยอดขายรวม'].slice(0,s.end),
      online:current.rows['ออนไลน์'],store:current.rows['ขายหน้าร้าน']};
  }
  function monthlyTable(current,s,months,cur,prev) {
    const metrics=['ยอดขายรวม','ออนไลน์','ขายหน้าร้าน','กำไรขั้นต้น','อัตรากำไรขั้นต้น','เทียบปีก่อน',...R.LABELS.filter(name=>!['ยอดขายรวม','ออนไลน์','ขายหน้าร้าน','กำไรขั้นต้น'].includes(name))];
    const rows=[...months,'รวม'].map((month,i)=>{
      const total=i===months.length;
      const delta=s.count ? (total?s.salesChange:R.pct(cur[i],prev[i])) : null;
      return {month,total,values:metrics.map((name,j)=>j===5 ? delta : j===4
        ? (total?s.margin:R.ratio(current.rows['กำไรขั้นต้น'][i],cur[i]))
        : (total?s.total(name):current.rows[name][i]))};
    });
    return {metrics,rows};
  }
  function breakdownGroups(items) {
    const total=R.sum(items.map(x=>x.value));
    return R.topGroups(items).map(x=>({...x,share:R.ratio(x.value,total)}));
  }
  function rangeData({pdata,prevCustom,activeRange,activePeriod}) {
    return {period:activePeriod,selected:activeRange,label:rangeLabelOf(activeRange,activePeriod),
      previous:prevCustom?.range || null,
      previousLabel:prevCustom ? R.formatThaiRange(prevCustom.range.start,prevCustom.range.end) : null,
      comparison:R.comparePeriods(pdata,prevCustom?.data || {}),
      hasProducts:!!(prevCustom || pdata.products.length),
      products:[...pdata.products].sort((a,b)=>b.sales-a.sales).slice(0,8),
      channels:breakdownGroups(pdata.channels),categories:breakdownGroups(pdata.categories)};
  }
  function render(report) {
    if(storefront.hidden) hideChartLabel();
    const {current,pdata,date}=report;
    const {s,year,months,cur,prev,online,store}=yearData(report);
    const range=s.count ? `${months[0]}–${months.at(-1)} · เฉพาะเดือนที่จบแล้ว เทียบช่วงเดียวกันปี ${year+542}` : 'ม.ค. เดือนปัจจุบันยังไม่ครบเดือน · ไม่มีการเปรียบเทียบ';
    const recent=`${s.end-s.recentStart} เดือน${s.count?'เต็มล่าสุด':'ปัจจุบัน'} (${R.MONTHS[s.recentStart]}–${months.at(-1)})`;
    const advice=adviceSections(report);
    const adviceSlot=(name,cls='',view='')=>`<div class="${cls}" data-advice-slot="${name}"${view?` data-view="${view}"`:''}>${advice[name]}</div>`;
    const yearKpis=`<section class="card kpi"><div class="kpi-title">ยอดขายปีนี้ · ถึง ${e(months.at(-1))}</div><div class="big">${moneyValue(s.sales)}</div>${change(s.salesChange)}</section>
      <section class="card kpi"><div class="kpi-title">กำไรขั้นต้น · อัตรากำไร</div><div class="big">${moneyValue(s.profit)}</div>${change(s.profitChange)}
      <div class="kpi-sub">อัตรา ${e(R.percent(s.margin))}</div>${change(s.marginChange,true)}</section>`;
    const max=Math.max(1,...cur.map((_,i)=>Math.abs(online[i])+Math.abs(store[i])),...(s.count?prev.map(Math.abs):[]));
    const height=value=>Math.abs(value)/max*100;
    const chart=card(s.count?'ยอดขายรายเดือน ปีนี้เทียบปีก่อน':'ยอดขายรายเดือน',`<div class="legend"><span><i class="dot"></i>ออนไลน์</span><span><i class="dot weekend"></i>หน้าร้าน</span>${s.count?`<span><i class="dot prev"></i>ปีก่อน (${year+542})</span>`:''}</div>
      <div class="chart-scroll yearly-scroll" tabindex="0" role="region" aria-label="กราฟยอดขายรายเดือน"><div class="chart">${R.MONTHS.map((month,i)=>{
        if(i>=s.end) return '<div class="month"></div>';
        const tip=`${month} ${year+543}`;
        const oldTip=`${month} ${year+542} · ${R.money(prev[i])}`;
        const bar=(cls,label,value)=>chartButton(`bar ${cls}${value<0?' negative':''}`,label,'',`height:${height(value)}%`);
        const total=` · รวม ${R.money(cur[i])}`;
        return `<div class="month"><div class="stack">
          ${bar('store',`${tip} · หน้าร้าน ${R.money(store[i])}${total}`,store[i])}
          ${bar('',`${tip} · ออนไลน์ ${R.money(online[i])}${total}`,online[i])}</div>
          ${s.count?bar('prev',oldTip,prev[i]):''}</div>`;
      }).join('')}</div><div class="chart-labels">${R.MONTHS.map(m=>`<span>${e(m)}</span>`).join('')}</div></div>
      <p class="scale">ขนาดแท่งตามมูลค่า · สูงสุด ${e(R.money(max))} · ตัวเลขติดลบใช้สีแดง</p>
      <div class="year-summary">${['ออนไลน์','ขายหน้าร้าน'].map((name,i)=>{
        const n=s.total(name), old=s.total(name,0,s.end,true), share=R.ratio(n,s.sales);
        return `<div class="split"><div class="kpi-title">${e(name)}</div><strong>${moneyValue(n)}</strong>${change(s.count?R.pct(n,old):null)}<div class="track"><div class="fill ${i?'amber':''}" style="width:${Math.max(0,Math.min(100,share??0))}%"></div></div><div class="muted">${e(R.percent(share))} ของยอดขาย</div></div>`;
      }).join('')}<div class="split"><div class="kpi-title">${e(recent)}</div><strong>${moneyValue(s.recentSales)}</strong>${change(s.recentChange)}</div></div>`,
      'รายปี · '+range+' · ตามคลังที่เลือก', 'yearly-card','sales-year');
    const {label,products}=rangeData(report);
    const maxProductSales=Math.max(1,...products.map(item=>Math.abs(item.sales)));
    const productBars=products.length ? `<div class="bars">${products.map(p=>
      `<div class="bar-row"><span class="bar-name">${e(p.name)}<span class="code"> · ${e(p.code)}</span></span><span class="amount">${e(R.money(p.sales))}</span>
      <div class="track"><div class="fill${p.sales<0?' behind':''}" style="width:${Math.abs(p.sales)/maxProductSales*100}%"></div></div>
      <div class="muted product-metrics">${e(p.qty.toLocaleString('th-TH'))} ชิ้น · กำไร <span class="${p.profit<0?'bad':''}">${e(R.money(p.profit))}</span></div></div>`).join('')}</div>` : '<p class="empty">ไม่มีสินค้าในช่วงที่เลือก</p>';
    const breakdown=card('เจาะดูช่วงเวลา',rangeControls(date)+comparisonCard(report)+`<div class="breakdown-grid">
      <section><h3>ช่องทางขาย</h3><p class="sub">${e(label)} · รวม ${e(R.money(R.sum(pdata.channels.map(x=>x.value))))}</p>${bars(pdata.channels)}</section>
      <section><h3>สินค้าขายสูงสุด</h3><p class="sub">8 อันดับตามยอดขาย แยกตามรหัส</p>${productBars}</section>
      <section><h3>หมวดสินค้า</h3><p class="sub">สัดส่วนยอดขาย</p>${bars(pdata.categories,true)}</section></div>
      <p class="note">นับยอดตามวันโอนและออเดอร์ที่ปิดแล้ว ยอดจึงอาจต่างจากตัวเลขรายเดือน</p>`,
      'ช่องทาง สินค้า และหมวดสินค้า · ช่วงวันที่กำหนดเองเทียบช่วงก่อนหน้าที่ยาวเท่ากัน','range-card','sales-range');
    const {metrics,rows}=monthlyTable(current,s,months,cur,prev);
    const monthlyRows=rows.map(({month,total,values})=>{
      const delta=values[5];
      return `<tr${total?' class="emphasis"':''}><th scope="row">${e(month)}</th>${metrics.map((name,j)=>{
        const value=j===4 || j===5 ? R.percent(values[j]) : values[j].toLocaleString('th-TH',{maximumFractionDigits:2});
        return `<td class="num${name==='เทียบปีก่อน' && delta!==null?(delta>=0?' good':' bad'):''}" data-label="${e(name)}">${e(value)}</td>`;
      }).join('')}</tr>`;
    });
    const monthly=card('ตารางรายเดือน '+(year+543),`<div class="table-scroll" tabindex="0" role="region" aria-label="ตารางรายเดือนแบบเลื่อน"><table class="monthly card-rows"><thead><tr><th>เดือน</th>${metrics.map(m=>`<th class="num" scope="col">${e(m)}</th>`).join('')}</tr></thead><tbody>${monthlyRows.join('')}</tbody></table></div>`,'รายปี · '+range,'monthly-card','sales-year');
    const dailyKpi=`<section id="bolso-daily-kpi-slot" class="card storefront-kpi">${dailyKpiInner()}</section>`;
    const dailySection=`<div id="bolso-daily-card-slot" data-view="sales-daily">${dailyCard(report)}</div>`;
    const monthlyChannelsSection=card('ยอดขายรายเดือนแยกช่องทาง',`<div id="bolso-monthly-channels-slot">${monthlyChannelBody()}</div><p class="note monthly-channel-note">แต่ละกราฟใช้ยอดสูงสุดของช่องทางนั้นเป็นสเกล · นับตามวันโอนของออเดอร์ที่ปิดแล้ว ยอดจึงอาจต่างจากตารางรายเดือน</p>`,'ม.ค. ถึงวันนี้ตามเวลาไทย · ตามคลังที่เลือก · ไม่เปลี่ยนตามปุ่มช่วงเวลาหรือช่วงวันที่กำหนดเอง','','sales-channels');
    screen.innerHTML=`<div class="wrap">${header(date)}
      <div class="phone-only" data-view="sales">${segments('sales',salesView,[['year','รายปี'],['daily','รายวัน'],['channels','ช่องทาง'],['range','ช่วงเวลา']])}</div>
      <div class="phone-only" data-view="stock">${segments('stock',stockView,[['best','ขายดี + สต็อก'],['dead','ไม่ขยับ 90 วัน']])}</div>
      ${adviceSlot('today','today-plan','today')}
      <div class="kpis" data-view="today">${dailyKpi}<div class="kpi-chips" tabindex="0" role="group" aria-label="ตัวชี้วัดยอดขาย">${adviceSlot('month','month-kpi')}${yearKpis}</div></div>
      <div class="chart-row">${chart}<aside class="chart-side">${adviceSlot('campaign','campaign-slot','today')}${adviceSlot('drop','drop-slot','advice')}</aside></div>
      ${dailySection}${monthlyChannelsSection}
      <div id="bolso-stock-slot" class="stock-grid">${stockCards()}</div>
      ${breakdown}${monthly}
      <section class="card advice other-advice" data-view="advice"><h2>คำแนะนำอื่น</h2>${adviceSlot('other')}${adviceSlot('goal','goal-slot')}</section>
      <button type="button" class="original phone-only go-advice" data-view="today" data-action="go-advice">ดูคำแนะนำทั้งหมด ›</button>
      </div>${tabBar()}`;
    syncViews();
  }
  async function get(path, params, signal) {
    const url=new URL(path,location.origin); Object.entries(params).forEach(([k,v])=>{if(v!=='')url.searchParams.set(k,v);});
    if(url.origin!=='https://www.shipnity.com' || url.origin!==location.origin) throw new Error('ที่อยู่รายงานไม่ถูกต้อง');
    const timeout=headless ? new AbortController() : null;
    let expired=false;
    const abort=()=>timeout.abort();
    const timer=timeout && setTimeout(()=>{expired=true; timeout.abort();},25_000);
    if(timeout) {
      if(signal.aborted) abort();
      else signal.addEventListener('abort',abort,{once:true});
    }
    try {
      let response;
      try { response=await fetch(url.href,{method:'GET',credentials:'same-origin',redirect:'error',cache:'no-store',signal:timeout?.signal || signal}); }
      catch(error) { throw reportFetchError(error,expired); }
      if(!response.ok) throw new Error('โหลดรายงานไม่สำเร็จ (รหัส '+response.status+')');
      try { return await response.text(); }
      catch(error) { throw reportFetchError(error,expired); }
    } finally {
      if(timeout) {
        clearTimeout(timer);
        signal.removeEventListener('abort',abort);
      }
    }
  }
  function reportFetchError(error,expired) {
    if(expired) return new Error('หมดเวลารอข้อมูลจาก Shipnity');
    if(error?.name==='AbortError') return error;
    return new Error('เชื่อมต่อ Shipnity ไม่สำเร็จ กรุณาตรวจอินเทอร์เน็ตและการเข้าสู่ระบบ');
  }
  function resetMonthlyChannels() {
    monthlyChannels?.controller?.abort();
    monthlyChannels?.finish?.();
    monthlyChannels=null;
  }
  function prepareMonthlyChannels(date) {
    const dateISO=R.bangkokTodayISO(date);
    if(monthlyChannels?.dateISO===dateISO) return;
    resetMonthlyChannels();
    const months=R.monthlyChannelRanges(date), cached=monthlyChannelCache.get(warehouse);
    monthlyChannels=cached?.dateISO===dateISO
      ? {months,status:'ready',...cached}
      : {dateISO,months,status:'loading',controller:new AbortController(),next:0,done:0,results:[]};
    if(headless && monthlyChannels.status==='loading') {
      const state=monthlyChannels;
      state.promise=new Promise(resolve=>{state.finish=resolve;});
    }
  }
  function pumpMonthlyChannels() {
    const state=monthlyChannels;
    if(state?.status!=='loading') return;
    while(monthlyChannelActive<3 && state.next<state.months.length) {
      fetchChannelMonth(state,state.next++);
    }
  }
  async function fetchChannelMonth(state,index) {
    monthlyChannelActive++;
    const {start,end}=state.months[index], stock=warehouse;
    try {
      const html=await get('/reports/report2',R.report2Params({start,end,stock}),state.controller.signal);
      if(state!==monthlyChannels || state.status!=='loading') return;
      state.results[index]=R.parseChannels(html);
      if(++state.done===state.months.length) {
        state.data=R.summarizeMonthlyChannels(state.results);
        state.drops=R.monthlyChannelDrops(state.results);
        state.status='ready';
        state.finish?.();
        monthlyChannelCache.set(stock,{dateISO:state.dateISO,data:state.data,drops:state.drops});
      }
      updateMonthlyChannelsUI();
    } catch(err) {
      if(state!==monthlyChannels || state.status!=='loading') return;
      state.status='error';
      state.error=err.message;
      state.controller.abort();
      state.finish?.();
      updateMonthlyChannelsUI();
    } finally {
      monthlyChannelActive--;
      pumpMonthlyChannels();
    }
  }
  async function loadStock(date=new Date()) {
    const token=++stockVersion;
    stockController?.abort();
    stockController=new AbortController();
    const wasIdle=stockState.status==='idle';
    stockState={status:'loading',data:null,error:null};
    if(!wasIdle) updateStockUI();
    try {
      const data=await gqlClient.loadStockData(stockController.signal,date);
      if(token!==stockVersion) return;
      stockState={status:'ready',data,error:null};
      updateStockUI();
    } catch(err) {
      if(token!==stockVersion || (err && err.name==='AbortError')) return;
      stockState={status:'error',data:null,error:err && err.message ? err.message : 'เกิดข้อผิดพลาดในการโหลดข้อมูลสต็อก'};
      updateStockUI();
    }
  }
  async function readDailyMonths(date,wh,signal,onCurrent) {
    const {now,prev}=baseMonthKeys(date);
    const read=({year,month})=>get('/reports/table_report',R.dailyReportParams({year,month,stockId:wh}),signal);
    const [current,prevHtml]=await Promise.all([
      read(now).then(html=>{
        const parsed=R.parseDaily(html,now.year,now.month);
        onCurrent?.(parsed);
        return parsed;
      }),
      read(prev),
    ]);
    return [current,R.parseDaily(prevHtml,prev.year,prev.month)];
  }
  function sameTradingDay(a,b) {
    return R.bangkokTodayISO(a)===R.bangkokTodayISO(b) && R.dayClosed(a)===R.dayClosed(b);
  }
  function freshWarm(entry,date) {
    return entry && date>=entry.at && date-entry.at<60_000 && sameTradingDay(entry.at,date);
  }
  function clearWarm() {
    warmDaily?.controller.abort();
    warmDaily=null;
  }
  // Keep speculative reads separate from the active report, including its warehouse and cache.
  function warmToday() {
    const at=new Date();
    if(!freshWarm(warmDaily,at)) {
      clearWarm();
      const entry=warmDaily={at,controller:new AbortController()};
      entry.promise=readDailyMonths(at,'',entry.controller.signal).catch(()=>{
        if(warmDaily===entry) clearWarm();
        return null;
      });
    }
    return warmDaily.promise.then(Boolean);
  }
  function loadDailyBase(date,warm) {
    return dailyBaseLoad=fetchDailyBase(date,warm);
  }
  async function fetchDailyBase(date=lastReport ? lastReport.date : new Date(),warm) {
    const token=++dailyBaseVersion;
    dailyBaseController?.abort();
    dailyBaseController=warm?.controller || new AbortController();
    const signal=dailyBaseController.signal;
    const reqWarehouse=warehouse;
    const dateISO=R.bangkokTodayISO(date);
    const {currentKey,prevKey,defaultKey}=baseMonthKeys(date);
    if(!selectedDailyMonth) selectedDailyMonth=defaultKey;
    const wasIdle=dailyBase.status==='idle';
    dailyBase={status:'loading',today:null,prevMonth:null,currentKey,prevKey,dateISO,closed:R.dayClosed(date),error:null};
    if(selectedDailyMonth===currentKey || selectedDailyMonth===prevKey) {
      dailyView={status:'loading',key:selectedDailyMonth,data:null,error:null};
    }
    if(!wasIdle) updateDailyUI();
    try {
      const pending=warm && await warm.promise;
      if(token!==dailyBaseVersion || reqWarehouse!==warehouse) return;
      const warmed=pending && freshWarm(warm,new Date());
      const [curParsed,prevParsed]=warmed ? pending : await readDailyMonths(date,reqWarehouse,signal,parsed=>{
        if(token===dailyBaseVersion && reqWarehouse===warehouse) {
          dailyBase.currentMonth=parsed;
          updateDailyUI();
        }
      });
      if(token!==dailyBaseVersion || reqWarehouse!==warehouse) return;
      const today=R.summarizeTodayStorefront(curParsed,prevParsed,date);
      const prevAnalyzed=R.analyzeDailyMonth(prevParsed,date);
      dailyCache.set(dailyCacheKey(reqWarehouse,currentKey),curParsed);
      dailyCache.set(dailyCacheKey(reqWarehouse,prevKey),prevParsed);
      dailyBase={...dailyBase,status:'ready',today,currentMonth:curParsed,prevMonth:prevAnalyzed,asOf:warmed ? warm.at : date};
      if(selectedDailyMonth===currentKey) {
        dailyView={status:'ready',key:currentKey,data:R.analyzeDailyMonth(curParsed,date,prevParsed),error:null};
      } else if(selectedDailyMonth===prevKey) {
        dailyView={status:'ready',key:prevKey,data:prevAnalyzed,error:null};
      }
      updateDailyUI();
    } catch(err) {
      if(token!==dailyBaseVersion || reqWarehouse!==warehouse || (err && err.name==='AbortError')) return;
      const message=err && err.message ? err.message : 'เกิดข้อผิดพลาดในการโหลดยอดขายหน้าร้านรายวัน';
      dailyBase={...dailyBase,status:'error',error:message};
      if(selectedDailyMonth===currentKey || selectedDailyMonth===prevKey) {
        dailyView={status:'error',key:selectedDailyMonth,data:null,error:message};
      }
      updateDailyUI();
    }
  }
  async function loadSelectedStorefront(report,signal) {
    const iso=report.activeRange?.end;
    if(!iso || iso===R.bangkokTodayISO(report.date)) return;
    report.storefrontDay={status:'loading'};
    const wh=warehouse, selected=R.parseISODate(iso);
    const loadMonth=async ({year,month})=>{
      const key=R.monthKey(year,month), cacheKey=dailyCacheKey(wh,key);
      if(dailyBase.status==='loading' && (key===dailyBase.currentKey || key===dailyBase.prevKey)) await dailyBaseLoad;
      if(signal.aborted) return;
      if(dailyCache.has(cacheKey)) return dailyCache.get(cacheKey);
      const html=await get('/reports/table_report',R.dailyReportParams({year,month,stockId:wh}),signal);
      const parsed=R.parseDaily(html,year,month);
      if(!signal.aborted) dailyCache.set(cacheKey,parsed);
      return parsed;
    };
    try {
      const [currentMonth,prevMonth]=await Promise.all([
        loadMonth(selected),
        // The target can use sales from the same weekday in each of the last three weeks.
        selected.day<=21 ? loadMonth(R.prevMonth(selected.year,selected.month)) : null,
      ]);
      if(signal.aborted) return;
      const today=R.summarizeTodayStorefront(currentMonth,prevMonth,report.date,iso);
      report.storefrontDay={status:'ready',today,currentMonth,prevMonth};
    } catch(err) {
      if(signal.aborted) return;
      report.storefrontDay={status:'error',error:err.message};
    }
    updateDailyUI();
  }
  async function loadDailyView(key) {
    const ym=parseMonthKey(key);
    if(!ym) return;
    const token=++dailyViewVersion;
    dailyViewController?.abort();
    dailyViewController=new AbortController();
    const signal=dailyViewController.signal;
    const reqWarehouse=warehouse;
    const date=lastReport ? lastReport.date : new Date();
    dailyView={status:'loading',key:ym.key,data:null,error:null};
    updateDailyUI();
    try {
      const html=await get('/reports/table_report',R.dailyReportParams({year:ym.year,month:ym.month,stockId:reqWarehouse}),signal);
      if(token!==dailyViewVersion || reqWarehouse!==warehouse || selectedDailyMonth!==ym.key) return;
      const parsed=R.parseDaily(html,ym.year,ym.month);
      dailyCache.set(dailyCacheKey(reqWarehouse,ym.key),parsed);
      dailyView={status:'ready',key:ym.key,data:R.analyzeDailyMonth(parsed,date),error:null};
      updateDailyUI();
    } catch(err) {
      if(token!==dailyViewVersion || reqWarehouse!==warehouse || selectedDailyMonth!==ym.key || (err && err.name==='AbortError')) return;
      const message=err && err.message ? err.message : 'เกิดข้อผิดพลาดในการโหลดยอดขายหน้าร้านรายวัน';
      dailyView={status:'error',key:ym.key,data:null,error:message};
      updateDailyUI();
    }
  }
  function selectDailyMonth(key) {
    const date=lastReport ? lastReport.date : new Date();
    const allowed=R.last12Months(date);
    if(!allowed.some(m=>m.key===key)) return;
    selectedDailyMonth=key;
    userSelectedDailyMonth=true;
    dailyViewVersion++;
    dailyViewController?.abort();
    dailyViewController=null;
    const {currentKey,prevKey}=baseMonthKeys(date);
    const cached=dailyCache.get(dailyCacheKey(warehouse,key));
    if(cached) {
      const prevParsed=key===currentKey ? (dailyCache.get(dailyCacheKey(warehouse,prevKey)) || null) : null;
      dailyView={status:'ready',key,data:R.analyzeDailyMonth(cached,date,prevParsed),error:null};
      updateDailyUI();
      return;
    }
    if(key===currentKey || key===prevKey) {
      if(dailyBase.status==='loading') {
        dailyView={status:'loading',key,data:null,error:null};
        updateDailyUI();
      } else if(dailyBase.status==='error') {
        dailyView={status:'error',key,data:null,error:dailyBase.error};
        updateDailyUI();
      } else {
        loadDailyBase();
      }
      return dailyBaseLoad;
    }
    return loadDailyView(key);
  }
  function retryDaily() {
    const date=lastReport ? lastReport.date : new Date();
    const {currentKey,prevKey}=baseMonthKeys(date);
    if(dailyBase.status==='error' || dailyBase.status==='idle') loadDailyBase();
    if(lastReport?.storefrontDay?.status==='error') {
      loadSelectedStorefront(lastReport,controller.signal);
      updateDailyUI();
    }
    if(selectedDailyMonth && selectedDailyMonth!==currentKey && selectedDailyMonth!==prevKey && (dailyView.status==='error' || dailyView.status==='idle')) {
      loadDailyView(selectedDailyMonth);
    }
  }
  async function load(refresh=false, date=new Date(), onToday, warm) {
    if(!headless) {
      closeStorefront();
      hideChartLabel();
    }
    const token=++version; controller?.abort(); controller=new AbortController();
    lastReport=null;
    const year=R.bangkokDate(date).year;
    if(refresh) {
      resetMonthlyChannels();
      monthlyChannelCache.delete(warehouse);
      stockVersion++;
      stockController?.abort();
      stockState={status:'idle',data:null,error:null};
      resetDaily();
      if(!userSelectedDailyMonth || !R.last12Months(date).some(m=>m.key===selectedDailyMonth)) {
        selectedDailyMonth='';
        userSelectedDailyMonth=false;
      }
    }
    const activeRange=customRange ? {...customRange} : null;
    const activePeriod=activeRange ? null : period;
    if(onToday) {
      if(!refresh) resetDaily();
      selectedDailyMonth='';
      loadDailyBase(date,warm).then(()=>{
        if(token!==version || dailyBase.status!=='ready' || !sameTradingDay(date,new Date())) return;
        const {today,asOf}=dailyBase;
        try {
          onToday({date:today.todayISO,localTime:timeFormat.format(asOf),sales:today.todaySales,pct:today.vsLastWeekPct});
        } catch(_) { /* A disconnected preview must not fail the complete report. */ }
      });
    }
    if(!headless) {
      screen.innerHTML=`<div class="wrap">${header(date)}<section class="card pending-range" data-view="sales-range">${rangeControls(date)}</section><div class="loading" role="status">กำลังโหลดรายงาน กรุณารอสักครู่…</div></div>${tabBar()}`;
      syncViews();
      screen.setAttribute('aria-busy','true');
    }
    try {
      const reqs=[
        get('/reports/table_report',{year,stock_id:warehouse},controller.signal),
        get('/reports/table_report',{year:year-1,stock_id:warehouse},controller.signal),
        get('/reports/report2',activeRange ? R.report2Params({start:activeRange.start,end:activeRange.end,stock:warehouse}) : R.report2Params({range:activePeriod,stock:warehouse}),controller.signal),
      ];
      let prevRange=null;
      if(activeRange) {
        prevRange=R.previousPeriod(activeRange.start,activeRange.end);
        reqs.push(get('/reports/report2',R.report2Params({start:prevRange.start,end:prevRange.end,stock:warehouse}),controller.signal));
      }
      const res=await Promise.all(reqs);
      if(token!==version) return;
      const current=R.parseYear(res[0]), previous=R.parseYear(res[1]), pdata=R.parsePeriod(res[2]);
      const prevCustom=activeRange ? {range:prevRange,data:R.parsePeriod(res[3])} : null;
      warehouses=current.warehouses;
      lastReport={current,previous,pdata,prevCustom,date,activeRange,activePeriod};
      const {currentKey,prevKey,defaultKey}=baseMonthKeys(date);
      const todayISO=R.bangkokTodayISO(date);
      if(dailyBase.dateISO && (dailyBase.dateISO!==todayISO || dailyBase.closed!==R.dayClosed(date))){
        resetDaily();
        if(!userSelectedDailyMonth || !R.last12Months(date).some(m=>m.key===selectedDailyMonth)) {
          selectedDailyMonth=defaultKey;
          userSelectedDailyMonth=false;
        }
      }
      if(!selectedDailyMonth) selectedDailyMonth=defaultKey;
      prepareMonthlyChannels(date);
      if(!headless) render(lastReport);
      pumpMonthlyChannels();
      if(stockState.status==='idle') stockLoad=loadStock(headless ? date : undefined);
      if(dailyBase.status==='idle') {
        loadDailyBase();
        if(selectedDailyMonth!==currentKey && selectedDailyMonth!==prevKey && dailyView.status==='idle') {
          dailyViewLoad=loadDailyView(selectedDailyMonth);
        }
      }
      const selected=loadSelectedStorefront(lastReport,controller.signal);
      if(headless) {
        await Promise.all([stockLoad,dailyBaseLoad,dailyViewLoad,selected,monthlyChannels.promise]);
        if(token===version) {
          if(onToday) lastReport.updatedAt=dailyBase.asOf;
          return reportData();
        }
      }
    } catch(err) {
      if(token!==version) return;
      if(err.name==='AbortError' && !headless) return;
      if(onToday) resetDaily();
      lastReport=null;
      if(headless) throw err;
      screen.innerHTML=`<div class="wrap">${header(date)}<section class="card pending-range" data-view="sales-range">${rangeControls(date)}</section><section class="card error" role="alert"><h2>ยังแสดงรายงานไม่ได้</h2><p>${e(err.message)}</p><p>ข้อมูลอาจโหลดไม่ครบ หรือรูปแบบหน้า Shipnity เปลี่ยนไป กรุณาตรวจการเข้าสู่ระบบแล้วลองอีกครั้ง</p><button class="retry" data-action="retry">ลองใหม่</button><button class="original" data-action="close">ดูหน้าเดิม</button></section></div>${tabBar()}`;
      syncViews();
    } finally {if(!headless && token===version) screen.removeAttribute('aria-busy');}
  }
  function reportData() {
    const report=lastReport, {date,current,updatedAt=date}=report;
    const {s,year,months,cur,prev,online,store}=yearData(report);
    const {plan,target,campaign,drop,groups}=adviceData(report);
    const {data:daily,error:dailyError,status:dailyStatus}=dailyView;
    return {
      header:{date:R.bangkokTodayISO(date),updatedAt:updatedAt.toISOString(),localTime:timeFormat.format(updatedAt),
        warehouses:warehouseOptions(),selected:warehouse},
      todayPlan:plan.items, stockNote:plan.stockNote,
      kpis:{storefront:storefrontKpi(report),monthTarget:target ? targetData(target) : null,
        year:{sales:s.sales,change:s.salesChange,through:months.at(-1)},
        profit:{sales:s.profit,change:s.profitChange,margin:s.margin,marginChange:s.marginChange}},
      campaign,fallingChannels:drop || null,
      yearly:{year,months:R.MONTHS.map((label,i)=>({label,online:i<s.end ? online[i] : null,
        storefront:i<s.end ? store[i] : null,lastYear:s.count && i<s.end ? prev[i] : null})),
        total:s.sales,change:s.salesChange},
      monthlyTable:monthlyTable(current,s,months,cur,prev),
      daily:{months:R.last12Months(date),selected:selectedDailyMonth,status:dailyStatus,error:dailyError,data:daily},
      channels:{months:monthlyChannels.months,items:monthlyChannels.data || [],error:monthlyChannels.error || null},
      bestsellers:stockState.data?.bestsellers || [], deadStock:stockState.data?.deadStock || null,
      stockError:stockState.error, range:rangeData(report), advice:groups.map(({kind,label,items})=>({kind,label,items})),
    };
  }

  async function loadData({warehouse:wh='',date=new Date(),range='year',dailyMonth='',refresh=false,section,onToday,useWarm}={}) {
    date=new Date(date);
    if(!Number.isFinite(+date)) throw new Error('รูปแบบวันที่ไม่ถูกต้อง');
    let chosenRange=null;
    if(range && typeof range==='object') {
      const check=R.validateDateRange(range.start,range.end,date);
      if(!check.ok) throw new Error(check.error);
      const {start,end,days}=check;
      chosenRange={start,end,days};
    } else if(!Object.hasOwn(periods,range)) throw new Error('ช่วงเวลาไม่ถูกต้อง');
    const chosenMonth=R.last12Months(date).some(m=>m.key===dailyMonth) ? dailyMonth : '';
    const preview=typeof onToday==='function' && wh==='' && range==='year' && !dailyMonth && !section &&
      sameTradingDay(date,new Date());
    const warm=preview && useWarm===true && freshWarm(warmDaily,date) ? warmDaily : null;
    if(warm) warmDaily=null; // The report now owns cancellation of this read.
    else clearWarm();
    const sameDate=lastReport && sameTradingDay(date,lastReport.date);
    const sameRange=JSON.stringify(chosenRange)===JSON.stringify(customRange) && (chosenRange || range===period);
    if(!refresh && section && sameDate && sameRange && wh===warehouse) {
      const token=version;
      if(section==='stock') await (stockLoad=loadStock(date));
      if(section==='channels') {
        resetMonthlyChannels();
        monthlyChannelCache.delete(warehouse);
        prepareMonthlyChannels(lastReport.date);
        pumpMonthlyChannels();
        await monthlyChannels.promise;
      }
      if(section==='daily' || section==='storefront') {
        const switching=chosenMonth && chosenMonth!==selectedDailyMonth;
        if(switching) {
          selectedDailyMonth=chosenMonth;
          userSelectedDailyMonth=true;
          const {currentKey,prevKey}=baseMonthKeys(date);
          if(chosenMonth===currentKey || chosenMonth===prevKey) await selectDailyMonth(chosenMonth);
          else await (dailyViewLoad=loadDailyView(chosenMonth));
          if(token!==version) return null;
        }
        if(dailyBase.status==='error') await loadDailyBase();
        if(dailyView.status==='error' && ![dailyBase.currentKey,dailyBase.prevKey].includes(selectedDailyMonth) && !switching && section==='daily') {
          await (dailyViewLoad=loadDailyView(selectedDailyMonth));
        }
        if(lastReport?.storefrontDay?.status==='error') await loadSelectedStorefront(lastReport,controller.signal);
      }
      return token===version ? reportData() : null;
    }
    if(wh!==warehouse) {
      resetMonthlyChannels();
      resetDaily();
    }
    warehouse=wh;
    customRange=chosenRange;
    if(!chosenRange) period=range;
    if(selectedDailyMonth!==chosenMonth && chosenMonth && dailyView.status!=='idle') resetDaily();
    if(chosenMonth) selectedDailyMonth=chosenMonth;
    userSelectedDailyMonth=!!chosenMonth;
    return load(refresh,date,preview ? onToday : null,warm);
  }

  async function storefrontDataForDate({date,warehouse:wh,refresh=false}={}) {
    const report=lastReport;
    if(!report || wh!==warehouse || !R.parseISODate(date) || date>R.bangkokTodayISO(report.date)) {
      throw new Error('กรุณาโหลดรายงานของวันที่และคลังที่เลือกใหม่');
    }
    const now=new Date(), key=dailyCacheKey(wh,date), cached=storefrontCache.get(key);
    const closed=storefrontClosed(date,now);
    const dates=R.storefrontWindow(now,date);
    const details=!refresh && cached && now-cached.at<5*60e3 && storefrontClosed(date,cached.at)===closed
      ? cached.details : await fetchStorefront(dates,wh,controller.signal);
    if(report!==lastReport) return null;
    storefrontCache.set(key,{at:now,details});
    return {...details,date,title:storefrontTitle(date,now),closed,badge:dayLabel(closed),localTime:timeFormat.format(now),
      ...storefrontGoal(details.current.sales,popupTarget(details,wh))};
  }
  if(headless) win.BolsoReportData={load:loadData,storefront:storefrontDataForDate,warmToday,clearWarm};
  else { mount(); wirePage(); open(); load(); }
})();

;
  const shadow = document.getElementById("bolso-sales-report-root")?.shadowRoot;
  if (shadow) {
    const style = document.createElement("style");
    style.textContent = "/* Keep Android WebView text autosizing from changing the report's phone layout. */\n:host([data-bolso-webview]) {\n  -webkit-text-size-adjust: 100%;\n}\n\n@media (width < 700px) {\n  .screen { padding: 0 16px 16px; }\n  .phone-tabs {\n    position: sticky;\n    top: 0;\n    bottom: auto;\n    margin: 0 auto 12px;\n    padding: 3px;\n    gap: 2px;\n    border: 0;\n    border-radius: 12px;\n    background: #E6EBF2;\n  }\n  .phone-tabs button { min-height: 44px; border-radius: 10px; }\n  .phone-tabs svg { display: none; }\n  .phone-tabs [aria-selected=true] { background: var(--card); }\n}\n";
    shadow.appendChild(style);
  }
// ---- app: report-mobile.js
(() => {
  'use strict';

  const root = document.getElementById('bolso-sales-report-root')?.shadowRoot;
  const layout = root?.getElementById('bolso-report-layout');
  const screen = layout?.shadowRoot?.querySelector('.screen');
  if (!screen) return;

  layout.setAttribute('data-bolso-webview', '');
  // The bundle injects the app stylesheet into the outer shadow root.
  layout.shadowRoot.appendChild(root.querySelector('style'));

  function moveTabs() {
    const tabs = screen.querySelector('.phone-tabs');
    if (tabs && tabs !== screen.firstElementChild) screen.prepend(tabs);
  }

  new MutationObserver(moveTabs).observe(screen, { childList: true });
  moveTabs();
})();

;
})();
