import assert from 'node:assert/strict';
import { parse } from 'node-html-parser';
import { hiddenPosts, postRedirects, serviceRedirects } from '../lib/redirects.mjs';

const base = new URL(process.argv[2] || 'http://127.0.0.1:3100');
const origin = 'https://www.codesquad.ai';
const publisherId = origin + '/#organization';

function checkStructuredData(html, url, path) {
  const nodes = html.querySelectorAll('script[type="application/ld+json"]').flatMap(script => {
    const data = JSON.parse(script.innerHTML);
    return data['@graph'] || data;
  });
  if (path === '/') {
    const organization = nodes.find(node => node['@type'] === 'Organization');
    const website = nodes.find(node => node['@type'] === 'WebSite');
    assert.equal(organization?.['@id'], publisherId);
    assert.equal(organization.url, url);
    assert.equal(website?.url, url);
    assert.equal(website.publisher['@id'], publisherId);
  } else if (path.startsWith('/blog/')) {
    const posts = nodes.filter(node => node['@type'] === 'BlogPosting');
    assert.equal(posts.length, 1, path);
    const [post] = posts;
    assert.equal(post.headline, html.querySelector('main h1').text, path);
    assert.equal(post.mainEntityOfPage, url);
    assert.equal(post.publisher['@id'], publisherId);
  } else if (path.startsWith('/services/')) {
    const service = nodes.find(node => node['@type'] === 'Service');
    assert.equal(service?.provider['@id'], publisherId, path);
  }
}

async function get(path, type) {
  const response = await fetch(new URL(path, base), { redirect: 'manual' });
  assert.equal(response.status, 200, path);
  assert.ok(response.headers.get('content-type')?.includes(type), path);
  return response.text();
}

const [xml, short, full, robots] = await Promise.all([
  get('/sitemap.xml', 'xml'), get('/llms.txt', 'text/plain'),
  get('/llms-full.txt', 'text/plain'), get('/robots.txt', 'text/plain'),
]);
const urls = parse(xml).querySelectorAll('loc').map(element => element.text);
assert.ok(urls.includes(origin + '/'));
assert.equal(new Set(urls).size, urls.length);
const pageTitles = new Set();
const pageIds = new Map();
const fragments = [];
for (const url of urls) {
  assert.equal(new URL(url).origin, origin);
  assert.ok(short.includes(`](${url})`), url);
  assert.ok(full.includes(`](${url})`), url);
  const path = new URL(url).pathname;
  for (const suffix of ['', '?utm_source=crawl-check']) {
    const html = parse(await get(path + suffix, 'text/html'));
    assert.deepEqual(html.querySelectorAll('link[rel=canonical]').map(link => new URL(link.getAttribute('href')).href), [url], path);
    assert.doesNotMatch(html.querySelector('meta[name=robots]')?.getAttribute('content') || '', /noindex/i);
    if (suffix === '') {
      checkStructuredData(html, url, path);
      assert.equal(html.querySelectorAll('main h1').length, 1, path);
      const title = html.querySelector('title')?.text.trim();
      assert.ok(title && !pageTitles.has(title), 'Missing or duplicate title on ' + path);
      pageTitles.add(title);
      pageIds.set(path, new Set(html.querySelectorAll('[id]').map(el => el.id)));
      for (const anchor of html.querySelectorAll('a[href]')) {
        const target = new URL(anchor.getAttribute('href'), url);
        if (target.origin === origin && target.hash) fragments.push({ path, target });
      }
    }
  }
}
for (const { path, target } of fragments) {
  assert.ok(pageIds.get(target.pathname)?.has(decodeURIComponent(target.hash.slice(1))),
    `Missing fragment target on ${path}: ${target.pathname}${target.hash}`);
}
for (const slug of hiddenPosts) {
  for (const output of [xml, short, full]) assert.ok(!output.includes('/blog/' + slug), slug);
}
for (const [prefix, redirects] of [['/blog/', postRedirects], ['/services/', serviceRedirects]]) {
  for (const [from, to] of Object.entries(redirects)) {
    const response = await fetch(new URL(prefix + from, base), { redirect: 'manual' });
    assert.ok([301, 308].includes(response.status), from);
    assert.equal(new URL(response.headers.get('location'), base).pathname, prefix + to);
  }
}
for (const path of ['/dashboard', '/admin']) {
  assert.ok(robots.split(/\r?\n/).includes(`Disallow: ${path}$`));
  assert.ok(robots.split(/\r?\n/).includes(`Disallow: ${path}/`));
}
console.log(`Verified ${urls.length} canonical pages, tracking parameters, discovery files, and retired slugs.`);
