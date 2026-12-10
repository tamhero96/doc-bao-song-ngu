// Lấy tiêu đề tin mới (chỉ tiêu đề, link, mô tả ngắn) từ các báo tiếng Anh của Việt Nam
// và ghi vào data/news.json để trang web đọc nhanh, không cần proxy.
import { writeFile, mkdir } from 'node:fs/promises';

const SOURCES = [
  { id: 'vne', home: 'https://e.vnexpress.net/', rss: 'https://e.vnexpress.net/rss/news.rss' },
  { id: 'tt', home: 'https://news.tuoitre.vn/' },
  { id: 'vns', home: 'https://vietnamnews.vn/' },
  { id: 'vnn', home: 'https://vietnamnet.vn/en' },
  { id: 'vnp', home: 'https://en.vietnamplus.vn/' },
  { id: 'hnt', home: 'https://hanoitimes.vn/' },
];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36';

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (t) => t.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) =>
  e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e.toLowerCase()] ?? m);
const text = (h) => decode(String(h || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

async function get(url) {
  const r = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new Error(url + ' ' + r.status);
  return r.text();
}

function parseRss(xml) {
  return [...xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)].slice(0, 40).map(([it]) => {
    const g = (n) => (it.match(new RegExp(`<${n}\\b[^>]*>([\\s\\S]*?)<\\/${n}>`, 'i')) || [])[1] || '';
    return { t: text(g('title')), u: text(g('link')), d: text(g('description')).slice(0, 220), at: Date.parse(text(g('pubDate'))) || 0 };
  }).filter((x) => x.t && x.u.startsWith('https://'));
}

function parseHome(html, base) {
  const host = new URL(base).hostname.replace(/^www\./, '').replace(/^(en|news|e)\./, '');
  const seen = new Set(), out = [];
  for (const m of html.matchAll(/<a\b[^>]*?href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let u; try { u = new URL(decode(m[1]), base); } catch { continue; }
    if (u.protocol !== 'https:' || !u.hostname.replace(/^www\./, '').endsWith(host)) continue;
    const t = text(m[2]) || text((m[0].match(/title=["']([^"']+)/) || [])[1]);
    if (t.length < 30 || t.length > 230 || t.split(' ').length < 5) continue;
    if (!(/\d{4,}/.test(u.pathname) || u.pathname.length > 45) || seen.has(u.href)) continue;
    seen.add(u.href); out.push({ t, u: u.href, d: '', at: 0 });
    if (out.length >= 40) break;
  }
  return out;
}

const sources = {};
for (const s of SOURCES) {
  try {
    let items = [];
    if (s.rss) try { items = parseRss(await get(s.rss)); } catch (e) { console.warn(e.message); }
    if (!items.length) items = parseHome(await get(s.home), s.home);
    sources[s.id] = { at: Date.now(), items };
    console.log(s.id, items.length);
  } catch (e) { console.warn(s.id, e.message); }
}
await mkdir('data', { recursive: true });
await writeFile('data/news.json', JSON.stringify({ at: Date.now(), sources }));
