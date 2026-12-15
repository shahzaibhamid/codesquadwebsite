import { RESEARCH_CASE_SLUGS } from '../../lib/clientStories';
import { caseCats } from '../../lib/posts';
import { getPublishedCases } from '../../lib/store';
import Image from 'next/image';
import { canOptimizeImage } from '../../lib/image-config.mjs';
export const revalidate = 300;
export const metadata = {
  alternates: { canonical: '/case-studies' },
  title: 'Software, Automation & Marketing Case Studies | CodeSquad',
  description: 'Production systems built for healthcare, physical appointment-based businesses, and e-commerce teams — designed around their needs.'
};

// Dashboard rows can spell a category differently ("Healthcare and wellness");
// map them onto the filter button labels so every card is reachable by filter.
const catKey = (s) => String(s || '').toLowerCase().replace(/&/g, 'and').replace(/\s+/g, ' ').trim();
const matchCaseCat = (value) => caseCats.find((c) => catKey(c) === catKey(value)) || value;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default async function Page() {
  const healthcareFilter = 'Healthcare & Wellness';
  const healthcareOrder = [
    'harmony-medspa-patient-growth-automation',
    'careinn-dental-clinic',
    'rtm-kinetics',
    'energybits',
    'gengyveusa',
  ];
  // Every published case study is listed: healthcare first, research last.
  const caseStudies = (await getPublishedCases())
    .map((c) => ({ ...c, filter: c.slug === 'gengyveusa' ? healthcareFilter : matchCaseCat(c.filter) }))
    .sort((a, b) => rank(a) - rank(b));
  function rank(c) {
    const i = healthcareOrder.indexOf(c.slug);
    if (i !== -1) return i;
    return RESEARCH_CASE_SLUGS.has(c.slug) || c.filter === 'Research' ? 1000 : 100;
  }
  return (
    <main id="top">
      <section className="cs-section cs-case-section title-navy" style={{ paddingBottom: '44px' }}>
        <div className="cs-container">
          <div className="cs-heading cs-heading--center reveal">
            <h1>Case studies</h1>
            <p>Production systems built for healthcare, appointment-based and e-commerce teams.</p>
          </div>
          <div className="cs-cats" id="caseCats" role="group" aria-label="Filter case studies by category">
            {caseCats.map((c, i) => (
              <button
                type="button"
                key={c}
                className={'cs-cat' + (i === 0 ? ' cs-cat--active' : '')}
                data-cat={c}
                aria-pressed={i === 0}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="cs-section cs-case-section" style={{ paddingTop: '48px' }}>
        <div className="cs-container">
          <div className="cs-case-grid" id="caseGrid">
            {caseStudies.map((c) => (
              <a
                className="cs-scard reveal"
                href={`/case-studies/${c.slug}`}
                key={c.slug}
                data-cat={c.filter}
                style={caseCats[0] === 'All' || c.filter === caseCats[0] ? undefined : { display: 'none' }}
              >
                {c.img && <div className="cs-scard__thumb"><Image src={c.img} alt={c.name} width={1000} height={625} sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 400px" unoptimized={!canOptimizeImage(c.img)} /></div>}
                <div className="cs-scard__body">
                  <span className="cs-scard__tag">{c.cat}</span>
                  <h2>{c.tagline}</h2>
                  <p className="cs-scard__client">{c.name}</p>
                  <div className="cs-scard__visit"><span>Read case study</span><Arrow /></div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
