export type DocumentPattern = {
  id: string
  name: string
  category: string
  purpose: string
  structure: string[]
  requiredChecks: string[]
  pcccSpecialRule?: string
  sampleBasis?: string
}

export const DOCUMENT_PATTERNS: DocumentPattern[] = [
  {
    id: 'ke-hoach-trien-khai',
    name: 'Kế hoạch triển khai nhiệm vụ',
    category: 'Kế hoạch',
    purpose: 'Cụ thể hóa văn bản chỉ đạo thành mục tiêu, chỉ tiêu, nhiệm vụ, tiến độ, phân công, sản phẩm và cơ chế kiểm tra.',
    structure: ['Tên kế hoạch và trích yếu', 'Căn cứ xây dựng kế hoạch', 'Đặc điểm tình hình / bối cảnh', 'Mục đích, yêu cầu', 'Mục tiêu, chỉ tiêu hoặc kết quả cần đạt', 'Nội dung và biện pháp thực hiện', 'Tiến độ thực hiện (bảng)', 'Tổ chức thực hiện và phân công trách nhiệm', 'Kinh phí / nguồn lực (nếu phát sinh)', 'Chế độ thông tin, báo cáo', 'Nơi nhận, chữ ký và phụ lục'],
    requiredChecks: ['Mỗi nhiệm vụ phải có đầu mối, phối hợp, thời hạn, sản phẩm/minh chứng.', 'Chỉ tiêu định lượng phải có căn cứ dữ liệu hoặc được ghi rõ là đề xuất chờ phê duyệt.', 'Tiến độ phải phù hợp thời điểm ban hành; công việc đã qua chỉ ghi nhận sau khi đối chiếu kết quả thực tế.', 'Cuối mỗi kế hoạch năm học phải có bảng tiến độ theo từng tháng từ tháng 8 đến tháng 7; mỗi dòng gắn với nhiệm vụ cụ thể trong nội dung kế hoạch, đầu mối chủ trì/phối hợp, thời hạn và sản phẩm/minh chứng.', 'Không để thiếu số mục, nhảy số hoặc trùng lặp nội dung.'],
    sampleBasis: 'Mẫu kế hoạch tập huấn năng lực số và AI; kế hoạch hoạt động Tổ cộng tác viên thư viện; kế hoạch quản lý cơ sở vật chất thư viện; kế hoạch bảo quản, lưu trữ, kiểm kê và phát triển tài nguyên thông tin.'
  },
  {
    id: 'phuong-an-chuyen-sau',
    name: 'Phương án chuyên môn',
    category: 'Phương án',
    purpose: 'Lựa chọn cách xử lý/tổ chức một vấn đề hoặc tình huống cụ thể; xác định kịch bản, cơ chế chỉ huy, trình tự, phối hợp, nguồn lực, rủi ro, dự phòng và tiêu chí kết thúc.',
    structure: ['Tên phương án và phạm vi áp dụng', 'Căn cứ, sự cần thiết và hồ sơ đầu vào', 'Đánh giá hiện trạng, vấn đề và điều kiện kích hoạt', 'Mục tiêu, nguyên tắc và giới hạn thẩm quyền', 'Các kịch bản phù hợp và phương án lựa chọn', 'Cơ cấu chỉ huy/điều phối, phân công và tuyến báo cáo', 'Trình tự thực hiện theo từng bước và điều kiện chuyển bước', 'Cơ chế phối hợp nội bộ/bên ngoài', 'Nguồn lực và điều kiện bảo đảm', 'Rủi ro, biện pháp phòng ngừa và phương án dự phòng', 'Kiểm tra, tiêu chí kết thúc, khắc phục và lưu hồ sơ', 'Sơ đồ minh họa phù hợp (chỉ khi cần và có dữ liệu xác minh)', 'Phụ lục: danh sách, biểu mẫu, checklist, sơ đồ hoặc dữ liệu khảo sát'],
    pcccSpecialRule: 'Nếu là phương án chữa cháy, cứu nạn, cứu hộ của cơ sở, phải theo Mẫu PC06 hiện hành; không dùng mẫu phương án chuyên môn chung thay thế. Đối chiếu Nghị định 105/2025/NĐ-CP và các sửa đổi có hiệu lực tại ngày lập. Bắt buộc thu thập dữ liệu cơ sở, nguy cơ, lực lượng, phương tiện, nguồn nước, sơ đồ, số liên hệ và tình huống trong/ngoài giờ; thiếu dữ liệu thì chỉ xuất bản nháp/phiếu khảo sát, không trình ký.',
    requiredChecks: ['Phân biệt phương án với kế hoạch; phải làm rõ vấn đề/tình huống và cách xử lý được lựa chọn.', 'Mỗi bước có điều kiện đầu vào, người thực hiện, đầu ra, thời hạn và điều kiện chuyển bước.', 'Xác định rõ người có thẩm quyền kích hoạt/chỉ huy và giới hạn trách nhiệm.', 'Có kịch bản bất lợi, rủi ro, dấu hiệu kích hoạt và phương án dự phòng phù hợp.', 'Không tự tạo nhân sự, số liên hệ, thiết bị, nguồn lực, kinh phí hoặc vị trí hiện trường.', 'Sơ đồ chỉ tạo với phương án hoặc khi người dùng yêu cầu rõ; sơ đồ mặt bằng phải có dữ liệu khảo sát/bản vẽ và được xác minh.']
  },
  {
    id: 'quyet-dinh',
    name: 'Quyết định hành chính',
    category: 'Quyết định',
    purpose: 'Ban hành quyết định thuộc đúng thẩm quyền, xác định đối tượng, nội dung, hiệu lực và trách nhiệm thi hành.',
    structure: ['Tên cơ quan ban hành, số và ký hiệu', 'Quốc hiệu, tiêu ngữ, địa danh và ngày tháng', 'QUYẾT ĐỊNH và trích yếu', 'Chức danh / thẩm quyền ban hành', 'Các căn cứ có liên quan và còn hiệu lực', 'Theo đề nghị của đơn vị/cá nhân tham mưu', 'QUYẾT ĐỊNH:', 'Điều 1: Nội dung quyết định / thành lập / kiện toàn', 'Điều 2: Nhiệm vụ, quyền hạn, trách nhiệm và điều kiện hoạt động', 'Điều 3: Hiệu lực và trách nhiệm thi hành', 'Nơi nhận, chức danh ký', 'Phụ lục danh sách / phân công kèm theo (nếu có)'],
    requiredChecks: ['Kiểm tra thẩm quyền của người ký và căn cứ giao quyền.', 'Danh sách kèm theo phải thống nhất với Điều 1, đúng số lượng và thông tin được cung cấp.', 'Không tự điền người ký, thành viên, số quyết định hoặc ngày ban hành.', 'Điều khoản hiệu lực và thi hành phải rõ, không sao chép máy móc.'],
    sampleBasis: 'Mẫu Quyết định thành lập Tổ báo cáo viên; mẫu Quyết định thành lập Tổ cộng tác viên thư viện được dẫn chiếu trong kế hoạch.'
  },
  {
    id: 'thong-bao',
    name: 'Thông báo',
    category: 'Thông báo',
    purpose: 'Truyền đạt chính xác một quyết định, lịch, kết luận, yêu cầu hoặc thông tin đến đúng đối tượng.',
    structure: ['Tên cơ quan, số ký hiệu và ngày tháng', 'THÔNG BÁO và trích yếu', 'Kính gửi / đối tượng nhận', 'Lý do hoặc căn cứ thông báo khi cần', 'Nội dung thông báo theo từng mục', 'Thời gian, địa điểm, thành phần / yêu cầu thực hiện', 'Đầu mối liên hệ và trách nhiệm phối hợp', 'Nơi nhận và chữ ký'],
    requiredChecks: ['Thông tin thời gian, địa điểm, đối tượng và yêu cầu phải nhất quán.', 'Phân biệt thông báo với quyết định hoặc kế hoạch; không đưa điều khoản quyết định nếu không có thẩm quyền.', 'Không tự đặt lịch hoặc người liên hệ.']
  },
  {
    id: 'bao-cao',
    name: 'Báo cáo',
    category: 'Báo cáo',
    purpose: 'Phản ánh trung thực kết quả theo kỳ / nhiệm vụ, đối chiếu chỉ tiêu, phân tích hạn chế và kiến nghị.',
    structure: ['Tên báo cáo và kỳ báo cáo', 'Căn cứ / yêu cầu báo cáo và phạm vi, thời gian', 'Đặc điểm tình hình', 'Công tác chỉ đạo, triển khai', 'Kết quả thực hiện theo từng nhiệm vụ, kèm số liệu', 'Đánh giá ưu điểm', 'Tồn tại, hạn chế và nguyên nhân', 'Phương hướng, nhiệm vụ và giải pháp', 'Kiến nghị, đề xuất', 'Phụ lục số liệu / minh chứng', 'Nơi nhận và chữ ký'],
    requiredChecks: ['Phân biệt số liệu thực tế, số liệu ước tính và chỉ tiêu kế hoạch.', 'Mỗi kết quả quan trọng cần có nguồn số liệu hoặc minh chứng.', 'Không biến nhiệm vụ dự kiến thành kết quả đã hoàn thành.', 'Nêu nguyên nhân và giải pháp tương ứng với hạn chế.']
  },
  {
    id: 'bien-ban',
    name: 'Biên bản',
    category: 'Biên bản',
    purpose: 'Ghi nhận trung thực diễn biến, ý kiến, nội dung thống nhất và kết luận của một sự việc/cuộc họp.',
    structure: ['Tên biên bản và nội dung sự việc', 'Thời gian bắt đầu, địa điểm', 'Thành phần tham dự; chủ trì; thư ký', 'Nội dung / diễn biến theo trình tự', 'Ý kiến của từng cá nhân hoặc bộ phận (khi cần)', 'Nội dung thống nhất / kết luận / việc còn ý kiến khác nhau', 'Nhiệm vụ, người thực hiện và thời hạn (nếu được thống nhất)', 'Thời gian kết thúc, xác nhận đã đọc lại', 'Chữ ký chủ trì, thư ký và thành phần cần ký'],
    requiredChecks: ['Không tự dựng ý kiến, kết luận hoặc chữ ký.', 'Ghi rõ nội dung chưa thống nhất; không hợp thức hóa hồi tố.', 'Thời gian bắt đầu/kết thúc và thành phần phải lấy từ thông tin thực tế.']
  },
  {
    id: 'phan-cong',
    name: 'Bảng / văn bản phân công nhiệm vụ',
    category: 'Phân công nhiệm vụ',
    purpose: 'Chuyển mục tiêu thành đầu việc có người chịu trách nhiệm, thời hạn, sản phẩm và cơ chế theo dõi.',
    structure: ['Căn cứ hoặc nhiệm vụ cần triển khai', 'Mục tiêu và nguyên tắc phân công', 'Bảng nhiệm vụ: STT, nội dung công việc, chủ trì, phối hợp, thời hạn, sản phẩm/minh chứng, tình trạng', 'Cơ chế phối hợp và xử lý vướng mắc', 'Chế độ báo cáo, kiểm tra và nghiệm thu', 'Người phê duyệt / xác nhận'],
    requiredChecks: ['Một đầu mối chịu trách nhiệm chính cho mỗi nhiệm vụ.', 'Tránh giao việc ngoài chức năng hoặc vượt thẩm quyền.', 'Thời hạn và sản phẩm phải đo/kiểm tra được.', 'Không tự gán tên cá nhân khi chưa có phân công chính thức.']
  },
  {
    id: 'ke-hoach-tap-huan',
    name: 'Kế hoạch tập huấn / bồi dưỡng',
    category: 'Biến thể của Kế hoạch',
    purpose: 'Tổ chức hoạt động tập huấn có mục tiêu, đối tượng, chương trình và sản phẩm sau tập huấn.',
    structure: ['Mục đích, yêu cầu', 'Thời gian, địa điểm, thành phần', 'Nội dung tập huấn theo chuyên đề', 'Chương trình dự kiến (bảng: thời gian, nội dung, phụ trách)', 'Tài liệu, phương pháp và yêu cầu chuẩn bị', 'Tổ chức thực hiện / phân công', 'Sản phẩm sau tập huấn, đánh giá và báo cáo'],
    requiredChecks: ['Chương trình phải khớp tổng thời lượng và thời gian địa điểm.', 'Người phụ trách phải được xác nhận.', 'Nêu sản phẩm đầu ra, không chỉ liệt kê nội dung nghe giảng.'],
    sampleBasis: 'Mẫu KH tập huấn năng lực số, an toàn mạng và giáo dục AI cho học sinh tiểu học năm học 2026–2027.'
  },
  {
    id: 'ke-hoach-thu-vien',
    name: 'Kế hoạch hoạt động thư viện',
    category: 'Biến thể của Kế hoạch',
    purpose: 'Lập kế hoạch phát triển tài nguyên, phục vụ bạn đọc, phát triển văn hóa đọc, quản lý thiết bị và tự đánh giá thư viện.',
    structure: ['Căn cứ chuyên ngành và kế hoạch năm học', 'Đặc điểm tình hình tại từng điểm trường', 'Mục đích, yêu cầu', 'Chỉ tiêu gắn dữ liệu kiểm kê', 'Phát triển tài nguyên thông tin', 'Phục vụ bạn đọc và hoạt động văn hóa đọc', 'Bảo quản, kiểm kê, thanh lọc', 'Quản lý cơ sở vật chất và thiết bị chuyên dùng', 'Tiến độ theo tháng (bảng)', 'Phân công trách nhiệm', 'Hồ sơ, minh chứng, tự đánh giá và báo cáo', 'Kinh phí và tổ chức thực hiện'],
    requiredChecks: [
      'Tách điều kiện thực tế từng điểm trường; không giả định điểm nào có phòng thư viện hoặc không gian đạt chuẩn.',
      'Số lượng sách, thiết bị, lượt đọc, lượt mượn và tình trạng tài sản phải lấy từ kiểm kê/sổ/phần mềm; không tự tạo số liệu.',
      'Phân biệt chỉ tiêu pháp lý bắt buộc, chỉ tiêu nhà trường giao và chỉ tiêu phấn đấu; mỗi chỉ tiêu có nguồn, cách tính, mẫu số và thời điểm đo.',
      'Tách nhiệm vụ phát triển tài nguyên, phục vụ bạn đọc, văn hóa đọc, quản lý thiết bị, cơ sở vật chất, tự đánh giá và báo cáo.',
      'Tiết đọc/Giáo dục văn hóa đọc phải khớp phân công chuyên môn và thời khóa biểu được duyệt; có nhật ký, tài liệu, chủ đề và minh chứng.',
      'Bảng tiến độ cuối văn bản phải có đủ 12 tháng từ tháng 8 đến tháng 7, mỗi tháng một dòng; tháng 6 và tháng 7 không gộp; cột gồm việc cụ thể, chủ trì, phối hợp, mốc, sản phẩm/minh chứng.',
      'Mỗi việc trong bảng tháng phải truy ngược được về nhiệm vụ ở Mục nội dung/biện pháp và có một đầu mối chủ trì rõ ràng.',
      'Nếu lập sau khi năm học bắt đầu, phân loại việc đã làm/đang làm/sắp làm; không ghi việc đã qua như chưa triển khai.',
      'Hoạt động học sinh phải phù hợp lứa tuổi, có giám sát và bảo đảm an toàn; tài trợ/tặng sách tự nguyện, công khai và đúng quy định.',
      'Đối chiếu quy định thư viện đang có hiệu lực tại ngày ký và tại từng mốc thực hiện; không tiếp tục viện dẫn văn bản đã hết hiệu lực.'
    ],
    sampleBasis: 'Mẫu kế hoạch hoạt động Tổ cộng tác viên thư viện; kế hoạch quản lý cơ sở vật chất, thiết bị chuyên dùng; kế hoạch bảo quản, lưu trữ, kiểm kê, thanh lọc và phát triển tài nguyên thông tin.'
  },
  {
    id: 'quyet-dinh-thanh-lap-to',
    name: 'Quyết định thành lập tổ / ban / hội đồng',
    category: 'Biến thể của Quyết định',
    purpose: 'Thành lập tổ chức giúp việc và ban hành danh sách, nhiệm vụ của từng thành viên.',
    structure: ['Căn cứ thẩm quyền và nhiệm vụ phát sinh', 'Điều 1: Thành lập tổ và danh sách kèm theo', 'Điều 2: Nhiệm vụ của tổ trưởng, tổ phó, thành viên', 'Điều 3: Hiệu lực, trách nhiệm thi hành', 'Phụ lục danh sách: STT, họ tên, chức vụ/vị trí, nhiệm vụ, ghi chú'],
    requiredChecks: ['Đúng thẩm quyền thành lập.', 'Số thành viên trong điều quyết định khớp phụ lục.', 'Phân vai rõ nhưng không tự suy đoán nhân sự.', 'Có cơ chế kết thúc hoạt động nếu là tổ theo nhiệm vụ có thời hạn.'],
    sampleBasis: 'Mẫu Quyết định thành lập Tổ báo cáo viên và mẫu Quyết định thành lập Tổ cộng tác viên thư viện.'
  },
  {
    id: 'ke-hoach-bao-quan',
    name: 'Kế hoạch bảo quản, lưu trữ, kiểm kê và thanh lọc',
    category: 'Biến thể của Kế hoạch',
    purpose: 'Quản lý vòng đời tài nguyên thông tin và hồ sơ nghiệp vụ thư viện.',
    structure: ['Mục đích, yêu cầu', 'Hiện trạng và rủi ro', 'Quy trình bảo quản', 'Quy trình lưu trữ và cập nhật phần mềm/sổ', 'Kế hoạch kiểm kê và đối chiếu', 'Điều kiện, thẩm quyền và hồ sơ thanh lọc', 'Phát triển nguồn tài nguyên', 'Phân công và tiến độ', 'Biên bản, danh mục và báo cáo minh chứng'],
    requiredChecks: ['Không tự kết luận tài liệu được thanh lý/tiêu hủy.', 'Mọi thay đổi tài sản phải theo đúng quy trình, thẩm quyền và hồ sơ.', 'Số liệu kiểm kê phải truy xuất được.', 'Đối chiếu đúng văn bản chuyên ngành và phiên bản hiện hành.'],
    sampleBasis: 'Mẫu Kế hoạch bảo quản, lưu trữ TNTT 2026–2027.'
  },
  {
    id: 'phieu-thong-tin-co-so-pc01',
    name: 'Phiếu thông tin của cơ sở (Mẫu PC01 mới)',
    category: 'Biểu mẫu chuyên ngành PCCC và CNCH',
    purpose: 'Khai báo thông tin cơ sở theo đúng mẫu pháp định hiện hành; dữ liệu phải có nguồn và được xác minh.',
    structure: ['Mẫu số PC01 – Phiếu thông tin của cơ sở', 'I. Thông tin chung về cơ sở (mục 1–11)', 'II.1. Thông tin pháp lý về PCCC', 'II.2. Quy mô, tính chất, đặc điểm nguy hiểm cháy, nổ', 'II.3. Giao thông phục vụ chữa cháy, CNCH', 'II.4. Nguồn nước phục vụ chữa cháy', 'II.5.1. Phương tiện chữa cháy, CNCH (bảng đúng mẫu)', 'II.5.2. Hệ thống PCCC (bảng đúng mẫu)', 'II.5.3. Phương tiện chữa cháy cơ giới', 'II.6. Tổ chức lực lượng tại chỗ (chọn 6.1 hoặc 6.2 theo đối tượng)', 'Phần cập nhật thông tin của cơ sở', 'Ghi chú chính thức của mẫu'],
    requiredChecks: ['Dùng Mẫu PC01 Phụ lục VIII Nghị định 347/2026/NĐ-CP, hiệu lực 15/09/2026.', 'Giữ nguyên số thứ tự, tên trường, bảng, phần cập nhật và ghi chú; không thêm cột làm biến dạng mẫu.', 'Phân loại cơ sở và xác định đúng nhánh II.6.1/II.6.2; không suy đoán.', 'Dữ kiện phải có nguồn; mục chưa rõ ghi cần xác minh ở bản làm việc.', 'Tách phiếu khảo sát nội bộ khỏi biểu mẫu PC01 chính thức.', 'Với nhiều địa điểm, xác định đúng cách kê khai theo cơ sở pháp lý và hướng dẫn cơ quan quản lý PCCC.'],
    sampleBasis: 'Mẫu số PC01 tại Phụ lục VIII Nghị định 347/2026/NĐ-CP.'
  },
  {
    id: 'de-nghi-tham-dinh-thiet-ke-pccc-pc11',
    name: 'Đề nghị thẩm định thiết kế về PCCC (Mẫu PC11)',
    category: 'Biểu mẫu chuyên ngành PCCC và CNCH',
    purpose: 'Dự thảo đề nghị thẩm định thiết kế PCCC do chủ thể có tư cách đề nghị lập, chỉ khi công trình/phương tiện thuộc diện áp dụng.',
    structure: ['Thông tin bên đề nghị và cơ quan nhận', 'I. Thông tin công trình/phương tiện giao thông: tên, cấp công trình, nhóm dự án, tổng mức đầu tư, địa điểm, chủ đầu tư/chủ sở hữu, địa chỉ, tư vấn thiết kế, quy mô, thông tin khác', 'II. Danh mục hồ sơ gửi kèm theo khoản 4 Điều 9 Nghị định 105/2025/NĐ-CP đã sửa đổi', 'Cam kết tính chính xác và trách nhiệm pháp lý', 'Đại diện cơ quan/tổ chức/cá nhân ký, ghi rõ họ tên, chức vụ, đóng dấu nếu có', 'Ghi chú (1)–(5) theo mẫu'],
    requiredChecks: ['Xác minh chủ thể đề nghị và thẩm quyền ký.', 'Xác định công trình/phương tiện thuộc diện thẩm định theo danh mục hiện hành.', 'Đối chiếu đúng PC11 tại Phụ lục VIII Nghị định 347/2026/NĐ-CP.', 'Danh mục hồ sơ gửi kèm phải khớp khoản 4 Điều 9 Nghị định 105/2025/NĐ-CP và sửa đổi hiện hành.', 'Không mặc định trường học phải lập PC11.'],
    sampleBasis: 'Mẫu số PC11 tại Phụ lục VIII Nghị định 347/2026/NĐ-CP; khoản 4 Điều 31 thay thế mẫu cũ.'
  },
  {
    id: 'van-ban-tham-dinh-thiet-ke-pccc-pc12',
    name: 'Văn bản thẩm định thiết kế về PCCC (Mẫu PC12)',
    category: 'Biểu mẫu do cơ quan có thẩm quyền ban hành',
    purpose: 'Mẫu văn bản kết quả thẩm định do cơ quan Công an có thẩm quyền ban hành; không phải mẫu để trường học tự ban hành.',
    structure: ['Thông tin cơ quan ban hành và cơ quan/tổ chức/cá nhân đề nghị', 'Căn cứ pháp lý và hồ sơ đề nghị', 'I. Thông tin công trình/phương tiện', 'II. Hồ sơ đề nghị thẩm định', 'III. Nội dung hồ sơ đề nghị thẩm định', 'IV. Nội dung thẩm định thiết kế', 'Giới hạn giá trị văn bản, nơi nhận và chữ ký cơ quan ban hành'],
    requiredChecks: ['Không tạo văn bản mang danh nghĩa cơ quan Công an.', 'Chỉ hỗ trợ giải thích, đối chiếu hoặc lập phiếu rà soát dự thảo do cơ quan có thẩm quyền cung cấp.', 'Không tự điền kết luận thẩm định, chữ ký, số văn bản hoặc kết quả.'],
    sampleBasis: 'Mẫu số PC12 tại Phụ lục VIII Nghị định 347/2026/NĐ-CP.'
  },
  {
    id: 'thong-tin-phuong-tien-pccc-pc24',
    name: 'Thông tin phương tiện PCCC, CNCH (Mẫu PC24)',
    category: 'Biểu mẫu chuyên ngành PCCC và CNCH',
    purpose: 'Kê khai thông tin phương tiện trong hoạt động sản xuất, lắp ráp, nhập khẩu, lưu thông theo đối tượng và phương thức pháp luật quy định.',
    structure: ['Thông tin cơ quan/tổ chức/cá nhân sản xuất, lắp ráp, nhập khẩu', 'Địa chỉ, điện thoại, fax, email', 'Bảng tên/ký/mã hiệu, thông số kỹ thuật, đơn vị, số lượng, nơi sản xuất, năm sản xuất, ghi chú', 'Kết quả đánh giá sự phù hợp (nếu có), phạm vi áp dụng và nội dung liên quan theo bản gốc'],
    requiredChecks: ['Xác minh người kê khai là chủ thể thuộc phạm vi áp dụng; không dùng để kê khai tài sản nội bộ của trường học.', 'Dữ liệu kỹ thuật phải lấy từ hồ sơ sản phẩm và kết quả đánh giá sự phù hợp.', 'Đối chiếu Mẫu PC24 và phương thức kê khai tại Điều 23 Nghị định 105/2025/NĐ-CP đã được sửa đổi.', 'Không tự tạo mã hiệu, thông số, số lượng, nơi sản xuất, năm sản xuất hoặc kết quả đánh giá.'],
    sampleBasis: 'Mẫu số PC24 được bổ sung tại Phụ lục VIII Nghị định 347/2026/NĐ-CP; khoản 6 Điều 31 và Điều 21 sửa đổi Điều 23 Nghị định 105/2025/NĐ-CP.'
  },
  {
    id: 'phuong-an-pccc-cnch-pc06',
    name: 'Phương án chữa cháy, cứu nạn, cứu hộ của cơ sở (Mẫu PC06)',
    category: 'Phương án chuyên ngành PCCC và CNCH',
    purpose: 'Lập mới hoặc rà soát, cập nhật phương án chữa cháy, cứu nạn, cứu hộ của cơ sở theo đúng mẫu bắt buộc và hiện trạng đã xác minh.',
    structure: ['Giữ nguyên cấu trúc và các trường của Mẫu PC06 hiện hành', 'Thông tin cơ sở và người đứng đầu', 'Tính chất, đặc điểm nguy hiểm về cháy, nổ, độc, tai nạn, sự cố', 'Lực lượng, phương tiện, hệ thống, nguồn nước và chất chữa cháy', 'Sơ đồ hiện trạng theo khu vực/hạng mục, lối thoát nạn và đường tiếp cận', 'Số điện thoại cơ quan, đơn vị cần thông báo', 'Tình huống giả định theo yêu cầu biểu mẫu, gồm thời gian trong và ngoài giờ làm việc khi áp dụng', 'Dự kiến lực lượng, phương tiện, tổ chức thoát nạn, chữa cháy, cứu nạn, cứu hộ', 'Lưu ý an toàn đặc thù, kiểm tra và phê duyệt theo thẩm quyền'],
    requiredChecks: ['Đối chiếu Điều 15 và đúng Mẫu PC06 kèm Nghị định 105/2025/NĐ-CP cùng văn bản sửa đổi hiện hành.', 'Không dùng bản cũ làm mẫu chuẩn; lập bảng đối chiếu và cập nhật toàn bộ nội dung thay đổi.', 'Không nhầm PC06 với kế hoạch tuyên truyền, huấn luyện, kiểm tra hoặc phương án nội bộ khác.', 'Không tự tạo sơ đồ, số liệu, nguồn nước, lối thoát, thiết bị, nhân lực hoặc số điện thoại; phải xác minh thực địa.', 'Không xuất trạng thái hoàn chỉnh/trình ký khi còn trường bắt buộc hoặc dữ liệu an toàn chưa xác nhận.'],
    sampleBasis: 'Mẫu số PC06 ban hành kèm Nghị định 105/2025/NĐ-CP; kiểm tra tình trạng hiệu lực và văn bản sửa đổi tại ngày lập. Nghị định 347/2026/NĐ-CP thay thế PC01, PC11, PC12 và bổ sung PC24, không thay thế PC06.'
  },
]

