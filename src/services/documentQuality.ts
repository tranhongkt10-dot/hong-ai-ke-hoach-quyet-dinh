import { EXPERT_METHOD } from '../data/expertMethodology'

export type ReadinessInput = { docType:string; subject:string; source:string; legalBases:string; scope:string; legalReviewConfirmed?:boolean }

const normalize = (value:string) => value.normalize('NFC').toLocaleLowerCase('vi')

function checkMonthlyPlan(documentText:string, issues:string[]) {
  const lines=documentText.split(/\r?\n/)
  const tableRows=lines.filter(line=>/^\s*\|\s*Tháng\s*(8|9|10|11|12|1|2|3|4|5|6|7)(?:\/20\d{2})?\s*\|/i.test(line))
  const months=tableRows.map(line=>line.match(/^\s*\|\s*Tháng\s*(8|9|10|11|12|1|2|3|4|5|6|7)/i)?.[1]).filter(Boolean)
  const expected=['8','9','10','11','12','1','2','3','4','5','6','7']
  const unique=new Set(months)
  if(expected.some(month=>!unique.has(month)) || unique.size!==12 || tableRows.length!==12) {
    issues.push('Bảng tiến độ phải có đúng 12 dòng tháng riêng biệt từ tháng 8 đến tháng 7; không được thiếu, trùng hoặc gộp tháng 6–7.')
  }
  const hasHeader=/\|\s*Thời gian\s*\|/i.test(documentText) &&
    /\|\s*Nhiệm vụ cụ thể/i.test(documentText) &&
    /\|\s*Chủ trì/i.test(documentText) &&
    /\|\s*Sản phẩm/i.test(documentText)
  if(!hasHeader) issues.push('Bảng tháng phải có các cột thời gian, nhiệm vụ cụ thể, chủ trì/phối hợp và sản phẩm/minh chứng.')
  const taskCells=tableRows.map(line=>line.split('|')[2]?.trim()||'')
  if(taskCells.length===12 && new Set(taskCells).size<10) {
    issues.push('Nhiệm vụ theo tháng đang lặp lại quá nhiều; cần cá thể hóa theo nội dung và giai đoạn thực hiện của kế hoạch.')
  }
  if(tableRows.some(line=>/\[CẦN XÁC NHẬN\]|\[phân công\]|\[ngày\]/i.test(line))) {
    issues.push('Bảng tiến độ còn đầu việc, người phụ trách hoặc thời hạn ở dạng chờ xác nhận.')
  }
}

