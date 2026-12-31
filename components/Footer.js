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

// Social and AI-assistant marks, drawn inline in one colour (currentColor).
const social = [
  { name: 'YouTube', href: 'https://www.youtube.com/@shahzaibhamidphd', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" /><path d="M10 9l5 3-5 3z" fill="#fff" /></svg> },
  { name: 'Instagram', href: 'https://www.instagram.com/shahzaib_hamid01/', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg> },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/shahzaibhamidphd/', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor" /><path d="M7 10v7M7 7v.01M11 17v-7M11 13.5c0-2 1.3-3.5 3-3.5s3 1 3 3.5V17" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" /></svg> },
  { name: 'Facebook', href: 'https://www.facebook.com/codesquadai/', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M13 22v-7h2.4l.4-2.8H13v-1.8c0-.8.3-1.4 1.4-1.4H16V6.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2H7.8V15h2.3v7z" fill="#fff" /></svg> },
  { name: 'X', href: 'https://x.com/ShahzaibHamid6', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" /></svg> },
];

// "Ask AI about CodeSquad": opens each assistant with the same question already filled in.
// Gemini has no link that pre-fills a prompt, so it opens Google AI Mode (powered by Gemini).
const aiQuestion = encodeURIComponent('Explain CodeSquad (codesquad.ai) for business owners: what it is, how the 14-day AI setup and team training works, what it costs, how to get started, and how it compares to others.');
const claudeRays = Array.from({ length: 8 }, (_, k) => {
  const a = (k * 45 * Math.PI) / 180;
  return `M${(12 + 3 * Math.sin(a)).toFixed(1)} ${(12 - 3 * Math.cos(a)).toFixed(1)}L${(12 + 9 * Math.sin(a)).toFixed(1)} ${(12 - 9 * Math.cos(a)).toFixed(1)}`;
}).join('');
const askAi = [
  { name: 'ChatGPT', href: `https://chat.openai.com/?q=${aiQuestion}`, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{[0, 60, 120, 180, 240, 300].map((d) => <rect key={d} x="9.2" y="3" width="5.6" height="10.6" rx="2.8" transform={`rotate(${d} 12 12)`} />)}</svg> },
  { name: 'Claude', href: `https://claude.ai/new?q=${aiQuestion}`, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d={claudeRays} /></svg> },
  { name: 'Gemini', label: 'Ask Gemini (Google AI Mode) about CodeSquad', href: `https://www.google.com/search?udm=50&q=${aiQuestion}`, icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C12.6 7.4 16.6 11.4 22 12C16.6 12.6 12.6 16.6 12 22C11.4 16.6 7.4 12.6 2 12C7.4 11.4 11.4 7.4 12 2Z" /></svg> },
  { name: 'Perplexity', href: `https://www.perplexity.ai/search/new?q=${aiQuestion}`, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M12 2v20M5 6l7 5 7-5M5 6v8l7-3 7 3V6M5 14l7 5 7-5" /></svg> },
  { name: 'Grok', href: `https://grok.com/?q=${aiQuestion}`, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="7.5" /><path d="M5 19L19 5" /></svg> },
];

const ArrowIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export default function Footer({ focused = false }) {
  return (
    <footer className="sfoot">
      <div className="sfoot__wrap">
        <div className="sfoot__top">
          <a className="sfoot__brand" href="/" aria-label="CodeSquad home">
            <img src="/logo.png" alt="CodeSquad — AI Solutions" width="190" height="44" />
          </a>
          <div className="sfoot__top-right">
            <ul className="sfoot__social" aria-label="CodeSquad and Shahzaib Hamid on social media">
              {social.map((s) => (
                <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}>{s.icon}</a></li>
              ))}
            </ul>
            {!focused && <a className="sfoot__cta" href="/inquiry">Book a free discussion <ArrowIcon /></a>}
          </div>
        </div>

        <div className="sfoot__cols">
          <div>
            <h2>Pages</h2>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/ai-ecosystem">AI Ecosystem</a></li>
              <li><a href="/case-studies">Case Studies</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/privacy-policy">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h2>Solutions</h2>
            <ul>
              <li><a href="/services/ai-automation">AI &amp; Automation</a></li>
              <li><a href="/services/websites-software">Websites &amp; Software</a></li>
              <li><a href="/services/crm-integration">CRM &amp; Dashboards</a></li>
              <li><a href="/services/seo-geo-aeo">SEO · AEO · GEO</a></li>
              <li><a href="/services/marketing-intelligence">Marketing Intelligence</a></li>
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul className="sfoot__contact">
              <li><a href="tel:+13073964945"><PhoneIcon />+1 (307) 396-4945</a></li>
              <li><a href="mailto:info@codesquad.ai"><MailIcon />info@codesquad.ai</a></li>
              <li><a href="https://www.google.com/maps/search/?api=1&query=Lahore%2C+Pakistan" target="_blank" rel="noopener noreferrer"><PinIcon />Lahore, Pakistan</a></li>
            </ul>
          </div>
          <div>
            <h2>Where we work</h2>
            <ul className="sfoot__countries">
              {countries.map((c) => (
                <li key={c.code}><span className="sfoot__flag" aria-hidden="true">{flags[c.code]}</span>{c.name}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sfoot__bottom">
          <p>© 2026 CodeSquad. All rights reserved. <span aria-hidden="true">·</span> <a href="/privacy-policy">Privacy Policy</a></p>
          <div className="sfoot__bottom-right">
            <div className="sfoot__ask">
              <span>Ask AI about CodeSquad</span>
              <ul>
                {askAi.map((a) => (
                  <li key={a.name}><a href={a.href} target="_blank" rel="noopener noreferrer" aria-label={a.label || `Ask ${a.name} about CodeSquad`} title={a.label || `Ask ${a.name} about CodeSquad`}>{a.icon}</a></li>
                ))}
              </ul>
            </div>
            <a className="sfoot__totop" href="#header">Back to top <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
