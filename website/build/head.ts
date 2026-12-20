import { documentTitle, type RouteMeta } from '../src/config/routes.ts';
import type { SiteConfig } from '../src/config/types.ts';

export const HEAD_MARKER = '<!-- site:head -->';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function absoluteUrl(site: SiteConfig, path: string): string {
  return new URL(path, `${site.url}/`).href;
}

/**
 * Head tags for one page: title, description, canonical, robots, Open Graph and
 * Twitter/X card. Pass `null` for the 404 page, which is never indexed or canonical.
 */
export function renderHead(route: RouteMeta | null, site: SiteConfig): string {
  const title = route ? documentTitle(route) : `Page not found · ${site.brandName}`;
  const description = route?.description ?? site.social.description;
  const image = route?.image ?? site.social.image;
  const url = route ? absoluteUrl(site, route.path) : null;
  const noindex = !route || !site.indexing;

  type Tag = [name: 'meta' | 'link', attributes: Record<string, string>];
  const meta = (key: 'name' | 'property', id: string, content: string): Tag => [
    'meta',
    { [key]: id, content },
  ];
  const imageUrl = absoluteUrl(site, image.src);

  const tags: Tag[] = [
    meta('name', 'description', description),
    meta('name', 'theme-color', site.themeColor),
  ];
  if (noindex) tags.push(meta('name', 'robots', 'noindex, nofollow'));
  if (url) tags.push(['link', { rel: 'canonical', href: url }]);
  tags.push(
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', site.brandName),
    meta('property', 'og:locale', site.locale),
    meta('property', 'og:title', route?.key === 'home' ? site.social.title : title),
    meta('property', 'og:description', description),
  );
  if (url) tags.push(meta('property', 'og:url', url));
  tags.push(
    meta('property', 'og:image', imageUrl),
    meta('property', 'og:image:width', String(image.width)),
    meta('property', 'og:image:height', String(image.height)),
    meta('property', 'og:image:alt', image.alt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', imageUrl),
  );

  const rendered = tags.map(([tag, attributes]) => {
    const attrs = Object.entries(attributes)
      .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
      .join(' ');
    return `<${tag} ${attrs} />`;
  });

  return [`<title>${escapeHtml(title)}</title>`, ...rendered].join('\n    ');
}
