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
- `src/life.js`: chuyện đời của khách quen, bí mật khu rừng mở dần và thay đổi trong tiệm.
- Chạy `./build.sh` từ thư mục repository để tạo lại `index.html` và `tea.html` (build.sh ghép đủ các module và kiểm tra cú pháp JavaScript). Thêm module mới thì thêm vào biến `MODULES` trong `build.sh`.

## Hướng kể chuyện
- Khách có thể nhớ những tách trà và cách chủ tiệm đối đãi với họ.
- Câu chuyện **Mùi mưa không rơi** giới thiệu hiện tượng riêng của khu rừng: **Vỏ Nghe Mưa**.
- Những ghi chép về hiện tượng là giả thuyết của chủ tiệm, không phải lời giải thích toàn tri.
- Chu kỳ Hoàng hôn → Đêm sâu → Nửa đêm → Rạng đông chạy theo thời gian thực (3 phút mỗi chặng), không phụ thuộc số tách trà đã bán.
- Âm thanh gió, mưa và côn trùng được phát riêng với nhạc nền, thay đổi theo đêm và thời tiết.
- Khi phát hiện Vỏ Nghe Mưa, người chơi có thể chạm vào ánh rung bên cửa sổ lúc rạng đông để nghe và ghi lại âm vang.

## Pha trà và đánh giá
- Pha trà 6 bước: ly, lá, đun nước, ủ, thêm vị, rót.
- **Thành thạo công thức**: pha chuẩn 3 ly cùng một loại trà thì được dùng nút 📜 *Pha theo công thức*, bỏ qua đun/ủ thủ công; vẫn tự thêm vị và rót. Tiến độ xem trong Sổ trà. Pha theo công thức chỉ đạt mức "Khéo tay", nên pha tay chuẩn vẫn đáng giá.
- **Sao = sự hài lòng của khách** (đúng vị, ly, loại trà họ cần). **Tay nghề** (Còn vụng / Ổn áp / Khéo tay / Tinh túy) là chuyện riêng: chỉ ảnh hưởng tiền thưởng và thành thạo, và chỉ trừ 1 sao khi trà quá vụng.

## Chiều sâu
- Khách quen kể chuyện đời riêng khi ghé lần 3, 5, 7 (lời kể khác nhau tùy ly trà lần trước làm họ ấm lòng hay lạ lẫm). Xem ở tab Bạn bè.
- Khu rừng hé lộ từng dấu hiệu theo số ly đã pha và những gì đã xảy ra (mưa, khách quen quay lại, kết cục Bướm Mưa); xem ở Sổ tay → Sinh thái. Một số dấu hiệu làm thay đổi cảnh trong tiệm.
- Dữ liệu lưu mới (`G.mastery`, `G.life`, `G.forest`) tự thêm vào, không ảnh hưởng save cũ.

## Điện thoại
- Nút bấm tối thiểu 44px (nút nhỏ có vùng chạm mở rộng), tiêu đề thu gọn trên màn hình hẹp (320px), không cuộn ngang.
