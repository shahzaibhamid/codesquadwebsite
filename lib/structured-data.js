import { siteUrl } from './site-url';

export const organization = {
  '@type': 'Organization',
  '@id': siteUrl('/#organization'),
  name: 'CodeSquad',
  url: siteUrl('/'),
};

export const homepageIdentity = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      ...organization,
      logo: siteUrl('/icon.png'),
      sameAs: ['https://www.linkedin.com/company/codesquad.ai/'],
    },
    {
      '@type': 'WebSite',
      '@id': siteUrl('/#website'),
      name: organization.name,
      url: organization.url,
      publisher: { '@id': organization['@id'] },
    },
  ],
};

// The dashboard stores the displayed publication date as text. Keep day
// precision and omit ambiguous values rather than inventing a posting time.
function publicationDay(value) {
  const text = value?.trim();
  if (!text) return;
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(text);
  if (!iso && !/^[A-Za-z]+ \d{1,2}, \d{4}$/.test(text)) return;
  const date = new Date(iso ? text + 'T00:00:00Z' : text + ' UTC');
  if (Number.isNaN(date.getTime())) return;
  const day = date.toISOString().slice(0, 10);
  const label = date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
  if (text === day || text === label) return day;
}

export function blogPosting(post) {
  const url = siteUrl('/blog/' + encodeURIComponent(post.slug));
  const published = publicationDay(post.date);
  const modified = post.updated_at && new Date(post.updated_at);
  let image;
  if (post.img?.trim()) {
    try {
      const src = new URL(post.img, organization.url);
      if (['https:', 'http:'].includes(src.protocol)) image = src.href;
    } catch { /* Omit malformed dashboard image URLs. */ }
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': url + '#article',
    mainEntityOfPage: url,
    headline: post.title,
    description: post.excerpt?.trim() || undefined,
    image,
    datePublished: published,
    dateModified: modified && Number.isFinite(modified.getTime()) &&
      (!published || modified.toISOString().slice(0, 10) >= published)
      ? modified.toISOString() : undefined,
    publisher: organization,
  };
}

export function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
