'use client';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import MobileCta from './MobileCta';
import Scripts from './Scripts';

export default function SiteChrome({ children }) {
  const path = usePathname() || '';
  if (path.startsWith('/dashboard')) return <>{children}</>;
  // The referral landing page is focused: no site header, footer or mobile bar.
  if (path === '/discussion') return <>{children}<Scripts /></>;
  return (
    <>
      <Header />
      {children}
      <Footer />
      <MobileCta />
      <Scripts />
    </>
  );
}
