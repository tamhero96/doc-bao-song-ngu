// Proxy riêng cho app "Đọc báo song ngữ", chạy miễn phí trên Cloudflare Workers.
// Chỉ cho phép tải trang từ các báo trong danh sách ALLOW, để không bị người khác lạm dụng.
const ALLOW = ['content.guardianapis.com', 'vnexpress.net', 'tuoitre.vn', 'vietnamnews.vn', 'vietnamnet.vn', 'vietnamplus.vn', 'hanoitimes.vn'];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36';
const CORS = { 'access-control-allow-origin': '*' };

export default {
  async fetch(request) {
    const target = new URL(request.url).searchParams.get('url');
    let url;
    try { url = new URL(target); } catch { return new Response('Thiếu hoặc sai ?url=', { status: 400, headers: CORS }); }
    const okHost = ALLOW.some((d) => url.hostname === d || url.hostname.endsWith('.' + d));
    if (url.protocol !== 'https:' || !okHost) return new Response('Trang này không được phép', { status: 403, headers: CORS });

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
