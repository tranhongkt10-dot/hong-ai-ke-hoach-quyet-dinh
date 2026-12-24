type Kind = 'Kế hoạch' | 'Phương án' | 'Biểu mẫu chuyên ngành' | 'Quyết định' | 'Thông báo' | 'Báo cáo' | 'Biên bản' | 'Phân công nhiệm vụ'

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

function monthlySchoolYearTable(title:string, specific:string[], scope:string) {
 const activities = [
  ['Tháng 8','Rà soát văn bản giao nhiệm vụ, chức năng đơn vị, kết quả năm trước, đối tượng, dữ liệu nền, nhân lực, cơ sở vật chất, kinh phí và rủi ro. Phân loại việc đã làm, đang làm, chưa làm; việc đã qua chỉ xác nhận khi có minh chứng.','Người đứng đầu chỉ đạo; bộ phận tham mưu chủ trì; các bộ phận cung cấp hồ sơ, số liệu.','Danh mục căn cứ; phiếu khảo sát hiện trạng; dữ liệu nền; danh sách tồn tại và đề xuất xử lý.'],
  ['Tháng 9','Hoàn thiện mục tiêu, chỉ tiêu có nguồn dữ liệu, giải pháp, lịch và phân công; lấy ý kiến các bộ phận, trình phê duyệt và phổ biến kế hoạch.','Bộ phận tham mưu chủ trì; các bộ phận góp ý; người đứng đầu phê duyệt.','Kế hoạch được phê duyệt; bảng phân công; lịch công tác; minh chứng phổ biến.'],
  ['Tháng 10','Tổ chức giai đoạn 1: '+specific[0]+'. Hoàn thành khâu chuẩn bị, triển khai bước đầu hoặc nhóm đối tượng/địa bàn ưu tiên.','Đầu mối chuyên môn được giao chủ trì; bộ phận phối hợp theo chức năng; đầu mối tham mưu theo dõi.','Kế hoạch/phiếu triển khai; danh sách đối tượng; sản phẩm bước 1; hồ sơ minh chứng.'],
  ['Tháng 11','Hoàn thiện giai đoạn 1; kiểm tra chất lượng, tiến độ, mức độ tham gia; xử lý nội dung chưa đạt và cập nhật rủi ro.','Đầu mối nhiệm vụ chủ trì; bộ phận kiểm tra phối hợp; người đứng đầu chỉ đạo xử lý vướng mắc.','Sản phẩm giai đoạn 1; phiếu/biên bản kiểm tra; bảng tồn tại và hạn khắc phục.'],
  ['Tháng 12','Tổ chức giai đoạn 2: '+specific[1]+'. Rà soát mức độ hoàn thành nhiệm vụ học kỳ I, đối chiếu tiến độ và nguồn lực.','Đầu mối chuyên môn chủ trì; các bộ phận liên quan phối hợp; bộ phận tổng hợp thu thập số liệu.','Sản phẩm giai đoạn 2; bảng tiến độ; số liệu và minh chứng học kỳ I.'],
  ['Tháng 1','Sơ kết học kỳ I/đợt công tác; đối chiếu mục tiêu, chỉ tiêu, thời hạn, sản phẩm, kinh phí và minh chứng; phân tích nguyên nhân chậm/không đạt.','Bộ phận tham mưu tổng hợp; đầu mối nhiệm vụ xác nhận số liệu; người đứng đầu chủ trì sơ kết.','Báo cáo sơ kết; bảng đối chiếu chỉ tiêu; danh mục nhiệm vụ hoàn thành/chưa hoàn thành; nội dung điều chỉnh.'],
  ['Tháng 2','Ổn định triển khai sau kỳ nghỉ; cập nhật lịch và điều kiện; khắc phục tồn tại học kỳ I; hỗ trợ bộ phận/đối tượng còn khó khăn.','Đầu mối từng nhiệm vụ chủ trì; bộ phận phối hợp triển khai; đầu mối tham mưu theo dõi.','Lịch cập nhật; phiếu theo dõi khắc phục; sản phẩm bổ sung; minh chứng thực tế.'],
  ['Tháng 3','Tổ chức giai đoạn 3: '+specific[2]+'. Kiểm tra giữa chu kỳ; rà soát thay đổi văn bản, hướng dẫn, thẩm quyền và điều kiện thực hiện.','Đầu mối chuyên môn chủ trì; bộ phận liên quan phối hợp; người đứng đầu xử lý nội dung vượt thẩm quyền.','Sản phẩm giai đoạn 3; biên bản kiểm tra; danh mục văn bản cập nhật; nội dung điều chỉnh được duyệt.'],
  ['Tháng 4','Tổ chức giai đoạn 4: '+specific[3]+'. Hoàn thành sản phẩm trọng tâm, khắc phục nội dung còn thiếu và kiểm tra chéo hồ sơ.','Đầu mối nhiệm vụ chủ trì; các bộ phận phối hợp; đầu mối tham mưu kiểm tra hồ sơ.','Sản phẩm giai đoạn 4; bảng kiểm chất lượng; hồ sơ/minh chứng theo từng nhiệm vụ.'],
  ['Tháng 5','Tổng rà soát kết quả; đo lường chỉ tiêu theo nguồn dữ liệu; đánh giá hiệu quả, chất lượng sản phẩm, mức độ tham gia, chi phí, tồn tại và nguyên nhân.','Bộ phận tham mưu tổng hợp; từng đầu mối xác nhận kết quả; người đứng đầu xem xét.','Báo cáo tổng kết; bảng kết quả so với mục tiêu; danh mục minh chứng; kiến nghị.'],
  ['Tháng 6','Hoàn thiện hồ sơ, bàn giao công việc/tài sản/tài liệu; xử lý tồn đọng theo thẩm quyền; lưu trữ hồ sơ và theo dõi kiến nghị chưa giải quyết.','Bộ phận chủ trì hoàn thiện hồ sơ; văn thư/tài sản và đơn vị liên quan phối hợp; người đứng đầu kiểm tra.','Biên bản bàn giao; danh mục hồ sơ lưu; bảng tồn đọng, người xử lý và hạn hoàn thành.'],
  ['Tháng 7','Đánh giá điều kiện chuẩn bị chu kỳ tiếp theo; cập nhật căn cứ và hướng dẫn mới; đề xuất mục tiêu, nhiệm vụ, nguồn lực, lịch và phương án triển khai năm học/công tác mới.','Bộ phận tham mưu chủ trì; các bộ phận cung cấp nhu cầu; người đứng đầu xem xét.','Báo cáo chuẩn bị; danh mục nhu cầu; dự thảo kế hoạch chu kỳ tiếp theo; đề xuất nguồn lực.']
 ];
 return ['| Thời gian | Nhiệm vụ cụ thể gắn với nội dung kế hoạch | Chủ trì, phối hợp | Sản phẩm/minh chứng |','|---|---|---|---|',...activities.map(x=>'| '+x.join(' | ')+' |')].join('\n')+'\n\nGhi chú: Bảng tiến độ từ tháng 8 đến tháng 7 phải điều chỉnh theo thời điểm ban hành, thời hạn chỉ đạo và lịch thực tế của '+scope+'. Không ghi nhiệm vụ đã hoàn thành nếu chưa có minh chứng; không tự gán tên cá nhân hoặc kinh phí.';
}
function phasedTimelineTable(scope:string) {
 const rows=[
  ['Giai đoạn 1 – Chuẩn bị','Tiếp nhận và phân tích nhiệm vụ; rà soát căn cứ, đối tượng, phạm vi, hiện trạng, dữ liệu nền, điều kiện và rủi ro.','Đầu mối tham mưu chủ trì; các bộ phận cung cấp hồ sơ.','Phiếu phân tích; danh mục căn cứ; dữ liệu nền; danh mục vấn đề cần xử lý.'],
  ['Giai đoạn 2 – Hoàn thiện phương án','Xác định mục tiêu, chỉ tiêu có căn cứ; lựa chọn giải pháp; thống nhất đầu mối, phối hợp, nguồn lực và tiêu chí nghiệm thu.','Bộ phận chuyên môn chủ trì; bộ phận liên quan phối hợp; người đứng đầu xem xét.','Phương án/kế hoạch chi tiết; bảng phân công; dự toán hoặc xác nhận không phát sinh kinh phí.'],
  ['Giai đoạn 3 – Tổ chức thực hiện','Triển khai các nhiệm vụ theo thứ tự ưu tiên và mốc được phê duyệt; ghi nhận tiến độ, sản phẩm, khó khăn và điều chỉnh được chấp thuận.','Đầu mối từng nhiệm vụ chịu trách nhiệm; bộ phận phối hợp thực hiện.','Sản phẩm từng nhiệm vụ; nhật ký/phiếu theo dõi; hồ sơ minh chứng.'],
  ['Giai đoạn 4 – Kiểm tra, khắc phục','Kiểm tra tiến độ, chất lượng, mức độ đạt mục tiêu và sử dụng nguồn lực; lập danh mục tồn tại, người xử lý và hạn khắc phục.','Đầu mối kiểm tra/tổng hợp chủ trì; người thực hiện giải trình và khắc phục.','Biên bản/phiếu kiểm tra; bảng tồn tại và hạn khắc phục; sản phẩm bổ sung.'],
  ['Giai đoạn 5 – Nghiệm thu, báo cáo','Đối chiếu kết quả với mục tiêu và tiêu chí; xác nhận sản phẩm, tổng hợp chi phí, đánh giá hiệu quả và lưu trữ hồ sơ.','Bộ phận tham mưu tổng hợp; đầu mối nhiệm vụ xác nhận; người có thẩm quyền xem xét.','Báo cáo kết quả; bảng đối chiếu mục tiêu; danh mục minh chứng; hồ sơ lưu trữ.']
 ];
 return ['| Giai đoạn/mốc | Nhiệm vụ cụ thể | Chủ trì, phối hợp | Sản phẩm/minh chứng |','|---|---|---|---|',...rows.map(r=>'| '+r.join(' | ')+' |')].join('\n')+'\n\nThời hạn cụ thể của từng giai đoạn phải được xác định theo văn bản giao nhiệm vụ và quyết định phê duyệt tiến độ của '+scope+'. Không tự đặt ngày hoàn thành hoặc ghi nhận kết quả chưa có minh chứng.';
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
 const isSchoolYearPlan=/năm học|niên độ năm học|school year|20\d{2}\s*[-–/]\s*20\d{2}/i.test(title+' '+notes+' '+source)
 const monthlyTable=isSchoolYearPlan?monthlySchoolYearTable(title,specific,scope):phasedTimelineTable(scope)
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
1. Văn bản chỉ đạo/hồ sơ nguồn: ${sourceBlock}. Nội dung nguồn được dùng để xác định yêu cầu, nhiệm vụ và mốc bắt buộc; không mặc nhiên coi là số liệu hiện trạng.
2. Dữ liệu hiện trạng: [CẦN XÁC NHẬN: kết quả khảo sát/kiểm kê, số liệu nền, thời điểm chốt và hồ sơ chứng minh]. Chỉ tiêu phải được xây dựng từ dữ liệu này.
3. Đối tượng, phạm vi: ${scope}; cần xác định quy mô, nhóm thụ hưởng và địa bàn thực hiện theo hồ sơ thực tế.
4. Nguồn lực và rủi ro: rà soát nhân sự, thời gian, cơ sở vật chất, trang thiết bị, kinh phí, khả năng phối hợp và nguy cơ phát sinh; ghi rõ biện pháp ứng phó.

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

BẢNG MA TRẬN TỔ CHỨC THỰC HIỆN
| Nhóm công việc | Việc phải làm | Chủ trì | Phối hợp | Sản phẩm/tiêu chí hoàn thành |
|---|---|---|---|---|
| 1. Chuẩn bị và khảo sát | Rà soát căn cứ, hiện trạng, đối tượng, số liệu nền, điều kiện và rủi ro; xác định khoảng cách cần khắc phục. | Bộ phận tham mưu/đầu mối chuyên môn | Các bộ phận liên quan | Phiếu khảo sát; dữ liệu nền; danh mục vấn đề và phương án xử lý. |
| 2. Tổ chức thực hiện | ${specific[0]} | Đầu mối nhiệm vụ được giao | Bộ phận phối hợp theo chức năng | Sản phẩm chuyên môn, hồ sơ triển khai và minh chứng. |
| 3. Theo dõi và kiểm tra | Kiểm tra tiến độ, chất lượng, mức độ tham gia, sử dụng nguồn lực; cảnh báo chậm hạn và đề xuất khắc phục. | Đầu mối theo dõi/kiểm tra | Người chủ trì từng nhiệm vụ | Phiếu kiểm tra; bảng tiến độ; danh sách việc cần khắc phục. |
| 4. Đánh giá và báo cáo | Đối chiếu kết quả với mục tiêu, chỉ tiêu, sản phẩm; phân tích hạn chế, nguyên nhân và kiến nghị. | Bộ phận tham mưu tổng hợp | Các đầu mối nhiệm vụ | Báo cáo; bảng đối chiếu; danh mục minh chứng; kiến nghị. |
| 5. Bàn giao và cải tiến | Hoàn thiện, lưu trữ hồ sơ; bàn giao tài sản/công việc; đề xuất cải tiến cho chu kỳ sau. | Bộ phận được giao | Văn thư, tài sản và các bên liên quan | Biên bản bàn giao; hồ sơ lưu; đề xuất chu kỳ tiếp theo. |

VI. TIẾN ĐỘ THỰC HIỆN
${isSchoolYearPlan?'Kế hoạch được cụ thể hóa theo chu kỳ năm học từ tháng 8 đến tháng 7. Bảng tiến độ từng tháng gắn trực tiếp với nhiệm vụ tại Mục V được đặt tại phụ lục cuối kế hoạch.':'Kế hoạch được triển khai theo các giai đoạn từ chuẩn bị, hoàn thiện phương án, tổ chức thực hiện, kiểm tra đến nghiệm thu. Thời hạn cụ thể phải căn cứ văn bản giao nhiệm vụ và phê duyệt của người có thẩm quyền.'}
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

HỒ SƠ ĐẦU VÀO ĐÃ ĐƯỢC SỬ DỤNG
Kế hoạch phải bám sát văn bản chỉ đạo, tài liệu và dữ liệu do người soạn cung cấp. Không sao chép nguyên khối tài liệu nguồn vào văn bản ban hành; lưu hồ sơ gốc riêng để đối chiếu.

THÔNG TIN CẦN XÁC NHẬN TRƯỚC KHI BAN HÀNH
- Văn bản chỉ đạo/căn cứ chuyên ngành: số, ngày, cơ quan ban hành, điều khoản áp dụng và tình trạng hiệu lực.
- Hiện trạng, số liệu nền, đối tượng, phạm vi và chỉ tiêu được duyệt.
- Người chủ trì, phối hợp, người ký, thời hạn và chế độ báo cáo.
- Kinh phí, nguồn lực và thẩm quyền phê duyệt.
- Phụ lục tiến độ/phân công/biểu mẫu theo yêu cầu riêng của nhiệm vụ.
${closing}\n\nPHỤ LỤC. ${isSchoolYearPlan?'BẢNG TIẾN ĐỘ THỰC HIỆN THEO TỪNG THÁNG':'BẢNG TIẾN ĐỘ THỰC HIỆN THEO GIAI ĐOẠN'}\nBảng này là căn cứ theo dõi, kiểm tra và báo cáo; chỉ cập nhật kết quả có minh chứng.\n\n${monthlyTable}`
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
  ? `Ban hành kèm theo Quyết định này ${title.replace(/^ban hành\s*/i,'')}. Văn bản kèm theo là bộ phận không tách rời của Quyết định; nội dung, phiên bản và phạm vi áp dụng phải được rà soát thống nhất trước khi ký.`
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

${legalBasisBlock.length?legalBasisBlock.map(x=>'Căn cứ '+x.replace(/^Căn cứ\s*/i,'')+';').join('\n'):'[CẦN XÁC NHẬN: văn bản quy định chức năng, nhiệm vụ và điều khoản xác lập thẩm quyền ban hành quyết định];'}
Căn cứ hồ sơ, tờ trình hoặc đề xuất của bộ phận tham mưu [bổ sung số, ngày và đơn vị trình nếu có];
Theo đề nghị của [đơn vị/cá nhân tham mưu],

QUYẾT ĐỊNH:

Điều 1. ${isEstablish?'Thành lập/kiện toàn tổ chức':isAssign?'Phân công nhiệm vụ':isPromulgate?'Ban hành văn bản kèm theo':isApprove?'Phê duyệt nội dung':isRecognize?'Công nhận đối tượng/kết quả':'Nội dung quyết định'}
${articleOne}

Điều 2. Trách nhiệm tổ chức thực hiện
${articleTwo}

Điều 3. Hiệu lực thi hành
Quyết định này có hiệu lực kể từ ngày [ngày có hiệu lực được người có thẩm quyền xác định]. [Chức danh, bộ phận và cá nhân liên quan] chịu trách nhiệm thi hành Quyết định này.

HỒ SƠ THAM MƯU/NGUỒN ĐẦU VÀO
${bullets(separated.source)}

THÔNG TIN PHẢI ĐỐI CHIẾU TRƯỚC KHI TRÌNH KÝ
- Thẩm quyền ban hành, căn cứ trực tiếp và hiệu lực tại ngày ký.
- Tên tổ chức/cá nhân, chức vụ, danh sách, nhiệm vụ và phụ lục (nếu có).
- Phạm vi, thời hạn, kinh phí/nguồn lực và điều kiện thực hiện.
- Ngày có hiệu lực, trách nhiệm thi hành, nơi nhận và chức danh người ký.
- Hồ sơ đề xuất, biên bản/hồ sơ lựa chọn hoặc căn cứ chuyên môn (nếu loại quyết định yêu cầu).

Không phát hành nếu chưa xác định được thẩm quyền, nội dung quyết định hoặc dữ liệu bắt buộc. ${missing(notes,'nội dung cụ thể, đối tượng/phạm vi, thời điểm áp dụng và thông tin phụ lục')}${closing}`
}

