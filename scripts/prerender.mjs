import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { AREA_PAGES } from '../src/data/areas.js';

const ROOT = process.cwd();
const DIST_DIR = join(ROOT, 'dist');
const SSR_DIR = join(ROOT, '.ssr-tmp');

const template = readFileSync(join(DIST_DIR, 'index.html'), 'utf-8');
const serverEntryUrl = pathToFileURL(join(SSR_DIR, 'entry-server.js')).href;
const { render } = await import(serverEntryUrl);

const routes = ['/', ...Object.keys(AREA_PAGES).map((slug) => `/${slug}`)];

for (const route of routes) {
  const slug = route.replace(/^\/+|\/+$/g, '');
  const area = slug ? AREA_PAGES[slug] : null;

  const appHtml = render(route);
  let html = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  if (area) {
    const canonicalUrl = `https://www.callgirllucknow.in/${area.slug}`;
    html = html
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${area.title}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
        `<meta name="description" content="${area.description}" />`
      )
      .replace(
        /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
        `<link rel="canonical" href="${canonicalUrl}" />`
      )
      .replace(
        /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
        `<meta property="og:url" content="${canonicalUrl}" />`
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
        `<meta property="og:title" content="${area.title}" />`
      );
  }

  const outDir = slug ? join(DIST_DIR, slug) : DIST_DIR;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html, 'utf-8');
  console.log(`Pre-rendered ${route} -> ${outDir}/index.html`);
}

rmSync(SSR_DIR, { recursive: true, force: true });
