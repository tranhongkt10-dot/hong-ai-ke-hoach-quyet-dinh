import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import mammoth from 'mammoth'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

export async function extractDocumentText(file: File): Promise<string> {
  const extension = file.name.split('.').pop()?.toLowerCase()

  if (extension === 'txt') {
    return (await file.text()).trim()
  }

  const buffer = await file.arrayBuffer()

  if (extension === 'docx') {
    const result = await mammoth.extractRawText({ arrayBuffer: buffer })
    return result.value.trim()
  }

  if (extension === 'pdf') {
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buffer) }).promise
    const pages: string[] = []
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber)
      const content = await page.getTextContent()
      const line = content.items
        .map((item) => ('str' in item ? item.str : ''))
        .filter(Boolean)
        .join(' ')
      pages.push(line)
    }
    return pages.join('\n\n').trim()
  }

  throw new Error('Định dạng chưa được hỗ trợ. Vui lòng dùng PDF, DOCX hoặc TXT.')
}
