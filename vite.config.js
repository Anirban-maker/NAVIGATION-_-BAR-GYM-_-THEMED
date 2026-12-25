import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const IGNORE_DIRS = new Set(['node_modules', 'dist', '.git', '.gemini', 'design-specs']);

function findHtmlEntries(dir, entries = {}) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (item.isDirectory()) {
      if (IGNORE_DIRS.has(item.name)) continue;
      findHtmlEntries(path.join(dir, item.name), entries);
    } else if (item.isFile() && item.name.endsWith('.html')) {
      const fullPath = path.join(dir, item.name);
      const rel = path.relative(rootDir, fullPath).replace(/\\/g, '/');
      const key = rel.replace(/\.html$/, '').replace(/[\/]/g, '__');
      entries[key] = fullPath;
    }
  }
  return entries;
}

function copyStaticAssetsPlugin() {
  const copyFile = (relPath) => {
    const src = path.join(rootDir, relPath);
    const dest = path.join(rootDir, 'dist', relPath);
    if (!fs.existsSync(src)) return;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  };

  const walkCopy = (dir, matchFn) => {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      if (item.isDirectory()) {
        if (IGNORE_DIRS.has(item.name)) continue;
        walkCopy(path.join(dir, item.name), matchFn);
      } else if (item.isFile()) {
        const rel = path.relative(rootDir, path.join(dir, item.name)).replace(/\\/g, '/');
        if (matchFn(rel)) copyFile(rel);
      }
    }
  };

  return {
    name: 'copy-static-classic-assets',
    closeBundle() {
      // Preserve classic (non-module) script.js files, shared touch-motion assets, and linked markdown specs in dist/
      walkCopy(rootDir, (rel) => {
        if (rel === 'vite.config.js') return false;
        return (
          rel.endsWith('/script.js') ||
          rel.startsWith('shared/') ||
          rel.endsWith('.md') ||
          rel.endsWith('.png')
        );
      });
      const specsSrc = path.join(rootDir, 'design-specs');
      const specsDest = path.join(rootDir, 'dist', 'design-specs');
      if (fs.existsSync(specsSrc)) {
        fs.cpSync(specsSrc, specsDest, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  appType: 'mpa',
  server: {
    port: 5500,
    strictPort: false,
    open: false,
  },
  preview: {
    port: 4173,
    strictPort: false,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: findHtmlEntries(rootDir),
    },
  },
  plugins: [copyStaticAssetsPlugin()],
});
