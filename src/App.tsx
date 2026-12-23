import { useMemo, useState } from 'react'
import { LEGAL_SOURCES } from './data/legalSources'
import { DOCUMENT_PATTERNS, DOCUMENT_LEARNING_RULES } from './data/documentPatterns'
import { extractDocumentText } from './services/documentParser'
import { buildLibraryPlanDraft, LIBRARY_REFERENCES } from './services/domainDrafts'
import { buildStructuredDraft } from './services/structuredDrafts'
import { buildLibraryCollaboratorPlan } from './services/libraryCollaboratorPlan'
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType } from 'docx'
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
const initialText = ''
function withOfficialHeader(draft:string,kind:DocType):string {
  const symbols:Record<DocType,string>={'Kế hoạch':'KH','Quyết định':'QĐ','Thông báo':'TB','Báo cáo':'BC','Biên bản':'BB','Phân công nhiệm vụ':'PC'}
  return `UBND XÃ TRƯỜNG XUÂN\\tCỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
TRƯỜNG TIỂU HỌC LÊ ĐÌNH CHINH\\tĐộc lập - Tự do - Hạnh phúc
Số: ……/${symbols[kind]}-THLĐC\\tTrường Xuân, ngày ...... tháng ...... năm ......

${draft}`
}
export default function App() {
  const [docType,setDocType] = useState<DocType>('Kế hoạch')
  const [scope,setScope] = useState('Nhà trường')
  const [subject,setSubject] = useState('')
  const [source,setSource] = useState(initialText)
  const [legalBases,setLegalBases] = useState('')
  const [notes,setNotes] = useState('')
  const [fileName,setFileName] = useState('')
  const [fileStatus,setFileStatus] = useState('')
  const [result,setResult] = useState('')
  const [busy,setBusy] = useState(false)
  const [mobile,setMobile] = useState(false)
  const [showPatterns,setShowPatterns] = useState(false)
  const [notice,setNotice] = useState('')
  const wordCount = useMemo(()=>source.trim().split(/\s+/).filter(Boolean).length,[source])
  async function handleFile(file?: File){
    if(!file){setFileName('');setFileStatus('');return}
    setFileName(file.name);setFileStatus('Đang đọc nội dung tệp ngay trên trình duyệt...')
    try {
      const extracted = await extractDocumentText(file)
      if(!extracted){setFileStatus('Không trích xuất được văn bản. Tệp có thể là bản scan/ảnh; cần OCR hoặc bản PDF có lớp chữ.');return}
      setSource(extracted)
      setFileStatus('Đã trích xuất nội dung. Hãy kiểm tra lại số hiệu, ngày tháng, bảng biểu và phần chữ ký trong văn bản gốc.')
    } catch (error) {
      setFileStatus(error instanceof Error ? error.message : 'Không đọc được tệp. Vui lòng thử lại bằng PDF, DOCX hoặc TXT.')
    }
  }
  function generate(){
    if(!subject.trim()){setNotice('Vui lòng nhập tên nội dung hoặc nhiệm vụ cần soạn.');return}
    // Nhận diện nghiệp vụ sau khi chuẩn hóa dấu câu/khoảng trắng để tránh rơi về mẫu dự phòng.
    const libraryInput = [subject, scope, source, notes].join(' ').normalize('NFC').replace(/[–—-]/g, ' ').replace(/\s+/g, ' ')
    const collaboratorSignal = libraryInput.includes('cộng tác viên thư viện') || libraryInput.includes('đội cộng tác viên') || libraryInput.includes('cộng tác viên thư viện')
    if(docType === 'Kế hoạch' && collaboratorSignal){
      setBusy(true);setNotice('')
      const draft=buildLibraryCollaboratorPlan(subject.trim(),scope,[source,legalBases].filter(Boolean).join('\n\nCăn cứ pháp lý người soạn cung cấp để đối chiếu:\n'),notes)
      setResult(withOfficialHeader(draft,docType));setBusy(false)
      setNotice('Đã tạo kế hoạch chuyên sâu cho Đội cộng tác viên thư viện: có tiêu chuẩn, nhiệm vụ học sinh, người giám sát, tiến độ tháng, phụ lục phân công và phiếu theo dõi. Cần cập nhật danh sách, lịch và căn cứ thực tế trước khi trình ký.')
      return
    }
    const librarySignal = /thư\\s*viện|thiết\\s*bị|văn\\s*hóa\\s*đọc|hoạt\\s*động\\s*đọc/i.test(libraryInput)
    const isLibraryPlan = docType === 'Kế hoạch' && librarySignal
    if(isLibraryPlan){
      setBusy(true);setNotice('')
      const draft=buildLibraryPlanDraft(subject.trim(),scope,[source,legalBases].filter(Boolean).join('\n\nCăn cứ pháp lý người soạn cung cấp để đối chiếu:\n'),notes)
      setResult(withOfficialHeader(draft,docType));setBusy(false)
      setNotice('Đã tạo bản tham mưu chuyên sâu theo lĩnh vực thư viện – thiết bị, có căn cứ định hướng, nhiệm vụ, tiến độ tháng và phụ lục. Cần xác minh văn bản địa phương và số liệu thực tế trước khi trình ký.')
      return
    }
    setBusy(true);setNotice('')
    const structured = buildStructuredDraft(docType,subject.trim(),scope,source,notes)
    setResult(withOfficialHeader(structured,docType));setBusy(false)
    setNotice('Đã tạo dự thảo theo cấu trúc nghiệp vụ riêng của loại văn bản. Các dữ kiện thực tế, thẩm quyền, căn cứ và thông tin trong ngoặc vuông phải được xác nhận trước khi ban hành.')
    return
    if(!subject.trim()){setNotice('Vui lòng nhập tên nội dung hoặc nhiệm vụ cần soạn.');return}
    setBusy(true);setNotice('')
    const title = subject.trim()
    const bases = legalBases.trim()
      ? legalBases.trim().split('\n').map(x=>x.trim()).filter(Boolean).map(x=>'Căn cứ '+x).join('\n')
      : '[CHƯA CÓ CĂN CỨ PHÁP LÝ – KHÔNG TỰ BỔ SUNG]'
    const common = `\n\nCăn cứ văn bản chỉ đạo / nội dung nguồn do người soạn cung cấp:\n${source.trim() || '[CHƯA CUNG CẤP NỘI DUNG NGUỒN]'}`
    let body = ''
    if(docType==='Kế hoạch'){
      body = `KẾ HOẠCH\nTriển khai ${title}\n\nI. MỤC ĐÍCH, YÊU CẦU\n1. Mục đích\nNêu rõ mục tiêu, kết quả cần đạt và ý nghĩa của nhiệm vụ. [CẦN CỤ THỂ HÓA THEO CHỈ ĐẠO]\n2. Yêu cầu\nXác định yêu cầu về tiến độ, chất lượng, phối hợp và trách nhiệm thực hiện.\n\nII. NỘI DUNG VÀ BIỆN PHÁP THỰC HIỆN\n${source.trim() || '[BỔ SUNG CÁC NỘI DUNG, CHỈ TIÊU VÀ BIỆN PHÁP CỤ THỂ]'}\n\nIII. TIẾN ĐỘ THỰC HIỆN\n${notes.trim() || '[BỔ SUNG MỐC THỜI GIAN, SẢN PHẨM VÀ HẠN HOÀN THÀNH]'}\n\nIV. TỔ CHỨC THỰC HIỆN\n1. Người đứng đầu ${scope.toLowerCase()}: [XÁC ĐỊNH TRÁCH NHIỆM CHỈ ĐẠO].\n2. Bộ phận/cá nhân chủ trì: [GHI RÕ HỌ TÊN, NHIỆM VỤ].\n3. Bộ phận phối hợp: [GHI RÕ ĐƠN VỊ VÀ CƠ CHẾ PHỐI HỢP].\n4. Chế độ thông tin, báo cáo: [BỔ SUNG].`
    } else if(docType==='Quyết định'){
      body = `QUYẾT ĐỊNH\nVề việc ${title}\n\n[CHỨC DANH NGƯỜI CÓ THẨM QUYỀN]\n\nCăn cứ:\n${bases}\n\nTheo đề nghị của [CHỨC DANH/ĐƠN VỊ THAM MƯU],\n\nQUYẾT ĐỊNH:\n\nĐiều 1. [NỘI DUNG QUYẾT ĐỊNH; ĐỐI TƯỢNG, PHẠM VI, THÀNH PHẦN CỤ THỂ].\n\nĐiều 2. [NHIỆM VỤ, QUYỀN HẠN, THỜI HẠN HOẠT ĐỘNG; KINH PHÍ NẾU CÓ].\n\nĐiều 3. [TRÁCH NHIỆM THI HÀNH; THỜI ĐIỂM CÓ HIỆU LỰC].\n\n[CHỨC DANH NGƯỜI KÝ]\n(Ký, ghi rõ họ tên)`
    } else if(docType==='Thông báo'){
      body = `THÔNG BÁO\nVề ${title}\n\nKính gửi: [ĐỐI TƯỢNG NHẬN THÔNG BÁO]\n\n[ĐƠN VỊ BAN HÀNH] thông báo ${title.toLowerCase()} với các nội dung sau:\n1. Nội dung thông báo: ${source.trim() || '[BỔ SUNG NỘI DUNG CỤ THỂ]' }\n2. Thời gian, địa điểm: ${notes.trim() || '[BỔ SUNG]' }\n3. Tổ chức thực hiện: [ĐẦU MỐI LIÊN HỆ, TRÁCH NHIỆM VÀ YÊU CẦU PHỐI HỢP].\n\nĐề nghị [ĐỐI TƯỢNG] biết và thực hiện./.`
    } else if(docType==='Báo cáo'){
      body = `BÁO CÁO\nKết quả ${title}\n\nI. ĐẶC ĐIỂM TÌNH HÌNH\n[THỜI GIAN, PHẠM VI, ĐIỀU KIỆN TRIỂN KHAI].\n\nII. KẾT QUẢ THỰC HIỆN\n${source.trim() || '[BỔ SUNG SỐ LIỆU, MINH CHỨNG, KẾT QUẢ THEO TỪNG NỘI DUNG]'}\n\nIII. ĐÁNH GIÁ\n1. Ưu điểm: [BỔ SUNG MINH CHỨNG].\n2. Tồn tại, hạn chế và nguyên nhân: [BỔ SUNG].\n\nIV. PHƯƠNG HƯỚNG, NHIỆM VỤ\n${notes.trim() || '[BỔ SUNG NHIỆM VỤ VÀ THỜI HẠN TIẾP THEO]'}\n\nV. KIẾN NGHỊ, ĐỀ XUẤT\n[NÊU RÕ CƠ QUAN/ĐƠN VỊ VÀ NỘI DUNG ĐỀ NGHỊ].`
    } else if(docType==='Biên bản'){
      body = `BIÊN BẢN\nVề việc ${title}\n\nThời gian: [GIỜ, PHÚT, NGÀY, THÁNG, NĂM]\nĐịa điểm: [ĐỊA ĐIỂM]\nThành phần tham dự: [HỌ TÊN, CHỨC VỤ; NGƯỜI CHỦ TRÌ; THƯ KÝ].\n\nI. NỘI DUNG CUỘC HỌP\n${source.trim() || '[GHI DIỄN BIẾN, Ý KIẾN PHÁT BIỂU VÀ TÀI LIỆU LIÊN QUAN TRUNG THỰC, ĐẦY ĐỦ]'}\n\nII. KẾT LUẬN / NỘI DUNG THỐNG NHẤT\n${notes.trim() || '[GHI RÕ KẾT LUẬN, Ý KIẾN KHÁC NHAU NẾU CÓ, NGƯỜI THỰC HIỆN VÀ THỜI HẠN]'}\n\nBiên bản kết thúc vào [GIỜ] cùng ngày; đã được đọc lại cho những người tham dự cùng nghe và xác nhận nội dung.\n\nCHỦ TRÌ                                      THƯ KÝ\n(Ký, ghi rõ họ tên)                 (Ký, ghi rõ họ tên)`
    } else {
      body = `PHÂN CÔNG NHIỆM VỤ\nThực hiện ${title}\n\nCăn cứ chỉ đạo/nhiệm vụ:\n${source.trim() || '[BỔ SUNG NỘI DUNG CHỈ ĐẠO]'}\n\n1. Nhiệm vụ được giao: [MÔ TẢ ĐẦU VIỆC VÀ SẢN PHẨM].\n2. Cá nhân/bộ phận chủ trì: [HỌ TÊN, CHỨC VỤ].\n3. Cá nhân/bộ phận phối hợp: [GHI RÕ].\n4. Thời hạn hoàn thành: ${notes.trim() || '[BỔ SUNG NGÀY/THÁNG/NĂM]'}\n5. Chế độ báo cáo, nghiệm thu: [ĐẦU MỐI, HÌNH THỨC, THỜI ĐIỂM].`
    }
    const text = `\n\n${body}\n\nNơi nhận: [BỔ SUNG THEO THỰC TẾ].\nLưu: VT.\n\n[ĐỊA DANH], ngày ...... tháng ...... năm ......\n\n[CHỨC DANH NGƯỜI CÓ THẨM QUYỀN]\n(Ký, ghi rõ họ tên)\n\n================ KIỂM TRA TRƯỚC KHI BAN HÀNH ================\n- Căn cứ pháp lý người soạn nhập (chưa được hệ thống xác minh):\n${bases}\n- Thể thức tham chiếu: Nghị định 30/2020/NĐ-CP đối với văn bản hành chính; cần kiểm tra đúng loại văn bản và quy định chuyên ngành nếu có.\n- Kiểm tra thẩm quyền ban hành/ký, trình tự, đối tượng áp dụng, số liệu, thời hạn, nơi nhận và phụ lục.\n- Mọi nội dung trong [ngoặc vuông] là thông tin còn thiếu hoặc cần người có trách nhiệm xác nhận.\n- Bản dự thảo này không phải xác nhận tính hợp pháp và không thay thế việc thẩm định, phê duyệt của người có thẩm quyền.`
    setResult(text);setBusy(false);setNotice('Đã tạo dự thảo theo cấu trúc riêng của loại văn bản. Các phần trong [ngoặc vuông] cần được bổ sung và kiểm tra.')
  }
  async function downloadWord(){
    const font='Times New Roman'
    const run=(text:string,bold=false,size=14)=>new TextRun({text,bold,font,size:size*2})
    const para=(text:string,opts:any={})=>new Paragraph({children:[run(text,!!opts.bold,opts.size||14)],alignment:opts.alignment||AlignmentType.JUSTIFIED,spacing:{line:360,before:0,after:0},indent:opts.indent===false?undefined:{firstLine:567},...opts.extra})
    const lines=result.replace(/^\s+/, '').split('\n').slice(4)
    const bodyLines=lines.slice(2).filter(line=>!(/^(Trường Xuân|\[ĐỊA DANH\]), ngày/i.test(line.trim())))
    const noBorder={top:{style:BorderStyle.NONE,size:0,color:'FFFFFF'},bottom:{style:BorderStyle.NONE,size:0,color:'FFFFFF'},left:{style:BorderStyle.NONE,size:0,color:'FFFFFF'},right:{style:BorderStyle.NONE,size:0,color:'FFFFFF'},insideHorizontal:{style:BorderStyle.NONE,size:0,color:'FFFFFF'},insideVertical:{style:BorderStyle.NONE,size:0,color:'FFFFFF'}}
    const header=new Table({width:{size:100,type:WidthType.PERCENTAGE},columnWidths:[4500,4500],borders:noBorder,rows:[new TableRow({children:[
      new TableCell({width:{size:4500,type:WidthType.DXA},children:[
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run('UBND XÃ TRƯỜNG XUÂN',true,12)]}),
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run('TRƯỜNG TIỂU HỌC LÊ ĐÌNH CHINH',true,12)]}),
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run('____________',false,11)]})
      ]}),
      new TableCell({width:{size:4500,type:WidthType.DXA},children:[
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run('CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM',true,12)]}),
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run('Độc lập - Tự do - Hạnh phúc',true,13)]}),
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run('________________________',false,10)]})
      ]})
    ]})]})
    const children:any[]=[header,new Paragraph({text:'',spacing:{after:180}})]
    if(lines[0]) children.push(para(lines[0],{bold:true,size:16,alignment:AlignmentType.CENTER,indent:false,extra:{spacing:{line:360,before:0,after:80}}}))
    if(lines[1]) children.push(para(lines[1],{bold:true,size:14,alignment:AlignmentType.CENTER,indent:false,extra:{spacing:{line:360,before:0,after:240}}}))
    for(let i=0;i<bodyLines.length;){
      const line=bodyLines[i]
      const cells=line.split('|').map(x=>x.trim()).filter((x,j,a)=>!(j===0&&x==='')&&!(j===a.length-1&&x===''))
      if(line.includes('|')&&cells.length>=2){
        const rows:string[][]=[]
        while(i<bodyLines.length&&bodyLines[i].includes('|')){
          const row=bodyLines[i].split('|').map(x=>x.trim()).filter((x,j,a)=>!(j===0&&x==='')&&!(j===a.length-1&&x===''))
          if(row.length>=2) rows.push(row)
          i++
        }
        const colCount=Math.max(...rows.map(r=>r.length))
        const colWidths=Array.from({length:colCount},()=>Math.floor(9000/colCount))
        const tableRows=rows.map((row,rowIndex)=>new TableRow({children:Array.from({length:colCount},(_,colIndex)=>new TableCell({
          width:{size:colWidths[colIndex],type:WidthType.DXA},
          children:[para(row[colIndex]||'',{bold:rowIndex===0,indent:false,alignment:AlignmentType.LEFT})]
        }))}))
        const grid={top:{style:BorderStyle.SINGLE,size:4,color:'808080'},bottom:{style:BorderStyle.SINGLE,size:4,color:'808080'},left:{style:BorderStyle.SINGLE,size:4,color:'808080'},right:{style:BorderStyle.SINGLE,size:4,color:'808080'},insideHorizontal:{style:BorderStyle.SINGLE,size:4,color:'808080'},insideVertical:{style:BorderStyle.SINGLE,size:4,color:'808080'}}
        children.push(new Table({width:{size:100,type:WidthType.PERCENTAGE},columnWidths:colWidths,borders:grid,rows:tableRows}))
        continue
      }
      const t=line.trim()
      i++
      if(!t){children.push(new Paragraph({text:'',spacing:{line:360,before:0,after:0}}));continue}
      const isSection=/^(I{1,3}V?\.|V?I{0,3}\.|PHỤ LỤC|DANH MỤC NGUỒN|GHI CHÚ KIỂM SOÁT|HỒ SƠ CẦN XÁC NHẬN)/i.test(t)
      const isDate=/^(Trường Xuân|\[ĐỊA DANH\]), ngày/i.test(t)
      const isSign=/^(HIỆU TRƯỞNG|GIÁM ĐỐC|CHỦ TỊCH|KT\.|TL\.|TM\.)/i.test(t)
      children.push(para(t,{bold:isSection||isSign,size:14,alignment:isDate||isSign?AlignmentType.RIGHT:AlignmentType.JUSTIFIED,indent:!isSection&&!isSign&&!t.startsWith('-')&&!/^\d+\./.test(t)}))
    }
    const doc=new Document({sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1134,bottom:1134,left:1701,right:850,header:567,footer:567}}},children}],styles:{default:{document:{run:{font:'Times New Roman',size:28},paragraph:{spacing:{line:360,before:0,after:0}}}}}})
    const blob=await Packer.toBlob(doc)
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Du-thao-van-ban-Hong-AI.docx';a.click();URL.revokeObjectURL(url)
  }
  function downloadText(){
    const blob = new Blob([result],{type:'text/plain;charset=utf-8'})
    const url = URL.createObjectURL(blob); const a=document.createElement('a');a.href=url;a.download='Du-thao-van-ban-Hong-AI.txt';a.click();URL.revokeObjectURL(url)
  }
  return <div className="app-shell">
    <aside className={mobile?'sidebar open':'sidebar'}>
      <div className="brand"><div className="brand-mark"><BookOpen size={23}/></div><div><b>HỒNG AI</b><small>VĂN BẢN GIÁO DỤC</small></div>{mobile&&<button className="icon-btn close" onClick={()=>setMobile(false)}><X/></button>}</div>
      <div className="nav-label">KHÔNG GIAN LÀM VIỆC</div>
      <button className="nav-item active"><Sparkles size={18}/> Soạn thảo văn bản</button>
      <button className={'nav-item '+(showPatterns?'active':'')} onClick={()=>setShowPatterns(v=>!v)}><BookOpen size={18}/> Thư viện biểu mẫu</button>
      <button className="nav-item" onClick={()=>setNotice('Chức năng lịch sử sẽ được bổ sung ở phiên bản tiếp theo.')}><FileText size={18}/> Lịch sử soạn thảo</button>
      <div className="side-bottom"><ShieldCheck size={18}/><span><b>Kiểm soát nội dung</b><small>Không tự tạo căn cứ pháp lý</small></span></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="icon-btn hamburger" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">Trang chủ <span>/</span> <b>Soạn thảo văn bản</b></div><div className="top-tag"><span/> BẢN DÙNG THỬ</div></header>
      <div className="content">
        <section className="welcome"><div><div className="eyebrow">TRỢ LÝ HÀNH CHÍNH GIÁO DỤC</div><h1>Biến văn bản chỉ đạo<br/><em>thành kế hoạch hành động.</em></h1><p>Tạo dự thảo kế hoạch, quyết định và văn bản nhà trường theo cấu trúc rõ ràng, có kiểm soát căn cứ và thông tin.</p></div><div className="welcome-art"><div className="art-ring"><FileText size={52}/><Sparkles className="spark" size={23}/></div><span>CHÍNH XÁC · MẠCH LẠC · DỄ KIỂM TRA</span></div></section>
        {showPatterns&&<section className="panel" style={{marginBottom:24}}>
          <div className="panel-title"><div><span className="step">MẪU</span><h2>Kho cấu trúc văn bản đã nạp</h2></div><span className="draft-state"><span/> {DOCUMENT_PATTERNS.length} cấu trúc</span></div>
          <p>Trợ lý sử dụng các mẫu này để nhận diện bố cục và tiêu chí chất lượng. Đây là kho tri thức cấu trúc, không phải dữ liệu huấn luyện mô hình AI.</p>
          <div className="type-grid">{DOCUMENT_PATTERNS.map(pattern=><article key={pattern.id} className="type-card" style={{display:'block',textAlign:'left',cursor:'default'}}>
            <b>{pattern.name}</b><small>{pattern.purpose}</small>
            <small><strong>Bố cục:</strong> {pattern.structure.join(' → ')}</small>
            <small><strong>Kiểm soát:</strong> {pattern.requiredChecks.join(' ')}</small>
            {pattern.sampleBasis&&<small><strong>Mẫu tham chiếu:</strong> {pattern.sampleBasis}</small>}
          </article>)}</div>
          <div className="notice"><ShieldCheck size={16}/><span>{DOCUMENT_LEARNING_RULES.join(' • ')}</span></div>
        </section>}\n        <div className="section-heading"><div><span className="step">01</span><h2>Chọn loại văn bản</h2></div><small>Chọn mẫu phù hợp với mục đích sử dụng</small></div>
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
              <p>Nguồn tham khảo hiện được mở để đối chiếu. Hệ thống chưa tự động xác nhận hiệu lực hoặc thẩm quyền của văn bản.</p>
              {LEGAL_SOURCES.map(item=><a key={item.url} href={item.url} target="_blank" rel="noreferrer">
                <span>{item.name}<small>{item.purpose}</small></span><strong>Mở nguồn ↗</strong>
              </a>)}
            </div>
            {/thư viện|thiết bị|văn hóa đọc/i.test(subject)&&<div className="legal-sources"><b>Căn cứ chuyên ngành được nhận diện theo yêu cầu</b><p>Danh mục định hướng tra cứu từ nguồn chính thức. Trợ lý chưa tự động xác nhận hiệu lực từng văn bản; cần đối chiếu văn bản sửa đổi và hướng dẫn địa phương.</p>{LIBRARY_REFERENCES.map(ref=><a key={ref.title} href={ref.url} target="_blank" rel="noreferrer"><span>{ref.title}<small>{ref.issuer} · {ref.relevance}</small></span><strong>Mở nguồn ↗</strong></a>)}</div>}
            <label className="upload-label"><FileUp size={18}/> Tải văn bản nguồn <small>PDF, DOCX, TXT (trích xuất chữ ngay trên thiết bị)</small><input type="file" accept=".pdf,.docx,.txt" onChange={e=>void handleFile(e.target.files?.[0])}/></label>
            {fileName&&<div className="file-chip"><FileText size={15}/>{fileName}<button onClick={()=>handleFile()}>×</button></div>}{fileStatus&&<div className="notice"><FileText size={16}/>{fileStatus}</div>}
            <label>Ghi chú / thời hạn / yêu cầu riêng</label><input value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Ví dụ: hoàn thành trước ngày ..."/>
            <button className="generate" onClick={generate} disabled={busy}><Sparkles size={18}/>{busy?'Đang xử lý...':'Tạo dự thảo văn bản'}</button>
            {notice&&<div className="notice"><AlertTriangle size={16}/>{notice}</div>}
          </section>
          <section className="panel output-panel"><div className="panel-title"><div><span className="step">03</span><h2>Kết quả dự thảo</h2></div><span className="draft-state"><span/> BẢN NHÁP</span></div>
            {result?<><div className="result-toolbar"><span><CheckCircle2 size={16}/> Đã tạo dự thảo</span><button onClick={()=>void downloadWord()}><Download size={16}/> Tải Word (.docx)</button><button onClick={downloadText}>TXT</button><button onClick={()=>setResult('')}><RotateCcw size={15}/> Làm lại</button></div><pre className="result-text">{result}</pre></>:<div className="empty-result"><div className="empty-icon"><ClipboardList size={34}/></div><b>Bản dự thảo sẽ xuất hiện tại đây</b><p>Chọn loại văn bản, nhập nội dung chỉ đạo và nhấn “Tạo dự thảo văn bản”.</p><div className="empty-check"><CheckCircle2 size={16}/> Có cấu trúc rõ ràng</div><div className="empty-check"><CheckCircle2 size={16}/> Đánh dấu thông tin cần bổ sung</div><div className="empty-check"><CheckCircle2 size={16}/> Nhắc kiểm tra căn cứ và thẩm quyền</div></div>}
            <div className="format-note"><b>Thể thức Word mặc định:</b> Quốc hiệu – Tiêu ngữ; cơ quan ban hành: UBND XÃ TRƯỜNG XUÂN / TRƯỜNG TIỂU HỌC LÊ ĐÌNH CHINH; khổ A4; lề trên 2 cm, dưới 2 cm, trái 3 cm, phải 1,5 cm; Times New Roman, cỡ 14; giãn dòng 1,5.</div>
            <div className="safety-note"><ShieldCheck size={19}/><div><b>Nguyên tắc an toàn văn bản</b><p>Không tự bịa số hiệu, ngày ban hành, căn cứ pháp lý hoặc người ký. Nội dung còn thiếu sẽ được đánh dấu để người soạn kiểm tra.</p></div></div>
          </section>
        </div>
        <footer>HỒNG AI <span>·</span> Trợ lý văn bản hành chính giáo dục <span>·</span> Công cụ hỗ trợ soạn thảo, không thay thế việc kiểm tra và phê duyệt của người có thẩm quyền.</footer>
      </div>
    </main>
  </div>
}
