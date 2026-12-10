// Proxy riêng cho app "Đọc báo song ngữ", chạy miễn phí trên Cloudflare Workers.
// 1) /?url=...  : tải trang từ các báo trong danh sách ALLOW (không cho trang khác, để tránh bị lạm dụng).
// 2) /ai/groq, /ai/gemini/<model> : gọi AI bằng key lưu trong Secrets của worker (GROQ_KEY, GEMINI_KEY),
//    chỉ khi app gửi đúng mật khẩu APP_PASS. Nhờ vậy không phải nhập key trên từng máy.
const ALLOW = ['content.guardianapis.com', 'vnexpress.net', 'tuoitre.vn', 'vietnamnews.vn', 'vietnamnet.vn', 'vietnamplus.vn', 'hanoitimes.vn'];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36';
const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'content-type, x-app-pass',
};
const text = (msg, status) => new Response(msg, { status, headers: CORS });

function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

async function ai(request, env, path) {
  if (request.method !== 'POST') return text('Chỉ nhận POST', 405);
  if (!env.APP_PASS || !same(request.headers.get('x-app-pass') || '', env.APP_PASS)) return text('Sai mật khẩu app', 401);
  if (path === '/ai/check') return text('ok', 200);
  const body = await request.text();
  let res;
  if (path === '/ai/groq') {
    if (!env.GROQ_KEY) return text('Chưa có GROQ_KEY trong Secrets', 500);
    res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + env.GROQ_KEY }, body,
    });
  } else {
    const m = path.match(/^\/ai\/gemini\/([a-z0-9.\-]+)$/);
    if (!m) return text('Không có đường dẫn này', 404);
    if (!env.GEMINI_KEY) return text('Chưa có GEMINI_KEY trong Secrets', 500);
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m[1]}:generateContent`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY }, body,
    });
  }
  return new Response(res.body, { status: res.status, headers: { ...CORS, 'content-type': 'application/json' } });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const path = new URL(request.url).pathname;
    if (path.startsWith('/ai/')) return ai(request, env, path);
    if (path === '/ai') return text(env.APP_PASS && env.GROQ_KEY ? 'groq' : env.APP_PASS && env.GEMINI_KEY ? 'gemini' : 'off', 200);

    const target = new URL(request.url).searchParams.get('url');
    let url;
    try { url = new URL(target); } catch { return text('Thiếu hoặc sai ?url=', 400); }
    const okHost = ALLOW.some((d) => url.hostname === d || url.hostname.endsWith('.' + d));
    if (url.protocol !== 'https:' || !okHost) return text('Trang này không được phép', 403);

    const res = await fetch(url, {
      headers: { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9' },
      cf: { cacheTtl: 600, cacheEverything: true },
    });
    return new Response(res.body, {
      status: res.status,
      headers: { ...CORS, 'content-type': res.headers.get('content-type') || 'text/html; charset=utf-8', 'cache-control': 'public, max-age=600' },
    });
  },
};
