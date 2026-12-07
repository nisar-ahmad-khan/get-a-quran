import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { getPageMetadata, getPagePath } from '../src/seo.js';

const distDirectory = path.resolve('dist');
const template = await readFile(path.join(distDirectory, 'index.html'), 'utf8');
const pages = [
  { page: 'home', language: 'en' },
  { page: 'about-us', language: 'en' },
  { page: 'support-mission', language: 'en' },
  { page: 'request', language: 'en' },
  { page: 'home', language: 'ur' },
  { page: 'about-us', language: 'ur' },
  { page: 'support-mission', language: 'ur' },
  { page: 'request', language: 'ur' },
];

const escapeAttribute = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const server = await createServer({
  configFile: path.resolve('vite.config.js'),
  mode: 'production',
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');

  for (const { page, language } of pages) {
    const metadata = getPageMetadata(page, language);
    const appHtml = renderToString(
      createElement(App, { initialPage: page, initialLang: language }),
    );
    const alternateTags = metadata.alternates
      .map(
        ({ language: alternateLanguage, href }) =>
          `<link rel="alternate" hreflang="${alternateLanguage}" href="${escapeAttribute(href)}" />`,
      )
      .join('\n    ');
    const html = template
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
      .replace('<html lang="en">', `<html lang="${language}" dir="${language === 'ur' ? 'rtl' : 'ltr'}">`)
      .replace('<!-- SEO_ALTERNATES -->', alternateTags)
      .replaceAll('__SEO_TITLE__', escapeAttribute(metadata.title))
      .replaceAll('__SEO_DESCRIPTION__', escapeAttribute(metadata.description))
      .replaceAll('__SEO_CANONICAL__', escapeAttribute(metadata.canonical))
      .replaceAll('__SEO_LOCALE__', metadata.locale)
      .replaceAll('__SEO_IMAGE__', escapeAttribute(metadata.image));
    const relativePath = getPagePath(page, language);
    const outputPath = relativePath.endsWith('/')
      ? path.join(distDirectory, relativePath.replace(/^\/|\/$/g, ''), 'index.html')
      : path.join(
          distDirectory,
          `${relativePath.replace(/^\/|\/$/g, '') || 'index'}.html`,
        );

    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
  }
} finally {
  await server.close();
}
