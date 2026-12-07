# Bebê Sem Pressa

Site estático com captura de leads, API serverless e PostgreSQL (Neon), pronto para GitHub + Vercel.

## Incluído
- Página responsiva preservando o layout e conteúdo do HTML enviado.
- Imagens extraídas para a pasta raiz, com caminhos relativos para funcionar na prévia local e no Vercel.
- Formulário: nome, e-mail, WhatsApp, clima e mês previsto do parto.
- Consentimento explícito, validação dos dados e honeypot antispam.
- API `POST /api/lead` e script `database.sql`.

## 1. Criar o banco no Neon
1. Acesse https://neon.tech/ e crie um projeto PostgreSQL.
2. Copie a connection string (`DATABASE_URL`).
3. No SQL Editor do Neon, execute o conteúdo de `database.sql`.
4. Guarde a connection string; não publique credenciais no GitHub.

## 2. Enviar para o GitHub
Crie um repositório (ex.: `bebe-sem-pressa`) e envie todos os arquivos desta pasta para a raiz do repositório. Não envie `.env` nem credenciais.

Ou use Git no terminal, dentro desta pasta:
```bash
git init
git add .
git commit -m "Primeira versão do Bebê Sem Pressa"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/bebe-sem-pressa.git
git push -u origin main
```

## 3. Publicar na Vercel
1. Acesse https://vercel.com/ e escolha **Add New → Project**.
2. Importe o repositório.
3. Escolha **Other** como framework; não precisa de comando de build.
4. Em **Settings → Environment Variables**, adicione `DATABASE_URL` com a connection string do Neon.
5. Habilite os ambientes desejados (Production, Preview e Development), salve e faça um novo Deploy.

## 4. Testar
Envie um cadastro no site. Depois, no Neon, consulte:
```sql
SELECT id,nome,email,whatsapp,clima,mes_parto,origem,criado_em
FROM leads ORDER BY criado_em DESC;
```

## Importante
- Execute `database.sql` antes de testar o formulário; o banco não é criado automaticamente.
- `DATABASE_URL` deve ficar somente nas configurações da Vercel.
- O formulário coleta dados pessoais. Antes de anunciar, publique uma política de privacidade adequada à LGPD, informando controlador, finalidades, base legal, retenção e canal de solicitações.
- O cadastro fica salvo no banco; envio automático de e-mail ou WhatsApp ainda não está configurado.
