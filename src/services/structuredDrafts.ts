type Kind = 'Kế hoạch' | 'Quyết định' | 'Thông báo' | 'Báo cáo' | 'Biên bản' | 'Phân công nhiệm vụ'

const clean = (s:string) => s.trim()
const missing = (s:string, label:string) => s.trim() || `[CẦN XÁC NHẬN: ${label}]`
const bullets = (s:string) => s.trim() ? s.trim() : '[Chưa có tài liệu nguồn; cần đối chiếu nhiệm vụ được giao trước khi chốt nội dung.]'
function separateLegalBases(input:string) {
 const marker=/(?:\n\s*)Căn cứ pháp lý(?:\s+do)?\s+người soạn cung cấp để đối chiếu:\s*/i
 const parts=input.split(marker)
 return {source:(parts[0]||'').trim(),legalBases:parts.slice(1).join('\n').trim()}
}
const legalBasisLines=(input:string)=>input.split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
const closing = `\n\nNơi nhận:\n- [Cơ quan/bộ phận nhận văn bản theo thực tế];\n- Lưu: VT, [hồ sơ chuyên môn].\n\nTrường Xuân, ngày ...... tháng ...... năm ......\n\n[CHỨC DANH NGƯỜI CÓ THẨM QUYỀN]\n(Ký, ghi rõ họ tên)`

function monthlySchoolYearTable(title:string, specific:string[]) {
 const activities = [
  ['Tháng 8','Rà soát căn cứ, văn bản giao nhiệm vụ, hiện trạng, số liệu nền, đối tượng, nguồn lực và công việc đầu năm đã triển khai. Việc đã qua chỉ ghi nhận khi có minh chứng; việc chưa làm chuyển thành nhiệm vụ khắc phục.','Bộ phận tham mưu chủ trì; người đứng đầu chỉ đạo; các bộ phận liên quan cung cấp dữ liệu.','Phiếu rà soát; danh mục căn cứ; dữ liệu nền; danh sách nội dung tồn tại.'],
  ['Tháng 9','Hoàn thiện kế hoạch chi tiết, chỉ tiêu có căn cứ, lịch thực hiện và phân công; phổ biến yêu cầu đến các bộ phận/đối tượng liên quan.','Đầu mối tham mưu chủ trì; người đứng đầu phê duyệt; bộ phận phối hợp xác nhận phần việc.','Kế hoạch được duyệt; bảng phân công; lịch công tác; minh chứng phổ biến.'],
  ['Tháng 10','Triển khai nhiệm vụ chuyên môn trọng tâm thứ nhất: '+(specific[0]||title)+'.','Bộ phận/cá nhân được giao chủ trì; đơn vị liên quan phối hợp theo chức năng.','Hồ sơ triển khai; sản phẩm; dữ liệu và minh chứng thực tế.'],
  ['Tháng 11','Tiếp tục nhiệm vụ trọng tâm thứ nhất; kiểm tra chất lượng, tiến độ, mức độ tham gia và xử lý nội dung chưa đạt.','Đầu mối nhiệm vụ chủ trì; bộ phận theo dõi kiểm tra; người đứng đầu chỉ đạo xử lý vướng mắc.','Sản phẩm; biên bản/phiếu kiểm tra; danh sách việc cần khắc phục.'],
  ['Tháng 12','Triển khai nhiệm vụ trọng tâm thứ hai: '+(specific[1]||title)+'. Rà soát tình hình thực hiện học kỳ I.','Bộ phận/cá nhân được giao chủ trì; các đơn vị phối hợp; đầu mối tổng hợp số liệu.','Hồ sơ nhiệm vụ; sản phẩm; bảng theo dõi tiến độ và số liệu học kỳ I.'],
  ['Tháng 1','Sơ kết học kỳ I; đối chiếu mục tiêu, chỉ tiêu, sản phẩm, kinh phí và minh chứng; điều chỉnh kế hoạch học kỳ II khi được phê duyệt.','Đầu mối tham mưu tổng hợp; các bộ phận báo cáo; người đứng đầu chủ trì xem xét.','Báo cáo sơ kết; bảng đối chiếu chỉ tiêu; nội dung điều chỉnh được duyệt.'],
  ['Tháng 2','Ổn định triển khai sau kỳ nghỉ; cập nhật lịch, nhân lực, đối tượng và điều kiện; khắc phục tồn tại học kỳ I.','Bộ phận chủ trì từng nhiệm vụ; đầu mối tổng hợp theo dõi; các bên phối hợp.','Lịch cập nhật; phiếu theo dõi khắc phục; minh chứng hoạt động.'],
  ['Tháng 3','Triển khai nhiệm vụ trọng tâm thứ ba: '+(specific[2]||title)+'. Kiểm tra giữa kỳ II và rà soát thay đổi văn bản, hướng dẫn, thẩm quyền nếu có.','Đầu mối nhiệm vụ chủ trì; bộ phận chuyên môn phối hợp; người đứng đầu xử lý nội dung vượt thẩm quyền.','Sản phẩm nhiệm vụ; biên bản kiểm tra; danh mục văn bản cập nhật.'],
  ['Tháng 4','Triển khai nhiệm vụ trọng tâm thứ tư: '+(specific[3]||title)+'. Tập trung hoàn thành sản phẩm theo mục tiêu đã phê duyệt.','Bộ phận/cá nhân chủ trì; bộ phận phối hợp thực hiện; đầu mối theo dõi tiến độ.','Sản phẩm đầu ra; bảng tiến độ; hình ảnh/tài liệu/biên bản minh chứng phù hợp.'],
  ['Tháng 5','Tổng rà soát kết quả năm học; đánh giá chỉ tiêu, chất lượng sản phẩm, mức độ hoàn thành, tồn tại và nguyên nhân; đề xuất nhiệm vụ năm sau.','Đầu mối tham mưu tổng hợp; các bộ phận xác nhận số liệu; người đứng đầu xem xét kết quả.','Báo cáo tổng kết; bảng đối chiếu chỉ tiêu; danh mục minh chứng; kiến nghị.'],
  ['Tháng 6','Hoàn thiện hồ sơ, bàn giao, lưu trữ, xử lý tồn đọng và bảo quản tài sản/tài liệu liên quan theo nhiệm vụ thực tế.','Bộ phận chủ trì hoàn thiện hồ sơ; bộ phận lưu trữ/tài sản phối hợp; người đứng đầu kiểm tra.','Biên bản bàn giao; danh mục hồ sơ lưu; danh sách tồn đọng và hạn xử lý.'],
  ['Tháng 7','Đánh giá công tác chuẩn bị chu kỳ tiếp theo; đề xuất điều chỉnh mục tiêu, nguồn lực, lịch và phương án triển khai năm học/công tác mới.','Đầu mối tham mưu chủ trì; các bộ phận góp ý; người đứng đầu xem xét phê duyệt nội dung thuộc thẩm quyền.','Báo cáo chuẩn bị; dự thảo kế hoạch tiếp theo; đề xuất nguồn lực.']
 ];
 return ['| Thời gian | Nhiệm vụ cụ thể gắn với nội dung kế hoạch | Chủ trì, phối hợp | Sản phẩm/minh chứng |','|---|---|---|---|',...activities.map(x=>'| '+x.join(' | ')+' |')].join('\n')+'\n\nGhi chú: Đây là khung điều hành năm học từ tháng 8 đến tháng 7. Phải điều chỉnh theo thời điểm ban hành, thời hạn trong văn bản chỉ đạo và chu kỳ thực tế. Không coi nhiệm vụ đã qua là đã hoàn thành nếu chưa có minh chứng; không tự gán tên cá nhân.';
}

