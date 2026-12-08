const offers = [
  {
    title: 'Claude for Business Teams',
    description: 'Bring a recurring task such as drafting client briefs or summarizing reports. Build a reusable Claude Project with shared instructions, examples, and a checklist for reviewing outputs.',
  },
  {
    title: 'Claude Code for Engineering Teams',
    description: 'Work through a small change in your own repository with Claude Code. Practise reading the codebase, planning the change, running tests, and reviewing the diff before merging.',
  },
  {
    title: 'Claude Implementation Consulting',
    description: 'Review your workflows and choose one worth piloting. We help you decide where a Claude Project fits, where an API integration makes sense, and how to measure quality and define human review.',
  },
];

export default function TrainingOffers() {
  return (
    <div className="home-offer-grid">
      {offers.map(({ title, description }) => (
        <article key={title}><h3>{title}</h3><p>{description}</p></article>
      ))}
    </div>
  );
}
