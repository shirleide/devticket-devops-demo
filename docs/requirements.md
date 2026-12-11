# Inscrição em evento

Como participante, quero me inscrever no evento para garantir a minha vaga.

## Regras

- RN01: o evento tem capacidade de 100 pessoas.
- RN02: o total de inscrições nunca ultrapassa a capacidade.
- RN03: com o evento lotado, a inscrição é recusada.
- RN04: a recusa responde HTTP 409 com o código `EVENT_SOLD_OUT`.

## Critérios de aceite

### Cenário 1: última vaga

- Dado um evento com 99 inscrições
- Quando uma pessoa se inscreve
- Então a API responde 201 e o total passa a 100

### Cenário 2: evento lotado

- Dado um evento com 100 inscrições
- Quando uma pessoa tenta se inscrever
- Então a API responde 409 `EVENT_SOLD_OUT` e o total continua 100