function plan(title:string,scope:string,source:string,notes:string) {
 const all = (title+' '+scope+' '+source+' '+notes).normalize('NFC').toLocaleLowerCase('vi')
 const has=(re:RegExp)=>re.test(all)
 const domain = has(/y tế|sức khỏe|phòng chống dịch|vệ sinh|tai nạn|sơ cứu/) ? 'y tế học đường và an toàn sức khỏe'
  : has(/chuyên môn|dạy học|giáo dục|kiểm tra đánh giá|chất lượng giáo dục|sinh hoạt tổ/) ? 'chuyên môn và chất lượng giáo dục'
  : has(/tập huấn|bồi dưỡng|chuyên đề|hội thảo/) ? 'tập huấn, bồi dưỡng và phát triển năng lực'
  : has(/cơ sở vật chất|sửa chữa|xây dựng|phòng học|thiết bị/) ? 'cơ sở vật chất và thiết bị'
  : has(/thi đua|khen thưởng|phong trào/) ? 'thi đua và phong trào'
  : has(/đội thiếu niên|sao nhi đồng|hoạt động đội|ngoại khóa|trải nghiệm/) ? 'hoạt động Đội và trải nghiệm'
  : has(/tuyển sinh|phổ cập/) ? 'tuyển sinh và phổ cập giáo dục'
  : has(/thư viện|văn hóa đọc|giới thiệu sách|mượn.*trả/) ? 'thư viện và phát triển văn hóa đọc'
  : 'nhiệm vụ/hoạt động được giao'
 const specific = has(/y tế|sức khỏe|phòng chống dịch|vệ sinh|tai nạn|sơ cứu/) ? [
 'Rà soát nguy cơ và điều kiện thực tế: đối tượng, địa điểm, thời điểm, nhân lực, trang thiết bị, vật tư và đầu mối phối hợp; xác định tình huống cần báo cáo hoặc chuyển tuyến.',
 'Xây dựng quy trình truyền thông, phòng ngừa, tiếp nhận thông tin và xử lý tình huống; không thực hiện thao tác chuyên môn vượt năng lực hoặc thẩm quyền.',
 'Tổ chức truyền thông/hướng dẫn phù hợp lứa tuổi; theo dõi sự tham gia và phản hồi; bảo đảm bảo mật thông tin cá nhân.',
 'Kiểm tra điều kiện an toàn, vật tư và hồ sơ theo dõi; ghi nhận sự cố và báo cáo đúng quy trình.'
 ] : has(/chuyên môn|dạy học|giáo dục|kiểm tra đánh giá|chất lượng giáo dục|sinh hoạt tổ/) ? [
 'Phân tích mục tiêu giáo dục, đối tượng học sinh, yêu cầu cần đạt và kế hoạch giáo dục hiện hành; rà soát dữ liệu chất lượng ban đầu.',
 'Lựa chọn nội dung, phương pháp, học liệu và hình thức tổ chức phù hợp từng khối/lớp; bảo đảm phân hóa và hỗ trợ học sinh cần giúp đỡ.',
 'Tổ chức sinh hoạt chuyên môn/dự giờ/nghiên cứu bài học hoặc kiểm tra đánh giá theo kế hoạch được duyệt; sử dụng tiêu chí và công cụ thống nhất.',
 'Phân tích kết quả, phản hồi chuyên môn, xác định biện pháp cải tiến và theo dõi tác động.'
 ] : has(/tập huấn|bồi dưỡng|chuyên đề|hội thảo/) ? [
 'Khảo sát nhu cầu và năng lực đầu vào; xác định đối tượng, chuẩn đầu ra, nội dung ưu tiên và hình thức bồi dưỡng.',
 'Lựa chọn báo cáo viên có năng lực phù hợp; chuẩn bị tài liệu, thiết bị, địa điểm, kinh phí và phương án dự phòng.',
 'Tổ chức theo chương trình; quản lý danh sách, thời lượng, tương tác, thực hành và sản phẩm sau tập huấn.',
 'Đánh giá mức độ đạt mục tiêu qua bài thực hành/sản phẩm/phản hồi; theo dõi việc vận dụng sau bồi dưỡng.'
 ] : has(/cơ sở vật chất|sửa chữa|xây dựng|phòng học|thiết bị/) ? [
 'Khảo sát hiện trạng từng hạng mục/thiết bị; xác định vị trí, mức độ hư hỏng, nguy cơ mất an toàn và nhu cầu sử dụng.',
 'Phân loại việc bảo trì thường xuyên, sửa chữa, mua sắm hoặc đầu tư; lập hồ sơ kỹ thuật, dự toán và đề xuất theo thẩm quyền.',
 'Tổ chức thực hiện sau khi được phê duyệt; giám sát chất lượng, an toàn, tiến độ và nghiệm thu theo quy định.',
 'Cập nhật hồ sơ tài sản, bàn giao sử dụng, kế hoạch bảo trì và xử lý tồn tại.'
 ] : has(/thi đua|khen thưởng|phong trào/) ? [
 'Xác định mục tiêu, đối tượng, tiêu chí và phạm vi phong trào; bảo đảm tiêu chí rõ ràng, công khai, đo lường được và phù hợp quy định.',
 'Phổ biến nội dung, cách thức đăng ký, minh chứng, thời hạn và đầu mối tiếp nhận.',
 'Theo dõi tiến độ, hỗ trợ đơn vị/cá nhân tham gia; kiểm tra tính xác thực và tránh thành tích hình thức.',
 'Tổng hợp kết quả, tổ chức đánh giá/xét chọn đúng quy trình, công khai và lưu hồ sơ.'
 ] : has(/đội thiếu niên|sao nhi đồng|hoạt động đội|ngoại khóa|trải nghiệm/) ? [
 'Xác định mục tiêu giáo dục, độ tuổi, số lượng tham gia, địa điểm, thời lượng và yêu cầu an toàn.',
 'Thiết kế hoạt động trải nghiệm phù hợp; chuẩn bị nhân sự giám sát, phương tiện, vật tư, phương án thời tiết và tình huống khẩn cấp.',
 'Thông tin đến cha mẹ học sinh và các bên liên quan theo quy định; thực hiện yêu cầu đồng thuận/cho phép khi cần.',
 'Tổ chức, điểm danh, giám sát, đánh giá sản phẩm và rút kinh nghiệm; lưu hồ sơ, hình ảnh phù hợp quy định bảo vệ trẻ em.'
 ] : has(/tuyển sinh|phổ cập/) ? [
 'Rà soát chỉ tiêu, địa bàn, độ tuổi, dữ liệu dân cư/học sinh và văn bản hướng dẫn tuyển sinh/phổ cập hiện hành.',
 'Công khai điều kiện, hồ sơ, thời gian, địa điểm, quy trình tiếp nhận và đầu mối hỗ trợ.',
 'Tiếp nhận, kiểm tra, đối chiếu hồ sơ; bảo đảm công bằng, minh bạch, bảo mật dữ liệu cá nhân và xử lý trường hợp đặc thù đúng quy định.',
 'Tổng hợp số liệu, đối chiếu dữ liệu, báo cáo kết quả và lưu hồ sơ.'
 ] : has(/thư viện|văn hóa đọc|giới thiệu sách|mượn.*trả/) ? [
 'Khảo sát tài nguyên thông tin, nhu cầu bạn đọc, không gian, nhân lực và lịch phục vụ; kiểm kê và đối chiếu hồ sơ.',
 'Tổ chức nghiệp vụ tài nguyên, phục vụ bạn đọc, luân chuyển tài liệu, hoạt động đọc và truyền thông theo điều kiện thực tế.',
 'Theo dõi lượt phục vụ, mượn–trả, hoạt động, sản phẩm và phản hồi; bảo quản tài liệu và cập nhật minh chứng.',
 'Tự đánh giá, xác định điểm cần cải tiến và đề xuất nguồn lực theo tiêu chuẩn hiện hành.'
 ] : [
 'Phân tích văn bản giao nhiệm vụ và bối cảnh; xác định đối tượng, phạm vi, yêu cầu bắt buộc, thời hạn và sản phẩm đầu ra.',
 'Khảo sát hiện trạng, dữ liệu nền, nhân lực, cơ sở vật chất, kinh phí, rủi ro và các bên liên quan.',
 'Thiết kế nhóm hoạt động theo trình tự chuẩn bị – triển khai – theo dõi – đánh giá; mỗi hoạt động có đầu mối, phối hợp, thời hạn và minh chứng.',
 'Tổ chức kiểm tra tiến độ, xử lý vướng mắc, đánh giá kết quả và đề xuất điều chỉnh.'
 ]
 const separated=separateLegalBases(source)
 const sourceBlock=bullets(separated.source)
 const legalBasisBlock=legalBasisLines(separated.legalBases)
 const monthlyTable=monthlySchoolYearTable(title,specific)
 return `KẾ HOẠCH
Triển khai ${title}

I. CĂN CỨ PHÁP LÝ VÀ BỐI CẢNH
${legalBasisBlock.length?legalBasisBlock.map(x=>'- '+x).join('\n'):'[Chưa cung cấp căn cứ pháp lý cụ thể; cần bổ sung văn bản trực tiếp điều chỉnh nhiệm vụ trước khi trình ký.]'}
Các căn cứ do người soạn cung cấp phải được đối chiếu bản chính, cơ quan ban hành, ngày hiệu lực, văn bản sửa đổi/bổ sung và điều khoản áp dụng. Kế hoạch thuộc lĩnh vực ${domain}, áp dụng trong phạm vi ${scope}. Cơ sở thực tiễn gồm chức năng, nhiệm vụ của đơn vị, kế hoạch năm học/kế hoạch công tác và dữ liệu hiện trạng đã kiểm chứng.

II. MỤC ĐÍCH, YÊU CẦU
1. Mục đích
- Cụ thể hóa ${title} thành các hoạt động có mục tiêu, sản phẩm, thời hạn và trách nhiệm rõ ràng.
- Bảo đảm nhiệm vụ phù hợp đối tượng, điều kiện thực tế và yêu cầu chuyên môn của lĩnh vực ${domain}.
- Tạo căn cứ theo dõi, kiểm tra, đánh giá và cải tiến.
2. Yêu cầu
- Bám sát văn bản chỉ đạo; không tự mở rộng nhiệm vụ hoặc vượt thẩm quyền.
- Mỗi đầu việc xác định người/bộ phận chủ trì, phối hợp, thời hạn, nguồn lực, sản phẩm và minh chứng.
- Chỉ tiêu phải có số liệu nền hoặc căn cứ; không tự đặt số lượng, tỷ lệ, kinh phí.

III. ĐÁNH GIÁ HIỆN TRẠNG VÀ ĐIỀU KIỆN
1. Hiện trạng: ${missing(sourceBlock,'số liệu/hiện trạng cụ thể từ hồ sơ hoặc khảo sát')}.
2. Đối tượng, phạm vi: ${scope}; cần xác định quy mô, nhóm thụ hưởng và địa bàn thực hiện.
3. Nguồn lực: rà soát nhân sự, thời gian, cơ sở vật chất, trang thiết bị, kinh phí và khả năng phối hợp.
4. Rủi ro: xác định nguy cơ chậm tiến độ, thiếu nguồn lực, an toàn, dữ liệu và thay đổi văn bản; có biện pháp ứng phó tương ứng.

IV. MỤC TIÊU VÀ KẾT QUẢ CẦN ĐẠT
- Kết quả 1: hoàn thành các yêu cầu bắt buộc của văn bản chỉ đạo trong thời hạn đã xác nhận.
- Kết quả 2: mỗi hoạt động có sản phẩm đầu ra và hồ sơ minh chứng kiểm tra được.
- Kết quả 3: bảo đảm đối tượng thụ hưởng được tiếp cận/được phục vụ theo phạm vi kế hoạch.
- Kết quả 4: có báo cáo đánh giá, nêu rõ mức độ hoàn thành, hạn chế, nguyên nhân và giải pháp.
- Chỉ tiêu định lượng: chốt sau khảo sát số liệu nền và phê duyệt; không tự tạo số.

V. NỘI DUNG, GIẢI PHÁP CHUYÊN MÔN
${specific.map((x,i)=>`${i+1}. ${x}`).join('\n')}
5. Quản lý hồ sơ và dữ liệu: lập danh mục hồ sơ, biểu mẫu, nguồn dữ liệu, người cập nhật và thời hạn lưu; bảo đảm chính xác, bảo mật và truy xuất được.
6. Phối hợp: thống nhất đầu mối, quy trình trao đổi, thời hạn phản hồi và cách xử lý nội dung phát sinh.

VI. TIẾN ĐỘ THỰC HIỆN
Kế hoạch được cụ thể hóa theo chu kỳ năm học từ tháng 8 đến tháng 7. Bảng tiến độ chi tiết theo từng tháng, gắn trực tiếp với các nhiệm vụ tại Mục V, được đặt tại phụ lục cuối kế hoạch. Các mốc bắt buộc trong văn bản chỉ đạo và lịch thực tế của đơn vị được ưu tiên.
Mốc thời gian/điều kiện riêng do người soạn cung cấp: ${missing(notes,'thời hạn hoặc mốc đặc thù; nếu không có thì xác nhận không phát sinh')}

VII. PHÂN CÔNG TỔ CHỨC THỰC HIỆN
1. Người đứng đầu đơn vị: chỉ đạo, phê duyệt, bố trí điều kiện, kiểm tra và quyết định vấn đề vượt thẩm quyền bộ phận tham mưu.
2. Bộ phận/cá nhân chủ trì: xây dựng lịch chi tiết, tổ chức nhiệm vụ, theo dõi tiến độ, quản lý hồ sơ và báo cáo.
3. Bộ phận phối hợp: thực hiện phần việc được giao, cung cấp dữ liệu và minh chứng đúng hạn.
4. Đầu mối theo dõi: tổng hợp tiến độ, cảnh báo chậm hạn, đề xuất điều chỉnh; tên người cụ thể bổ sung theo quyết định phân công.

VIII. NGUỒN LỰC, KINH PHÍ VÀ KIỂM SOÁT RỦI RO
Sử dụng nguồn lực được giao; khoản chi phát sinh phải có căn cứ, dự toán và phê duyệt. Không tự đặt kinh phí hoặc huy động đóng góp bắt buộc. Rủi ro về tiến độ, nhân lực, an toàn, dữ liệu và thay đổi chính sách phải được ghi nhận, báo cáo người có thẩm quyền và xử lý theo quy trình.

IX. KIỂM TRA, ĐÁNH GIÁ VÀ BÁO CÁO
- Theo dõi tiến độ theo mốc; đối chiếu sản phẩm với mục tiêu và tiêu chí đã duyệt.
- Số liệu phải ghi nguồn, đơn vị tính, thời điểm chốt và người tổng hợp.
- Báo cáo định kỳ/đột xuất theo yêu cầu; nội dung chưa hoàn thành phải nêu nguyên nhân, biện pháp và hạn khắc phục.
- Lưu hồ sơ theo danh mục minh chứng; bảo đảm khả năng kiểm tra, truy xuất.

X. TỔ CHỨC THỰC HIỆN
Các bộ phận, cá nhân thực hiện theo phân công được phê duyệt. Khi có thay đổi về văn bản chỉ đạo, đối tượng, nguồn lực hoặc tiến độ, đầu mối tham mưu báo cáo người đứng đầu xem xét điều chỉnh. Kế hoạch triển khai sau khi được người có thẩm quyền phê duyệt.

TÀI LIỆU NGUỒN TÍCH HỢP
${sourceBlock}

THÔNG TIN CẦN XÁC NHẬN TRƯỚC KHI BAN HÀNH
- Văn bản chỉ đạo/căn cứ chuyên ngành: số, ngày, cơ quan ban hành, điều khoản áp dụng và tình trạng hiệu lực.
- Hiện trạng, số liệu nền, đối tượng, phạm vi và chỉ tiêu được duyệt.
- Người chủ trì, phối hợp, người ký, thời hạn và chế độ báo cáo.
- Kinh phí, nguồn lực và thẩm quyền phê duyệt.
- Phụ lục tiến độ/phân công/biểu mẫu theo yêu cầu riêng của nhiệm vụ.
${closing}\n\nPHỤ LỤC. BẢNG TIẾN ĐỘ THỰC HIỆN THEO TỪNG THÁNG\nBảng này là căn cứ theo dõi, kiểm tra và báo cáo; chỉ cập nhật kết quả có minh chứng.\n\n${monthlyTable}`
}
function decision(title:string,scope:string,source:string,notes:string) {
 const separated=separateLegalBases(source)
 const legalBasisBlock=legalBasisLines(separated.legalBases)
 const sourceBlock=bullets(separated.source)
 const normalized=title.normalize('NFC').toLocaleLowerCase('vi')
 const isEstablish=/thành lập|kiện toàn/.test(normalized)
 const isConsolidate=/kiện toàn/.test(normalized)
 const isAssign=/phân công|giao nhiệm vụ|giao phụ trách/.test(normalized)
 const isPromulgate=/ban hành/.test(normalized)
 const isApprove=/phê duyệt|thông qua/.test(normalized)
 const isRecognize=/công nhận/.test(normalized)
 const articleOne=isEstablish
  ? `${isConsolidate?'Kiện toàn':'Thành lập'} ${title}. Tên tổ chức, cơ cấu, danh sách thành viên, chức vụ, nhiệm vụ và thời hạn hoạt động (nếu có) phải thống nhất với phụ lục đã được người có thẩm quyền xác nhận.`
  : isAssign
  ? `Phân công nhiệm vụ ${title}. Cá nhân/bộ phận được giao, nội dung công việc, phạm vi trách nhiệm, sản phẩm và thời hạn thực hiện được xác định cụ thể tại phụ lục kèm theo.`
  : isPromulgate
  ? `Ban hành kèm theo Quyết định này ${title.replace(/^ban hành\\s*/i,'')}. Văn bản kèm theo là bộ phận không tách rời của Quyết định; nội dung, phiên bản và phạm vi áp dụng phải được rà soát thống nhất trước khi ký.`
  : isApprove
  ? `Phê duyệt ${title}. Hồ sơ, nội dung, phạm vi, đối tượng, điều kiện và thời hạn thực hiện được xác định theo tài liệu trình duyệt đã được kiểm tra, xác nhận và đính kèm (nếu có).`
  : isRecognize
  ? `Công nhận ${title}. Đối tượng, phạm vi, kết quả và thời điểm công nhận phải căn cứ hồ sơ kiểm chứng và danh sách/phụ lục được xác nhận.`
  : `Quyết định ${title}. Đối tượng, phạm vi, nội dung và thời điểm áp dụng phải được xác định cụ thể theo hồ sơ tham mưu và thẩm quyền của người ký.`
 const articleTwo=isEstablish
  ? 'Tổ chức/cá nhân được nêu tại Điều 1 thực hiện nhiệm vụ đúng chức năng, phạm vi được giao; người phụ trách chịu trách nhiệm điều phối, báo cáo và không tự ý mở rộng thẩm quyền.'
  : isAssign
  ? 'Cá nhân/bộ phận được phân công chịu trách nhiệm về tiến độ, chất lượng, hồ sơ và kết quả đầu ra; đơn vị phối hợp thực hiện đúng phần việc, báo cáo vướng mắc theo đầu mối.'
  : isPromulgate
  ? 'Các bộ phận, cá nhân có liên quan tổ chức thực hiện văn bản ban hành kèm theo; bộ phận được giao theo dõi tổng hợp tình hình, đề xuất xử lý nội dung phát sinh theo thẩm quyền.'
  : 'Các tổ chức, cá nhân liên quan chịu trách nhiệm tổ chức thực hiện đúng nội dung được phê duyệt/giao; bảo đảm hồ sơ, nguồn lực và báo cáo theo quy định.'
 return `QUYẾT ĐỊNH
Về việc ${title}

[CHỨC DANH NGƯỜI CÓ THẨM QUYỀN BAN HÀNH]

Căn cứ chức năng, nhiệm vụ và quyền hạn của ${scope.toLowerCase()};
${legalBasisBlock.length?legalBasisBlock.map(x=>'Căn cứ '+x.replace(/^Căn cứ\s*/i,'')+';').join('\n'):'Căn cứ văn bản quy định/chỉ đạo trực tiếp có liên quan (chưa được người soạn cung cấp số hiệu; phải bổ sung và xác minh trước khi ký);'}
Căn cứ hồ sơ, tờ trình hoặc đề xuất của bộ phận tham mưu;
Theo đề nghị của [đơn vị/cá nhân tham mưu],

QUYẾT ĐỊNH:

Điều 1. ${isEstablish?'Thành lập/kiện toàn tổ chức':isAssign?'Phân công nhiệm vụ':isPromulgate?'Ban hành văn bản kèm theo':isApprove?'Phê duyệt nội dung':isRecognize?'Công nhận đối tượng/kết quả':'Nội dung quyết định'}
${articleOne}

Điều 2. Trách nhiệm tổ chức thực hiện
${articleTwo}

Điều 3. Hiệu lực thi hành
Quyết định này có hiệu lực kể từ ngày [ngày có hiệu lực được người có thẩm quyền xác định]. [Chức danh, bộ phận và cá nhân liên quan] chịu trách nhiệm thi hành Quyết định này.

HỒ SƠ THAM MƯU/NGUỒN ĐẦU VÀO
${bullets(source)}

THÔNG TIN PHẢI ĐỐI CHIẾU TRƯỚC KHI TRÌNH KÝ
- Thẩm quyền ban hành, căn cứ trực tiếp và hiệu lực tại ngày ký.
- Tên tổ chức/cá nhân, chức vụ, danh sách, nhiệm vụ và phụ lục (nếu có).
- Phạm vi, thời hạn, kinh phí/nguồn lực và điều kiện thực hiện.
- Ngày có hiệu lực, trách nhiệm thi hành, nơi nhận và chức danh người ký.
- Hồ sơ đề xuất, biên bản/hồ sơ lựa chọn hoặc căn cứ chuyên môn (nếu loại quyết định yêu cầu).

Không phát hành nếu chưa xác định được thẩm quyền, nội dung quyết định hoặc dữ liệu bắt buộc. ${missing(notes,'nội dung cụ thể, đối tượng/phạm vi, thời điểm áp dụng và thông tin phụ lục')}${closing}`
}

