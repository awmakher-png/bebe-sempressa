import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST' });
  const lead = req.body || {};
  if (!lead.email && !lead.whatsapp) return res.status(400).json({ ok: false, error: 'Informe e-mail ou WhatsApp' });

  // Salva no Neon Postgres (banco conectado na Vercel).
  // A integração do Neon preenche sozinha a variável DATABASE_URL no projeto.
  try {
    if (!process.env.DATABASE_URL) {
      console.log('LEAD (sem DATABASE_URL):', JSON.stringify(lead));
      return res.status(200).json({ ok: true, salvo: false, motivo: 'DATABASE_URL ausente' });
    }
    const sql = neon(process.env.DATABASE_URL);
    await sql`CREATE TABLE IF NOT EXISTS leads (
      id SERIAL PRIMARY KEY,
      nome TEXT, email TEXT, whatsapp TEXT, clima TEXT, mes TEXT,
      criado_em TIMESTAMPTZ DEFAULT NOW()
    )`;
    await sql`INSERT INTO leads (nome, email, whatsapp, clima, mes)
      VALUES (${lead.nome || null}, ${lead.email || null}, ${lead.whatsapp || null}, ${lead.clima || null}, ${lead.mes || null})`;
    return res.status(200).json({ ok: true, salvo: true });
  } catch (e) {
    console.log('LEAD (falha ao salvar no Neon):', JSON.stringify(lead), e.message);
    return res.status(200).json({ ok: true, salvo: false, motivo: e.message });
  }
}

