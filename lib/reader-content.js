import { parse } from 'node-html-parser';
import { getImageProps } from 'next/image';
import { canOptimizeImage } from './image-config.mjs';
import sizes from './data/reader-image-sizes.json';
import { services, getService } from './services';
import { SITE_ORIGIN } from './site-url';

// The section text locates the link in both legacy layouts and dashboard bodies.
const articleServices = {
  'saas-ai-recommendations-seo-ai-search': ['seo-geo-aeo', 'The SEO Game Has Changed'],
  'ai-seo-for-saas': ['seo-geo-aeo', 'Traditional SEO vs. AI SEO'],
  'seo-aeo-geo-ai-search-guide-2': ['seo-geo-aeo', 'How to Optimize Your Website'],
  'claude-messy-spreadsheet-to-dashboard': ['crm-integration', 'The Before and After'],
  'how-businesses-lose-money-slow-lead-response': ['crm-integration', 'Build a Centralized Business Dashboard'],
  'hyperframes-claude-ai-video-creation-guide': ['ai-automation', 'Where This Fits'],
  'stop-chasing-ai-trends-ai-implementation-guide': ['ai-automation', 'How CodeSquad Helps'],
  'why-smes-need-digital-transformation': ['websites-software', 'Building a Scalable SME Growth System'],
};

const alternateHeadlines = {
  'ai-seo-for-saas': 'AI SEO for SaaS: How to Rank in Google and Get Recommended by ChatGPT, Claude, and AI Overviews',
  'claude-messy-spreadsheet-to-dashboard': 'How I Used Claude to Turn a Messy Spreadsheet Into a Useful Dashboard',
  'stop-chasing-ai-trends-ai-implementation-guide': 'Stop Chasing AI Trends: How to Implement AI Where It Actually Grows Your Business',
};

function addServiceLink(root, service, placement, position = 'beforeend') {
  if (!service) return;
  const path = '/services/' + service.slug;
  const alreadyLinked = root.querySelectorAll('a[href]').some(a => {
    try {
      const url = new URL(a.getAttribute('href'), SITE_ORIGIN);
      return url.origin === SITE_ORIGIN && url.pathname.replace(/\/$/, '') === path;
    } catch { return false; }
  });
  if (!alreadyLinked) placement.insertAdjacentHTML(position,
    `<p class="reader-service-link">Explore <a href="${path}">${service.name} services</a>.</p>`);
}

export function articleBody(html, post) {
  const root = parse(html);
  const body = root.querySelector('.cs-article') || root;
  const first = body.querySelector('h1,h2,h3');
  if (first?.tagName === 'H1' && [post.title, alternateHeadlines[post.slug]].includes(first.text.trim())) {
    // Retain fragment targets attached to the repeated headline or its children.
    const anchors = [first, ...first.querySelectorAll('[id]')].filter(el => el.hasAttribute('id'));
    for (const anchor of anchors) {
      const span = parse('<span></span>').firstChild;
      span.setAttribute('id', anchor.getAttribute('id'));
      first.before(span);
    }
    first.remove();
  }
  let inLegacySection = false;
  for (const heading of body.querySelectorAll('h1,h2,h3')) {
    if (heading.tagName === 'H1') {
      heading.tagName = 'h2';
      inLegacySection = true;
    } else if (heading.tagName === 'H2' && inLegacySection) {
      heading.tagName = 'h3';
    }
  }
  for (const img of body.querySelectorAll('img[src]')) {
    const size = sizes[img.getAttribute('src')];
    if (size) {
      img.setAttribute('width', String(size[0]));
      img.setAttribute('height', String(size[1]));
    }
  }
  const match = articleServices[post.slug];
  if (match) {
    const section = body.querySelectorAll('h2,h3').find(h => h.text.trim().startsWith(match[1]));
    const paragraph = section?.nextElementSibling;
    if (paragraph?.tagName === 'P') {
      addServiceLink(body, getService(match[0]), paragraph, 'afterend');
    } else addServiceLink(body, getService(match[0]), body);
  }
  return root.toString();
}

const primaryCaseService = {
  settlein: 'ai-automation', energybits: 'marketing-intelligence',
  'modern-law': 'marketing-intelligence', 'law-signal': 'ai-automation',
  'rtm-kinetics': 'websites-software',
  'careinn-dental-clinic': 'crm-integration',
};

// The live case study text is stored in Supabase, so a figure withdrawn from a case study is
// also taken out here, whichever copy is being shown.
function withoutWithdrawnFigures(html, slug) {
  if (slug !== 'energybits') return html;
  return html
    .replace(/<b>124 opportunities worth \$186K<\/b> in pipeline/g, '<b>124 opportunities</b> from the campaign')
    .replace(/ with \$186K in pipeline/g, '')
    .replace(/ worth \$186K/g, '');
}

export function caseBody(html, item) {
  const root = parse(withoutWithdrawnFigures(html, item.slug));
  for (const link of root.querySelectorAll('a[href="/#case-studies"]')) link.setAttribute('href', '/case-studies');
  const service = getService(primaryCaseService[item.slug]) || services.find(s =>
    s.proof.some(c => c.href === '/case-studies/' + item.slug));
  const placement = root.querySelector('.cs-study-copy') || root.querySelector('.cs-study-section .cs-container') || root;
  addServiceLink(root, service, placement);

  for (const img of root.querySelectorAll('img[src]')) {
    const src = img.getAttribute('src');
    const cover = img.classList.contains('cs-study-hero__image');
    const proof = src.split('?')[0] === '/modern-law-operations-dashboard.png';
    if (!(cover || proof) || !canOptimizeImage(src)) continue;
    const width = proof ? 2000 : sizes[src]?.[0];
    const height = proof ? 1250 : sizes[src]?.[1];
    const { props } = getImageProps({ src, alt: '', sizes: cover ? '100vw' : '(max-width: 1200px) 100vw, 1200px',
      ...(width && height ? { width, height } : { fill: true }) });
    for (const key of ['width', 'height', 'sizes', 'srcSet', 'src']) {
      if (props[key]) img.setAttribute(key.toLowerCase(), String(props[key]));
    }
    if (proof) img.setAttribute('loading', 'lazy');
    if (cover && item.slug === 'modern-law') {
      img.setAttribute('loading', 'eager');
      img.setAttribute('fetchpriority', 'high');
    }
  }
  return root.toString();
}
