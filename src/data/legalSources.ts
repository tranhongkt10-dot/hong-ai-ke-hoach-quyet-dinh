export type LegalSource = {
  name: string
  purpose: string
  url: string
  authority: 'primary' | 'official-gazette'
  note: string
}

/**
 * Trusted starting points for human/legal-source verification.
 * These links are NOT an automated legal-status check and must never
 * be treated as proof that an individual document is currently effective.
 */
export const LEGAL_SOURCES: LegalSource[] = [
  {
    name: 'Cơ sở dữ liệu quốc gia về văn bản pháp luật',
    purpose: 'Tra cứu văn bản quy phạm pháp luật Trung ương và địa phương; đối chiếu hiệu lực, văn bản sửa đổi, bổ sung, thay thế.',
    url: 'https://vbpl.vn/',
    authority: 'primary',
    note: 'Đối chiếu đúng văn bản, điều khoản và tình trạng hiệu lực tại thời điểm sử dụng.'
  },
  {
    name: 'Hệ thống văn bản Chính phủ',
    purpose: 'Tra cứu văn bản do Quốc hội, Chính phủ, Thủ tướng và các cơ quan Trung ương ban hành.',
    url: 'https://vanban.chinhphu.vn/',
    authority: 'primary',
    note: 'Ưu tiên mở toàn văn và tài liệu đính kèm từ cơ quan ban hành.'
  },
  {
    name: 'Công báo điện tử',
    purpose: 'Đối chiếu bản đăng Công báo; sử dụng bản PDF Công báo khi cần xác định bản chính thức theo quy định.',
    url: 'https://congbao.chinhphu.vn/',
    authority: 'official-gazette',
    note: 'Kiểm tra số Công báo, ngày đăng và bản PDF tương ứng.'
  }
]
