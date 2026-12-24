const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/**
 * Prefixes a root-relative path with the deployment base, so links and assets
 * also work under a subpath such as GitHub Pages' /repository/. External URLs,
 * mailto: links and #anchors are returned unchanged.
 */
export function withBase(path: string) {
  return path.startsWith("/") ? base + path : path;
}
