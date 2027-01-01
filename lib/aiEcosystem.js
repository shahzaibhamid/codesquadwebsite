// Content for /ai-ecosystem: CodeSquad's done-for-you AI operating system,
// built on whichever AI platform the team already uses. Copy is our own; keep claims to what we can stand behind.
import { peopleTrained } from './training';

export const ecosystemPath = '/ai-ecosystem';
export const ecosystemTitle = 'AI Ecosystem for Teams';
export const ecosystemDescription = 'CodeSquad turns the AI tools your team already pays for (Claude, ChatGPT, Gemini or Muse AI) into one shared workspace: loaded with your business context, your recurring work packaged as ready-to-run workflows, and recorded training on your own setup, so the team can use it every day.';

export const heroPoints = ['Done for you', 'No code required', 'Hands-on training'];

export const platforms = ['Claude', 'ChatGPT', 'Gemini', 'Muse AI'];

export const phases = [
  {
    name: 'Map',
    title: 'We find the work worth changing',
    text: 'We talk to the people who do the work, list the tasks they repeat every week and score each one. You approve the shortlist before anything is built.',
  },
  {
    name: 'Build',
    title: 'We set it up inside the tools you already use',
    text: 'Your business context goes in once. Each shortlisted task becomes a ready-to-run workflow, tested on your real examples rather than a demo.',
  },
  {
    name: 'Adopt',
    title: 'We stay until it becomes a habit',
    text: 'Every workflow comes with recorded training on your own setup. We check what the team is actually using and fix what gets skipped.',
  },
];

export const included = [
  {
    phase: 'Map',
    items: [
      { title: 'Workflow mapping sessions', text: 'Live sessions with a decision-maker and someone who does the work day to day.' },
      { title: 'A scored shortlist', text: 'Every recurring task scored on how often it happens, the time it takes, how clear the steps are and where the data lives.' },
      { title: 'A design you sign off', text: 'For each workflow: the steps, the inputs, and where a person reviews the output.' },
    ],
  },
  {
    phase: 'Build',
    items: [
      { title: 'Your business context, set up once', text: 'Offers, tone of voice, policies and good examples in a shared project or custom assistant the whole team uses.' },
      { title: 'Ready-to-run workflows', text: 'Each task packaged as a reusable assistant, project or automation, so anyone can run it the same way.' },
      { title: 'Tested on real cases', text: 'We run every workflow against your own examples and edge cases before handover.' },
    ],
  },
  {
    phase: 'Adopt',
    items: [
      { title: 'Recorded training', text: 'Recorded on your own setup, so your team can rewatch it any time.' },
      { title: 'Usage check-ins', text: 'We look at which workflows are used and which are not, and fix the reasons why.' },
      { title: 'A direct line for fixes', text: 'When something stops working, you talk to the person who built it.' },
    ],
  },
];

export const check = {
  questions: [
    { id: 'freq', label: 'How often does this task happen?', options: [['daily', 'Every day'], ['weekly', 'Every week'], ['monthly', 'Once a month or less']] },
    { id: 'who', label: 'Who does it?', options: [['one', 'One person'], ['few', 'A few people'], ['team', 'A whole team']] },
    { id: 'data', label: 'Where does the information live?', options: [['docs', 'Documents and email'], ['system', 'A CRM or other software'], ['scattered', 'Spread across several tools']] },
    { id: 'steps', label: 'How clear are the steps?', options: [['same', 'Same steps every time'], ['mostly', 'Mostly, with some judgement'], ['varies', 'Different every time']] },
  ],
  results: {
    later: { title: 'Not first on the list', text: 'A rare task done by one person seldom pays back first. Score a few weekly tasks instead and start with the most common one.' },
    project: { title: 'Start with a shared AI project', text: 'The steps still depend on judgement. Load the context and good examples into a shared project and train the team on it before automating anything.' },
    automate: { title: 'Package it as a ready-to-run workflow', text: 'It repeats often and the steps are predictable. That is exactly the kind of task we turn into a reusable workflow anyone on the team can run.' },
    connect: { title: 'Build it as a connected workflow', text: 'The work depends on data in your software, so the workflow should read from and write to those tools directly. A strong early candidate.' },
  },
};

export function recommend({ freq, who, data, steps }) {
  if (freq === 'monthly' && who === 'one') return 'later';
  if (steps === 'varies') return 'project';
  if (data !== 'docs' && freq !== 'monthly') return 'connect';
  if (steps === 'same' && freq !== 'monthly') return 'automate';
  return 'project';
}

