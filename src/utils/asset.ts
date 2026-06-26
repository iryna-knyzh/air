// Resolves a path under /public against Vite's BASE_URL so assets work
// regardless of where the app is mounted.
export function asset(path: string): string {
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

  return `${base}/${path.replace(/^\//, '')}`;
}
