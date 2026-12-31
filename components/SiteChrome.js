'use client';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import MobileCta from './MobileCta';
import Scripts from './Scripts';

export default function SiteChrome({ children }) {
  const path = usePathname() || '';
  if (path.startsWith('/dashboard')) return <>{children}</>;
  // The referral page is focused: no site header, footer or mobile bar.
  if (path === '/discussion') return <>{children}<Scripts /></>;
  // The AI Ecosystem landing page keeps its buttons in the page itself.
  const focused = path === '/ai-ecosystem';
  return (
    <>
      <Header focused={focused} />
      {children}
      <Footer focused={focused} />
      {!focused && <MobileCta />}
      <Scripts />
    </>
  );
}
