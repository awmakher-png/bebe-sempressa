import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST' });
  const data = req.body || {};
  try {
    if (!process.env.DATABASE_URL) {
      console.log('INTERESSE (sem DATABASE_URL):', JSON.stringify(data));
      return res.status(200).json({ ok: true, salvo: false });
    }
    const sql = neon(process.env.DATABASE_URL);
    await sql`CREATE TABLE IF NOT EXISTS interesses (
      id SERIAL PRIMARY KEY,
      dados JSONB,
      criado_em TIMESTAMPTZ DEFAULT NOW()
    )`;
    await sql`INSERT INTO interesses (dados) VALUES (${JSON.stringify(data)})`;
    return res.status(200).json({ ok: true, salvo: true });
  } catch (e) {
    console.log('INTERESSE (falha ao salvar no Neon):', JSON.stringify(data), e.message);
    return res.status(200).json({ ok: true, salvo: false });
  }
}
