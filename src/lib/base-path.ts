/**
 * The site can be served from a sub-folder (e.g. GitHub Pages serves it at
 * /viktron-website/). Vite's `base` sets BASE_URL; these helpers keep public
 * assets and routes working wherever the site is hosted.
 */
const BASE = import.meta.env.BASE_URL;

/** Prefix a root-relative public path ("/images/x.webp") with the deploy base. */
export function withBase(path: string): string {
  return path.startsWith('/') ? `${BASE}${path.slice(1)}` : path;
}

/** Basename for React Router: "/" locally, "/viktron-website" on GitHub Pages. */
export const ROUTER_BASENAME = BASE.replace(/\/+$/, '') || '/';

/** Current pathname without the deploy base, e.g. "/admin". */
export function appPathname(): string {
  const { pathname } = window.location;
  return ROUTER_BASENAME !== '/' && pathname.startsWith(ROUTER_BASENAME)
    ? pathname.slice(ROUTER_BASENAME.length) || '/'
    : pathname;
}
