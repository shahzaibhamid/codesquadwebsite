import WorkspacePreview from '../../components/ai-ecosystem/WorkspacePreview';
import ReadinessCheck from '../../components/ai-ecosystem/ReadinessCheck';
import JsonLd from '../../components/JsonLd';
import stories from '../../lib/data/client-stories.json';
import cases from '../../lib/data/case-studies.json';
import { organization } from '../../lib/structured-data';
import { siteUrl } from '../../lib/site-url';
import {
  ecosystemPath, ecosystemTitle, ecosystemDescription, heroPoints, platforms, phases, included,
  fit, proof, engagements, faqs, proofStat,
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
        itemListElement: engagements.map((e) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: e.name, description: e.text } })),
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
  return { slug, name: story.name || study.name, cat: study.cat, headline: story.headline || study.tagline, img: study.img || story.img };
}).filter((c) => c.name);

const totalItems = included.reduce((n, g) => n + g.items.length, 0);

export default function AiEcosystem() {
  let itemNo = 0;
  return (
    <main id="top" className="aie">
      <JsonLd data={structuredData} />

      <section className="aie-hero">
        <div className="wrap aie-hero-grid">
          <div className="aie-hero-copy">
            <p className="aie-kicker">AI Ecosystem · Your implementation partner</p>
            <h1>Your AI, set up for <em>your business.</em> Your team runs the work.</h1>
            <p className="aie-hero-lead">We turn the AI accounts your team already has into one shared workspace, set up with your company’s context, with your recurring work packaged as workflows anyone can run. Then we train the team until using it is routine.</p>
            <ul className="aie-hero-points">
              {heroPoints.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="aie-hero-actions">
              <a className="btn btn-blue" href="/inquiry">Get a Free Assessment</a>
              <a className="aie-textlink" href="#score">Score one of your workflows</a>
            </div>
            <p className="aie-platforms"><span>Works with</span>{platforms.map((p) => <strong key={p}>{p}</strong>)}</p>
          </div>
          <WorkspacePreview />
        </div>
      </section>

      <section className="aie-approach" aria-labelledby="aie-approach-h">
        <div className="wrap">
          <div className="aie-approach-top">
            <p className="aie-kicker">Our approach</p>
            <h2 id="aie-approach-h">Getting AI to do the task is the easy part. Getting your team to use it every week is the job.</h2>
            <p>Most AI rollouts fail before or after the build: the wrong tasks get picked, or nobody changes how they work. So we spend as much time choosing the work and training the team as we do building it.</p>
          </div>
          <ol className="aie-phases">
            {phases.map((p, i) => (
              <li key={p.name} className="aie-phase reveal" data-i={i}>
                <span className="aie-phase-step">0{i + 1} · {p.name}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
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

      <section id="score" className="aie-sec aie-score" aria-labelledby="aie-score-h">
        <div className="wrap">
          <div className="aie-head">
            <p className="aie-kicker">How we choose the work</p>
            <h2 id="aie-score-h">Score one of your workflows</h2>
            <p>In mapping we score every recurring task the same way. Try it on one of yours: four questions, about 30 seconds.</p>
          </div>
          <ReadinessCheck />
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

      <section className="aie-sec aie-engage-sec" aria-labelledby="aie-engage-h">
        <div className="wrap">
          <div className="aie-head">
            <p className="aie-kicker">Ways to work with us</p>
            <h2 id="aie-engage-h">Start with one workflow or build the whole system.</h2>
            <p>Everything is built in your own accounts and documented for your team, so nothing is locked to us. We quote after a free assessment, once we know how much work you want to change.</p>
          </div>
          <div className="aie-engage-grid">
            {engagements.map((e) => (
              <article key={e.name} className={`aie-engage${e.featured ? ' is-featured' : ''}`}>
                <p className="aie-engage-fit">{e.fit}</p>
                <h3>{e.name}</h3>
                <p>{e.text}</p>
                <ul className="aie-engage-phases" aria-label="Phases included">
                  {phases.map((p) => <li key={p.name} className={e.phases.includes(p.name) ? 'on' : ''}>{p.name}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="aie-engage-cta"><a className="btn btn-blue" href="/inquiry">Get a Free Assessment</a></p>
        </div>
      </section>

      <section className="aie-sec aie-proof-sec" aria-labelledby="aie-proof-h">
        <div className="wrap">
          <div className="aie-head">
            <p className="aie-kicker">Client work</p>
            <h2 id="aie-proof-h">Built by the team that has trained {proofStat} people.</h2>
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
        </div>
      </section>

      <section className="aie-sec aie-faq-sec" aria-labelledby="aie-faq-h">
        <div className="wrap aie-faq">
          <div className="aie-head aie-head--left">
            <p className="aie-kicker">Questions</p>
            <h2 id="aie-faq-h">Before you book</h2>
            <p>Not sure yet? Our free assessment shows where your team stands with AI before you commit to anything.</p>
            <a className="btn btn-blue" href="/inquiry">Get a Free Assessment</a>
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
