// Hero visual: an illustrative team AI workspace (platform-neutral), showing what the
// finished build looks like day to day. Example data only.
const knowledge = ['Brand voice', 'Pricing & offers', 'Client FAQs', 'Process docs'];
const workflows = [
  { name: 'Weekly client report', status: 'Ready', uses: 18 },
  { name: 'Proposal first draft', status: 'Ready', uses: 11 },
  { name: 'Lead follow-up email', status: 'Ready', uses: 26 },
  { name: 'Call notes to CRM', status: 'In build' },
];

export default function WorkspacePreview() {
  return (
    <figure className="aie-ws" aria-label="Example of a team AI workspace">
      <div className="aie-ws-bar">
        <span className="aie-ws-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>Your team’s AI workspace</span>
      </div>
      <div className="aie-ws-body">
        <p className="aie-ws-label">Business context</p>
        <ul className="aie-ws-chips">
          {knowledge.map((k) => <li key={k}>{k}</li>)}
        </ul>
        <p className="aie-ws-label">Workflows</p>
        <ul className="aie-ws-list">
          {workflows.map((w, i) => (
            <li key={w.name} style={{ '--i': i }}>
              <span className="aie-ws-name">{w.name}</span>
              <span className={`aie-ws-status${w.uses ? '' : ' is-build'}`}>{w.status}</span>
              <span className="aie-ws-uses">{w.uses ? `${w.uses} runs this week` : 'Testing on real cases'}</span>
            </li>
          ))}
        </ul>
        <div className="aie-ws-team">
          <span className="aie-ws-avatars" aria-hidden="true">{['AK', 'SM', 'JR', 'LT', 'NB'].map((a) => <i key={a}>{a}</i>)}</span>
          <span>Whole team using it this week</span>
        </div>
      </div>
      <figcaption>Example workspace</figcaption>
    </figure>
  );
}
