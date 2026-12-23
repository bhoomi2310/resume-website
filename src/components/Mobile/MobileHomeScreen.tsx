import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Moon, Search, Sun } from 'lucide-react';
import genpactLogo from '../../assets/genpact.webp';
import { experiencesData } from '../../data/experience';
import { profileData } from '../../data/profile';
import { projectsData } from '../../data/projects';
import { WindowId } from '../../types';
import {
  MacAppStoreIcon,
  MacBooksIcon,
  MacContactsIcon,
  MacFinderIcon,
  MacGithubIcon,
  MacLinkedinIcon,
  MacMailIcon,
  MacMessagesIcon,
  MacMusicIcon,
  MacPreviewIcon,
  MacSafariIcon,
  MacTerminalIcon,
} from '../Desktop/MacIcons';

interface MobileHomeScreenProps {
  onOpenApp: (id: WindowId, projectId?: string | null) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onQuickView: () => void;
  onSearch: () => void;
}

interface App {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  window?: WindowId;
  url?: string;
}

const gridApps: App[] = [
  { label: 'About Me', icon: MacFinderIcon, window: 'about' },
  { label: 'Skills', icon: MacTerminalIcon, window: 'skills' },
  { label: 'Education', icon: MacBooksIcon, window: 'education' },
  { label: 'Achievements', icon: MacAppStoreIcon, window: 'certifications' },
  { label: 'Contact', icon: MacContactsIcon, window: 'contact' },
  { label: 'Music Box', icon: MacMusicIcon, window: 'music' },
  { label: 'GitHub', icon: MacGithubIcon, url: profileData.github },
  { label: 'LinkedIn', icon: MacLinkedinIcon, url: profileData.linkedin },
];

const dockApps: App[] = [
  { label: 'Projects', icon: MacSafariIcon, window: 'projects' },
  { label: 'Resume', icon: MacPreviewIcon, window: 'resume' },
  { label: 'Ask AI', icon: MacMessagesIcon, window: 'chat' },
  { label: 'Mail', icon: MacMailIcon, window: 'mail' },
];

const genpact = experiencesData.find((e) => e.id === 'genpact')!;

const focusRing = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-white';
const press = 'active:scale-[0.96] transition-transform duration-150';
const label = 'text-[12px] max-[350px]:text-[10px] leading-tight font-medium text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]';
const surface = 'bg-white dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_8px_24px_rgba(0,0,0,0.2)]';
const glass = 'bg-white/70 dark:bg-black/30 backdrop-blur-xl text-black/75 dark:text-white';
const widgetHeight = 'h-[clamp(132px,19dvh,168px)] short:h-[112px] landscape:h-[116px]';

const AppButton: React.FC<{ app: App; onOpenApp: MobileHomeScreenProps['onOpenApp']; className?: string }> = ({
  app,
  onOpenApp,
  className = 'flex',
}) => (
  <button
    onClick={() => (app.window ? onOpenApp(app.window) : window.open(app.url, '_blank', 'noopener,noreferrer'))}
    className={`${className} flex-col items-center gap-0.5 rounded-xl ${press} ${focusRing}`}
  >
    <app.icon className="w-[68px] h-[68px] short:w-[60px] short:h-[60px] landscape:w-14 landscape:h-14" />
    <span className={`whitespace-nowrap ${label}`}>{app.label}</span>
  </button>
);

