# HỒNG AI – TRỢ LÝ VĂN BẢN HÀNH CHÍNH GIÁO DỤC

Ứng dụng hỗ trợ chuẩn bị dự thảo kế hoạch, quyết định, thông báo, báo cáo, biên bản và phân công nhiệm vụ.

## Chạy tại máy
```bash
npm install
npm run dev
```

## Xây dựng
```bash
npm run build
```

## Triển khai GitHub Pages
Vào **Settings → Pages**, chọn **GitHub Actions** làm nguồn triển khai. Có thể bổ sung workflow tự động ở bước cấu hình tiếp theo.

## Nguyên tắc nội dung
- Không tự tạo số hiệu, ngày ban hành, căn cứ pháp lý hoặc người ký.
- Đánh dấu dữ liệu còn thiếu để người soạn kiểm tra.
- Bản dự thảo cần được đối chiếu văn bản gốc và thẩm quyền trước khi ban hành.

## Trạng thái
Đây là giao diện MVP ban đầu. Chức năng đọc thực chất tệp PDF/DOCX, AI phân tích văn bản nguồn và xuất DOCX/PDF sẽ được tích hợp ở các bước tiếp theo; phiên bản hiện tại chưa gửi dữ liệu đến mô hình AI.
