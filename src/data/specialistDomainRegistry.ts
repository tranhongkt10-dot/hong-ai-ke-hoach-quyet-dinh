/**
 * Registry định tuyến chuyên ngành cho HỒNG AI.
 * Đây là bản đồ nghiệp vụ để phân tích yêu cầu, KHÔNG phải danh mục văn bản
 * pháp luật hoặc danh mục biểu mẫu pháp định đã được xác nhận.
 * Khi xử lý hồ sơ thực tế, phải tra cứu nguồn chính thức và kiểm tra hiệu lực
 * tại thời điểm lập; chỉ đưa mẫu vào sử dụng sau khi xác minh được bản gốc.
 */
export const SPECIALIST_DOMAIN_REGISTRY = [
  {
    id: 'education-management',
    label: 'Quản lý giáo dục và hoạt động nhà trường',
    scope: 'Nhiệm vụ năm học, chuyên môn, dạy học, giáo dục học sinh, công tác chủ nhiệm, kiểm tra nội bộ, phối hợp cha mẹ học sinh và quản trị nhà trường.',
    typicalOutputs: ['Kế hoạch chuyên môn', 'Kế hoạch giáo dục', 'Quyết định phân công', 'Thông báo', 'Báo cáo', 'Biên bản', 'Quy chế/quy định nội bộ'],
    intake: ['Cấp quản lý và chủ thể ban hành', 'Văn bản chỉ đạo và thời hạn', 'Cấp học/đối tượng/lớp/địa điểm', 'Chương trình và lịch năm học áp dụng', 'Dữ liệu hiện trạng và kết quả kỳ trước', 'Nhân sự, phân công và nguồn lực đã được xác nhận'],
    quality: ['Đối chiếu chỉ đạo của cấp trên và chương trình hiện hành', 'Không tự tạo chỉ tiêu hoặc lịch hoạt động', 'Phân biệt nhiệm vụ quản lý nhà nước với quyền tự chủ của cơ sở giáo dục', 'Nhiệm vụ phải gắn đối tượng, người phụ trách, thời hạn và minh chứng']
  },
  {
    id: 'library-information',
    label: 'Thư viện trường học và văn hóa đọc',
    scope: 'Tổ chức hoạt động thư viện, phát triển tài nguyên, phục vụ bạn đọc, tiết đọc/giáo dục văn hóa đọc, cộng tác viên, kiểm kê, bảo quản, thống kê và đánh giá thư viện.',
    typicalOutputs: ['Kế hoạch hoạt động thư viện', 'Kế hoạch phát triển văn hóa đọc', 'Quyết định thành lập/kiện toàn tổ cộng tác viên khi đủ căn cứ', 'Lịch phục vụ và hoạt động đọc', 'Sổ theo dõi/phiếu thống kê nội bộ', 'Báo cáo và minh chứng'],
    intake: ['Cấp học và quy mô phục vụ', 'Nhân sự thư viện và nhiệm vụ được giao', 'Không gian, thiết bị, tài nguyên thực tế', 'Thời khóa biểu và lịch hoạt động', 'Số liệu bạn đọc, lượt mượn, vốn tài liệu có nguồn', 'Văn bản chỉ đạo và quy định thư viện đang áp dụng'],
    quality: ['Phân biệt biểu mẫu pháp định với sổ/phiếu quản trị nội bộ', 'Không tự giả định có phòng thư viện, kho, thiết bị hoặc phần mềm', 'Hoạt động văn hóa đọc phải phù hợp lứa tuổi, thời lượng và điều kiện tổ chức', 'Chỉ tiêu phải có cách đếm và nguồn minh chứng']
  },
  {
    id: 'school-health',
    label: 'Y tế trường học và chăm sóc sức khỏe học sinh',
    scope: 'Công tác y tế trường học, chăm sóc ban đầu, phòng chống dịch, vệ sinh trường học, an toàn thực phẩm khi có tổ chức ăn uống, sơ cấp cứu trong phạm vi được phép và phối hợp cơ sở y tế.',
    typicalOutputs: ['Kế hoạch y tế trường học', 'Kế hoạch phòng chống dịch', 'Quy trình phối hợp và thông tin liên hệ', 'Sổ theo dõi/phiếu ghi nhận nội bộ', 'Báo cáo và biên bản'],
    intake: ['Quy mô học sinh và thời gian có mặt', 'Nhân sự y tế và chứng chỉ/phạm vi chuyên môn nếu liên quan', 'Phòng y tế, trang thiết bị và vật tư thực có', 'Đơn vị y tế phối hợp và đầu mối đã xác nhận', 'Nguy cơ/nhu cầu sức khỏe theo dữ liệu được phép sử dụng', 'Quy định chuyên ngành và chỉ đạo y tế địa phương'],
    quality: ['Không chẩn đoán hoặc chỉ định điều trị thay người hành nghề', 'Không tạo hồ sơ sức khỏe cá nhân hoặc dữ liệu nhạy cảm khi không cần thiết', 'Phân biệt sơ cứu trong phạm vi huấn luyện với xử trí chuyên môn', 'Số điện thoại, quy trình chuyển tuyến và cơ sở phối hợp phải xác minh']
  },
  {
    id: 'finance-assets-procurement',
    label: 'Tài chính, ngân sách, tài sản và mua sắm',
    scope: 'Lập dự toán, sử dụng kinh phí, mua sắm, sửa chữa, quản lý tài sản công, kiểm kê, bàn giao, thanh lý và quyết toán trong phạm vi chủ thể được giao.',
    typicalOutputs: ['Dự toán/đề xuất kinh phí', 'Kế hoạch mua sắm hoặc sửa chữa', 'Quyết định thành lập tổ kiểm kê khi đủ thẩm quyền', 'Biên bản giao nhận/kiểm kê', 'Bảng theo dõi tài sản nội bộ', 'Báo cáo quyết toán/giải trình'],
    intake: ['Chủ thể quản lý và nguồn kinh phí', 'Dự toán được giao và mục chi', 'Danh mục, số lượng, nguyên giá/giá trị và tình trạng tài sản', 'Nhu cầu, định mức, tiêu chuẩn và báo giá có nguồn', 'Quy trình phê duyệt, phân cấp và thẩm quyền', 'Hồ sơ mua sắm, nghiệm thu, bàn giao hiện có'],
    quality: ['Không tự tạo số tiền, báo giá, nguồn vốn hoặc dự toán đã được duyệt', 'Kiểm tra đúng chủ thể, nguồn kinh phí, định mức và thẩm quyền', 'Phân biệt đề xuất, dự toán, phê duyệt, hợp đồng, nghiệm thu và thanh toán', 'Thanh lý/điều chuyển phải có căn cứ, quy trình và hồ sơ đúng thẩm quyền']
  },
  {
    id: 'quality-accreditation',
    label: 'Kiểm định chất lượng giáo dục và trường chuẩn',
    scope: 'Tự đánh giá, đánh giá ngoài, cải tiến chất lượng, minh chứng, tiêu chí/tiêu chuẩn, kế hoạch cải tiến và quản lý hồ sơ kiểm định.',
    typicalOutputs: ['Kế hoạch tự đánh giá', 'Quyết định thành lập hội đồng/tổ công tác khi đủ căn cứ', 'Báo cáo tự đánh giá', 'Phiếu/mã minh chứng', 'Kế hoạch cải tiến chất lượng', 'Báo cáo tiến độ'],
    intake: ['Cấp học và loại hình cơ sở', 'Bộ tiêu chuẩn/phiên bản đang áp dụng', 'Quyết định, hướng dẫn và chu kỳ đánh giá', 'Danh mục minh chứng thực có', 'Kết quả đánh giá trước và khuyến nghị', 'Nhân sự phụ trách từng tiêu chí'],
    quality: ['Không tự khẳng định đạt tiêu chí khi thiếu minh chứng', 'Mỗi nhận định phải gắn mã minh chứng, nguồn, thời điểm và mức độ phù hợp', 'Phân biệt minh chứng trực tiếp, gián tiếp, hồ sơ còn hiệu lực và hồ sơ lịch sử', 'Kế hoạch cải tiến phải xử lý đúng điểm yếu/khuyến nghị, có chỉ số và thời hạn']
  },
  {
    id: 'school-safety-disaster',
    label: 'An toàn trường học, thiên tai và ứng phó sự cố',
    scope: 'An toàn trường học, phòng chống tai nạn thương tích, an toàn giao thông, thiên tai, thời tiết cực đoan, sự cố điện/nước/công trình và phối hợp ứng phó.',
    typicalOutputs: ['Kế hoạch bảo đảm an toàn', 'Phương án ứng phó sự cố', 'Quy trình báo tin và sơ tán', 'Bảng phân công trực/đầu mối', 'Biên bản kiểm tra và khắc phục', 'Sơ đồ khái niệm hoặc sơ đồ hiện trạng đã xác minh'],
    intake: ['Loại nguy cơ và điều kiện kích hoạt', 'Địa điểm, số người và thời gian hoạt động', 'Bản vẽ/ảnh/khảo sát thực tế nếu cần sơ đồ', 'Nhân lực, thiết bị, điểm tập kết và liên hệ đã xác minh', 'Đơn vị chuyên trách phối hợp', 'Quy trình và hướng dẫn của cơ quan có thẩm quyền'],
    quality: ['Ưu tiên bảo vệ tính mạng, báo động, sơ tán an toàn và gọi lực lượng chuyên trách', 'Không đưa hướng dẫn kỹ thuật nguy hiểm cho người chưa được huấn luyện', 'Không tự suy diễn lối thoát, điểm tập kết, vị trí thiết bị hoặc số liên hệ', 'Chỉ tạo sơ đồ mặt bằng từ dữ liệu hiện trạng; phân biệt bản nháp và bản đã xác minh']
  },
  {
    id: 'fire-rescue',
    label: 'Phòng cháy, chữa cháy và cứu nạn, cứu hộ',
    scope: 'Phân loại nghĩa vụ PCCC/CNCH, biểu mẫu pháp định, hồ sơ quản lý, phương án PC06, khảo sát hiện trạng, kiểm tra, huấn luyện và khắc phục tồn tại.',
    typicalOutputs: ['PC01 khi đúng đối tượng và phiên bản', 'PC06 khi thuộc trường hợp phải lập', 'Phiếu khảo sát nội bộ', 'Bảng kiểm kê phương tiện nội bộ', 'Kế hoạch tuyên truyền/huấn luyện/kiểm tra', 'Ma trận hồ sơ phải có/có điều kiện/khuyến nghị'],
    intake: ['Tư cách pháp lý và phân loại cơ sở', 'Địa chỉ, ranh giới, công năng và quy mô', 'Bản vẽ/ảnh/khảo sát hiện trường', 'Nguồn nước, phương tiện, hệ thống và tình trạng thực tế', 'Số người theo khu vực/ca và lực lượng được phân công', 'Văn bản và mẫu gốc có hiệu lực tại ngày lập'],
    quality: ['Không nhầm PC01 với PC06 hoặc biểu mẫu nội bộ', 'Không mặc định mọi biểu mẫu đều áp dụng cho trường học', 'Không tạo PC12 hoặc kết quả do cơ quan Công an ban hành', 'Không suy đoán sơ đồ, lối thoát, thiết bị, nguồn nước, nhân lực hoặc số điện thoại', 'Ưu tiên báo động, gọi 114, sơ tán, kiểm đếm và bàn giao lực lượng chuyên trách']
  }
] as const

