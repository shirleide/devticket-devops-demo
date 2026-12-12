# 0002. Evento lotado responde 409 com código estável

- Status: aceita
- Data: 2026-12-12
- Branch: 02-business-contract

## Contexto
Quem consome a API precisa distinguir "evento lotado" de erro de servidor ou de requisição inválida.

## Decisão
`POST /api/registrations` responde `409 Conflict` com `{ "error": "EVENT_SOLD_OUT", "message": "Evento lotado" }`. O campo `error` é o contrato; a `message` pode mudar de texto.

## Consequências
- Clientes tratam o código, não a frase.
- 4xx indica que o pedido é válido mas conflita com o estado atual; não é falha da plataforma.
- Alternativas descartadas: 400 (o pedido está correto) e 200 com flag (esconde a falha de quem só olha o status).
