import './globals.css';
import { SITE_ORIGIN } from '../lib/site-url';
import SiteChrome from '../components/SiteChrome';
import Script from 'next/script';
import { DM_Sans, Fraunces } from 'next/font/google';

const bodyFont = DM_Sans({ subsets: ['latin'], display: 'optional', variable: '--font-dm-sans' });
const displayFont = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], display: 'optional', variable: '--font-fraunces' });

// Favicon comes from the file-based convention (app/favicon.ico, app/icon.png,
// app/apple-icon.png) so it's served from a stable, crawlable URL — Google's
// favicon indexing doesn't pick up data: URIs, which this used to be.
export const metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: 'medspa.codesquad — The Med Spa Growth System',
  description: 'CodeSquad builds one connected growth system — ads, landing pages, CRM, 3-second follow-up, booking, SEO content and reporting — built into your existing stack. No rip-and-replace.'
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0A0A0A' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <head>
        {/* Facebook domain verification (Meta Business → Domains) */}
        <meta name="facebook-domain-verification" content="r2i0hqgw34i3st9vulojncr8qfp03h" />
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KSFML7Q3');`
          }}
        />
        {/* End Google Tag Manager */}
        {/* Google Analytics 4 (the Google tag). Don't also add a GA4 tag for this ID in
            GTM, or every visit is counted twice. */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-Q3ZW40QJ8B" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-Q3ZW40QJ8B');`
          }}
        />
        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1013407151780707');
fbq('track', 'PageView');`
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1013407151780707&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KSFML7Q3"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
