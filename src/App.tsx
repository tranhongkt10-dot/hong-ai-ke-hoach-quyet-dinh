import { useMemo, useState } from 'react'
import { LEGAL_SOURCES } from './data/legalSources'
import { DOCUMENT_PATTERNS, DOCUMENT_LEARNING_RULES } from './data/documentPatterns'
import { extractDocumentText } from './services/documentParser'
import { buildLibraryPlanDraft, LIBRARY_REFERENCES } from './services/domainDrafts'
import { buildStructuredDraft } from './services/structuredDrafts'
import { buildLibraryCollaboratorPlan } from './services/libraryCollaboratorPlan'
import { inspectDocumentReadiness } from './services/documentQuality'
import { requestAIDraft, type AIDiagram, type AIImageReference } from './services/aiDraftClient'
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType } from 'docx'
import { BookOpen, FileText, FileUp, Sparkles, ClipboardList, ShieldCheck, Download, RotateCcw, ChevronDown, CheckCircle2, AlertTriangle, Menu, X } from 'lucide-react'

type DocType = 'Kế hoạch' | 'Phương án' | 'Biểu mẫu chuyên ngành' | 'Quyết định' | 'Thông báo' | 'Báo cáo' | 'Biên bản' | 'Phân công nhiệm vụ'
const types: {name:DocType;desc:string}[] = [
  {name:'Kế hoạch',desc:'Xây dựng mục tiêu, nội dung, tiến độ và phân công'},
  {name:'Phương án',desc:'Tổ chức xử lý, ứng phó, phối hợp và sơ đồ minh họa khi cần'},
  {name:'Biểu mẫu chuyên ngành',desc:'Lập PC01 và các biểu mẫu pháp định theo đúng phiên bản hiện hành'},
  {name:'Quyết định',desc:'Thành lập ban, tổ; kiện toàn và phân công'},
  {name:'Thông báo',desc:'Truyền đạt nội dung, lịch và yêu cầu thực hiện'},
  {name:'Báo cáo',desc:'Tổng hợp kết quả, khó khăn và kiến nghị'},
  {name:'Biên bản',desc:'Ghi nhận cuộc họp, ý kiến và kết luận'},
  {name:'Phân công nhiệm vụ',desc:'Giao việc, người phụ trách và thời hạn'},
]
const initialText = ''
const FALLBACK_ACTION_PLAN_DIAGRAM:AIDiagram = {
  title:'Sơ đồ quy trình khung của phương án – cần hiệu chỉnh theo tình huống thực tế',
  type:'flow',
  purpose:'Minh họa trình tự điều phối tổng quát; không thay thế quy trình chuyên ngành hoặc sơ đồ mặt bằng đã khảo sát.',
  nodes:[
    {id:'p1',label:'Tiếp nhận / phát hiện',detail:'Ghi nhận thông tin, báo đầu mối',x:140,y:180,shape:'ellipse'},
    {id:'p2',label:'Đánh giá tình huống',detail:'Xác minh, phân loại mức độ',x:380,y:180,shape:'diamond'},
    {id:'p3',label:'Kích hoạt phương án',detail:'Người có thẩm quyền quyết định',x:620,y:180},
    {id:'p4',label:'Tổ chức xử lý',detail:'Triển khai nhiệm vụ theo phân công',x:860,y:180},
    {id:'p5',label:'Phối hợp / điều chỉnh',detail:'Báo cáo và đề nghị hỗ trợ khi cần',x:620,y:390},
    {id:'p6',label:'Kết thúc / đánh giá',detail:'Kiểm tra, khắc phục, báo cáo, lưu hồ sơ',x:300,y:390,shape:'ellipse'}
  ],
  edges:[
    {from:'p1',to:'p2'},
    {from:'p2',to:'p3',label:'đủ điều kiện'},
    {from:'p3',to:'p4'},
    {from:'p4',to:'p5',label:'phát sinh / cần phối hợp'},
    {from:'p5',to:'p6',label:'đủ điều kiện kết thúc'},
    {from:'p2',to:'p1',label:'cần xác minh thêm'}
  ],
  warning:'SƠ ĐỒ KHUNG THAM KHẢO. Phải thay bằng quy trình, vai trò, điều kiện kích hoạt và tuyến báo cáo đã được xác nhận. Không dùng thay sơ đồ hiện trường/PCCC.'
}

