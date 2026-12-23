export type ReadinessInput = { docType:string; subject:string; source:string; legalBases:string; scope:string }

export function inspectDocumentReadiness(documentText:string, input:ReadinessInput) {
  const issues:string[]=[]
  if(!documentText.trim()) return {ready:false,issues:['Chưa có nội dung văn bản để kiểm tra.']}
  if(!input.subject.trim()) issues.push('Chưa xác định tên nhiệm vụ/nội dung văn bản.')

  // Mọi ngoặc vuông trong bản dự thảo đều được xem là trường dữ liệu cần điền/xác nhận.
  const bracketFields = documentText.match(/\[[^\]\n]{1,100}\]/g) || []
  const dottedFields = documentText.match(/(?:\.{4,}|…{2,}|…)/g) || []
  const unresolvedCount = bracketFields.length + dottedFields.length
  if(unresolvedCount) issues.push('Còn '+unresolvedCount+' trường dữ liệu chưa hoàn thiện (ví dụ: số văn bản, ngày tháng, danh sách, lịch, người ký hoặc thông tin cần xác nhận).')

  const hasLegalBasis = /CĂN CỨ|CƠ SỞ PHÁP LÝ|Luật số|Nghị định số|Thông tư số|Quyết định số/i.test(documentText)
  if(!input.legalBases.trim() && !hasLegalBasis) issues.push('Chưa có căn cứ pháp lý trong dự thảo; cần đối chiếu văn bản đang có hiệu lực và thẩm quyền áp dụng.')
  if(!input.source.trim() && !['Biên bản','Thông báo'].includes(input.docType) && !hasLegalBasis) {
    issues.push('Chưa có văn bản nguồn hoặc dữ liệu hiện trạng để đối chiếu; cần bổ sung trước khi xác nhận nội dung thực tế.')
  }
  return {ready:issues.length===0,issues}
}
