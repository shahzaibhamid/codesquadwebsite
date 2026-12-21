// The site's single call to action (client acquisition plan, Dec 2026): every former
// "Get a Free Assessment" button is now "Book a free discussion", still going to /inquiry,
// which now holds the short discussion form.
export const CTA_LABEL = 'Book a free discussion';
export const CTA_HREF = '/inquiry';

// Case studies and blog posts are stored as HTML (often in Supabase), so retarget any old
// assessment button in them when the page renders.
const OLD_CTA = /<a\b([^>]*?)href="\/inquiry"([^>]*)>(\s*)Get a Free Assessment/g;
export function retargetCta(html) {
  return String(html || '').replace(OLD_CTA, `<a$1href="${CTA_HREF}"$2>$3${CTA_LABEL}`);
}
