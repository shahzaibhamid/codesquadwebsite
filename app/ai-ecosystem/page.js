import JsonLd from '../../components/JsonLd';
import TrackView from '../../components/TrackView';
import VideoReview from '../../components/VideoReview';
import ToolRotator from '../../components/ai-ecosystem/ToolRotator';
import stories from '../../lib/data/client-stories.json';
import cases from '../../lib/data/case-studies.json';
import { organization } from '../../lib/structured-data';
import { siteUrl } from '../../lib/site-url';
import {
  ecosystemPath, ecosystemTitle, ecosystemDescription, included,
  fit, proof, proofHeadlines, videoCases, covers, engagements, faqs, landingStats, dayFourteen, pricing, startPath,
} from '../../lib/aiEcosystem';

export const metadata = {
  title: `${ecosystemTitle} | CodeSquad`,
  description: ecosystemDescription,
  alternates: { canonical: ecosystemPath },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': siteUrl(ecosystemPath + '#service'),
      name: ecosystemTitle,
      description: ecosystemDescription,
      url: siteUrl(ecosystemPath),
      provider: organization,
      serviceType: 'AI implementation and team enablement',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AI Ecosystem engagements',
        itemListElement: engagements.map((e) => {
          const tier = pricing.find((t) => t.tier === e.name);
          return {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: e.name, description: e.text },
            ...(tier?.amount != null ? { price: tier.amount, priceCurrency: 'USD' } : {}),
          };
        }),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': siteUrl(ecosystemPath + '#faq'),
      mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
};

const proofCards = proof.map((slug) => {
  const story = stories.find((s) => s.slug === slug) || {};
  const study = cases.find((c) => c.slug === slug) || {};
  return { slug, name: story.name || study.name, cat: study.cat, headline: proofHeadlines[slug] || story.headline || study.tagline, img: study.img || story.img };
}).filter((c) => c.name);

const totalItems = included.reduce((n, g) => n + g.items.length, 0);

// A crossed-out old price. Screen readers skip the strike-through, so say it in words.
const Was = ({ children }) => <s className="aie-was"><span className="sr-only">was </span>{children}</s>;

// ChatGPT first: it is the tool most teams already have, and it renders first on load.
const heroTools = ['ChatGPT', 'Claude', 'Gemini', 'Muse AI'];

// One featured client: video and quote on one side, the story and results on the other.
const VideoCase = ({ c, flip }) => (
    <article className={`aie-case${flip ? ' is-flipped' : ''}`} aria-labelledby={`case-${c.slug}`}>
      <div className="aie-case__media">
        <VideoReview id={c.videoId} title={c.videoTitle} label={null} hd />
        <figure className="aie-case__quote">
          <img src={c.personImg} width="52" height="52" alt="" loading="lazy" decoding="async" />
          <div>
            <blockquote>“{c.quote}”</blockquote>
            <figcaption><strong>{c.person}</strong>, {c.name}</figcaption>
          </div>
        </figure>
      </div>
      <div className="aie-case__copy">
        <p className="aie-case__tag"><strong>{c.name}</strong>{c.tag}</p>
        <h3 id={`case-${c.slug}`}>{c.title}</h3>
        <dl className="aie-case__story">
          <div><dt>Before</dt><dd>{c.before}</dd></div>
          <div><dt>What we built</dt><dd>{c.built}</dd></div>
        </dl>
        <ul className="aie-case__metrics">
          {c.metrics.map((m) => <li key={m.label}><b>{m.value}</b><span>{m.label}</span></li>)}
        </ul>
      </div>
    </article>
);

