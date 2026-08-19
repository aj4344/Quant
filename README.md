# ETS Quant Simulator

This repository contains the scaffold for the ETS Quant Simulator. It includes a Next.js App Router project, Tailwind CSS, KaTeX integration, Supabase migration SQL, and placeholders for Gemini integration.

IMPORTANT: the file `lib/gre-dna-prompt.ts` MUST contain the exact GRE DNA system instruction block (copied character-for-character from the spec). Do not modify or paraphrase it.

Next steps to run locally:
1. npm install
2. Copy env vars listed below into a .env.local file
3. Run the Supabase migration SQL in supabase/migrations/001_init.sql
4. Implement Gemini integration in lib/gemini.ts (or provide GEMINI_API_KEY + GEMINI_MODEL and I can implement it)
5. npm run dev

Required env vars:
- GEMINI_API_KEY
- GEMINI_MODEL
- NEXT_PUBLIC_SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY
- APP_PASSPHRASE

Branching:
- main: initial scaffold
- ets-quant-mvp: feature work branch (created after main)
