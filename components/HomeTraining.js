import TrainingCertifications from './TrainingCertifications';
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
            {trainingOffers.map(({ title, href, description }, index) => (
              <div key={title}>
                <dt><span className="home-training-offer-icon">{offerIcons[index]}</span>{href ? <a href={href}>{title}</a> : title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <TrainingCertifications />
      </div>
    </section>
  );
}
