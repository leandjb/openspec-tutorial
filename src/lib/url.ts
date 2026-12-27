export const SITE_URL = 'https://leandjb.github.io';
export const BASE_PATH = '/openspec-tutorial';

export function withBase(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${BASE_PATH}${normalizedPath}`;
}
