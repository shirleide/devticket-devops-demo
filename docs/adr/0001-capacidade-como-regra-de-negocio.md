# 0001. A capacidade é uma regra de negócio, escrita antes do código

- Status: aceita
- Data: 2026-12-12
- Branch: 02-business-contract

## Contexto
Na branch 01 o pipeline estava verde e a tela mostrava 101 de 100. Os 3 testes só provavam que a API responde, não que a regra vale.

## Decisão
Escrever a regra em `docs/requirements.md` (RN01 a RN04) e o contrato em `docs/openapi.yaml` antes de corrigir o código. Cada regra vira critério de aceite verificável.

## Consequências
- O teste que falha na branch 03 nasce de um critério escrito, não de um palpite.
- Mudar a capacidade ou a mensagem exige mudar o documento e o teste juntos.
- Custo: um pouco mais de escrita antes de codar.
