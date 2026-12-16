import AuditForm from '../../components/AuditForm';
import { peopleTrained } from '../../lib/training';

export const metadata = {
  alternates: { canonical: '/inquiry' },
  title: 'Free AI Adoption Assessment | CodeSquad',
  description: 'Answer 10 quick questions to see which stage of AI adoption your business is at, with a score, your biggest opportunities and next steps. Then book a free call with Shahzaib Hamid.'
};

// Real client reviews (from lib/data/client-stories.json), shortened where noted.
const reviews = [
  { quote: 'Leads used to sit for hours. Now every enquiry gets a text and an email in seconds. Nothing falls through anymore.', rating: 5, person: 'Hayden Alamo', role: 'Harmony Med Spa', img: '/hayden-alamo.png', href: '/case-studies/harmony-medspa-patient-growth-automation' },
  { quote: 'One dashboard for ads, leads, follow-up and content. I finally know what my marketing is actually doing, down to the keyword and the dollar.', rating: 5, person: 'Brandon', role: 'ENERGYbits', img: '/brandon-energybits.webp', href: '/case-studies/energybits' },
];

export default function InquiryPage() {
  return (
    <main id="top">
      <section className="sec dark inq-sec inq-focus-sec" id="contact">
        <div className="wrap inq-focus">
          <header className="inq-focus__head">
            <h1>Get Your Free AI Adoption Assessment</h1>
            <p>10 quick questions. See your score, your biggest opportunities and three next steps.</p>
          </header>

          <div className="inq-focus__form">
            <AuditForm />
          </div>

          <div className="inq-focus__trust">
            <p className="inq-focus__founder">
              <img src="/founder.jpeg" alt="" width="64" height="64" />
              <span>Go through your results with <b>Shahzaib Hamid</b>, PhD in Applied AI, who has trained {peopleTrained} people</span>
            </p>
            <ul className="inq-focus__reviews" aria-label="What our clients say">
              {reviews.map((r) => (
                <li key={r.person}>
                  <span className="inq-focus__stars" aria-label={`${r.rating} out of 5 stars`}>★★★★★</span>
                  <span className="inq-focus__quote">“{r.quote}”</span>
                  <a href={r.href}>{r.person}, {r.role}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