export const fit = {
  yes: [
    'Your team has AI accounts but mostly uses them for one-off questions.',
    'Several people do the same recurring task, each in their own way.',
    'One person has figured AI out, and everyone else asks them.',
    'You want it built around your business, not another generic course.',
  ],
  no: [
    'You need a single automation for one task, not a change in how the team works.',
    'Nobody will own the workflows once they are handed over.',
    'You want a report of recommendations rather than something built and in use.',
  ],
};

// Video case studies, also shown at the top of each client's own case study page.
// On /ai-ecosystem: the first sits under the hero, the second after
// "Who we build this for". Numbers come from the published case study pages, except Harmony's
// "2 hires", which Shahzaib supplied. The 142 leads are from Aug 1 to Oct 23, 2026. The quotes are the
// client's own words (Harmony: case study page, ENERGYbits: said in the video itself).
export const videoCases = [
  {
    slug: 'harmony-medspa-patient-growth-automation',
    name: 'Harmony Med Spa',
    tag: 'Medical aesthetics',
    title: 'Every new lead gets a reply in about a minute, day or night',
    videoId: 'WtQPvKmYS3k',
    videoTitle: 'Shahzaib Hamid and Hayden Alamo of Harmony Med Spa discuss what changed',
    before: 'Enquiries waited hours for a reply, and people who did not book were rarely contacted again.',
    built: 'Instant text and email replies, a 14-day follow-up sequence, and one live dashboard around their existing booking system.',
    metrics: [
      { value: '~60 sec', label: 'to answer a new lead, down from hours' },
      { value: '2 hires', label: 'saved, with follow-up running on its own' },
      { value: '142 leads', label: 'tracked and followed up in 12 weeks' },
    ],
    quote: 'CodeSquad has done great work transitioning us from fragmented follow-up to a fully automated system.',
    person: 'Hayden Alamo',
    personImg: '/hayden-alamo.png',
  },
  {
    slug: 'energybits',
    name: 'ENERGYbits',
    tag: 'Consumer wellness brand',
    title: 'A small team runs 15+ marketing platforms from one dashboard',
    videoId: 'gnbMANnFxKw',
    videoTitle: 'ENERGYbits case study',
    before: 'Reports were pulled by hand from more than 15 platforms, and wholesale outreach was too manual to grow.',
    built: 'One AI-powered dashboard, a blog workflow that scores every draft before it goes live, and automated cold email.',
    metrics: [
      { value: '15+', label: 'ad, analytics and content platforms in one view' },
      { value: '+28.7%', label: 'organic search clicks over 100 days' },
      { value: '$186K', label: 'in pipeline from cold email' },
    ],
    quote: 'Having it all in one place really helps us to get a quick snapshot of what’s going on.',
    person: 'Brandon',
    personImg: '/brandon-energybits.webp',
  },
];

// Cards linking to the full case studies, lower on /ai-ecosystem (case study slugs).
export const proof = [
  'harmony-medspa-patient-growth-automation',
  'energybits',
  'careinn-dental-clinic',
];

// Card titles that differ from the homepage story headline. The $37.69 in Harmony's homepage
// headline is the cost of its Google Ads leads only, so this card leaves it out.
export const proofHeadlines = {
  'harmony-medspa-patient-growth-automation': '142 leads tracked and followed up in 12 weeks',
};

// Real client work: numbers come from the published case studies.
export const results = {
  client: 'Harmony Med Spa',
  task: 'Weekly patient follow-up',
  saved: '18+',
  before: { value: '20+ hrs/week', pct: 100 },
  after: { value: 'Under 2 hrs/week', pct: 9 },
  href: '/case-studies/harmony-medspa-patient-growth-automation',
};

export const walkAway = [
  'One shared AI workspace that already knows your business',
  'Your most repeated tasks packaged as ready-to-run workflows',
  'A short written guide for every workflow',
  'Hands-on training for everyone who runs them',
  'Usage check-ins, so you can see what the team actually uses',
  'Everything set up in your own accounts, so nothing is locked to us',
];

export const proofStats = [
  { slug: 'careinn-dental-clinic', label: 'Dental care', value: '60s', text: 'Every patient enquiry at CareInn Dental answered within 60 seconds, from day one.' },
  { slug: 'energybits', label: 'DTC wellness', value: '15+', text: 'Ad and content platforms ENERGYbits now runs from one marketing system.' },
  { slug: 'modern-law', label: 'Family law', value: '4', text: 'Law-firm brands at Modern Law publishing from one content engine.' },
];

