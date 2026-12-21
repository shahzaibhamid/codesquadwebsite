import ReferralForm from '../../components/ReferralForm';
import { PUBLIC_FORM } from '../../lib/referrals';
import { peopleTrained } from '../../lib/training';

export const metadata = {
  alternates: { canonical: '/inquiry' },
  title: 'Book a Free Discussion | CodeSquad',
  description: 'Tell Shahzaib Hamid what you want to fix, then pick a time for a free, no-pressure 20-minute conversation about getting your team using AI properly.'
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
          <section className="inq-focus__form start-card ref-form-panel" aria-labelledby="inq-h">
            <div className="start-founder">
              <img src="/founder.jpeg" alt="" width="44" height="44" />
              <span><b>Shahzaib Hamid</b>Founder, CodeSquad</span>
            </div>
            <h1 id="inq-h">Tell me what you want to fix, then <em>pick a time.</em></h1>
            <p className="ref-sub">A free, no-pressure conversation. About 20 minutes.</p>
            <ReferralForm refSlug={PUBLIC_FORM} />
          </section>

          <div className="inq-focus__trust">
            <p className="inq-focus__founder">
              <img src="/founder.jpeg" alt="" width="64" height="64" />
              <span>You’ll talk with <b>Shahzaib Hamid</b>, PhD in Applied AI, who has trained {peopleTrained} people</span>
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
