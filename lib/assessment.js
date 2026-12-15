// Free AI adoption assessment (/inquiry). Shared by the form and the server action,
// so both accept exactly the same answers and compute the same score.
// Keep ids stable: they are the form field names and are saved with each lead.

export const bookingUrl = 'https://calendly.com/code_squad/30min';

function question(id, question, options, extra = {}) {
  return { id, question, options, ...extra };
}

// Scored questions: each option is worth 0–4 points, in order. `area` is the
// dimension shown on the result screen.
function scored(id, area, text, options) {
  return question(id, text, options, { area, scored: true });
}

const context = [
  question('service', 'What would you most like help with?', [
    'AI and workflow automation', 'Team AI training', 'Custom software or CRM', 'Content and search visibility', 'Not sure yet',
  ]),
  question('industry', 'What kind of business or organization do you represent?', [
    'Professional services', 'Healthcare or wellness', 'Retail or e-commerce', 'Technology or software', 'Education or training',
  ], { otherMaxLength: 80 }),
  question('teamSize', 'How many people on your team could use AI at work?', [
    'Just me', '2–5 people', '6–20 people', '21–50 people', '50+ people',
  ]),
];

const scoredQuestions = [
  scored('aiUse', 'Everyday use', 'How does your team use AI today?', [
    'We haven’t started yet',
    'A few people try it on their own',
    'Most of us use it, each in our own way',
    'We share prompts and a common AI workspace',
    'AI runs multi-step workflows or agents for us',
  ]),
  scored('workflows', 'Workflows', 'How much of your recurring work does AI handle?', [
    'None yet',
    'Help drafting emails or documents',
    'One recurring task, start to finish',
    'Several recurring tasks',
    'Whole processes, connected to our tools',
  ]),
  scored('context', 'Business context', 'Does your AI know your business: brand voice, offers, FAQs and processes?', [
    'No, we explain everything from scratch each time',
    'Some people keep their own notes',
    'We have a few shared documents',
    'A shared AI workspace holds our key context',
    'It’s connected to our live tools and data',
  ]),
  scored('training', 'Team skills', 'How has your team learned to use AI?', [
    'No training yet',
    'Self-taught, on their own',
    'A one-off webinar or course',
    'Hands-on training on our own work',
    'Ongoing training and shared playbooks',
  ]),
  scored('handoff', 'Ownership', 'If the person who set up an AI workflow were away tomorrow, could someone else run it?', [
    'We haven’t set one up yet',
    'Only with that person’s help',
    'With some guesswork',
    'Yes, with written instructions',
    'Yes, anyone on the team can',
  ]),
  scored('measure', 'Measuring results', 'Do you track what AI saves you?', [
    'Not at all',
    'We have a rough feeling',
    'We spot-check a few tasks',
    'We track time saved on key tasks',
    'We report results regularly',
  ]),
];

const timeline = question('timeline', 'When would you like to move forward?', [
  'Within 30 days', 'In 1–3 months', 'In 3–6 months', 'Just exploring',
]);

export function assessmentQuestions() {
  return [...context, ...scoredQuestions, timeline];
}

export const STAGES = [
  {
    max: 25,
    n: 1,
    name: 'Getting started',
    summary: 'AI isn’t part of how your team works yet. That’s common, and it means the first wins are close: one well-chosen task can save hours a week.',
    steps: ['Pick one recurring task that eats time every week', 'Choose one AI tool for the team instead of five', 'Get everyone through a short hands-on session on that task'],
    offer: { text: 'See team AI training', href: '/services/training-consulting' },
  },
  {
    max: 50,
    n: 2,
    name: 'Experimenting',
    summary: 'People are trying AI, but each in their own way. The results depend on who is using it, and the good prompts live in one person’s head.',
    steps: ['Write down your business context once, so AI stops starting from zero', 'Turn your best prompts into shared, repeatable workflows', 'Train the team on those workflows, not on the tool in general'],
    offer: { text: 'See how the AI Ecosystem works', href: '/ai-ecosystem' },
  },
  {
    max: 75,
    n: 3,
    name: 'Building habits',
    summary: 'AI already handles real work for you. The next step is making it reliable: shared context, workflows anyone can run, and numbers that show what it saves.',
    steps: ['Package your recurring work as workflows with short written guides', 'Connect AI to the tools where your data already lives', 'Track time saved on your top three workflows'],
    offer: { text: 'See the AI Ecosystem build', href: '/ai-ecosystem' },
  },
  {
    max: 100,
    n: 4,
    name: 'Scaling',
    summary: 'You’re ahead of most teams. AI is built into how you work. The gains now come from connecting more processes and making sure results keep improving.',
    steps: ['Automate whole processes across tools, not single tasks', 'Review usage and results every month', 'Give a named owner responsibility for every workflow'],
    offer: { text: 'Book an executive consultation', href: '/consultations' },
  },
];

// Score 0–100 from the scored answers, plus the stage and the per-area breakdown.
// Returns null if any scored question is missing a valid answer.
export function scoreAssessment(answers) {
  const areas = [];
  let points = 0;
  for (const q of scoredQuestions) {
    const i = q.options.indexOf(answers[q.id]);
    if (i === -1) return null;
    points += i;
    areas.push({ id: q.id, area: q.area, value: Math.round((i / 4) * 100) });
  }
  const score = Math.round((points / (scoredQuestions.length * 4)) * 100);
  const stage = STAGES.find((s) => score <= s.max);
  // The two weakest areas are the biggest opportunities, but only areas that score
  // below the strongest one: if every area scores the same, none is singled out.
  const top = Math.max(...areas.map((a) => a.value));
  const focus = areas.filter((a) => a.value < top).sort((a, b) => a.value - b.value).slice(0, 2).map((a) => a.area);
  return { score, stage: { n: stage.n, name: stage.name }, areas, focus };
}

export const stageInfo = (n) => STAGES.find((s) => s.n === n);
