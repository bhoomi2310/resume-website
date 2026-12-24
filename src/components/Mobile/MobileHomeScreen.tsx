import React, { useEffect, useRef, useState } from 'react';
import { Moon, Search, Sun } from 'lucide-react';
import { IoBatteryFull, IoWifi } from 'react-icons/io5';
import { profileData } from '../../data/profile';
import { WindowId } from '../../types';
import {
  MacAppStoreIcon,
  MacBooksIcon,
  MacContactsIcon,
  MacGithubIcon,
  MacLinkedinIcon,
  MacMailIcon,
  MacMessagesIcon,
  MacMusicIcon,
  MacPhotosIcon,
  MacSafariIcon,
  MacTerminalIcon,
} from '../Desktop/MacIcons';
import { CalendarIcon, FilesIcon, NotesIcon } from './IosIcons';
import {
  AchievementsWidget,
  CalendarWidget,
  ClockWidget,
  ExperienceWidget,
  focusRing,
  label,
  OpenApp,
  press,
  ProjectsWidget,
  surface,
} from './Widgets';

interface MobileHomeScreenProps {
  onOpenApp: OpenApp;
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

const firstPageApps: App[] = [
  { label: 'About Me', icon: NotesIcon, window: 'about' },
  { label: 'Experience', icon: CalendarIcon, window: 'experience' },
  { label: 'Skills', icon: MacTerminalIcon, window: 'skills' },
  { label: 'Education', icon: MacBooksIcon, window: 'education' },
  { label: 'Achievements', icon: MacAppStoreIcon, window: 'certifications' },
  { label: 'Contact', icon: MacContactsIcon, window: 'contact' },
];

const secondPageApps: App[] = [
  { label: 'GitHub', icon: MacGithubIcon, url: profileData.github },
  { label: 'LinkedIn', icon: MacLinkedinIcon, url: profileData.linkedin },
  { label: 'Photos', icon: MacPhotosIcon, window: 'photo' },
  { label: 'Music', icon: MacMusicIcon, window: 'music' },
];

const dockApps: App[] = [
  { label: 'Projects', icon: MacSafariIcon, window: 'projects' },
  { label: 'Resume', icon: FilesIcon, window: 'resume' },
  { label: 'Ask AI', icon: MacMessagesIcon, window: 'chat' },
  { label: 'Mail', icon: MacMailIcon, window: 'mail' },
];

const glass = 'bg-white/55 dark:bg-black/30 backdrop-blur-xl text-black/80 dark:text-white';
const gap = 'gap-[clamp(12px,2.2dvh,22px)] short:gap-2.5 landscape:gap-2.5';

const AppButton: React.FC<{ app: App; onOpenApp: OpenApp; className?: string }> = ({ app, onOpenApp, className = 'flex' }) => (
  <button
    onClick={() => (app.window ? onOpenApp(app.window) : window.open(app.url, '_blank', 'noopener,noreferrer'))}
    className={`${className} flex-col items-center gap-0.5 rounded-xl ${press} ${focusRing}`}
  >
    <app.icon className="w-[68px] h-[68px] short:w-[60px] short:h-[60px] landscape:w-14 landscape:h-14" />
    <span className={`whitespace-nowrap ${label}`}>{app.label}</span>
  </button>
);

// One screen of the home page. On its side, widgets go left and apps go right.
const Page: React.FC<{ name: string; children: React.ReactNode }> = ({ name, children }) => (
  <section aria-label={name} className="w-full h-full flex-shrink-0 snap-center snap-always overflow-y-auto no-scrollbar">
    <div className={`mx-auto max-w-[430px] landscape:max-w-[860px] min-h-full px-5 pt-1.5 pb-2 flex flex-col ${gap} landscape:grid landscape:grid-cols-2 landscape:gap-x-8 landscape:content-center`}>
      {children}
    </div>
  </section>
);

const AppGrid: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="grid grid-cols-4 gap-y-[clamp(10px,1.8dvh,20px)] short:gap-y-1.5 landscape:gap-y-2 landscape:content-center">{children}</div>
);

