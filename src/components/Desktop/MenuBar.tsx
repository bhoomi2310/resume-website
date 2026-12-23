import React, { useState, useEffect } from 'react';
import { IoBatteryFull, IoMoon, IoSunny, IoVolumeMedium, IoWifi } from 'react-icons/io5';
import { Search } from 'lucide-react';
import { optionKey, searchShortcut } from '../UI/mac';
import { WindowId } from '../../types';
import { FaApple } from 'react-icons/fa';

type MenuEntry = 'separator' | { label: string; shortcut?: string; disabled?: boolean; run: () => void };

const sections: [WindowId, string][] = [
  ['about', 'About Me'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['certifications', 'Achievements'],
  ['contact', 'Contact'],
  ['resume', 'Resume'],
];

// A menu bar title with its dropdown
const Menu: React.FC<{
  title: React.ReactNode;
  label: string;
  entries: MenuEntry[];
  isOpen: boolean;
  onToggle: () => void;
  onHover: () => void;
  onClose: () => void;
  className?: string;
}> = ({ title, label, entries, isOpen, onToggle, onHover, onClose, className = '' }) => (
  <div className={`relative ${className}`}>
    <button
      onClick={onToggle}
      onMouseEnter={onHover}
      aria-label={label}
      aria-haspopup="menu"
      aria-expanded={isOpen}
      className={`relative z-50 flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6CFF] ${
        isOpen ? 'bg-black/10 dark:bg-white/15' : ''
      }`}
    >
      {title}
    </button>
    {isOpen && (
      <>
        <div className="fixed inset-x-0 top-0 h-screen z-40" onClick={onClose} />
        <div
          role="menu"
          aria-label={label}
          className="absolute top-7 left-0 w-60 p-1.5 rounded-xl z-50 bg-[#F4F4F6] dark:bg-[#2A2A2C] ring-1 ring-black/15 dark:ring-white/20 shadow-[0_12px_34px_rgba(0,0,0,0.35)]"
        >
          {entries.map((entry, index) =>
            entry === 'separator' ? (
              <div key={index} className="my-1 mx-2.5 border-t border-black/10 dark:border-white/15" />
            ) : (
              <button
                key={entry.label}
                role="menuitem"
                disabled={entry.disabled}
                onClick={() => {
                  onClose();
                  entry.run();
                }}
                className="group w-full text-left px-2.5 py-1 rounded-md hover:bg-[#0A6CFF] hover:text-white focus:outline-none focus-visible:bg-[#0A6CFF] focus-visible:text-white flex items-center justify-between disabled:opacity-40 disabled:pointer-events-none"
              >
                <span>{entry.label}</span>
                {entry.shortcut && (
                  <span className="text-[12px] text-black/55 dark:text-white/60 group-hover:text-white">{entry.shortcut}</span>
                )}
              </button>
            )
          )}
        </div>
      </>
    )}
  </div>
);

interface MenuBarProps {
  activeAppName?: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenApp: (id: any) => void;
  openCount: number;
  onCloseAll: () => void;
  onQuickView: () => void;
  onSearch: () => void;
  /** Controls for the window in front, if there is one */
  activeWindow: { minimize: () => void; zoom: () => void; close: () => void } | null;
}

export const MenuBar: React.FC<MenuBarProps> = ({
  activeAppName = "Finder",
  isDark,
  onToggleTheme,
  onOpenApp,
  openCount,
  onCloseAll,
  onQuickView,
  onSearch,
  activeWindow,
}) => {
  const [timeStr, setTimeStr] = useState<string>("");
  const [dateStr, setDateStr] = useState<string>("");
  const [openMenu, setOpenMenu] = useState<'apple' | 'app' | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const dateFormatted = now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      const timeFormatted = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setDateStr(dateFormatted);
      setTimeStr(timeFormatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Escape closes the menu, not the window behind it
  useEffect(() => {
    if (!openMenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setOpenMenu(null);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [openMenu]);

  const menuProps = (id: 'apple' | 'app') => ({
    isOpen: openMenu === id,
    onToggle: () => setOpenMenu(openMenu === id ? null : id),
    // Once one menu is open, moving across the bar switches between them
    onHover: () => openMenu && setOpenMenu(id),
    onClose: () => setOpenMenu(null),
  });

  const appleMenu: MenuEntry[] = [
    { label: 'About This Portfolio', shortcut: optionKey('I'), run: () => onOpenApp('about') },
    { label: 'View Resume', shortcut: optionKey('R'), run: () => onOpenApp('resume') },
    { label: 'Quick View', shortcut: optionKey('Q'), run: onQuickView },
    { label: 'Search', shortcut: searchShortcut, run: onSearch },
    'separator',
    { label: `Switch to ${isDark ? 'Light' : 'Dark'} Mode`, shortcut: optionKey('T'), run: onToggleTheme },
    'separator',
    { label: 'Close All Windows', shortcut: optionKey('W'), disabled: openCount === 0, run: onCloseAll },
    { label: 'Restart Desktop', run: () => window.location.reload() },
  ];

  const appMenu: MenuEntry[] = [
    ...sections.map(([id, label]) => ({ label, run: () => onOpenApp(id) })),
    ...(activeWindow
      ? ([
          'separator',
          { label: 'Minimize Window', run: activeWindow.minimize },
          { label: 'Zoom Window', run: activeWindow.zoom },
          { label: 'Close Window', shortcut: 'Esc', run: activeWindow.close },
        ] as MenuEntry[])
      : []),
  ];

  return (
    <header className="fixed top-0 left-0 right-0 h-7 z-50 mac-menu-glass flex items-center justify-between px-3 text-[13px] text-black/85 dark:text-white/95 select-none font-medium whitespace-nowrap">
      {/* Left side: Logo, Name, Active App, Menu items */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <Menu
            label="Apple menu"
            title={
              <>
                <FaApple className="w-4 h-4" />
                <span className="font-bold">Bhoomi Gupta</span>
              </>
            }
            entries={appleMenu}
            {...menuProps('apple')}
          />
          <Menu
            label={`${activeAppName} menu`}
            title={<span className="font-semibold">{activeAppName}</span>}
            entries={appMenu}
            {...menuProps('app')}
          />
        </div>

        {/* Standard macOS Menu Items */}
        <nav className="hidden lg:flex items-center gap-4">
          <button onClick={() => onOpenApp('projects')} className="hover:opacity-70">
            Projects
          </button>
          <button onClick={() => onOpenApp('experience')} className="hover:opacity-70">
            Experience
          </button>
          <button onClick={() => onOpenApp('skills')} className="hover:opacity-70">
            Skills
          </button>
          <button onClick={() => onOpenApp('certifications')} className="hover:opacity-70">
            Achievements
          </button>
          <button onClick={() => onOpenApp('chat')} className="hover:opacity-70">
            Ask AI
          </button>
        </nav>
      </div>

      {/* Right side: Flavor controls & Live clock */}
      <div className="flex items-center gap-3">
        {openCount > 0 && (
          <button
            onClick={onCloseAll}
            title={`Close ${openCount} open ${openCount === 1 ? 'window' : 'windows'}`}
            className="h-5 px-2 rounded bg-black/10 hover:bg-black/20 dark:bg-white/15 dark:hover:bg-white/25 text-[12px] whitespace-nowrap"
          >
            Close all
          </button>
        )}

        {/* Spotlight */}
        <button
          onClick={onSearch}
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 flex items-center"
          title={`Search (${searchShortcut})`}
          aria-label="Search"
        >
          <Search className="w-[15px] h-[15px]" strokeWidth={2.4} />
        </button>

        {/* Theme toggle */}
        <button
          onClick={onToggleTheme}
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 flex items-center"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle theme"
        >
          {isDark ? <IoSunny className="w-4 h-4" /> : <IoMoon className="w-3.5 h-3.5" />}
        </button>

        {/* Volume icon */}
        <button
          onClick={() => onOpenApp('music')}
          className="hidden sm:block"
          title="Music Box"
          aria-label="Open Music Box"
        >
          <IoVolumeMedium className="w-[18px] h-[18px]" />
        </button>

        {/* Battery */}
        <span className="hidden sm:inline-flex" title="Battery: 100%">
          <IoBatteryFull className="w-[22px] h-[22px]" />
        </span>

        {/* Wi-Fi */}
        <span className="hidden sm:inline-flex" title="Wi-Fi: Connected">
          <IoWifi className="w-[17px] h-[17px]" />
        </span>

        {/* Live Date and Time */}
        <div className="flex items-center gap-2 tabular-nums">
          <span className="hidden lg:inline">{dateStr}</span>
          <span>{timeStr}</span>
        </div>
      </div>
    </header>
  );
};
