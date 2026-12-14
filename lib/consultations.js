// One-on-one paid consultations (/consultations).
// Session names, lengths, prices and booking links are placeholders:
// when the paid Calendly event types exist, paste each link into `bookingUrl`
// and set `price` (e.g. '$150'). Nothing else on the page needs to change.
import { peopleTrained } from './training';

export const consultPath = '/consultations';
export const consultTitle = 'One-on-One AI Consultations with Shahzaib Hamid';
export const consultDescription = 'Book a one-on-one video consultation with Shahzaib Hamid, founder of CodeSquad and AI trainer to 20,000+ people. Get clear answers on AI tools, automation and team rollout, plus a written follow-up.';

export const freeCallUrl = 'https://calendly.com/code_squad/30min';

export const heroPoints = ['One-on-one video call', 'Written follow-up', 'Any AI tool: Claude, ChatGPT, Gemini, Muse AI'];

export const sessions = [
  {
    id: 'quick',
    name: 'Quick Answer',
    length: '30 min',
    fit: 'One focused question',
    text: 'Bring one or two specific questions about a tool, a workflow or a decision you are stuck on.',
    get: ['Straight answers on the call', 'Recommended next step by email'],
    price: null,
    bookingUrl: '/inquiry',
  },
  {
    id: 'strategy',
    name: 'Strategy Session',
    length: '60 min',
    fit: 'One workflow or project',
    text: 'Work through one workflow, project or rollout in depth and leave knowing exactly what to build first.',
    get: ['A plan for one workflow or project', 'Tool and setup recommendations', 'Written summary within 48 hours'],
    price: null,
    bookingUrl: '/inquiry',
    featured: true,
  },
  {
    id: 'deep',
    name: 'Deep Dive',
    length: '90 min + prep',
    fit: 'Review of your current setup',
    text: 'Shahzaib reviews your current tools, workflows or codebase before the call, then you go through it together.',
    get: ['Review of your setup before the call', 'Prioritised list of improvements', 'Written roadmap within 48 hours'],
    price: null,
    bookingUrl: '/inquiry',
  },
];

export const topics = [
  'Choosing the right AI tool for your team',
  'Automating a recurring task or workflow',
  'Planning an AI rollout and team training',
  'Claude Code and AI-assisted development',
  'Reviewing an AI or automation setup you already have',
  'Patient-growth and follow-up systems for clinics',
  'Building a learning path into AI as a career',
];

export const steps = [
  { title: 'Choose a session', text: 'Pick the length that fits your question and a time that suits your timezone.' },
  { title: 'Share your context', text: 'Answer a few short questions so the call starts on your problem, not on introductions.' },
  { title: 'Meet one-on-one', text: 'A video call with Shahzaib. Bring your screen, your tools and your questions.' },
  { title: 'Get your follow-up', text: 'A written summary of what was decided and the next steps, so nothing is lost after the call.' },
];

// Profile: every fact below is taken from the founder page (content/founder.html)
// and the training section. Update both together.
export const profile = {
  name: 'Shahzaib Hamid',
  role: 'Founder & CEO, CodeSquad · PhD, Applied AI',
  photo: '/founder.jpeg',
  intro: 'Shahzaib has spent a decade on every side of applied AI: researching it, teaching it, and building it into real businesses. He founded CodeSquad in 2021 and now leads an engineering team that builds AI and automation systems for clients, while training thousands of beginners and business teams to use AI in their own work.',
  stats: [
    { value: peopleTrained, label: 'People trained' },
    { value: '2016', label: 'Teaching AI since' },
    { value: '2021', label: 'Founded CodeSquad' },
    { value: 'PhD', label: 'Applied AI' },
  ],
  roles: [
    {
      label: 'Entrepreneur',
      title: 'Founder & CEO of CodeSquad',
      text: 'He started CodeSquad in 2021 and leads the engineering team that designs and builds systems for clinics, e-commerce brands and service businesses.',
      proof: [
        { text: 'Harmony Med Spa cut weekly follow-up work from 20+ hours to under 2', href: '/case-studies/harmony-medspa-patient-growth-automation' },
        { text: 'ENERGYbits recorded 59,000 search clicks in 100 days', href: '/case-studies/energybits' },
      ],
    },
    {
      label: 'AI consultant',
      title: 'From research lab to client systems',
      text: 'He has advised healthcare, fintech and SaaS clients on AI and automation, and his PhD work applies deep learning to clinical problems.',
      proof: [
        { text: '98.81% gait-identification accuracy from single-camera video (PhD research)', href: '/case-studies/gait-analysis-phd-research' },
        { text: 'Multi-agent LLM system for remote patient monitoring', href: '/case-studies/rtm-kinetics' },
      ],
    },
    {
      label: 'Tech trainer',
      title: `${peopleTrained} people trained`,
      text: 'At DigiSkills he teaches beginners to build and deploy software with Claude. At CodeSquad he trains business teams to run the systems built with them.',
      proof: [
        { text: '12-week DigiSkills course with 24 hours of video', href: '/founder' },
        { text: 'Hands-on Claude workshops for business and engineering teams', href: '/services/training-consulting' },
      ],
    },
  ],
  experience: [
    { years: '2021 – Now', title: 'Founder & CEO', org: 'CodeSquad', text: 'Leads the engineering team building AI, automation and growth systems for clients.' },
    { years: '2026 – Now', title: 'Trainer', org: 'DigiSkills', text: 'AI Assisted Software Development (Vibe Coding).' },
    { years: '2023 – 2024', title: 'AI Expert', org: 'CODUP', text: 'AI and automation for healthcare, fintech and SaaS clients.' },
    { years: '2016 – 2021', title: 'AI Faculty & Researcher', org: 'Superior University', text: 'Taught and researched AI, machine learning and computer vision.' },
  ],
  education: [
    { years: '2019 – 2026', title: 'PhD, Applied AI' },
    { years: '2015 – 2018', title: 'MS, Computer Science' },
    { years: '2011 – 2015', title: 'BS, Electrical Engineering' },
  ],
  social: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/shahzaibhamidphd/' },
    { name: 'YouTube', href: 'https://www.youtube.com/@shahzaibhamidphd' },
    { name: 'Instagram', href: 'https://www.instagram.com/drshah.growth/' },
    { name: 'X', href: 'https://x.com/ShahzaibHamid6' },
  ],
};

export const faqs = [
  { q: 'How is this different from the free 30-minute call?', a: 'The free call is about whether CodeSquad should build something for you. A paid consultation is about your problem: you get Shahzaib’s advice and a written follow-up you can act on, whether or not you ever hire us.' },
  { q: 'Who will I speak with?', a: 'Shahzaib Hamid, founder of CodeSquad. Every consultation is one-on-one with him.' },
  { q: 'Which AI tools can we talk about?', a: 'Any of them. Most sessions cover Claude, ChatGPT, Gemini or Muse AI, plus the automation and CRM tools around them. The advice is about what fits your work, not a particular vendor.' },
  { q: 'What should I prepare?', a: 'Answer the short intake questions when you book. If you want feedback on a workflow, a document or code, share it beforehand. For a Deep Dive, we will ask for access to what you want reviewed.' },
  { q: 'Can I reschedule?', a: 'Yes. You can move your session up to 24 hours before it starts using the link in your confirmation email.' },
  { q: 'What if I need more than advice?', a: 'If your session shows a project worth building, we can scope it with you. You decide afterwards; there is no pressure to continue.' },
];
