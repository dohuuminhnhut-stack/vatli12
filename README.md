# Vật lí 12 · Bài học tương tác — BẢN ĐỒ FILE

Trang học sinh: https://dohuuminhnhut-stack.github.io/vatli12/

Bộ bài chia thành **hai nhánh để sửa**, cộng phần hệ thống không cần đụng tới.

| Muốn làm gì | Vào đâu | Công cụ |
|---|---|---|
| Sửa câu hỏi, đáp án, giải thích, cập nhật kiến thức | `noi-dung/` | `noi-dung/soan-noi-dung.html` |
| Đổi màu, ảnh nền, giao diện | `giao-dien/` | `giao-dien/tao-giao-dien.html` |
| Đổi nơi nhận bài nộp, xem mã nộp | `nop-bai/` | `nop-bai/teacher.html` |

Trên mạng, hai công cụ mở được tại:
- https://dohuuminhnhut-stack.github.io/vatli12/noi-dung/soan-noi-dung.html
- https://dohuuminhnhut-stack.github.io/vatli12/giao-dien/tao-giao-dien.html

## 1. Nhánh NỘI DUNG — `noi-dung/`

| File | Vai trò |
|---|---|
| `bai-01.js` … `bai-25.js` | **Toàn bộ chữ** của từng bài. Không có mã chạy. |
| `soan-noi-dung.html` | Trang sửa chữ bằng ô nhập: giữ nguyên số câu, số phương án; tự kiểm tra ô trống, phương án trùng; có **Xem thử** và **Tải file**. |
| `HUONG_DAN.md` | Cách sửa nội dung từng bước. |

## 2. Nhánh GIAO DIỆN — `giao-dien/`

| File | Vai trò |
|---|---|
| `theme.css` | **Toàn bộ màu, ảnh nền** của cả 25 bài, cả màu trong hình thí nghiệm. Đổi file này là đổi giao diện. |
| `anh/` | Ảnh nền dùng cho giao diện. |
| `tao-giao-dien.html` | Trang tạo giao diện: đưa ảnh vào → tự lấy màu → xem thử trên laptop/iPad/iPhone → tải `theme.css`. Có sẵn bảng màu mẫu. |
| `HUONG_DAN.md` | Cách đổi giao diện từng bước. |

## 3. Nộp bài — `nop-bai/`

| File | Vai trò |
|---|---|
| `config.js` | Địa chỉ Google Apps Script nhận bài. |
| `google-apps-script.gs` | Mã dán vào Apps Script của Google Sheet. |
| `teacher.html` | Giải mã các mã nộp `VL12.…` học sinh gửi qua Zalo. |
| `HUONG_DAN_NOP_BAI.md` | Cách cài Google Sheet nhận bài. |

## 4. Hệ thống — `he-thong/` (không cần sửa)

| File | Vai trò |
|---|---|
| `engine.js` | Bộ máy chạy bài: hiện câu lần lượt, chấm sao, cờ nghi đoán, tổng kết, nộp bài. Ghép phần chữ (`noi-dung/`) đè lên phần mã khi chạy. |
| `style.css` | Bố cục: khoảng cách, cỡ chữ, hiển thị iPhone/iPad (và các bảng màu cũ dự phòng; màu đang dùng lấy từ `giao-dien/theme.css`). |
| `thi-nghiem/bai-XX.js` | Phần **mã** của từng bài: hình thí nghiệm, thanh trượt, câu kiểm tra lại (đổi số ngẫu nhiên), điều kiện chấm 3 nhiệm vụ. Chữ còn sót trong các file này chỉ là bản dự phòng: khi chạy, chữ trong `noi-dung/` được dùng đè lên. Sửa cần biết lập trình. |

## Trang ở thư mục gốc

| File | Vai trò |
|---|---|
| `index.html` | Mục lục 25 bài. |
| `bai-01.html` … `bai-25.html` | Khung trang từng bài: chỉ nạp các file ở trên theo thứ tự `he-thong/style.css` → `giao-dien/theme.css` → `nop-bai/config.js` → `he-thong/thi-nghiem/bai-XX.js` → `noi-dung/bai-XX.js` → `he-thong/engine.js`. |

## Đưa bản sửa lên mạng

Sau khi chép đè file đã sửa vào đúng thư mục: nhờ Claude "đẩy lên GitHub", hoặc trên github.com vào đúng thư mục → **Add file → Upload files** → kéo file vào → **Commit changes**. Khoảng 1–10 phút sau học sinh thấy bản mới (trình duyệt giữ bản cũ tối đa khoảng 10 phút).