export const MobileHomeScreen: React.FC<MobileHomeScreenProps> = ({ onOpenApp, isDark, onToggleTheme, onQuickView, onSearch }) => {
  const [now, setNow] = useState(() => new Date());
  const [page, setPage] = useState(0);
  const pagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    const pages = pagesRef.current;
    pages?.scrollTo({ left: index * pages.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="h-full flex flex-col select-none pt-[env(safe-area-inset-top)] pb-[max(12px,env(safe-area-inset-bottom))]">
      {/* Status bar */}
      <div className="flex-shrink-0 h-11 landscape:h-9 w-full mx-auto max-w-[430px] landscape:max-w-[860px] pl-7 pr-5 flex items-center justify-between text-[#1D1D1F] dark:text-white">
        <span className="text-[16px] font-semibold tabular-nums">
          {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/ [AP]M/, '')}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`w-11 h-11 landscape:h-9 grid place-items-center rounded-full ${focusRing}`}
          >
            {isDark ? <Sun className="w-[19px] h-[19px]" strokeWidth={2.2} /> : <Moon className="w-[18px] h-[18px]" strokeWidth={2.4} />}
          </button>
          <span aria-hidden="true" className="flex items-end gap-[2px]">
            {[5, 7, 9, 11].map((height) => <span key={height} className="w-[3px] rounded-[1px] bg-current" style={{ height }} />)}
          </span>
          <IoWifi aria-hidden="true" className="w-[18px] h-[18px]" />
          <IoBatteryFull aria-hidden="true" className="w-[26px] h-[26px]" />
        </div>
      </div>

      {/* Pages, swiped sideways */}
      <div
        ref={pagesRef}
        onScroll={(e) => setPage(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex-1 min-h-0 flex overflow-x-auto overflow-y-hidden snap-x snap-mandatory overscroll-x-contain no-scrollbar"
      >
        <Page name="Home screen, page 1">
          <div className={`flex flex-col ${gap}`}>
            <div className={`p-4 short:p-3 landscape:p-3 rounded-[24px] shadow-[0_8px_24px_rgba(0,0,0,0.2)] ${surface}`}>
              <div className="flex items-center gap-3.5">
                <button onClick={() => onOpenApp('photo')} aria-label="View my picture" className={`flex-shrink-0 rounded-full ${press} ${focusRing}`}>
                  <img
                    src={profileData.photoUrl}
                    alt=""
                    draggable={false}
                    className="w-[68px] h-[68px] short:w-[60px] short:h-[60px] landscape:w-14 landscape:h-14 rounded-full object-cover"
                  />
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
                className={`mt-3.5 short:mt-2.5 landscape:mt-2 w-full h-11 short:h-10 landscape:h-9 rounded-[14px] bg-[#0A6CFF] text-white text-[15px] font-semibold ${press} focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6CFF] focus-visible:ring-offset-2`}
              >
                See everything on one page
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <ProjectsWidget onOpenApp={onOpenApp} />
              <ExperienceWidget onOpenApp={onOpenApp} />
            </div>
          </div>
          <AppGrid>
            {/* On its side, the phone has no room for a dock, so its apps join the first page */}
            {dockApps.map((app) => <AppButton key={app.label} app={app} onOpenApp={onOpenApp} className="hidden landscape:flex" />)}
            {firstPageApps.map((app) => <AppButton key={app.label} app={app} onOpenApp={onOpenApp} />)}
          </AppGrid>
        </Page>

        <Page name="Home screen, page 2">
          <div className={`flex flex-col portrait:flex-1 portrait:max-h-[540px] ${gap}`}>
            <div className="grid grid-cols-2 gap-4">
              <ClockWidget now={now} />
              <CalendarWidget now={now} />
            </div>
            <AchievementsWidget onOpenApp={onOpenApp} />
          </div>
          <AppGrid>
            {secondPageApps.map((app) => <AppButton key={app.label} app={app} onOpenApp={onOpenApp} />)}
          </AppGrid>
        </Page>
      </div>

      {/* Search and page dots */}
      <div className="flex-shrink-0 py-2.5 short:py-1.5 landscape:pt-1 landscape:pb-0 flex justify-center gap-2">
        <button onClick={onSearch} className={`h-8 px-3.5 rounded-full flex items-center gap-1.5 text-[13px] font-medium ${glass} ${focusRing}`}>
          <Search className="w-3.5 h-3.5" strokeWidth={2.6} />
          Search
        </button>
        <div className={`h-8 px-1.5 rounded-full flex items-center ${glass}`}>
          {[0, 1].map((index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              aria-label={`Go to page ${index + 1}`}
              aria-current={page === index ? 'page' : undefined}
              className={`w-6 h-8 grid place-items-center rounded-full ${focusRing}`}
            >
              <span className={`w-2 h-2 rounded-full bg-current transition-opacity ${page === index ? '' : 'opacity-35'}`} />
            </button>
          ))}
        </div>
      </div>

      <nav
        aria-label="Dock"
        className="landscape:hidden flex-shrink-0 w-[calc(100%-24px)] max-w-[406px] mx-auto mac-dock-glass rounded-[32px] px-2 pt-2 pb-2.5 short:pt-1 short:pb-2 grid grid-cols-4"
      >
        {dockApps.map((app) => <AppButton key={app.label} app={app} onOpenApp={onOpenApp} />)}
      </nav>
    </div>
  );
};
