import copy from './data/discovery-copy.json';
import bundledPosts from './data/blog-posts.json';
import bundledCases from './data/case-studies.json';
import { trainingPath, trainingDescription } from './training';
import { ecosystemPath, ecosystemTitle, ecosystemDescription } from './aiEcosystem';
import { consultPath, consultTitle, consultDescription } from './consultations';
import { services } from './services';
import { getCases, getPosts } from './store';
import { isHiddenPost, postRedirects, serviceRedirects } from './redirects.mjs';
import { siteUrl } from './site-url';

function entry(path, fallback) {
  return { url: siteUrl(path), ...(copy.entries[path] || fallback) };
}

// Keep the editorial blurb while its source fields match the original content.
function contentEntry(path, title, summary, body, originalTitle, originalSummary) {
  const editorial = copy.entries[path];
  return {
    url: siteUrl(path),
    title: editorial && title === originalTitle ? editorial.title : title,
    summary: editorial && summary === originalSummary ? editorial.summary : summary,
    body,
  };
}

export async function discoverySections() {
  const [posts, cases] = await Promise.all([
    getPosts({ includeBodies: true }), getCases({ includeBodies: true }),
  ]);
  return {
    Company: [
      ...['/', '/founder', '/inquiry', '/privacy-policy'].map(path => entry(path)),
      entry(ecosystemPath, { title: ecosystemTitle, summary: ecosystemDescription }),
    ],
    Services: [
      ...services.filter(s => !serviceRedirects[s.slug]).map(s =>
        entry(`/services/${encodeURIComponent(s.slug)}`, { title: s.title, summary: s.meta })),
      entry(trainingPath, { title: 'Training & Consulting', summary: trainingDescription }),
      entry(consultPath, { title: consultTitle, summary: consultDescription }),
    ],
    Industries: ['/industry', ...Object.keys(copy.entries).filter(path => path.startsWith('https://'))].map(path => entry(path)),
    'Case Studies': [entry('/case-studies'), ...cases
      .filter(c => c.body && (c.published === undefined || c.published))
      .map(c => {
        const original = bundledCases.find(row => row.slug === c.slug);
        return contentEntry(`/case-studies/${encodeURIComponent(c.slug)}`, c.name, c.tagline, c.body, original?.name, original?.tagline);
      })],
    Blog: [entry('/blog'), ...posts.filter(p => p.body && !postRedirects[p.slug] && !isHiddenPost(p)).map(p => {
      const original = bundledPosts.find(row => row.slug === p.slug);
      return contentEntry(`/blog/${encodeURIComponent(p.slug)}`, p.title, p.excerpt, p.body, original?.title, original?.excerpt);
    })],
  };
}

export function discoveryText(sections, bodyText) {
  const header = bodyText
    ? ['# CodeSquad — Full Reference', 'Company background and text from published case studies and articles.', copy.overview]
    : [copy.intro, `[Extended company and content reference](${siteUrl('/llms-full.txt')})`];
  const groups = { ...sections, Optional: [entry('/sitemap.xml'), entry('/robots.txt')] };
  for (const [name, pages] of Object.entries(groups)) {
    const lines = pages.map(page => {
      const link = `[${page.title}](${page.url})`;
      if (bodyText && page.body) return `### ${link}\n\n${bodyText(page.body)}`;
      return `- ${link}${page.summary ? ': ' + page.summary.trim() : ''}`;
    });
    header.push(`## ${name}\n\n${lines.join(bodyText ? '\n\n' : '\n')}`);
  }
  return header.join('\n\n') + '\n';
}
