import { projectsData } from '../data/projects';
import { WindowId } from '../types';

// Every section has its own address, e.g. #experience or #projects/naksha
const SLUGS: Record<WindowId, string> = {
  about: 'about',
  projects: 'projects',
  experience: 'experience',
  skills: 'skills',
  education: 'education',
  certifications: 'achievements',
  contact: 'contact',
  resume: 'resume',
  mail: 'mail',
  chat: 'ask-ai',
  music: 'music',
  photo: 'photo',
  trash: 'trash',
};
const QUICK_VIEW = 'quick-view';

export interface Route {
  window: WindowId | null;
  projectId: string | null;
  quickView: boolean;
}

export const parseRoute = (hash: string): Route => {
  const [slug, projectId] = hash.replace(/^#\/?/, '').toLowerCase().split('/');
  const window = (Object.keys(SLUGS) as WindowId[]).find((id) => SLUGS[id] === slug) ?? null;
  return {
    window,
    projectId: window === 'projects' && projectsData.some((p) => p.id === projectId) ? projectId : null,
    quickView: slug === QUICK_VIEW,
  };
};

export const routeHash = ({ window, projectId, quickView }: Route): string => {
  if (quickView) return `#${QUICK_VIEW}`;
  if (!window) return '';
  return `#${SLUGS[window]}${window === 'projects' && projectId ? `/${projectId}` : ''}`;
};