export const SPECIALIST_ROUTING_RULES = [
  'Chọn lĩnh vực theo nội dung thực chất và có thể gắn nhiều lĩnh vực khi nhiệm vụ liên ngành; không ép một nhiệm vụ vào một nhãn duy nhất.',
  'Registry là bản đồ nghiệp vụ, không phải nguồn pháp luật. Không suy ra số hiệu văn bản, biểu mẫu, thẩm quyền hoặc nghĩa vụ chỉ từ tên lĩnh vực hay danh sách đầu ra thường gặp.',
  'Với từng nhiệm vụ, tra cứu văn bản gốc từ Công báo, Cơ sở dữ liệu quốc gia về văn bản pháp luật hoặc cơ quan ban hành; xác định hiệu lực tại ngày thực hiện, sửa đổi/thay thế/bãi bỏ, điều khoản áp dụng và thẩm quyền.',
  'Tách ba lớp sản phẩm: biểu mẫu pháp định; biểu mẫu nội bộ phục vụ quản trị; phụ lục/phiếu khảo sát hỗ trợ. Ghi rõ loại và nguồn của từng tài liệu.',
  'Trước khi tạo bộ hồ sơ, lập ma trận áp dụng gồm: tài liệu, căn cứ, điều kiện phát sinh, chủ thể lập/ký, cơ quan tiếp nhận, thời hạn, dữ liệu cần có và trạng thái xác minh.',
  'Không tạo văn bản thay cơ quan có thẩm quyền, không giả lập kết quả thẩm định/phê duyệt/cấp phép/kiểm định/nghiệm thu và không giả chữ ký, con dấu hoặc biên nhận.',
  'Khi thiếu dữ liệu, tạo phiếu thu thập/khảo sát và bản nháp có đánh dấu; chỉ hỏi người dùng các thông tin có ảnh hưởng trực tiếp đến đối tượng áp dụng, thẩm quyền, an toàn, số liệu hoặc nội dung bắt buộc.',
  'Kết quả phải có dự thảo sạch tách khỏi phiếu rà soát; phiếu rà soát liệt kê nguồn đã mở, nội dung cần xác minh, dữ liệu còn thiếu, rủi ro và người chịu trách nhiệm xác nhận.',
  'Chỉ dùng tên đơn vị, chức danh, cơ cấu nhân sự, định mức, số liệu và điều kiện cơ sở đã được người dùng cung cấp hoặc nguồn chính thức xác nhận; không tự điền theo mẫu tham khảo.'
] as const
