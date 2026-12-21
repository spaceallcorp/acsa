#!/usr/bin/env node
/**
 * Otimizador e validador de media estática em public/.
 *
 * Funcionalidades:
 *  - Remove blocos <metadata> / <i:pgf> (Adobe Illustrator) e comentários de todos os .svg
 *  - Alerta sobre imagens acima do limite recomendado (300 KB por defeito)
 *  - Alerta sobre nomes de ficheiros fora do padrão kebab-case minúsculo
 *
 * Uso:
 *   npm run media:optimize           (otimiza SVGs + gera relatório)
 *   node scripts/optimize-media.js --check   (apenas verifica sem modificar)
 *   node scripts/optimize-media.js --max-kb=250
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SYSTEM_FILES = new Set([
  '.htaccess',
  'robots.txt',
  'sitemap.xml',
  'favicon.ico',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'site.webmanifest',
]);

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg']);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const maxKbArg = process.argv.find((a) => a.startsWith('--max-kb='));
  const maxKb = maxKbArg ? Number(maxKbArg.split('=')[1]) || 300 : 300;
  const maxBytes = maxKb * 1024;

  const files = walk(PUBLIC_DIR);
  let svgsOptimized = 0;
  let bytesSaved = 0;
  const oversized = [];
  const badNames = [];

  for (const full of files) {
    const rel = path.relative(PUBLIC_DIR, full);
    const ext = path.extname(rel).toLowerCase();

    if (ext === '.svg') {
      const orig = fs.readFileSync(full, 'utf8');
      const cleaned = orig
        .replace(/<metadata\b[\s\S]*?<\/metadata>/gi, '')
        .replace(/<i:pgf\b[\s\S]*?<\/i:pgf>/gi, '')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/\n\s*\n+/g, '\n');

      if (cleaned.length < orig.length) {
        bytesSaved += orig.length - cleaned.length;
        svgsOptimized++;
        if (!checkOnly) {
          fs.writeFileSync(full, cleaned, 'utf8');
        }
      }
    }

    const size = fs.statSync(full).size;
    if (IMAGE_EXTS.has(ext) && size > maxBytes) {
      oversized.push({ rel, kb: Math.round(size / 1024) });
    }

    if (!SYSTEM_FILES.has(rel) && !rel.startsWith('i18n/') && /[\sÀ-ÿ()\[\]#%&+A-Z]/.test(rel)) {
      badNames.push(rel);
    }
  }

  console.log(`\n=== MEDIA OPTIMIZE (${checkOnly ? 'CHECK ONLY' : 'APPLY'}) ===`);
  console.log(`SVGs otimizados: ${svgsOptimized} (${(bytesSaved / 1024).toFixed(1)} KB poupados)`);
  console.log(`Imagens acima de ${maxKb} KB: ${oversized.length}`);
  oversized
    .sort((a, b) => b.kb - a.kb)
    .slice(0, 15)
    .forEach((f) => console.log(`  ${String(f.kb).padStart(6)} KB | ${f.rel}`));

  console.log(`Ficheiros fora do padrão kebab-case: ${badNames.length}`);
}

main();
