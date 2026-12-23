import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FileText, Moon, Search } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { educationData } from '../data/education';
import { experiencesData } from '../data/experience';
import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import { skillGroupsData } from '../data/skills';
import { WindowId } from '../types';
import {
  MacAppStoreIcon,
  MacBooksIcon,
  MacBriefcaseIcon,
  MacContactsIcon,
  MacFinderIcon,
  MacGithubIcon,
  MacLinkedinIcon,
  MacMailIcon,
  MacMessagesIcon,
  MacMusicIcon,
  MacPhotosIcon,
  MacPreviewIcon,
  MacSafariIcon,
  MacTerminalIcon,
  MacTrashIcon,
} from './Desktop/MacIcons';

type Icon = React.ComponentType<{ className?: string }>;

interface Entry {
  id: string;
  title: string;
  detail: string;
  /** Extra words that should find this entry */
  keywords?: string;
  icon: Icon;
  run: () => void;
}

interface SpotlightProps {
  onClose: () => void;
  onOpenApp: (id: WindowId, projectId?: string | null) => void;
  onQuickView: () => void;
  onToggleTheme: () => void;
}

const symbol = (Glyph: Icon): Icon => () => (
  <span className="w-full h-full p-[7%] flex">
    <span className="flex-1 rounded-[23%] bg-[#0A6CFF] text-white flex items-center justify-center">
      <Glyph className="w-[58%] h-[58%]" />
    </span>
  </span>
);
const QuickViewIcon = symbol(FileText);
const ThemeIcon = symbol(Moon);

const external = (url: string) => () => window.open(url, '_blank', 'noopener,noreferrer');

const buildEntries = ({ onOpenApp, onQuickView, onToggleTheme }: SpotlightProps): Entry[] => {
  const app = (id: WindowId, title: string, icon: Icon, keywords = ''): Entry => ({
    id: `app-${id}`, title, detail: 'Section', icon, keywords, run: () => onOpenApp(id),
  });
  return [
    { id: 'quick-view', title: 'Quick view', detail: 'Everything on one page', keywords: 'summary overview simple', icon: QuickViewIcon, run: onQuickView },
    app('projects', 'Projects', MacSafariIcon, 'work portfolio apps'),
    app('experience', 'Experience', MacBriefcaseIcon, 'jobs internships work career'),
    app('resume', 'Resume', MacPreviewIcon, 'cv pdf download'),
    app('certifications', 'Achievements', MacAppStoreIcon, 'certificates awards hackathons'),
    app('contact', 'Contact', MacContactsIcon, 'email hire reach'),
    app('about', 'About Me', MacFinderIcon, 'bio bhoomi'),
    app('skills', 'Skills', MacTerminalIcon, 'tech stack tools'),
    app('education', 'Education', MacBooksIcon, 'college school degree'),
    app('mail', 'Mail', MacMailIcon, 'message email send'),
    app('chat', 'Ask Bhoomi AI', MacMessagesIcon, 'chatbot question'),
    app('music', 'Music Box', MacMusicIcon, 'song'),
    app('photo', 'My Picture', MacPhotosIcon, 'photo'),
    app('trash', 'Trash', MacTrashIcon, 'bugs bin'),
    ...projectsData.map((p) => ({
      id: `project-${p.id}`, title: p.name, detail: p.tagline, icon: MacSafariIcon,
      keywords: ['project', p.badge, p.feature, ...p.techStack].join(' '), run: () => onOpenApp('projects', p.id),
    })),
    ...experiencesData.map((e) => ({
      id: `experience-${e.id}`, title: e.company, detail: e.role, icon: MacBriefcaseIcon,
      keywords: (e.skills ?? []).join(' '), run: () => onOpenApp('experience', e.id),
    })),
    ...achievementsData.map((a) => ({
      id: `achievement-${a.id}`, title: a.organization, detail: a.title, icon: MacAppStoreIcon,
      keywords: `${a.type} certificate`, run: () => onOpenApp('certifications'),
    })),
    ...educationData.map((e) => ({
      id: `education-${e.degree}`, title: e.institution, detail: e.degree, icon: MacBooksIcon, run: () => onOpenApp('education'),
    })),
    ...skillGroupsData.map((g) => ({
      id: `skills-${g.category}`, title: g.category, detail: g.skills.join(', '), icon: MacTerminalIcon, run: () => onOpenApp('skills'),
    })),
    { id: 'theme', title: 'Switch light or dark mode', detail: 'Appearance', keywords: 'theme', icon: ThemeIcon, run: onToggleTheme },
    { id: 'github', title: 'GitHub', detail: 'Opens in a new tab', keywords: 'code', icon: MacGithubIcon, run: external(profileData.github) },
    { id: 'linkedin', title: 'LinkedIn', detail: 'Opens in a new tab', icon: MacLinkedinIcon, run: external(profileData.linkedin) },
  ];
};