function splitMarkdownTableRow(line:string):string[] {
  return line.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(cell=>cell.trim())
}
function isMarkdownTableSeparator(line:string):boolean {
  const cells=splitMarkdownTableRow(line)
  return cells.length>=2 && cells.every(cell=>/^:?-{3,}:?$/.test(cell))
}
function renderDocumentPreview(text:string) {
  const lines=text.replace(/^\s+/, '').split('\n')
  const output:any[]=[]
  for(let i=0;i<lines.length;){
    const line=lines[i]
    if(line.includes('|') && splitMarkdownTableRow(line).length>=2 && !isMarkdownTableSeparator(line)){
      const rows:string[][]=[]
      while(i<lines.length && lines[i].includes('|')){
        if(!isMarkdownTableSeparator(lines[i])){
          const row=splitMarkdownTableRow(lines[i])
          if(row.length>=2) rows.push(row)
        }
        i++
      }
      const columns=Math.max(0,...rows.map(row=>row.length))
      output.push(<div className="preview-table-wrap" key={`table-${i}`}><table className="preview-table"><tbody>{rows.map((row,r)=><tr key={r}>{Array.from({length:columns},(_,c)=>r===0
        ? <th key={c}>{row[c]||''}</th>
        : <td key={c}>{row[c]||''}</td>)}</tr>)}</tbody></table></div>)
      continue
    }
    const trimmed=line.trim()
    if(!trimmed){output.push(<div className="preview-spacer" key={`space-${i}`}/>);i++;continue}
    if(/^\s*---+\s*$/.test(trimmed)){output.push(<hr key={`hr-${i}`}/>);i++;continue}
    const heading=/^(I{1,3}V?\.|V?I{0,3}\.|PHỤ LỤC|BẢNG MA TRẬN|NƠI NHẬN)/i.test(trimmed)
    output.push(heading?<h3 key={i}>{trimmed}</h3>:<p key={i}>{trimmed}</p>)
    i++
  }
  return <>{output}</>
}
function withOfficialHeader(draft:string,kind:DocType,issuerType:'UBND cấp xã'|'Nhà trường'):string {
  if(kind==='Biểu mẫu chuyên ngành') return draft
  const symbols:Record<DocType,string>={'Kế hoạch':'KH','Phương án':'PA','Biểu mẫu chuyên ngành':'BM','Quyết định':'QĐ','Thông báo':'TB','Báo cáo':'BC','Biên bản':'BB','Phân công nhiệm vụ':'PC'}
  const isSchool=issuerType==='Nhà trường'
  const issuerLine=isSchool?'TRƯỜNG TIỂU HỌC LÊ ĐÌNH CHINH':''
  const code=isSchool?'THLĐC':'UBND'
  return `${isSchool?'UBND XÃ TRƯỜNG XUÂN':'ỦY BAN NHÂN DÂN XÃ TRƯỜNG XUÂN'}\tCỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
${issuerLine}\tĐộc lập - Tự do - Hạnh phúc
Số: ……/${symbols[kind]}-${code}\tTrường Xuân, ngày ...... tháng ...... năm ......

${draft}`
}

function fileAsDataUrl(file:File):Promise<string>{
  return new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>typeof reader.result==='string'?resolve(reader.result):reject(new Error('Không đọc được ảnh.'))
    reader.onerror=()=>reject(new Error('Không đọc được ảnh.'))
    reader.readAsDataURL(file)
  })
}

const CAMPUS_SLOTS=[
 {id:'NW',label:'TÂY BẮC',row:0,col:0},{id:'N',label:'BẮC',row:0,col:1},{id:'NE',label:'ĐÔNG BẮC',row:0,col:2},
 {id:'W',label:'TÂY',row:1,col:0},{id:'C',label:'TRUNG TÂM',row:1,col:1},{id:'E',label:'ĐÔNG',row:1,col:2},
 {id:'SW',label:'TÂY NAM',row:2,col:0},{id:'S',label:'NAM',row:2,col:1},{id:'SE',label:'ĐÔNG NAM',row:2,col:2}
] as const
async function composeCampusMosaic(photos:Record<string,string>):Promise<string>{
 const tileW=640,tileH=480,canvas=document.createElement('canvas');canvas.width=tileW*3;canvas.height=tileH*3
 const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Trình duyệt không hỗ trợ ghép ảnh.')
 ctx.fillStyle='#f3f6f8';ctx.fillRect(0,0,canvas.width,canvas.height)
 for(const slot of CAMPUS_SLOTS){const x=slot.col*tileW,y=slot.row*tileH;ctx.fillStyle='#e8eef3';ctx.fillRect(x+3,y+3,tileW-6,tileH-6)
  ctx.strokeStyle='#9aabba';ctx.setLineDash([10,8]);ctx.strokeRect(x+8,y+8,tileW-16,tileH-16);ctx.setLineDash([])
  ctx.fillStyle='#183b56';ctx.font='bold 26px Arial';ctx.fillText(slot.label,x+24,y+42)
  if(photos[slot.id]){const img=new Image();img.src=photos[slot.id];await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject(new Error('Không ghép được ảnh vị trí '+slot.label+'.'))});const pad=20,scale=Math.min((tileW-pad*2)/img.width,(tileH-74)/img.height),w=img.width*scale,h=img.height*scale;ctx.drawImage(img,x+(tileW-w)/2,y+58+(tileH-74-h)/2,w,h)}else{ctx.fillStyle='#708397';ctx.font='22px Arial';ctx.fillText('Chưa có ảnh',x+24,y+tileH/2)}
 }
 return canvas.toDataURL('image/jpeg',0.88)
}

