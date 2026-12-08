import AuditForm from '../../components/AuditForm';
import { peopleTrained } from '../../lib/training';

export const metadata = {
  alternates: { canonical: '/inquiry' },
  title: 'Free Business Growth Assessment | CodeSquad',
  description: 'Request a free business growth assessment from CodeSquad, led by Shahzaib Hamid, whose experience spans applied AI, software engineering, and team training.'
};

export default function InquiryPage() {
  return (
    <main id="top">
      <section className="sec dark inq-sec" id="contact">
        <div className="wrap audit-hero inquiry-hero">
          <div className="audit-hero__head">
            <div className="inquiry-heading">
              <h1 className="audit-hero__title">Get a Free Business Growth Assessment</h1>
              <p className="audit-hero__lead inquiry-intro">Tell us what you’d like to improve. Our team will review your answers and get in touch to discuss next steps.</p>
            </div>
            <div className="inquiry-founder">
              <div className="inquiry-founder__profile">
                <img src="/founder.jpeg" alt="" width="800" height="800" />
                <div>
                  <h2>Shahzaib Hamid</h2>
                  <p>Founder &amp; CEO, CodeSquad · PhD in Applied AI</p>
                </div>
              </div>
              <p>Shahzaib founded CodeSquad in 2021 and leads its engineering team. He helps businesses decide where AI can save time, then works with his team to build custom software, automate repetitive tasks, and bring business data into one place.</p>
              <p>He has trained {peopleTrained} people. He helps individuals use Claude to build software, create AI automations, and develop marketing and growth systems. He also trains business teams to run their own systems. At Superior University, his courses covered machine learning and computer vision.</p>
              <a href="/founder">Meet Shahzaib <span aria-hidden="true">→</span></a>
            </div>
          </div>

          <div className="audit-hero__form">
            <AuditForm />
          </div>

        </div>
      </section>
    </main>
  );
}