export function inspectDocumentReadiness(documentText:string, input:ReadinessInput) {
  const issues:string[]=[]
  if(!documentText.trim()) return {ready:false,issues:['Chưa có nội dung văn bản để kiểm tra.'],expertMethod:EXPERT_METHOD.name}
  if(!input.subject.trim()) issues.push('Chưa xác định tên nhiệm vụ/nội dung văn bản.')
  if(!input.scope.trim()) issues.push('Chưa xác định cơ quan, phạm vi hoặc đối tượng thực hiện.')

  const isPlan=input.docType==='Kế hoạch'
  const isDecision=input.docType==='Quyết định'
  const isActionPlan=input.docType==='Phương án'
  const isSpecialForm=input.docType==='Biểu mẫu chuyên ngành'
  const requiresLegalReview=isPlan||isDecision||isActionPlan||isSpecialForm

  // Không tính số, ngày phát hành ở đầu văn bản là lỗi nội dung; các placeholder khác vẫn phải xử lý.
  const contentForPlaceholderCheck=documentText.split(/\r?\n/)
    .filter(line=>!/^\s*Số:\s*/i.test(line) && !/ngày\s*\.{4,}\s*tháng\s*\.{4,}\s*năm\s*\.{4,}/i.test(line))
    .join('\n')
  const bracketFields=contentForPlaceholderCheck.match(/\[[^\]\n]{1,120}\]/g)||[]
  const dottedFields=contentForPlaceholderCheck.match(/(?:\.{4,}|…{2,}|…)/g)||[]
  const unresolvedCount=bracketFields.length+dottedFields.length
  if(unresolvedCount) issues.push('Còn '+unresolvedCount+' trường thông tin chưa hoàn thiện; phải xử lý các nội dung trong ngoặc vuông/dấu chấm trước khi trình ký.')

  if(requiresLegalReview) {
    if(!input.legalBases.trim()) issues.push('Chưa nhập căn cứ pháp lý cụ thể. Cần xác định văn bản trực tiếp điều chỉnh nhiệm vụ và điều khoản áp dụng.')
    if(!input.source.trim()) issues.push('Chưa có văn bản chỉ đạo, hồ sơ đề xuất hoặc dữ liệu hiện trạng để đối chiếu.')
    const hasSpecificLegalCitation=/(?:Luật|Bộ luật|Nghị định|Thông tư|Quyết định|Thông tư liên tịch|Nghị quyết|Chỉ thị|Công văn)\s+(?:số\s*)?\d{1,4}\/[A-ZĐ0-9-]+(?:-[A-ZĐ0-9-]+)?/i.test(input.legalBases)
    if(input.legalBases.trim()&&!hasSpecificLegalCitation) issues.push('Căn cứ đã nhập chưa nhận diện được số hiệu văn bản chuẩn; cần đối chiếu bản gốc, không dùng tên gọi chung thay cho căn cứ.')
    if(!input.legalReviewConfirmed) issues.push('Chưa xác nhận đã đối chiếu văn bản gốc, hiệu lực, văn bản sửa đổi/thay thế, điều khoản áp dụng và thẩm quyền tại thời điểm ký. Ứng dụng không tự xác minh pháp lý trực tuyến.')
  }

  const text=normalize(documentText)
  const has=(re:RegExp)=>re.test(text)

  if(isPlan) {
    const required:[string,RegExp][]=[
      ['mục tiêu/kết quả cần đạt',/mục tiêu|kết quả cần đạt/],
      ['nội dung/giải pháp thực hiện',/nội dung.*thực hiện|giải pháp|biện pháp thực hiện/],
      ['tiến độ/thời hạn',/tiến độ|thời hạn|tháng\s*\d|quý\s*\d/],
      ['phân công trách nhiệm',/phân công|trách nhiệm/],
      ['nguồn lực/kinh phí',/nguồn lực|kinh phí|điều kiện bảo đảm/],
      ['kiểm tra/đánh giá',/kiểm tra|đánh giá|theo dõi/],
      ['sản phẩm/minh chứng',/sản phẩm|minh chứng|đầu ra/],
      ['quản trị rủi ro',/rủi ro|phương án dự phòng|xử lý vướng mắc/]
    ]
    const absent=required.filter(([,re])=>!re.test(text)).map(([label])=>label)
    if(absent.length) issues.push('Kế hoạch còn thiếu thành phần cốt lõi: '+absent.join('; ')+'.')
    if(!/số liệu nền|hiện trạng|khảo sát|kiểm kê/.test(text)) issues.push('Chưa thể hiện dữ liệu nền/hiện trạng để chứng minh tính phù hợp của chỉ tiêu.')
    if(!/bảng ma trận tổ chức thực hiện/i.test(text)) issues.push('Chưa có ma trận triển khai nhiệm vụ với đầu mối, phối hợp và sản phẩm/tiêu chí hoàn thành.')
    if(/năm học|năm\\s*20\\d{2}\\s*[-–/]\\s*20\\d{2}|niên độ năm học/i.test(input.subject+' '+documentText)) checkMonthlyPlan(documentText,issues)
    const isLibraryPlan=/thư viện|văn hóa đọc|bạn đọc|tài nguyên thông tin/i.test(input.subject+' '+documentText)
    if(isLibraryPlan) {
      const libraryChecks:[string,RegExp][]=[
        ['kiểm kê/dữ liệu nền tài nguyên và thiết bị',/kiểm kê|dữ liệu nền|sổ đăng ký|danh mục tài nguyên/i],
        ['phương thức phục vụ và tiếp cận của học sinh',/phục vụ bạn đọc|mượn.{0,8}trả|luân chuyển sách|đọc tại chỗ/i],
        ['hoạt động phát triển văn hóa đọc',/văn hóa đọc|giới thiệu sách|ngày sách|kể chuyện theo sách/i],
        ['quản lý, bảo quản hoặc xử lý tài nguyên',/bảo quản|thanh lọc|tài liệu hư hỏng|bảo dưỡng/i],
        ['phân công và minh chứng hoạt động',/chủ trì|phối hợp|minh chứng|nhật ký|sổ theo dõi/i]
      ]
      const missing=libraryChecks.filter(([,re])=>!re.test(text)).map(([label])=>label)
      if(missing.length) issues.push('Kế hoạch thư viện cần làm rõ các mảng nghiệp vụ: '+missing.join('; ')+'.')
      if(/04\\s*tiết\\s*\\/\\s*tuần|4\\s*tiết\\s*\\/\\s*tuần/i.test(text) && !/thời khóa biểu|phân công chuyên môn|lịch được duyệt/i.test(text)) {
        issues.push('Có chỉ tiêu 04 tiết/tuần nhưng chưa dẫn chiếu phân công chuyên môn hoặc thời khóa biểu được duyệt; cần xác minh trước khi đưa vào bản trình ký.')
      }
      if(/hai điểm trường|02 điểm trường|2 điểm trường/i.test(text) && !/lịch phục vụ|luân chuyển sách|từng điểm trường/i.test(text)) {
        issues.push('Kế hoạch có nhiều điểm trường nhưng chưa thể hiện lịch phục vụ/luân chuyển và cách bảo đảm tiếp cận công bằng.')
      }
      if(/thông tư 13\\/2025\\/tt-bgddt/i.test(text) && /01\\/3\\/2027|1\\/3\\/2027/i.test(text) && !/văn bản thay thế|quy định mới|tra cứu.*thẩm quyền/i.test(text)) {
        issues.push('Kế hoạch viện dẫn Thông tư 13/2025/TT-BGDĐT qua mốc 01/3/2027 nhưng chưa có cơ chế rà soát văn bản thay thế/thẩm quyền trước khi thực hiện.')
      }
    }
    if(has(/100\s*%/)&&!/số liệu nền|danh sách đối tượng|tổng số|mẫu số|cách tính/.test(text)) {
      issues.push('Có chỉ tiêu 100% nhưng chưa xác định mẫu số, nguồn dữ liệu hoặc cách tính; cần làm rõ trước khi cam kết.')
    }
  }

  if(isPlan) {
    const genericMarkers = [
      /tổ chức giai đoạn [1-4]/i,
      /phân tích văn bản giao nhiệm vụ và bối cảnh/i,
      /khảo sát hiện trạng, dữ liệu nền, nhân lực, cơ sở vật chất, kinh phí, rủi ro/i,
      /thiết kế nhóm hoạt động theo trình tự chuẩn bị/i,
      /bộ phận tham mưu chủ trì/i,
      /đầu mối chuyên môn được giao chủ trì/i
    ]
    const genericHits = genericMarkers.filter(re=>re.test(documentText)).length
    if(genericHits>=2) issues.push('Kế hoạch có dấu hiệu dùng quy trình xây dựng kế hoạch làm nhiệm vụ triển khai hoặc dùng lịch mẫu chung; phải thay bằng hoạt động chuyên môn thực chất.')
    const hasSpecificActivity = /tổ chức\s+(?:sinh hoạt|hội thi|chuyên đề|tập huấn|kiểm tra|khảo sát|truyền thông|phục vụ|hướng dẫn|bồi dưỡng|thực hành|trưng bày|luân chuyển|đánh giá)|xây dựng\s+(?:học liệu|tài liệu|quy trình|sản phẩm|chuyên đề)|thực hiện\s+(?:kiểm kê|đọc sách|mượn|trả|dự giờ|kiểm tra|tư vấn|hỗ trợ)/i.test(documentText)
    if(!hasSpecificActivity && /năm học|năm\s*20\d{2}\s*[-–/]\s*20\d{2}/i.test(input.subject+' '+documentText)) {
      issues.push('Chưa nhận diện được hoạt động chuyên môn đặc thù; cần xác định nhiệm vụ cụ thể trước khi coi đây là kế hoạch triển khai.')
    }
    if(/hồ sơ đầu vào đã được sử dụng|thông tin cần xác nhận trước khi ban hành|ghi chú:\s*bảng tiến độ/i.test(documentText)) {
      issues.push('Phát hiện phần hướng dẫn nội bộ/báo cáo rà soát bị đưa vào thân văn bản; phải tách thành phiếu rà soát riêng.')
    }
    if(/\[chưa cung cấp căn cứ pháp lý|\[cần xác nhận:/i.test(documentText)) {
      issues.push('Văn bản còn thông báo thiếu dữ liệu hoặc căn cứ; không được coi là bản sạch để trình ký.')
    }
  }

  if(isDecision) {
    const checks:[string,RegExp][]=[
      ['chủ thể và thẩm quyền ban hành',/thẩm quyền|chức danh người có thẩm quyền/],
      ['căn cứ trực tiếp',/căn cứ/],
      ['phần QUYẾT ĐỊNH',/quyết định:/],
      ['Điều 1 xác định nội dung/đối tượng',/điều 1/],
      ['Điều 2 xác định trách nhiệm',/điều 2/],
      ['Điều 3 về hiệu lực và thi hành',/điều 3|hiệu lực thi hành/],
      ['nơi nhận và chức danh ký',/nơi nhận|hiệu trưởng|chủ tịch|giám đốc|người ký/]
    ]
    const absent=checks.filter(([,re])=>!re.test(text)).map(([label])=>label)
    if(absent.length) issues.push('Quyết định còn thiếu thành phần cần rà soát: '+absent.join('; ')+'.')
    if(/căn cứ chức năng, nhiệm vụ và quyền hạn/.test(text)&&!/ủy quyền|phân cấp|được giao thẩm quyền|quy định cụ thể về thẩm quyền/.test(text)) {
      issues.push('Chỉ viện dẫn chức năng, nhiệm vụ chung chưa đủ chứng minh thẩm quyền ký; cần xác định điều khoản giao thẩm quyền cụ thể.')
    }
    if(!input.source.trim()) issues.push('Quyết định chưa có hồ sơ đề xuất/tờ trình hoặc dữ liệu chứng minh sự cần thiết và đối tượng áp dụng.')
  }

  if(isActionPlan) {
    const required:[string,RegExp][]=[
      ['vấn đề/tình huống và phạm vi',/tình huống|vấn đề|phạm vi/],
      ['mục tiêu và nguyên tắc xử lý',/mục tiêu|nguyên tắc/],
      ['đánh giá kịch bản hoặc điều kiện kích hoạt',/kịch bản|điều kiện kích hoạt|đánh giá tình hình/],
      ['cơ cấu chỉ huy/điều phối và tuyến báo cáo',/chỉ huy|điều phối|tuyến báo cáo/],
      ['trình tự thực hiện theo bước',/trình tự|bước 1|tiếp nhận|phát hiện/],
      ['phối hợp và nguồn lực',/phối hợp|nguồn lực|điều kiện bảo đảm/],
      ['rủi ro và phương án dự phòng',/rủi ro|dự phòng/],
      ['kiểm tra, kết thúc và lưu hồ sơ',/kết thúc|lưu hồ sơ|rút kinh nghiệm/]
    ]
    const absent=required.filter(([,re])=>!re.test(text)).map(([label])=>label)
    if(absent.length) issues.push('Phương án còn thiếu thành phần chuyên môn: '+absent.join('; ')+'.')
    if(!/\|\s*bước\s*\||\|\s*trình tự\s*\||\|\s*rủi ro\s*\|/i.test(documentText)) {
      issues.push('Phương án cần có bảng trình tự xử lý và/hoặc bảng rủi ro – biện pháp dự phòng phù hợp với tính chất nhiệm vụ.')
    }
    if(/pccc|phòng cháy|thoát nạn|cứu nạn|khẩn cấp|sự cố/i.test(input.subject+' '+documentText)) {
      if(!/gọi.*114|lực lượng chuyên trách|cơ quan có thẩm quyền|sơ tán|kiểm đếm|báo động/i.test(text)) {
        issues.push('Phương án an toàn/khẩn cấp cần rà soát cơ chế báo động, liên hệ lực lượng chuyên trách, sơ tán/kiểm đếm và giới hạn thao tác của người chưa được huấn luyện.')
      }
      if(/sơ đồ mặt bằng|lối thoát|điểm tập kết|vị trí thiết bị/i.test(text)&&!/khảo sát|đo đạc|bản vẽ hiện trạng|xác minh thực địa/i.test(text)) {
        issues.push('Có nội dung sơ đồ/mặt bằng nhưng chưa thể hiện nguồn khảo sát hoặc xác minh hiện trường.')
      }
    }
  }

  const isPccc=/pccc|phòng cháy|chữa cháy|cứu nạn,? cứu hộ|pc01|pc06/i.test(input.subject+' '+documentText)
  if(isSpecialForm && isPccc && /pc01|phiếu thông tin/i.test(input.subject+' '+documentText)) {
    const pc01Checks:[string,RegExp][]=[
      ['Mẫu PC01 và căn cứ mẫu mới',/mẫu số pc01[\s\S]*nghị định 347\/2026\/nđ[- ]cp|mẫu pc01[\s\S]*347\/2026/i],
      ['I. Thông tin chung, đủ mục 1–11',/i\. thông tin chung[\s\S]*11\./i],
      ['II.1 hồ sơ pháp lý',/ii\. thông tin[\s\S]*1\. thông tin về pháp lý/i],
      ['II.2 quy mô và đặc điểm nguy hiểm',/2\. quy mô[\s\S]*đặc điểm nguy hiểm/i],
      ['II.3 giao thông chữa cháy',/3\. giao thông phục vụ chữa cháy/i],
      ['II.4 nguồn nước',/4\. nguồn nước phục vụ chữa cháy/i],
      ['II.5.1 bảng phương tiện',/5\.1\. phương tiện chữa cháy[\s\S]*\|\s*loại phương tiện/i],
      ['II.5.2 bảng hệ thống PCCC',/5\.2\. hệ thống phòng cháy[\s\S]*\|\s*hệ thống phòng cháy/i],
      ['II.5.3 phương tiện cơ giới',/5\.3\. phương tiện chữa cháy cơ giới/i],
      ['II.6 tổ chức lực lượng',/6\. tổ chức lực lượng tại chỗ/i],
      ['phần cập nhật thông tin',/cập nhật thông tin của cơ sở/i],
      ['ghi chú chính thức',/khai báo lần đầu[\s\S]*đánh dấu.*x/i]
    ]
    const missingPc01=pc01Checks.filter(([,re])=>!re.test(text)).map(([label])=>label)
    if(missingPc01.length) issues.push('PC01 chưa đủ cấu trúc mẫu mới; còn thiếu: '+missingPc01.join('; ')+'.')
    if(!/phụ lục viii.*nghị định 347\/2026|nghị định 347\/2026\/nđ[- ]cp/i.test(text)) issues.push('PC01 cần ghi rõ căn cứ biểu mẫu mới Nghị định 347/2026/NĐ-CP và kiểm tra bản gốc trước khi khai báo.')
    if(/đội.*và.*tổng số.*người được phân công/i.test(text) && !/chọn.*6\.1.*hoặc.*6\.2|hoặc[\s\S]*6\.2/i.test(text)) issues.push('Mục II.6 cần lựa chọn đúng một nhánh 6.1 hoặc 6.2 theo phân loại cơ sở.')
    if(/tình trạng kiểm định|ngày bảo dưỡng|người quản lý thiết bị/i.test(text) && /5\.1\. phương tiện/i.test(text)) issues.push('Không thêm cột ngoài mẫu chính thức vào bảng PC01; dữ liệu kiểm định/bảo dưỡng phải đặt ở phụ lục kiểm kê riêng.')
    if(/\[cần xác minh|\[cần khảo sát|\[cần kiểm kê/i.test(text)) issues.push('PC01 còn trường chưa xác minh; chỉ được xuất bản làm việc, không được gắn trạng thái hoàn chỉnh/ký khai báo.')
    if(!/không thay thế pc01|không thay thế mẫu pc01|phiếu khảo sát nội bộ/i.test(text)) issues.push('Cần tách rõ phiếu khảo sát nội bộ và mẫu PC01 pháp định; phiếu khảo sát không thay thế PC01.')
  }


  if(isSpecialForm && isPccc) {
    if(/pc12/i.test(input.subject+' '+documentText)) {
      issues.push('PC12 là văn bản do cơ quan Công an có thẩm quyền ban hành; HỒNG AI không được tạo văn bản mang danh nghĩa cơ quan nhà nước hoặc tự ghi kết quả thẩm định.')
    }
    if(/pc11/i.test(input.subject+' '+documentText)) {
      const checks:[string,RegExp][]=[
        ['tư cách chủ thể đề nghị/chủ đầu tư',/chủ đầu tư|chủ sở hữu|chủ phương tiện/i],
        ['thông tin công trình/phương tiện',/tên công trình|tên phương tiện/i],
        ['đơn vị tư vấn thiết kế',/tư vấn thiết kế/i],
        ['danh mục hồ sơ gửi kèm',/danh mục hồ sơ gửi kèm/i]
      ]
      const absent=checks.filter(([,re])=>!re.test(text)).map(([name])=>name)
      if(absent.length) issues.push('PC11 còn thiếu thông tin cần kiểm tra: '+absent.join('; ')+'.')
      if(/trường học|cơ sở giáo dục/i.test(input.scope+' '+input.subject) && !/thuộc diện.*thẩm định|đối tượng.*thẩm định|phụ lục iii/i.test(text)) issues.push('Chưa chứng minh công trình thuộc diện thẩm định thiết kế PCCC; không mặc định trường học phải lập PC11.')
    }
    if(/pc24/i.test(input.subject+' '+documentText)) {
      const checks:[string,RegExp][]=[
        ['chủ thể sản xuất/lắp ráp/nhập khẩu',/sản xuất|lắp ráp|nhập khẩu/i],
        ['mã hiệu và thông số kỹ thuật',/mã hiệu|ký hiệu|thông số kỹ thuật/i],
        ['số lượng và đơn vị',/số lượng|đơn vị/i],
        ['nơi sản xuất và năm sản xuất',/nơi sản xuất|năm sản xuất/i]
      ]
      const absent=checks.filter(([,re])=>!re.test(text)).map(([name])=>name)
      if(absent.length) issues.push('PC24 còn thiếu dữ liệu sản phẩm: '+absent.join('; ')+'.')
      if(/trường học|cơ sở giáo dục/i.test(input.scope+' '+input.subject) && !/nhà sản xuất|nhà nhập khẩu|đơn vị lắp ráp/i.test(text)) issues.push('PC24 không phải phiếu kiểm kê bình chữa cháy nội bộ của trường; phải xác minh đúng chủ thể kê khai.')
    }
  }

  if(isActionPlan && isPccc) {
    const pcccRequired:[string,RegExp][]=[
      ['xác định đúng loại hồ sơ và Mẫu PC06',/mẫu\s*(?:số\s*)?pc06/i],
      ['thông tin nhận diện cơ sở, người đứng đầu và liên hệ',/tên cơ sở|người đứng đầu cơ sở|địa chỉ|số điện thoại/i],
      ['đặc điểm nguy hiểm về cháy, nổ, độc và công năng',/nguy hiểm.*cháy|cháy, nổ, độc|chất cháy|công năng/i],
      ['thống kê lực lượng, phương tiện và hệ thống tại chỗ',/lực lượng.*(?:tại chỗ|tại cơ sở)|phương tiện.*chữa cháy|thiết bị báo cháy/i],
      ['nguồn nước chữa cháy trong và ngoài cơ sở',/nguồn nước/i],
      ['sơ đồ thoát nạn và bố trí phương tiện theo khu vực',/sơ đồ.*thoát nạn|lối thoát nạn/i],
      ['số điện thoại cơ quan cần thông báo',/số điện thoại cần thông báo|số điện thoại.*cơ quan|cơ quan.*số điện thoại/i],
      ['tình huống giả định trong và ngoài giờ làm việc',/ngoài giờ làm việc|trong giờ làm việc/i],
      ['dự kiến lực lượng, phương tiện và tổ chức thoát nạn',/tổ chức thoát nạn|kiểm đếm|lực lượng.*phương tiện/i],
      ['lưu ý an toàn và giới hạn thao tác',/an toàn.*(?:chữa cháy|cứu nạn)|người chưa được huấn luyện/i]
    ]
    const missingPccc=pcccRequired.filter(([,re])=>!re.test(text)).map(([label])=>label)
    if(missingPccc.length) issues.push('Phương án PCCC chưa chứng minh đủ nội dung theo PC06; còn thiếu: '+missingPccc.join('; ')+'. Không được coi bản này là hồ sơ hoàn chỉnh.')
    if(!/không dùng thay mẫu pc06|chưa đủ dữ liệu.*không trình ký|không thay thế mẫu pc06/i.test(text)) {
      issues.push('Phải cảnh báo rõ bản nháp AI không thay thế Mẫu PC06 và không được trình ký khi chưa hoàn thiện dữ liệu.')
    }
    if(/điểm tập kết|lối thoát nạn|vị trí bình chữa cháy|nguồn nước/i.test(text) && !/khảo sát|bản vẽ hiện trạng|đo đạc|xác minh thực địa/i.test(text)) {
      issues.push('Thông tin mặt bằng/thoát nạn/thiết bị/nguồn nước chưa có dấu vết khảo sát hoặc xác minh hiện trường.')
    }
    if(/\[cần xác nhận|\[cần khảo sát|\[cần hồ sơ/i.test(text)) {
      issues.push('Còn dữ liệu PCCC trọng yếu chưa xác nhận; chỉ được xuất bản nháp thu thập dữ liệu, không gắn trạng thái hoàn chỉnh.')
    }
  }

  if(input.docType==='Báo cáo'&&!/số liệu|kết quả|hạn chế|nguyên nhân/.test(text)) issues.push('Báo cáo cần có số liệu/kết quả, hạn chế và nguyên nhân để bảo đảm tính phân tích.')
  if(input.docType==='Biên bản'&&!/thời gian|địa điểm|thành phần|kết luận|chữ ký/.test(text)) issues.push('Biên bản cần đối chiếu thời gian, địa điểm, thành phần, kết luận và chữ ký thực tế.')
  if(isPlan&&has(/chỉ tiêu/)&&!has(/tỷ lệ|số lượng|mức độ|đạt ít nhất|đạt tối thiểu|theo số liệu|cách tính/)) {
    issues.push('Có nêu chỉ tiêu nhưng chưa thấy cách lượng hóa/đo lường; cần bổ sung cách tính và nguồn dữ liệu hoặc bỏ chỉ tiêu không có căn cứ.')
  }


  if(input.docType==='Thông báo') {
    const checks:[string,RegExp][]=[
      ['đối tượng nhận thông báo',/kính gửi|gửi đến|đối tượng nhận|các ông bà|toàn thể/],
      ['nội dung thông báo cụ thể',/thông báo|nội dung/],
      ['thời gian hoặc thời hạn thực hiện khi có yêu cầu',/thời gian|thời hạn|ngày|giờ|trước ngày/],
      ['đầu mối hoặc trách nhiệm thực hiện khi có yêu cầu',/liên hệ|đầu mối|thực hiện|phối hợp|trách nhiệm/]
    ]
    const absent=checks.filter(([,re])=>!re.test(text)).map(([label])=>label)
    if(absent.length) issues.push('Thông báo cần rà soát các thành phần: '+absent.join('; ')+'.')
    if(/quyết định xử phạt|buộc phải|chịu trách nhiệm pháp lý|cấm/.test(text)&&!/quyết định số|theo quy định tại|căn cứ/.test(text)) {
      issues.push('Thông báo có nội dung mang tính áp đặt nghĩa vụ/hậu quả; cần đối chiếu quyết định hoặc căn cứ có thẩm quyền.')
    }
  }

  if(input.docType==='Phân công nhiệm vụ') {
    const hasTable=/\|/.test(documentText)
    if(!hasTable) issues.push('Bảng phân công nên trình bày bằng bảng có cột đầu việc, chủ trì, phối hợp, thời hạn, sản phẩm và tiêu chí hoàn thành.')
    const required:[string,RegExp][]=[
      ['nội dung đầu việc',/nhiệm vụ|công việc|nội dung/],
      ['đầu mối chủ trì',/chủ trì|phụ trách|chịu trách nhiệm/],
      ['đơn vị phối hợp',/phối hợp/],
      ['thời hạn',/thời hạn|hoàn thành trước|ngày|tháng|quý/],
      ['sản phẩm hoặc minh chứng',/sản phẩm|minh chứng|kết quả|đầu ra/]
    ]
    const absent=required.filter(([,re])=>!re.test(text)).map(([label])=>label)
    if(absent.length) issues.push('Phân công nhiệm vụ còn thiếu: '+absent.join('; ')+'.')
    if(/\[tên|\[họ tên|\[cá nhân/i.test(documentText)) issues.push('Còn tên cá nhân ở dạng chờ xác nhận; cần căn cứ quyết định/phân công thực tế.')
  }

  if(input.docType==='Báo cáo') {
    if(!/kỳ báo cáo|thời gian báo cáo|từ ngày|từ tháng|năm học|năm \d{4}/.test(text)) issues.push('Báo cáo cần xác định rõ kỳ báo cáo và phạm vi thời gian.')
    if(!/nguồn số liệu|theo sổ|theo danh sách|theo hồ sơ|số liệu được tổng hợp|minh chứng/.test(text)) issues.push('Cần nêu nguồn số liệu hoặc hồ sơ minh chứng cho các kết quả quan trọng.')
    if(/100\s*%/.test(text)&&!/tổng số|mẫu số|danh sách đối tượng|cách tính/.test(text)) issues.push('Báo cáo có tỷ lệ 100% nhưng chưa nêu mẫu số/nguồn tính; cần xác minh.')
  }

  if(input.docType==='Biên bản') {
    const required:[string,RegExp][]=[
      ['thời gian bắt đầu và kết thúc',/bắt đầu|khai mạc/],
      ['địa điểm',/địa điểm|tại phòng|tại trường|tại hội trường/],
      ['thành phần tham dự',/thành phần|tham dự|có mặt|vắng mặt/],
      ['nội dung diễn biến/ý kiến thực tế',/ý kiến|nội dung|diễn biến/],
      ['kết luận hoặc nội dung thống nhất',/kết luận|thống nhất|biểu quyết/],
      ['chữ ký xác nhận',/ký tên|chủ trì|thư ký/]
    ]
    const absent=required.filter(([,re])=>!re.test(text)).map(([label])=>label)
    if(absent.length) issues.push('Biên bản cần xác nhận: '+absent.join('; ')+'.')
    if(/đã thống nhất|100% nhất trí|biểu quyết thông qua/.test(text)&&!/số người|phiếu|tán thành|không tán thành|ý kiến/.test(text)) {
      issues.push('Kết luận biểu quyết cần có số liệu hoặc ghi nhận thực tế làm căn cứ.')
    }
  }

  const normalizedLines=documentText.split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
  const duplicateLines=normalizedLines.filter((line,index)=>line.length>35&&normalizedLines.indexOf(line)!==index)
  if(duplicateLines.length) issues.push('Phát hiện '+duplicateLines.length+' dòng nội dung dài bị lặp nguyên văn; cần kiểm tra trùng lặp trước khi xuất.')
  if(/\bundefined\b|\bNaN\b|\[object Object\]/i.test(documentText)) issues.push('Phát hiện giá trị kỹ thuật bất thường (undefined/NaN/[object Object]); cần sửa trước khi xuất Word.')

  return {ready:issues.length===0,issues,expertMethod:EXPERT_METHOD.name}
}