export default function AiEcosystem() {
  const [harmony, energybits] = videoCases;
  let itemNo = 0;
  return (
    <main id="top" className="aie aie-page aie-classic">
      <JsonLd data={structuredData} />
      <TrackView event="ecosystem_viewed" />

      {/* Landing top: pain headline, proof, price and what they have on day 14 */}
      <section className="aie-land">
        <div className="wrap aie-land__grid">
          <div className="aie-land__main">
            <p className="aie-land__pill">For teams of 10 to 50</p>
            <h1>Your team has <ToolRotator words={heroTools} suffix="." /><br /> Nobody uses it <em>properly.</em></h1>
            <p className="aie-land__lead">We set up Claude, ChatGPT or Gemini around your business, build the workflows, and record training on your setup. Live in 14 days.</p>
            <p className="aie-land__offer"><b>January offer: <Was>$1,000</Was> free setup. Monthly care is <Was>$1,000</Was> $500 a month.</b><br />No hidden charges. Not in use by day 14? We keep working at no extra cost.</p>
            <div className="aie-land__cta">
              <a className="btn btn-blue" href={startPath}>Reserve a free slot <span aria-hidden="true">&rarr;</span></a>
              <span>20 minutes. No pressure.</span>
            </div>
          </div>
          <aside className="aie-land__day14" aria-labelledby="aie-day14-h">
            <p id="aie-day14-h" className="aie-land__day14-h">What you have on day 14</p>
            <ul>
              {dayFourteen.map((d) => (
                <li key={d.title}><b>{d.title}</b><span>{d.text}</span></li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="wrap">
          <ul className="aie-land__stats">
            {landingStats.map((st) => (
              <li key={st.label}><b>{st.value}</b><span>{st.label}</span></li>
            ))}
          </ul>
          <div className="aie-covers">
            <p id="aie-covers-h">One ecosystem for</p>
            <ul aria-labelledby="aie-covers-h">{covers.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="aie-sec aie-cases" id="case-studies" aria-labelledby="aie-cases-h">
        <div className="wrap">
          <div className="aie-head">
            <p className="aie-kicker">Case study</p>
            <h2 id="aie-cases-h">Hear it from a client</h2>
            <p>Shahzaib talks with Hayden Alamo, COO of Harmony Med Spa.</p>
          </div>
          <VideoCase c={harmony} />
        </div>
      </section>

      <section className="aie-sec aie-fit" aria-labelledby="aie-fit-h">
        <div className="wrap">
          <div className="aie-head">
            <p className="aie-kicker">Is it right for you?</p>
            <h2 id="aie-fit-h">Who we build this for</h2>
          </div>
          <div className="aie-fit-grid">
            <div className="aie-fit-col is-yes">
              <h3>A good match if</h3>
              <ul>{fit.yes.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="aie-fit-col is-no">
              <h3>Probably not the right time if</h3>
              <ul>{fit.no.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="aie-sec aie-cases" aria-labelledby={`case-${energybits.slug}`}>
        <div className="wrap">
          <VideoCase c={energybits} flip />
        </div>
      </section>

      <section className="aie-sec aie-pricing" id="pricing" aria-labelledby="aie-pricing-h">
        <div className="wrap">
          <div className="aie-head">
            <h2 id="aie-pricing-h">Simple pricing</h2>
            <p>January offer: free setup, with monthly care at half price. One price covers all our work, with no hidden charges and no long contract.</p>
          </div>
          <div className="aie-price-grid">
            {pricing.map((t) => (
              <article key={t.tier} className={`aie-price${t.featured ? ' is-featured' : ''}`} aria-label={t.tier}>
                <p className="aie-price__label">{t.label}</p>
                <p className="aie-price__amount">{t.was ? <><Was>{t.was}</Was> </> : null}{t.price}{t.per ? <span> {t.per}</span> : null}</p>
                <p className="aie-price__note">{t.note}</p>
                <ul>
                  {t.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="aie-price-note">Your ad budget and any platforms you use, such as ChatGPT, Claude, Mailchimp or your CRM, are separate. You pay those companies directly.</p>
          <div className="aie-price-cta">
            <a className="btn btn-blue" href={startPath}>Reserve a free slot <span aria-hidden="true">&rarr;</span></a>
          </div>
        </div>
      </section>

      <section className="aie-sec aie-included" aria-labelledby="aie-included-h">
        <div className="wrap">
          <div className="aie-head">
            <p className="aie-kicker">What’s included</p>
            <h2 id="aie-included-h">Everything it takes to go from blank chat to daily habit.</h2>
          </div>
          {included.map((group) => (
            <div key={group.phase} className="aie-inc-group">
              <div className="aie-inc-phase">
                <h3>{group.phase}</h3>
              </div>
              <ol className="aie-inc-list">
                {group.items.map((item) => {
                  itemNo += 1;
                  return (
                    <li key={item.title} className="reveal">
                      <span className="aie-inc-n">{String(itemNo).padStart(2, '0')} / {String(totalItems).padStart(2, '0')}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="aie-sec aie-proof-sec" aria-labelledby="aie-proof-h">
        <div className="wrap">
          <div className="aie-head">
            <h2 id="aie-proof-h">Read the full case studies</h2>
          </div>
          <div className="aie-proof-grid">
            {proofCards.map((c, i) => (
              <a key={c.slug} href={`/case-studies/${c.slug}`} className="aie-proof reveal" data-i={i}>
                {c.img && <img src={c.img} alt="" loading="lazy" decoding="async" width="640" height="400" />}
                <div className="aie-proof-body">
                  <p className="aie-proof-cat">{c.name}{c.cat ? ` · ${c.cat}` : ''}</p>
                  <h3>{c.headline}</h3>
                  <span className="aie-proof-more">Read the case study <span aria-hidden="true">→</span></span>
                </div>
              </a>
            ))}
          </div>
          <p className="aie-proof-all"><a className="aie-textlink" href="/case-studies">See all case studies</a></p>
        </div>
      </section>

      <section className="aie-sec aie-faq-sec" aria-labelledby="aie-faq-h">
        <div className="wrap aie-faq">
          <div className="aie-head aie-head--left">
            <p className="aie-kicker">Questions</p>
            <h2 id="aie-faq-h">Before you book</h2>
            <p>Not sure yet? A free 20-minute discussion shows where AI fits your team before you commit to anything.</p>
            <a className="btn btn-blue" href={startPath}>Reserve a free slot</a>
          </div>
          <div className="aie-faq-list">
            {faqs.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
