import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const Module = require('node:module');
const originalResolveFilename = Module._resolveFilename;

Module._resolveFilename = function resolveFilename(request, parent, isMain, options) {
  if (request.startsWith('.') && parent?.filename && !path.extname(request)) {
    const candidate = path.resolve(path.dirname(parent.filename), request);
    if (fsSync.existsSync(`${candidate}.ts`)) {
      request = `${request}.ts`;
    }
  }
  return originalResolveFilename.call(this, request, parent, isMain, options);
};

Module._extensions['.ts'] = function compileTypeScript(module, filename) {
  const source = fsSync.readFileSync(filename, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    fileName: filename,
  });
  module._compile(transpiled.outputText, filename);
};

const { SEO_METADATA, serializeJsonLd } = require('../src/data/seo.ts');

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const TARGETS = [
  ['index.html', SEO_METADATA.home],
  ['carte.html', SEO_METADATA.menu],
  ['a-propos.html', SEO_METADATA.about],
  ['+not-found.html', SEO_METADATA.notFound],
];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isSeoMetaTag(tag) {
  return (
    /\bname=["']description["']/i.test(tag) ||
    /\bname=["']robots["']/i.test(tag) ||
    /\bproperty=["']og:title["']/i.test(tag) ||
    /\bproperty=["']og:description["']/i.test(tag)
  );
}

function removeExistingSeo(head) {
  const withoutTitle = head.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '');
  const withoutMeta = withoutTitle.replace(/<meta\b[^>]*>/gi, (tag) =>
    isSeoMetaTag(tag) ? '' : tag,
  );
  return withoutMeta.replace(
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,
    '',
  );
}

function renderSeoTags(metadata) {
  const title = `<title data-rh="true">${escapeHtml(metadata.title)}</title>`;
  const description = `<meta data-rh="true" name="description" content="${escapeHtml(metadata.description)}"/>`;
  const ogTitle = `<meta data-rh="true" property="og:title" content="${escapeHtml(metadata.ogTitle)}"/>`;
  const ogDescription = `<meta data-rh="true" property="og:description" content="${escapeHtml(metadata.ogDescription)}"/>`;
  const robots = `<meta data-rh="true" name="robots" content="${escapeHtml(metadata.robots)}"/>`;
  const jsonLd = `<script data-rh="true" type="application/ld+json">${serializeJsonLd(metadata.jsonLd)}</script>`;
  return `${title}${description}${ogTitle}${ogDescription}${robots}${jsonLd}`;
}

for (const [filename, metadata] of TARGETS) {
  const filePath = path.join(DIST_DIR, filename);
  const html = await fs.readFile(filePath, 'utf8');
  const headMatch = html.match(/<head\b[^>]*>[\s\S]*?<\/head>/i);
  if (!headMatch || headMatch.index === undefined) {
    throw new Error(`Missing <head> in ${filename}`);
  }

  const head = headMatch[0];
  const cleanHead = removeExistingSeo(head);
  const injectedHead = cleanHead.replace(/<\/head>/i, `${renderSeoTags(metadata)}</head>`);
  const output = `${html.slice(0, headMatch.index)}${injectedHead}${html.slice(
    headMatch.index + head.length,
  )}`;
  await fs.writeFile(filePath, output);
}

console.log(`Injected static SEO into ${TARGETS.length} HTML files.`);
await fs.copyFile(path.join(DIST_DIR, '+not-found.html'), path.join(DIST_DIR, '404.html'));
console.log('Copied dist/+not-found.html to dist/404.html.');
