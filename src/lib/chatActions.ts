import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import { WindowId } from '../types';

/** A button under a chat reply: opens a window, or downloads a file */
export type ChatAction =
  | { label: string; window: WindowId; projectId?: string }
  | { label: string; download: string };

const TOPICS: [RegExp, ChatAction[]][] = [
  [/\b(resume|résumé|cv)\b/, [
    { label: 'Open resume', window: 'resume' },
    { label: 'Download PDF', download: profileData.resumePdfUrl },
  ]],
  [/\b(projects?|built|apps?|portfolio)\b/, [{ label: 'Open Projects', window: 'projects' }]],
  [/\b(experience|intern(ship)?s?|genpact|rites|jobs?|ieee|tedx\w*|debugging society|leadership)\b/, [{ label: 'Open Experience', window: 'experience' }]],
  [/\b(achievements?|awards?|certificates?|certifications?|hackathons?|flipkart|amazon|brainwave)\b/, [{ label: 'Open Achievements', window: 'certifications' }]],
  [/\b(skills?|tech stack|stack|languages?|technologies)\b/, [{ label: 'Open Skills', window: 'skills' }]],
  [/\b(education|college|school|study|studies|degree|university|nsut)\b/, [{ label: 'Open Education', window: 'education' }]],
  [/\b(contact|e-?mail|reach|hire|hiring|message|linkedin)\b/, [
    { label: 'Send a message', window: 'mail' },
    { label: 'Contact details', window: 'contact' },
  ]],
  [/\b(music|songs?|taylor)\b/, [{ label: 'Open Music Box', window: 'music' }]],
  [/\b(photos?|pictures?)\b/, [{ label: 'Open My Picture', window: 'photo' }]],
];

// Chosen from the question, so the buttons are always right whatever the AI writes
export const actionsFor = (question: string): ChatAction[] => {
  const q = question.toLowerCase();
  const named: ChatAction[] = projectsData
    .filter((p) => q.includes(p.name.toLowerCase()))
    .map((p) => ({ label: `Open ${p.name}`, window: 'projects', projectId: p.id }));
  const topics = TOPICS.filter(([pattern]) => pattern.test(q)).flatMap(([, actions]) => actions);
  return [...named, ...topics].slice(0, 2);
};

/** "open the resume", "take me to projects": go there straight away */
export const wantsToOpen = (question: string) =>
  /^(please |can you |could you )*(open|go to|take me to|redirect me to|navigate to)\b/i.test(question.trim());