export const testimonialSlug = 'gengyveusa';

export const engagements = [
  {
    name: 'Training',
    fit: 'Get your team using AI well',
    text: 'Recorded training built around your own work. Your team learns to use Claude, ChatGPT or Gemini on real tasks, set up repeatable workflows and keep building their own.',
  },
  {
    name: 'Ecosystem Build',
    fit: 'Change how the team works',
    text: 'The full map of your recurring work, two workflows built and tested, and recorded training on your own setup.',
    featured: true,
  },
  {
    name: 'Maintenance',
    fit: 'Keep everything running',
    text: 'We keep your workflows working as your tools and AI models change: one more workflow added each month, usage checks and fixes, small updates and a direct line to the builder.',
  },
];

export const faqs = [
  {
    q: 'We already pay for ChatGPT or Claude. What does this add?',
    a: 'The licence gives each person a blank chat. We add your business context, turn your recurring tasks into workflows anyone can run, and record training on your setup so the team can use them.',
  },
  {
    q: 'Which AI tools do you work with?',
    a: 'Claude, ChatGPT, Gemini and Muse AI. We build on the platform your team already has. If you have not chosen one yet, we help you pick based on your tools, budget and the work you want to change.',
  },
  {
    q: 'Do we need a technical person on the team?',
    a: 'No. We do the setup and building. You need someone who knows each task well enough to tell us what good output looks like.',
  },
  {
    q: 'How do you handle our data?',
    a: 'Everything is set up in your own AI accounts and tools, and each workflow only gets access to what it needs. Steps that matter keep a person reviewing the output.',
  },
  {
    q: 'Are there any extra charges?',
    a: 'No hidden charges. SEO, AEO, ad management, CRM and automation are all covered by the one monthly price, and you see that price upfront before we start. Your ad budget and any platforms you use, such as ChatGPT, Claude, Mailchimp or your CRM, are separate, and you pay those companies directly.',
  },
  {
    q: 'What happens after the workflows are built?',
    a: 'Every workflow is documented and lives in your account, so it keeps running if we step away. With monthly care, we add one more workflow each month, check usage and fix problems.',
  },
];

// ===== Landing page (client acquisition plan, Dec 2026) =====
export const startPath = '/inquiry';

// Flip to true once ENERGYbits confirms the "no added staff" line in writing.
export const energybitsConfirmed = false;

export const landingStats = [
  { value: '250+ hrs', label: 'Saved monthly on follow-up work for one client’s team' },
  { value: '10–15%', label: 'More leads within 2 months for one client' },
  energybitsConfirmed
    ? { value: '$186K · 0 hires', label: 'Pipeline from cold email, with no added staff' }
    : { value: 'Hours → under 60s', label: 'New lead response time for one client’s business' },
  { value: `${peopleTrained}`, label: 'People trained by our team' },
];

// The line across the bottom of the hero. Keep it to five short names.
export const covers = ['SEO', 'AEO', 'Ads', 'CRM', 'Automation'];

export const dayFourteen = [
  { title: 'One shared AI workspace', text: 'that knows your services, prices and tone' },
  { title: 'Two workflows, live', text: 'built in the tools your team already uses' },
  { title: 'Recorded training', text: 'on your own setup, to rewatch any time' },
];

// The three tiers the page names (Ecosystem Build, Maintenance, Training), priced.
// January offer: `was` is shown crossed out; `amount` is what the search markup reports.
export const pricing = [
  {
    tier: 'Ecosystem Build',
    label: 'Setup · 14 days',
    was: '$1,000',
    price: 'Free',
    note: 'For teams that start in January',
    items: ['Map the work worth changing', 'Shared workspace set up', 'Two workflows built and tested', 'Recorded training on your setup', 'Day-14 guarantee'],
    featured: true,
    amount: 0,
  },
  {
    tier: 'Maintenance',
    label: 'Monthly care',
    was: '$1,000',
    price: '$500',
    per: '/ month',
    note: 'Starts with your setup',
    items: ['SEO, AEO, ad management, CRM and automation', 'One more workflow added each month', 'Monthly usage check, fixes and small updates', 'Direct line to the builder'],
    amount: 500,
  },
  {
    tier: 'Training',
    label: 'Training only',
    price: 'Ask for a quote',
    note: 'For teams that want training without a build',
    items: ['Built around your own work', 'Recordings and guides'],
  },
];
