// Referral landing pages: the Harmony Med Spa page is served at /discussion.
// To add a referrer, add an entry here. Each lead from the page is saved with the
// source "Referral: <business>", so the dashboard shows who sent it.

export const referralCalendlyUrl = 'https://calendly.com/code_squad/30min';
export const referralContact = { email: 'info@codesquad.ai', phone: '+1 (307) 396-4945' };

export const referralHelpOptions = [
  'Getting more clients or patients',
  'Answering and following up with leads faster',
  'AI and workflow automation',
  'Team AI training',
  'Website, CRM or custom software',
  'Not sure yet',
];

export const referrals = {
  harmony: {
    person: 'Hayden',
    business: 'Harmony Med Spa',
  },
};

export const getReferral = (slug) => (Object.hasOwn(referrals, slug) ? referrals[slug] : null);
