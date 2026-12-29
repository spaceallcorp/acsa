/**
 * Extrai automaticamente todas as rotas registadas em src/app/app.routes.ts
 * usando a Compiler API do TypeScript (já presente em node_modules/typescript).
 *
 * Permite manter src/app/app.routes.ts como fonte única de verdade para:
 *   - pré-renderização estática (SSG) de todas as rotas públicas
 *   - geração de sitemap.xml
 *   - sincronização automática de redirects 301 e fallback SPA no .htaccess
 */
'use strict';

const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const DEFAULT_ROUTES_FILE = path.join(__dirname, '..', 'src', 'app', 'app.routes.ts');

function readStringLiteral(node) {
  if (!node) return null;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }
  return null;
}

function readBooleanLiteral(node) {
  if (!node) return null;
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  return null;
}

function getProp(objLiteral, propName) {
  if (!objLiteral || !ts.isObjectLiteralExpression(objLiteral)) return null;
  for (const prop of objLiteral.properties) {
    if (!ts.isPropertyAssignment(prop)) continue;
    const name = ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name)
      ? prop.name.text
      : null;
    if (name === propName) return prop.initializer;
  }
  return null;
}

function extractSeoData(routeObj) {
  const dataNode = getProp(routeObj, 'data');
  const seoNode = getProp(dataNode, 'seo');
  if (!seoNode || !ts.isObjectLiteralExpression(seoNode)) {
    return {};
  }

  return {
    description: readStringLiteral(getProp(seoNode, 'description')),
    image: readStringLiteral(getProp(seoNode, 'image')),
    type: readStringLiteral(getProp(seoNode, 'type')),
    noindex: readBooleanLiteral(getProp(seoNode, 'noindex')) === true,
    priority: readStringLiteral(getProp(seoNode, 'priority')),
    changefreq: readStringLiteral(getProp(seoNode, 'changefreq')),
  };
}

function findRoutesArray(sourceFile) {
  let routesArray = null;

  function visit(node) {
    if (routesArray) return;
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === 'routes' &&
      node.initializer &&
      ts.isArrayLiteralExpression(node.initializer)
    ) {
      routesArray = node.initializer;
      return;
    }
    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
  return routesArray;
}

function parseAppRoutes(routesFile = DEFAULT_ROUTES_FILE) {
  const source = fs.readFileSync(routesFile, 'utf8');
  const sourceFile = ts.createSourceFile(
    routesFile,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );

  const routesArray = findRoutesArray(sourceFile);
  if (!routesArray) {
    throw new Error(`Não foi possível encontrar "export const routes = [...]" em ${routesFile}`);
  }

  const publicStatic = [];
  const noindexStatic = [];
  const dynamicPrefixes = new Set();
  const redirects = [];

  for (const elem of routesArray.elements) {
    if (!ts.isObjectLiteralExpression(elem)) continue;

    const rawPath = readStringLiteral(getProp(elem, 'path'));
    if (rawPath === null) continue;

    const cleanPath = rawPath.replace(/^\/+|\/+$/g, '');
    if (cleanPath === '**') continue;

    const redirectTo = readStringLiteral(getProp(elem, 'redirectTo'));
    if (redirectTo !== null) {
      const cleanTarget = redirectTo.replace(/^\/+|\/+$/g, '');
      if (cleanPath) {
        redirects.push({
          from: cleanPath,
          to: cleanTarget ? `/${cleanTarget}` : '/',
        });
      }
      continue;
    }

    if (cleanPath.includes(':')) {
      const basePrefix = cleanPath.split('/')[0];
      if (basePrefix) {
        dynamicPrefixes.add(basePrefix);
      }
      continue;
    }

    const title = readStringLiteral(getProp(elem, 'title')) || '';
    const seo = extractSeoData(elem);
    const routePath = cleanPath ? `/${cleanPath}` : '/';

    const entry = {
      path: routePath,
      cleanPath,
      title,
      description: seo.description || '',
      image: seo.image || null,
      type: seo.type || 'webpage',
      noindex: seo.noindex === true,
      priority: seo.priority || null,
      changefreq: seo.changefreq || null,
    };

    if (entry.noindex) {
      noindexStatic.push(entry);
    } else {
      publicStatic.push(entry);
    }
  }

  return {
    publicStatic,
    noindexStatic,
    dynamicPrefixes: [...dynamicPrefixes],
    redirects,
  };
}

module.exports = { parseAppRoutes, DEFAULT_ROUTES_FILE };
