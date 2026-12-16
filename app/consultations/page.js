import JsonLd from '../../components/JsonLd';
import TrainingCertifications from '../../components/TrainingCertifications';
import ConsultForm from '../../components/ConsultForm';
import VideoReview from '../../components/VideoReview';
import { organization } from '../../lib/structured-data';
import { siteUrl } from '../../lib/site-url';
import {
  consultPath, consultTitle, consultDescription, freeCallUrl, heroPoints, session, proofCases, topics, steps, profile, faqs,
} from '../../lib/consultations';

export const metadata = {
  title: `${consultTitle} | CodeSquad`,
  description: consultDescription,
  alternates: { canonical: consultPath },
};

const person = {
  '@type': 'Person',
  '@id': siteUrl('/founder#person'),
  name: profile.name,
  url: siteUrl('/founder'),
  image: siteUrl(profile.photo),
  jobTitle: 'Founder & CEO',
  worksFor: organization,
  knowsAbout: ['Artificial intelligence', 'AI consulting', 'Business automation', 'Claude', 'AI-assisted software development', 'Machine learning', 'Computer vision'],
  sameAs: profile.social.map((s) => s.href),
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    person,
    {
      '@type': 'Service',
      '@id': siteUrl(consultPath + '#service'),
      name: consultTitle,
      description: consultDescription,
      url: siteUrl(consultPath),
      serviceType: 'AI consulting',
      provider: { '@id': person['@id'] },
      brand: organization,
      offers: { '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${session.name} (${session.length})`, description: session.text } },
    },
    {
      '@type': 'FAQPage',
      '@id': siteUrl(consultPath + '#faq'),
      mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
};


export default function Consultations() {
  return (
    <main id="top" className="aie cons">
      <JsonLd data={structuredData} />

      <section className="aie-hero cons-hero">
        <div className="wrap aie-hero-grid">
          <div className="aie-hero-copy">
            <p className="aie-kicker">Executive Consultations</p>
            <h1>One-on-one AI advice from someone who <em>builds, consults and teaches.</em></h1>
            <p className="aie-hero-lead">Book focused time with Shahzaib Hamid, founder of CodeSquad, PhD in Applied AI and trainer to {profile.stats[0].value} people. Bring a real question about AI tools, automation or your team’s rollout, and leave with a clear next step.</p>
            <ul className="aie-hero-points">
              {heroPoints.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="aie-hero-actions">
              <a className="btn btn-blue" href="#book">Book a 60-minute session</a>
            </div>
          </div>

          <figure className="cons-card">
            <div className="cons-card-photo">
              <img src={profile.photo} width="800" height="800" alt={profile.name} fetchPriority="high" />
              <span className="cons-card-badge">Claude Certified Trainer</span>
            </div>
            <figcaption>
              <strong>{profile.name}</strong>
              <span>{profile.role}</span>
              <ul className="cons-card-stats">
                {profile.stats.slice(0, 3).map((s) => (
                  <li key={s.label}><b>{s.value}</b>{s.label}</li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="aie-sec cons-sessions" id="sessions" aria-labelledby="sessions-heading">
        <div className="wrap">
          <div className="aie-head">
            <p className="aie-kicker">The session</p>
            <h2 id="sessions-heading">One focused hour with Shahzaib</h2>
            <p>One-on-one over video, built around your question, with a written follow-up after the call.</p>
          </div>
          <div className="cons-offer">
            <article className="cons-session is-featured">
              <div className="cons-session-title">
                <h3>{session.name}</h3>
                <span className="cons-session-length">{session.length}</span>
              </div>
              <p>{session.text}</p>
              <ul className="cons-session-get">
                {session.get.map((g) => <li key={g}>{g}</li>)}
              </ul>
              <div className="cons-session-foot">
                {session.price ? <span className="cons-session-price">{session.price}</span> : null}
                <a className="btn btn-blue" href="#book">Book 60 min</a>
              </div>
            </article>
            <div className="cons-topics cons-topics--side">
              <h3>Good questions to bring</h3>
              <ul>
                {topics.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="aie-sec cons-book" id="book" aria-labelledby="book-heading">
        <div className="wrap cons-book-grid">
          <div className="cons-book-intro">
            <p className="aie-kicker">Book your session</p>
            <h2 id="book-heading">Before we meet, Shahzaib would like to know a little about you</h2>
            <p>Two quick questions so he can come prepared and spend the hour on what matters to you. Then pick a time that suits you.</p>
            <ol className="cons-book-steps">
              <li>Answer 2 short questions</li>
              <li>Pick a time on Calendly</li>
              <li>Meet Shahzaib on video</li>
            </ol>
          </div>
          <ConsultForm />
        </div>
      </section>

      <section className="cons-profile" id="profile" aria-labelledby="profile-heading">
        <div className="wrap">
          <div className="cons-profile-top">
            <div>
              <p className="aie-kicker">Meet your consultant</p>
              <h2 id="profile-heading">Entrepreneur. AI consultant. <em>Tech trainer.</em></h2>
              <p className="cons-profile-intro">{profile.intro}</p>
            </div>
            <dl className="cons-profile-stats">
              {profile.stats.map((s) => (
                <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
              ))}
            </dl>
          </div>

          <div className="cons-roles">
            {profile.roles.map((r, i) => (
              <article key={r.label} className="cons-role">
                <p className="cons-role-label"><span>0{i + 1}</span>{r.label}</p>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <ul>
                  {r.proof.map((p) => (
                    <li key={p.text}><a href={p.href}>{p.text}<span aria-hidden="true"> →</span></a></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <TrainingCertifications />
        </div>
      </section>

      <section className="aie-sec cons-proof" id="results" aria-labelledby="results-heading">
        <div className="wrap">
          <div className="aie-head">
            <p className="aie-kicker">Client results</p>
            <h2 id="results-heading">Real results, in our clients’ own words</h2>
            <p>Two systems Shahzaib’s team built, what changed, and what the owners say about it.</p>
          </div>
          <div className="cons-proof-grid">
            {proofCases.map((c) => (
              <article key={c.name} className="cons-case">
                <VideoReview id={c.videoId} title={`${c.person}, ${c.name}, on working with CodeSquad`} />
                <div className="cons-case-body">
                  <p className="cons-case-tag">{c.tag}</p>
                  <h3>{c.name}</h3>
                  <ul className="cons-case-metrics">
                    {c.metrics.map((m) => <li key={m.label}><b>{m.value}</b><span>{m.label}</span></li>)}
                  </ul>
                  <figure className="cons-case-quote">
                    <blockquote>“{c.quote}”</blockquote>
                    <figcaption>
                      <img src={c.personImg} width="44" height="44" alt="" loading="lazy" decoding="async" />
                      <span><strong>{c.person}</strong>{c.name}</span>
                    </figcaption>
                  </figure>
                  <a className="aie-textlink" href={c.href}>Read the {c.name} case study</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="aie-approach cons-how" aria-labelledby="how-heading">
        <div className="wrap">
          <div className="aie-approach-top">
            <p className="aie-kicker">How it works</p>
            <h2 id="how-heading">From booking to a written plan in four steps</h2>
            <p>The call is only part of it. The follow-up is what you take back to your team.</p>
          </div>
          <ol className="aie-phases cons-steps">
            {steps.map((s, i) => (
              <li key={s.title} className="aie-phase">
                <span className="aie-phase-step">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="aie-sec cons-faq-sec" aria-labelledby="faq-heading">
        <div className="wrap aie-faq">
          <div className="aie-head aie-head--left">
            <p className="aie-kicker">Questions</p>
            <h2 id="faq-heading">Before you book</h2>
            <p>Ready when you are. Book your hour, or start with a free call if you are not sure yet.</p>
            <a className="btn btn-blue" href="#book">Book a 60-minute session</a>
            <p className="cons-free"><a className="aie-textlink" href={freeCallUrl} target="_blank" rel="noopener noreferrer">Book a free 30-minute call instead</a></p>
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
