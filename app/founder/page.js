import { getContent } from '../../lib/content';
export const dynamic = 'force-static';
export const metadata = {
  alternates: { canonical: '/founder' },
  title: 'Shahzaib Hamid, AI Trainer and Founder of CodeSquad',
  description: 'Shahzaib Hamid has trained over 20,000 people. Meet the entrepreneur behind CodeSquad and explore the AI and automation systems his engineering team has built.'
};
export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: getContent('founder') }} />;
}
