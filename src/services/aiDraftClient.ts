import { HONG_AI_SYSTEM_PROMPT } from './expertSystemPrompt'

export type AIDraftInput = {
  endpoint: string
  docType: string
  issuer: string
  scope: string
  subject: string
  source: string
  legalBases: string
  notes: string
  extractedFiles?: string
}

export type AIDiagram = { title:string; type:'flow'|'organization'|'timeline'|'coordination'|'site_concept'; purpose?:string; nodes:{id:string;label:string;detail?:string}[]; edges:{from:string;to:string;label?:string}[]; warning?:string }\n\nexport type AIDraftResult = {
  document: string
  analysis?: string
  facts?: { item:string; status:string; source?:string }[]
  legal_checks?: { issue:string; status:string; reference?:string }[]
  missing_information?: string[]
  risks?: string[]
  quality_notes?: string[]\n  diagrams?: AIDiagram[]
}

export async function requestAIDraft(input:AIDraftInput):Promise<AIDraftResult>{
  const response=await fetch(input.endpoint.replace(/\/$/, '')+'/api/draft',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
      systemPrompt:HONG_AI_SYSTEM_PROMPT,
      request:{
        docType:input.docType,issuer:input.issuer,scope:input.scope,
        subject:input.subject,source:input.source,legalBases:input.legalBases,
        notes:input.notes,extractedFiles:input.extractedFiles||''
      }
    })
  })
  const payload=await response.json().catch(()=>({}))
  if(!response.ok) throw new Error(payload.error||'Không kết nối được dịch vụ AI.')
  if(!payload.document || typeof payload.document!=='string') throw new Error('AI trả về dữ liệu không đúng cấu trúc.')
  return payload as AIDraftResult
}
