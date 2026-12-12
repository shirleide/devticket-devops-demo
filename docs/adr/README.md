# Registro de decisões (ADR)

Cada decisão importante da demo tem um arquivo curto: contexto, decisão e consequências. A coluna "Branch" mostra onde a decisão aparece no código.

| ADR | Decisão | Status | Branch |
| --- | --- | --- | --- |
| [0001](0001-capacidade-como-regra-de-negocio.md) | A capacidade é uma regra de negócio, escrita antes do código | Aceita | 02-business-contract |
| [0002](0002-recusa-com-409.md) | Evento lotado responde 409 com código estável | Aceita | 02-business-contract |
| [0003](0003-quality-gate-obrigatorio.md) | Testes vermelhos bloqueiam a entrega | Aceita | 03-quality-gate |
| [0004](0004-regra-no-dominio.md) | A regra de capacidade vive no serviço, não na tela | Aceita | 04-engineering-fix |
| [0005](0005-entrega-continua-pela-main.md) | Só a main publica, e só depois do quality | Aceita | 05-continuous-delivery |
| [0006](0006-estado-em-memoria.md) | Estado em memória nesta demo | Aceita, com limite | todas |

Modelo para novas decisões: [template.md](template.md).
