# Roteiro branch por branch

Pare o servidor (Ctrl+C) antes de trocar de branch.

| Branch | Comando | Resultado esperado | CI | Decisão (ADR) |
| --- | --- | --- | --- | --- |
| 00-initial | `npm ci && npm start` | app abre; sem testes nem CI | sem CI | n/a |
| 01-pipeline-green | `npm test`; inscrever duas vezes na tela | 3 testes passam; a tela mostra 101 de 100 | verde | motiva 0001 |
| 02-business-contract | abrir `docs/requirements.md` e `docs/openapi.yaml` | regra e resposta 409 escritas | verde | 0001, 0002 |
| 03-quality-gate | `npm test` | 6 testes, 2 falham | vermelho esperado | 0003 |
| 04-engineering-fix | `npm test && npm start` | 8 passam; segunda inscrição recebe 409, total 100 | verde | 0004 |
| 05-continuous-delivery | abrir `.github/workflows/ci.yml` | 8 passam; quality, package, deploy | verde | 0005 |
| main | abrir a página publicada | mesma versão da 05, no GitHub Pages | verde | 0005, 0006 |

Limite a declarar: dados em memória e um único processo (ADR 0006).
