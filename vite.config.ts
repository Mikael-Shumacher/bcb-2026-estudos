import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2022',
    rollupOptions: {
      output: {
        // Chunking manual SOMENTE de folhas de dados e do vendor React.
        //
        // Por que não listar os acervos de estudo (studyLibrary e afins)?
        // Com manualChunks, o Rollup pode hospedar módulos compartilhados
        // (syllabus, contestEngine etc.) dentro do chunk de dados; como o
        // index também usa esses módulos, o chunk inteiro acabava
        // pré-carregado na página inicial (~780 KB de apostilas antes do
        // primeiro clique). Sem a lista, o code-splitting natural mantém
        // cada acervo no chunk lazy da tela que o usa.
        //
        // As folhas de questões abaixo são seguras porque só são alcançadas
        // a partir das telas lazy Questões/Simulados (via questionEngine):
        // nenhum módulo do bundle inicial importa esses arquivos, então os
        // chunks gerados nunca entram no modulepreload do index.html.
        // (Conferido no build: index.html só pré-carrega index + vendor.)
        //
        // Sem esta lista, todas essas folhas caíam no chunk compartilhado
        // entre QuestionsView e SimuladosView — que o Rollup batizava de
        // "QuestionMedia" (888 KB, dos quais o componente em si é ~4 KB).
        // Separar por concurso mantém o total baixado ao abrir Questões,
        // mas dá cache granular (editar questões do IBGE não invalida as do
        // IPREV/BCB), download paralelo e prepara o caminho para um futuro
        // carregamento assíncrono por concurso no questionEngine.
        manualChunks(id) {
          // React em chunk próprio: o hash não muda quando só os dados do
          // app mudam, então visitas repetidas reaproveitam ~69 KB gzip
          // de cache (HTTP/SW) em vez de baixar o index inteiro de novo.
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'vendor-react';
          // Programas dos concursos + syllabus + contestEngine em chunk
          // próprio, com host EXPLÍCITO. Sem isto, ao listar as folhas de
          // questões abaixo o Rollup hospedava estes módulos compartilhados
          // (usados pelo index E pelas folhas) dentro de um chunk de dados
          // lazy, e o chunk inteiro passava a ser pré-carregado na tela
          // inicial (medido: primeira tela saltava de 688 KB para >1,2 MB).
          // Fixando o host aqui, o index pré-carrega só este chunk (que ele
          // já baixava embutido) e os chunks de questões ficam lazy.
          if (
            /\/src\/data\/(syllabus|contestEngine|ibgeRecenseadorProgram|iprevVerticalizedProgram|iprevGeneralProgram|iprevGeneralTypes|iprevMaranhaoProgram|iprevPortuguesProgram|iprevMathProgram|iprevTechProgram)\.ts$/.test(
              id,
            )
          )
            return 'contest-programs';
          // Acervos de questões em chunks próprios: cache estável e
          // download só ao abrir Questões/Simulados. (Apostilas ficam
          // fora da lista pelo motivo explicado acima.)
          if (/\/src\/data\/(importedPdfExams|realExams|curatedQuestions|contestTargetedQuestions|extraQuestions)\.ts$/.test(id)) return 'data-exams';
          if (/\/src\/data\/enemItaOabQuestions\.ts$/.test(id)) return 'data-enem-ita-oab';
          if (/\/src\/data\/pdfBookQuestions\.(ts|json)$/.test(id)) return 'data-pdf-books';
          if (/\/src\/data\/vadeMecum\.ts$/.test(id)) return 'data-vademecum';
          if (/\/src\/data\/driveCatalog\.ts$/.test(id)) return 'data-drive';
          if (
            /\/src\/data\/(ibgeVerticalizedQuestions|ibgeChallengeQuestions|ibgeBulkQuestions|ibgeHardQuestions|ibgeHardTecnicosA|ibgeHardTecnicosB|ibgeHardTecnicosC|ibgeHardMatematicaA|ibgeHardMatematicaB|ibgeHardPortugues|ibgeCesQuestions|ibgeCesTecnicosA|ibgeCesTecnicosB|ibgeCesMatematica|ibgeCesPortugues|ibgeExclusiveSimulados)\.ts$/.test(
              id,
            )
          )
            return 'data-questions-ibge';
          if (/\/src\/data\/(iprevVerticalizedQuestions|iprevTargetedQuestions)\.ts$/.test(id)) return 'data-questions-iprev';
          if (/\/src\/data\/bcbTargetedQuestions\.ts$/.test(id)) return 'data-questions-bcb';
          if (
            /\/src\/data\/(portuguesQuestions|expandedCuratedByArea|expandedCuratedPart2|additionalTargetedQuestions)\.ts$/.test(id)
          )
            return 'data-questions-geral';
          return undefined;
        },
      },
    },
  },
});
