import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Manifesto para o botão "Baixar para offline" (src/services/offlineCache.ts):
 * lista cada asset do build com tamanho e grafo de imports, para a página
 * calcular o fechamento (shell + telas de Questões/Simulados + grupos de
 * questões do concurso ativo) e guardar exatamente esses arquivos no
 * Cache Storage. buildId muda quando qualquer nome com hash muda — é o que
 * permite ao botão mostrar "atualização disponível".
 */
function offlineManifestPlugin(): Plugin {
  return {
    name: 'offline-manifest',
    generateBundle(_options, bundle) {
      const assets = Object.values(bundle).map((item) => ({
        file: item.fileName,
        size:
          item.type === 'chunk'
            ? Buffer.byteLength(item.code)
            : typeof item.source === 'string'
              ? Buffer.byteLength(item.source)
              : item.source.byteLength,
        imports: item.type === 'chunk' ? item.imports : [],
        dynamicImports: item.type === 'chunk' ? item.dynamicImports : [],
        isEntry: item.type === 'chunk' ? item.isEntry : false,
      }));
      // Arquivos públicos do shell + imagens de questões (fora do bundle).
      const publicFiles: { file: string; size: number }[] = [];
      const shellFiles = [
        'index.html',
        'manifest.webmanifest',
        'icon.svg',
        'icon-192.png',
        'icon-512.png',
        'icon-maskable-512.png',
        'apple-touch-icon.png',
      ];
      for (const file of shellFiles) {
        try {
          publicFiles.push({ file, size: statSync(join('public', file)).size });
        } catch {
          // index.html é gerado pelo build, não fica em public/.
          if (file === 'index.html') publicFiles.push({ file, size: 0 });
        }
      }
      try {
        for (const name of readdirSync(join('public', 'questions'))) {
          publicFiles.push({
            file: `questions/${name}`,
            size: statSync(join('public', 'questions', name)).size,
          });
        }
      } catch {
        // Sem imagens públicas: nada a adicionar.
      }
      let hash = 5381;
      const fingerprint = assets.map((asset) => asset.file).sort().join('|');
      for (let i = 0; i < fingerprint.length; i++) {
        hash = ((hash << 5) + hash + fingerprint.charCodeAt(i)) >>> 0;
      }
      this.emitFile({
        type: 'asset',
        fileName: 'offline-manifest.json',
        source: JSON.stringify({ buildId: hash.toString(36), assets, publicFiles }),
      });
    },
    // index.html só existe pronto depois da escrita (o generateBundle não
    // o vê e registrava tamanho 0, subestimando o pacote offline), e o
    // próprio manifesto também é baixado pelo plano. Corrige os dois
    // tamanhos no arquivo já emitido.
    writeBundle(options) {
      try {
        const dir = options.dir ?? 'dist';
        const manifestPath = join(dir, 'offline-manifest.json');
        const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as {
          publicFiles: { file: string; size: number }[];
        };
        const indexEntry = manifest.publicFiles.find((entry) => entry.file === 'index.html');
        if (indexEntry) indexEntry.size = statSync(join(dir, 'index.html')).size;
        let manifestEntry = manifest.publicFiles.find(
          (entry) => entry.file === 'offline-manifest.json'
        );
        if (!manifestEntry) {
          manifestEntry = { file: 'offline-manifest.json', size: 0 };
          manifest.publicFiles.push(manifestEntry);
        }
        // O tamanho do manifesto inclui o próprio número: iterar até o
        // comprimento estabilizar (converge em 1–2 voltas).
        let serialized = JSON.stringify(manifest);
        for (let i = 0; i < 3; i++) {
          manifestEntry.size = Buffer.byteLength(serialized);
          const next = JSON.stringify(manifest);
          if (next.length === serialized.length) {
            serialized = next;
            break;
          }
          serialized = next;
        }
        writeFileSync(manifestPath, serialized);
      } catch {
        // Sem manifesto legível o build continua; o plano offline apenas
        // volta a subestimar index.html/manifesto em ~18 kB.
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), offlineManifestPlugin()],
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
        // As folhas de questões são alcançadas só via dynamic import do
        // questionEngine, agrupadas por concurso (questionBankGroups.ts):
        // quem estuda IBGE não baixa os chunks de IPREV/BCB e vice-versa.
        // Os nomes abaixo espelham QUESTION_BANK_GROUP_CHUNK_PREFIX, usados
        // pelo download offline para localizar os arquivos de cada grupo.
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
          // Grupos do banco de questões (um chunk por grupo do
          // questionBankGroups): cache granular e download só do concurso
          // ativo ao abrir Questões/Simulados.
          if (
            /\/src\/data\/(portuguesQuestions|expandedCuratedByArea|expandedCuratedPart2|contestTargetedQuestions|additionalTargetedQuestions)\.ts$/.test(
              id,
            )
          )
            return 'data-questions-comum';
          if (/\/src\/data\/focusedStudyAdditions\.ts$/.test(id)) return 'data-questions-focado';
          if (/\/src\/data\/(bcbTargetedQuestions|bcbQuestoesTreino2|curatedQuestions|bcbSimCadernoA|bcbSimCadernoB|bcbSimCadernoC|bcbSimExclusiveSimulados|bcbQualidadeBanco)\.ts$/.test(id))
            return 'data-questions-bcb';
          if (
            /\/src\/data\/(ibgeVerticalizedQuestions|ibgeChallengeQuestions|ibgeBulkQuestions|ibgeHardQuestions|ibgeHardTecnicosA|ibgeHardTecnicosB|ibgeHardTecnicosC|ibgeHardMatematicaA|ibgeHardMatematicaB|ibgeHardPortugues|ibgeCesQuestions|ibgeCesTecnicosA|ibgeCesTecnicosB|ibgeCesMatematica|ibgeCesPortugues|ibgeCes2Questions|ibgeCes2Tecnicos|ibgeCes2Matematica|ibgeCes2Portugues|ibgeCes3Questions|ibgeCes3Tecnicos|ibgeCes3Matematica|ibgeCes3Portugues|ibgeCes4Questions|ibgeCes4Tecnicos|ibgeCes4Matematica|ibgeCes4Portugues|ibgeCes4Seed|ibgeSeedShared|ibgeExclusiveSimulados|ibgeSimTecnicos|ibgeSimMatematica|ibgeSimPortugues)\.ts$/.test(
              id,
            )
          )
            return 'data-questions-ibge';
          if (/\/src\/data\/(iprevVerticalizedQuestions|iprevTargetedQuestions|iprevQuestoesTreino2|iprevSimTypes|iprevSimPortugues|iprevSimMatematica|iprevSimMaranhao|iprevSimInformatica|iprevSimEspecificos|iprevSimCadernos|iprevSimCadernoC)\.ts$/.test(id))
            return 'data-questions-iprev';
          if (/\/src\/data\/(realExams|importedPdfExams|enemItaOabQuestions)\.ts$/.test(id))
            return 'data-provas-reais';
          if (/\/src\/data\/pdfBookPortugues\.json$/.test(id)) return 'data-pdf-portugues';
          if (/\/src\/data\/pdfBookRlm\.json$/.test(id)) return 'data-pdf-rlm';
          if (/\/src\/data\/(vadeMecum|lawQuestionGenerator)\.ts$/.test(id)) return 'data-vade-mecum';
          if (/\/src\/data\/extraQuestions\.ts$/.test(id)) return 'data-geradores-extras';
          if (/\/src\/data\/(enemAutoraisHumanasGeo|enemItaAutoraisNaturezaIngles|oabAutorais)\.ts$/.test(id))
            return 'data-questions-secundarios';
          if (/\/src\/data\/driveCatalog\.ts$/.test(id)) return 'data-drive';
          return undefined;
        },
      },
    },
  },
});
