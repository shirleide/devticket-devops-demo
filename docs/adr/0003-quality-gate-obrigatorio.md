# 0003. Testes vermelhos bloqueiam a entrega

- Status: aceita
- Data: 2026-12-12
- Branch: 03-quality-gate

## Contexto
Com a regra escrita, 2 dos 6 testes falham de propósito na branch 03. É o momento de mostrar o que o pipeline deve fazer com isso.

## Decisão
O job `quality` (`npm ci`, `npm test`, `node --check site/app.js`) é pré-requisito dos jobs seguintes. Falhou, nada é empacotado nem publicado.

## Consequências
- O erro aparece na esteira, antes de chegar a quem compra o ingresso.
- A branch 03 é vermelha por design; ela não tem job de deploy, então mostra o gate, não um deploy bloqueado.
- Recomendado, fora do repositório: exigir o check `quality` como proteção de branch na main.
