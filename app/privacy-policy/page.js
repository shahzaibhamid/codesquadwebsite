export const dynamic = 'force-static';
export const metadata = {
  alternates: { canonical: '/privacy-policy' },
  title: 'Privacy Policy | CodeSquad',
  description: 'How CodeSquad collects, uses, shares and protects personal information submitted through our website, forms and booking tools.'
};

const UPDATED = 'November 23, 2026';

const sections = [
  { id: 'who-we-are', title: 'Who we are' },
  { id: 'information-we-collect', title: 'Information we collect' },
  { id: 'how-we-use', title: 'How we use your information' },
  { id: 'cookies', title: 'Cookies, analytics & advertising' },
  { id: 'third-parties', title: 'Third-party services' },
  { id: 'sharing', title: 'How we share information' },
  { id: 'client-data', title: 'Data we process for clients' },
  { id: 'retention', title: 'Data retention' },
  { id: 'security', title: 'Security' },
  { id: 'your-rights', title: 'Your rights & choices' },
  { id: 'international', title: 'International transfers' },
  { id: 'children', title: "Children's privacy" },
  { id: 'changes', title: 'Changes to this policy' },
  { id: 'contact', title: 'Contact us' },
];

export default function PrivacyPolicyPage() {
  return (
    <main id="top">
      <section className="cs-section cs-case-section title-navy" style={{ paddingBottom: '44px' }}>
        <div className="cs-container">
          <div className="cs-heading cs-heading--center reveal">
            <h1>Privacy Policy</h1>
            <p>How CodeSquad collects, uses and protects your information. Last updated {UPDATED}.</p>
          </div>
        </div>
      </section>

      <section className="sec legal">
        <div className="wrap legal__wrap">
          <nav className="legal__toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              {sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}
            </ol>
          </nav>

          <article className="legal__body">
            <p>This Privacy Policy explains how CodeSquad (&ldquo;CodeSquad&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) handles personal information when you visit our website, fill in one of our forms, book a call, or otherwise get in touch with us. By using this website you agree to the practices described here.</p>

            <h2 id="who-we-are">1. Who we are</h2>
            <p>CodeSquad is an AI automation and software development agency based in Lahore, Pakistan, serving clients in the United States, Canada, the United Kingdom, the United Arab Emirates and Pakistan. For the purposes of this policy, CodeSquad is the party responsible for the personal information collected through this website.</p>

            <h2 id="information-we-collect">2. Information we collect</h2>
            <h3>Information you give us</h3>
            <ul>
              <li><strong>Contact and inquiry forms</strong> &mdash; your name, email address, phone number, business name and the message you send us.</li>
              <li><strong>Free Growth &amp; Booking Audit</strong> &mdash; your name, business name, email address, phone number and your answers to the audit questions about your business.</li>
              <li><strong>Call bookings</strong> &mdash; when you schedule a call through Calendly, the details you enter there (such as your name, email and any notes).</li>
              <li><strong>Direct communication</strong> &mdash; anything you share with us by email, phone, WhatsApp or during a call.</li>
            </ul>
            <h3>Information collected automatically</h3>
            <ul>
              <li><strong>Usage data</strong> &mdash; pages viewed, links clicked, referring website, and the date and time of your visit.</li>
              <li><strong>Device data</strong> &mdash; browser type, operating system, screen size, approximate location derived from your IP address, and device identifiers.</li>
              <li><strong>Cookies and similar technologies</strong> &mdash; described in section 4 below.</li>
            </ul>

            <h2 id="how-we-use">3. How we use your information</h2>
            <ul>
              <li>To respond to your inquiry, prepare your audit, and schedule and hold calls with you.</li>
              <li>To provide, scope and deliver the services you request from us.</li>
              <li>To send you follow-up messages related to your request. We do not add you to a marketing newsletter without your consent, and you can opt out of any follow-up at any time.</li>
              <li>To understand how visitors use our website so we can improve its content and performance.</li>
              <li>To measure the effectiveness of our advertising and show relevant ads on other platforms.</li>
              <li>To protect our website against spam, fraud and abuse, and to comply with legal obligations.</li>
            </ul>
            <p>Where data protection laws require a legal basis, we rely on your consent, our legitimate interest in running and growing our business, the steps needed to enter into or perform a contract with you, or compliance with a legal obligation.</p>

            <h2 id="cookies">4. Cookies, analytics &amp; advertising</h2>
            <p>We use cookies and similar technologies to keep the site working, understand traffic and measure advertising. These include:</p>
            <ul>
              <li><strong>Google Tag Manager and Google Analytics</strong> &mdash; to understand how visitors find and use the site.</li>
              <li><strong>Meta Pixel</strong> &mdash; to measure the results of our Facebook and Instagram ads and to build advertising audiences.</li>
            </ul>
            <p>You can block or delete cookies in your browser settings, opt out of Google Analytics using the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out add-on</a>, and manage ad preferences in your <a href="https://www.facebook.com/adpreferences" target="_blank" rel="noopener noreferrer">Meta ad settings</a>. Blocking cookies will not stop you from using the site.</p>

            <h2 id="third-parties">5. Third-party services</h2>
            <p>Some features of our site are provided by third parties, which may collect information under their own privacy policies:</p>
            <ul>
              <li><strong>Calendly</strong> &mdash; call scheduling.</li>
              <li><strong>YouTube</strong> &mdash; embedded videos.</li>
              <li><strong>Google and Meta</strong> &mdash; analytics and advertising, as described above.</li>
            </ul>

            <h2 id="sharing">6. How we share information</h2>
            <p>We do not sell your personal information. We share it only:</p>
            <ul>
              <li>With service providers that help us operate our website and business, such as website hosting, secure data storage and email providers. They may use it only to provide their services to us.</li>
              <li>With your permission, or at your direction.</li>
              <li>If required by law, regulation, legal process or a valid government request.</li>
              <li>To protect the rights, property or safety of CodeSquad, our clients or others.</li>
              <li>In connection with a merger, acquisition or sale of all or part of our business, in which case this policy will continue to apply to your information.</li>
            </ul>

            <h2 id="client-data">7. Data we process for clients</h2>
            <p>When we build automations, AI agents, CRMs, dashboards or other systems for a client, we may process personal information on that client&rsquo;s behalf (for example, their customers&rsquo; or patients&rsquo; contact details). In those cases we act as a service provider or processor, the client remains responsible for that data, and our handling of it is governed by our agreement with that client. If you are a customer of one of our clients, please contact that business directly about your data.</p>

            <h2 id="retention">8. Data retention</h2>
            <p>We keep inquiry and audit information for as long as needed to respond to you and manage our relationship with you, and generally no longer than three years after our last contact unless a longer period is required by law or for an active engagement. Analytics data is retained according to the settings of the tools described above.</p>

            <h2 id="security">9. Security</h2>
            <p>We use reasonable technical and organisational measures to protect your information, including encrypted connections (HTTPS), access controls and reputable infrastructure providers. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.</p>

            <h2 id="your-rights">10. Your rights &amp; choices</h2>
            <p>Depending on where you live, you may have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you and receive a copy of it.</li>
              <li>Correct inaccurate or incomplete information.</li>
              <li>Ask us to delete your information.</li>
              <li>Object to or restrict certain processing, including direct marketing.</li>
              <li>Withdraw consent where we rely on it.</li>
              <li>Lodge a complaint with your local data protection authority.</li>
            </ul>
            <p>Residents of California and other US states with privacy laws may also request information about the categories of personal information we collect and how we use it. We will not discriminate against you for exercising your rights. To make a request, email <a href="mailto:info@codesquad.ai">info@codesquad.ai</a>. We may need to verify your identity before acting on it.</p>

            <h2 id="international">11. International transfers</h2>
            <p>We are based in Pakistan and our service providers may store or process data in the United States and other countries. Where we transfer personal information across borders, we take steps to make sure it remains protected in line with this policy and applicable law.</p>

            <h2 id="children">12. Children&rsquo;s privacy</h2>
            <p>Our website and services are intended for businesses and are not directed to children under 16. We do not knowingly collect personal information from children. If you believe a child has provided us with information, please contact us and we will delete it.</p>

            <h2 id="changes">13. Changes to this policy</h2>
            <p>We may update this policy from time to time. When we do, we will change the &ldquo;last updated&rdquo; date at the top of this page. Significant changes will be highlighted on the website.</p>

            <h2 id="contact">14. Contact us</h2>
            <p>If you have questions about this policy or how we handle your information, contact us:</p>
            <ul className="legal__contact">
              <li><strong>Email:</strong> <a href="mailto:info@codesquad.ai">info@codesquad.ai</a></li>
              <li><strong>Phone:</strong> <a href="tel:+13073964945">+1 (307) 396-4945</a></li>
              <li><strong>Location:</strong> Lahore, Pakistan</li>
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}
