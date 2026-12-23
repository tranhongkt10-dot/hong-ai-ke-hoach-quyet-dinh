import { EXPERT_METHOD } from '../data/expertMethodology'

export type ReadinessInput = { docType:string; subject:string; source:string; legalBases:string; scope:string }

export function inspectDocumentReadiness(documentText:string, input:ReadinessInput) {
  const issues:string[]=[]
  if(!documentText.trim()) return {ready:false,issues:['Chưa có nội dung văn bản để kiểm tra.']}
  if(!input.subject.trim()) issues.push('Chưa xác định tên nhiệm vụ/nội dung văn bản.')

  // Số, ngày ban hành là trường nghiệp vụ được cấp khi văn bản phát hành;
  // không coi dòng thể thức này là lỗi nội dung khiến Word bị khóa.
  const contentForPlaceholderCheck = documentText
    .split('\n')
    .filter(line => !/^\s*Số:\s*/i.test(line) && !/ngày\s*\.{4,}\s*tháng\s*\.{4,}\s*năm\s*\.{4,}/i.test(line))
    .join('\n')
  const bracketFields = contentForPlaceholderCheck.match(/\[[^\]\n]{1,100}\]/g) || []
  const dottedFields = contentForPlaceholderCheck.match(/(?:\.{4,}|…{2,}|…)/g) || []
  const unresolvedCount = bracketFields.length + dottedFields.length
  if(unresolvedCount) issues.push('Còn '+unresolvedCount+' trường dữ liệu chưa hoàn thiện (số văn bản, ngày tháng, danh sách, lịch, người ký hoặc thông tin cần xác nhận).')

  // Chỉ bắt buộc căn cứ có số hiệu cụ thể đối với kế hoạch/quyết định;
  // không khóa thông báo, biên bản hoặc báo cáo nội bộ khi loại việc không cần viện dẫn riêng.
  const requiresLegalBasis = ['Kế hoạch','Quyết định'].includes(input.docType)
  const hasSpecificLegalCitation = /(?:Luật|Bộ luật|Nghị định|Thông tư|Quyết định|Thông tư liên tịch|Nghị quyết|Chỉ thị|Công văn)\s+(?:số\s*)?\d{1,4}\/[A-ZĐ0-9-]+(?:-[A-ZĐ0-9-]+)?/i.test(documentText.slice(0,2500))
  if(requiresLegalBasis && !hasSpecificLegalCitation) issues.push('Chưa có căn cứ pháp lý cụ thể trong phần căn cứ ở đầu dự thảo. Hãy nhập số hiệu văn bản có nguồn kiểm chứng; không lấy số hiệu xuất hiện ngẫu nhiên ở phần tài liệu nguồn làm căn cứ của dự thảo.')
  if(!input.source.trim() && !['Biên bản','Thông báo'].includes(input.docType)) {
    issues.push('Chưa có văn bản nguồn hoặc dữ liệu hiện trạng để đối chiếu; cần bổ sung trước khi xác nhận nội dung thực tế.')
  }

  const text=documentText.toLocaleLowerCase('vi')
  const has=(re:RegExp)=>re.test(text)
  if(input.docType==='Kế hoạch') {
    const required:[string,RegExp][]=[
      ['mục tiêu/kết quả cần đạt',/mục tiêu|kết quả cần đạt/],
      ['nội dung/giải pháp thực hiện',/nội dung.*thực hiện|giải pháp|biện pháp thực hiện/],
      ['tiến độ/thời hạn',/tiến độ|thời hạn|tháng \d|quý \d/],
      ['phân công trách nhiệm',/phân công|trách nhiệm/],
      ['nguồn lực/kinh phí',/nguồn lực|kinh phí|điều kiện bảo đảm/],
      ['kiểm tra/đánh giá',/kiểm tra|đánh giá|theo dõi/]
    ]
    const absent=required.filter(([,re])=>!re.test(text)).map(([label])=>label)
    if(absent.length) issues.push('Kế hoạch còn thiếu thành phần cốt lõi: '+absent.join('; ')+'.')
    if(!has(/sản phẩm|minh chứng|đầu ra/)) issues.push('Chưa xác định sản phẩm đầu ra/minh chứng để nghiệm thu kết quả.')
    if(!has(/rủi ro|phương án dự phòng|xử lý vướng mắc/)) issues.push('Chưa thể hiện quản trị rủi ro hoặc phương án xử lý khi triển khai.')
    if(!has(/số liệu nền|hiện trạng|khảo sát|kiểm kê/)) issues.push('Chưa thể hiện dữ liệu nền/hiện trạng làm cơ sở xác lập chỉ tiêu.')
    const monthlyRows = (documentText.match(/^\|\s*Tháng\s*(?:8|9|10|11|12|1|2|3|4|5|6|7)(?:\/20\d{2})?\s*\|/gim) || []).length
    const hasMonthlyTable = /\|\s*Thời gian\s*\|/i.test(documentText) && /\|\s*Nhiệm vụ cụ thể/i.test(documentText) && /\|\s*Chủ trì/i.test(documentText) && /\|\s*Sản phẩm/i.test(documentText)
    if(!hasMonthlyTable || monthlyRows < 12) issues.push('Bảng tiến độ cuối kế hoạch chưa đạt yêu cầu: phải có đủ 12 dòng riêng biệt từ tháng 8 đến tháng 7 (không gộp tháng 6–7), nhiệm vụ cụ thể gắn với nội dung kế hoạch, chủ trì/phối hợp và sản phẩm/minh chứng.')
    if(!/BẢNG MA TRẬN TỔ CHỨC THỰC HIỆN/i.test(documentText)) issues.push('Chưa có ma trận triển khai nhiệm vụ; cần thể hiện rõ nhóm việc, nội dung, đầu mối chủ trì, phối hợp và sản phẩm/tiêu chí hoàn thành.')
    if(!/kiểm soát rủi ro|rủi ro/i.test(documentText) || !/phương án|xử lý/i.test(documentText)) issues.push('Chưa thể hiện đầy đủ cách nhận diện và xử lý rủi ro trong quá trình thực hiện.')

  }
  if(input.docType==='Quyết định') {
    const checks:[string,RegExp][]=[
      ['căn cứ và thẩm quyền',/căn cứ|theo đề nghị/],
      ['phần QUYẾT ĐỊNH',/quyết định:/],
      ['Điều 1',/điều 1/],
      ['Điều 2',/điều 2/],
      ['Điều 3 hoặc điều khoản thi hành',/điều 3|hiệu lực thi hành|trách nhiệm thi hành/],
      ['nơi nhận và chức danh ký',/nơi nhận|hiệu trưởng|chủ tịch|giám đốc|người ký/]
    ]
    const absent=checks.filter(([,re])=>!re.test(text)).map(([label])=>label)
    if(absent.length) issues.push('Quyết định còn thiếu thành phần cần rà soát: '+absent.join('; ')+'.')
    if(!has(/thẩm quyền|theo quy định|được giao/)) issues.push('Chưa thể hiện căn cứ xác định thẩm quyền ban hành; phải kiểm tra trước khi ký.')
  }

  if(input.docType==='Báo cáo' && !has(/số liệu|kết quả|hạn chế|nguyên nhân/)) issues.push('Báo cáo cần có số liệu/kết quả, hạn chế và nguyên nhân để bảo đảm tính phân tích.')
  if(input.docType==='Biên bản' && !has(/thời gian|địa điểm|thành phần|kết luận|chữ ký/)) issues.push('Biên bản cần đối chiếu thời gian, địa điểm, thành phần, kết luận và chữ ký thực tế.')

  // Nhận diện rủi ro nội dung phổ biến: mục tiêu không có thước đo và nhiệm vụ không có đầu mối.
  if(input.docType==='Kế hoạch' && has(/chỉ tiêu/) && !has(/tỷ lệ|số lượng|mức độ|đạt ít nhất|đạt tối thiểu|theo số liệu/)) {
    issues.push('Có nêu chỉ tiêu nhưng chưa thấy cách lượng hóa/đo lường; cần bổ sung cách tính và nguồn dữ liệu hoặc bỏ chỉ tiêu không có căn cứ.')
  }
  return {ready:issues.length===0,issues,expertMethod:EXPERT_METHOD.name}
}
