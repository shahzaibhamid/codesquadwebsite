import { getContent } from '../../lib/content';
export const dynamic = 'force-static';
export const metadata = {
  alternates: { canonical: '/industry' },
  title: 'Industry Solutions for Healthcare, E-commerce & Engineering | CodeSquad',
  description: 'One connected growth system, configured for your industry — Aesthetics, E-commerce and Engineering & Agri. Web, CRM, AI, automation, ads, follow-up and content, in one dashboard.'
};
export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: getContent('industry') }} />;
}
