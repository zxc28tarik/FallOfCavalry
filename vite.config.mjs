import { defineConfig } from 'vite';
import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

// Runtime URLs such as assets/battle/<atlas>.png are resolved dynamically,
// so Vite's static import graph cannot discover all of these files.
let sourceRoot;
let buildOutput;

export default defineConfig({
  base: './',
  build: { assetsDir: 'bundles' },
  plugins: [{
    name: 'foc-runtime-assets',
    apply: 'build',
    configResolved(config) {
      sourceRoot = config.root;
      buildOutput = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const source = resolve(sourceRoot, 'assets');
      if (!existsSync(source)) return;
      const target = resolve(buildOutput, 'assets');
      mkdirSync(target, { recursive: true });
      cpSync(source, target, { recursive: true });
    },
  }],
});
