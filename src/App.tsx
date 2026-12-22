import { useMemo, useState } from 'react'
import { LEGAL_SOURCES } from './data/legalSources'
import { BookOpen, FileText, FileUp, Sparkles, ClipboardList, ShieldCheck, Download, RotateCcw, ChevronDown, CheckCircle2, AlertTriangle, Menu, X } from 'lucide-react'

type DocType = 'Kế hoạch' | 'Quyết định' | 'Thông báo' | 'Báo cáo' | 'Biên bản' | 'Phân công nhiệm vụ'
const types: {name:DocType;desc:string}[] = [
  {name:'Kế hoạch',desc:'Xây dựng mục tiêu, nội dung, tiến độ và phân công'},
  {name:'Quyết định',desc:'Thành lập ban, tổ; kiện toàn và phân công'},
  {name:'Thông báo',desc:'Truyền đạt nội dung, lịch và yêu cầu thực hiện'},
  {name:'Báo cáo',desc:'Tổng hợp kết quả, khó khăn và kiến nghị'},
  {name:'Biên bản',desc:'Ghi nhận cuộc họp, ý kiến và kết luận'},
  {name:'Phân công nhiệm vụ',desc:'Giao việc, người phụ trách và thời hạn'},
]
const initialText = 'Căn cứ văn bản chỉ đạo của cấp trên, nhà trường xây dựng kế hoạch triển khai thực hiện phù hợp với điều kiện thực tế.'
export default function App() {
  const [docType,setDocType] = useState<DocType>('Kế hoạch')
  const [scope,setScope] = useState('Nhà trường')
  const [subject,setSubject] = useState('')
  const [source,setSource] = useState(initialText)
  const [legalBases,setLegalBases] = useState('')
  const [notes,setNotes] = useState('')
  const [fileName,setFileName] = useState('')
  const [result,setResult] = useState('')
  const [busy,setBusy] = useState(false)
  const [mobile,setMobile] = useState(false)
  const [notice,setNotice] = useState('')
  const wordCount = useMemo(()=>source.trim().split(/\\s+/).filter(Boolean).length,[source])
  function generate(){
    if(!subject.trim()){setNotice('Vui lòng nhập tên nội dung hoặc nhiệm vụ cần soạn.');return}
    setBusy(true);setNotice('')
    const text = `\n\n\t\t\t\t${docType.toUpperCase()}\n\nVề việc ${subject.trim()}\n\nCĂN CỨ PHÁP LÝ\n${legalBases.trim() || '[CHƯA CÓ CĂN CỨ PHÁP LÝ ĐƯỢC CUNG CẤP – KHÔNG TỰ BỔ SUNG]'}\n\nI. MỤC ĐÍCH, YÊU CẦU\n1. Mục đích\nTổ chức triển khai ${subject.trim()} bảo đảm thiết thực, đúng yêu cầu chỉ đạo và phù hợp điều kiện thực tế của ${scope.toLowerCase()}.\n2. Yêu cầu\nThực hiện nghiêm túc, đúng tiến độ; xác định rõ trách nhiệm của từng bộ phận, cá nhân; thường xuyên kiểm tra, tổng hợp kết quả.\n\nII. NỘI DUNG THỰC HIỆN\n${source.trim()}\n\nIII. TỔ CHỨC THỰC HIỆN\n1. Người đứng đầu ${scope.toLowerCase()} chỉ đạo, theo dõi và kiểm tra việc thực hiện.\n2. Các bộ phận, cá nhân được phân công căn cứ nhiệm vụ để triển khai; báo cáo khó khăn, vướng mắc để xem xét giải quyết.\n3. Thời gian thực hiện: ${notes.trim() || '[CẦN BỔ SUNG THỜI GIAN]'}\n\nNơi nhận: [BỔ SUNG]\nLưu: VT.\n\n[ĐỊA DANH], ngày ...... tháng ...... năm ......\n\nNGƯỜI CÓ THẨM QUYỀN\n(Ký, ghi rõ họ tên)\n\n---\nLƯU Ý KIỂM TRA: Các căn cứ pháp lý nêu trên (nếu có) mới là thông tin do người soạn cung cấp, CHƯA được hệ thống xác minh hiệu lực, nội dung, phạm vi áp dụng hoặc thẩm quyền. Phải đối chiếu văn bản gốc và Cơ sở dữ liệu quốc gia về pháp luật; kiểm tra thẩm quyền ký, số/ký hiệu, ngày tháng, nơi nhận và nhiệm vụ cụ thể trước khi ban hành.`
    setResult(text);setBusy(false);setNotice('Đã tạo bản dự thảo khung. Vui lòng rà soát các mục được đánh dấu trước khi sử dụng.')
  }
  function download(){
    const blob = new Blob([result],{type:'text/plain;charset=utf-8'})
    const url = URL.createObjectURL(blob); const a=document.createElement('a');a.href=url;a.download='Du-thao-van-ban-Hong-AI.txt';a.click();URL.revokeObjectURL(url)
  }
  return <div className="app-shell">
    <aside className={mobile?'sidebar open':'sidebar'}>
      <div className="brand"><div className="brand-mark"><BookOpen size={23}/></div><div><b>HỒNG AI</b><small>VĂN BẢN GIÁO DỤC</small></div>{mobile&&<button className="icon-btn close" onClick={()=>setMobile(false)}><X/></button>}</div>
      <div className="nav-label">KHÔNG GIAN LÀM VIỆC</div>
      <button className="nav-item active"><Sparkles size={18}/> Soạn thảo văn bản</button>
      <button className="nav-item" onClick={()=>setNotice('Thư viện mẫu đang được phát triển.')}><BookOpen size={18}/> Thư viện biểu mẫu</button>
      <button className="nav-item" onClick={()=>setNotice('Chức năng lịch sử sẽ được bổ sung ở phiên bản tiếp theo.')}><FileText size={18}/> Lịch sử soạn thảo</button>
      <div className="side-bottom"><ShieldCheck size={18}/><span><b>Kiểm soát nội dung</b><small>Không tự tạo căn cứ pháp lý</small></span></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="icon-btn hamburger" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">Trang chủ <span>/</span> <b>Soạn thảo văn bản</b></div><div className="top-tag"><span/> BẢN DÙNG THỬ</div></header>
      <div className="content">
        <section className="welcome"><div><div className="eyebrow">TRỢ LÝ HÀNH CHÍNH GIÁO DỤC</div><h1>Biến văn bản chỉ đạo<br/><em>thành kế hoạch hành động.</em></h1><p>Tạo dự thảo kế hoạch, quyết định và văn bản nhà trường theo cấu trúc rõ ràng, có kiểm soát căn cứ và thông tin.</p></div><div className="welcome-art"><div className="art-ring"><FileText size={52}/><Sparkles className="spark" size={23}/></div><span>CHÍNH XÁC · MẠCH LẠC · DỄ KIỂM TRA</span></div></section>
        <div className="section-heading"><div><span className="step">01</span><h2>Chọn loại văn bản</h2></div><small>Chọn mẫu phù hợp với mục đích sử dụng</small></div>
        <div className="type-grid">{types.map(t=><button key={t.name} onClick={()=>setDocType(t.name)} className={'type-card '+(docType===t.name?'selected':'')}><div className="type-icon"><FileText size={19}/></div><div><b>{t.name}</b><small>{t.desc}</small></div>{docType===t.name&&<CheckCircle2 className="selected-check" size={18}/>}</button>)}</div>
        <div className="workspace">
          <section className="panel input-panel"><div className="panel-title"><div><span className="step">02</span><h2>Thông tin đầu vào</h2></div><span className="required">* Bắt buộc</span></div>
            <label>Phạm vi áp dụng</label><div className="select-wrap"><select value={scope} onChange={e=>setScope(e.target.value)}><option>Nhà trường</option><option>Cá nhân</option><option>Tổ chuyên môn</option><option>Thư viện – thiết bị</option><option>Công tác y tế trường học</option></select><ChevronDown size={16}/></div>
            <label>Tên nội dung / nhiệm vụ <i>*</i></label><input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="Ví dụ: Tổ chức các hoạt động hưởng ứng Ngày Sách..." />
            <div className="label-row"><label>Văn bản chỉ đạo / nội dung nguồn</label><small>{wordCount} từ</small></div>
            <textarea value={source} onChange={e=>setSource(e.target.value)} rows={8} placeholder="Dán nội dung công văn, kế hoạch hoặc hướng dẫn của cấp trên vào đây..."/>
            <label>Căn cứ pháp lý đã có (mỗi văn bản một dòng)</label>
            <textarea value={legalBases} onChange={e=>setLegalBases(e.target.value)} rows={5} placeholder="Ví dụ: Nghị định số .../.../NĐ-CP ngày ... của Chính phủ, quy định ...\nChỉ nhập căn cứ đã có nguồn gốc để đối chiếu; không ghi số hiệu phỏng đoán."/>
            <div className="notice"><ShieldCheck size={16}/> Hiện tại ứng dụng chưa kết nối cơ sở dữ liệu pháp luật để xác minh hiệu lực. Không nhập căn cứ thì hệ thống sẽ để trống và cảnh báo, không tự tạo căn cứ.</div>
            <div className="legal-sources">
              <b>Nguồn tra cứu pháp lý chính thống</b>
              <p>Ứng dụng cung cấp liên kết để đối chiếu thủ công; chưa tự động đọc hoặc xác nhận hiệu lực văn bản.</p>
              {LEGAL_SOURCES.map(item=><a key={item.url} href={item.url} target="_blank" rel="noreferrer">
                <span>{item.name}<small>{item.purpose}</small></span><strong>Mở nguồn ↗</strong>
              </a>)}
            </div>
            <label className="upload-label"><FileUp size={18}/> Tải văn bản nguồn <small>PDF, DOCX, TXT (bản thử nghiệm: ghi nhận tên tệp)</small><input type="file" accept=".pdf,.doc,.docx,.txt" onChange={e=>setFileName(e.target.files?.[0]?.name||'')}/></label>
            {fileName&&<div className="file-chip"><FileText size={15}/>{fileName}<button onClick={()=>setFileName('')}>×</button></div>}
            <label>Ghi chú / thời hạn / yêu cầu riêng</label><input value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Ví dụ: hoàn thành trước ngày ..."/>
            <button className="generate" onClick={generate} disabled={busy}><Sparkles size={18}/>{busy?'Đang xử lý...':'Tạo dự thảo văn bản'}</button>
            {notice&&<div className="notice"><AlertTriangle size={16}/>{notice}</div>}
          </section>
          <section className="panel output-panel"><div className="panel-title"><div><span className="step">03</span><h2>Kết quả dự thảo</h2></div><span className="draft-state"><span/> BẢN NHÁP</span></div>
            {result?<><div className="result-toolbar"><span><CheckCircle2 size={16}/> Đã tạo dự thảo</span><button onClick={download}><Download size={16}/> Tải nội dung</button><button onClick={()=>setResult('')}><RotateCcw size={15}/> Làm lại</button></div><pre className="result-text">{result}</pre></>:<div className="empty-result"><div className="empty-icon"><ClipboardList size={34}/></div><b>Bản dự thảo sẽ xuất hiện tại đây</b><p>Chọn loại văn bản, nhập nội dung chỉ đạo và nhấn “Tạo dự thảo văn bản”.</p><div className="empty-check"><CheckCircle2 size={16}/> Có cấu trúc rõ ràng</div><div className="empty-check"><CheckCircle2 size={16}/> Đánh dấu thông tin cần bổ sung</div><div className="empty-check"><CheckCircle2 size={16}/> Nhắc kiểm tra căn cứ và thẩm quyền</div></div>}
            <div className="safety-note"><ShieldCheck size={19}/><div><b>Nguyên tắc an toàn văn bản</b><p>Không tự bịa số hiệu, ngày ban hành, căn cứ pháp lý hoặc người ký. Nội dung còn thiếu sẽ được đánh dấu để người soạn kiểm tra.</p></div></div>
          </section>
        </div>
        <footer>HỒNG AI <span>·</span> Trợ lý văn bản hành chính giáo dục <span>·</span> Công cụ hỗ trợ soạn thảo, không thay thế việc kiểm tra và phê duyệt của người có thẩm quyền.</footer>
      </div>
    </main>
  </div>
}