function notice(title:string,scope:string,source:string,notes:string) {
 return `THÔNG BÁO\nVề ${title}\n\nKính gửi: ${missing(scope,'đối tượng nhận thông báo')}\n\nĐể triển khai thống nhất ${title.toLowerCase()}, [tên cơ quan/đơn vị] thông báo các nội dung sau:\n\n1. Nội dung thông báo\n${bullets(source)}\n\n2. Thời gian, địa điểm và thành phần\n${missing(notes,'thời gian, địa điểm, thành phần hoặc hạn thực hiện')}. Thông tin chỉ được công bố sau khi người có thẩm quyền xác nhận.\n\n3. Yêu cầu thực hiện\n- Các bộ phận/cá nhân thuộc đối tượng nhận thông báo chủ động nghiên cứu và thực hiện đúng nội dung, thời hạn đã được xác nhận.\n- Bộ phận được giao đầu mối có trách nhiệm hướng dẫn, tiếp nhận phản hồi và tổng hợp tình hình.\n- Nếu phát sinh khó khăn, vướng mắc, phản ánh về [đầu mối được xác nhận] để tổng hợp, báo cáo người có thẩm quyền.\n\nĐề nghị các bộ phận, cá nhân liên quan biết và phối hợp thực hiện./.${closing}`
}

