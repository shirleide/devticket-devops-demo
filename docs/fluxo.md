# Fluxo das branches

Cada branch nasce da anterior. As decisões de cada etapa estão em [docs/adr](adr/README.md).

```mermaid
flowchart TD
    m[main] --> a["00-initial: aplicação, sem CI"]
    a --> b["01-pipeline-green: verde, 3 testes"]
    b --> c["02-business-contract: verde, 3 testes"]
    c --> d["03-quality-gate: vermelho, 2 de 6 falham"]
    d --> e["04-engineering-fix: verde, 8 testes"]
    e --> f["05-continuous-delivery: verde, 8 testes"]
    f -->|pull request e merge| z["main: publica no GitHub Pages"]
```
