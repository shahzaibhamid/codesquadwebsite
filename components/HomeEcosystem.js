import WorkspacePreview from './ai-ecosystem/WorkspacePreview';
import ToolRotator from './ai-ecosystem/ToolRotator';
import { ecosystemPath, phases, platforms } from '../lib/aiEcosystem';

// Homepage teaser for /ai-ecosystem. Shares the page's cream theme (.aie).
export default function HomeEcosystem() {
  return (
    <section className="aie home-aie" id="ai-ecosystem" aria-labelledby="home-aie-heading">
      <div className="wrap home-aie-grid">
        <div className="home-aie-copy">
          <p className="aie-kicker">AI Ecosystem</p>
          <h2 id="home-aie-heading">Your <span className="aie-nowrap"><ToolRotator words={platforms} />,</span> set up for <em>your business.</em></h2>
          <p className="home-aie-lead">We turn the AI accounts your team already has into one shared workspace that knows your context, package your recurring work as workflows anyone can run, and stay until using it is routine.</p>
          <ol className="home-aie-phases">
            {phases.map((p, i) => (
              <li key={p.name}>
                <span>0{i + 1} · {p.name}</span>
                <strong>{p.title}</strong>
              </li>
            ))}
          </ol>
          <p className="aie-platforms"><span>Works with</span>{platforms.map((p) => <strong key={p}>{p}</strong>)}</p>
          <div className="aie-hero-actions">
            <a className="btn btn-blue" href={ecosystemPath}>Explore the AI Ecosystem</a>
            <a className="aie-textlink" href="/inquiry">Get your free AI adoption score</a>
          </div>
        </div>
        <WorkspacePreview />
      </div>
    </section>
  );
}
