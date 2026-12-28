# BCB 2026 Estudos — Técnico do Banco Central do Brasil (Edital nº 02/2026 • FGV)

Plataforma **multiplataforma, 100% gratuita, offline-first (PWA)** e com **sincronização em nuvem via GitHub Gist Privado**, construída integralmente a partir do **Edital nº 02/2026** do Banco Central do Brasil (Cargo: Técnico — Suporte Técnico Administrativo).

## Recursos Principais

- **Multiplataforma e Instalável (PWA):** Funciona no celular (Android/iOS), tablet e computador (Windows/macOS/Linux). Pode ser instalado na tela inicial e utilizado **100% offline** graças ao Service Worker + IndexedDB.
- **Sincronização na Nuvem 100% Gratuita (GitHub Gist Privado):** Conecte sua conta GitHub com um token de escopo `gist` para sincronizar automaticamente todo o seu progresso entre dispositivos (questões resolvidas, caderno de erros, simulados, evolução diária, tópicos do edital, vídeos assistidos, anotações e redações) com mesclagem inteligente sem custos de servidor ou banco externo.
- **+12.050 Questões Comentadas (Estilo FGV — 100% Offline):**
  - 50 questões editoriais curadas de alta complexidade + 12.000 questões determinísticas comentadas (1.200 por disciplina nas 10 matérias do Anexo I), cada uma com ID estável, gabarito passo a passo e referência normativa.
  - Filtros por disciplina, tópico do edital, dificuldade, origem, status (Não resolvidas, Caderno de Erros, Acertadas, Favoritas) e busca.
  - Criação de questões próprias e importação em lote via **JSON ou CSV**.
- **Simulados Oficiais BCB 2026:** Modo Prova Completa (80 questões, 5h30, pesos 1,0 para Conhecimentos Gerais e 1,2 para Conhecimentos Específicos, verificação automática do corte eliminatório de 15/30 e 25/50), Meio Simulado (40q), Sprint (20q) e Simulado Focado por Disciplina.
- **Biblioteca Offline (Apostilas, Textos & Livros Oficiais):** 11 apostilas completas (10 disciplinas + Redação FGV) legíveis offline + 12 leis secas e manuais oficiais gratuitos (CF/88, Lei 8.112/90, Decreto 1.171/94, Lei 8.429/92, Lei 14.133/21, LRF, LC 179/21, LGPD, MTO/MCASP, Guia TCU e ENAP).
- **Central de Videoaulas do YouTube:** 46 aulas gratuitas organizadas por disciplina com player embutido, controle de aulas assistidas, anotações pessoais sincronizadas e opção de adicionar novos vídeos.
- **Edital Verticalizado & Oficina de Redação FGV (60 pts):** Checklist completo do Anexo I (Teoria, Revisão e Questões) + editor de redação dissertativo-argumentativa (20 a 30 linhas) com grade oficial do item 11.6 do Edital.
- **Painel de Evolução & Pomodoro:** Contagem regressiva até 11/04/2027, gráfico de evolução de 14 dias, mapa de desempenho nas 10 disciplinas com diagnóstico de pontos fracos, streak diário e cronômetro Pomodoro.

## Desenvolvimento Local

```bash
npm install
npm run dev
```

## Build de Produção

```bash
npm run build
```
