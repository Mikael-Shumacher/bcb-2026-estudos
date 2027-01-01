# BCB 2026 Estudos — preparatório multi-concurso, offline-first

Plataforma gratuita de estudos para concursos e vestibulares, em **React 19 +
TypeScript + Vite**, instalável como **PWA** e utilizável **offline** depois do
primeiro acesso. Nasceu para o Técnico do Banco Central (Edital nº 02/2026,
FGV) e hoje cobre 12 frentes com edital verticalizado, banco de questões
comentadas, simulados no formato de cada prova, biblioteca de estudo,
videoaulas, redação, flashcards e progressão por XP.

**Acesse:** <https://mikael-shumacher.github.io/bcb-2026-estudos/>

Sem cadastro e sem servidor: o progresso fica no aparelho (IndexedDB) e pode
ser sincronizado entre dispositivos com um token do GitHub (Gist privado,
repositório privado ou API própria opcional em `backend/`).

## Concursos cobertos

| Frente | Banca | Prova simulada | Disciplinas | Tópicos do edital | Banco visível* |
|---|---|---:|---:|---:|---:|
| BCB 2026 — Técnico | FGV | 80q | 10 | 45 | 2.671 |
| IPREV-MA — Técnico Previdenciário | FCC | 50q | 8 | 87 | 2.370 |
| IBGE — Recenseador (Censo Agro 2027) | Cesgranrio | 60q | 3 | 44 | 1.921 |
| ENEM — 1º e 2º dias + Redação | INEP | 180q | 8 | 28 | 2.336 |
| ITA — 1ª e 2ª fases | ITA/DCTA | 60q | 5 | 17 | 1.581 |
| OAB — Exame de Ordem Unificado | FGV | 80q | 6 | 22 | 101 |
| TJ-MA — Técnico Judiciário | FGV/IBGP/FCC | 60q | 7 | 33 | 2.416 |
| MP-MA — Técnico Ministerial | AOCP/FCC | 60q | 7 | 33 | 2.419 |
| TCE-MA — Apoio ao Controle Externo | Cebraspe | 60q | 6 | 29 | 2.433 |
| DETRAN-MA — Assistente de Trânsito | FCC | 50q | 6 | 28 | 2.397 |
| INSS — Técnico do Seguro Social | Cebraspe | 60q | 6 | 28 | 2.408 |
| Banco do Brasil — Escriturário | Cesgranrio | 70q | 5 | 23 | 2.360 |

\* Questões visíveis no banco de treino daquele concurso, já sem duplicatas
exatas e com teto de variantes paramétricas por modelo. Os acervos se
sobrepõem entre concursos que compartilham disciplinas (ex.: Português), por
isso os números não somam. Além dos 12, dá para criar um concurso
personalizado a partir de modelos ou do zero.

Cada concurso tem tema visual próprio (cores, emblema e identidade), pesos e
cortes da prova, temas de redação quando há discursiva e trilha de estudos
por data nas frentes com calendário fechado (IBGE, BCB e IPREV-MA; o ENEM tem
a trilha de 36 unidades/367 itens do catálogo de materiais).

## Funcionalidades

- **Banco de questões comentadas** com filtros por disciplina, tópico do
  edital, dificuldade, origem e status (não resolvidas, caderno de erros,
  acertadas, favoritas), busca, anotações por questão e criação/importação de
  questões próprias (JSON/CSV e importador de provas em PDF). O motor
  paramétrico gera 2.344 variantes distintas validadas; variantes do mesmo
  modelo são limitadas no banco e nunca se repetem num simulado quando o
  acervo permite.
- **Simulados** completo/meio/rápido/focado por disciplina, só de erros e de
  provas reais, com cronômetro, pesos, corte eliminatório e revisão comentada.
  IBGE (5 cadernos de 60q), BCB (2 de 80q) e IPREV-MA (2 de 50q) têm cadernos
  inéditos reservados fora do banco de treino, em rotação pelo histórico —
  quem treinou no banco não reconhece as questões. Nos demais concursos a
  seleção distribui e espaça modelos repetidos quando o pool de uma
  disciplina é menor que as vagas da prova.
- **Edital verticalizado** com teoria aprofundada e atividades de fixação por
  tópico, checklist teoria/prática/revisão e domínio por tópico a partir das
  respostas.
- **Biblioteca de estudo**: 233 artigos/guias, 38 apostilas e livros com
  capítulos legíveis offline e 248 videoaulas do YouTube organizadas por
  disciplina e tópico, com marcação de assistido/lido e anotações.
- **Vade Mecum**: 17 leis e códigos com 59 artigos em destaque, marca-texto e
  questões geradas da lei seca.
