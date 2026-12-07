# Bebê Sem Pressa — site para a Vercel

Página de captura do Bebê Sem Pressa, sem aba de contatos e sem falar em
"isca digital" para a visitante: só "checklist gratuito".

## O que tem aqui

- `index.html` — página completa: primeiro o Perfil de Compra
  (clima + mês previsto do parto), depois a captura (nome, e-mail,
  WhatsApp), checklist gratuito de 10 itens com barra de progresso,
  upsell do Checklist Enxoval Essencial completo (R$ 9,90) e upsell
  do Planner Rotina Calma (R$ 47), com links diretos para o checkout
  da Kiwify. Responsiva e com animações leves.
- `obrigado.html` — página de obrigado com a oferta do Planner
  (R$ 47) depois da compra do Checklist.
- `api/lead.js` — recebe o formulário e salva o lead, incluindo
  clima e mês previsto do parto.
- `api/interest.js` — registra o interesse nos upsells.
- `vercel.json` — configuração da Vercel.
- `package.json` — dependência do Vercel KV.

## Como subir na Vercel (jeito mais simples)

1. Descompacte este ZIP e suba a pasta para um repositório no GitHub
   (ou use `vercel` na linha de comando dentro da pasta).
2. Na Vercel, clique em **Add New → Project** e importe esse repositório.
3. Não precisa mudar nada em Build: é site estático + 2 funções de API.
4. Clique em **Deploy**.

## Como salvar os contatos de verdade (importante)

A Vercel sozinha não tem banco de dados. Sem configurar nada, o
formulário mostra o checklist, mas o lead só aparece no log da função
e não fica guardado.

Para guardar os leads de forma persistente, crie um banco KV gratuito
na Vercel:

1. No projeto, vá em **Storage → Create Database → KV**.
2. Crie o banco e clique em **Connect** no projeto.
3. A Vercel preenche sozinha as variáveis `KV_REST_API_URL` e
   `KV_REST_API_TOKEN`.
4. Faça um novo deploy (ou redeploy). Pronto: cada lead vai para a
   lista `leads` e cada interesse para a lista `interesses` no KV.

Para ver os leads: no painel do KV, use o comando
`LRANGE leads 0 -1` (ou veja os logs da função `/api/lead`).

## Links de venda (Kiwify, já configurados)

- Checklist Enxoval Essencial completo — R$ 9,90:
  https://pay.kiwify.com.br/ljOdcSy
- Planner Rotina Calma 0 a 12 meses — R$ 47:
  https://pay.kiwify.com.br/1i1L6OO
- Página de obrigado / upsell: `obrigado.html` (no seu domínio da
  Vercel, ex.: `https://seu-site.vercel.app/obrigado.html`).

Para a upsell ser de 1 clique, cole o HTML do botão gerado na
Kiwify no lugar do botão normal da `obrigado.html`.
