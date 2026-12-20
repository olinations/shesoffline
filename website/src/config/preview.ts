/**
 * Preview mode shows unfinished features (unconfigured links, placeholder products and
 * unreviewed legal text) so they can be checked locally with `npm run dev:preview`.
 * Production builds never set it, so visitors only ever see finished, configured features.
 *
 * Read from Vite's env in the browser and from process.env when Node loads this file
 * at build time.
 */
const env: Partial<Record<string, unknown>> = import.meta.env ?? process.env;

export const previewUnfinished = env.VITE_PREVIEW_UNFINISHED === 'true';
