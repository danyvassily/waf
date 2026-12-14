import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { chromium } from '@playwright/test';

const PORT = Number(process.env.QA_PORT ?? 4189);
const BASE_URL = `http://127.0.0.1:${PORT}`;
const OUT_DIR = path.resolve(process.cwd(), 'qa-screenshots');

const CAPTURE_MATRIX = [
  { slug: 'home', route: '/' },
  { slug: 'carte', route: '/carte' },
  { slug: 'a-propos', route: '/a-propos' },
];

const VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 568, dpr: 2 },
  { name: 'mobile-393', width: 393, height: 852, dpr: 2 },
  { name: 'tablet-768', width: 768, height: 1024, dpr: 2 },
  { name: 'desktop-1440', width: 1440, height: 900, dpr: 1 },
];

async function waitForServer(url, timeoutMs = 15000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status === 200) return;
    } catch {
      // waiting
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Static server did not respond at ${url}`);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const server = spawn('node', ['scripts/serve-dist.mjs'], {
    env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1' },
    stdio: 'ignore',
  });

  try {
    await waitForServer(BASE_URL);
    const browser = await chromium.launch();
    const records = [];

    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.dpr,
      });
      const page = await context.newPage();

      for (const item of CAPTURE_MATRIX) {
        const pageErrors = [];
        page.removeAllListeners('pageerror');
        page.on('pageerror', (err) => pageErrors.push(err.message));

        const res = await page.goto(`${BASE_URL}${item.route}`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(120);

        const metrics = await page.evaluate(() => ({
          title: document.title,
          docScrollWidth: document.documentElement.scrollWidth,
          docClientWidth: document.documentElement.clientWidth,
          bodyScrollWidth: document.body.scrollWidth,
          bodyClientWidth: document.body.clientWidth,
          imagesLoaded: Array.from(document.querySelectorAll('img')).filter(
            (img) => img.complete && img.naturalWidth > 0,
          ).length,
          imagesTotal: document.querySelectorAll('img').length,
        }));

        const filename = `${item.slug}__${vp.name}.png`;
        const filePath = path.join(OUT_DIR, filename);
        await page.screenshot({ path: filePath, fullPage: true });
        const buf = await fs.readFile(filePath);
        const sha256 = crypto.createHash('sha256').update(buf).digest('hex');

        records.push({
          route: item.route,
          viewport: `${vp.width}x${vp.height}`,
          dpr: vp.dpr,
          status: res?.status() ?? 0,
          overflowPx: Math.max(0, metrics.docScrollWidth - metrics.docClientWidth),
          imagesLoaded: `${metrics.imagesLoaded}/${metrics.imagesTotal}`,
          pageErrors,
          file: `qa-screenshots/${filename}`,
          bytes: buf.length,
          sha256,
          pass:
            (res?.status() ?? 0) === 200 &&
            metrics.docScrollWidth <= metrics.docClientWidth + 1 &&
            pageErrors.length === 0 &&
            metrics.imagesLoaded === metrics.imagesTotal,
        });
      }

      await context.close();
    }

    // Capture 404 at desktop-1440
    const ctx404 = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page404 = await ctx404.newPage();
    const res404 = await page404.goto(`${BASE_URL}/page-inexistante`, { waitUntil: 'networkidle' });
    const file404 = path.join(OUT_DIR, 'not-found__desktop-1440.png');
    await page404.screenshot({ path: file404, fullPage: true });
    const buf404 = await fs.readFile(file404);
    records.push({
      route: '/page-inexistante',
      viewport: '1440x900',
      dpr: 1,
      status: res404?.status() ?? 0,
      overflowPx: 0,
      imagesLoaded: 'n/a',
      pageErrors: [],
      file: 'qa-screenshots/not-found__desktop-1440.png',
      bytes: buf404.length,
      sha256: crypto.createHash('sha256').update(buf404).digest('hex'),
      pass: (res404?.status() ?? 0) === 404,
    });
    await ctx404.close();

    await browser.close();

    const manifest = {
      generatedAt: new Date().toISOString(),
      os: `${os.platform()} ${os.release()} (${os.arch()})`,
      browser: 'Playwright Chromium (emulated — NOT physical mobile device)',
      totalCaptures: records.length,
      allPassed: records.every((r) => r.pass),
      records,
    };

    await fs.writeFile(
      path.join(OUT_DIR, 'manifest.json'),
      `${JSON.stringify(manifest, null, 2)}
`,
      'utf8',
    );
    console.log(JSON.stringify(manifest, null, 2));
    if (!manifest.allPassed) {
      process.exitCode = 1;
    }
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
