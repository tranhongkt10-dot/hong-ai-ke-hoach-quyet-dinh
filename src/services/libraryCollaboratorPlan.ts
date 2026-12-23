const missing = (value:string,label:string) => value.trim() || `[CẦN XÁC NHẬN: ${label}]`

export function buildLibraryCollaboratorPlan(subject:string,scope:string,source:string,notes:string):string {
 const marker=/(?:\n\s*)Căn cứ pháp lý(?:\s+do)?\s+người soạn cung cấp để đối chiếu:\s*/i
 const sourceParts=source.split(marker)
 const sourceOnly=(sourceParts[0]||'').trim()
 const additionalBases=sourceParts.slice(1).join('\n').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
 const sourceText=sourceOnly || '[Chưa có văn bản chỉ đạo/danh sách cộng tác viên kèm theo; cần bổ sung sau khi đối chiếu hồ sơ nhà trường.]'
 const period=missing(notes,'thời gian sinh hoạt, lịch trực và các mốc báo cáo cụ thể')
 return `KẾ HOẠCH
Triển khai hoạt động Đội cộng tác viên thư viện năm học 2026–2027

I. CĂN CỨ VÀ ĐẶC ĐIỂM TÌNH HÌNH
1. Căn cứ xây dựng
- Luật Thư viện số 46/2019/QH14 ngày 21/11/2019, đọc theo Văn bản hợp nhất số 39/VBHN-VPQH ngày 16/3/2026; lưu ý văn bản hợp nhất thể hiện nội dung đã được sửa đổi, không phải văn bản quy phạm pháp luật ban hành mới. Đối chiếu Điều 15 về thư viện cơ sở giáo dục phổ thông và khoản 3 Điều 47 về phối hợp hướng dẫn người học sử dụng tài nguyên, tiện ích thư viện.
- Nghị định số 93/2020/NĐ-CP ngày 18/8/2020 của Chính phủ quy định chi tiết một số điều của Luật Thư viện, trong phạm vi nội dung có liên quan.
- Thông tư số 16/2022/TT-BGDĐT ngày 22/11/2022 ban hành Quy định tiêu chuẩn thư viện cơ sở giáo dục mầm non và phổ thông; phải đối chiếu văn bản sửa đổi, bổ sung và quy định về thẩm quyền còn hiệu lực tại ngày ký.
- Nghị định số 30/2020/NĐ-CP ngày 05/3/2020 về công tác văn thư, áp dụng đối với thể thức và kỹ thuật trình bày văn bản hành chính.
- Nhiệm vụ năm học 2026–2027, kế hoạch giáo dục nhà trường, kế hoạch hoạt động thư viện – thiết bị, nội quy thư viện và lịch phục vụ được phê duyệt.
- Danh sách học sinh được giới thiệu, lựa chọn tham gia Đội cộng tác viên thư viện và điều kiện thực tế tại các điểm trường.
${additionalBases.length?additionalBases.map(x=>'- Căn cứ bổ sung do người soạn cung cấp: '+x+' (cần xác minh bản chính, hiệu lực và điều khoản áp dụng).').join('\n'):''}
Lưu ý pháp lý: các văn bản trên tạo khung căn cứ cho hoạt động thư viện và hướng dẫn người học; không mặc nhiên xác lập một mô hình “Đội cộng tác viên thư viện” bắt buộc hoặc trao thẩm quyền nghiệp vụ cho học sinh. Việc thành lập, danh sách, nhiệm vụ và giám sát phải được Hiệu trưởng xem xét theo thẩm quyền, quy chế nội bộ và hướng dẫn của cơ quan quản lý giáo dục địa phương.
2. Đặc điểm tình hình
Nhà trường có trên 40 lớp tại 02 điểm trường. Hoạt động cộng tác viên cần hỗ trợ học sinh tiếp cận sách, giữ gìn tài liệu, xây dựng nền nếp đọc và tuyên truyền văn hóa đọc; việc bố trí cộng tác viên phải phù hợp độ tuổi, lịch học và điều kiện từng điểm trường.
Nhân viên phụ trách thư viện – thiết bị là đầu mối hướng dẫn nghiệp vụ, theo dõi hoạt động; giáo viên chủ nhiệm phối hợp quản lý học sinh. Cộng tác viên là học sinh, chỉ thực hiện công việc hỗ trợ đơn giản, phù hợp lứa tuổi, dưới sự hướng dẫn và giám sát của người lớn; không thay thế nhiệm vụ chuyên môn của nhân viên thư viện.
3. Nội dung cần rà soát đầu năm
- Danh sách, lớp, điểm trường, số lượng cộng tác viên và học sinh dự phòng (nếu có).
- Nhu cầu hỗ trợ thư viện theo khung giờ, lịch đọc, hoạt động chủ điểm và điều kiện không gian.
- Nội quy thư viện, quy trình mượn – trả, cách sắp xếp sách, biểu mẫu trực và đầu mối giám sát.
- Khả năng tham gia tự nguyện, sự đồng thuận/trao đổi với cha mẹ học sinh khi cần theo quy định nhà trường.

II. MỤC ĐÍCH, YÊU CẦU
1. Mục đích
- Hình thành lực lượng học sinh tích cực hỗ trợ xây dựng môi trường đọc thân thiện, ngăn nắp, an toàn.
- Giúp cộng tác viên rèn luyện tinh thần trách nhiệm, kỹ năng giao tiếp, hợp tác, giữ gìn sách và hỗ trợ bạn đọc.
- Tăng cường tuyên truyền, giới thiệu sách, hướng dẫn bạn đọc và lan tỏa thói quen đọc trong học sinh.
- Tạo đầu mối phối hợp giữa thư viện, giáo viên chủ nhiệm, Tổng phụ trách Đội và học sinh.
2. Yêu cầu
- Lựa chọn công khai, phù hợp lứa tuổi, tinh thần tự nguyện, ý thức trách nhiệm và điều kiện tham gia; không tạo áp lực hoặc ảnh hưởng việc học.
- Nhiệm vụ rõ ràng, vừa sức, có người hướng dẫn; không giao học sinh xử lý tiền, dữ liệu cá nhân, tài sản có giá trị, sách hư hỏng nghiêm trọng hoặc công việc nguy hiểm.
- Mỗi hoạt động có lịch, người giám sát, sản phẩm và minh chứng phù hợp.
- Không sử dụng cộng tác viên thay thế nhân viên thư viện, giáo viên hoặc người được giao trách nhiệm quản lý.
- Đánh giá dựa trên mức độ tham gia, thái độ, tinh thần trách nhiệm và kết quả thực tế; không đặt chỉ tiêu thành tích thiếu căn cứ.

III. MỤC TIÊU VÀ KẾT QUẢ CẦN ĐẠT
1. Mục tiêu chung
Tổ chức Đội cộng tác viên thư viện hoạt động nền nếp trong năm học 2026–2027, hỗ trợ phục vụ bạn đọc, giữ gìn tài liệu, tuyên truyền giới thiệu sách và xây dựng văn hóa đọc ở các lớp/điểm trường.
2. Kết quả cần đạt
- Có quyết định hoặc văn bản phê duyệt danh sách, phân công và người phụ trách theo thẩm quyền nhà trường.
- Cộng tác viên được hướng dẫn nội quy, kỹ năng cơ bản và quy trình hỗ trợ trước khi nhận nhiệm vụ.
- Có lịch hoạt động/ca hỗ trợ phù hợp thời khóa biểu và điều kiện thực tế.
- Duy trì các hoạt động hỗ trợ sắp xếp sách, hướng dẫn bạn đọc, tuyên truyền và giới thiệu sách dưới sự giám sát.
- Có sổ hoặc phiếu theo dõi hoạt động, ghi nhận việc tham gia, khó khăn và đề xuất.
- Cuối học kỳ/năm học có đánh giá, ghi nhận và đề xuất kiện toàn đội ngũ.
3. Chỉ tiêu cần chốt
Số lượng cộng tác viên, số buổi/ca hỗ trợ, số hoạt động giới thiệu sách, số lớp/điểm trường tham gia và mức độ hoàn thành được xác định sau khi có danh sách, lịch học, điều kiện phục vụ và phê duyệt của Hiệu trưởng; không tự đặt số liệu.

IV. ĐỐI TƯỢNG, TIÊU CHUẨN VÀ TỔ CHỨC ĐỘI
1. Đối tượng
Học sinh các khối lớp được nhà trường xem xét lựa chọn theo điều kiện thực tế; ưu tiên học sinh yêu thích đọc sách, có ý thức giữ gìn tài sản chung, giao tiếp phù hợp và có thể tham gia theo lịch.
2. Tiêu chuẩn đề xuất
- Có tinh thần tự nguyện, yêu thích sách và có ý thức trách nhiệm.
- Chấp hành nội quy trường học, thư viện; biết hợp tác và giao tiếp lịch sự.
- Bảo đảm việc tham gia không ảnh hưởng học tập, sức khỏe và sinh hoạt cá nhân.
- Được giáo viên chủ nhiệm giới thiệu/xác nhận theo quy trình nội bộ của nhà trường.
3. Tổ chức và phân công
- Người phụ trách chung: Hiệu trưởng hoặc người được Hiệu trưởng phân công.
- Đầu mối hướng dẫn nghiệp vụ: nhân viên phụ trách thư viện.
- Đầu mối phối hợp: Tổng phụ trách Đội, giáo viên chủ nhiệm và giáo viên phụ trách tại các điểm trường.
- Nhóm trưởng/nhóm phó (nếu cần): do nhà trường lựa chọn trong số cộng tác viên; hỗ trợ nhắc lịch, tập hợp phản hồi, không tự ý điều hành công việc ngoài phân công.
- Danh sách họ tên, lớp, điểm trường, nhiệm vụ và lịch tham gia lập thành phụ lục sau khi được xác nhận.

V. NỘI DUNG HOẠT ĐỘNG VÀ BIỆN PHÁP THỰC HIỆN
1. Kiện toàn và hướng dẫn Đội cộng tác viên
- Thông báo mục đích, quyền lợi, trách nhiệm và nguyên tắc tham gia; tiếp nhận đề xuất từ giáo viên chủ nhiệm.
- Rà soát danh sách, phân nhóm theo khối/lớp/điểm trường và khả năng tham gia.
- Tổ chức buổi hướng dẫn ban đầu: nội quy thư viện; cách chào hỏi, hỗ trợ bạn đọc; cách nhận biết ký hiệu/xếp sách theo hướng dẫn; quy trình báo người phụ trách khi phát hiện sách hư hỏng, thất lạc hoặc tình huống bất thường.
- Hướng dẫn thực hành tại chỗ và kiểm tra mức độ hiểu quy trình trước khi phân công.
Sản phẩm/minh chứng: danh sách được duyệt; nội dung hướng dẫn; tài liệu nội quy; biên bản hoặc phiếu ghi nhận buổi hướng dẫn.
2. Hỗ trợ sắp xếp, bảo quản tài liệu
- Hỗ trợ xếp sách đúng vị trí đã được nhân viên thư viện hướng dẫn; giữ bàn ghế, góc đọc gọn gàng.
- Nhắc bạn đọc không gấp mép, vẽ, xé, làm ướt hoặc viết lên sách; sử dụng dấu trang khi cần.
- Quan sát và báo ngay cho nhân viên thư viện khi phát hiện sách rách, mất trang, ẩm mốc, sai vị trí hoặc có nguy cơ thất lạc.
- Chỉ lau dọn, di chuyển tài liệu nhẹ khi được hướng dẫn; không tự ý di chuyển tủ/kệ nặng, trèo cao hoặc xử lý hóa chất.
Sản phẩm/minh chứng: lịch hỗ trợ; phiếu kiểm tra góc đọc; ghi nhận tình trạng tài liệu và nội dung đã báo người phụ trách.
3. Hỗ trợ hướng dẫn bạn đọc và mượn – trả
- Hướng dẫn bạn đọc tìm khu vực sách theo biển chỉ dẫn/ký hiệu đã được hướng dẫn.
- Nhắc học sinh xếp hàng, giữ trật tự, đọc đúng khu vực và trả sách đúng nơi quy định.
- Hỗ trợ chuyển sách/phiếu trong quy trình mượn – trả khi có nhân viên thư viện hoặc giáo viên giám sát.
- Không tự quyết định cho mượn, gia hạn, xử lý mất sách, thu tiền hoặc ghi/chỉnh sửa dữ liệu bạn đọc nếu chưa được người có thẩm quyền giao và hướng dẫn.
Sản phẩm/minh chứng: lịch trực; phiếu theo dõi ca hỗ trợ; ghi nhận phản hồi của bạn đọc.
4. Tuyên truyền và giới thiệu sách
- Tham gia lựa chọn sách phù hợp chủ điểm tháng dưới sự hướng dẫn của nhân viên thư viện và giáo viên.
- Thực hiện giới thiệu ngắn về cuốn sách yêu thích bằng hình thức kể chuyện, đọc trích đoạn ngắn, vẽ tranh, làm thẻ giới thiệu hoặc phát thanh theo kế hoạch.
- Phối hợp chuẩn bị góc trưng bày, bảng tin, ngày hội đọc, hoạt động hưởng ứng Ngày Sách và Văn hóa đọc Việt Nam.
- Nội dung giới thiệu phải phù hợp lứa tuổi, tôn trọng bản quyền; không tự ý đăng hình ảnh/thông tin cá nhân học sinh lên mạng.
Sản phẩm/minh chứng: thẻ giới thiệu sách, bài nói/bài viết, tranh, ảnh hoạt động được phép sử dụng, tin bài và danh mục sách theo chủ điểm.
5. Hỗ trợ hoạt động đọc tại lớp và điểm trường
- Phối hợp giáo viên chủ nhiệm chuẩn bị sách cho giờ đọc, góc thư viện lớp hoặc hoạt động đọc theo kế hoạch.
- Hỗ trợ phát/thu hồi sách, nhắc giữ gìn sách và sắp xếp sau hoạt động; việc quản lý lớp và đánh giá học sinh do giáo viên đảm nhiệm.
- Phối hợp luân chuyển sách giữa các lớp/điểm trường theo lịch do nhân viên thư viện và nhà trường phê duyệt.
Sản phẩm/minh chứng: lịch luân chuyển; phiếu giao nhận; danh mục sách; ghi nhận hoạt động đọc.
6. Theo dõi, động viên và phát triển kỹ năng
- Duy trì trao đổi định kỳ để lắng nghe khó khăn, điều chỉnh lịch và hỗ trợ cộng tác viên.
- Ghi nhận tinh thần trách nhiệm, thái độ phục vụ, khả năng phối hợp và ý thức bảo quản tài liệu.
- Tổ chức chia sẻ kinh nghiệm, hướng dẫn bổ sung khi có cộng tác viên mới hoặc thay đổi nhiệm vụ.
- Khen thưởng/biểu dương (nếu có) căn cứ tiêu chí, quy trình và thẩm quyền của nhà trường; không mặc định phát sinh kinh phí.

VI. TIẾN ĐỘ THỰC HIỆN NĂM HỌC 2026–2027
1. Tháng 8/2026: Rà soát nhu cầu, dự kiến cơ cấu và tiêu chuẩn cộng tác viên; chuẩn bị nội quy, nội dung hướng dẫn và dự thảo phân công. Sản phẩm: dự thảo danh sách, tài liệu hướng dẫn, kế hoạch trình duyệt.
2. Tháng 9/2026: Kiện toàn/ra mắt Đội; hướng dẫn nội quy, kỹ năng cơ bản; phân nhóm và thống nhất lịch hỗ trợ. Sản phẩm: danh sách được duyệt, phân công, lịch hoạt động, minh chứng hướng dẫn.
3. Tháng 10/2026: Tổ chức các ca hỗ trợ sắp xếp sách, hướng dẫn bạn đọc, giữ gìn góc đọc; triển khai giới thiệu sách theo chủ điểm. Sản phẩm: phiếu theo dõi ca, thẻ giới thiệu sách, ghi nhận hoạt động.
4. Tháng 11/2026: Phối hợp hoạt động đọc, giới thiệu sách gắn với chủ điểm tri ân thầy cô; hướng dẫn cộng tác viên hỗ trợ trưng bày và truyền thông. Sản phẩm: nội dung giới thiệu, sản phẩm học sinh, minh chứng hoạt động.
5. Tháng 12/2026: Rà soát hoạt động học kỳ I; củng cố kỹ năng bảo quản sách, xếp sách và hỗ trợ bạn đọc; điều chỉnh lịch nếu cần. Sản phẩm: bảng tổng hợp hoạt động, nhận xét học kỳ I, đề xuất điều chỉnh.
6. Tháng 01/2027: Duy trì hỗ trợ trước kỳ nghỉ; tuyên truyền giữ gìn sách và tài liệu; kiểm tra việc bàn giao, sắp xếp khu vực đọc. Sản phẩm: phiếu kiểm tra, ghi nhận tuyên truyền, danh sách nhiệm vụ hoàn thành.
7. Tháng 02/2027: Kiện toàn lịch sau kỳ nghỉ; nhắc lại nội quy, quy trình hỗ trợ; triển khai giới thiệu sách theo chủ điểm phù hợp. Sản phẩm: lịch cập nhật, nội dung giới thiệu sách.
8. Tháng 3/2027: Tổ chức hoạt động lan tỏa văn hóa đọc, kể chuyện/giới thiệu sách hoặc trưng bày theo kế hoạch nhà trường; đánh giá giữa học kỳ II. Sản phẩm: kế hoạch hoạt động, sản phẩm học sinh, phiếu nhận xét.
9. Tháng 4/2027: Phối hợp hoạt động hưởng ứng Ngày Sách và Văn hóa đọc Việt Nam theo hướng dẫn; phát huy vai trò cộng tác viên trong hỗ trợ bạn đọc và truyền thông. Sản phẩm: nội dung tuyên truyền, danh mục sách trưng bày, minh chứng hoạt động.
10. Tháng 5/2027: Tổng hợp kết quả năm học; đánh giá cộng tác viên; thu hồi, bàn giao thẻ/biểu mẫu/tài liệu được giao; đề xuất biểu dương và nhân sự tiếp tục tham gia. Sản phẩm: báo cáo tổng kết, phiếu đánh giá, đề xuất khen thưởng/kiện toàn.
11. Tháng 6–7/2027: Phối hợp rà soát, sắp xếp tài liệu và chuẩn bị điều kiện cho năm học mới nếu nhà trường tổ chức hoạt động hè; chỉ thực hiện theo phân công, điều kiện và lịch được phê duyệt. Sản phẩm: danh mục bàn giao, ghi nhận hỗ trợ, đề xuất cho năm học tiếp theo.
12. Mốc lịch cụ thể: ${period}. Các tháng đã qua cần cập nhật kết quả thực tế; không ghi nhận hoạt động đã hoàn thành nếu không có minh chứng.

VII. PHÂN CÔNG TRÁCH NHIỆM
1. Hiệu trưởng
- Chỉ đạo chung; xem xét phê duyệt kế hoạch, danh sách, phân công và điều kiện hoạt động.
- Chỉ đạo phối hợp giữa thư viện, Tổng phụ trách Đội, tổ chuyên môn và giáo viên chủ nhiệm; kiểm tra, xem xét xử lý vấn đề phát sinh.
2. Nhân viên phụ trách thư viện
- Tham mưu kế hoạch, tiêu chuẩn, danh sách và lịch hoạt động; trực tiếp hướng dẫn nghiệp vụ, nội quy, kỹ năng phục vụ bạn đọc và bảo quản sách.
- Phân công nhiệm vụ phù hợp lứa tuổi; theo dõi hoạt động, kiểm tra kết quả, ghi nhận minh chứng và báo cáo Hiệu trưởng.
- Quản lý nghiệp vụ mượn – trả, tài liệu, tài sản và dữ liệu bạn đọc; cộng tác viên chỉ hỗ trợ phần việc được hướng dẫn.
3. Tổng phụ trách Đội
- Phối hợp giới thiệu, động viên, tổ chức sinh hoạt và tuyên truyền văn hóa đọc.
- Phối hợp quản lý, giám sát học sinh khi tham gia hoạt động ngoài giờ theo kế hoạch nhà trường.
4. Giáo viên chủ nhiệm
- Giới thiệu học sinh phù hợp; trao đổi với cha mẹ học sinh khi cần; phối hợp theo dõi lịch tham gia và việc bảo đảm học tập.
- Hướng dẫn, giám sát cộng tác viên trong lớp; phản hồi về thái độ, mức độ tham gia và khó khăn.
5. Nhóm trưởng/nhóm phó cộng tác viên (nếu được phân công)
- Nhắc lịch, tập hợp đề xuất, hỗ trợ phối hợp trong nhóm.
- Báo cáo người hướng dẫn khi có sự cố; không tự ý thay đổi nhiệm vụ hoặc phân công bạn khác.
6. Cộng tác viên thư viện
- Tham gia đúng lịch; thực hiện nhiệm vụ vừa sức, đúng hướng dẫn; giao tiếp lịch sự và tôn trọng bạn đọc.
- Giữ gìn sách, thiết bị và không gian đọc; báo người phụ trách khi phát hiện bất thường.
- Không tự ý mang sách/tài sản ra khỏi thư viện, truy cập hồ sơ riêng, thu tiền hoặc đăng tải hình ảnh/thông tin cá nhân.
7. Chế độ báo cáo
- Nhóm trưởng (nếu có) phản hồi sau ca/hoạt động; nhân viên thư viện tổng hợp theo tháng và báo cáo Hiệu trưởng theo lịch được duyệt.
- Báo cáo đột xuất ngay khi có mất mát, hư hỏng, mất an toàn hoặc vấn đề liên quan đến học sinh.
- Lịch báo cáo và biểu mẫu cụ thể: ${period}.

VIII. KINH PHÍ VÀ ĐIỀU KIỆN BẢO ĐẢM
- Ưu tiên sử dụng cơ sở vật chất, tài liệu, vật tư và nguồn lực hiện có.
- Chi phí tài liệu hướng dẫn, thẻ cộng tác viên, bảng phân công, vật liệu trưng bày (nếu phát sinh) phải được lập dự toán và phê duyệt theo quy định.
- Nguồn tài trợ/hiến tặng (nếu có) phải tự nguyện, công khai, minh bạch và tiếp nhận đúng quy định; không đặt khoản thu bắt buộc đối với học sinh/cha mẹ học sinh.

IX. KIỂM TRA, ĐÁNH GIÁ VÀ ĐIỀU CHỈNH
1. Nội dung đánh giá
- Chấp hành lịch và nội quy; thái độ, tinh thần trách nhiệm và giao tiếp.
- Mức độ hoàn thành nhiệm vụ được giao; khả năng phối hợp và ý thức giữ gìn tài liệu.
- Sự phù hợp của lịch trực, phân công và hoạt động với việc học của học sinh.
2. Cách thức đánh giá
- Theo dõi qua phiếu ca trực, nhận xét của người hướng dẫn, sản phẩm hoạt động và phản hồi của bạn đọc.
- Sơ kết học kỳ I, đánh giá cuối năm; trao đổi riêng khi cộng tác viên gặp khó khăn hoặc cần điều chỉnh nhiệm vụ.
- Việc biểu dương/khen thưởng thực hiện theo tiêu chí và thẩm quyền; không sử dụng tiêu chí chỉ dựa trên số lượt trực.
3. Điều chỉnh
Khi cộng tác viên nghỉ, chuyển lớp/điểm trường hoặc không thể tiếp tục, giáo viên chủ nhiệm và nhân viên thư viện đề xuất thay thế; Hiệu trưởng hoặc người được phân công xem xét quyết định.

X. TỔ CHỨC THỰC HIỆN
Các bộ phận, cá nhân được phân công căn cứ kế hoạch này tổ chức thực hiện. Nhân viên phụ trách thư viện là đầu mối theo dõi, tổng hợp; định kỳ báo cáo Hiệu trưởng. Trong quá trình triển khai, nếu có khó khăn hoặc phát sinh nội dung vượt thẩm quyền, kịp thời báo cáo để xem xét điều chỉnh.

PHỤ LỤC 1. DANH SÁCH ĐỘI CỘNG TÁC VIÊN THƯ VIỆN
STT | HỌ VÀ TÊN | LỚP | ĐIỂM TRƯỜNG | NHIỆM VỤ/ NHÓM | LỊCH THAM GIA | GHI CHÚ
1 | [BỔ SUNG] | [LỚP] | [ĐIỂM TRƯỜNG] | [NHIỆM VỤ] | [LỊCH] | 
(Danh sách lập theo quyết định/phê duyệt thực tế; không tự tạo tên học sinh.)

PHỤ LỤC 2. BẢNG PHÂN CÔNG HOẠT ĐỘNG
STT | NỘI DUNG | NGƯỜI HƯỚNG DẪN | CỘNG TÁC VIÊN/ NHÓM | THỜI GIAN | SẢN PHẨM/MINH CHỨNG
1 | Hướng dẫn nội quy, kỹ năng cơ bản | Nhân viên thư viện | [NHÓM] | [NGÀY] | Tài liệu/phiếu ghi nhận
2 | Sắp xếp sách, giữ gìn góc đọc | Nhân viên thư viện | [NHÓM] | Theo lịch | Phiếu kiểm tra
3 | Hỗ trợ hướng dẫn bạn đọc | Nhân viên thư viện/giáo viên | [NHÓM] | Theo ca | Phiếu theo dõi ca
4 | Giới thiệu sách, tuyên truyền | Nhân viên thư viện/Tổng phụ trách Đội | [NHÓM] | Theo chủ điểm | Thẻ/bài giới thiệu, sản phẩm
5 | Hỗ trợ giờ đọc/luân chuyển sách | Nhân viên thư viện/giáo viên chủ nhiệm | [NHÓM] | Theo kế hoạch | Phiếu giao nhận, ghi nhận hoạt động
6 | Sơ kết, tổng kết, đánh giá | Nhân viên thư viện/GVCN | Toàn đội | Học kỳ/năm học | Báo cáo, phiếu đánh giá

PHỤ LỤC 3. PHIẾU THEO DÕI HOẠT ĐỘNG CỘNG TÁC VIÊN
Ngày/tháng: [....]  Điểm trường: [....]  Nhóm/cộng tác viên: [....]
Nội dung hỗ trợ: [....]  Người hướng dẫn/giám sát: [....]
Kết quả/sản phẩm: [....]
Khó khăn hoặc sự việc cần báo: [....]
Nhận xét của người hướng dẫn: [....]
Xác nhận: [....]

PHỤ LỤC 4. TIÊU CHÍ ĐÁNH GIÁ CUỐI KỲ
- Tham gia đúng lịch hoặc báo trước khi không thể tham gia.
- Chấp hành nội quy, hướng dẫn và quy tắc an toàn.
- Giao tiếp lịch sự, hỗ trợ bạn đọc đúng mực.
- Có ý thức giữ gìn sách, thiết bị và không gian đọc.
- Biết phối hợp, báo cáo kịp thời khi phát sinh sự việc.
- Có sản phẩm/đóng góp phù hợp với nhiệm vụ được giao.
Mức đánh giá và cách ghi nhận do nhà trường thống nhất, phê duyệt trước khi áp dụng.

XI. HỒ SƠ, MINH CHỨNG CẦN LƯU
- Kế hoạch và văn bản phê duyệt danh sách/phân công Đội cộng tác viên.
- Danh sách cộng tác viên theo lớp, điểm trường; lịch hoạt động.
- Nội dung/tài liệu hướng dẫn; minh chứng buổi tập huấn ban đầu.
- Phiếu theo dõi ca, nhận xét của người hướng dẫn, biên bản sơ kết/tổng kết.
- Thẻ giới thiệu sách, sản phẩm học sinh, tin bài/hình ảnh được phép sử dụng.
- Báo cáo hoạt động, đề xuất điều chỉnh và biểu dương (nếu có).

XII. THÔNG TIN CẦN XÁC NHẬN TRƯỚC KHI BAN HÀNH
- Danh sách học sinh, lớp, điểm trường, số lượng và người hướng dẫn cụ thể.
- Tên chính thức đơn vị, người ký, số văn bản, ngày ban hành và nơi nhận.
- Lịch trực/sinh hoạt phù hợp thời khóa biểu và điều kiện từng điểm trường.
- Nội quy thư viện, quy trình mượn – trả và biểu mẫu nhà trường đang sử dụng.
- Căn cứ pháp lý, hướng dẫn của cơ quan quản lý giáo dục địa phương và chế độ báo cáo.
- Nguồn lực, kinh phí (nếu có) và phê duyệt của Hiệu trưởng.

Nơi nhận:
- Ban Giám hiệu;
- Tổng phụ trách Đội, tổ chuyên môn, giáo viên chủ nhiệm và cộng tác viên (để thực hiện);
- Lưu: VT, hồ sơ thư viện.

Trường Xuân, ngày ...... tháng ...... năm 2026

HIỆU TRƯỞNG
(Ký, ghi rõ họ tên)

TÀI LIỆU NGUỒN TÍCH HỢP
${sourceText}

GHI CHÚ: Các mốc tháng 8–11/2026 đã qua tại thời điểm hiện tại cần cập nhật theo hồ sơ thực tế; không ghi nhận là đã hoàn thành nếu không có minh chứng. Đây là dự thảo tham mưu, cần rà soát căn cứ, thẩm quyền và dữ liệu trước khi trình ký.`
}
