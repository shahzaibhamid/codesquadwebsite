import { discoverySections } from '../lib/discovery';
import { SITE_ORIGIN } from '../lib/site-url';

export const revalidate = 300;

export default async function sitemap() {
  const sections = await discoverySections();
  return Object.values(sections).flat()
    .filter(page => new URL(page.url).origin === SITE_ORIGIN)
    .map(({ url }) => ({ url }));
}
