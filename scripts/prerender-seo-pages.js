import React from 'react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToPipeableStream } from 'react-dom/server';
import { Writable } from 'node:stream';
import { StaticRouter } from 'react-router-dom';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));
const renderMarkup = (element) => new Promise((resolve, reject) => {
  let markup = '';
  const output = new Writable({
    write(chunk, encoding, callback) {
      markup += chunk.toString();
      callback();
    },
  });
  output.once('error', reject);
  output.once('finish', () => resolve(markup));
  let stream;
  stream = renderToPipeableStream(element, {
    onAllReady: () => stream.pipe(output),
    onShellError: reject,
    onError: reject,
  });
});

const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', ssr: { resolve: { conditions: ['import'], externalConditions: ['import'] } } });

try {
  const [
    { default: App },
    seo,
    { buildStructuredData },
    { personalInfo },
    { projectsData },
  ] = await Promise.all([
    vite.ssrLoadModule('/src/app/App.jsx'),
    vite.ssrLoadModule('/src/shared/seo/seoPages.js'),
    vite.ssrLoadModule('/src/shared/seo/structuredData.js'),
    vite.ssrLoadModule('/src/shared/constants/personalInfo.js'),
    vite.ssrLoadModule('/src/features/projects/data/projectsData.js'),
  ]);
  const shell = await readFile(path.join(dist, 'index.html'), 'utf8');
  const pages = [...seo.seoPages, seo.notFoundSeo];
  const headFor = (page) => {
    const url = page.noindex ? `${seo.SITE_URL}/404` : `${seo.SITE_URL}${page.path}`;
    const canonical = page.noindex ? '' : `<link rel="canonical" href="${escapeHtml(url)}" />`;
    const robots = page.noindex ? '<meta name="robots" content="noindex,follow" />' : '';
    const schema = buildStructuredData({ page, siteUrl: seo.SITE_URL, personalInfo, projectsData });
    const jsonLd = schema
      ? `<script type="application/ld+json" data-seo-jsonld>${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`
      : '';
    const articleDate = page.publishedTime ? `<meta property="article:published_time" content="${escapeHtml(page.publishedTime)}" />` : '';
    return `<!-- SEO_HEAD_START -->
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="author" content="POAKA KAMTO YOANN DARIL" />
    ${canonical}${robots}
    ${jsonLd}
    <meta property="og:type" content="${escapeHtml(page.type)}" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:site_name" content="Yoann_DEV" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:url" content="${escapeHtml(url)}" />
    <meta property="og:image" content="${seo.OG_IMAGE_URL}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(seo.OG_IMAGE_ALT)}" />
    ${articleDate}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${seo.OG_IMAGE_URL}" />
    <meta name="twitter:image:alt" content="${escapeHtml(seo.OG_IMAGE_ALT)}" />
    <!-- SEO_HEAD_END -->`;
  };

  for (const page of pages) {
    const location = page.noindex ? '/__not_found__' : page.path;
    const markup = await renderMarkup(React.createElement(App, { router: StaticRouter, location }));
    let html = shell.replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/, headFor(page));
    html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    if (!html.includes(markup)) throw new Error(`Could not inject prerendered markup for ${page.path}`);
    const output = page.noindex ? path.join(dist, '404.html') : page.path === '/' ? path.join(dist, 'index.html') : path.join(dist, `${page.path.slice(1)}.html`);
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, html, 'utf8');
    console.log(`Prerendered ${page.path} -> ${path.relative(dist, output)}`);
  }

  // Generate sitemap.xml and robots.txt in dist/ from the single SITE_URL source
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${seo.seoPages
    .map((page) => `  <url><loc>${escapeHtml(`${seo.SITE_URL}${page.path}`)}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  await writeFile(path.join(dist, 'sitemap.xml'), sitemapXml, 'utf8');
  await writeFile(
    path.join(dist, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${seo.SITE_URL}/sitemap.xml\n`,
    'utf8'
  );
  console.log(`Generated sitemap.xml and robots.txt for ${seo.SITE_URL}`);
} finally {
  await vite.close();
}
