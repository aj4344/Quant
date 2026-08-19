import { GRE_DNA_PROMPT } from './gre-dna-prompt'

export async function callGemini(payload: any) {
  const key = process.env.GEMINI_API_KEY
  const model = process.env.GEMINI_MODEL
  if (!key) throw new Error('GEMINI_API_KEY not set')
  if (!model) throw new Error('GEMINI_MODEL not set')
  if (!GRE_DNA_PROMPT || GRE_DNA_PROMPT.includes('__REPLACE_WITH')) throw new Error('GRE_DNA_PROMPT not configured')

  // Placeholder: integrate with Gemini SDK or HTTP API here.
  // This will send GRE_DNA_PROMPT as the system instruction and pass payload as the user content / generation spec.
  throw new Error('Gemini call not implemented in scaffold — implement callGemini to call the Gemini API')
}
