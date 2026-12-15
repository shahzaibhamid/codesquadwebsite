// Pre-consultation questions (/consultations). Shared by the form and the server
// action so both accept the same answers. Keep ids stable: they are saved with each lead.

export const skoolUrl = 'https://www.skool.com/vibecode-academy-9571';

// Where people go after answering. Replace with the 60-minute Calendly event once it exists.
export const consultCalendlyUrl = 'https://calendly.com/code_squad/30min';

// Answers that mark a student. Students leave their details but are not sent to Calendly.
export const STUDENT_OPTIONS = ['Student (school or university)', 'Recent graduate or looking for work'];
export const isStudent = (profession) => STUDENT_OPTIONS.includes(profession);

export const MIN_BOTTLENECK_WORDS = 30;
export const wordCount = (text) => (String(text || '').trim().match(/\S+/g) || []).length;

const allQuestions = [
  {
    id: 'profession',
    question: 'What best describes your work?',
    options: ['Business owner or founder', 'Executive or manager', 'Consultant or freelancer', 'Marketing or sales', 'Developer or technical role', ...STUDENT_OPTIONS],
    otherMaxLength: 80,
  },
  {
    id: 'bottleneck',
    question: 'What’s the biggest bottleneck you or your business is facing right now?',
    text: true,
    minWords: MIN_BOTTLENECK_WORDS,
    maxLength: 2000,
  },
];

// The questions to ask, given the answers so far: students skip the business question.
export function consultQuestions(answers = {}) {
  return isStudent(answers.profession) ? allQuestions.filter((q) => q.id !== 'bottleneck') : allQuestions;
}
