#!/usr/bin/env node
/**
 * Auditoria segura (somente leitura) de media estática em public/.
 * Lista ficheiros potencialmente órfãos, duplicados por formato e nomes fora do padrão kebab-case.
 *
 * Uso:
 *   node scripts/audit-unused-media.js
 *   node scripts/audit-unused-media.js --used-urls=firestore-urls.txt
 *
 * Passe um ficheiro de texto/JSON exportado do Firestore em --used-urls para
 * excluir automaticamente imagens referenciadas em artigos, notícias ou produtos dinâmicos.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SYSTEM_ROOT_FILES = new Set([
  '.htaccess',
  'robots.txt',
  'sitemap.xml',
  'favicon.ico',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'site.webmanifest',
]);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function formatMB(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function main() {
  const extraArg = process.argv.find((a) => a.startsWith('--used-urls='));
  let extraCorpus = '';
  if (extraArg) {
    const extraPath = path.resolve(ROOT, extraArg.split('=')[1]);
    if (fs.existsSync(extraPath)) {
      extraCorpus = fs.readFileSync(extraPath, 'utf8');
      console.log(`Referências externas carregadas de: ${path.relative(ROOT, extraPath)}`);
    } else {
      console.warn(`Aviso: ficheiro não encontrado: ${extraPath}`);
    }
  }

  const codeFiles = [
    ...walk(path.join(ROOT, 'src')),
    ...walk(path.join(ROOT, 'scripts')),
    path.join(ROOT, 'angular.json'),
    path.join(PUBLIC_DIR, 'site.webmanifest'),
  ].filter((f) => fs.existsSync(f) && /\.(ts|html|css|scss|js|json|webmanifest)$/.test(f));

  const corpus = codeFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n') + '\n' + extraCorpus;

  const publicFiles = walk(PUBLIC_DIR).map((full) => ({
    full,
    rel: path.relative(PUBLIC_DIR, full),
    size: fs.statSync(full).size,
  }));

  const unused = [];
  const used = [];
  for (const file of publicFiles) {
    if (SYSTEM_ROOT_FILES.has(file.rel) || file.rel.startsWith('i18n/')) {
      used.push(file);
      continue;
    }
    const base = path.basename(file.rel);
    if (corpus.includes(file.rel) || corpus.includes(base)) {
      used.push(file);
    } else {
      unused.push(file);
    }
  }

  const unusedBytes = unused.reduce((acc, f) => acc + f.size, 0);
  const usedBytes = used.reduce((acc, f) => acc + f.size, 0);

  console.log('\n=== RESUMO DE MEDIA EM public/ ===');
  console.log(`Total:      ${publicFiles.length} ficheiros (${formatMB(usedBytes + unusedBytes)})`);
  console.log(`Em uso:     ${used.length} ficheiros (${formatMB(usedBytes)})`);
  console.log(`Candidatos: ${unused.length} ficheiros sem referência no código (${formatMB(unusedBytes)})`);

  console.log('\n=== TOP 20 CANDIDATOS A LIMPEZA (VERIFICAR NO FIRESTORE ANTES DE APAGAR) ===');
  unused
    .sort((a, b) => b.size - a.size)
    .slice(0, 20)
    .forEach((f) => {
      console.log(`  ${String(Math.round(f.size / 1024)).padStart(6)} KB | ${f.rel}`);
    });

  const nonKebab = publicFiles.filter((f) => /[\sÀ-ÿ()\[\]#%&+A-Z]/.test(f.rel) && !SYSTEM_ROOT_FILES.has(f.rel));
  console.log(`\nFicheiros com maiúsculas/espaços/caracteres especiais: ${nonKebab.length}`);
}

main();