function report(title:string,scope:string,source:string,notes:string) {
 return `BÁO CÁO\nKết quả ${title}\n\nI. PHẠM VI, THỜI GIAN VÀ CĂN CỨ BÁO CÁO\nĐơn vị báo cáo: ${scope}. Kỳ báo cáo: ${missing(notes,'kỳ báo cáo và thời điểm chốt số liệu')}. Nội dung báo cáo căn cứ hồ sơ, sổ theo dõi, dữ liệu và văn bản chỉ đạo có liên quan.\n\nII. TÌNH HÌNH TRIỂN KHAI\n${bullets(source)}\n\nIII. KẾT QUẢ THỰC HIỆN\n1. Kết quả theo nhiệm vụ: tổng hợp từng nhiệm vụ được giao, mức độ hoàn thành, thời điểm và sản phẩm.\n2. Kết quả định lượng: chỉ ghi số liệu đã đối chiếu sổ sách/phần mềm/biên bản; nêu rõ đơn vị tính, thời điểm thống kê và nguồn dữ liệu.\n3. Hồ sơ, minh chứng: liệt kê tài liệu chứng minh tương ứng từng kết quả.\n\nIV. ĐÁNH GIÁ\n1. Ưu điểm: nêu kết quả có minh chứng và nguyên nhân đạt được.\n2. Tồn tại, hạn chế: mô tả cụ thể nội dung chưa hoàn thành hoặc chưa đạt.\n3. Nguyên nhân: phân tích khách quan, chủ quan; không quy kết khi chưa có căn cứ.\n\nV. PHƯƠNG HƯỚNG, NHIỆM VỤ VÀ GIẢI PHÁP\n- Khắc phục từng hạn chế đã nêu; xác định đầu mối, thời hạn và sản phẩm.\n- Duy trì nội dung đạt kết quả; điều chỉnh quy trình hoặc nguồn lực khi cần.\n- Theo dõi tiến độ và cập nhật minh chứng ở kỳ tiếp theo.\n\nVI. KIẾN NGHỊ, ĐỀ XUẤT\nChỉ nêu kiến nghị thuộc thẩm quyền giải quyết của cơ quan nhận báo cáo, kèm lý do và tài liệu liên quan. Nếu không có kiến nghị, ghi rõ “Không”.\n\nLƯU Ý: Bản dự thảo chưa tự điền kết quả, số liệu hoặc nhận định thực tế. Người lập báo cáo phải đối chiếu hồ sơ gốc trước khi ký.${closing}`
}

