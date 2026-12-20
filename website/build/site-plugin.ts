import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Plugin } from 'vite';
import { enabledRoutes, routes } from '../src/config/routes.ts';
import { site } from '../src/config/site.ts';
import { HEAD_MARKER, renderHead } from './head.ts';
import { renderHeadersFile } from './headers.ts';

/** "/" → index.html, "/wishlist" → wishlist.html (Cloudflare Pages serves it at /wishlist). */
function htmlFileFor(routePath: string): string {
  return routePath === '/' ? 'index.html' : `${routePath.slice(1)}.html`;
}

function renderRobots(): string {
  // Crawlers must be allowed to fetch pages to see their noindex tag, so nothing is
  // disallowed here. Indexing is controlled by robots meta tags and X-Robots-Tag.
  const lines = ['User-agent: *', 'Allow: /'];
  if (site.indexing) lines.push('', `Sitemap: ${site.url}/sitemap.xml`);
  return `${lines.join('\n')}\n`;
}

function renderSitemap(): string {
  const urls = enabledRoutes
    .map((route) => `  <url><loc>${site.url}${route.path === '/' ? '/' : route.path}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/**
 * Static generation without a runtime: after Vite builds the SPA, write one HTML file
 * per enabled route with that page's metadata (so social previews are page-specific),
 * a 404.html, robots.txt, an optional sitemap and the security headers file.
 */
export function sitePlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'shesoffline:site',

    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },

    // In development, inject the homepage tags so the dev server matches production.
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        return context.server ? html.replace(HEAD_MARKER, renderHead(routes.home, site)) : html;
      },
    },

    async closeBundle() {
      const templatePath = path.join(outDir, 'index.html');
      const template = await readFile(templatePath, 'utf8').catch(() => null);
      if (!template?.includes(HEAD_MARKER)) return;

      const files: [string, string][] = [
        ...enabledRoutes.map((route): [string, string] => [
          htmlFileFor(route.path),
          template.replace(HEAD_MARKER, renderHead(route, site)),
        ]),
        // A top-level 404.html makes Cloudflare Pages return a real 404 status for unknown
        // paths. It loads the same app, which renders the not-found page.
        ['404.html', template.replace(HEAD_MARKER, renderHead(null, site))],
        ['robots.txt', renderRobots()],
        ['_headers', renderHeadersFile(site)],
      ];
      if (site.indexing) files.push(['sitemap.xml', renderSitemap()]);

      await Promise.all(files.map(([name, body]) => writeFile(path.join(outDir, name), body)));
    },
  };
}
