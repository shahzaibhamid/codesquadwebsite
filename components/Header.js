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
            <a href="/case-studies">Case Studies</a>
            <a href="/blog">Blog</a>
            <a href="/founder">Founder</a>
          </div>
          <div className="nav-cta">
            <a href="/inquiry" className="btn btn-dark">Book a free discussion</a>
          </div>
        </nav>
        <button className="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="navLinks">☰</button>
      </div>
    </header>
  );
}