// Name matches come first, then descriptions and tools. Every typed word must match.
const score = (entry: Entry, query: string) => {
  const title = entry.title.toLowerCase();
  const all = `${title} ${entry.detail} ${entry.keywords ?? ''}`.toLowerCase();
  if (!query.split(/\s+/).every((word) => all.includes(word))) return 0;
  if (title.startsWith(query)) return 4;
  if (title.includes(query)) return 3;
  return all.includes(` ${query}`) ? 2 : 1;
};

export const Spotlight: React.FC<SpotlightProps> = (props) => {
  const { onClose, onOpenApp } = props;
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const entries = useMemo(() => buildEntries(props), [props]);

  // Give focus back to whatever had it before
  const [previousFocus] = useState(() => document.activeElement as HTMLElement | null);
  useEffect(() => () => previousFocus?.focus?.(), [previousFocus]);

  const q = query.trim().toLowerCase();
  const matches = q
    ? entries
        .map((entry) => ({ entry, rank: score(entry, q) }))
        .filter(({ rank }) => rank > 0)
        .sort((a, b) => b.rank - a.rank)
        .map(({ entry }) => entry)
        .slice(0, 8)
    : entries.slice(0, 6);
  const results: Entry[] = matches.length
    ? matches
    : [{ id: 'ask', title: 'Ask Bhoomi AI instead', detail: `Nothing found for “${query.trim()}”`, icon: MacMessagesIcon, run: () => onOpenApp('chat') }];

  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const choose = (entry: Entry) => {
    onClose();
    entry.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(results[active]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
    }
  };

  return (
    <div className="fixed inset-0 z-[70] px-4 pt-[14vh]" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search this portfolio"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="mx-auto max-w-[620px] rounded-[20px] overflow-hidden bg-[#F6F6F8]/95 dark:bg-[#2A2A2C]/95 backdrop-blur-2xl text-[#1D1D1F] dark:text-[#F5F5F7] ring-1 ring-black/15 dark:ring-white/20 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
      >
        <label className="h-14 px-5 flex items-center gap-3">
          <Search className="w-5 h-5 flex-shrink-0 opacity-60" />
          <input
            autoFocus
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="spotlight-results"
            aria-activedescendant={`spotlight-${active}`}
            aria-label="Search projects, skills and sections"
            placeholder="Search projects, skills and sections"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            className="w-full min-w-0 bg-transparent outline-none text-[17px] sm:text-[20px] placeholder:text-black/50 dark:placeholder:text-white/50"
          />
        </label>
        <ul
          ref={listRef}
          id="spotlight-results"
          role="listbox"
          aria-label="Results"
          className="max-h-[52vh] overflow-y-auto p-2 border-t border-black/10 dark:border-white/10"
        >
          {results.map((entry, index) => {
            const selected = index === active;
            return (
              <li
                key={entry.id}
                id={`spotlight-${index}`}
                role="option"
                aria-selected={selected}
                onMouseMove={() => setActive(index)}
                onClick={() => choose(entry)}
                className={`px-2.5 py-1.5 rounded-lg flex items-center gap-3 cursor-pointer ${selected ? 'bg-[#0A6CFF] text-white' : ''}`}
              >
                <span className="w-9 h-9 flex-shrink-0">
                  <entry.icon className="w-full h-full" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-medium truncate">{entry.title}</span>
                  <span className={`block text-[12px] truncate ${selected ? 'text-white/85' : 'text-black/60 dark:text-white/60'}`}>
                    {entry.detail}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
