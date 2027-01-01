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
        // Só o Three.js vira chunk manual (cache estável entre deploys).
        // Os arquivos de dados pesados (apostilas, questões, Vade Mecum...)
        // NÃO devem ser listados aqui: com manualChunks, o Rollup hospeda
        // os módulos compartilhados (syllabus, contestEngine etc.) dentro
        // do chunk de dados, e o chunk inteiro acabava pré-carregado na
        // página inicial (~780 KB de apostilas antes do primeiro clique).
        // Sem a lista, o code-splitting natural mantém cada acervo no
        // chunk lazy da tela que o usa.
        manualChunks(id) {
          if (id.includes('node_modules/three/')) return 'three';
          // Acervos de questões em chunks próprios: cache estável e
          // download só ao abrir Questões/Simulados. (Apostilas ficam
          // fora da lista pelo motivo explicado acima.)
          if (/\/src\/data\/(importedPdfExams|realExams|curatedQuestions|contestTargetedQuestions|extraQuestions)\.ts$/.test(id)) return 'data-exams';
          if (/\/src\/data\/enemItaOabQuestions\.ts$/.test(id)) return 'data-enem-ita-oab';
          if (/\/src\/data\/pdfBookQuestions\.(ts|json)$/.test(id)) return 'data-pdf-books';
          if (/\/src\/data\/vadeMecum\.ts$/.test(id)) return 'data-vademecum';
          if (/\/src\/data\/driveCatalog\.ts$/.test(id)) return 'data-drive';
          return undefined;
        },
      },
    },
  },
});
