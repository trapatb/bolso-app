(function () {
  if (window.__bolsoApp_report) return;
  window.__bolsoApp_report = true;
  var chrome = window.BolsoShim.make("report", "0.7.1");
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
  function summarizeTodayStorefront(currentMonthData, prevMonthData = null, date = new Date()) {
    const today = bangkokDate(date);
    const todayISO = bangkokTodayISO(date);
    const todayUTC = Date.UTC(today.year, today.month - 1, today.day);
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
      isPartial: !dayClosed(date),
    };
  }
  function storefrontWindow(date) {
    const today = bangkokTodayISO(date);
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
      return {day,sales:daily.get(day).sales,previousDay,previousSales:daily.get(previousDay).sales};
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

  const PAIR_ALIASES = { BFF27291: 'BFF2729', BFF27292: 'BFF2730' };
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
  if (document.getElementById('bolso-sales-report-root')) return;
  const R=globalThis.BolsoReport, S=globalThis.BolsoStock, e=R.escapeHTML;
  const win=typeof window!=='undefined' ? window : globalThis;
  const OVERLAY_Z=1000, MENU_ID='wc-navbar-container';
  const host=document.createElement('div'); host.id='bolso-sales-report-root';
  const shadow=host.attachShadow({mode:'open'});
  const style=document.createElement('style');
  style.textContent=`
    *{box-sizing:border-box}button,select,input{font:inherit;color:inherit}button,select,input[type=date]{cursor:pointer}button:focus-visible,select:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid #2454df;outline-offset:3px}
    .screen,.float,.storefront-backdrop{font-family:Thonburi,Tahoma,"Leelawadee UI","Noto Sans Thai",sans-serif;font-size:15px;line-height:1.55;color-scheme:light}
    .screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:${OVERLAY_Z};background:#f5f5f2;color:#18191b;overflow:auto;overscroll-behavior:contain;pointer-events:auto;padding:30px 40px 36px}.wrap{max-width:1600px;margin:auto}.float{position:fixed;right:24px;bottom:24px;z-index:${OVERLAY_Z};background:#18191b;color:white;border:0;border-radius:28px;padding:13px 24px;box-shadow:0 4px 20px #0003;pointer-events:auto}
    [hidden]{display:none!important}.top{display:flex;gap:18px;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;margin-bottom:16px}h1{font-size:30px;letter-spacing:-.6px;margin:0;font-weight:700}h2{font-size:17px;margin:0 0 3px}h3{font-size:15px;margin:0 0 12px}.sub,.muted{color:#737985;font-size:12px}.sub{margin:3px 0 15px}.controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px;justify-content:flex-end}.controls button,.controls select,.retry,.original{border:0;background:white;border-radius:24px;padding:10px 18px}.controls button[aria-pressed=true]{background:#18191b;color:#fff}.original{border:1px solid #ddd;font-size:12px}.control-label{font-size:12px;color:#737985;width:100%;text-align:right}.custom-range{display:flex;flex-wrap:wrap;align-items:center;gap:6px;width:100%;justify-content:flex-end}.custom-range input[type=date]{border:1px solid #dedfdb;background:white;border-radius:24px;padding:8px 14px;font-size:13px}.range-error{color:#cf3027;font-size:12px;width:100%;text-align:right}
    .kpis{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;margin:16px 0}.kpis .big{font-size:30px}.kpi-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}.kpi-sub{font-size:12px;color:#737985;margin-top:4px;font-variant-numeric:tabular-nums}.kpi-retry{border:1px solid #dedfdb;background:#fff;border-radius:16px;padding:4px 12px;font-size:12px;margin-top:8px}.card{background:#fff;border:1px solid #dedfdb;border-radius:15px;padding:22px 23px;min-width:0}.kpi-title{color:#737985;font-size:13px}.big{font-size:34px;font-weight:600;letter-spacing:-.7px;margin-top:8px;line-height:1.25;font-variant-numeric:tabular-nums}.change{font-size:13px;font-weight:600;margin-top:4px}.good{color:#008346}.bad{color:#cf3027}.neutral{color:#737985}.layout{display:grid;grid-template-columns:1fr 1fr;gap:16px}.wide{grid-column:1/-1}.chart-row{display:grid;grid-template-columns:2.23fr 1fr;gap:16px}.legend{display:flex;gap:20px;justify-content:flex-end;flex-wrap:wrap;color:#737985;font-size:12px}.dot{display:inline-block;width:10px;height:10px;margin-right:6px;border-radius:2px;background:#2454df}.dot.prev{background:#c9cdd5}.dot.weekend{background:#e3a521}.dot.partial{background:repeating-linear-gradient(-45deg,#8aa8f4,#8aa8f4 2px,#dbe5fd 2px,#dbe5fd 4px);border:1px dashed #2454df}
    .compare-grid,.mini-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:14px 0 6px}.daily-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:10px 0 18px}.daily-kpis.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.daily-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap}.daily-head .sub{margin-bottom:10px}.daily-select{border:1px solid #dedfdb;background:#fff;border-radius:24px;padding:8px 16px;font-size:13px}.compare-box,.mini-kpi{background:#f5f5f2;border-radius:12px;padding:16px 18px}.compare-box .big{font-size:28px;margin-top:6px}.mini-kpi .big{font-size:24px;margin-top:6px}.compare-prev,.cost-note{font-size:12px;color:#737985;margin-top:4px}.cost-note{font-size:12px}
    .stock-grid{display:grid;gap:16px}.stock-loading{padding:24px 0;color:#737985;font-size:13px}.stock-error p{margin:6px 0 12px}.stock-error .retry{border:1px solid #dedfdb;margin-top:4px}.badge{display:inline-block;padding:2px 10px;border-radius:12px;font-size:12px;font-weight:600;white-space:nowrap}.badge-out{background:#fadbd8;color:#b72821}.badge-urgent{background:#fff0ed;color:#cf3027}.badge-watch{background:#fff4d6;color:#9a6500}.badge-ok{background:#e6f5ed;color:#008346}.badge-partial{background:#eef2ff;color:#2454df}
    .chart-scroll{overflow-x:auto}.chart{height:290px;display:flex;gap:12px;align-items:stretch;margin:22px 0 0;padding:12px 5px 0 0;min-width:500px;background:repeating-linear-gradient(to top,transparent 0,transparent calc(25% - 1px),#eee calc(25% - 1px),#eee 25%);border-bottom:1px solid #ddd}.month{flex:1;min-width:0;display:flex;gap:3px;align-items:flex-end;justify-content:center;position:relative}.bar{width:38%;max-width:28px;border-radius:3px 3px 0 0;min-height:0;background:#2454df;position:relative}.bar.prev{background:#c9cdd5}.bar.negative{background:#cf3027}.bar span{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);font-size:12px;white-space:nowrap}.chart-labels{display:flex;gap:12px;min-width:500px;padding-right:5px}.chart-labels span{flex:1;text-align:center;font-size:12px;color:#737985;padding-top:9px}.daily-chart{height:230px;display:flex;gap:4px;align-items:stretch;margin:14px 0 0;padding:18px 24px 0;background:repeating-linear-gradient(to top,transparent 0,transparent calc(25% - 1px),#eee calc(25% - 1px),#eee 25%);border-bottom:1px solid #ddd}.daily-col{flex:1;min-width:24px;display:flex;align-items:flex-end;justify-content:center;position:relative;border-radius:4px 4px 0 0}.daily-col.weekend{background:#faf6ea}.daily-bar{width:76%;max-width:26px;border-radius:3px 3px 0 0;min-height:0;background:#2454df;position:relative}.daily-bar.weekend{background:#e3a521}.daily-bar.partial{background:repeating-linear-gradient(-45deg,#8aa8f4,#8aa8f4 4px,#dbe5fd 4px,#dbe5fd 8px);border:1.5px dashed #2454df;border-bottom:0}.daily-bar.negative{background:#cf3027}.daily-partial-tag{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);font-size:12px;color:#2454df;white-space:nowrap;padding-bottom:2px;font-weight:600}.daily-labels{display:flex;gap:4px;padding:6px 24px 0}.daily-label{flex:1;min-width:24px;text-align:center;line-height:1.25;border-radius:4px;padding:3px 0}.daily-label.weekend{background:#faf6ea;color:#9a6500}.daily-label.today{color:#2454df;font-weight:700}.daily-day{display:block;font-size:12px;font-variant-numeric:tabular-nums}.daily-dow{display:block;font-size:12px;color:#737985}.daily-label.weekend .daily-dow{color:#9a6500}.daily-label.today .daily-dow{color:#2454df}.daily-subhead{margin:20px 0 10px}.weekend-row{background:#fcfaf4}.scale{font-size:12px;color:#737985;margin:5px 0}.split{margin-top:21px}.split .big{font-size:30px}.split-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.track{height:10px;border-radius:6px;background:#f3f3f1;overflow:hidden;margin:8px 0}.fill{height:100%;background:#2454df;border-radius:6px}.fill.black{background:#18191b}.bars{display:grid;gap:16px;margin-top:18px}.bar-row{display:grid;grid-template-columns:140px minmax(40px,1fr) 100px 48px;gap:10px;align-items:center;font-size:12px}.bar-row .track{height:14px;margin:0;border-radius:4px;background:transparent}.bar-row .fill{border-radius:4px}.amber{background:#e3a521}.amount,.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.note{font-size:12px;color:#737985;border-top:1px solid #eee;margin-top:18px;padding-top:12px}.table-scroll{overflow:auto}table{width:100%;border-collapse:collapse;font-size:12px}th{font-weight:400;color:#737985;text-align:left}td,th{padding:10px 7px;border-bottom:1px solid #e0e1dd}td:first-child,th:first-child{padding-left:0}tbody tr:last-child td{border-bottom:0}.code{font-size:12px;color:#737985;overflow-wrap:anywhere}.monthly{min-width:850px}.monthly th,.monthly td{white-space:nowrap}.monthly .emphasis{font-weight:700}.empty{padding:25px 0;color:#737985}.error{max-width:700px;margin:12vh auto;padding:35px}.error h2{color:#b72821}.error button{margin:15px 8px 0 0}.loading{padding:70px 0;text-align:center;color:#737985}.status{font-size:12px;color:#737985}.product-name{overflow-wrap:anywhere;max-width:260px}
    .monthly-channel-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:14px}
    .monthly-channel-panel{min-width:0;padding-inline:12px;font-size:12px;overflow-wrap:anywhere}.monthly-channel-panel h3{margin:0 0 4px}
    .monthly-channel-chart{display:flex;margin:8px 0}.monthly-channel-month{flex:1;min-width:44px;text-align:center;font-variant-numeric:tabular-nums}
    .monthly-channel-plot{height:100px;position:relative;border-bottom:1px solid #dedfdb}
    .monthly-channel-bar{position:absolute;bottom:0;left:25%;width:50%;height:calc(var(--height) * .8);background:#2454df;border-radius:3px 3px 0 0}
    .monthly-channel-bar.negative{background:#cf3027}.monthly-channel-value{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);width:200%;padding-inline:2px;line-height:1.1;color:#18191b}
    .monthly-channel-month.partial,.monthly-channel-partial{color:#2454df;font-weight:600}
    .monthly-channel-month.partial .monthly-channel-bar{background:repeating-linear-gradient(-45deg,#8aa8f4,#8aa8f4 4px,#dbe5fd 4px,#dbe5fd 8px)}
    .monthly-channel-month.partial .negative{background:repeating-linear-gradient(-45deg,#cf3027,#cf3027 4px,#fadbd8 4px,#fadbd8 8px)}
    .monthly-channel-note{font-size:12px}
    .advice{display:grid;gap:16px;margin-bottom:16px;overflow-wrap:anywhere}
    .advice h2{font-size:28px;margin:0}.advice h3{font-size:20px;margin:0 0 12px}.advice p{margin:6px 0}
    .advice-head{display:flex;align-items:center;justify-content:space-between;gap:8px 16px;flex-wrap:wrap;margin-bottom:14px}.advice-head time{color:#606875;font-size:14px}
    .advice .advice-panel{border:0;border-radius:16px;padding:18px 20px}
    .advice-top,.advice-pair{display:grid;gap:16px}.advice-top{grid-template-columns:repeat(3,minmax(0,1fr))}.advice-pair{grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}
    .advice .today-task{border-top:6px solid #738494;padding-top:14px;min-height:230px}.advice .today-task.urgent{border-color:#cf3027}.advice .today-task.soon{border-color:#e3a521}
    .task-kind{font-size:14px;font-weight:700;color:#526273}.urgent .task-kind{color:#b72821}.soon .task-kind{color:#8b5600}
    .today-task h3{margin:7px 0 0}.today-task .advice-figure+p{margin-top:16px;color:#49515d}.advice .code{font-size:13px}.advice .advice-figure{display:block;font-size:38px;font-weight:700;line-height:1.2;margin:8px 0 14px;font-variant-numeric:tabular-nums}
    .today-task .task-note{font-size:14px;color:#606875;margin:10px 0 4px}
    .goal-head,.goal-total,.campaign-lead{display:flex;align-items:baseline;justify-content:space-between;gap:8px 16px;flex-wrap:wrap}
    .goal-total,.campaign-lead{justify-content:flex-start}.goal-total span,.goal-stats span{color:#606875}
    .advice .track{height:14px;background:#eceeea;margin:2px 0 18px}.advice .fill{background:#008346}.advice .fill.behind{background:#cf3027}
    .goal-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.goal-stats span{font-size:13px}.goal-stats strong{display:block;font-size:24px;line-height:1.35}
    .advice-campaign{background:#18191B;color:#fff}.advice-campaign .advice-figure{color:#ffd66f}.campaign-lead p{color:#e0e1e3}
    .campaign-row{display:flex;justify-content:space-between;gap:8px 16px;background:#2a2b2e;border-radius:10px;padding:9px 14px;margin-top:8px}.campaign-row strong{color:#ff998e;white-space:nowrap}
    .drop-row{display:grid;grid-template-columns:minmax(105px,1fr) minmax(72px,.65fr) minmax(105px,1.25fr) minmax(0,4fr);align-items:center;gap:10px;padding:14px 0;border-bottom:1px solid #dedfdb}.drop-row:last-child{border:0;padding-bottom:4px}.drop-row .badge{justify-self:start;font-size:14px}.drop-row span{color:#49515d}.drop-row .badge{color:#b72821}
    .advice-pills{display:flex;flex-wrap:wrap;gap:12px}.advice-toggle{border:0;border-radius:24px;padding:8px 18px;font-size:15px;font-weight:700}.advice-toggle[aria-expanded=true]{box-shadow:inset 0 0 0 2px currentColor}.advice-toggle::after{content:" ▾"}.advice-toggle[aria-expanded=true]::after{content:" ▴"}
    .campaign-toggle{background:#2a2b2e;color:#fff;margin-top:10px}.campaign-toggle:focus-visible{outline-color:#ffd66f}
    .advice article{border-top:1px solid #dedfdb;padding:10px 0}.advice article:first-child{margin-top:14px}.advice article p{line-height:1.6}.advice ul{padding-inline-start:24px;margin:10px 0}
    .kpis .storefront-kpi{display:flex;flex-direction:column;padding:0}
    .storefront-trigger{display:block;flex:1;width:100%;padding:22px 23px;border:0;border-radius:inherit;background:none;text-align:left}
    .storefront-kpi .kpi-retry{align-self:flex-start;margin:-14px 23px 14px}
    .storefront-trigger .big,.storefront-trigger .kpi-sub,.storefront-trigger .change{display:block}
    .storefront-trigger .badge,.storefront-hint{font-size:12px}.storefront-hint{display:block;color:#2454df;text-decoration:underline;margin-top:8px}
    .storefront-backdrop{position:fixed;right:0;bottom:0;left:0;z-index:${OVERLAY_Z};display:flex;justify-content:center;align-items:center;padding:14px;background:#18191b66;pointer-events:auto;color:#18191b}
    .storefront-dialog{width:min(100%,900px);max-height:100%;overflow:auto;overscroll-behavior:contain;padding:0 22px 22px;overflow-wrap:anywhere}
    .storefront-head{position:sticky;top:0;z-index:1;background:#fff;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:12px 4px;border-bottom:1px solid #dedfdb}
    .storefront-head h2{font-size:22px}.storefront-head .original,.storefront-dialog .retry{font-size:15px;border:1px solid #dedfdb;padding:6px 12px}
    .storefront-dialog section{margin:12px 0}.storefront-dialog h3{font-size:16px;margin:0 0 5px}.storefront-dialog p{margin:4px 0}.storefront-dialog table{font-size:14px}.storefront-dialog td,.storefront-dialog th{padding-block:6px}.storefront-dialog .badge,.storefront-dialog .code{font-size:12px}
    .storefront-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.storefront-pair section,.payment-box{background:#f5f5f2;border-radius:12px;padding:10px 12px}.storefront-dialog .storefront-pair section{margin:8px 0 0}
    .payment-box strong{display:block}.storefront-dialog progress{width:100%;height:12px;accent-color:#2454df}.storefront-more{margin-top:6px}
    .storefront-legend{justify-content:flex-start;gap:8px 16px}.storefront-legend .dot.prev{background:#a5afbf}
    .storefront-plot{display:flex;gap:4px;padding-top:6px;font-size:12px}.storefront-col{flex:1;min-width:36px;text-align:center;white-space:nowrap}
    .storefront-bars{height:86px;position:relative;display:flex;justify-content:center;gap:3px;background:linear-gradient(to top,#dedfdb 1px,transparent 1px)}
    .storefront-bars.signed{background:linear-gradient(to top,transparent calc(50% - 1px),#dedfdb calc(50% - 1px),#dedfdb 50%,transparent 50%)}
    .storefront-bar-slot{width:40%;max-width:26px;position:relative}.storefront-col time{display:block;padding-top:3px}
    .storefront-bar{position:absolute;bottom:0;width:100%;border-radius:3px 3px 0 0;background:#2454df}
    .signed .storefront-bar{bottom:50%}.signed .storefront-bar.negative{bottom:auto;top:50%;border-radius:0 0 3px 3px}
    .storefront-bar.prev,.storefront-bar.hour{background:#a5afbf}.storefront-bar.peak{background:#2454df}.storefront-bar.negative{background:#cf3027}.storefront-bar.negative.peak{background:#a51e18;outline:1px solid #18191b}
    .storefront-bar.partial{background:repeating-linear-gradient(-45deg,#7193ee,#7193ee 3px,#dbe5fd 3px,#dbe5fd 6px);border:1px dashed #2454df}
    .storefront-bar.partial.negative{background:repeating-linear-gradient(-45deg,#cf3027,#cf3027 3px,#fadbd8 3px,#fadbd8 6px);border-color:#cf3027}
    .storefront-col.peak time{color:#2454df;font-weight:700}
    @media(max-width:480px){.storefront-summary{grid-template-columns:1fr}}
    @media(max-width:1320px){.kpis{grid-template-columns:repeat(3,minmax(0,1fr))}}
    @media(width < 1300px){.monthly-channel-grid{grid-template-columns:1fr}}
    @media(max-width:1150px){.screen{padding:24px}.layout,.chart-row{grid-template-columns:1fr}.kpis,.daily-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.big{font-size:30px}.wide{grid-column:auto}.controls,.custom-range{justify-content:flex-start}.control-label,.range-error{text-align:left}}
    @media(width < 900px){.advice-top,.advice-pair{grid-template-columns:1fr;grid-auto-flow:row}}
    @media(max-width:600px){.screen{padding:14px}.kpis,.compare-grid,.mini-kpis,.daily-kpis,.daily-kpis.cols-2{grid-template-columns:1fr}.card{padding:18px}.drop-row{grid-template-columns:minmax(0,1fr) auto auto}.drop-action{grid-column:1/-1}.goal-stats strong{font-size:19px}.storefront-trigger{padding:18px}.card.storefront-dialog{padding:0 14px 14px}h1{font-size:24px}.bar-row{grid-template-columns:90px minmax(30px,1fr) 85px 40px;gap:5px}.controls button{padding:8px 12px}}
  `;
  const screen=document.createElement('section'); screen.className='screen'; screen.setAttribute('aria-label','รายงานยอดขายใหม่');
  const reopen=document.createElement('button'); reopen.className='float'; reopen.textContent='รายงานใหม่'; reopen.hidden=true;
  const storefront=document.createElement('div'); storefront.className='storefront-backdrop'; storefront.hidden=true;
  const dialog=document.createElement('div'); dialog.className='card storefront-dialog';
  dialog.setAttribute('role','dialog'); dialog.setAttribute('aria-modal','true'); dialog.setAttribute('aria-labelledby','storefront-title');
  const dialogHead=document.createElement('header'); dialogHead.className='storefront-head';
  dialogHead.innerHTML='<h2 id="storefront-title">หน้าร้านวันนี้</h2><div class="controls"><button type="button" class="original" data-action="refresh-storefront">รีเฟรช</button><button type="button" class="original" data-action="close-storefront" aria-label="ปิดหน้าร้านวันนี้">✕</button></div>';
  const dialogBody=document.createElement('div');
  dialog.append(dialogHead,dialogBody);
  dialog.setAttribute('tabindex','0');
  storefront.append(dialog);
  shadow.append(style,screen,reopen,storefront);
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
  const resizeObserver=ResizeObs ? new ResizeObs(()=>syncMenuOffset()) : null;
  function syncMenuOffset() {
    const menu=document.getElementById(MENU_ID);
    if(menu!==observedMenu) {
      if(resizeObserver && observedMenu && typeof resizeObserver.unobserve==='function') resizeObserver.unobserve(observedMenu);
      observedMenu=menu || null;
      if(resizeObserver && observedMenu && typeof resizeObserver.observe==='function') resizeObserver.observe(observedMenu);
    }
    if(opened) applyOffset(menuTop(observedMenu));
  }
  applyOffset(0);
  document.documentElement.append(host);
  if(typeof win.addEventListener==='function') win.addEventListener('resize',syncMenuOffset);
  const mutationObserver=MutationObs ? new MutationObs(()=>syncMenuOffset()) : null;
  if(mutationObserver && document.documentElement && typeof mutationObserver.observe==='function') {
    mutationObserver.observe(document.documentElement,{childList:true,subtree:true});
  }
  const gqlClient=S.createGraphQLClient({fetchFn:(u,o)=>fetch(u,o),origin:location.origin});
  const storefrontCache=new Map();
  let storefrontRequest=null, storefrontData=null, storefrontItemsOpen=false;
  let saved=[],savedScroll={x:0,y:0},version=0,controller=null,warehouses=[];
  let stockVersion=0,stockController=null,stockState={status:'idle',data:null,error:null};
  let dailyBaseVersion=0,dailyBaseController=null,dailyViewVersion=0,dailyViewController=null;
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
    period=null;
    customRange={start:check.start,end:check.end,days:check.days};
    load();
  }
  reopen.addEventListener('click',()=>{open();screen.querySelector('button')?.focus();});
  screen.addEventListener('click',ev=>{
    const button=ev.target.closest('button'); if(!button) return;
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
    if(button.dataset.period && (customRange || button.dataset.period!==period)) {
      customRange=null; rangeError=''; period=button.dataset.period; load();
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
  screen.addEventListener('keydown',ev=>{if(ev.key==='Escape' && storefront.hidden) close();});
  function storefrontEscape(ev) {
    if(ev.key==='Escape' && !storefront.hidden) {
      ev.preventDefault();
      ev.stopPropagation();
      closeStorefront();
    }
  }
  if(typeof win.addEventListener==='function') win.addEventListener('keydown',storefrontEscape,true);
  storefront.addEventListener('click',ev=>{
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
    storefront.hidden=true;
    screen.inert=false;
    storefrontRequest?.abort();
    storefrontRequest=null;
    storefrontData=null;
    if(opened) screen.querySelector('[data-action="open-storefront"]')?.focus({preventScroll:true});
  }
  async function loadStorefront(refresh=false) {
    const wh=warehouse, now=new Date(), dates=R.storefrontWindow(now);
    const cached=storefrontCache.get(wh);
    storefrontRequest?.abort();
    storefrontRequest=null;
    if(!refresh && cached?.details.today===dates.today && now-cached.at<5*60e3 && R.dayClosed(cached.at)===R.dayClosed(now)) {
      storefrontData=cached;
      renderStorefront();
      return;
    }
    const request=new AbortController();
    storefrontRequest=request;
    storefrontData=null;
    storefrontCache.delete(wh);
    dialogBody.innerHTML='<p class="loading" role="status">กำลังโหลดรายละเอียดหน้าร้าน…</p>';
    try {
      const orders=await gqlClient.fetchAllPages(S.STOREFRONT_QUERY,{s:dates.start,e:dates.end},'orderList',request.signal);
      if(request!==storefrontRequest || wh!==warehouse) return;
      if(R.bangkokTodayISO()!==dates.today) {
        loadStorefront();
        return;
      }
      storefrontData={at:now,details:R.storefrontDetails(orders,dates,wh)};
      storefrontCache.set(wh,storefrontData);
      renderStorefront();
    } catch(err) {
      if(request!==storefrontRequest || wh!==warehouse) return;
      request.abort();
      dialogBody.innerHTML=`<div role="alert"><p class="bad">โหลดรายละเอียดหน้าร้านไม่สำเร็จ</p><p>${e(err.message)}</p></div><button type="button" class="retry" data-action="retry-storefront">ลองใหม่</button>`;
    } finally {
      if(request===storefrontRequest) storefrontRequest=null;
    }
  }
  const dayLabel=closed=>closed?'ปิดยอดแล้ว':'ยังไม่จบวัน';
  const dayBadge=closed=>`<span class="badge ${closed?'badge-ok':'badge-partial'}">${dayLabel(closed)}</span>`;
  function renderStorefront() {
    if(!storefrontData) return;
    const {at,details}=storefrontData;
    const closed=R.dayClosed(at);
    const {today,current,previous,driver,items,payments,chart,hours,topHours}=details;
    const {year,month}=R.parseISODate(today);
    const lastYear=lastReport && R.bangkokDate(lastReport.date).year===year ? lastReport.previous.rows['ขายหน้าร้าน'][month-1] : null;
    const {target,basis}=R.storefrontTarget(details,lastYear,dailyBase.currentMonth);
    const money=value=>value===null ? '-' : e(R.money(value));
    const gap=target-current.sales;
    const targetStatus=gap>0 ? (closed?'ขาดเป้า ':'เหลืออีก ')+money(gap)
      : gap<0 ? (closed?'ถึงเป้าแล้ว · ':'')+'เกินเป้า '+money(-gap)
      : target>0 || closed ? 'ถึงเป้าแล้ว' : 'ฐานเฉลี่ยไม่เป็นบวก';
    const num=value=>value===null ? '-' : e(value.toLocaleString('th-TH'));
    const hourLabel=hour=>String(hour).padStart(2,'0')+':00 น.';
    const atTime=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(at);
    const peak=new Set(topHours.map(h=>h.hour));
    const firstHour=hours.findIndex(h=>h.bills);
    const visibleHours=firstHour<0 ? [] : hours.slice(firstHour,hours.findLastIndex(h=>h.bills)+1);
    const plot=(label,columns)=>{
      const amounts=columns.flatMap(c=>c.bars.map(b=>b.sales));
      const max=Math.max(1,...amounts.map(Math.abs)), signed=amounts.some(x=>x<0);
      return `<div class="chart-scroll" tabindex="0" role="region" aria-label="${e(label)}"><div class="storefront-plot">${columns.map(c=>
        `<div class="storefront-col ${c.peak?'peak':''}"><div class="storefront-bars ${signed?'signed':''}">
          ${c.bars.map(b=>`<div class="storefront-bar-slot" role="img" aria-label="${e(b.tooltip)}" title="${e(b.tooltip)}">
            <div class="storefront-bar ${b.cls} ${b.sales<0?'negative':''}" style="height:${Math.abs(b.sales)/max*(signed?50:100)}%"></div></div>`).join('')}
          </div><time>${e(c.label)}</time></div>`).join('')}</div></div>`;
    };
    const weekChart=plot('ยอดขาย 7 วันเทียบสัปดาห์ก่อน',chart.map(d=>{
      const day=R.parseISODate(d.day);
      const isToday=d.day===today;
      return {label:day.day+' '+R.MONTHS[day.month-1],bars:[
        {sales:d.sales,cls:isToday && !closed?'partial':'',tooltip:R.formatThaiDate(d.day)+' · '+R.money(d.sales)+(isToday?' · '+dayLabel(closed):'')},
        {sales:d.previousSales,cls:'prev',tooltip:R.formatThaiDate(d.previousDay)+' · '+R.money(d.previousSales)},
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
    dialogBody.innerHTML=`
      <p class="muted">${e(whName)} · ข้อมูล ณ ${e(atTime)} · ${dayLabel(closed)}</p>
      ${current.bills?'':'<p>วันนี้ยังไม่มีบิลหน้าร้าน</p>'}
      <div class="storefront-pair storefront-summary"><section><h3>เป้าวันนี้</h3><p>ขายแล้ว <strong>${money(current.sales)}</strong> · เป้า ${money(target)}</p>
        <progress aria-label="ความคืบหน้าเป้าวันนี้" max="100" value="${target>0?Math.max(0,Math.min(100,current.sales/target*100)):0}"></progress>
        <p>${targetStatus} · ${e(basis)}</p></section>
      <section><h3>จำนวนบิลและยอดเฉลี่ยต่อบิล</h3>
        <p>วันนี้ <strong>${num(current.bills)} บิล</strong> · เฉลี่ย <strong>${money(current.average)}</strong></p>
        <p>วันเดียวกันสัปดาห์ก่อน ${num(previous.bills)} บิล · เฉลี่ย ${money(previous.average)}</p><p>${e(driver)}</p></section></div>
      <section><h3>ของที่ขายวันนี้</h3>${items.length ? `<div class="table-scroll"><table><thead><tr>
        <th scope="col">สินค้า / รหัส</th><th scope="col" class="num">ขาย (ชิ้น)</th><th scope="col" class="num">คงเหลือ</th>
        </tr></thead><tbody>${itemRows(items.slice(0,6))}</tbody>${extraItems}</table></div>
        ${extraItems ? `<button type="button" class="kpi-retry storefront-more" data-action="more-storefront-items" aria-controls="storefront-extra-items" aria-expanded="${storefrontItemsOpen}">${storefrontItemsOpen?'ดูน้อยลง':`ดูทั้งหมด (${items.length})`}</button>` : ''}`
        : '<p>วันนี้ยังไม่มีรายการสินค้าที่ขาย</p>'}</section>
      <section><h3>ช่องทางชำระเงิน</h3><div class="storefront-pair">${[cash,transfer].map(p=>
        `<div class="payment-box">${e(p.name)}<strong>${money(p.sales)}</strong><span>${num(p.bills)} บิล</span></div>`).join('')}</div>
        ${unknown.bills ? `<p>ไม่ระบุ · ${money(unknown.sales)} · ${num(unknown.bills)} บิล</p>` : ''}</section>
      <section><h3>กราฟ 7 วันล่าสุด</h3><div class="legend storefront-legend"><span><i class="dot"></i>7 วันล่าสุด</span>
        <span><i class="dot prev"></i>วันเดียวกันสัปดาห์ก่อน</span><span><i class="dot${closed?'':' partial'}"></i>วันนี้${dayLabel(closed)}</span></div>${weekChart}</section>
      <section><h3>ช่วงเวลาที่ขายดี</h3><p>ยอดสะสม 28 วันตามเวลาไทย</p>
        <p>${topHours.length ? 'แนะนำให้จัดพนักงานเพิ่มช่วง '+e(topHours.map(h=>hourLabel(h.hour)).join(', ')) : 'ยังไม่มีบิลหน้าร้านในช่วง 28 วันนี้'}</p>
        ${hourChart}</section>`;

  }

  function header(year, date) {
    const todayISO=R.bangkokTodayISO(date || new Date());
    const opts=[{id:'',name:'ทุกคลัง'},...warehouses.filter(w=>w.id!=='')];
    if(warehouse && !opts.some(w=>w.id===warehouse)) opts.push({id:warehouse,name:'คลังที่เลือก ('+warehouse+')'});
    return `<header class="top"><div><h1>BOLSO · รายงานยอดขาย ${year+543}</h1><div class="muted">ข้อมูลจาก Shipnity · วันที่ ${e(new Intl.DateTimeFormat('th-TH',{timeZone:'Asia/Bangkok',dateStyle:'medium'}).format(date || new Date()))}</div></div><div class="controls"><span class="control-label">ช่วงข้อมูลช่องทาง สินค้า และหมวดสินค้า</span>${Object.entries(periods).map(([k,v])=>`<button data-period="${k}" aria-pressed="${!customRange && k===period}">${v}</button>`).join('')}<select id="warehouse" aria-label="เลือกคลังสินค้า">${opts.map(w=>`<option value="${e(w.id)}" ${w.id===warehouse?'selected':''}>${e(w.name)}</option>`).join('')}</select><button class="original" data-action="close">ดูหน้าเดิม</button><div class="custom-range"><input type="date" id="custom-start" value="${e(draftStart)}" max="${e(todayISO)}" aria-label="วันเริ่มต้น"><span class="muted">ถึง</span><input type="date" id="custom-end" value="${e(draftEnd)}" max="${e(todayISO)}" aria-label="วันสิ้นสุด"><button type="button" data-action="custom-range" aria-pressed="${Boolean(customRange)}">ดูช่วงนี้</button></div><div class="range-error" id="range-error" role="alert" ${rangeError?'':'hidden'}>${e(rangeError)}</div></div></header>`;
  }
  function change(n,points=false) {return `<div class="change ${n===null?'neutral':n>=0?'good':'bad'}">${n===null?'-':(n>=0?'▲ ':'▼ ')+e(points ? Math.abs(n).toFixed(1)+' จุด' : R.percent(Math.abs(n)))}${n===null?' ไม่มีฐานเปรียบเทียบ':' จากปีก่อน'}</div>`;}
  function periodChange(n) {return n===null ? '<div class="change neutral">-</div>' : `<div class="change ${n>=0?'good':'bad'}">${n>=0?'▲ ':'▼ '}${e(R.percent(Math.abs(n)))} จากช่วงก่อนหน้า</div>`;}
  function card(title,body,sub='',cls='') {return `<section class="card ${cls}"><h2>${e(title)}</h2>${sub?`<p class="sub">${e(sub)}</p>`:''}${body}</section>`;}
  function bars(items,category=false) {
    if(!items.length) return '<p class="empty">ไม่มีข้อมูลในช่วงที่เลือก</p>';
    const grouped=R.topGroups(items), total=R.sum(items.map(x=>x.value)), max=Math.max(...grouped.map(x=>Math.abs(x.value)),1);
    return `<div class="bars">${grouped.map(x=>`<div class="bar-row"><span>${e(x.name)}</span><div class="track"><div class="fill ${x.name===(category?'ไม่ระบุหมวด':'ไม่ระบุ')?'amber':''}" style="width:${Math.min(100,Math.abs(x.value)/max*100)}%"></div></div><span class="amount">${e(R.money(x.value))}</span><span class="amount muted">${e(R.percent(R.ratio(x.value,total)))}</span></div>`).join('')}</div>`;
  }
  function rangeLabelOf(activeRange, activePeriod) {
    return activeRange ? R.formatThaiRange(activeRange.start, activeRange.end) : periods[activePeriod];
  }
  const adviceOpen=new Set();
  const adviceMoney=value=>value===null ? '-' : e(R.money(value,0));
  function adviceCard(report) {
    const stockData=stockState.status==='ready' ? stockState.data : null;
    const {prevMonth,currentMonth}=dailyBase;
    const tips=R.advice(report.current,report.previous,report.pdata,report.date,stockData,{prevMonth,currentMonth},monthlyChannels,stockState.status);
    const plan=R.todayPlan(tips,stockState.status);
    const date=R.bangkokTodayISO(report.date);
    const today=`<section><div class="advice-head"><h2>ทำวันนี้ 3 ข้อ</h2><time datetime="${e(date)}">${e(R.formatThaiDate(date))}${stockData?' · สต็อกรวมทุกคลัง':''}</time></div>
      ${plan.stockNote ? `<p class="today-stock-note" role="status">${e(plan.stockNote)}</p>` : ''}
      ${plan.items.length ? `<div class="advice-top">${plan.items.map((t,i)=>`<section class="card advice-panel today-task ${e(t.tone)}">
        <div class="task-kind">${i+1} · ${e(t.label)}</div><h3>${e(t.title)}</h3>
        ${t.sku ? `<div class="code">${e(t.sku)}</div>` : ''}<strong class="advice-figure">${e(t.headline)}</strong>
        <p>${e(t.fact || t.detail)}</p><p class="task-note">${e(t.note || t.action)}</p></section>`).join('')}</div>`
        : '<p class="muted">ยังไม่มีรายการที่ต้องทำวันนี้</p>'}</section>`;
    const target=tips.find(t=>t.id==='monthly-target');
    const campaign=tips.find(t=>t.id==='campaign');
    const drop=tips.find(t=>t.id==='channel-drop');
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
    const groups=[['bad','ต้องแก้','badge-urgent'],['good','ทำได้ดี','badge-ok'],['todo','ข้อมูลต้องเติม','badge-watch']].map(([kind,label,cls])=>{
      const items=tips.filter(t=>t!==target && t!==campaign && t!==drop && t.kind===kind);
      const body=items.map(t=>`<article><strong>${e(t.title)}</strong>${tipBody(t)}${t.items ?
        `<ul>${t.items.map(item=>`<li><strong>${e(item.title)}</strong>${tipBody(item)}</li>`).join('')}</ul>` : ''}</article>`).join('');
      return [toggle(kind,`${label} (${items.length})`,cls),rows(kind,body || '<p class="muted">ยังไม่มีข้อสรุปตามเกณฑ์จากข้อมูลที่แสดง</p>')];
    });
    return `<section class="advice">${today}<div class="advice-pair">${target ? adviceTarget(target) : ''}${campaignBody}</div>${dropBody}
      <section class="card advice-panel"><h3>คำแนะนำอื่น (กดเพื่อดู)</h3><div class="advice-pills">${groups.map(g=>g[0]).join('')}</div>${groups.map(g=>g[1]).join('')}</section></section>`;
  }
  function adviceTarget({month:{sold,target,needed,average,remainingDays},kind,reached,detail,action}) {
    const onPace=kind==='good', percent=sold/target*100, progress=Math.max(0,Math.min(100,percent));
    return `<section class="card advice-panel" title="${e(detail+' · '+action)}"><div class="goal-head"><h3>เป้าเดือนนี้</h3>
      <span class="badge ${onPace?'badge-ok':'badge-urgent'}">${reached?'ถึงเป้า':onPace?'ตามแผน':'ต้องเร่ง'}</span></div>
      <div class="goal-total"><strong class="advice-figure">${adviceMoney(sold)}</strong><span>จาก ${adviceMoney(target)} (${e(R.percent(percent))})</span></div>
      <div class="track" role="progressbar" aria-label="ความคืบหน้าเป้าเดือนนี้" aria-valuenow="${progress}" aria-valuetext="${e(R.percent(percent))}">
        <div class="fill ${onPace?'':'behind'}" style="width:${progress}%"></div></div>
      <div class="goal-stats"><div><span>ต้องขายวันละ</span><strong>${adviceMoney(needed)}</strong></div>
        <div><span>ตอนนี้เฉลี่ยวันละ</span><strong class="${onPace && average!==null?'good':''}">${adviceMoney(average)}</strong></div>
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
  function dailyKpiInner() {
    const closed=dailyBase.closed ?? R.dayClosed(lastReport.date);
    const title=`<span class="kpi-head"><span class="kpi-title">หน้าร้านวันนี้</span>${dayBadge(closed)}</span>`;
    const button=body=>`<button type="button" class="storefront-trigger" data-action="open-storefront" aria-haspopup="dialog">${title}${body}<span class="storefront-hint">ดูรายละเอียด</span></button>`;
    if(dailyBase.status==='idle' || dailyBase.status==='loading') {
      return button('<span class="big muted">…</span><span class="kpi-sub">กำลังโหลดยอดขายรายวัน…</span>');
    }
    if(dailyBase.status==='error') {
      return button(`<span class="big muted">-</span><span class="change bad">โหลดข้อมูลรายวันไม่สำเร็จ</span><span class="kpi-sub">${e(dailyBase.error)}</span>`)+
        '<button type="button" class="kpi-retry" data-action="retry-daily">ลองใหม่</button>';
    }
    const t=dailyBase.today, dow=t.todayDay.weekdayFull;
    const lwTitle=`เทียบวัน${dow}ที่ ${R.formatThaiDate(t.lastWeekISO)} (${R.money(t.lastWeekSales)})`;
    const pct=t.vsLastWeekPct, arrow=pct>0?'▲ ':pct<0?'▼ ':'';
    return button(`<span class="big">${e(R.money(t.todaySales))}</span><span class="kpi-sub">เมื่อวาน ${e(R.money(t.yesterdaySales))}</span>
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
      boxes.push(`<div class="mini-kpi"><div class="kpi-head"><div class="kpi-title">วันนี้</div>${dayBadge(closed)}</div><div class="big">${d.todayDay?e(R.money(d.todayDay.storefront)):'-'}</div><div class="compare-prev">${d.todayDay?e(R.formatThaiDate(d.todayDay.iso))+' (วัน'+e(d.todayDay.weekdayFull)+')':'-'}</div></div>`);
      boxes.push(`<div class="mini-kpi"><div class="kpi-title">เมื่อวาน</div><div class="big">${d.yesterdayDay?e(R.money(d.yesterdayDay.storefront)):'-'}</div><div class="compare-prev">${d.yesterdayDay?e(R.formatThaiDate(d.yesterdayDay.iso))+' (วัน'+e(d.yesterdayDay.weekdayFull)+')':'-'}</div></div>`);
    }
    boxes.push(`<div class="mini-kpi"><div class="kpi-title">เฉลี่ยต่อวัน</div><div class="big">${d.averagePerDay===null?'-':e(R.money(d.averagePerDay))}</div><div class="compare-prev">${d.completeCount?'จาก '+d.completeCount+' วันที่จบแล้ว':'ยังไม่มีวันที่จบแล้วในเดือนนี้'}</div></div>`);
    boxes.push(`<div class="mini-kpi"><div class="kpi-title">วันที่ขายดีที่สุด</div><div class="big">${d.bestDay?e(R.money(d.bestDay.storefront)):'-'}</div><div class="compare-prev">${d.bestDay?e(R.formatThaiDate(d.bestDay.iso))+' (วัน'+e(d.bestDay.weekdayFull)+')':'ยังไม่มีวันที่จบแล้วในเดือนนี้'}</div></div>`);
    const summaryHtml=`<div class="daily-kpis ${d.isCurrentMonth?'':'cols-2'}">${boxes.join('')}</div>`;
    const max=d.scaleMax, minW=Math.max(320,d.visibleDays.length*28);
    const legendHtml=`<div class="legend"><span><i class="dot"></i>จันทร์–ศุกร์</span><span><i class="dot weekend"></i>เสาร์–อาทิตย์</span>${d.isCurrentMonth?`<span><i class="dot${closed?(d.todayDay.isWeekend?' weekend':''):' partial'}"></i>วันนี้ (${dayLabel(closed)})</span>`:''}</div>`;
    const scaleHtml=`<div class="scale">ขนาดแท่งตามมูลค่า · สูงสุด ${e(R.money(max))} · ชี้ที่แท่งเพื่อดูยอดขาย${d.isCurrentMonth?' · แสดงเฉพาะวันที่จบแล้วและวันนี้ (ไม่แสดงวันในอนาคต)':''}</div>`;
    const barsHtml=d.visibleDays.length
      ? `<div class="chart-scroll"><div class="daily-chart" style="min-width:${minW}px" role="img" aria-label="กราฟยอดขายหน้าร้านรายวัน ${e(d.label)}">${d.visibleDays.map(day=>{
          const pctH=Math.abs(day.storefront)/max*90;
          const partial=day.status==='partial';
          const hStyle=partial ? `height:${Math.max(4,pctH)}%` : (day.storefront===0 ? 'height:0%' : `height:${pctH}%;min-height:2px`);
          const barCls=`daily-bar${day.isWeekend?' weekend':''}${partial?' partial':''}${day.storefront<0?' negative':''}`;
          const tip=`${R.formatThaiDate(day.iso)} (วัน${day.weekdayFull}) · ${R.money(day.storefront)}${day.isToday?' · '+dayLabel(closed):''}`;
          return `<div class="daily-col${day.isWeekend?' weekend':''}${day.isToday?' today':''}" title="${e(tip)}"><div class="${barCls}" style="${hStyle}" title="${e(tip)}">${partial?`<span class="daily-partial-tag">${dayLabel(false)}</span>`:''}</div></div>`;
        }).join('')}</div><div class="daily-labels" style="min-width:${minW}px">${d.visibleDays.map(day=>`<div class="daily-label${day.isWeekend?' weekend':''}${day.isToday?' today':''}"><span class="daily-day">${day.day}</span><span class="daily-dow">${e(day.weekdayShort)}</span></div>`).join('')}</div></div>`
      : '<p class="empty">ไม่มีข้อมูลรายวันในเดือนที่เลือก</p>';
    const weekdayRows=d.weekdayStats.map(w=>{
      const mark=w.isBest ? '<span class="badge badge-ok">สูงสุด</span>' : (w.isWeakest ? '<span class="badge badge-urgent">ต่ำสุด</span>' : '<span class="muted">-</span>');
      return `<tr class="${w.isWeekend?'weekend-row':''}"><td>วัน${e(w.name)}</td><td class="num">${w.count} วัน</td><td class="num">${w.average===null?'-':e(R.money(w.average))}</td><td>${mark}</td></tr>`;
    }).join('');
    const weekdayHtml=`<h3 class="daily-subhead">เฉลี่ยยอดขายหน้าร้านตามวันในสัปดาห์</h3><div class="table-scroll"><table class="weekday-table"><thead><tr><th>วัน</th><th class="num">จำนวนวันที่จบแล้ว</th><th class="num">เฉลี่ยต่อวัน</th><th>อันดับ</th></tr></thead><tbody>${weekdayRows}</tbody></table></div>`;
    return summaryHtml+legendHtml+scaleHtml+barsHtml+weekdayHtml;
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
    if(!lastReport) return;
    renderStorefront();
    const kpiSlot=screen.querySelector('#bolso-daily-kpi-slot');
    const adviceSlot=screen.querySelector('#bolso-advice-slot');
    const dailyBodySlot=screen.querySelector('#bolso-daily-body-slot');
    if(kpiSlot && adviceSlot && dailyBodySlot) {
      const hadFocus=shadow.activeElement?.dataset.action==='open-storefront';
      kpiSlot.innerHTML=dailyKpiInner();
      if(hadFocus) kpiSlot.querySelector('[data-action="open-storefront"]')?.focus({preventScroll:true});
      adviceSlot.innerHTML=adviceCard(lastReport);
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
      const bars=months.map(({label,partial},i)=>{
        const value=panel.values[i];
        const tip=`${label} ${R.money(value)}${partial?' · ยังไม่จบเดือน':''}`;
        return `<div class="monthly-channel-month${partial?' partial':''}" title="${e(tip)}" role="img" aria-label="${e(tip)}"><div class="monthly-channel-plot"><div class="monthly-channel-bar${value<0?' negative':''}" style="--height:${panel.heights[i]}%"><span class="monthly-channel-value">${e(R.compactSales(value))}</span></div></div>${e(label)}</div>`;
      }).join('');
      const comparison=before ? `${latest.label} เทียบ ${before.label}` : 'เทียบสองเดือนเต็มล่าสุด';
      const change=panel.change;
      return `<article class="mini-kpi monthly-channel-panel"><h3>${e(panel.name)}</h3><div><strong>${e(R.money(panel.total))}</strong> สะสมปีนี้ · ${e(R.percent(panel.share))} ของทุกช่องทาง</div><div class="chart-scroll" tabindex="0" role="group" aria-label="กราฟรายเดือน ${e(panel.name)}"><div class="monthly-channel-chart">${bars}</div></div><div class="monthly-channel-partial">${e(current.label)} ยังไม่จบเดือน</div><div class="change ${change===null?'neutral':change<0?'bad':'good'}">${e(comparison)} · ${change>0?'+':''}${e(R.percent(change))}</div></article>`;
    }).join('')}</div>`;
  }
  function updateMonthlyChannelsUI() {
    if(!lastReport) return;
    const slot=screen.querySelector('#bolso-monthly-channels-slot');
    const adviceSlot=screen.querySelector('#bolso-advice-slot');
    if(slot && adviceSlot) {
      slot.innerHTML=monthlyChannelBody();
      adviceSlot.innerHTML=adviceCard(lastReport);
    } else render(lastReport);
  }
  function comparisonCard(report) {
    if(!report.activeRange || !report.prevCustom) return '';
    const cmp=R.comparePeriods(report.pdata,report.prevCustom.data);
    const curLabel=R.formatThaiRange(report.activeRange.start,report.activeRange.end);
    const prevLabel=R.formatThaiRange(report.prevCustom.range.start,report.prevCustom.range.end);
    const boxes=[
      ['ยอดขาย',R.money(cmp.sales),cmp.salesChange,'ช่วงก่อนหน้า '+R.money(cmp.prevSales)],
      ['กำไร',R.money(cmp.profit),cmp.profitChange,'ช่วงก่อนหน้า '+R.money(cmp.prevProfit)],
      ['จำนวนชิ้น',cmp.pieces.toLocaleString('th-TH')+' ชิ้น',cmp.piecesChange,'ช่วงก่อนหน้า '+cmp.prevPieces.toLocaleString('th-TH')+' ชิ้น'],
    ];
    return card('เปรียบเทียบช่วงที่เลือกกับช่วงก่อนหน้า',`<div class="compare-grid">${boxes.map(([title,val,delta,prevText])=>`<div class="compare-box"><div class="kpi-title">${e(title)}</div><div class="big">${e(val)}</div>${periodChange(delta)}<div class="compare-prev">${e(prevText)}</div></div>`).join('')}</div>`,`${curLabel} เทียบช่วงก่อนหน้า ${prevLabel} (${report.activeRange.days} วัน) · ปิดออเดอร์แล้ว นับตามวันโอน`,'wide');
  }
  function statusBadge(status) {
    const cls=status==='หมด'?'badge-out':status==='สั่งด่วน'?'badge-urgent':status==='เฝ้าดู'?'badge-watch':'badge-ok';
    return `<span class="badge ${cls}">${e(status)}</span>`;
  }
  function stockCards() {
    if(stockState.status==='idle' || stockState.status==='loading') {
      return card('สินค้าขายดี กับสต็อก','<div class="stock-loading" role="status">กำลังโหลดข้อมูลสต็อกและออเดอร์ 30/90 วันจาก Shipnity…</div>','20 อันดับตามจำนวนชิ้นที่ขายได้ใน 30 วันล่าสุด · รวมทุกคลัง · ไม่เปลี่ยนตามช่วงวันที่หรือคลังที่เลือก')
        + card('สินค้าไม่ขยับ','<div class="stock-loading" role="status">กำลังโหลดข้อมูลสต็อกและออเดอร์ 90 วันจาก Shipnity…</div>','สินค้าที่มีสต็อกแต่ไม่มียอดขายใน 90 วันล่าสุด · รวมทุกคลัง · ไม่เปลี่ยนตามช่วงวันที่หรือคลังที่เลือก');
    }
    if(stockState.status==='error') {
      return card('สินค้าขายดี กับสต็อก · สินค้าไม่ขยับ',`<div class="stock-error" role="alert"><p class="bad">โหลดข้อมูลสต็อกไม่สำเร็จ: ${e(stockState.error)}</p><p class="muted">รายงานยอดขายด้านบนยังใช้งานได้ตามปกติ · ไม่แสดงตารางสินค้าเพื่อป้องกันข้อมูลคลาดเคลื่อน</p><button type="button" class="retry" data-action="retry-stock">ลองใหม่</button></div>`,'รวมทุกคลัง · ข้อมูลคงที่ 30 และ 90 วันล่าสุด · ไม่เปลี่ยนตามช่วงวันที่หรือคลังที่เลือก');
    }
    const {bestsellers, deadStock}=stockState.data;
    const bestBody=bestsellers.length
      ? `<div class="table-scroll"><table><thead><tr><th>สินค้า / รหัส</th><th class="num">ขาย 30 วัน</th><th class="num">สต็อกรวม</th><th class="num">พอขาย (วัน)</th><th>สถานะ</th><th class="num">ควรเติม</th></tr></thead><tbody>${bestsellers.map(it=>`<tr><td class="product-name">${e(it.name)}<div class="code">${e(it.codeLabel)}</div></td><td class="num">${e(it.sold30.toLocaleString('th-TH'))}</td><td class="num">${e(it.available.toLocaleString('th-TH'))}</td><td class="num">${e(it.daysLeft.toLocaleString('th-TH',{maximumFractionDigits:1}))}</td><td>${statusBadge(it.status)}</td><td class="num">${it.restock>0?e(it.restock.toLocaleString('th-TH')):'-'}</td></tr>`).join('')}</tbody></table></div>`
      : '<p class="empty">ไม่มียอดขายสินค้าใน 30 วันล่าสุด</p>';
    const bestCard=card('สินค้าขายดี กับสต็อก',bestBody,'20 อันดับตามจำนวนชิ้นที่ขายได้ใน 30 วันล่าสุด · รวมทุกคลัง · ไม่เปลี่ยนตามช่วงวันที่หรือคลังที่เลือก · ควรเติม = ให้พอขาย 30 วัน');

    const missingSummary=deadStock.missingCostPieces>0
      ? `ไม่รวม ${deadStock.missingCostPieces.toLocaleString('th-TH')} ชิ้นที่ไม่มีต้นทุนบันทึก`
      : 'บันทึกต้นทุนครบทุกชิ้น (ไม่มีต้นทุน 0 ชิ้น)';
    const deadSummary=`<div class="mini-kpis"><div class="mini-kpi"><div class="kpi-title">จำนวนรายการ</div><div class="big">${e(deadStock.itemCount.toLocaleString('th-TH'))} รายการ</div></div><div class="mini-kpi"><div class="kpi-title">จำนวนชิ้นรวม</div><div class="big">${e(deadStock.totalPieces.toLocaleString('th-TH'))} ชิ้น</div></div><div class="mini-kpi"><div class="kpi-title">มูลค่าต้นทุนรวม</div><div class="big">${e(R.money(deadStock.totalValue))}</div><div class="cost-note">${e(missingSummary)}</div></div></div>`;
    const deadTable=deadStock.items.length
      ? `<div class="table-scroll"><table><thead><tr><th>สินค้า / รหัส</th><th class="num">สต็อกรวม</th><th class="num">มูลค่าต้นทุน</th></tr></thead><tbody>${deadStock.items.map(it=>{
          const valCell=it.valuedPieces===0
            ? '<span class="muted">ไม่มีต้นทุน</span>'
            : e(R.money(it.value))+(it.missingCostPieces>0?`<div class="cost-note">ไม่รวม ${e(it.missingCostPieces.toLocaleString('th-TH'))} ชิ้นไม่มีต้นทุน</div>`:'');
          return `<tr><td class="product-name">${e(it.name)}<div class="code">${e(it.codeLabel)}</div></td><td class="num">${e(it.pieces.toLocaleString('th-TH'))}</td><td class="num">${valCell}</td></tr>`;
        }).join('')}</tbody></table></div>`
      : '<p class="empty">ไม่มีสินค้าไม่ขยับใน 90 วันล่าสุด</p>';
    const deadCard=card('สินค้าไม่ขยับ',deadSummary+deadTable+'<p class="note">หมายเหตุ: สินค้าที่เพิ่งรับเข้าใหม่และยังไม่มียอดขายอาจแสดงอยู่ในรายการนี้ด้วย</p>','สินค้าที่มีสต็อกแต่ไม่มียอดขายใน 90 วันล่าสุด · รวมทุกคลัง · ไม่เปลี่ยนตามช่วงวันที่หรือคลังที่เลือก · แสดง 20 อันดับตามมูลค่าต้นทุน');
    return bestCard+deadCard;
  }
  function updateStockUI() {
    if(!lastReport) return;
    const adviceSlot=screen.querySelector('#bolso-advice-slot');
    const stockSlot=screen.querySelector('#bolso-stock-slot');
    if(adviceSlot && stockSlot) {
      adviceSlot.innerHTML=adviceCard(lastReport);
      stockSlot.innerHTML=stockCards();
    } else {
      render(lastReport);
    }
  }
  function render(report) {
    const {current,previous,pdata,date,activeRange,activePeriod}=report;
    const s=R.summarize(current,previous,date), year=s.clock.year, months=R.MONTHS.slice(0,s.end);
    const range=s.count ? `${months[0]}–${months[months.length-1]} · เฉพาะเดือนที่จบแล้ว เทียบช่วงเดียวกันปี ${year+542}` : 'ม.ค. เดือนปัจจุบันยังไม่ครบเดือน · ไม่มีการเปรียบเทียบ';
    const recent=`${s.end-s.recentStart} เดือน${s.count?'เต็มล่าสุด':'ปัจจุบัน'} (${R.MONTHS[s.recentStart]}–${R.MONTHS[s.end-1]})`;
    const kpis=[['ยอดขายรวม',R.money(s.sales),s.salesChange],['กำไรขั้นต้น',R.money(s.profit),s.profitChange],['อัตรากำไรขั้นต้น',R.percent(s.margin),s.marginChange,true],[recent,R.money(s.recentSales),s.recentChange]];
    const label=rangeLabelOf(activeRange,activePeriod);
    const advice=`<div id="bolso-advice-slot">${adviceCard(report)}</div>`;
    const cur=current.rows['ยอดขายรวม'].slice(0,s.end), prev=previous.rows['ยอดขายรวม'].slice(0,s.end), max=Math.max(1,...cur.map(Math.abs),...(s.count?prev.map(Math.abs):[]));
    const chart=card('ยอดขายรายเดือน',`<div class="legend"><span><i class="dot"></i>${year+543}</span>${s.count?`<span><i class="dot prev"></i>${year+542}</span>`:''}</div><div class="scale">ขนาดแท่งตามมูลค่า · สูงสุด ${e(R.money(max))} · ตัวเลขติดลบใช้สีแดง</div><div class="chart-scroll"><div class="chart" role="img" aria-label="กราฟยอดขายรายเดือน ตัวเลขฉบับเต็มอยู่ในตารางรายเดือนด้านล่าง">${cur.map((n,i)=>`<div class="month">${s.count?`<div class="bar prev ${prev[i]<0?'negative':''}" style="height:${Math.abs(prev[i])/max*90}%" title="${e(months[i]+' '+(year+542)+' '+R.money(prev[i]))}"></div>`:''}<div class="bar ${n<0?'negative':''}" style="height:${Math.abs(n)/max*90}%" title="${e(months[i]+' '+(year+543)+' '+R.money(n))}"><span>${e(new Intl.NumberFormat('th-TH',{notation:'compact',maximumFractionDigits:0}).format(n))}</span></div></div>`).join('')}</div><div class="chart-labels">${months.map(m=>`<span>${m}</span>`).join('')}</div></div>`, 'รายปี · '+range);
    const split=card('ออนไลน์ / หน้าร้าน',['ออนไลน์','ขายหน้าร้าน'].map((name,i)=>{
      const n=s.total(name), old=s.total(name,0,s.end,true), share=R.ratio(n,s.sales);
      return `<div class="split"><div class="muted">${name}</div><div class="split-head"><div class="big">${e(R.money(n))}</div>${change(s.count?R.pct(n,old):null)}</div><div class="track"><div class="fill ${i?'black':''}" style="width:${Math.max(0,Math.min(100,share??0))}%"></div></div><div class="muted">${e(R.percent(share))} ของยอดขาย</div></div>`;
    }).join(''),'รายปี · '+range);
    const compare=comparisonCard(report);
    const channels=card('ช่องทางขาย',bars(pdata.channels)+'<p class="note">หน้านี้นับยอดตามวันโอน / ออเดอร์ที่ปิดแล้ว ยอดจึงอาจต่างจากตัวเลขรายเดือน</p>',label+' · ปิดออเดอร์แล้ว นับตามวันโอน · รวม '+R.money(R.sum(pdata.channels.map(x=>x.value))));
    const products=[...pdata.products].sort((a,b)=>b.sales-a.sales).slice(0,8);
    const productCard=card('สินค้าขายสูงสุด',products.length?`<div class="table-scroll"><table><thead><tr><th>สินค้า / รหัส</th><th class="num">ชิ้น</th><th class="num">ยอดขาย</th><th class="num">กำไร</th></tr></thead><tbody>${products.map(p=>`<tr><td class="product-name">${e(p.name)}<div class="code">${e(p.code)}</div></td><td class="num">${e(p.qty.toLocaleString('th-TH'))}</td><td class="num">${e(R.money(p.sales))}</td><td class="num ${p.profit<0?'bad':''}">${e(R.money(p.profit))}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ไม่มีสินค้าในช่วงที่เลือก</p>',label+' · 8 อันดับตามยอดขาย แยกตามรหัส');
    const category=card('หมวดสินค้า',bars(pdata.categories,true),label+' · สัดส่วนยอดขาย','wide');
    const stockSection=`<div id="bolso-stock-slot" class="wide stock-grid">${stockCards()}</div>`;
    const monthlyRows=R.LABELS.map(name=>`<tr class="${['ยอดขายรวม','กำไรขั้นต้น'].includes(name)?'emphasis':''}"><td>${name}</td>${current.rows[name].slice(0,s.end).map(n=>`<td class="num">${e(n.toLocaleString('th-TH',{maximumFractionDigits:2}))}</td>`).join('')}<td class="num">${e(s.total(name).toLocaleString('th-TH',{maximumFractionDigits:2}))}</td></tr>`);
    monthlyRows.splice(3,0,`<tr><td>เทียบปีก่อน</td>${cur.map((n,i)=>{const p=s.count?R.pct(n,prev[i]):null;return `<td class="num ${p===null?'':p>=0?'good':'bad'}">${e(R.percent(p))}</td>`;}).join('')}<td class="num">${e(R.percent(s.salesChange))}</td></tr>`);
    monthlyRows.push(`<tr><td>อัตรากำไรขั้นต้น</td>${cur.map((n,i)=>`<td class="num">${e(R.percent(R.ratio(current.rows['กำไรขั้นต้น'][i],n)))}</td>`).join('')}<td class="num">${e(R.percent(s.margin))}</td></tr>`);
    const monthly=card('ตารางรายเดือน '+(year+543),`<div class="table-scroll"><table class="monthly"><thead><tr><th>รายการ</th>${months.map(m=>`<th class="num">${m}</th>`).join('')}<th class="num">รวม</th></tr></thead><tbody>${monthlyRows.join('')}</tbody></table></div>`,'รายปี · '+range,'wide');
    const dailyKpi=`<section id="bolso-daily-kpi-slot" class="card storefront-kpi">${dailyKpiInner()}</section>`;
    const dailySection=`<div id="bolso-daily-card-slot" class="wide">${dailyCard(report)}</div>`;
    const monthlyChannelsSection=card('ยอดขายรายเดือนแยกช่องทาง',`<div id="bolso-monthly-channels-slot">${monthlyChannelBody()}</div><p class="note monthly-channel-note">แต่ละกราฟใช้ยอดสูงสุดของช่องทางนั้นเป็นสเกล · นับตามวันโอนของออเดอร์ที่ปิดแล้ว ยอดจึงอาจต่างจากตารางรายเดือน</p>`,'ม.ค. ถึงวันนี้ตามเวลาไทย · ตามคลังที่เลือก · ไม่เปลี่ยนตามปุ่มช่วงเวลาหรือช่วงวันที่กำหนดเอง','wide');
    screen.innerHTML=`<div class="wrap">${header(year,date)}<p class="sub">หน้าร้านวันนี้ใช้ยอดรายวันตามคลังที่เลือก · ตัวชี้วัดรายปี กราฟรายเดือน และออนไลน์ / หน้าร้าน: ${e(range)} · ไม่เปลี่ยนตามช่วงวันที่ที่เลือก</p><div class="kpis">${dailyKpi}${kpis.map(([title,value,delta,points])=>`<section class="card"><div class="kpi-title">${e(title)}</div><div class="big">${e(value)}</div>${change(delta,points)}</section>`).join('')}</div>${advice}<div class="layout"><div class="chart-row wide">${chart}${split}</div>${dailySection}${monthlyChannelsSection}${compare}${channels}${productCard}${category}${stockSection}${monthly}</div></div>`;
  }
  async function get(path, params, signal) {
    const url=new URL(path,location.origin); Object.entries(params).forEach(([k,v])=>{if(v!=='')url.searchParams.set(k,v);});
    if(url.origin!=='https://www.shipnity.com' || url.origin!==location.origin) throw new Error('ที่อยู่รายงานไม่ถูกต้อง');
    let response;
    try { response=await fetch(url.href,{method:'GET',credentials:'same-origin',redirect:'error',cache:'no-store',signal}); }
    catch (error) { if(error && error.name==='AbortError') throw error; throw new Error('เชื่อมต่อ Shipnity ไม่สำเร็จ กรุณาตรวจอินเทอร์เน็ตและการเข้าสู่ระบบ'); }
    if(!response.ok) throw new Error('โหลดรายงานไม่สำเร็จ (รหัส '+response.status+')');
    try { return await response.text(); }
    catch (error) { if(error && error.name==='AbortError') throw error; throw new Error('เชื่อมต่อ Shipnity ไม่สำเร็จ กรุณาตรวจอินเทอร์เน็ตและการเข้าสู่ระบบ'); }
  }
  function prepareMonthlyChannels(date) {
    const dateISO=R.bangkokTodayISO(date);
    if(monthlyChannels?.dateISO===dateISO) return;
    monthlyChannels?.controller?.abort();
    const months=R.monthlyChannelRanges(date), cached=monthlyChannelCache.get(warehouse);
    monthlyChannels=cached?.dateISO===dateISO
      ? {months,status:'ready',...cached}
      : {dateISO,months,status:'loading',controller:new AbortController(),next:0,done:0,results:[]};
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
        monthlyChannelCache.set(stock,{dateISO:state.dateISO,data:state.data,drops:state.drops});
      }
      updateMonthlyChannelsUI();
    } catch(err) {
      if(state!==monthlyChannels || state.status!=='loading') return;
      state.status='error';
      state.error=err.message;
      state.controller.abort();
      updateMonthlyChannelsUI();
    } finally {
      monthlyChannelActive--;
      pumpMonthlyChannels();
    }
  }
  async function loadStock() {
    const token=++stockVersion;
    stockController?.abort();
    stockController=new AbortController();
    const wasIdle=stockState.status==='idle';
    stockState={status:'loading',data:null,error:null};
    if(!wasIdle) updateStockUI();
    try {
      const data=await gqlClient.loadStockData(stockController.signal,new Date());
      if(token!==stockVersion) return;
      stockState={status:'ready',data,error:null};
      updateStockUI();
    } catch(err) {
      if(token!==stockVersion || (err && err.name==='AbortError')) return;
      stockState={status:'error',data:null,error:err && err.message ? err.message : 'เกิดข้อผิดพลาดในการโหลดข้อมูลสต็อก'};
      updateStockUI();
    }
  }
  async function loadDailyBase() {
    const token=++dailyBaseVersion;
    dailyBaseController?.abort();
    dailyBaseController=new AbortController();
    const signal=dailyBaseController.signal;
    const reqWarehouse=warehouse;
    const date=lastReport ? lastReport.date : new Date();
    const dateISO=R.bangkokTodayISO(date);
    const {now,prev,currentKey,prevKey,defaultKey}=baseMonthKeys(date);
    if(!selectedDailyMonth) selectedDailyMonth=defaultKey;
    const wasIdle=dailyBase.status==='idle';
    dailyBase={status:'loading',today:null,prevMonth:null,currentKey,prevKey,dateISO,closed:R.dayClosed(date),error:null};
    if(selectedDailyMonth===currentKey || selectedDailyMonth===prevKey) {
      dailyView={status:'loading',key:selectedDailyMonth,data:null,error:null};
    }
    if(!wasIdle) updateDailyUI();
    try {
      const [curParsed,prevHtml]=await Promise.all([
        get('/reports/table_report',R.dailyReportParams({year:now.year,month:now.month,stockId:reqWarehouse}),signal).then(html=>{
          const parsed=R.parseDaily(html,now.year,now.month);
          if(token===dailyBaseVersion && reqWarehouse===warehouse) {
            dailyBase.currentMonth=parsed;
            updateDailyUI();
          }
          return parsed;
        }),
        get('/reports/table_report',R.dailyReportParams({year:prev.year,month:prev.month,stockId:reqWarehouse}),signal),
      ]);
      if(token!==dailyBaseVersion || reqWarehouse!==warehouse) return;
      const prevParsed=R.parseDaily(prevHtml,prev.year,prev.month);
      const today=R.summarizeTodayStorefront(curParsed,prevParsed,date);
      const prevAnalyzed=R.analyzeDailyMonth(prevParsed,date);
      dailyCache.set(dailyCacheKey(reqWarehouse,currentKey),curParsed);
      dailyCache.set(dailyCacheKey(reqWarehouse,prevKey),prevParsed);
      dailyBase={...dailyBase,status:'ready',today,prevMonth:prevAnalyzed};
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
      return;
    }
    loadDailyView(key);
  }
  function retryDaily() {
    const date=lastReport ? lastReport.date : new Date();
    const {currentKey,prevKey}=baseMonthKeys(date);
    if(dailyBase.status==='error' || dailyBase.status==='idle') loadDailyBase();
    if(selectedDailyMonth && selectedDailyMonth!==currentKey && selectedDailyMonth!==prevKey && (dailyView.status==='error' || dailyView.status==='idle')) {
      loadDailyView(selectedDailyMonth);
    }
  }
  async function load() {
    closeStorefront();
    const token=++version; controller?.abort(); controller=new AbortController();
    lastReport=null;
    const date=new Date(), year=R.bangkokDate(date).year;
    const activeRange=customRange ? {...customRange} : null;
    const activePeriod=period;
    screen.innerHTML=`<div class="wrap">${header(year,date)}<div class="loading" role="status">กำลังโหลดรายงาน กรุณารอสักครู่…</div></div>`;
    screen.setAttribute('aria-busy','true');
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
      render(lastReport);
      pumpMonthlyChannels();
      if(stockState.status==='idle') loadStock();
      if(dailyBase.status==='idle') {
        loadDailyBase();
        if(selectedDailyMonth!==currentKey && selectedDailyMonth!==prevKey && dailyView.status==='idle') {
          loadDailyView(selectedDailyMonth);
        }
      }
    } catch(err) {
      if(token!==version || err.name==='AbortError') return;
      lastReport=null;
      screen.innerHTML=`<div class="wrap">${header(year,date)}<section class="card error" role="alert"><h2>ยังแสดงรายงานไม่ได้</h2><p>${e(err.message)}</p><p>ข้อมูลอาจโหลดไม่ครบ หรือรูปแบบหน้า Shipnity เปลี่ยนไป กรุณาตรวจการเข้าสู่ระบบแล้วลองอีกครั้ง</p><button class="retry" data-action="retry">ลองใหม่</button><button class="original" data-action="close">ดูหน้าเดิม</button></section></div>`;
    } finally {if(token===version) screen.removeAttribute('aria-busy');}
  }
  open(); load();
})();

;
  const shadow = document.getElementById("bolso-sales-report-root")?.shadowRoot;
  if (shadow) {
    const style = document.createElement("style");
    style.textContent = ":host {\n  --report-bg: #f2f4f7;\n  --report-border: #e6e8ec;\n  --report-line: #eceef1;\n  --report-text: #1d2129;\n  --report-muted: #5b6270;\n}\n\n:host :is(.screen, .storefront-dialog) {\n  color: var(--report-text);\n  font-size: 15px;\n  line-height: 1.5;\n  overflow-wrap: break-word;\n  word-break: normal;\n}\n\n:host .screen {\n  --report-page-padding: 16px;\n  padding: 0 var(--report-page-padding) 24px;\n  background: var(--report-bg);\n  overflow-x: hidden;\n}\n\n:host .screen > .wrap { padding-top: 12px; }\n\n:host :is(.kpis, .layout, .chart-row, .compare-grid, .mini-kpis, .daily-kpis, .daily-kpis.cols-2,\n          .monthly-channel-grid, .advice-top, .advice-pair) {\n  grid-template-columns: minmax(0, 1fr);\n  gap: 12px;\n}\n\n:host :is(.stock-grid, .advice) { gap: 12px; }\n:host .advice-pair { grid-auto-flow: row; }\n:host .advice .today-task { min-height: 0; }\n\n:host .card:not(.storefront-kpi, .storefront-dialog) {\n  padding: 16px;\n  border: 1px solid var(--report-border);\n}\n\n:host .storefront-trigger { padding: 16px; }\n:host :is(.storefront-kpi, .storefront-dialog) { border-color: var(--report-border); }\n:host :is(.compare-box, .mini-kpi, .storefront-pair section, .payment-box, .track, .daily-col.weekend,\n          .daily-label.weekend, .weekend-row, .advice .track) { background: var(--report-bg); }\n\n:host .screen h1 { font-size: 20px; font-weight: 700; margin: 0; letter-spacing: normal; }\n:host :is(.screen h2, .advice h2, .storefront-head h2) { font-size: 18px; font-weight: 700; margin: 0 0 8px; }\n:host :is(.screen h3, .advice h3, .storefront-dialog h3) { font-size: 16px; font-weight: 600; margin: 0 0 8px; }\n:host :is(h1, h2, h3) { line-height: 1.25; }\n:host :is(.screen .big, .advice .advice-figure) {\n  font-size: 28px;\n  font-weight: 700;\n  line-height: 1.25;\n  letter-spacing: normal;\n  font-variant-numeric: tabular-nums;\n}\n\n:host :is(.sub, .muted, .code, .neutral, .kpi-title, .kpi-sub, .compare-prev, .cost-note, .empty,\n          .note, .legend, .scale, .chart-labels span, .daily-dow, .status, th) {\n  color: var(--report-muted);\n  font-size: 13px;\n}\n\n:host :is(.advice, .monthly-channel-panel, .code, .product-name) {\n  overflow-wrap: break-word;\n  word-break: normal;\n}\n\n:host :is(.screen .sub, .daily-head .sub) { margin: 0 0 12px; }\n:host .screen :is(p.sub, .report-subtitle[aria-expanded=\"false\"] > span) {\n  display: -webkit-box;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  overflow: hidden;\n}\n:host .screen .report-subtitle {\n  display: flex;\n  align-items: flex-end;\n  gap: 6px;\n  width: 100%;\n  border: 0;\n  padding: 0;\n  background: none;\n  text-align: start;\n}\n:host .report-subtitle::after {\n  content: \"อ่านต่อ ▾\" / \"\";\n  font-size: 12px;\n  white-space: nowrap;\n}\n:host .report-subtitle[aria-expanded=\"true\"]::after { content: \"ย่อ ▴\" / \"\"; }\n:host .top { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; margin-bottom: 8px; }\n:host .top > div:first-child { display: flex; align-items: baseline; gap: 8px; justify-content: space-between; }\n:host .top > div:first-child .muted { white-space: nowrap; }\n\n:host .top .controls {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto auto;\n  gap: 4px;\n  justify-content: stretch;\n}\n\n:host :is(.top .control-label, .custom-range > .muted) { display: none; }\n:host :is(.report-periods, .report-jumps) {\n  display: flex;\n  gap: 4px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n:host :is(.report-periods, .report-jumps)::-webkit-scrollbar { display: none; }\n:host :is(.report-periods, .top .custom-range, .top .range-error) { grid-column: 1 / -1; }\n:host .top .custom-range {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;\n  gap: 4px;\n}\n:host .top .range-error { text-align: left; }\n:host :is(button, select, input[type=\"date\"], .monthly-channel-panel summary) {\n  min-height: 40px;\n  max-width: 100%;\n}\n:host button { min-width: 40px; }\n:host :is(.top .controls button, .top .controls select, .top input[type=\"date\"], .report-chip, .report-more) {\n  border: 1px solid var(--report-border);\n  padding: 4px 8px;\n  background: #fff;\n  border-radius: 24px;\n  font-size: 13px;\n  line-height: 1.5;\n}\n:host :is(.top .controls button, .report-chip) { white-space: nowrap; }\n:host :is(.report-periods button, .report-chip) { flex: 0 0 auto; }\n:host :is(.top #warehouse, .top input[type=\"date\"]) { width: 100%; min-width: 0; }\n:host .top :is(button[aria-pressed=\"true\"], .report-range-toggle[aria-expanded=\"true\"]),\n:host .report-jumps .report-chip[aria-current] {\n  background: var(--report-text);\n  color: #fff;\n  border-color: var(--report-text);\n}\n:host :is(.top button, .top select, .top input, .report-chip):focus-visible { outline-offset: -3px; }\n\n:host .report-jumps {\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  background: var(--report-bg);\n  margin: 0 calc(-1 * var(--report-page-padding)) 8px;\n  padding: 4px var(--report-page-padding) 8px;\n  border-bottom: 1px solid var(--report-border);\n  box-shadow: 0 2px 6px #1d212912;\n}\n\n:host :is(.chart-scroll, .table-scroll) { max-width: 100%; overflow-x: auto; }\n:host .chart-scroll[data-more-left] { --report-fade-left: transparent; }\n:host .chart-scroll[data-more-right] { --report-fade-right: transparent; }\n:host .chart-scroll:is([data-more-left], [data-more-right]) {\n  mask-image: linear-gradient(to right, var(--report-fade-left, #000), #000 16px,\n    #000 calc(100% - 16px), var(--report-fade-right, #000));\n}\n\n:host .monthly-channel-panel { padding: 0 12px; font-size: 13px; }\n:host .monthly-channel-panel details[open] { padding-bottom: 12px; }\n:host .monthly-channel-panel summary {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n}\n:host .monthly-channel-panel summary::-webkit-details-marker { display: none; }\n:host .monthly-channel-panel summary::before { content: \"▸\" / \"\"; color: var(--report-muted); }\n:host .monthly-channel-panel details[open] summary::before { content: \"▾\" / \"\"; }\n:host .monthly-channel-panel summary h3 {\n  flex: 1;\n  margin: 0;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  padding-block: 2px;\n}\n:host .monthly-channel-panel summary strong { font-size: 16px; white-space: nowrap; }\n\n:host .bar-row {\n  grid-template-columns: minmax(0, 1fr) minmax(16px, .5fr) auto auto;\n  gap: 8px;\n  font-size: 13px;\n}\n:host .goal-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }\n:host .amount { font-size: 16px; }\n\n:host :is(.screen, .storefront-dialog) :is(th, td) {\n  height: 44px;\n  padding: 8px;\n  border-bottom-color: var(--report-line);\n}\n:host td.num { font-size: 16px; }\n:host table.monthly { border-collapse: separate; border-spacing: 0; }\n:host .monthly :is(th, td):first-child {\n  position: sticky;\n  left: 0;\n  z-index: 1;\n  background: white;\n  box-shadow: 1px 0 var(--report-line);\n  font-size: 13px;\n}\n\n:host .report-products { display: block; position: relative; overflow: visible; }\n:host .report-products thead {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n}\n:host .report-products tbody { display: grid; gap: 10px; }\n:host .report-products tbody tr {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n  padding: 14px;\n  border: 1px solid var(--report-line);\n  border-radius: 12px;\n}\n:host .screen .report-products td {\n  min-width: 0;\n  height: auto;\n  padding: 0;\n  border: 0;\n  white-space: normal;\n  text-align: left;\n  font-size: 16px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n:host .report-products td:not(.product-name)::before {\n  content: attr(data-label) / \"\";\n  display: block;\n  font-size: 13px;\n  font-weight: 400;\n  color: var(--report-muted);\n}\n:host .screen .report-products .product-name {\n  grid-column: 1 / -1;\n  max-width: none;\n  font-size: 15px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid var(--report-line);\n}\n:host .report-products .code { font-weight: 400; }\n:host .report-more { margin-top: 12px; width: 100%; }\n";
    shadow.appendChild(style);
  }
// ---- app: report-mobile.js
(() => {
  'use strict';

  function jumpLabel(title) {
    const label = title.split(' · ')[0].trim();
    const short = {
      'ยอดขายรายเดือนแยกช่องทาง': 'รายเดือนแยกช่องทาง',
      'ยอดขายหน้าร้านรายวัน': 'หน้าร้านรายวัน',
      'เปรียบเทียบช่วงที่เลือกกับช่วงก่อนหน้า': 'เทียบช่วงก่อนหน้า',
    };
    return short[label] || label;
  }

  const extraRows = (rows) => Array.from(rows).slice(10);
  const columnLabels = (headers) => Array.from(headers, (header) => header.textContent.trim());

  if (typeof document === 'undefined') {
    module.exports = { jumpLabel, extraRows, columnLabels };
    return;
  }

  const root = document.getElementById('bolso-sales-report-root')?.shadowRoot;
  const screen = root?.querySelector('.screen');
  if (!screen) return;

  const storefront = root.querySelector('.storefront-backdrop');
  const startedCharts = new WeakSet();
  let jumpBar, activeChip, rangeToggle, rangeOpen, frame, nextSectionId = 0;
  let sections = [];

  function button(label, className) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = className;
    element.textContent = label;
    return element;
  }

  function enhanceHeader() {
    const header = screen.querySelector('.top');
    const range = header?.querySelector('.custom-range');
    if (!range) return;
    const error = header.querySelector('#range-error');
    if (!header.contains(rangeToggle)) {
      rangeOpen = false;
      const controls = header.querySelector('.controls');
      const periods = document.createElement('div');
      periods.className = 'report-periods';
      periods.setAttribute('role', 'group');
      periods.setAttribute('aria-label', controls.querySelector('.control-label').textContent);
      periods.append(...controls.querySelectorAll('[data-period]'));

      range.id = 'report-custom-dates';
      rangeToggle = button('📅 กำหนดเอง', 'report-range-toggle');
      rangeToggle.setAttribute('aria-controls', range.id);
      rangeToggle.addEventListener('click', () => {
        rangeOpen = !rangeOpen;
        enhanceHeader();
      });
      controls.prepend(periods);
      range.before(rangeToggle);

      const date = header.querySelector('.muted');
      date.title = date.textContent;
      date.textContent = date.textContent.split(' · วันที่ ').pop();
      const title = header.querySelector('h1');
      const year = title.textContent.match(/ \d{4}$/)?.[0];
      if (year && date.textContent.endsWith(year)) title.textContent = title.textContent.slice(0, -year.length);
    }
    const required = range.querySelector('button').getAttribute('aria-pressed') === 'true' || !error.hidden;
    range.hidden = !(rangeOpen || required);
    rangeToggle.disabled = required;
    rangeToggle.setAttribute('aria-expanded', String(!range.hidden));
  }

  function updateJumpBar() {
    const headings = [...screen.querySelectorAll('h2')].filter((heading) => heading.getClientRects().length);
    if (headings.length === sections.length && headings.every((heading, index) => heading === sections[index].heading)) return;

    const oldScroll = jumpBar?.scrollLeft || 0;
    sections = [];
    activeChip = null;
    jumpBar?.remove();
    jumpBar = null;
    if (!headings.length) return;

    jumpBar = document.createElement('nav');
    jumpBar.className = 'report-jumps';
    jumpBar.setAttribute('aria-label', 'ไปที่ส่วนของรายงาน');
    sections = headings.map((heading) => {
      const target = heading.closest('.card') || heading.parentElement;
      const chip = button(jumpLabel(heading.textContent), 'report-chip');
      target.id ||= 'report-section-' + nextSectionId++;
      chip.setAttribute('aria-controls', target.id);
      chip.addEventListener('click', () => {
        const top = screen.scrollTop + target.getBoundingClientRect().top - screen.getBoundingClientRect().top;
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
        screen.scrollTo({ top: top - jumpBar.offsetHeight - 8, behavior });
      });
      jumpBar.append(chip);
      return { heading, target, chip };
    });
    screen.querySelector('.top').after(jumpBar);
    jumpBar.scrollLeft = oldScroll;
  }

  function scheduleHighlight() {
    if (frame || !sections.length) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!sections.length || screen.hidden) return;
      const line = jumpBar.getBoundingClientRect().bottom + 9;
      let current = sections[0];
      for (const section of sections) {
        if (section.target.getBoundingClientRect().top > line) break;
        current = section;
      }
      if (screen.scrollTop > 0 && screen.scrollHeight - screen.clientHeight - screen.scrollTop < 2) {
        current = sections.at(-1);
      }
      const chip = current.chip;
      if (chip === activeChip) return;
      activeChip?.removeAttribute('aria-current');
      chip.setAttribute('aria-current', 'location');
      activeChip = chip;
      const barBounds = jumpBar.getBoundingClientRect();
      const chipBounds = chip.getBoundingClientRect();
      if (chipBounds.left < barBounds.left || chipBounds.right > barBounds.right) {
        jumpBar.scrollLeft += chipBounds.left - barBounds.left - 16;
      }
    });
  }

  function enhanceProducts() {
    for (const table of screen.querySelectorAll('.table-scroll table:not(.report-products)')) {
      if (!table.rows[1]?.cells[0]?.classList.contains('product-name')) continue;
      const labels = columnLabels(table.tHead.rows[0].cells);
      const body = table.tBodies[0];
      table.classList.add('report-products');
      // Preserve table semantics when CSS changes the native table display.
      table.setAttribute('role', 'table');
      body.setAttribute('role', 'rowgroup');
      for (const row of body.rows) {
        row.setAttribute('role', 'row');
        for (const cell of row.cells) {
          cell.setAttribute('role', 'cell');
          cell.dataset.label = labels[cell.cellIndex];
        }
      }

      const more = extraRows(body.rows);
      if (!more.length) continue;
      for (const row of more) row.hidden = true;
      const reveal = button('ดูเพิ่มอีก ' + more.length.toLocaleString('th-TH') + ' รายการ', 'report-more');
      reveal.addEventListener('click', () => {
        for (const row of more) row.hidden = false;
        more[0].tabIndex = -1;
        more[0].focus({ preventScroll: true });
        reveal.remove();
        scheduleHighlight();
      });
      table.parentElement.after(reveal);
    }
  }

  function enhanceSubtitles() {
    for (const subtitle of screen.querySelectorAll('p.sub')) {
      if (!subtitle.clientHeight || subtitle.scrollHeight <= subtitle.clientHeight + 1) continue;
      const toggle = button('', 'sub report-subtitle');
      const label = document.createElement('span');
      label.textContent = subtitle.textContent;
      toggle.append(label);
      toggle.setAttribute('aria-expanded', 'false');
      toggle.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') === 'false'));
        scheduleHighlight();
      });
      subtitle.replaceWith(toggle);
    }
  }

  function collapseChannels() {
    screen.querySelectorAll('.monthly-channel-panel').forEach((panel, index) => {
      const heading = panel.querySelector(':scope > h3');
      if (!heading) return;
      const total = heading.nextElementSibling.querySelector('strong');
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      details.open = index === 0;
      summary.append(heading, total.cloneNode(true));
      details.append(summary, ...panel.children);
      panel.append(details);
      details.addEventListener('toggle', () => {
        if (details.open) updateCharts(details);
        scheduleHighlight();
      });
    });
  }

  function updateChartEdges(chart) {
    chart.toggleAttribute('data-more-left', chart.scrollLeft > 1);
    chart.toggleAttribute('data-more-right', chart.scrollWidth - chart.clientWidth - chart.scrollLeft > 1);
  }

  function updateCharts(container) {
    for (const chart of container.querySelectorAll('.chart-scroll')) {
      if (!chart.clientWidth) continue;
      if (!startedCharts.has(chart)) {
        startedCharts.add(chart);
        chart.addEventListener('scroll', () => updateChartEdges(chart), { passive: true });
        if (!chart.hasAttribute('tabindex')) chart.tabIndex = 0;
        chart.scrollLeft = chart.scrollWidth;
      }
      updateChartEdges(chart);
    }
  }

  function enhance() {
    observer.disconnect();
    try {
      enhanceHeader();
      updateJumpBar();
      enhanceSubtitles();
      enhanceProducts();
      collapseChannels();
      updateCharts(root);
      scheduleHighlight();
    } finally {
      observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
    }
  }

  const observer = new MutationObserver((records) => {
    if (records.some(({ target, type }) => type === 'childList' || target === screen ||
      target === storefront || target.id === 'range-error')) enhance();
  });
  screen.addEventListener('scroll', scheduleHighlight, { passive: true });
  window.addEventListener('resize', enhance);
  enhance();
})();

;
})();
