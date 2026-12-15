import TrainingCertifications from '../../../components/TrainingCertifications';
import TrainingOffers from '../../../components/TrainingOffers';
import { teachingProof, trainingDescription, trainingPath } from '../../../lib/training';

export const metadata = {
  title: 'Claude Training & Consulting | CodeSquad',
  description: trainingDescription,
  alternates: { canonical: trainingPath },
};

export default function TrainingConsulting() {
  return <main id="top" className="training-page">
    <section className="training-cover">
      <div className="wrap training-cover-copy">
        <p className="eyebrow">Training &amp; Consulting</p>
        <h1 className="display">Claude training and consulting for your team</h1>
        <p>Bring a real task to a hands-on Claude workshop, train your developers on Claude Code, or work with us to plan and pilot a Claude integration.</p>
        <div className="training-actions">
          <a className="btn btn-blue" href="/inquiry">Get a Free Assessment</a>
          <a href="#community">Learning on your own?</a>
        </div>
        <TrainingCertifications />
      </div>
    </section>
    <section className="sec training-offers">
      <div className="wrap">
        <h2 className="display">Ways to work with Claude</h2>
        <TrainingOffers />
      </div>
    </section>
    <section className="sec creambg">
      <div className="wrap training-trainer">
        <img src="/founder.jpeg" width="800" height="800" alt="Shahzaib Hamid" loading="lazy" />
        <div>
          <p className="eyebrow">Meet your trainer</p>
          <h2 className="display"><a href="/founder">Shahzaib Hamid</a></h2>
          <p><strong>{teachingProof}</strong></p>
          <p>Shahzaib leads engineering at CodeSquad and helps developers at DigiSkills build software with Claude. In CodeSquad’s Claude workshops, he applies that experience to your team’s work, from choosing a first use case to reviewing the results together.</p>
          <p><a className="training-consult-link" href="/consultations#book">Book a one-on-one consultation with Shahzaib →</a></p>
        </div>
      </div>
    </section>
    <section id="community" className="sec dark training-community" aria-labelledby="community-heading">
      <div className="wrap">
        <p className="eyebrow">VibeCode Academy</p>
        <h2 id="community-heading" className="display">Free community for AI learners</h2>
        <p>Learning to build with AI? Join CodeSquad’s learner community on Skool.</p>
        <a className="btn btn-blue" href="https://www.skool.com/vibecode-academy-9571">Join VibeCode Academy on Skool</a>
      </div>
    </section>
  </main>;
}
