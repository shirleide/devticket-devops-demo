# 0006. Estado em memória nesta demo

- Status: aceita, com limite conhecido
- Data: 2026-12-12

## Contexto
A demo precisa rodar em segundos, sem banco, e o foco é o fluxo de engenharia, não a persistência.

## Decisão
O serviço guarda as inscrições em memória (`createTicketService({ capacity, registered })`). Os testes criam um serviço novo por caso.

## Consequências
- Testes rápidos e isolados.
- Os dados somem ao reiniciar e não são compartilhados entre instâncias.
- Em produção seria preciso persistência com garantia atômica (transação ou restrição no banco), idempotência e tratamento de concorrência. Isso fica fora do escopo da demo e deve ser dito no palco.
