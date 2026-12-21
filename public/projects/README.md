# Projetos

Cada projeto fica numa pasta própria, com o seu `index.html` independente (sem ligação com o claude.ai).
O site publica cada pasta em `/projects/<pasta>/`.

| Pasta | Projeto | Situação |
|---|---|---|
| `miragi-flow/` | Miragi Flow — editor de fluxos de processo (raias, fases, BPMN) | Copiado. Exportação por download do navegador. |
| `moon-phases/` | Simulador de Fases da Lua por Localização | Copiado do arquivo do autor. |
| `valia-matrix/` | Valia Board — quadro interativo da Matriz Valia (cartões, escala ±3 a ±10, JSON e PDF) | Copiado de `Markideng/Projects/ValiaMatrix`. |

Para adicionar um projeto: crie a pasta, coloque o `index.html` e registre em `src/data/site.ts` → `PROJECTS`.
