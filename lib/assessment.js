const services = {
  'AI and workflow automation': 'ai',
  'Custom software or CRM': 'software',
  'Content and search visibility': 'growth',
  'Paid advertising': 'growth',
  'Team training': 'ai',
  'Consulting or help choosing': 'consulting',
};

function question(id, question, options) {
  return { id, question, options };
}

const service = question('service', 'What would you most like help with?', Object.keys(services));
const industry = {
  ...question('industry', 'What kind of business or organization do you represent?', [
    'Professional services', 'Healthcare or wellness', 'Retail or e-commerce', 'Technology or software', 'Education or training',
  ]),
  otherMaxLength: 80,
};
const team = question('teamSize', 'Who will use the solution or training?', [
  'Just me', '2–5 people', '6–20 people', '21+ people', 'Still deciding',
]);
const timeline = question('timeline', 'When would you like to start?', [
  'Within 30 days', 'In 1–3 months', 'In 3–6 months', 'Just exploring',
]);
const aiPractice = question('aiPractice', 'How do you use AI for recurring work today?', [
  'Haven’t started', 'Write prompts from scratch', 'Reuse saved prompts', 'Use a shared project or assistant', 'Run multi-step workflows or agents',
]);
const handoff = question('handoff', 'If the person who built an AI workflow were away tomorrow, could someone else run it?', [
  'Independently', 'With written instructions', 'Only with the builder’s help', 'We haven’t rolled out a workflow yet', 'Unsure',
]);
const hours = question('manualHours', 'In a typical week, how much time do you spend on repetitive work you’d like to automate?', [
  'Under 2 hours', '2–5 hours', '6–10 hours', 'More than 10 hours', 'Unsure',
]);
const branches = {
  software: [
    question('currentSystem', 'How do you manage the process you want to improve?', ['Spreadsheets or email', 'Several disconnected tools', 'An existing CRM', 'Custom software', 'Starting from scratch']),
    question('systemGoal', 'What should the new system make easier first?', ['Track customers and follow-ups', 'Connect tools and data', 'Reduce repetitive work', 'Give customers a portal or app', 'Help us define the scope']),
  ],
  growth: [
    question('acquisition', 'Where do most new inquiries come from today?', ['Search or maps', 'Paid ads', 'Social or content', 'Referrals', 'We don’t know yet']),
    question('growthGoal', 'What would make the biggest difference?', ['Reach more potential buyers', 'Attract better-fit inquiries', 'Convert more inquiries into customers', 'Know which channels produce revenue', 'Identify where to start']),
  ],
  consulting: [
    question('bottleneck', 'Where does work most often slow down?', ['Repetitive admin', 'Disconnected systems', 'Customer acquisition or follow-up', 'Team skills or adoption', 'We need help identifying it']),
    question('consultingGoal', 'What would you like to leave the consultation with?', ['A prioritized list of opportunities', 'A project scope', 'A team training plan', 'A review of our current tools and spending']),
  ],
};

export function assessmentQuestions(answers) {
  const branch = service.options.includes(answers.service) ? services[answers.service] : 'ai';
  const middle = branch === 'ai' ? [aiPractice, answers.teamSize === 'Just me' ? hours : handoff] : branches[branch];
  return [service, industry, team, ...middle, timeline];
}
