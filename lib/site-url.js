export const SITE_ORIGIN = 'https://www.codesquad.ai';

export function siteUrl(path) {
  return new URL(path, SITE_ORIGIN).href;
}
