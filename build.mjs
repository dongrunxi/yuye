import * as esbuild from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const watch = process.argv.includes('--watch');

const options = {
  absWorkingDir: root,
  entryPoints: {
    app: 'src/main.js',
    admin: 'src/admin.js',
  },
  outdir: 'dist',
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: !watch,
  sourcemap: watch ? 'inline' : false,
  legalComments: 'none',
  logLevel: 'info',
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  console.log('[neon-rain] watching src/ ...');
} else {
  const start = performance.now();
  await esbuild.build(options);
  console.log(`[neon-rain] built dist/app.js + dist/admin.js in ${(performance.now() - start).toFixed(0)}ms`);
}