function minutes(title:string,scope:string,source:string,notes:string) {
 return `BIÊN BẢN\nVề việc ${title}\n\n1. Thời gian bắt đầu: [giờ, phút, ngày, tháng, năm thực tế].\n2. Địa điểm: [ghi địa điểm thực tế].\n3. Thành phần tham dự: ${missing(scope,'danh sách thành phần tham dự')}.\n4. Chủ trì: [họ tên, chức vụ].\n5. Thư ký: [họ tên, chức vụ].\n\nI. NỘI DUNG, DIỄN BIẾN\n${bullets(source)}\n\nII. Ý KIẾN CỦA NGƯỜI THAM DỰ\nGhi lần lượt ý kiến thực tế, người phát biểu và nội dung chính; trường hợp không có ý kiến ghi nhận đúng thực tế. Không tự tạo ý kiến hoặc gán phát biểu cho cá nhân.\n\nIII. KẾT LUẬN/NỘI DUNG THỐNG NHẤT\n${missing(notes,'kết luận đã được chủ trì và thành phần có thẩm quyền thống nhất')}. Phân biệt rõ nội dung đã thống nhất, nội dung còn ý kiến khác nhau và nội dung cần xin ý kiến cấp có thẩm quyền.\n\nIV. NHIỆM VỤ SAU CUỘC HỌP\nGhi rõ đầu việc, người/bộ phận thực hiện, thời hạn và sản phẩm theo kết luận thực tế.\n\nBiên bản kết thúc lúc [giờ] cùng ngày, được đọc lại cho những người tham dự cùng nghe và xác nhận.\n\nCHỦ TRÌ                                      THƯ KÝ\n(Ký, ghi rõ họ tên)                 (Ký, ghi rõ họ tên)\n\nGhi chú: Không ký thay, không hợp thức hóa hồi tố; nội dung biên bản phải phản ánh đúng diễn biến thực tế.`
}