- **Redação** com temas por concurso e grades oficiais (FGV 60 pts, ENEM
  0–1000 nas 5 competências, peças da 2ª fase da OAB).
- **Revisão espaçada**: 116 flashcards iniciais + cartões próprios, caderno de
  erros com motivo do erro e revisão programada.
- **Progressão (XP)**: 18 patentes, XP derivado do histórico real (questões,
  tópicos, simulados, redações, flashcards, constância), conquistas, streak e
  estimativa de dias para a próxima patente — sem farm: repetir a mesma ação
  não paga duas vezes.
- **Organização**: painel de evolução, metas diárias, Pomodoro, quadro
  Kanban de tarefas, calendário de estudos e paleta de comandos (Ctrl+K).
- **Sincronização** opcional via GitHub (Gist privado ou repositório) com
  merge sem conflitos entre aparelhos: vence o carimbo mais novo, exclusões
  não ressuscitam e a atividade diária soma por aparelho sem duplicar.

## Offline / PWA

- Service Worker pré-cacheia o shell na instalação; o app abre offline já
  depois da primeira visita e pode ser instalado na tela inicial
  (Android/iOS/desktop).
- O botão **“Baixar para offline”** guarda no Cache Storage exatamente os
  arquivos do concurso ativo (telas + grupos de questões dele) e avisa quando
  há atualização disponível.
- O banco de questões é dividido em grupos carregados sob demanda
  (`src/data/questionBankGroups.ts`): abrir um concurso baixa só o acervo
  dele, não o de todos.
- Vídeos do YouTube e a sincronização precisam de internet; todo o restante —
  questões, simulados, biblioteca, edital, flashcards e progresso — funciona
  offline.

## Desenvolvimento

Pré-requisito: Node.js com npm.

```bash
npm install
npm run dev          # servidor de desenvolvimento (Vite)
npm run build        # tsc + build de produção em dist/
npm run preview      # serve o build localmente
npm run verificar    # valida o acervo: variantes, filtros, simulados, trilhas
npm run testar       # testes automatizados (XP, rotação, merge, seleção)
npm run gerar-indice # regenera src/data/materialsIndex.ts (após mexer na biblioteca)
npm run gerar-icones # regenera os ícones do PWA em public/
```

`npm run verificar` é a trava de qualidade do acervo: ele falha se alguma
questão estiver malformada, se um simulado não entregar o total oficial, se a
trilha deixar tópico de fora ou se o índice de materiais estiver desatualizado.

## Arquitetura resumida

```
src/
  App.tsx               # casca do app, navegação e estado global
  components/           # telas (Dashboard, Questões, Simulados, Edital,
                        #  Biblioteca, Vídeos, Redação, Revisão, …)
  data/
    contestEngine.ts    # os 12 concursos: disciplinas, pesos, cortes, temas
    contestThemes.ts    # identidade visual por concurso
    questionEngine.ts   # banco, filtros, seleção de simulado, cadernos inéditos
    questionBankGroups.ts # grupos do banco carregados sob demanda
    studyTrail.ts       # trilha por data (BCB/IPREV) · ibgeStudyPlan.ts (IBGE)
    …                   # acervos por concurso, guias, biblioteca, vade mecum
  services/
    storage.ts          # estado + IndexedDB + merge de sincronização
    githubSync.ts       # sync via Gist/repositório/API própria
    xpEngine.ts         # progressão/patentes derivada do histórico
    offlineCache.ts     # download do concurso ativo para uso offline
    spacedRepetition.ts # revisão espaçada · analyticsEngine.ts · …
scripts/
  verificar-questoes.ts # validação completa do acervo (npm run verificar)
  testes.ts             # testes automatizados (npm run testar)
  gerar-indice-materiais.ts · gerar-icones.mjs
backend/server.js       # API de sync opcional (Node, zero dependências)
public/sw.js            # Service Worker · manifest.webmanifest (PWA)
```

O estado do usuário é um único `UserStudyState` versionado, salvo em
IndexedDB com fallback local; migrações e o merge de sincronização vivem em
`src/services/storage.ts` e são cobertos por testes.

## Limitações conhecidas

- Em concursos sem caderno inédito, algumas disciplinas têm acervo pequeno
  (ex.: Humanas/Geografia no ENEM, Direito Privado na OAB): o simulado
  completa o total oficial espaçando modelos repetidos e, quando nem isso
  basta, emprestando questões de outras disciplinas do mesmo concurso de
  forma balanceada — a distribuição por disciplina pode desviar da prova
  nesses casos.
- Datas, vagas e regras de cada frente seguem os editais/modelos cadastrados
  no código (`src/data/contestEngine.ts`); confira sempre o edital oficial no
  portal da banca antes de se inscrever.
