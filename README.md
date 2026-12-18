# Ms Thư - English | Web SaaS Tạo Đề Thi Tiếng Anh Tiểu Học (Lớp 1 – Lớp 5)

Hệ thống Web SaaS tạo đề thi, phiếu kiểm tra 15 phút và đề cương ôn tập Tiếng Anh Tiểu học từ **Lớp 1 đến Lớp 5** chuẩn Chương trình GDPT 2018 (Bộ GD&ĐT).

## Tính năng nổi bật

1. **Tích hợp sẵn dữ liệu nguồn "Bộ Tam" SGK (186 Units / 15 cuốn từ Lớp 1 → Lớp 5)**:
   - **Tiếng Anh Global Success** (Lớp 1–5: 92 Units đủ Học kỳ I & II).
   - **i-Learn Smart Start** (Lớp 1–5: 44 Units đủ Học kỳ I & II).
   - **Family and Friends – National Edition** (Lớp 1–5: 50 Units đủ Học kỳ I & II).
   - **Chế độ Tự nhập Chủ đề (Custom Topic)** cho *Wonderful World*, *English Discovery*, *Cambridge Starters / Movers / Flyers*.
2. **4 Giao diện dàn trang A4 đẹp như Canva (gắn nguồn góc `Ms Thư - English`)**:
   - `1. Thẻ Màu 2 Cột (Vibrant Cards)` — Mẫu phiếu Unit Test 15 phút 2 cột đa sắc kèm nhân vật bóng thoại SVG.
   - `2. Khung Đôi Pastel (Cute Pastel)` — Khung viền đôi tím pastel thân thiện cho Lớp 1–3.
   - `3. Đề Thi Học Kỳ Chuẩn 4 Kỹ Năng` — Đề Giữa kỳ / Cuối kỳ (Listening, Reading & Writing, Speaking 10 câu hỏi tranh, Script & Key).
   - `4. Đề Cương Xanh Navy (Tiết Kiệm Mực)` — Rõ nét khi in photo đen trắng, có dòng `Example` làm mẫu.
3. **Kết nối Local AI 0đ phí API**:
   - **Tranh minh họa**: Bộ Clipart Vector theo Unit + Hàng đợi GPU tuần tự gọi **ComfyUI Local** (`http://127.0.0.1:8188` / `Qwen-Image Lightning 8 bước` hoặc `Flux`) tự lưu vào Kho Cache dùng chung cho mọi giáo viên.
   - **File nghe Listening đọc lặp 2 lần**: Tích hợp **VoiceStudio Local API** (`http://127.0.0.1:3900/v1/audio/speech`) + dự phòng tự động **Edge-TTS / Windows Speech** + **FFmpeg** tự ghép tiếng chuông, khoảng nghỉ và lời nhắc *"Now, listen again"*.
4. **Xuất Trọn Gói 4-trong-1**:
   - **In / Xuất PDF Màu Chuẩn Khổ A4** sắc nét.
   - **Word (`.docx`) chỉnh sửa được** (nhúng sẵn hình minh họa, bảng biểu, dòng chấm).
   - **File Nghe (`.mp3`)** đọc 2 lần + Mã QR in trên góc đề.
   - **Bản Giáo Viên (`Listening Script & Answer Key`)** tách trang riêng.
5. **Hệ thống Web SaaS Đa Người Dùng & Phân Quyền**:
   - Quản lý tài khoản `ADMIN`, `TEACHER`, `TRIAL`, hạn mức đề/tháng, kho đề cá nhân và công cụ **Nạp file Word (`.docx`) vào Ngân hàng câu hỏi**.

## Cách khởi chạy

Bấm đúp vào file **`START_APP.bat`** (hoặc mở terminal chạy `npm run dev`), sau đó mở trình duyệt tại `http://localhost:3000`.

### Tài khoản mặc định
- **Admin (Ms Thư)**: `admin@msthu.edu.vn` / `msthu123`
- **Giáo viên Pro**: `teacher@msthu.edu.vn` / `teacher123`
- **Tài khoản Dùng thử**: `trial@msthu.edu.vn` / `trial123`

### Mở truy cập từ xa cho nhiều giáo viên trên Internet (Cloudflare Tunnel miễn phí)
Sau khi chạy App ở cổng `3000`, mở thêm 1 cửa sổ PowerShell chạy:
```powershell
cloudflared tunnel --url http://localhost:3000
```
(Hoặc trỏ vào tên miền riêng của bạn trên Cloudflare Zero Trust để có link HTTPS cố định `https://dethi.tenmien.com`).
