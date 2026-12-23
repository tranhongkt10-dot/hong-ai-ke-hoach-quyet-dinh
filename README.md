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
- Không tự tạo số hiệu, ngày ban hành, căn cứ pháp lý, số liệu, kinh phí, nhân sự hoặc người ký.
- Tách văn bản chỉ đạo/hồ sơ nguồn khỏi dữ liệu hiện trạng; không coi nội dung chỉ đạo là số liệu thực tế.
- Kế hoạch phải có mục tiêu, chỉ tiêu có căn cứ, nhiệm vụ, ma trận chủ trì/phối hợp, thời hạn, sản phẩm, minh chứng, nguồn lực, rủi ro và cơ chế đánh giá.
- Kế hoạch năm học phải có đủ 12 dòng tiến độ riêng từ tháng 8 đến tháng 7; không gộp tháng 6 và tháng 7.
- Quyết định phải làm rõ chủ thể, căn cứ thẩm quyền, đối tượng, nội dung từng điều, hiệu lực, trách nhiệm thi hành và phụ lục thống nhất.
- Thay đổi bất kỳ dữ liệu đầu vào nào đều hủy xác nhận rà soát pháp lý trước đó.
- Chỉ được xác nhận đã rà soát sau khi người soạn tự đối chiếu văn bản gốc, hiệu lực, sửa đổi/thay thế, điều khoản và thẩm quyền. Ô xác nhận không phải chứng nhận pháp lý của hệ thống.

## Kết nối mô hình AI (tùy chọn)

Giao diện GitHub Pages không lưu khóa API. Dịch vụ trung gian nằm trong thư mục `worker/` và tương thích API dạng OpenAI Chat Completions.

1. Tạo Cloudflare Worker từ thư mục `worker/` bằng Wrangler.
2. Cấu hình biến `AI_BASE_URL` (mặc định mẫu là `https://api.openai.com/v1`), `AI_MODEL`, `FRONTEND_ORIGIN` đúng origin GitHub Pages.
3. Đặt khóa nhà cung cấp bằng secret `AI_API_KEY` trên Worker; tuyệt đối không đưa khóa vào `.env` phía trình duyệt hoặc GitHub Pages.
4. Tạo biến build `VITE_AI_API_URL` trỏ tới URL Worker, ví dụ `https://<worker>.<account>.workers.dev`.
5. Build và triển khai lại giao diện.

Nếu chưa cấu hình Worker và `VITE_AI_API_URL`, ứng dụng tiếp tục dùng bộ mẫu/quy tắc nghiệp vụ. Khi gọi AI thất bại, giao diện thông báo và chuyển về bản dự phòng; không giả mạo đó là nội dung AI.

Lưu ý: prompt AI hiện kiểm soát nguyên tắc nguồn và chống bịa dữ kiện, nhưng chưa tự kết nối cơ sở dữ liệu pháp luật hoặc công cụ tìm kiếm pháp lý. Người dùng vẫn phải xác minh văn bản gốc, hiệu lực, điều khoản và thẩm quyền.

## Giới hạn phiên bản hiện tại
- Ứng dụng hiện tạo dự thảo bằng mẫu và quy tắc nghiệp vụ trong mã nguồn; chưa kết nối mô hình AI để tự nghiên cứu, phân tích hoặc viết văn bản theo ngữ cảnh mở.
- Chưa kết nối cơ sở dữ liệu pháp luật trực tiếp; danh mục nguồn chỉ hỗ trợ người dùng tra cứu, không tự xác nhận hiệu lực.
- Tệp PDF/DOCX được trích xuất văn bản trên trình duyệt; cần kiểm tra thủ công bảng, chữ ký, bản scan và nội dung bị mất khi trích xuất.
- Kiểm tra chất lượng tự động chỉ phát hiện một số dấu hiệu thiếu thông tin/cấu trúc; không thay thế rà soát nghiệp vụ, pháp lý và phê duyệt của người có thẩm quyền.
- Chỉ được xem là bản sẵn sàng trình ký sau khi tất cả dữ kiện thực tế, thẩm quyền, căn cứ, người ký và phụ lục đã được kiểm chứng.


## Thư viện phương án có sơ đồ minh họa

HỒNG AI được bổ sung quy tắc học hỏi phương pháp từ tài liệu phương án người dùng cung cấp: xác định đặc điểm cơ sở/đối tượng, nguồn lực, tình huống hoặc vấn đề, nguy cơ và tác động; xác định mục tiêu, lực lượng/đơn vị chỉ huy, vai trò từng tổ, trình tự xử lý, phối hợp bên ngoài, hậu cần, kiểm tra và hồ sơ sau thực hiện. Với tài liệu PCCC mẫu 25 trang, hệ thống học cách tổ chức phần mô tả cơ sở, nguồn nước/phương tiện, tình huống giả định, phân công tổ công tác, sơ đồ mặt bằng ký hiệu, sơ đồ triển khai lực lượng và bảng theo dõi thực tập.

AI có thể trả về sơ đồ quy trình, tổ chức, tiến độ, phối hợp hoặc sơ đồ mặt bằng khái niệm. Giao diện hiển thị sơ đồ luồng từ các nút và liên kết; bản Word hiện đưa phần tóm tắt sơ đồ dạng văn bản có mũi tên để giữ khả năng chỉnh sửa. Bản vẽ mặt bằng chính xác cần dữ liệu khảo sát/bản vẽ do người dùng cung cấp và cần người có chuyên môn kiểm tra. Tài liệu mẫu chỉ là tài liệu tham khảo nghiệp vụ, không phải nguồn xác nhận pháp luật hiện hành. Không sao chép thông tin cá nhân, số điện thoại, số lượng phương tiện hay thông tin cơ sở cũ.


### Dựng lại sơ đồ từ ảnh tham chiếu

Người dùng có thể tải tối đa 4 ảnh PNG/JPEG/WEBP (mỗi ảnh tối đa 3 MB) ở mục ảnh tham chiếu. Ảnh được chuyển thành data URL ngay trên trình duyệt và gửi qua Worker bảo vệ khóa API tới mô hình có hỗ trợ thị giác máy tính (vision). Mô hình phân tích các thành phần và trả về nút/cạnh cùng tọa độ chuẩn hóa; giao diện dựng lại bằng SVG vector. Kết quả là sơ đồ tái dựng có thể phóng to, không phải bản sao pixel-perfect. Cần dùng mô hình hỗ trợ ảnh ở biến AI_MODEL; mô hình chỉ nhận văn bản sẽ không thực hiện được chức năng này. Sơ đồ mặt bằng, lối thoát nạn và bố trí thiết bị phải được đối chiếu bản gốc/khảo sát tại chỗ trước khi sử dụng. Bản Word hiện chưa nhúng SVG như hình vẽ có thể chỉnh sửa; phần sơ đồ trong Word vẫn ở dạng mô tả chữ.
