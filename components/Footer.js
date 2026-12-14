const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 3a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c1 .3 2 .6 3 .7a2 2 0 0 1 1.7 2z" /></svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 5h18v14H3zM3 7l9 6 9-6" /></svg>
);
// Five-point star polygon centred on (cx, cy), for the Pakistan flag.
const star = (cx, cy, R, r) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, d = i % 2 ? r : R;
  return `${(cx + d * Math.cos(a)).toFixed(2)},${(cy + d * Math.sin(a)).toFixed(2)}`;
}).join(' ');

// Inline SVG flags (emoji flags don't render on Windows).
const flags = {
  US: (
    <svg viewBox="0 0 19 10" preserveAspectRatio="none">
      <rect width="19" height="10" fill="#B22234" />
      {[1, 3, 5, 7, 9, 11].map((i) => <rect key={i} y={(i * 10) / 13} width="19" height={10 / 13} fill="#fff" />)}
      <rect width="7.6" height={70 / 13} fill="#3C3B6E" />
    </svg>
  ),
  CA: (
    <svg viewBox="0 0 40 20" preserveAspectRatio="none">
      <rect width="40" height="20" fill="#D52B1E" />
      <rect x="10" width="20" height="20" fill="#fff" />
      <polygon fill="#D52B1E" points="20,3 21.3,6 23,5.3 22.4,9 24.5,7.5 25.2,9 27,8.6 26.3,11 27.2,11.6 23.2,14.2 23.6,15.4 20.4,15 20.4,17.5 19.6,17.5 19.6,15 16.4,15.4 16.8,14.2 12.8,11.6 13.7,11 13,8.6 14.8,9 15.5,7.5 17.6,9 17,5.3 18.7,6" />
    </svg>
  ),
  UK: (
    <svg viewBox="0 0 60 30" preserveAspectRatio="none">
      <clipPath id="cs-flag-uk"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z" /></clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0L60,30M60,0L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0L60,30M60,0L0,30" clipPath="url(#cs-flag-uk)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0v30M0,15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0v30M0,15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  ),
  UAE: (
    <svg viewBox="0 0 12 6" preserveAspectRatio="none">
      <rect width="12" height="2" fill="#00732F" />
      <rect y="2" width="12" height="2" fill="#fff" />
      <rect y="4" width="12" height="2" fill="#000" />
      <rect width="3" height="6" fill="#FF0000" />
    </svg>
  ),
  PK: (
    <svg viewBox="0 0 30 20" preserveAspectRatio="none">
      <rect width="30" height="20" fill="#01411C" />
      <rect width="7.5" height="20" fill="#fff" />
      <circle cx="18.5" cy="10" r="5.8" fill="#fff" />
      <circle cx="20.1" cy="8.6" r="5" fill="#01411C" />
      <polygon fill="#fff" points={star(21.6, 7, 1.7, 0.7)} />
    </svg>
  ),
};

const countries = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'UK', name: 'United Kingdom' },
  { code: 'UAE', name: 'United Arab Emirates' },
  { code: 'PK', name: 'Pakistan' },
];

export default function Footer() {
  return (
    <footer className="cs-footer">
      <div className="cs-container">
       <div className="cs-footer__card">
        <div className="cs-footer__aurora" aria-hidden="true"><i className="f1" /><i className="f2" /></div>
        <div className="cs-footer__grid">
          <div className="cs-footer__about">
            <a className="cs-brand" href="/">
              <img className="cs-logo" src="/logo.png" alt="CodeSquad — AI Solutions" width="190" height="44" />
            </a>
            <p>AI automation and software development agency. We build automation engines, AI agents, and custom systems that scale your business inside your existing stack.</p>
            <a className="cs-btn cs-btn--primary" href="/inquiry">Get a Free Assessment</a>
          </div>
          <div>
            <h2>Pages</h2>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/ai-ecosystem">AI Ecosystem</a></li>
              <li><a href="/industry">Industries</a></li>
              <li><a href="/case-studies">Case Studies</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/privacy-policy">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h2>Solutions</h2>
            <ul>
              <li><a href="/consultations">One-on-One Consultations</a></li>
              <li><a href="/services/ai-automation">AI &amp; Automation</a></li>
              <li><a href="/services/websites-software">Websites &amp; Software</a></li>
              <li><a href="/services/crm-integration">CRM &amp; Dashboards</a></li>
              <li><a href="/services/seo-geo-aeo">SEO · AEO · GEO</a></li>
              <li><a href="/services/marketing-intelligence">Marketing Intelligence</a></li>
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href="tel:+13073964945"><PhoneIcon />+1 (307) 396-4945</a></li>
              <li><a href="mailto:info@codesquad.ai"><MailIcon />info@codesquad.ai</a></li>
              <li><a href="https://www.google.com/maps/search/?api=1&query=Lahore%2C+Pakistan" target="_blank" rel="noopener noreferrer"><PinIcon />Lahore, Pakistan</a></li>
            </ul>
          </div>
          <div>
            <h2>Where we work</h2>
            <ul className="cs-footer__countries">
              {countries.map((c) => (
                <li key={c.code}><span className="cs-country__flag" aria-hidden="true">{flags[c.code]}</span>{c.name}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="cs-footer__bottom">
          <span>© 2026 CodeSquad. All rights reserved. · <a className="cs-footer__legal" href="/privacy-policy">Privacy Policy</a></span>
          <span>Built for scale — AI automation &amp; custom software.</span>
          <nav className="founder-socials" aria-label="CodeSquad and Shahzaib Hamid on social media">
            <ul>
              <li><a href="https://www.youtube.com/@shahzaibhamidphd">YouTube</a></li>
              <li><a href="https://www.instagram.com/drshah.growth/">Instagram</a></li>
              <li><a href="https://www.linkedin.com/in/shahzaibhamidphd/">LinkedIn</a></li>
              <li><a href="https://www.facebook.com/codesquadai/">Facebook</a></li>
              <li><a href="https://x.com/ShahzaibHamid6">X</a></li>
            </ul>
          </nav>
          <a className="cs-footer__top" href="#header" aria-label="Back to top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
       </div>
      </div>
    </footer>
  );
}
