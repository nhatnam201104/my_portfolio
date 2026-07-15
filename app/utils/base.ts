/**
 * Prefixes a root-relative path with the app's base path
 * (Vite `base`, e.g. "/porfolio/"). Use for static assets in /public
 * and for raw <a> hrefs — Remix <Link> already handles the basename.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path}`;
}
