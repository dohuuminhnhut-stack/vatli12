# Nhánh NỘI DUNG — sửa câu hỏi, cập nhật kiến thức

Mọi chữ của một bài nằm trong **một file**: `noi-dung/bai-XX.js`. Sửa ở đây không làm hỏng hình thí nghiệm hay cách chấm.

## Cách 1 (khuyên dùng): trang soạn nội dung
1. Mở `noi-dung/soan-noi-dung.html`, hoặc trên mạng: https://dohuuminhnhut-stack.github.io/vatli12/noi-dung/soan-noi-dung.html
2. Chọn bài ở ô trên cùng, sửa chữ trong các ô. Ô đã sửa có **viền vàng**.
   - Đổi đáp án đúng: bấm ô tròn trước phương án.
   - Câu đúng/sai: bấm **Đúng** / **Sai** cạnh từng ý.
   - Khung trên cùng báo **xanh** là cấu trúc hợp lệ, **đỏ** là còn chỗ thiếu (ô trống, hai phương án trùng nhau…).
3. Bấm **👁 Xem thử**: mở bài với bản sửa, có dải vàng "BẢN XEM THỬ". Chỉ máy này thấy, học sinh vẫn thấy bản cũ.
4. Bấm **⬇ Tải file**: được `bai-XX.js`. Chép đè vào thư mục `noi-dung/`.
5. Đưa lên GitHub (nhờ Claude, hoặc github.com → thư mục `noi-dung` → Add file → Upload files).

Trang tự lưu nháp trên máy. Đóng trang giữa chừng, lần sau mở lại sẽ hỏi có mở tiếp bản nháp không.

## Cách 2: sửa thẳng file bằng Notepad / VS Code
Mở `noi-dung/bai-XX.js`. Chỉ sửa chữ **bên trong dấu nháy kép** `"..."`. Giữ nguyên dấu phẩy, ngoặc `[ ] { }`. Trong chữ nếu cần dấu nháy kép thì viết `\"`.

| Khoá | Nghĩa |
|---|---|
| `id` | mã bài. **Không sửa** |
| `grade` | dòng nhỏ trên tên bài (ví dụ "Vật lí 12 · Chương 1. Vật lí nhiệt") |
| `title` | tên bài |
| `yccd` | các ý "Em sẽ làm được" (yêu cầu cần đạt) |
| `cond` | điều kiện, số liệu cho sẵn hiện dưới thí nghiệm |
| `closer` | câu chốt cuối bài |
| `MINTH` | số giây tối thiểu cho một câu (nhanh hơn bị gắn cờ "có thể đoán") |
| `Q` | 4 câu trắc nghiệm × 4 phương án. Câu đầu là câu đoán trước khi thí nghiệm |
| `t` / `o` / `c` | câu hỏi / các phương án / **số thứ tự đáp án đúng, đếm từ 0** (0 = A, 1 = B, 2 = C, 3 = D) |
| `h` / `e` | gợi ý khi chọn sai / giải thích đáp án |
| `r` | câu hỏi "Vì sao?" đi kèm (chỉ một số câu có) |
| `MS` | lời 3 nhiệm vụ thí nghiệm: `t` yêu cầu, `h` gợi ý, `d` giải thích khi xong, `k` ghi nhớ |
| `TF` | 2 câu đúng/sai, mỗi câu 4 ý: `t` nội dung ý, `v` = `true` (Đúng) / `false` (Sai), `e` giải thích |
| `TRAPS` | 4 bẫy tư duy: `t` tên, `w` cái bẫy, `f` cách tránh |
| `MORE` | phần Biết thêm, mỗi đoạn một dòng |

## Cấu trúc được giữ cố định
Trang soạn không cho thêm/bớt câu, phương án, nhiệm vụ hay ý đúng/sai để giữ đúng cách chấm. Bài luôn là 10 sao.

## Lưu ý khi sửa
- **Nhiệm vụ thí nghiệm:** máy chấm theo điều kiện viết sẵn trong phần mã (`he-thong/thi-nghiem/bai-XX.js`). Được sửa câu chữ nhưng **đừng đổi con số** trong yêu cầu.
- **Câu "Kiểm tra lại (đổi số)"**, nhãn thanh trượt và chữ trong hình do phần mã sinh, không nằm trong file nội dung.
- **Ký hiệu:** chỉ số dưới viết `V_{0}`, `p_1`; mũ viết `10^{5}` hoặc ký tự sẵn `²`; chữ đậm `<b>…</b>`; dấu nhân `·`, dấu trừ `−`.
