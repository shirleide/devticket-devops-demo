# 0005. Só a main publica, e só depois do quality

- Status: aceita
- Data: 2026-12-12
- Branch: 05-continuous-delivery

## Contexto
Branches de trabalho rodam o CI a cada push, mas publicar de qualquer branch tornaria a versão no ar imprevisível.

## Decisão
No `ci.yml`, `package` e `deploy` rodam apenas em `main`, fora de pull request, e dependem do `quality` (`needs`). O deploy usa GitHub Pages com `permissions` mínimas (`pages: write`, `id-token: write` só no job de deploy; `contents: read` no resto).

## Consequências
- O que está no ar é sempre o que passou nos testes na main.
- Mudança chega por pull request; o PR roda o `quality` sem publicar.
- A main fica "limpa": recebe o resultado final, não as etapas didáticas.
