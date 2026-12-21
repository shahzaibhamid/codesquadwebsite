import ReferralForm from '../../components/ReferralForm';
import { PUBLIC_FORM } from '../../lib/referrals';

export const metadata = {
  alternates: { canonical: '/inquiry' },
  title: 'Book a Free Discussion | CodeSquad',
  description: 'Tell Shahzaib Hamid what you want to fix, then pick a time for a free, no-pressure 20-minute conversation about getting your team using AI properly.'
};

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
        </div>
      </section>
    </main>
  );
}