function DiagramVector({diagram}:{diagram:AIDiagram}){
  const nodes=diagram.nodes.map((n,i)=>({...n,x:Math.max(100,Math.min(900,n.x??(150+(i%4)*230))),y:Math.max(90,Math.min(520,n.y??(180+Math.floor(i/4)*170)))}))
  const byId=new Map(nodes.map(n=>[n.id,n]))
  return <svg className="diagram-vector" viewBox="0 0 1000 620" role="img" aria-label={diagram.title}>
    <defs><marker id="diagram-arrowhead" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><path d="M0,0 L10,4 L0,8 z" fill="#557b98"/></marker></defs>
    {diagram.edges.map((edge,i)=>{const a=byId.get(edge.from),b=byId.get(edge.to);if(!a||!b)return null;return <g key={i}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#557b98" strokeWidth="3" markerEnd="url(#diagram-arrowhead)"/>{edge.label&&<text x={(a.x+b.x)/2} y={(a.y+b.y)/2-10} className="diagram-edge-label">{edge.label}</text>}</g>})}
    {nodes.map(node=><g key={node.id}>{node.shape==='ellipse'?<ellipse cx={node.x} cy={node.y} rx="88" ry="43" fill="#eef7fc" stroke="#5d8eae" strokeWidth="2"/>:node.shape==='diamond'?<polygon points={`${node.x},${node.y-54} ${node.x+105},${node.y} ${node.x},${node.y+54} ${node.x-105},${node.y}`} fill="#fff7e8" stroke="#c28c35" strokeWidth="2"/>:<rect x={node.x-95} y={node.y-43} width="190" height="86" rx="12" fill="#eef7fc" stroke="#5d8eae" strokeWidth="2"/>}<text x={node.x} y={node.y-3} textAnchor="middle" className="diagram-node-label">{node.label.length>24?node.label.slice(0,24)+'…':node.label}</text>{node.detail&&<text x={node.x} y={node.y+18} textAnchor="middle" className="diagram-node-detail">{node.detail.slice(0,30)}</text>}</g>)}
  </svg>
}
export default function App() {
  const [docType,setDocType] = useState<DocType>('Kế hoạch')
  const [issuerType,setIssuerType] = useState<'UBND cấp xã'|'Nhà trường'>('Nhà trường')
  const [scope,setScope] = useState('Nhà trường')
  const [subject,setSubject] = useState('')
  const [source,setSource] = useState(initialText)
  const [legalBases,setLegalBases] = useState('')
  const [legalReviewConfirmed,setLegalReviewConfirmed] = useState(false)
  const [notes,setNotes] = useState('')
  const [fileName,setFileName] = useState('')
  const [fileStatus,setFileStatus] = useState('')
  const [result,setResult] = useState('')
  const [diagrams,setDiagrams] = useState<AIDiagram[]>([])
  const [referenceImages,setReferenceImages] = useState<AIImageReference[]>([])
  const [campusPhotos,setCampusPhotos] = useState<Record<string,string>>({})
  const [campusSurvey,setCampusSurvey] = useState('')
  const [busy,setBusy] = useState(false)
  const [mobile,setMobile] = useState(false)
  const [showPatterns,setShowPatterns] = useState(false)
  const [notice,setNotice] = useState('')
  const wordCount = useMemo(()=>source.trim().split(/\s+/).filter(Boolean).length,[source])
  const quality = useMemo(()=>inspectDocumentReadiness(result,{docType,subject,source,legalBases,scope,legalReviewConfirmed}),[result,docType,subject,source,legalBases,scope,legalReviewConfirmed])
  const showDiagramInputs=docType==='Phương án'||/sơ đồ|bản vẽ/i.test(subject+' '+notes)
  const showCampusInputs=docType==='Phương án'&&/mặt bằng|khuôn viên|trường|PCCC|phòng cháy|thoát nạn|cơ sở/i.test(subject+' '+notes)
  async function handleFiles(files: FileList | null){
    if(!files?.length) return
    const selected=Array.from(files)
    setFileStatus('Đang đọc và tổng hợp '+selected.length+' tệp nguồn...')
    try {
      const extracted=await Promise.all(selected.map(async file=>({name:file.name,text:await extractDocumentText(file)})))
      const usable=extracted.filter(item=>item.text?.trim())
      const failed=extracted.filter(item=>!item.text?.trim()).map(item=>item.name)
      if(usable.length){
        const combined=usable.map(item=>'===== TÀI LIỆU NGUỒN: '+item.name+' =====\n'+item.text).join('\n\n')
        setSource(prev=>[prev.trim(),combined].filter(Boolean).join('\n\n'));setLegalReviewConfirmed(false)
        setFileName(prev=>[prev,usable.map(item=>item.name).join(', ')].filter(Boolean).join(', '))
      }
      setFileStatus((usable.length?'Đã đọc '+usable.length+' tệp và ghép nội dung vào hồ sơ đầu vào. ':'')+(failed.length?'Không trích xuất được: '+failed.join(', ')+'. Có thể là bản scan/ảnh; cần bản PDF có lớp chữ hoặc OCR.':'Hãy kiểm tra lại số hiệu, ngày tháng, bảng biểu và chữ ký trong từng văn bản gốc.'))
    } catch(error) {
      setFileStatus(error instanceof Error?error.message:'Không đọc được các tệp đã chọn. Vui lòng thử lại.')
    }
  }
  async function handleFile(file?: File){
    if(!file){setFileName('');setFileStatus('');return}
    setFileName(file.name);setFileStatus('Đang đọc nội dung tệp ngay trên trình duyệt...')
    try {
      const extracted = await extractDocumentText(file)
      if(!extracted){setFileStatus('Không trích xuất được văn bản. Tệp có thể là bản scan/ảnh; cần OCR hoặc bản PDF có lớp chữ.');return}
      setSource(extracted);setLegalReviewConfirmed(false)
      setFileStatus('Đã trích xuất nội dung. Hãy kiểm tra lại số hiệu, ngày tháng, bảng biểu và phần chữ ký trong văn bản gốc.')
    } catch (error) {
      setFileStatus(error instanceof Error ? error.message : 'Không đọc được tệp. Vui lòng thử lại bằng PDF, DOCX hoặc TXT.')
    }
  }
  async function generate(){
    if(!subject.trim()){setNotice('Vui lòng nhập tên nội dung hoặc nhiệm vụ cần soạn.');return}
    const normalizedSubject=subject.trim().normalize('NFC').toLocaleLowerCase('vi').replace(/[–—-]/g,' ').replace(/\s+/g,' ').replace(/[.!:;]+$/,'')
    const aiEndpoint=String((import.meta as any).env?.VITE_AI_API_URL||'').trim()
    if(aiEndpoint){
      setBusy(true);setNotice('HỒNG AI đang phân tích yêu cầu, tài liệu nguồn, căn cứ và cấu trúc văn bản...')
      try{
        const campusImage=showCampusInputs&&Object.keys(campusPhotos).length?await composeCampusMosaic(campusPhotos):''
        const images:AIImageReference[]=showDiagramInputs?(campusImage?[...referenceImages.slice(0,3),{name:'Ảnh ghép khuôn viên theo lưới phương hướng 3x3 (Bắc ở trên, Đông bên phải)',mimeType:'image/jpeg',dataUrl:campusImage}]:referenceImages):[]
        const ai=await requestAIDraft({
          endpoint:aiEndpoint,docType,issuer:issuerType,scope,subject:subject.trim(),
          source,legalBases,notes:notes+(showCampusInputs&&campusSurvey?'\n\nDỮ LIỆU KHẢO SÁT KHUÔN VIÊN DO NGƯỜI DÙNG CUNG CẤP (cần ghi nguồn/xác minh):\n'+campusSurvey:'')+(campusImage?'\n\nẢNH KHUÔN VIÊN ĐÍNH KÈM LÀ ẢNH GHÉP LƯỚI 3x3: Bắc ở hàng trên, Nam ở hàng dưới, Tây bên trái, Đông bên phải. Mỗi ô mang nhãn vị trí; ô trống là chưa có ảnh, không được suy đoán công trình ở đó. Đây là ghép bố cục theo vùng, KHÔNG phải ảnh panorama đã căn chỉnh phối cảnh. Hãy giữ đúng quan hệ vị trí, nêu vùng chưa rõ và yêu cầu xác minh thực địa.':''),extractedFiles:'',images
        })
        const generatedDiagrams=showDiagramInputs?(ai.diagrams||[]).filter(d=>d.title&&Array.isArray(d.nodes)&&d.nodes.length>0):[]
        const validDiagrams=generatedDiagrams.length?generatedDiagrams:(docType==='Phương án'?[FALLBACK_ACTION_PLAN_DIAGRAM]:[])
        setDiagrams(validDiagrams)
        const diagramAppendix=validDiagrams.length?'\n\nPHỤ LỤC: SƠ ĐỒ MINH HỌA\n'+validDiagrams.map(d=>'\n'+d.title+'\n'+d.nodes.map((n,i)=>n.label+(i<d.nodes.length-1?'  →  ':'')).join('')+(d.warning?'\nLưu ý: '+d.warning:'')).join('\n') : ''
        setResult(withOfficialHeader(ai.document+diagramAppendix,docType,issuerType))
        const alerts=[
          ai.analysis?('Phân tích: '+ai.analysis):'',
          ...(ai.missing_information||[]).map(x=>'Cần bổ sung: '+x),
          ...(ai.legal_checks||[]).filter(x=>x.status!=='đã có nguồn').map(x=>'Pháp lý cần xác minh: '+x.issue),
          ...(ai.risks||[]).map(x=>'Rủi ro: '+x)
        ].filter(Boolean)
        setNotice('Đã nhận dự thảo từ mô hình AI. Đây chưa phải xác nhận pháp lý hoặc phê duyệt ban hành. '+alerts.join(' • '))
      }catch(error){
        setNotice('Không gọi được AI: '+(error instanceof Error?error.message:'Lỗi không xác định')+'. Hệ thống chuyển sang mẫu nghiệp vụ dự phòng; bản này không phải kết quả do AI tạo.')
        setDiagrams(docType==='Phương án'?[FALLBACK_ACTION_PLAN_DIAGRAM]:[])
        const structured=buildStructuredDraft(docType,subject.trim(),scope,[source,legalBases].filter(Boolean).join('\n\nCăn cứ pháp lý do người soạn cung cấp để đối chiếu:\n'),notes)
        setResult(withOfficialHeader(structured,docType,issuerType))
      }finally{setBusy(false)}
      return
    }
    const isOverlyBroadSchoolPlan=docType==='Kế hoạch' &&
      /^(triển khai\s+)?(kế hoạch\s+)?(nhà trường|toàn trường|kế hoạch chung|nhiệm vụ năm học)$/i.test(normalizedSubject) &&
      !source.trim()
    // Không chặn người dùng chỉ vì mới có tên nhiệm vụ. Tạo bản tham mưu sơ bộ,
    // giữ rõ giả định và các dữ liệu phải xác nhận; tuyệt đối không tự điền số liệu/căn cứ.
    if(isOverlyBroadSchoolPlan){
      setNotice('Đang tạo khung tham mưu sơ bộ từ tên nhiệm vụ. Các mục tiêu, chỉ tiêu, căn cứ, thời hạn và phân công chưa có dữ liệu sẽ được đánh dấu để xác nhận; bạn có thể bổ sung văn bản chỉ đạo để hoàn thiện bản trình ký.')
    }
    // Nhận diện nghiệp vụ sau khi chuẩn hóa dấu câu/khoảng trắng để tránh rơi về mẫu dự phòng.
    const libraryInput = [subject, scope, source, notes].join(' ').normalize('NFC').replace(/[–—-]/g, ' ').replace(/\s+/g, ' ')
    const collaboratorSignal = libraryInput.includes('cộng tác viên thư viện') || libraryInput.includes('đội cộng tác viên') || libraryInput.includes('cộng tác viên thư viện')
    if(docType === 'Kế hoạch' && collaboratorSignal){
      setBusy(true);setNotice('')
      const draft=buildLibraryCollaboratorPlan(subject.trim(),scope,[source,legalBases].filter(Boolean).join('\n\nCăn cứ pháp lý người soạn cung cấp để đối chiếu:\n'),notes)
      setResult(withOfficialHeader(draft,docType,issuerType));setBusy(false)
      setNotice('Đã tạo kế hoạch chuyên sâu cho Đội cộng tác viên thư viện: có tiêu chuẩn, nhiệm vụ học sinh, người giám sát, tiến độ tháng, phụ lục phân công và phiếu theo dõi. Cần cập nhật danh sách, lịch và căn cứ thực tế trước khi trình ký.')
      return
    }
    const librarySignal = /thư\s*viện|thiết\s*bị|văn\s*hóa\s*đọc|hoạt\s*động\s*đọc/i.test(libraryInput)
    const isLibraryPlan = docType === 'Kế hoạch' && librarySignal
    if(isLibraryPlan){
      setBusy(true);setNotice('')
      const draft=buildLibraryPlanDraft(subject.trim(),scope,[source,legalBases].filter(Boolean).join('\n\nCăn cứ pháp lý người soạn cung cấp để đối chiếu:\n'),notes)
      setResult(withOfficialHeader(draft,docType,issuerType));setBusy(false)
      setNotice('Đã tạo bản tham mưu chuyên sâu theo lĩnh vực thư viện – thiết bị, có căn cứ định hướng, nhiệm vụ, tiến độ tháng và phụ lục. Cần xác minh văn bản địa phương và số liệu thực tế trước khi trình ký.')
      return
    }
    setBusy(true);setNotice('')
    const structured = buildStructuredDraft(docType,subject.trim(),scope,[source,legalBases].filter(Boolean).join('\n\nCăn cứ pháp lý do người soạn cung cấp để đối chiếu:\n'),notes)
    setDiagrams(docType==='Phương án'?[FALLBACK_ACTION_PLAN_DIAGRAM]:[])
    setResult(withOfficialHeader(structured,docType,issuerType));setBusy(false)
    setNotice(isOverlyBroadSchoolPlan
      ? 'Đã tạo khung kế hoạch tham mưu sơ bộ từ tên nhiệm vụ. Hãy bổ sung văn bản chỉ đạo, mục tiêu/chỉ tiêu, mốc thời gian và dữ liệu thực tế để hoàn thiện. Hệ thống không tự bịa căn cứ pháp lý, số liệu, người phụ trách hoặc thẩm quyền.'
      : 'Đã tạo dự thảo theo cấu trúc nghiệp vụ riêng. Cần bổ sung dữ liệu thực tế, phân công, thời hạn, căn cứ và thẩm quyền; chỉ xác nhận hoàn tất sau khi đã đối chiếu hồ sơ gốc.')
    return

  }
  async function downloadWord(){
    if(!result.trim()) return
    const font='Times New Roman'
    const run=(text:string,bold=false,size=14)=>new TextRun({text,bold,font,size:size*2})
    const para=(text:string,opts:any={})=>new Paragraph({children:[run(text,!!opts.bold,opts.size||14)],alignment:opts.alignment||AlignmentType.JUSTIFIED,spacing:{line:360,before:0,after:0},indent:opts.indent===false?undefined:{firstLine:567},...opts.extra})
    const lines=result.replace(/^\s+/, '').split('\n').slice(4)
    const bodyLines=lines.slice(2).filter(line=>!(/^(Trường Xuân|\[ĐỊA DANH\]), ngày/i.test(line.trim())))
    const noBorder={top:{style:BorderStyle.NONE,size:0,color:'FFFFFF'},bottom:{style:BorderStyle.NONE,size:0,color:'FFFFFF'},left:{style:BorderStyle.NONE,size:0,color:'FFFFFF'},right:{style:BorderStyle.NONE,size:0,color:'FFFFFF'},insideHorizontal:{style:BorderStyle.NONE,size:0,color:'FFFFFF'},insideVertical:{style:BorderStyle.NONE,size:0,color:'FFFFFF'}}
    const issuerLines=issuerType==='Nhà trường'?['UBND XÃ TRƯỜNG XUÂN','TRƯỜNG TIỂU HỌC LÊ ĐÌNH CHINH']:['ỦY BAN NHÂN DÂN','XÃ TRƯỜNG XUÂN']
    const header=new Table({width:{size:100,type:WidthType.PERCENTAGE},columnWidths:[4500,4500],borders:noBorder,rows:[new TableRow({children:[
      new TableCell({width:{size:4500,type:WidthType.DXA},children:[
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run(issuerLines[0],true,12)]}),
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run(issuerLines[1],true,12)]}),
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run('____________',false,11)]})
      ]}),
      new TableCell({width:{size:4500,type:WidthType.DXA},children:[
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run('CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM',true,12)]}),
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run('Độc lập - Tự do - Hạnh phúc',true,13)]}),
        new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,after:0},children:[run('________________________',false,10)]})
      ]})
    ]})]})
    const children:any[]=[header,new Paragraph({text:'',spacing:{after:180}})]
    if(!quality.ready){
      children.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:300,before:0,after:180},children:[new TextRun({text:'BẢN DỰ THẢO – CẦN RÀ SOÁT, XÁC NHẬN TRƯỚC KHI BAN HÀNH',bold:true,color:'A16207',font,size:20})]}))
    }
    if(lines[0]) children.push(para(lines[0],{bold:true,size:16,alignment:AlignmentType.CENTER,indent:false,extra:{spacing:{line:360,before:0,after:80}}}))
    if(lines[1]) children.push(para(lines[1],{bold:true,size:14,alignment:AlignmentType.CENTER,indent:false,extra:{spacing:{line:360,before:0,after:240}}}))
    for(let i=0;i<bodyLines.length;){
      const line=bodyLines[i]
      const cells=line.split('|').map(x=>x.trim()).filter((x,j,a)=>!(j===0&&x==='')&&!(j===a.length-1&&x===''))
      if(line.includes('|')&&cells.length>=2){
        const rows:string[][]=[]
        while(i<bodyLines.length&&bodyLines[i].includes('|')){
          const rawRow=bodyLines[i].trim()
          const row=rawRow.replace(/^\|/,'').replace(/\|$/,'').split('|').map(x=>x.trim())
          const isSeparator=row.every(cell=>/^:?-{3,}:?$/.test(cell))
          if(row.length>=2&&!isSeparator) rows.push(row)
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
    const doc=new Document({sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1134,bottom:1134,left:1984,right:850,header:567,footer:567}}},children}],styles:{default:{document:{run:{font:'Times New Roman',size:28},paragraph:{spacing:{line:360,before:0,after:0}}}}}})
    const blob=await Packer.toBlob(doc)
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=quality.ready?'Van-ban-da-kiem-tra-Hong-AI.docx':'BAN-DU-THAO-can-ra-soat-Hong-AI.docx';a.click();URL.revokeObjectURL(url)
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
        <section className="welcome"><div><div className="eyebrow">TRỢ LÝ HÀNH CHÍNH GIÁO DỤC</div><h1>Biến văn bản chỉ đạo<br/><em>thành kế hoạch hành động.</em></h1><p>Hỗ trợ tham mưu, lập kế hoạch và soạn thảo văn bản cho UBND cấp xã và nhà trường; kiểm soát căn cứ, thẩm quyền, tiến độ và trách nhiệm thực hiện.</p></div><div className="welcome-art"><div className="art-ring"><FileText size={52}/><Sparkles className="spark" size={23}/></div><span>CHÍNH XÁC · MẠCH LẠC · DỄ KIỂM TRA</span></div></section>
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
        <div className="type-grid">{types.map(t=><button key={t.name} onClick={()=>{setDocType(t.name);setLegalReviewConfirmed(false)}} className={'type-card '+(docType===t.name?'selected':'')}><div className="type-icon"><FileText size={19}/></div><div><b>{t.name}</b><small>{t.desc}</small></div>{docType===t.name&&<CheckCircle2 className="selected-check" size={18}/>}</button>)}</div>
        <div className="workspace">
          <section className="panel input-panel"><div className="panel-title"><div><span className="step">02</span><h2>Thông tin đầu vào</h2></div><span className="required">* Bắt buộc</span></div>
            <label>Cơ quan ban hành / môi trường công tác</label><div className="select-wrap"><select value={issuerType} onChange={e=>{setIssuerType(e.target.value as 'UBND cấp xã'|'Nhà trường');setResult('');setDiagrams([]);setReferenceImages([]);setLegalReviewConfirmed(false)}}><option value="Nhà trường">Trường Tiểu học Lê Đình Chinh</option><option value="UBND cấp xã">UBND xã Trường Xuân</option></select><ChevronDown size={16}/></div>
            <label>Phạm vi / bộ phận thực hiện</label><div className="select-wrap"><select value={scope} onChange={e=>{setScope(e.target.value);setLegalReviewConfirmed(false)}}><option>Nhà trường</option><option>Toàn xã</option><option>Các thôn</option><option>Các bộ phận chuyên môn UBND xã</option><option>Cá nhân</option><option>Tổ chuyên môn</option><option>Thư viện – thiết bị</option><option>Công tác y tế trường học</option></select><ChevronDown size={16}/></div>
            <label>Tên nội dung / nhiệm vụ <i>*</i></label><input value={subject} onChange={e=>{setSubject(e.target.value);setLegalReviewConfirmed(false)}} placeholder="Ví dụ: Tổ chức các hoạt động hưởng ứng Ngày Sách..." />
            <div className="label-row"><label>Văn bản chỉ đạo / nội dung nguồn</label><small>{wordCount} từ</small></div>
            <textarea value={source} onChange={e=>{setSource(e.target.value);setLegalReviewConfirmed(false)}} rows={8} placeholder="Dán nội dung công văn, kế hoạch hoặc hướng dẫn của cấp trên vào đây..."/>
            <label>Căn cứ pháp lý đã có (mỗi văn bản một dòng)</label>
            <textarea value={legalBases} onChange={e=>{setLegalBases(e.target.value);setLegalReviewConfirmed(false)}} rows={5} placeholder="Ví dụ: Nghị định số .../.../NĐ-CP ngày ... của Chính phủ, quy định ...\nChỉ nhập căn cứ đã có nguồn gốc để đối chiếu; không ghi số hiệu phỏng đoán."/>
            <div className="notice"><ShieldCheck size={16}/> Ứng dụng hiện chưa tự tra cứu hoặc xác minh hiệu lực pháp luật trực tuyến. Cần đối chiếu văn bản gốc, điều khoản áp dụng, văn bản sửa đổi/thay thế và thẩm quyền ký trước khi xác nhận.</div>
            {(docType==='Kế hoạch'||docType==='Quyết định'||docType==='Phương án'||docType==='Biểu mẫu chuyên ngành')&&<label className="legal-confirm"><input type="checkbox" checked={legalReviewConfirmed} onChange={e=>setLegalReviewConfirmed(e.target.checked)}/> Tôi xác nhận đã tự đối chiếu văn bản pháp lý gốc, hiệu lực, điều khoản áp dụng và thẩm quyền ban hành/ký.</label>}
            <div className="legal-sources">
              <b>Nguồn tra cứu pháp lý chính thống</b>
              <p>Nguồn tham khảo hiện được mở để đối chiếu. Hệ thống chưa tự động xác nhận hiệu lực hoặc thẩm quyền của văn bản.</p>
              {LEGAL_SOURCES.map(item=><a key={item.url} href={item.url} target="_blank" rel="noreferrer">
                <span>{item.name}<small>{item.purpose}</small></span><strong>Mở nguồn ↗</strong>
              </a>)}
            </div>
            {/thư viện|thiết bị|văn hóa đọc/i.test(subject)&&<div className="legal-sources"><b>Căn cứ chuyên ngành được nhận diện theo yêu cầu</b><p>Danh mục định hướng tra cứu từ nguồn chính thức. Trợ lý chưa tự động xác nhận hiệu lực từng văn bản; cần đối chiếu văn bản sửa đổi và hướng dẫn địa phương.</p>{LIBRARY_REFERENCES.map(ref=><a key={ref.title} href={ref.url} target="_blank" rel="noreferrer"><span>{ref.title}<small>{ref.issuer} · {ref.relevance}</small></span><strong>Mở nguồn ↗</strong></a>)}</div>}
            <label className="upload-label"><FileUp size={18}/> Tải văn bản nguồn <small>PDF, DOCX, TXT (trích xuất chữ ngay trên thiết bị)</small><input type="file" accept=".pdf,.docx,.txt" multiple onChange={e=>void handleFiles(e.target.files)}/></label>
            {showCampusInputs&&<><div className="campus-survey"><b>Thông tin đo đạc và mốc kiểm chứng</b><small>Chỉ dùng khi phương án cần sơ đồ mặt bằng/khuôn viên. Ghi kích thước, khoảng cách, cổng, lối đi, hướng Bắc, mốc cố định và nguồn đo; thiếu số liệu thì ghi “chưa đo”.</small><textarea value={campusSurvey} onChange={e=>setCampusSurvey(e.target.value)} rows={4} placeholder="Ví dụ: Cạnh phía Bắc dài ... m (đo bằng ...); cổng chính ở ...; khoảng cách từ cổng đến khối lớp học ... m; hướng Bắc xác định bằng ...; các ảnh chồng lấn tại ...; khu vực chưa chụp ..."/></div><div className="campus-builder"><div className="campus-builder-head"><b>Ghép ảnh khuôn viên theo 4 hướng</b><small>Chụp từng khu vực; bố cục Bắc ở trên, Đông bên phải.</small></div><div className="campus-grid">{CAMPUS_SLOTS.map(slot=><label className={'campus-slot '+(campusPhotos[slot.id]?'has-photo':'')} key={slot.id}><span>{slot.label}</span>{campusPhotos[slot.id]?<img src={campusPhotos[slot.id]} alt={'Ảnh '+slot.label}/>:<small>+ Chọn ảnh</small>}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={async e=>{const file=e.target.files?.[0];if(!file)return;if(file.size>3*1024*1024){setFileStatus('Ảnh '+file.name+' vượt quá 3 MB.');e.target.value='';return}try{const dataUrl=await fileAsDataUrl(file);setCampusPhotos(prev=>({...prev,[slot.id]:dataUrl}));setFileStatus('Đã thêm ảnh vị trí '+slot.label+'. Có thể bổ sung ảnh ở các ô khác.')}catch(err){setFileStatus(err instanceof Error?err.message:'Không đọc được ảnh.')}e.target.value=''}}/></label>)}</div><div className="campus-builder-foot"><span>{Object.keys(campusPhotos).length}/9 vị trí đã có ảnh</span><button type="button" className="clear-images" onClick={()=>setCampusPhotos({})}>Xóa toàn bộ ảnh khuôn viên</button></div><p>Ảnh được ghép thành bảng 3×3 theo phương hướng để hỗ trợ dựng sơ đồ. Đây không phải ảnh panorama đã căn chỉnh phối cảnh; cần chụp chồng lấn và xác minh thực địa.</p></div></>}
            {showDiagramInputs&&<label className="upload-label image-upload"><FileUp size={18}/> Tải thêm ảnh sơ đồ / bản vẽ riêng <small>PNG, JPG, WEBP · tối đa 4 ảnh bổ sung, mỗi ảnh 3 MB.</small><input type="file" accept="image/png,image/jpeg,image/webp" multiple onChange={async e=>{const files=Array.from(e.target.files||[]);if(!files.length)return;if(files.length+referenceImages.length>4){setFileStatus('Chỉ tải tối đa 4 ảnh bổ sung.');e.target.value='';return;}try{const next=await Promise.all(files.map(async file=>{if(file.size>3*1024*1024)throw new Error('Ảnh '+file.name+' vượt quá 3 MB.');return {name:file.name,mimeType:file.type,dataUrl:await fileAsDataUrl(file)}}));setReferenceImages(prev=>[...prev,...next]);setFileStatus('Đã nhận '+next.length+' ảnh bổ sung.')}catch(err){setFileStatus(err instanceof Error?err.message:'Không đọc được ảnh.')}e.target.value=''}}/></label>}
            {referenceImages.length>0&&<div className="reference-image-list">{referenceImages.map((img,i)=><div className="reference-image-chip" key={img.name+i}><img src={img.dataUrl} alt={img.name}/><span>{img.name}</span><button type="button" onClick={()=>setReferenceImages(prev=>prev.filter((_,j)=>j!==i))}>×</button></div>)}<button type="button" className="clear-images" onClick={()=>setReferenceImages([])}>Xóa ảnh bổ sung</button></div>}
            {fileName&&<div className="file-chip"><FileText size={15}/>{fileName}<button onClick={()=>handleFile()}>×</button></div>}{fileStatus&&<div className="notice"><FileText size={16}/>{fileStatus}</div>}
            <label>Thông tin thực tế, phân công và yêu cầu riêng</label><textarea value={notes} onChange={e=>{setNotes(e.target.value);setLegalReviewConfirmed(false)}} rows={5} placeholder="Nêu rõ nếu đã có: mục tiêu/kết quả cần đạt; số liệu hiện trạng; đối tượng và phạm vi; người/bộ phận chủ trì, phối hợp; thời hạn; kinh phí/nguồn lực; sản phẩm/minh chứng; người có thẩm quyền ký; phụ lục hoặc yêu cầu riêng. Không có thông tin nào thì để trống, hệ thống sẽ đánh dấu cần xác nhận."/>
            <button className="generate" onClick={generate} disabled={busy}><Sparkles size={18}/>{busy?'Đang xử lý...':'Tạo dự thảo văn bản'}</button>
            {notice&&<div className="notice"><AlertTriangle size={16}/>{notice}</div>}
          </section>
          <section className="panel output-panel"><div className="panel-title"><div><span className="step">03</span><h2>Kết quả dự thảo</h2></div><span className="draft-state"><span/> BẢN NHÁP</span></div>
            {result?<><div className="result-toolbar"><span><CheckCircle2 size={16}/> Đã tạo dự thảo</span><button onClick={()=>void downloadWord()} disabled={!result.trim()} title={quality.ready?'Xuất bản Word sau kiểm tra cơ bản':'Tải Word bản dự thảo; các cảnh báo cần được rà soát trước khi ban hành'}><Download size={16}/> {quality.ready?'Tải Word – đã kiểm tra':'Tải Word – bản dự thảo'}</button><button onClick={downloadText}>TXT</button><button onClick={()=>{setResult('');setDiagrams([])}}><RotateCcw size={15}/> Làm lại</button></div><div className={quality.ready?'notice quality-ready':'notice quality-review'}><ShieldCheck size={17}/><div><b>{quality.ready?'Đã hoàn tất kiểm tra cấu trúc và xác nhận thủ công':'Chưa đủ điều kiện xác nhận là văn bản dùng ngay'}</b><ul>{quality.issues.map((issue,index)=><li key={index}>{issue}</li>)}</ul><small>Kiểm tra tự động không xác minh tính đúng/sai của dữ kiện, hiệu lực pháp luật hoặc thẩm quyền. Ô xác nhận pháp lý là cam kết rà soát của người soạn, không phải chứng nhận của hệ thống.</small></div></div>{diagrams.length>0&&<section className="diagram-gallery"><div className="diagram-heading"><b>Sơ đồ minh họa phương án</b><small>Sơ đồ được tạo từ nội dung AI; kiểm tra dữ liệu và tính phù hợp trước khi sử dụng.</small></div>{diagrams.map((diagram,index)=><article className="diagram-card" key={diagram.title+index}><h3>{diagram.title}</h3>{diagram.purpose&&<p>{diagram.purpose}</p>}<DiagramVector diagram={diagram}/><div className="diagram-flow">{diagram.nodes.map((node,i)=><div className="diagram-step-wrap" key={node.id}><div className="diagram-node"><b>{node.label}</b>{node.detail&&<small>{node.detail}</small>}</div>{i<diagram.nodes.length-1&&<span className="diagram-arrow">→</span>}</div>)}</div>{diagram.edges.length>0&&<small className="diagram-caption">Luồng liên kết: {diagram.edges.map(e=>{const a=diagram.nodes.find(n=>n.id===e.from)?.label||e.from;const b=diagram.nodes.find(n=>n.id===e.to)?.label||e.to;return a+' → '+b+(e.label?' ('+e.label+')':'')}).join(' · ')}</small>}{diagram.warning&&<div className="diagram-warning">{diagram.warning}</div>}</article>)}</section>}<div className="result-preview">{renderDocumentPreview(result)}</div></>:<div className="empty-result"><div className="empty-icon"><ClipboardList size={34}/></div><b>Bản dự thảo sẽ xuất hiện tại đây</b><p>Chọn loại văn bản, nhập nội dung chỉ đạo và nhấn “Tạo dự thảo văn bản”.</p><div className="empty-check"><CheckCircle2 size={16}/> Có cấu trúc rõ ràng</div><div className="empty-check"><CheckCircle2 size={16}/> Đánh dấu thông tin cần bổ sung</div><div className="empty-check"><CheckCircle2 size={16}/> Nhắc kiểm tra căn cứ và thẩm quyền</div></div>}
            <div className="format-note"><b>Thể thức Word mặc định:</b> Quốc hiệu – Tiêu ngữ; cơ quan ban hành thay đổi theo lựa chọn UBND cấp xã hoặc nhà trường; khổ A4; lề trên 2 cm, dưới 2 cm, trái 3,5 cm, phải 1,5 cm; Times New Roman, cỡ 14; giãn dòng 1,5. Số, ký hiệu và thẩm quyền ký vẫn phải được kiểm tra theo loại văn bản.</div>
            <div className="safety-note"><ShieldCheck size={19}/><div><b>Nguyên tắc an toàn văn bản</b><p>Không tự bịa số hiệu, ngày ban hành, căn cứ pháp lý hoặc người ký. Nội dung còn thiếu sẽ được đánh dấu để người soạn kiểm tra. Phiên bản hiện tại sử dụng mẫu và quy tắc nghiệp vụ; chưa kết nối mô hình AI hoặc tra cứu pháp luật trực tiếp.</p></div></div>
          </section>
        </div>
        <footer>HỒNG AI <span>·</span> Trợ lý văn bản hành chính giáo dục <span>·</span> Công cụ hỗ trợ soạn thảo, không thay thế việc kiểm tra và phê duyệt của người có thẩm quyền.</footer>
      </div>
    </main>
  </div>
}
