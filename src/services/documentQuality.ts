export type ReadinessInput = { docType:string; subject:string; source:string; legalBases:string; scope:string }

export function inspectDocumentReadiness(documentText:string, input:ReadinessInput) {
  const issues:string[]=[]
  if(!documentText.trim()) return {ready:false,issues:['Chưa có nội dung văn bản để kiểm tra.']}
  if(!input.subject.trim()) issues.push('Chưa xác định tên nhiệm vụ/nội dung văn bản.')
  const unresolved = [/\[CẦN XÁC NHẬN:[^\]]+\]/gi,/\[BỔ SUNG\]/gi,/\[(?:CHỨC DANH|CƠ QUAN|ĐƠN VỊ|LỚP|ĐIỂM TRƯỜNG|NHÓM|NGÀY|LỊCH|GIỜ|ĐỊA ĐIỂM|NHÂN SỰ|HỌ TÊN)[^\]]*\]/gi,/\.{4,}/g]
  const unresolvedCount=unresolved.reduce((sum,re)=>sum+(documentText.match(re)||[]).length,0)
  if(unresolvedCount) issues.push('Còn '+unresolvedCount+' vị trí để trống/chờ xác nhận (số văn bản, ngày tháng, người ký, danh sách, thời hạn hoặc dữ liệu khác).')
  if(!input.source.trim() && input.docType!=='Biên bản' && input.docType!=='Thông báo') issues.push('Chưa có văn bản nguồn hoặc dữ liệu hiện trạng; kết quả chưa thể xác nhận là kết quả thực tế.')
  if(!input.legalBases.trim()) issues.push('Chưa cung cấp căn cứ pháp lý cụ thể; cần đối chiếu văn bản đang có hiệu lực và thẩm quyền áp dụng.')
  if(/TÀI LIỆU NGUỒN TÍCH HỢP[\s\S]*?\[Chưa có tài liệu nguồn/i.test(documentText)) issues.push('Phần nguồn đầu vào hiện chưa có tài liệu để đối chiếu.')
  if(/chưa tự động xác nhận|cần xác minh|không tự đặt|không tự tạo/i.test(documentText)) issues.push('Có nội dung cảnh báo cần được người có trách nhiệm xác minh trước khi ban hành.')
  return {ready:issues.length===0,issues}
}