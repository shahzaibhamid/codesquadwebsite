import { consultPath, session, proofCases } from '../lib/consultations';

// Homepage teaser for the Executive Consultations page (/consultations).
export default function HomeConsult() {
  return (
    <section className="sec home-consult" id="consultations" aria-labelledby="home-consult-heading">
      <div className="wrap home-consult-grid">
        <div className="home-consult-copy reveal">
          <span className="eyebrow">Executive Consultations</span>
          <h2 className="display" id="home-consult-heading">One focused hour with Shahzaib.</h2>
          <p>Bring a real question about AI tools, automation or your team’s rollout. Leave with a clear plan and a written summary of what to do next.</p>
          <div className="home-consult-actions">
            <a className="btn btn-blue" href={`${consultPath}#book`}>Book a 60-minute session</a>
            <a className="home-consult-link" href={`${consultPath}#results`}>See client results <span aria-hidden="true">&rarr;</span></a>
          </div>
        </div>
        <div className="home-consult-card reveal" data-i="1">
          <div className="home-consult-head">
            <h3>{session.name}</h3>
            <span>{session.length}</span>
          </div>
          <ul className="home-consult-get">
            {session.get.map((g) => <li key={g}>{g}</li>)}
          </ul>
          <ul className="home-consult-proof" aria-label="Client results">
            {proofCases.map((c) => (
              <li key={c.name}>
                <img src={c.personImg} width="40" height="40" alt="" loading="lazy" decoding="async" />
                <a href={c.href}><b>{c.teaser}</b><span>{c.name}</span></a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
