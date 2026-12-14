import ReadinessCheck from '../../components/ai-ecosystem/ReadinessCheck';
import ToolRotator from '../../components/ai-ecosystem/ToolRotator';
import IncludedList from '../../components/ai-ecosystem/IncludedList';
import JsonLd from '../../components/JsonLd';
import stories from '../../lib/data/client-stories.json';
import { organization } from '../../lib/structured-data';
import { siteUrl } from '../../lib/site-url';
import {
  ecosystemPath, ecosystemTitle, ecosystemDescription, heroPoints, phases, included,
  fit, results, walkAway, proofStats, testimonialSlug, engagements, faqs, proofStat,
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

const tools = ['Claude', 'ChatGPT', 'Gemini', 'Muse AI'];
const quote = stories.find((s) => s.slug === testimonialSlug);

function Kicker({ children }) {
  return <p className="aie-kicker">{children}</p>;
}

export default function AiEcosystem() {
  return (
    <main id="top" className="aie aie-page">
      <JsonLd data={structuredData} />

      {/* Hero: statement first, details in one row underneath */}
      <section className="aie-hero aie-hero--page">
        <div className="wrap">
          <p className="aie-pill">AI Ecosystem · Done-for-you AI setup</p>
          <h1>Your <span className="aie-nowrap"><ToolRotator words={tools} />,</span> set up for <em>your business.</em> Your team runs the work.</h1>
          <div className="aie-hero-row">
            <p className="aie-hero-lead">We turn the AI accounts your team already pays for into one shared workspace that knows your company, with your recurring work packaged as workflows anyone can run.</p>
            <ul className="aie-hero-points">
              {heroPoints.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <a className="btn btn-blue" href="/inquiry">Get a Free Assessment</a>
          </div>
        </div>
      </section>

      {/* Approach (dark) */}
      <section className="aie-approach aie-approach--page" aria-labelledby="aie-approach-h">
        <div className="wrap">
          <Kicker>How we work</Kicker>
          <h2 id="aie-approach-h" className="aie-steps-title">Map. <span>Build.</span> <span>Adopt.</span></h2>
          <div className="aie-approach-prose">
            <p>Getting an AI tool to do a task is the easy part. <strong>The hard part is choosing the right work, and then getting the whole team to use what was built every week.</strong></p>
            <p>That is why we spend as much time mapping your work and training your people as we do building. A workflow nobody opens is not a result, so we stay until it is part of how the team works.</p>
          </div>
          <ol className="aie-phases">
            {phases.map((p, i) => (
              <li key={p.name} className="aie-phase">
                <span className="aie-phase-step">0{i + 1} · {p.name}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What's included: sticky phase index */}
      <section className="aie-sec aie-included" aria-labelledby="aie-included-h">
        <div className="wrap">
          <div className="aie-head aie-head--left">
            <Kicker>What’s included</Kicker>
            <h2 id="aie-included-h">Everything it takes to go from blank chat to daily habit.</h2>
          </div>
          <IncludedList groups={included} />
        </div>
      </section>

      {/* Fit (alternate background) */}
      <section className="aie-sec aie-alt" aria-labelledby="aie-fit-h">
        <div className="wrap">
          <div className="aie-head aie-head--left">
            <Kicker>Is it right for you?</Kicker>
            <h2 id="aie-fit-h">Who we build this for.</h2>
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

      {/* Results */}
      <section className="aie-sec aie-results" aria-labelledby="aie-results-h">
        <div className="wrap">
          <div className="aie-results-top">
            <div className="aie-head aie-head--left">
              <Kicker>Results</Kicker>
              <h2 id="aie-results-h">What changes once it is live.</h2>
              <p>An example from our client work: {results.client} moved {results.task.toLowerCase()} into one connected system.</p>
            </div>
            <p className="aie-results-big"><strong>{results.saved}</strong><span>hours saved<br />every week</span></p>
          </div>
          <dl className="aie-bars">
            <div>
              <dt>Before</dt>
              <dd><i style={{ width: `${results.before.pct}%` }} /></dd>
              <dd className="aie-bars-v">{results.before.value}</dd>
            </div>
            <div>
              <dt>After</dt>
              <dd><i className="is-after" style={{ width: `${results.after.pct}%` }} /></dd>
              <dd className="aie-bars-v">{results.after.value}</dd>
            </div>
          </dl>
          <p className="aie-results-src"><a className="aie-textlink" href={results.href}>Read the {results.client} case study</a></p>

          <div className="aie-walk">
            <Kicker>What you walk away with</Kicker>
            <ul>{walkAway.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* Engagements (dark) */}
      <section className="aie-approach aie-engage-sec" aria-labelledby="aie-engage-h">
        <div className="wrap">
          <div className="aie-engage-top">
            <div>
              <Kicker>Ways to work with us</Kicker>
              <h2 id="aie-engage-h">Three ways to start.</h2>
            </div>
            <p>Some teams want to prove it on one workflow first. Others want the whole system built and rolled out. All three follow the same process and are built in your own accounts.</p>
          </div>
          <div className="aie-engage-list">
            {engagements.map((e, i) => (
              <article key={e.name} className={`aie-engage aie-engage--${i + 1}`}>
                <div className="aie-engage-head">
                  <p className="aie-engage-fit">{e.fit}</p>
                  <h3>{e.name}</h3>
                  <ul className="aie-engage-phases" aria-label="Phases included">
                    {phases.map((p) => <li key={p.name} className={e.phases.includes(p.name) ? 'on' : ''}>{p.name}</li>)}
                  </ul>
                </div>
                <p>{e.text}</p>
              </article>
            ))}
          </div>
          <dl className="aie-terms">
            <div>
              <dt>Pricing</dt>
              <dd>Every engagement starts with a free assessment. Once we know how many workflows you want to change and how much support your team needs, we send a fixed quote. No surprises later.</dd>
            </div>
            <div>
              <dt>What you keep</dt>
              <dd>Everything lives in your own AI accounts and tools: the workspace, the workflows, the guides. If you stop working with us, it all keeps running.</dd>
            </div>
          </dl>
          <p className="aie-engage-cta"><a className="btn btn-blue" href="/inquiry">Get a Free Assessment</a></p>
        </div>
      </section>

      {/* Proof */}
      <section className="aie-sec aie-proof-sec" aria-labelledby="aie-proof-h">
        <div className="wrap">
          <div className="aie-head aie-head--left">
            <Kicker>Client work</Kicker>
            <h2 id="aie-proof-h">Built by the team that has trained {proofStat} people.</h2>
          </div>
          <div className="aie-stat-grid">
            {proofStats.map((s) => (
              <a key={s.slug} href={`/case-studies/${s.slug}`} className="aie-stat">
                <span className="aie-stat-label">{s.label}</span>
                <strong>{s.value}</strong>
                <p>{s.text}</p>
              </a>
            ))}
          </div>
          {quote && (
            <figure className="aie-quote">
              <blockquote>“{quote.quote}”</blockquote>
              <figcaption>
                {quote.ceoImg && <img src={quote.ceoImg} alt="" width="44" height="44" loading="lazy" />}
                <span><strong>{quote.person}</strong>{[quote.role, quote.name].filter(Boolean).join(', ')}</span>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* FAQ (alternate background) */}
      <section className="aie-sec aie-alt aie-faq-sec" aria-labelledby="aie-faq-h">
        <div className="wrap aie-faq">
          <div className="aie-head aie-head--left">
            <Kicker>Questions</Kicker>
            <h2 id="aie-faq-h">Worth asking before you book.</h2>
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

      {/* Closing: self-check instead of a hard sell */}
      <section id="score" className="aie-sec aie-score" aria-labelledby="aie-score-h">
        <div className="wrap">
          <div className="aie-head aie-head--left">
            <Kicker>Not sure where to start?</Kicker>
            <h2 id="aie-score-h">Score one of your workflows first.</h2>
            <p>Four questions, about 30 seconds, no sign-up. It is the same way we score tasks during mapping.</p>
          </div>
          <ReadinessCheck />
        </div>
      </section>
    </main>
  );
}