function pcccInformationForm(title:string,scope:string,source:string,notes:string) {
 const school=scope||'[Tên cơ sở]';
 const official=`MẪU SỐ PC01
PHIẾU THÔNG TIN CỦA CƠ SỞ (*)

I. THÔNG TIN CHUNG VỀ CƠ SỞ
1. Tên cơ sở: ${school}
2. Địa chỉ: [CẦN XÁC MINH]
3. Ngành nghề, lĩnh vực hoạt động: [CẦN XÁC MINH]
4. Năm đưa vào hoạt động: [CẦN XÁC MINH]
5. Tên cơ quan/tổ chức/cá nhân trực tiếp quản lý cơ sở: [CẦN XÁC MINH]
6. Họ, tên người đứng đầu cơ sở/người đại diện pháp luật: [CẦN XÁC MINH]
   Số điện thoại: [CẦN XÁC MINH]
7. Tên cơ quan/tổ chức cấp trên (nếu có): [CẦN XÁC MINH]
8. Thuộc thành phần kinh tế:
   - Nhà nước: ☐
   - Tập thể: ☐
   - Tư nhân: ☐
   - Có vốn đầu tư nước ngoài: ☐
9. Thuộc danh mục cơ sở có nguy hiểm về cháy, nổ: ☐ [CHỈ ĐÁNH DẤU SAU KHI ĐỐI CHIẾU DANH MỤC]
10. Thuộc danh mục dự án, công trình thuộc diện phải thẩm duyệt, thẩm định thiết kế về phòng cháy và chữa cháy: ☐ [CHỈ ĐÁNH DẤU SAU KHI ĐỐI CHIẾU DANH MỤC/HỒ SƠ]
11. Thời gian đưa vào hoạt động: [CẦN XÁC MINH]

II. THÔNG TIN CÓ LIÊN QUAN ĐẾN CÔNG TÁC PHÒNG CHÁY, CHỮA CHÁY, CỨU NẠN, CỨU HỘ
1. Thông tin về pháp lý về phòng cháy và chữa cháy (nếu có):
- Văn bản thẩm duyệt, thẩm định thiết kế về phòng cháy và chữa cháy (số văn bản, ngày ban hành, cơ quan ban hành): [TRA HỒ SƠ]
- Văn bản chấp thuận kết quả nghiệm thu về phòng cháy và chữa cháy (số văn bản, ngày ban hành, cơ quan ban hành): [TRA HỒ SƠ]

2. Quy mô, tính chất đặc điểm nguy hiểm cháy, nổ của cơ sở:
- Quy mô (tổng diện tích sử dụng, diện tích xây dựng): [HỒ SƠ/ĐO ĐẠC]
- Các khối nhà trong cơ sở (tên khối nhà, diện tích xây dựng; số tầng; bậc chịu lửa; công năng sử dụng; số lối thoát nạn): [LẬP THEO TỪNG KHỐI NHÀ]
- Các khu vực khác ngoài nhà (tên khu vực có bố trí dây chuyền công nghệ, chứa nguyên liệu, nhiên liệu, vật tư, hàng hóa, phế liệu dễ cháy, nổ; diện tích sử dụng): [KHẢO SÁT; xác nhận nếu không có]

3. Giao thông phục vụ chữa cháy, cứu nạn, cứu hộ (kích thước chiều rộng, chiều cao thông thủy của đường giao thông, vị trí của bãi đỗ xe chữa cháy bên trong và bên ngoài cơ sở phục vụ công tác chữa cháy, cứu nạn, cứu hộ): [KHẢO SÁT/ĐO ĐẠC]

4. Nguồn nước phục vụ chữa cháy:
- Bồn, bể chứa nước (số lượng, vị trí, khối tích, khả năng lấy nước bằng các phương tiện chữa cháy: xe chữa cháy, máy bơm chữa cháy): [KIỂM KÊ]
- Ao, hồ, sông, suối… (số lượng, vị trí, khả năng lấy nước bằng các phương tiện chữa cháy: xe chữa cháy, máy bơm chữa cháy): [KHẢO SÁT]
- Hệ thống cấp nước chữa cháy (số lượng, vị trí bố trí trụ cấp nước chữa cháy): [XÁC MINH]

5. Hệ thống phòng cháy, chữa cháy, phương tiện chữa cháy, cứu nạn, cứu hộ của cơ sở(1):
5.1. Phương tiện chữa cháy, cứu nạn, cứu hộ
| STT | Loại phương tiện chữa cháy, cứu nạn, cứu hộ | Đơn vị tính | Số lượng | Vị trí bố trí(2) | Ghi chú |
|---|---|---|---|---|---|
| 1 | Bình bột chữa cháy | | | | |
| 2 | Bình khí chữa cháy | | | | |
| … | … | | | | |

5.2. Hệ thống phòng cháy, chữa cháy (nếu có)
| STT | Hệ thống phòng cháy, chữa cháy | Đơn vị tính | Số lượng | Vị trí bố trí(2) | Ghi chú |
|---|---|---|---|---|---|
| 1 | Hệ thống báo cháy tự động | | | | |
| 1.1 | Tủ báo cháy trung tâm | | | | |
| 1.2 | Đầu báo cháy… | | | | |
| 1.3 | Nút ấn báo cháy | | | | |
| … | … | | | | |
| 2 | Hệ thống chữa cháy tự động (nước, khí, sol khí, bột, bọt…) | | | | |
| 2.1 | Tủ điều khiển… | | | | |
| 2.2 | Đầu phun chữa cháy | | | | |
| 2.3 | Trạm bơm chữa cháy | | | | |
| … | … | | | | |
| 3 | Hệ thống chữa cháy bằng nước | | | | |
| 3.1 | Tủ họng nước chữa cháy | | | | |
| 3.2 | Trạm bơm chữa cháy | | | | |
| 3.3 | Họng tiếp nước | | | | |
| 3.4 | Họng hút nước | | | | |
| … | … | | | | |

5.3. Phương tiện chữa cháy cơ giới (số lượng, loại phương tiện): [KIỂM KÊ]

6. Tổ chức lực lượng tại chỗ(3):
6.1. Đội phòng cháy, chữa cháy và cứu nạn, cứu hộ cơ sở (hoặc chuyên ngành):
- Tổng số đội viên: [CẦN XÁC MINH] người;
- Họ và tên đội trưởng: [CẦN XÁC MINH]; Số điện thoại: [CẦN XÁC MINH]

6.2. Tổng số [CẦN XÁC MINH] người được phân công nhiệm vụ phòng cháy, chữa cháy và cứu nạn, cứu hộ.

…, ngày … tháng … năm …
NGƯỜI ĐỨNG ĐẦU CƠ SỞ
(Ký, ghi rõ họ tên)

CẬP NHẬT THÔNG TIN CỦA CƠ SỞ (**)
1. Tên cơ sở: ${school}
2. Địa chỉ: [CẦN XÁC MINH]
3. Những thay đổi có liên quan đến công tác phòng cháy, chữa cháy, cứu nạn, cứu hộ:
| STT | Ngày/tháng/năm | Nội dung thay đổi | Người cập nhật nội dung (ký, ghi rõ họ tên) | Ghi chú |
|---|---|---|---|---|
| | | | | |
| … | | | | |

…, ngày … tháng … năm …
ĐẠI DIỆN CƠ SỞ
(Ký, ghi rõ họ tên)

GHI CHÚ
(*) Khai báo lần đầu.
(**) Khai báo cập nhật khi có thay đổi có liên quan đến công tác phòng cháy, chữa cháy, cứu nạn, cứu hộ.
(1) Thống kê hệ thống phòng cháy, chữa cháy, phương tiện chữa cháy, cứu nạn, cứu hộ của cơ sở: ghi rõ chủng loại, số lượng và vị trí bố trí phương tiện chữa cháy, cứu nạn, cứu hộ; các hệ thống phòng cháy, chữa cháy được trang bị, số lượng và vị trí bố trí (chỉ thống kê phương tiện chữa cháy, cứu nạn, cứu hộ bảo đảm chất lượng theo quy định).
(2) Khối nhà, gian phòng thuộc các khối nhà, khu vực trong cơ sở được trang bị phương tiện, hệ thống phòng cháy, chữa cháy.
(3) Đối với cơ sở phải thành lập Đội phòng cháy và chữa cháy cơ sở/chuyên ngành thì ghi mục 6.1; đối với cơ sở không thành lập Đội phòng cháy, chữa cháy và cứu nạn, cứu hộ cơ sở/chuyên ngành thì ghi mục 6.2.
☐ Đánh dấu “X” vào ô tương ứng.`;
 const survey=`PHỤ LỤC RIÊNG – PHIẾU KHẢO SÁT VÀ MA TRẬN DỮ LIỆU PC01
(Tài liệu nội bộ hỗ trợ thu thập thông tin; KHÔNG PHẢI MẪU PC01 VÀ KHÔNG THAY THẾ PC01)

| Nhóm dữ liệu | Nguồn cần đối chiếu | Người cung cấp/xác nhận | Trạng thái | Minh chứng |
|---|---|---|---|---|
| Tư cách cơ sở, tên, địa chỉ, đơn vị quản lý | Quyết định thành lập, hồ sơ pháp lý, giấy tờ địa điểm | [Đầu mối] | Cần xác minh | [Tài liệu] |
| Phân loại pháp lý, mục I.9–I.10 | Danh mục pháp lý và hồ sơ thiết kế/nghiệm thu | [Người phụ trách] | Cần đối chiếu | [Văn bản] |
| Quy mô, từng khối nhà, tầng, diện tích, công năng, lối thoát | Hồ sơ hoàn công, bản vẽ, đo đạc thực tế | [Quản trị cơ sở vật chất] | Cần khảo sát | [Bản vẽ/biên bản] |
| Đường tiếp cận, bãi đỗ xe chữa cháy | Khảo sát, đo kích thước, xác nhận hiện trạng | [Đầu mối] | Cần khảo sát | [Ảnh/biên bản] |
| Nguồn nước, bể, trụ, điểm lấy nước | Hồ sơ hệ thống và kiểm tra thực địa | [Đầu mối] | Cần kiểm kê | [Sơ đồ/ảnh] |
| Phương tiện và hệ thống PCCC | Kiểm kê theo từng khối nhà/khu vực | [Người được giao] | Cần kiểm kê | [Danh sách/ảnh] |
| Lực lượng tại chỗ, mục 6.1 hoặc 6.2 | Quyết định thành lập đội hoặc quyết định phân công; hồ sơ huấn luyện | [Người đứng đầu] | Cần xác nhận | [Quyết định] |
| Cơ sở có nhiều địa điểm | Hồ sơ tổ chức, ranh giới quản lý, địa chỉ từng nơi và hướng dẫn cơ quan PCCC | [Người đứng đầu] | Chưa kết luận | [Hồ sơ] |

NGUYÊN TẮC XÁC MINH
- Không gộp/tách địa điểm hoặc đánh dấu mục I.9, I.10, II.6 khi chưa đủ căn cứ.
- Dữ liệu đo đạc, vị trí thiết bị, nguồn nước và đường tiếp cận phải được xác minh thực địa.
- Trường còn thiếu phải giữ trạng thái “CẦN XÁC MINH”; bản này chưa phải hồ sơ hoàn chỉnh để ký/kê khai.`;
 return official+`\n\n---\n\n`+survey+`\n\nCĂN CỨ MẪU: Mẫu số PC01 tại Phụ lục VIII Nghị định 347/2026/NĐ-CP; hiệu lực từ 15/09/2026. Đối chiếu bản gốc chính thức trước khi khai báo.\nNguồn/tài liệu đầu vào người dùng cung cấp:\n${bullets(source)}\nThông tin bổ sung: ${missing(notes,'đầu mối cung cấp và xác nhận dữ liệu')}`;
}

