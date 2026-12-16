import ReferralForm from '../../components/ReferralForm';
import { getReferral } from '../../lib/referrals';

// The Harmony Med Spa referral page, shared as codesquad.ai/discussion.
const SLUG = 'harmony';

export function generateMetadata() {
  const ref = getReferral(SLUG);
  return {
    alternates: { canonical: '/discussion' },
    title: `${ref.person} at ${ref.business} sent you | CodeSquad`,
    description: `A free, no-pressure conversation with Shahzaib Hamid, founder of CodeSquad, for people referred by ${ref.business}.`,
    // Personal referral pages are shared by link, not found through search.
    robots: { index: false, follow: false },
  };
}

export default function DiscussionPage() {
  const ref = getReferral(SLUG);
  return (
    <main className="ref-page">
      <div className="ref-card">
        <section className="ref-intro" aria-labelledby="ref-hi">
          <a href="/" className="ref-logo" aria-label="CodeSquad home">
            <img src="/logo-dark.png" alt="CodeSquad — AI Solutions" width="190" height="35" />
          </a>
          <h1 id="ref-hi">Hi, I’m <em>Shahzaib.</em></h1>
          <p className="ref-lead">{ref.person} at {ref.business} sent you my way. I’m glad you’re here.</p>
          <p>What’s one thing you wish ran a little more smoothly? We can start there and talk through a few ideas together.</p>
          <div className="ref-people">
            <div className="ref-person">
              <img src="/founder.jpeg" alt="" width="48" height="48" />
              <span><b>Shahzaib Hamid</b>Founder, CodeSquad</span>
            </div>
          </div>
          <svg className="ref-art" viewBox="0 0 520 220" aria-hidden="true" focusable="false">
            <path className="ref-art__trail" d="M0 120c60-20 120-10 170 15 40 20 70 5 60-20-8-22-36-12-28 12 10 30 70 20 110-20 30-30 60-50 90-62" />
            <path className="ref-art__plane" d="M400 40l110-30-70 100-18-42z" />
            <path className="ref-art__plane-fold" d="M422 68l88-58-70 58z" />
            <circle className="ref-art__sun" cx="150" cy="210" r="60" />
            <path className="ref-art__wave ref-art__wave--back" d="M0 175c80-30 160 10 260-5s180-55 260-30v80H0z" />
            <path className="ref-art__wave" d="M0 195c90-20 170 15 270 5s170-40 250-20v40H0z" />
          </svg>
        </section>
        <section className="ref-form-panel" aria-label="Tell me a little about you">
          <ReferralForm refSlug={SLUG} business={ref.business} />
        </section>
      </div>
    </main>
  );
}
