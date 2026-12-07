-- Execute este script uma única vez no SQL Editor do Neon.
CREATE TABLE IF NOT EXISTS leads (
  id BIGSERIAL PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL,
  whatsapp VARCHAR(30) NOT NULL,
  clima VARCHAR(20) NOT NULL CHECK (clima IN ('quente', 'meia', 'frio')),
  mes_parto VARCHAR(20) NOT NULL,
  origem VARCHAR(80) NOT NULL DEFAULT 'vercel',
  consentimento BOOLEAN NOT NULL DEFAULT FALSE,
  consentimento_em TIMESTAMPTZ,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS leads_criado_em_idx ON leads (criado_em DESC);
CREATE INDEX IF NOT EXISTS leads_email_idx ON leads (email);