function actionPlan(title:string,scope:string,source:string,notes:string) {
 const all=(title+' '+scope+' '+source+' '+notes).normalize('NFC').toLocaleLowerCase('vi')
 const isPccc=/pccc|phòng cháy|chữa cháy|cứu nạn,? cứu hộ/.test(all)
 const isEmergency=/pccc|phòng cháy|cháy|thoát nạn|cứu nạn|sự cố|khẩn cấp|thiên tai|dịch bệnh|ngộ độc|tai nạn/.test(all)
 const subjectFocus=isEmergency
  ? 'Bảo vệ tính mạng, báo động kịp thời, tổ chức thoát nạn an toàn, kiểm đếm, thông báo lực lượng chuyên trách và phối hợp theo đúng thẩm quyền.'
  : 'Xử lý vấn đề được giao theo trình tự có đầu mối điều phối, bước thực hiện, điều kiện chuyển bước, nguồn lực, kiểm soát rủi ro và tiêu chí kết thúc.'
 if(isPccc) return `PHƯƠNG ÁN CHỮA CHÁY, CỨU NẠN, CỨU HỘ CỦA CƠ SỞ
${title}

CẢNH BÁO VỀ LOẠI HỒ SƠ
Đối với phương án chữa cháy, cứu nạn, cứu hộ của cơ sở thuộc phạm vi áp dụng, phải lập theo Mẫu số PC06 ban hành kèm Nghị định số 105/2025/NĐ-CP và đối chiếu các sửa đổi còn hiệu lực tại thời điểm lập. Bản khung này chỉ hỗ trợ thu thập, phân tích dữ liệu; không thay thế Mẫu PC06, khảo sát thực tế, hồ sơ chuyên ngành hoặc việc phê duyệt của người có thẩm quyền. Không sử dụng để trình ký khi các dữ liệu bắt buộc còn thiếu.

I. THÔNG TIN VỀ CƠ SỞ
- Tên cơ sở: ${scope}.
- Địa chỉ đầy đủ, số điện thoại cơ sở: ${missing(notes,'địa chỉ, số điện thoại và thông tin liên hệ chính thức của cơ sở')}.
- Người đứng đầu cơ sở: [CẦN XÁC NHẬN theo quyết định bổ nhiệm/phân công].
- Loại hình, công năng, thời gian hoạt động, số người thường xuyên có mặt và số người tập trung đông nhất: [CẦN KHẢO SÁT, ĐỐI CHIẾU HỒ SƠ].
- Các khu vực, hạng mục công trình, số tầng, diện tích, kết cấu và đặc điểm sử dụng: [CẦN HỒ SƠ/ĐO ĐẠC XÁC NHẬN].

II. TÍNH CHẤT, ĐẶC ĐIỂM NGUY HIỂM VỀ CHÁY, NỔ, ĐỘC, TAI NẠN, SỰ CỐ
- Khu vực có nguy cơ; loại chất cháy, vị trí lưu trữ/sử dụng, đặc điểm phát sinh khói/khí độc: [CẦN KIỂM TRA THỰC TẾ].
- Đặc điểm kiến trúc, vật liệu, lối tiếp cận, khả năng thoát nạn, khu vực tập trung đông người và đối tượng cần hỗ trợ: [CẦN KHẢO SÁT].
- Không suy đoán mức độ nguy hiểm, bậc chịu lửa, diện tích hoặc đặc tính vật liệu khi chưa có hồ sơ.

III. LỰC LƯỢNG, PHƯƠNG TIỆN, HỆ THỐNG VÀ NGUỒN NƯỚC
- Lực lượng PCCC và CNCH tại cơ sở: ghi theo quyết định thành lập đội hoặc văn bản phân công nhiệm vụ; kèm thông tin huấn luyện còn giá trị.
- Phương tiện, thiết bị báo cháy, chữa cháy, cứu nạn, cứu hộ: lập bảng theo tên, số lượng, vị trí, tình trạng, ngày kiểm tra/bảo dưỡng và người quản lý; chỉ ghi theo kiểm kê thực tế.
- Nguồn nước trong và ngoài cơ sở: vị trí, khả năng tiếp cận/lấy nước, khoảng cách và điều kiện sử dụng; cần xác minh với đơn vị/cơ quan có trách nhiệm.
- Chất chữa cháy và giới hạn sử dụng: ghi theo nhãn, hồ sơ thiết bị và hướng dẫn chuyên môn; không tự chỉ định loại chất chữa cháy.

IV. SƠ ĐỒ MẶT BẰNG VÀ BỐ TRÍ PCCC
Phải có sơ đồ theo từng khu vực/hạng mục phù hợp yêu cầu của Mẫu PC06, thể hiện đường và lối thoát nạn; vị trí phương tiện, thiết bị báo cháy, chữa cháy, cứu nạn, cứu hộ; vị trí trụ, bể, điểm/bến lấy nước và đường tiếp cận của xe chữa cháy khi có liên quan.
- Tài liệu sơ đồ đầu vào: [CẦN BẢN VẼ HIỆN TRẠNG/ẢNH ĐO ĐẠC].
- Hướng Bắc, tỷ lệ, kích thước, vị trí cửa/cổng, vật cản, điểm tập kết: [CẦN XÁC MINH THỰC ĐỊA].
- Không tự vẽ hoặc suy diễn lối thoát nạn, vị trí bình chữa cháy, nguồn nước hay điểm tập kết. Sơ đồ do AI dựng chỉ là bản nháp, phải được người có chuyên môn kiểm tra trước khi sử dụng.

V. SỐ ĐIỆN THOẠI CẦN THÔNG BÁO
Lập bảng tên cơ quan/lực lượng, chức năng, số điện thoại đã xác minh, người cập nhật và ngày xác minh. Không tự điền số điện thoại ngoài số khẩn cấp được công bố chính thức; phải kiểm tra đầu mối địa phương hiện hành.

VI. GIẢ ĐỊNH TÌNH HUỐNG CHÁY, TAI NẠN, SỰ CỐ VÀ CÁCH TỔ CHỨC XỬ LÝ
Xây dựng từng tình huống theo đúng khu vực/hạng mục có nguy cơ thực tế; xem xét tình huống trong và ngoài giờ làm việc, khu vực tập trung đông người và các điều kiện đặc thù của cơ sở. Mỗi tình huống phải mô tả:
1. Vị trí, thời điểm giả định, nguyên nhân/dấu hiệu và điều kiện phát sinh dựa trên đánh giá nguy cơ.
2. Quy mô giả định, người có thể bị ảnh hưởng, nguy cơ lan truyền, khói/khí độc và trở ngại thoát nạn.
3. Thông tin báo động, gọi lực lượng chuyên trách, người chỉ huy tại cơ sở và phương thức bàn giao khi lực lượng chuyên trách đến.
4. Tổ chức thoát nạn, kiểm đếm, hỗ trợ học sinh/người cần trợ giúp tại điểm an toàn đã khảo sát và xác nhận.
5. Lực lượng, phương tiện tại chỗ dự kiến huy động; chỉ giao thao tác chữa cháy/cứu nạn cho người đã được huấn luyện, trong giới hạn an toàn và nhiệm vụ được phân công.
6. Diễn biến theo từng giai đoạn, điều kiện chuyển cấp, yêu cầu phối hợp, tiêu chí kết thúc và hồ sơ ghi nhận.
Tình huống 1: [CẦN XÂY DỰNG TỪ KHU VỰC NGUY CƠ ĐÃ KHẢO SÁT].
Tình huống 2 (nếu có căn cứ): [CẦN XÂY DỰNG TỪ KỊCH BẢN BẤT LỢI/NGOÀI GIỜ].
Không dùng kịch bản chung chung hoặc tự đặt thời gian, số người, vị trí phát cháy, hướng lan truyền, lực lượng và thiết bị.

VII. TỔ CHỨC CHỈ HUY, PHỐI HỢP VÀ AN TOÀN
- Người chỉ huy/điều phối tại cơ sở và người thay thế: [CẦN CĂN CỨ PHÂN CÔNG].
- Trách nhiệm báo động, gọi lực lượng chuyên trách, hướng dẫn thoát nạn, kiểm đếm, đón và bàn giao lực lượng đến hỗ trợ: [CẦN PHÂN CÔNG].
- Không tổ chức cho người không được huấn luyện tiếp cận đám cháy, khói độc, khu vực có nguy cơ sập đổ hoặc thực hiện cứu nạn vượt năng lực.
- Mọi hoạt động chữa cháy, cứu nạn phải tuân theo chỉ huy của lực lượng có thẩm quyền khi họ đến hiện trường.

VIII. KIỂM TRA, THỰC TẬP, CẬP NHẬT VÀ LƯU HỒ SƠ
- Đối chiếu thành phần, nội dung, biểu mẫu và thẩm quyền theo văn bản hiện hành.
- Tổ chức thực tập/diễn tập theo yêu cầu pháp luật và kế hoạch được phê duyệt; lưu biên bản, đánh giá, tồn tại và thời hạn khắc phục.
- Cập nhật phương án khi thay đổi mặt bằng, công năng, nhân sự, phương tiện, nguồn nước hoặc sau sự cố/diễn tập.
- Lưu hồ sơ, bản vẽ, danh sách, kết quả kiểm tra, huấn luyện và các tài liệu liên quan theo quy định.

IX. DANH MỤC THÔNG TIN CÒN THIẾU – KHÔNG ĐƯỢC TỰ ĐIỀN
1. Hồ sơ pháp lý và xác định cơ sở thuộc diện quản lý/đối tượng phải lập phương án.
2. Thông tin cơ sở, người đứng đầu, địa chỉ, liên hệ, quy mô và công năng từng hạng mục.
3. Bản vẽ hiện trạng, sơ đồ thoát nạn, vị trí thiết bị, nguồn nước, đường tiếp cận và điểm tập kết.
4. Danh sách lực lượng, quyết định/văn bản phân công, kết quả huấn luyện.
5. Danh mục phương tiện, thiết bị, chất chữa cháy, tình trạng kiểm tra/bảo dưỡng.
6. Các tình huống giả định được xây dựng trên khảo sát nguy cơ thực tế.
7. Số điện thoại cơ quan/lực lượng và đầu mối phối hợp đã xác minh.

KẾT LUẬN RÀ SOÁT
Đây là khung thu thập và hoàn thiện dữ liệu, chưa phải phương án PC06 hoàn chỉnh. Chỉ người đứng đầu cơ sở và người có trách nhiệm chuyên môn mới quyết định nội dung, tổ chức xây dựng và phê duyệt theo quy định. Hệ thống AI không chứng nhận tính pháp lý, không xác nhận hiện trường và không thay thế cơ quan chuyên môn.
${closing}`
 const subjectFocus=isEmergency
  ? 'Bảo vệ tính mạng, báo động kịp thời, tổ chức thoát nạn an toàn, kiểm đếm, thông báo lực lượng chuyên trách và phối hợp theo đúng thẩm quyền.'
  : 'Xử lý vấn đề được giao theo trình tự có đầu mối điều phối, bước thực hiện, điều kiện chuyển bước, nguồn lực, kiểm soát rủi ro và tiêu chí kết thúc.'
 return `PHƯƠNG ÁN
${title}

I. CĂN CỨ, SỰ CẦN THIẾT VÀ PHẠM VI
${bullets(source)}
II. MỤC TIÊU VÀ PHẠM VI XỬ LÝ
- Phạm vi: ${scope}.
- Mục tiêu: ${subjectFocus}
- Căn cứ, dữ liệu và giới hạn: ${missing(notes,'dữ liệu thực tế, phạm vi, thẩm quyền và điều kiện thực hiện')}.
III. KỊCH BẢN, ĐIỀU KIỆN KÍCH HOẠT VÀ LỰA CHỌN XỬ LÝ
- Kịch bản và điều kiện kích hoạt phải dựa trên tình hình đã xác minh; không tạo kịch bản không liên quan.
- Nêu phương án được chọn, lý do, điều kiện triển khai và giới hạn.
IV. CHỈ HUY, ĐIỀU PHỐI VÀ PHỐI HỢP
- Người có thẩm quyền: [CẦN XÁC NHẬN].
- Đầu mối điều phối/người thay thế: [CẦN XÁC NHẬN].
- Các vai trò, nhiệm vụ, tuyến báo cáo và cơ quan phối hợp: [CẦN CĂN CỨ PHÂN CÔNG].
V. TRÌNH TỰ THỰC HIỆN
| Bước | Điều kiện/đầu vào | Hành động trong phạm vi được phép | Chủ trì/phối hợp | Đầu ra/điều kiện chuyển bước |
|---|---|---|---|---|
| Phát hiện/tiếp nhận | Có thông tin/dấu hiệu | Ghi nhận và báo đầu mối; không tự xử lý vượt năng lực | [xác nhận] | Thông tin được chuyển đúng đầu mối |
| Đánh giá/kích hoạt | Có thông tin ban đầu | Người có thẩm quyền đánh giá và quyết định theo quy trình | [xác nhận] | Quyết định/kích hoạt được ghi nhận |
| Tổ chức xử lý | Phương án được kích hoạt | Thực hiện nhiệm vụ theo vai trò và giới hạn an toàn | [xác nhận] | Sản phẩm/nhật ký/bàn giao |
| Phối hợp/chuyển cấp | Vượt khả năng hoặc phát sinh nguy cơ | Gọi lực lượng chuyên trách/cơ quan có thẩm quyền; bàn giao thông tin | [xác nhận] | Lực lượng tiếp nhận, chỉ huy thống nhất |
| Kết thúc/khắc phục | Được người có thẩm quyền xác nhận | Kiểm đếm, kiểm tra an toàn, ghi nhận tồn tại | [xác nhận] | Biên bản và danh mục khắc phục |
VI. NGUỒN LỰC, RỦI RO VÀ DỰ PHÒNG
- Nguồn lực, nhân lực, phương tiện, kinh phí: chỉ ghi theo kiểm kê và phê duyệt.
- Rủi ro, dấu hiệu kích hoạt, phòng ngừa, dự phòng và người xử lý: [CẦN KHẢO SÁT/XÁC NHẬN].
VII. KIỂM TRA, KẾT THÚC VÀ LƯU HỒ SƠ
- Tiêu chí kết thúc, thẩm quyền xác nhận, đánh giá sau thực hiện và danh mục hồ sơ: [CẦN XÁC NHẬN].
- Với PCCC/cứu nạn/y tế: ưu tiên báo động, gọi lực lượng chuyên trách, sơ tán an toàn và không giao thao tác nguy hiểm cho người chưa được huấn luyện.
${closing}`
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
  case 'Phương án': return actionPlan(title,s,src,n)
  case 'Biểu mẫu chuyên ngành': {
   if(/PC01|phiếu thông tin cơ sở|phiếu thông tin của cơ sở/i.test(title)) return pcccInformationForm(title,s,src,n)
   if(/PC12/i.test(title)) return 'PC12 là văn bản thẩm định thiết kế do cơ quan Công an có thẩm quyền ban hành. HỒNG AI không được tạo văn bản mang danh nghĩa cơ quan thẩm định. Chỉ có thể hỗ trợ lập bảng kiểm hồ sơ, phiếu rà soát dự thảo hoặc giải thích văn bản PC12 đã được cung cấp.'
   if(/PC24/i.test(title)) return 'PC24 là biểu mẫu thông tin phương tiện PCCC, CNCH thuộc trách nhiệm kê khai của chủ thể sản xuất, lắp ráp, nhập khẩu theo điều kiện áp dụng. Trước khi tạo phải xác minh người dùng có đúng vai trò pháp lý và có đủ hồ sơ kỹ thuật, kết quả đánh giá sự phù hợp, mã hiệu, thông số, số lượng, xuất xứ và năm sản xuất. Không dùng PC24 để kê khai tài sản PCCC nội bộ của trường học.'
   if(/PC11/i.test(title)) return 'PC11 là văn bản đề nghị thẩm định thiết kế PCCC của chủ thể đề nghị thẩm định đối với công trình/phương tiện thuộc diện áp dụng. Chỉ tạo dự thảo khi xác minh tư cách chủ đầu tư/chủ sở hữu/chủ phương tiện, đối tượng thuộc diện thẩm định, cơ quan tiếp nhận và đủ hồ sơ thiết kế theo quy định; không mặc định trường học phải lập PC11.'
   return 'Chưa có mẫu chuyên ngành được xác minh trong kho mẫu. Hãy cung cấp tên/mã mẫu hoặc văn bản pháp lý gốc; HỒNG AI sẽ tra cứu phiên bản, điều kiện áp dụng và cấu trúc trước khi tạo. Không tự đặt mẫu pháp định.'
  }
  case 'Quyết định': return decision(title,s,src,n)
  case 'Thông báo': return notice(title,s,src,n)
  case 'Báo cáo': return report(title,s,src,n)
  case 'Biên bản': return minutes(title,s,src,n)
  default: return assignment(title,s,src,n)
 }
}
