# Đọc báo song ngữ

Ứng dụng đọc báo tiếng Anh song ngữ Anh–Việt, dùng các báo tiếng Anh của Việt Nam (VnExpress International, Tuoi Tre News, Viet Nam News, VietNamNet, VietnamPlus, Hanoi Times).

## Tính năng

- **Song ngữ từng câu**: bản dịch tiếng Việt nằm ngay dưới mỗi câu tiếng Anh. Có thể ẩn bản dịch rồi bấm vào từng câu để xem.
- **Tra từ tức thì**: bấm vào bất kỳ từ nào để xem nghĩa theo ngữ cảnh, phiên âm, cấp độ CEFR, cách dùng và nghe phát âm.
- **Tô màu từ khó**: vàng là B1, cam là B2, đỏ là C1 trở lên. Có thể bật hoặc tắt từng cấp độ.
- **Giải thích ngữ pháp**: AI giải thích ngắn gọn ngữ pháp của từng câu, và bạn hỏi thêm được.
- **Sổ từ**: lưu từ để ôn lại, sao chép cả danh sách.
- **Tin mới tự động**: khi cài thành app trên máy tính từ Claude desktop, app tự tải tin mới bằng `curl`.
- Ngoài ra bạn có thể dán bất kỳ bài tiếng Anh nào vào mục "+ Thêm bài".

## Cách chạy

Ứng dụng là một file `index.html` duy nhất, được thiết kế để chạy như một **Claude artifact** trên claude.ai. Các tính năng sau dùng khả năng (capabilities) của artifact:

| Tính năng | Capability |
|---|---|
| Dịch, tra từ, giải thích ngữ pháp | `sample` (gọi Claude) |
| Lưu bài và sổ từ vào tài khoản | `db`, `user` |
| Tự tải tin mới | `desktop` (quyền `full-access`) |

Nếu mở file này trực tiếp trong trình duyệt hoặc đăng lên GitHub Pages, giao diện và bài mẫu vẫn hoạt động, nhưng **dịch, tra từ và giải thích ngữ pháp sẽ không chạy**. Bài và sổ từ lúc đó chỉ được lưu trong trình duyệt (localStorage). Muốn chạy độc lập thì cần thay hàm `sample` bằng lời gọi tới Claude API qua một backend nhỏ, vì không nên để API key trong trang web.

## Cấu trúc mã

Toàn bộ mã nằm trong `index.html`: CSS ở đầu, phần JavaScript cuối trang gồm các khối lưu trữ, hiển thị, AI (dịch/tra từ), giải thích ngữ pháp, tải tin tự động và kết nối capability.
