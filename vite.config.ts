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
        manualChunks: {
          three: ['three'],
          'data-guides': [
            './src/data/detailedGuidesPart1',
            './src/data/detailedGuidesPart2',
            './src/data/extraGuides',
            './src/data/studyLibrary',
          ],
          'data-exams': [
            './src/data/importedPdfExams',
            './src/data/realExams',
            './src/data/curatedQuestions',
            './src/data/extraQuestions',
          ],
        },
      },
    },
  },
});
