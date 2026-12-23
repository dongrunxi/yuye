import * as esbuild from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import './server.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));

const ctx = await esbuild.context({
  absWorkingDir: root,
  entryPoints: {
    app: 'src/main.js',
    admin: 'src/admin.js',
  },
  outdir: 'dist',
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: false,
  sourcemap: 'inline',
  legalComments: 'none',
  logLevel: 'info',
});
await ctx.watch();
console.log('[neon-rain] dev server ready · index.html + admin.html · edit src/ and refresh');