export const DOCUMENT_LEARNING_RULES = [
  'Mẫu do người dùng cung cấp là ví dụ về bố cục và cách trình bày, không mặc nhiên là căn cứ pháp lý đúng hoặc còn hiệu lực.',
  'Học cấu trúc và cách tổ chức nội dung; không sao chép số hiệu, ngày tháng, nhân sự, chữ ký, số liệu, địa điểm hoặc dữ kiện của mẫu sang văn bản mới.',
  'Chọn mẫu theo mục đích thực tế; một nhiệm vụ có thể cần bộ văn bản liên quan như kế hoạch, quyết định thành lập tổ, bảng phân công, thông báo và báo cáo.',
  'Ưu tiên bảng biểu thực chất cho tiến độ, chương trình, danh sách, phân công, kiểm kê, chỉ tiêu và minh chứng; không trình bày bảng bằng chuỗi dấu cách.',
  'Căn cứ pháp lý phải được xác minh riêng về nguồn ban hành, hiệu lực, sửa đổi/thay thế, điều khoản liên quan, thẩm quyền và phạm vi áp dụng.',
  'Không bịa dữ kiện còn thiếu. Chỉ đặt trường cần xác nhận khi không thể suy ra từ tài liệu nguồn hoặc nguồn chính thức.',
  'Trước khi xuất Word, rà soát thể thức, đánh số mục, chính tả, tính nhất quán, logic thời gian, sự khớp nhau giữa nội dung và phụ lục.'
]
