# Tiệm Trà Đom Đóm 🍵

Một game điện thoại nhẹ nhàng về tiệm trà trong khu rừng đêm. Mỗi vị khách có thể mang theo một câu chuyện; mỗi tách trà có thể lưu lại một ký ức.

## Chơi
- Mở `index.html` bằng trình duyệt (ưu tiên điện thoại).
- Tiến trình được lưu trên thiết bị bằng `localStorage`.
- Trong **Cài đặt**, có thể bật/tắt âm thanh môi trường độc lập với nhạc nền.

## Cấu trúc
- `src/a.html`: giao diện, bố cục và CSS.
- `src/b.js`: dữ liệu nhân vật, nguyên liệu và trạng thái trò chơi.
- `src/c.js`: gameplay hiện tại, UI và cảnh Canvas.
- `src/story.js`: truyện nhiều chương, lựa chọn hội thoại và Sổ tay đêm.
- `src/forest.js`: ký ức khách, ghi chép sinh thái rừng và âm thanh môi trường.
- Chạy `./build.sh` từ thư mục repository để tạo lại `index.html` và `tea.html`.

## Hướng kể chuyện
- Khách có thể nhớ những tách trà và cách chủ tiệm đối đãi với họ.
- Câu chuyện **Mùi mưa không rơi** giới thiệu hiện tượng riêng của khu rừng: **Vỏ Nghe Mưa**.
- Những ghi chép về hiện tượng là giả thuyết của chủ tiệm, không phải lời giải thích toàn tri.
- Chu kỳ Hoàng hôn → Đêm sâu → Nửa đêm → Rạng đông chạy theo thời gian thực (3 phút mỗi chặng), không phụ thuộc số tách trà đã bán.
- Âm thanh gió, mưa và côn trùng được phát riêng với nhạc nền, thay đổi theo đêm và thời tiết.
- Khi phát hiện Vỏ Nghe Mưa, người chơi có thể chạm vào ánh rung bên cửa sổ lúc rạng đông để nghe và ghi lại âm vang.
