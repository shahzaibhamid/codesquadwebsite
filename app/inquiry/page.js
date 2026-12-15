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
      <section className="sec dark inq-sec" id="contact">
        <div className="wrap audit-hero inquiry-hero">
          <div className="audit-hero__head">
            <div className="inquiry-heading">
              <h1 className="audit-hero__title">Get Your Free AI Adoption Assessment</h1>
              <p className="audit-hero__lead inquiry-intro">Answer 10 quick questions to see which stage of AI adoption your business is at. You get a score out of 100, your biggest opportunities and three next steps, then you can book a free call to go through them.</p>
            </div>
            <ul className="inq-gets" aria-label="What you get">
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16a8 8 0 1 1 16 0"/><path d="m12 16 4-5"/></svg><span><b>Score / 100</b>Adoption benchmark</span></li>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg><span><b>Top Opportunities</b>Highest-ROI workflows</span></li>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg><span><b>3 Next Steps</b>Free strategy review</span></li>
            </ul>
            <div className="inquiry-founder">
              <div className="inquiry-founder__profile">
                <img src="/founder.jpeg" alt="" width="800" height="800" />
                <div>
                  <h2>Shahzaib Hamid</h2>
                  <p>Founder &amp; CEO, CodeSquad · PhD in Applied AI</p>
                </div>
              </div>
              <p>Shahzaib founded CodeSquad in 2021. He has trained {peopleTrained} people to use AI and leads the team that builds AI automations and custom software for businesses.</p>
              <a href="/founder">Meet Shahzaib <span aria-hidden="true">→</span></a>
            </div>
            <div className="inq-reviews" aria-label="What our clients say">
              {reviews.map((r) => (
                <figure className="inq-review" key={r.person}>
                  {r.rating ? <div className="inq-review__stars" aria-label={`${r.rating} out of 5 stars`}>★★★★★</div> : <div className="inq-review__stars" aria-hidden="true" />}
                  <blockquote>“{r.quote}”</blockquote>
                  <figcaption>
                    <img src={r.img} alt="" width="40" height="40" loading="lazy" />
                    <span><b>{r.person}</b><a href={r.href}>{r.role}</a></span>
                  </figcaption>
                </figure>
              ))}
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
