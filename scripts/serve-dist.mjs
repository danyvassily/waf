import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

async function isFile(filePath) {
  try {
    const stat = await fs.stat(filePath);
    return stat.isFile();
  } catch {
    return false;
  }
}

async function resolveTarget(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split('?')[0] ?? '/');
  const normalized = path.posix.normalize(cleanPath);
  if (normalized.includes('..')) {
    return { status: 400, filePath: null };
  }

  const relative = normalized.replace(/^\/+/, '');
  const candidates =
    relative === ''
      ? [path.join(distDir, 'index.html')]
      : [
          path.join(distDir, relative),
          path.join(distDir, `${relative}.html`),
          path.join(distDir, relative, 'index.html'),
        ];

  const distPrefix = `${distDir}${path.sep}`;
  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (!resolved.startsWith(distPrefix)) continue;
    if (await isFile(resolved)) {
      return { status: 200, filePath: resolved };
    }
  }

  const notFound = path.join(distDir, '+not-found.html');
  if (await isFile(notFound)) {
    return { status: 404, filePath: notFound };
  }

  return { status: 404, filePath: null };
}

const server = http.createServer(async (req, res) => {
  try {
    const { status, filePath } = await resolveTarget(req.url ?? '/');
    if (!filePath) {
      res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(status === 400 ? 'Bad Request' : 'Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] ?? 'application/octet-stream';
    const isHashedAsset =
      filePath.includes(`${path.sep}_expo${path.sep}static${path.sep}`) ||
      filePath.includes(`${path.sep}assets${path.sep}`);
    const cacheControl =
      ext === '.html'
        ? 'no-cache'
        : isHashedAsset
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=3600';
    const content = await fs.readFile(filePath);
    res.writeHead(status, {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(content);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
});

server.listen(port, host, () => {
  console.log(`Serving ${distDir} at http://${host}:${port}`);
});
