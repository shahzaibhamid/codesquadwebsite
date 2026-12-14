export default function Header() {
  return (
    <header id="header">
      <div className="wrap nav">
        <a href="/" className="logo" aria-label="CodeSquad">
          <img className="logo-on-light" src="/logo.png" alt="CodeSquad — AI Solutions" width="190" height="41" />
          <img className="logo-on-dark" src="/logo-dark.png" alt="CodeSquad — AI Solutions" width="190" height="35" />
        </a>
        <nav className="nav-links" id="navLinks">
          <div className="nav-center">
            <a href="/">Home</a>
            <a href="/ai-ecosystem">AI Ecosystem</a>
            <a href="/founder">Founder</a>
            <div className="nav-drop">
              <a href="/#capabilities" className="nav-drop-toggle">Services</a>
              <button type="button" className="nav-disclosure" aria-label="Services submenu" aria-expanded="false" aria-controls="services-menu">&#9662;</button>
              <div className="nav-menu" id="services-menu">
                <a href="/services/training-consulting">Claude Training &amp; Consulting</a>
                <a href="/consultations">One-on-One Consultations</a>
                <a href="/services/ai-automation">Claude &amp; AI Automation</a>
                <a href="/services/websites-software">Websites &amp; Software</a>
                <a href="/services/crm-integration">CRM &amp; Dashboards</a>
                <a href="/services/seo-geo-aeo">SEO · AEO · GEO</a>
                <a href="/services/marketing-intelligence">Marketing Intelligence</a>
              </div>
            </div>
            <div className="nav-drop">
              <a href="/industry" className="nav-drop-toggle">Industries</a>
              <button type="button" className="nav-disclosure" aria-label="Industries submenu" aria-expanded="false" aria-controls="industries-menu">&#9662;</button>
              <div className="nav-menu" id="industries-menu">
                <a href="https://healthcare.codesquad.ai/" target="_blank" rel="noopener noreferrer">Healthcare &amp; Wellness</a>
                <a href="https://engineering.codesquad.ai/" target="_blank" rel="noopener noreferrer">Engineering &amp; Agri</a>
                <a href="https://ecommerce.codesquad.ai/" target="_blank" rel="noopener noreferrer">E-commerce</a>
              </div>
            </div>
            <a href="/case-studies">Case Studies</a>
            <a href="/blog">Blog</a>
          </div>
          <div className="nav-cta">
            <a href="/inquiry" className="btn btn-dark">Get a Free Assessment</a>
          </div>
        </nav>
        <button className="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="navLinks">☰</button>
      </div>
    </header>
  );
}
