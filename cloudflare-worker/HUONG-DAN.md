# Tạo proxy riêng miễn phí bằng Cloudflare Workers

Proxy riêng giúp mở bài báo Việt Nam nhanh và ổn định hơn so với proxy công cộng. Gói miễn phí của Cloudflare cho 100.000 lượt mỗi ngày, quá đủ cho một người dùng.

1. Đăng ký tài khoản miễn phí tại https://dash.cloudflare.com/sign-up rồi đăng nhập.
2. Ở menu bên trái chọn **Workers & Pages**, rồi bấm **Create** → **Create Worker** (hoặc "Start with Hello World").
3. Đặt tên, ví dụ `doc-bao`, rồi bấm **Deploy**.
4. Bấm **Edit code**, xoá hết mã mẫu, dán toàn bộ nội dung file [`worker.js`](worker.js), rồi bấm **Deploy**.
5. Sao chép địa chỉ của worker, có dạng `https://doc-bao.<ten-cua-ban>.workers.dev`.
6. Mở app, vào **Cài đặt**, dán địa chỉ đó vào ô **Proxy riêng**, rồi bấm **Lưu**.

Thử nhanh: mở `https://doc-bao.<ten-cua-ban>.workers.dev/?url=https://e.vnexpress.net/`. Nếu trang hiện mã HTML của VnExpress là proxy đã chạy.
