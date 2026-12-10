import { trainingOffers, trainingPath } from '../lib/training';
import { Fraunces } from 'next/font/google';

const trainingFont = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-training-display',
});

const offerIcons = [
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
  <circle cx="9" cy="7" r="4" />
  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
</svg>,
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
</svg>,
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M9 11l3 3L22 4" />
  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
</svg>
];

const certifiers = [
  { name: 'Claude', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07M8.17 2.76l7.66 18.48M21.24 8.17L2.76 15.83M15.83 2.76L8.17 21.24M21.24 15.83L2.76 8.17" />
  </svg>) },
  { name: 'OpenAI', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2a4 4 0 0 1 3.5 2.1l3.5 6a4 4 0 0 1-1.5 5.4l-3.5 2a4 4 0 0 1-4 0l-3.5-2A4 4 0 0 1 5 10.1l3.5-6A4 4 0 0 1 12 2Z" />
  </svg>) },
  { name: 'Microsoft', icon: (<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <rect x="1" y="1" width="8" height="8" rx="1" />
    <rect x="11" y="1" width="8" height="8" rx="1" />
    <rect x="1" y="11" width="8" height="8" rx="1" />
    <rect x="11" y="11" width="8" height="8" rx="1" />
  </svg>) },
  { name: 'Stanford', icon: (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4h10v3.5h-2.5V6.5h-5v3.2l6.2 2.1c1.2.4 1.8 1.2 1.8 2.5v2.2c0 1.9-1.3 3.5-3.5 3.5H7v-3.5h2.5v1h5v-3.2l-6.2-2.1C7.1 11.8 6.5 11 6.5 9.7V7.5C6.5 5.6 7.8 4 10 4H7Z" />
  </svg>) },
  { name: 'Harvard', icon: (<svg viewBox="0 0 20 22" fill="currentColor" aria-hidden="true">
    <path d="M2 2h16v9c0 5.2-3.4 8.7-8 10-4.6-1.3-8-4.8-8-10V2Z" />
  </svg>) },
  { name: 'Google', icon: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.36ZM12 22c2.7 0 4.96-.9 6.62-2.41l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.81-1.76-5.6-4.12H3.06v2.59A10 10 0 0 0 12 22ZM6.4 13.92a6 6 0 0 1 0-3.84V7.49H3.06a10 10 0 0 0 0 9.02l3.34-2.59ZM12 5.96c1.47 0 2.79.5 3.83 1.51l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.94 5.49l3.34 2.59C7.19 7.72 9.4 5.96 12 5.96Z" />
    </svg>
  ) },
];

export default function HomeTraining() {
  return (
    <section className={`home-training ${trainingFont.variable}`} id="training" aria-labelledby="training-heading">
      <div className="home-training-container">
        <div className="home-training-layout">
          <div className="home-training-intro">
            <span className="home-training-certification">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
              </svg>
              Claude Certified Trainer
            </span>
            <h2 id="training-heading">Training &amp; Consulting</h2>
            <p className="home-training-subtitle">Train your team to use Claude and AI at work.</p>
            <p className="home-training-pitch">Bring a recurring task to a hands-on workshop. We help your team turn it into a repeatable workflow they can run and review.</p>
            <a className="home-training-link" href={trainingPath}>
              <span>Explore Training &amp; Consulting</span>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </a>
          </div>
          <dl className="home-training-offers">
            {trainingOffers.map(({ title, description }, index) => (
              <div key={title}>
                <dt><span className="home-training-offer-icon">{offerIcons[index]}</span>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="home-training-credentials">
          <p id="training-credentials-heading"><span aria-hidden="true" />Certified by</p>
          <ul className="home-training-certifiers" aria-labelledby="training-credentials-heading">
            {certifiers.map(({ name, icon }) => (
              <li key={name}>
                <span className="home-training-certifier-icon">{icon}</span>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
