# Nhánh GIAO DIỆN — đổi màu, ảnh nền

Toàn bộ màu của cả 25 bài nằm trong **một file**: `giao-dien/theme.css`, gồm nút bấm, nền, chữ, thẻ tiêu đề và cả màu trong hình thí nghiệm. Đổi file này không ảnh hưởng nội dung hay cách chấm.

## Cách 1 (khuyên dùng): tạo giao diện từ một bức ảnh
1. Mở `giao-dien/tao-giao-dien.html`, hoặc trên mạng: https://dohuuminhnhut-stack.github.io/vatli12/giao-dien/tao-giao-dien.html
2. Bấm vào khung **Chọn ảnh** (hoặc kéo ảnh thả vào). Trang tự lấy màu chủ đạo của ảnh làm **màu chính**, một màu tương phản làm **màu nhấn**.
3. Chưa ưng thì bấm **Màu chính / Màu nhấn / Màu hạt/vật** rồi bấm một ô màu lấy từ ảnh, hoặc chỉnh bằng ô chọn màu. Có thể chọn ngay một bảng màu có sẵn.
4. Tuỳ chọn: **Dùng ảnh làm nền thẻ tiêu đề bài**, **Dùng ảnh làm nền cả trang** (ảnh được làm mờ để chữ vẫn đọc rõ).
5. Xem thử trong khung xem thử, đổi giữa **Laptop / iPad / iPhone** và giữa các bài.
6. Khung **Độ tương phản** phải toàn dấu ✓. Màu chính tự được làm đậm cho chữ trên nút đọc rõ.
7. Bấm **⬇ Tải theme.css**, chép đè vào thư mục `giao-dien/`. Nếu có dùng ảnh: bấm **⬇ Tải ảnh** và đặt vào `giao-dien/anh/` **đúng tên trang ghi**.
8. Đưa lên GitHub (nhờ Claude, hoặc github.com → Upload files vào đúng thư mục).

## Cách 2: sửa thẳng `theme.css`
Mỗi dòng `--tên:mã-màu;` là một vai trò, có chú thích bên cạnh. Những dòng hay đổi:

| Biến | Vai trò |
|---|---|
| `--main` | màu chính: nút bấm, viền chọn, vật trong hình (`--svg-box`) |
| `--on-main` | chữ trên nút màu chính |
| `--accent` / `--accent-tx` | màu nhấn (sao) / chữ màu nhấn |
| `--bg` / `--card` | nền trang / nền thẻ |
| `--text` / `--muted` | chữ chính / chữ phụ |
| `--particle` | màu hạt, phân tử trong hình |
| `--hero` | nền thẻ tiêu đề bài; có thể thêm ảnh: `linear-gradient(...),url("anh/ten-anh.jpg") center/cover` |

## Quy tắc màu nên giữ
- **Đúng = xanh lá, sai = đỏ, gợi ý = vàng/cam** (`--ok`, `--bad`, `--hint`): học sinh đã quen, không nên đổi theo ảnh.
- Màu chính phải đủ đậm để chữ trên nút đọc rõ (tương phản ≥ 4,5 : 1).
- Màu hạt/vật (`--particle`) phải nổi trên nền hình (`--paper`).
- Sau khi đổi, mở thử một bài trên iPhone/iPad thật để chắc chữ không bị chìm.

## Muốn đổi bố cục (cỡ chữ, khoảng cách, vị trí)
Bố cục nằm ở `he-thong/style.css`, thuộc phần hệ thống. Nên nhờ Claude sửa và xem thử trước khi đưa lên.
