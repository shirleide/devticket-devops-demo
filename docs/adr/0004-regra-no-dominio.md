# 0004. A regra de capacidade vive no serviço, não na tela

- Status: aceita
- Data: 2026-12-12
- Branch: 04-engineering-fix

## Contexto
Esconder o botão quando o evento enche melhora a tela, mas não impede uma chamada direta à API.

## Decisão
`createTicketService().register()` recusa a inscrição quando `total >= capacity` e lança `EventSoldOutError`. A camada HTTP só traduz o erro para 409. A tela apenas reflete o estado.

## Consequências
- Qualquer cliente (tela, script, outro serviço) respeita a mesma regra.
- A regra é testável sem subir servidor (`ticket.service.test.js`).
- Limite: com vários processos ou instâncias, a garantia precisa ir também para o armazenamento (será registrado no ADR 0006, na branch final).
