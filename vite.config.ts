import { fileURLToPath } from 'node:url';
import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    react(),
    // Vangnet voor oudere iPads/iPhones die niet meer naar iOS 15+ kunnen updaten.
    legacy({
      targets: ['safari >= 12', 'ios >= 12'],
      // De plugin geeft de moderne bundel alleen aan browsers met import.meta.resolve (Safari 16.4+);
      // oudere Safari-versies draaien op de legacy-bundel.
      modernTargets: ['safari >= 15', 'ios >= 15', 'chrome >= 100', 'firefox >= 100', 'edge >= 100'],
    }),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'tests/unit/**/*.test.ts'],
  },
});