// Flips through the projects; tapping opens the one on screen
const ProjectsWidget: React.FC<{ onOpenApp: MobileHomeScreenProps['onOpenApp'] }> = ({ onOpenApp }) => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const project = projectsData[index];

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % projectsData.length), 4500);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <button
      onClick={() => onOpenApp('projects', project.id)}
      aria-label={`Project: ${project.name}`}
      className={`block relative w-full overflow-hidden rounded-[24px] text-left ${widgetHeight} ${surface} ${press} ${focusRing}`}
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 flex flex-col ${surface}`}
        >
          <img src={project.image.small} alt="" draggable={false} className="flex-1 min-h-0 w-full object-cover object-top" />
          <span className="px-3.5 pt-2 pb-2.5">
            <span className="block text-[15px] leading-tight font-bold truncate">{project.name}</span>
            <span className="block mt-0.5 text-[12px] leading-tight text-black/60 dark:text-white/65 truncate">{project.badge ?? project.tagline}</span>
          </span>
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

export const MobileHomeScreen: React.FC<MobileHomeScreenProps> = ({
  onOpenApp,
  isDark,
  onToggleTheme,
  onQuickView,
  onSearch,
}) => (
  <div className="h-full overflow-y-auto overscroll-contain no-scrollbar select-none">
    <div className="min-h-full mx-auto max-w-[430px] landscape:max-w-[860px] px-5 pt-[max(12px,env(safe-area-inset-top))] pb-[calc(132px+env(safe-area-inset-bottom))] short:pb-[calc(112px+env(safe-area-inset-bottom))] landscape:pb-4 flex flex-col gap-[clamp(12px,2.2dvh,22px)] short:gap-2.5 landscape:grid landscape:grid-cols-2 landscape:gap-x-8 landscape:gap-y-3 landscape:content-center">
      {/* Search and appearance */}
      <div className="flex gap-2.5 landscape:col-span-2">
        <button onClick={onSearch} className={`flex-1 h-11 px-4 rounded-full flex items-center gap-2.5 text-[15px] ${glass} ${focusRing}`}>
          <Search className="w-[18px] h-[18px]" strokeWidth={2.3} />
          Search
        </button>
        <button
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className={`w-11 h-11 rounded-full grid place-items-center ${glass} ${focusRing}`}
        >
          {isDark ? <Sun className="w-[19px] h-[19px]" strokeWidth={2.2} /> : <Moon className="w-[19px] h-[19px]" strokeWidth={2.2} />}
        </button>
      </div>

      <div className="flex flex-col gap-[clamp(12px,2.2dvh,22px)] short:gap-2.5 landscape:gap-3">
        {/* Profile widget */}
        <section className={`p-4 short:p-3 rounded-[24px] ${surface}`}>
          <div className="flex items-center gap-3.5">
            <button onClick={() => onOpenApp('photo')} aria-label="View my picture" className={`flex-shrink-0 rounded-full ${press} ${focusRing}`}>
              <img src={profileData.photoUrl} alt="" draggable={false} className="w-[68px] h-[68px] short:w-[60px] short:h-[60px] rounded-full object-cover" />
            </button>
            <div className="min-w-0">
              <h1 className="text-[22px] leading-tight font-bold tracking-tight">{profileData.name}</h1>
              {profileData.subtitle.split(' | ').reverse().map((line) => (
                <p key={line} className="text-[13px] leading-snug text-black/60 dark:text-white/65">{line}</p>
              ))}
            </div>
          </div>
          <button
            onClick={onQuickView}
            className={`mt-3.5 w-full h-11 short:mt-2.5 short:h-10 landscape:h-9 landscape:mt-3 rounded-[14px] bg-[#0A6CFF] text-white text-[15px] font-semibold ${press} focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6CFF] focus-visible:ring-offset-2`}
          >
            See everything on one page
          </button>
        </section>

        <div className="grid grid-cols-2 gap-4">
          <div className="min-w-0 text-center">
            <ProjectsWidget onOpenApp={onOpenApp} />
            <span className={`mt-1.5 short:mt-1 block ${label}`}>Projects</span>
          </div>
          <div className="min-w-0 text-center">
            <button
              onClick={() => onOpenApp('experience')}
              className={`w-full p-3.5 rounded-[24px] flex flex-col text-left ${widgetHeight} ${surface} ${press} ${focusRing}`}
            >
              <img src={genpactLogo} alt="" draggable={false} className="w-11 h-11 short:w-9 short:h-9 landscape:w-9 landscape:h-9 rounded-[11px] ring-1 ring-black/10" />
              <span className="mt-auto text-[15px] leading-tight font-bold">{genpact.role}</span>
              <span className="mt-0.5 text-[12px] leading-tight text-black/60 dark:text-white/65">{genpact.company}, 2026</span>
            </button>
            <span className={`mt-1.5 short:mt-1 block ${label}`}>Experience</span>
          </div>
        </div>
      </div>

      {/* Apps. On its side, the phone has no room for a dock, so its apps join the grid. */}
      <div className="grid grid-cols-4 gap-y-[clamp(10px,1.8dvh,20px)] short:gap-y-1.5 landscape:gap-y-2 landscape:content-center">
        {dockApps.map((app) => <AppButton key={app.label} app={app} onOpenApp={onOpenApp} className="hidden landscape:flex" />)}
        {gridApps.map((app) => <AppButton key={app.label} app={app} onOpenApp={onOpenApp} />)}
      </div>
    </div>

    <nav
      aria-label="Dock"
      className="landscape:hidden fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 max-w-[406px] mx-auto mac-dock-glass rounded-[32px] px-2 pt-2 pb-2.5 short:pt-1 short:pb-2 grid grid-cols-4"
    >
      {dockApps.map((app) => <AppButton key={app.label} app={app} onOpenApp={onOpenApp} />)}
    </nav>
  </div>
);
