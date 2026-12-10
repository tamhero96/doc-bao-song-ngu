# Đọc báo song ngữ

Ứng dụng đọc báo tiếng Anh song ngữ Anh–Việt, dùng các báo tiếng Anh của Việt Nam (VnExpress International, Tuoi Tre News, Viet Nam News, VietNamNet, VietnamPlus, Hanoi Times).

## Tính năng

- **Song ngữ từng câu**: bản dịch tiếng Việt nằm ngay dưới mỗi câu tiếng Anh. Có thể ẩn bản dịch rồi bấm vào từng câu để xem.
- **Tra từ tức thì**: bấm vào bất kỳ từ nào để xem nghĩa theo ngữ cảnh, phiên âm, cấp độ CEFR, cách dùng và nghe phát âm.
- **Tô màu từ khó**: vàng là B1, cam là B2, đỏ là C1 trở lên. Có thể bật hoặc tắt từng cấp độ.
- **Giải thích ngữ pháp**: AI giải thích ngắn gọn ngữ pháp của từng câu, và bạn hỏi thêm được.
- **Sổ từ**: lưu từ để ôn lại, sao chép cả danh sách.
- **Tin mới tự động** từ 6 báo tiếng Anh của Việt Nam.
- Ngoài ra bạn có thể dán bất kỳ bài tiếng Anh nào vào mục "+ Thêm bài".

## Cách chạy

### 1. Bản web độc lập (GitHub Pages), dùng AI miễn phí

Mở trang GitHub Pages của repo, vào mục **Cài đặt** và dán API key miễn phí của **Groq** (nhanh nhất, tạo tại [console.groq.com/keys](https://console.groq.com/keys)) hoặc **Gemini** (tạo tại [Google AI Studio](https://aistudio.google.com/apikey)). Key chỉ lưu trong trình duyệt của bạn (localStorage).

- Groq mặc định dùng model `openai/gpt-oss-20b`.

- Mặc định dùng model `gemini-3.1-flash-lite` để dịch và giải thích ngữ pháp, `gemini-2.5-flash-lite` để tra từ (nhanh nhất); đổi được trong mục Cài đặt.
- Gói miễn phí bị giới hạn số lượt gọi, và Google có thể dùng nội dung gửi lên để cải thiện sản phẩm.
- Mục **Tin mới** đọc danh sách tiêu đề từ `data/news.json`. File này được GitHub Actions (`.github/workflows/news.yml`) cập nhật 30 phút một lần, nên tải gần như tức thì. Nội dung bài chỉ được tải khi bạn bấm vào một tin, qua proxy CORS công cộng (allorigins.win, corsproxy.io). Nếu proxy lỗi, bạn dán bài vào mục "+ Thêm bài".
- Repo chỉ lưu tiêu đề, link và mô tả ngắn, không lưu toàn văn bài báo.
- App dùng sẵn proxy Cloudflare Worker của repo này (`wrangler.jsonc`, mã trong `cloudflare-worker/`) để mở bài báo Việt Nam nhanh. Nếu muốn tự tạo proxy riêng miễn phí bằng Cloudflare Workers theo [hướng dẫn này](cloudflare-worker/HUONG-DAN.md), rồi dán địa chỉ vào mục Cài đặt.
- Hai nguồn **Guardian** (Việt Nam, Thế giới) lấy bài qua [Guardian Open Platform API](https://open-platform.theguardian.com/) nên mở bài tức thì, không cần proxy. Cần đăng ký key miễn phí tại https://open-platform.theguardian.com/access/ rồi dán vào mục Cài đặt thì hai nguồn này mới hiện.
- Bài dịch song song nhiều đoạn cùng lúc, và vài câu đầu sẽ hiện ra trước.
- Bài đã dịch và sổ từ được lưu trong trình duyệt.

### 2. Claude artifact trên claude.ai

Cùng file `index.html` này, khi chạy như Claude artifact, sẽ tự dùng Claude thay cho Gemini:

| Tính năng | Capability |
|---|---|
| Dịch, tra từ, giải thích ngữ pháp | `sample` (gọi Claude) |
| Lưu bài và sổ từ vào tài khoản | `db`, `user` |
| Tự tải tin mới bằng `curl` khi cài thành app desktop | `desktop` (quyền `full-access`) |

## Cấu trúc mã

Toàn bộ mã nằm trong `index.html`: CSS ở đầu, phần JavaScript cuối trang gồm các khối lưu trữ, hiển thị, AI (dịch/tra từ), giải thích ngữ pháp, tải tin tự động và kết nối capability.
