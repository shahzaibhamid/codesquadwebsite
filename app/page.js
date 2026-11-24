import { siteUrl } from '../lib/site-url';
import JsonLd from '../components/JsonLd';
import { homepageIdentity } from '../lib/structured-data';
import { getContent } from '../lib/content';
import { renderClientStories } from '../lib/clientStories';
import { getPublishedCases } from '../lib/store';
// Dashboard saves invalidate this route immediately; refresh in the background otherwise.
export const revalidate = 300;

const title = 'AI Automation, Custom Software & Growth Marketing Agency | CodeSquad';
const description = 'CodeSquad designs and builds AI automation, custom software, SEO/GEO/AEO, and performance marketing systems for growing businesses — engineered into your stack, measured on revenue.';
const canonicalUrl = siteUrl('/');
const previewImage = {
  url: siteUrl('/home-hero-poster.jpg'),
  width: 1920,
  height: 1080,
  alt: 'CodeSquad homepage banner: working at a computer',
};

export const metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    siteName: 'CodeSquad',
    type: 'website',
    images: [previewImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [previewImage],
  },
};
export default async function Home() {
  const cases = await getPublishedCases();
  return <>
    <JsonLd data={homepageIdentity} />
    <main id="top" dangerouslySetInnerHTML={{ __html: getContent('home').replace('<!--#client-stories-->', () => renderClientStories(cases)) }} />
  </>;
}
