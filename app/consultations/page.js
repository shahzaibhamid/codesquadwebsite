import JsonLd from '../../components/JsonLd';
import TrainingCertifications from '../../components/TrainingCertifications';
import { organization } from '../../lib/structured-data';
import { siteUrl } from '../../lib/site-url';
import {
  consultPath, consultTitle, consultDescription, freeCallUrl, heroPoints, sessions, topics, steps, profile, faqs,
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
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Consultation sessions',
        itemListElement: sessions.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${s.name} (${s.length})`, description: s.text } })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': siteUrl(consultPath + '#faq'),
      mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
};

const external = (href) => /^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

export default function Consultations() {
  return (
    <main id="top" className="aie cons">
      <JsonLd data={structuredData} />

      <section className="aie-hero cons-hero">
        <div className="wrap aie-hero-grid">
          <div className="aie-hero-copy">
            <p className="aie-kicker">One-on-One Consultations</p>
            <h1>One-on-one AI advice from someone who <em>builds, consults and teaches.</em></h1>
            <p className="aie-hero-lead">Book focused time with Shahzaib Hamid, founder of CodeSquad, PhD in Applied AI and trainer to {profile.stats[0].value} people. Bring a real question about AI tools, automation or your team’s rollout, and leave with a clear next step.</p>
            <ul className="aie-hero-points">
              {heroPoints.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="aie-hero-actions">
              <a className="btn btn-blue" href="#sessions">Choose a session</a>
              <a className="aie-textlink" href="#profile">Meet Shahzaib</a>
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
            <p className="aie-kicker">Sessions</p>
            <h2 id="sessions-heading">Pick the session that fits your question</h2>
            <p>Every session is one-on-one with Shahzaib over video, and every session ends with a clear next step.</p>
          </div>
          <div className="cons-session-grid">
            {sessions.map((s) => (
              <article key={s.id} className={`cons-session${s.featured ? ' is-featured' : ''}`}>
                {s.featured && <span className="cons-session-flag">Recommended</span>}
                <p className="aie-engage-fit">{s.fit}</p>
                <div className="cons-session-title">
                  <h3>{s.name}</h3>
                  <span className="cons-session-length">{s.length}</span>
                </div>
                <p>{s.text}</p>
                <ul className="cons-session-get">
                  {s.get.map((g) => <li key={g}>{g}</li>)}
                </ul>
                <div className="cons-session-foot">
                  <span className="cons-session-price">{s.price || 'Pricing on request'}</span>
                  <a className={`btn ${s.featured ? 'btn-blue' : 'btn-dark'}`} href={s.bookingUrl} {...external(s.bookingUrl)}>Book {s.length.split(' ')[0]} min</a>
                </div>
              </article>
            ))}
          </div>

          <div className="cons-topics">
            <h3>Good questions to bring</h3>
            <ul>
              {topics.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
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

      <section className="aie-sec cons-record" aria-labelledby="record-heading">
        <div className="wrap">
          <div className="aie-head aie-head--left">
            <p className="aie-kicker">Track record</p>
            <h2 id="record-heading">Ten years of researching, training and building AI</h2>
          </div>
          <div className="cons-record-grid">
            <div>
              <h3 className="cons-record-h">Experience</h3>
              <ol className="cons-timeline">
                {profile.experience.map((e) => (
                  <li key={e.title + e.org}>
                    <span className="cons-timeline-years">{e.years}</span>
                    <div>
                      <h4>{e.title} <span>· {e.org}</span></h4>
                      <p>{e.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="cons-record-h">Education</h3>
              <ol className="cons-timeline">
                {profile.education.map((e) => (
                  <li key={e.title}>
                    <span className="cons-timeline-years">{e.years}</span>
                    <div><h4>{e.title}</h4></div>
                  </li>
                ))}
              </ol>
              <div className="cons-follow">
                <h3 className="cons-record-h">Follow Shahzaib</h3>
                <ul>
                  {profile.social.map((s) => (
                    <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
                  ))}
                </ul>
                <a className="aie-textlink" href="/founder">Read the full founder profile</a>
              </div>
            </div>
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
            <p>Ready when you are. Choose a session, or start with a free call if you are not sure yet.</p>
            <a className="btn btn-blue" href="#sessions">Choose a session</a>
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
