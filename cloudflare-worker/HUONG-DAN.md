# Tạo proxy riêng miễn phí bằng Cloudflare Workers

Proxy riêng giúp mở bài báo Việt Nam nhanh và ổn định hơn so với proxy công cộng. Gói miễn phí của Cloudflare cho 100.000 lượt mỗi ngày, quá đủ cho một người dùng.

1. Đăng ký tài khoản miễn phí tại https://dash.cloudflare.com/sign-up rồi đăng nhập.
2. Ở menu bên trái chọn **Workers & Pages**, rồi bấm **Create** → **Create Worker** (hoặc "Start with Hello World").
3. Đặt tên, ví dụ `doc-bao`, rồi bấm **Deploy**.
4. Bấm **Edit code**, xoá hết mã mẫu, dán toàn bộ nội dung file [`worker.js`](worker.js), rồi bấm **Deploy**.
5. Sao chép địa chỉ của worker, có dạng `https://doc-bao.<ten-cua-ban>.workers.dev`.
6. Mở app, vào **Cài đặt**, dán địa chỉ đó vào ô **Proxy riêng**, rồi bấm **Lưu**.

Thử nhanh: mở `https://doc-bao.<ten-cua-ban>.workers.dev/?url=https://e.vnexpress.net/`. Nếu trang hiện mã HTML của VnExpress là proxy đã chạy.

## Lưu API key trên Cloudflare (không phải nhập lại trên từng máy)

1. Vào https://dash.cloudflare.com → **Workers & Pages** → chọn worker `doc-bao-song-ngu` → tab **Settings** → mục **Variables and Secrets** → bấm **Add**.
2. Thêm lần lượt các mục sau, mỗi mục chọn loại **Secret**:
   - `APP_PASS`: một mật khẩu tự đặt (dài, khó đoán). Người khác không biết mật khẩu này thì không dùng được key của bạn.
   - `GROQ_KEY`: Groq API key của bạn.
   - `GEMINI_KEY` (không bắt buộc): Gemini API key.
3. Bấm **Deploy** (hoặc Save) để lưu.
4. Mở app, vào **Cài đặt**, nhập mật khẩu vào ô **Mật khẩu app**, để trống các ô key, rồi bấm **Lưu**.

Kiểm tra: mở `https://doc-bao-song-ngu.<ten-cua-ban>.workers.dev/ai`. Nếu thấy chữ `groq` là đã sẵn sàng.