function assignment(title:string,scope:string,source:string,notes:string) {
 return `PHÂN CÔNG NHIỆM VỤ\nThực hiện ${title}\n\nI. MỤC ĐÍCH, NGUYÊN TẮC\nCụ thể hóa nhiệm vụ thành đầu việc có đầu mối chịu trách nhiệm, thời hạn, sản phẩm và cơ chế kiểm tra. Việc phân công phải phù hợp chức năng, vị trí việc làm, khối lượng công việc và thẩm quyền của người giao nhiệm vụ.\n\nII. CĂN CỨ VÀ NỘI DUNG NHIỆM VỤ\n${bullets(source)}\n\nIII. BẢNG PHÂN CÔNG (hoàn thiện tên người sau khi người đứng đầu phê duyệt)\nSTT | ĐẦU VIỆC | CHỦ TRÌ | PHỐI HỢP | THỜI HẠN | SẢN PHẨM/MINH CHỨNG\n1 | Rà soát yêu cầu, xác định phạm vi và điều kiện thực hiện | [phân công] | [phân công] | [ngày] | Danh mục yêu cầu, biên bản rà soát\n2 | Xây dựng phương án và tổ chức thực hiện | [phân công] | [phân công] | [ngày] | Kế hoạch/phiếu triển khai và kết quả\n3 | Theo dõi, kiểm tra, xử lý vướng mắc | [phân công] | [phân công] | [ngày] | Phiếu kiểm tra, nội dung xử lý\n4 | Tổng hợp, nghiệm thu và báo cáo | [phân công] | [phân công] | ${missing(notes,'hạn hoàn thành và báo cáo')} | Báo cáo, hồ sơ minh chứng\n\nIV. CƠ CHẾ PHỐI HỢP VÀ THEO DÕI\n- Người chủ trì chịu trách nhiệm về tiến độ và chất lượng sản phẩm; chủ động phối hợp, báo cáo khó khăn.\n- Người phối hợp thực hiện đúng phần việc được giao, cung cấp thông tin và minh chứng.\n- Người đứng đầu xem xét điều chỉnh phân công khi có thay đổi về nhiệm vụ, nhân sự hoặc tiến độ.\n\nV. TỔ CHỨC THỰC HIỆN\nPhân công này được áp dụng sau khi người có thẩm quyền phê duyệt. Danh sách cá nhân, chức danh và thời hạn cụ thể phải được xác nhận trước khi phát hành.${closing}`
}

export function buildStructuredDraft(kind:Kind,subject:string,scope:string,source:string,notes:string):string {
 const title=clean(subject), s=clean(scope), src=clean(source), n=clean(notes)
 switch(kind){
  case 'Kế hoạch': return plan(title,s,src,n)
  case 'Quyết định': return decision(title,s,src,n)
  case 'Thông báo': return notice(title,s,src,n)
  case 'Báo cáo': return report(title,s,src,n)
  case 'Biên bản': return minutes(title,s,src,n)
  default: return assignment(title,s,src,n)
 }
}
