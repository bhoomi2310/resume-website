import React, { useState, useEffect } from 'react';
import { IoBatteryFull, IoMoon, IoSunny, IoVolumeMedium, IoWifi } from 'react-icons/io5';
import { Search } from 'lucide-react';
import { searchShortcut } from '../UI/mac';
import { FaApple } from 'react-icons/fa';

interface MenuBarProps {
  activeAppName?: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenApp: (id: any) => void;
  openCount: number;
  onCloseAll: () => void;
  onQuickView: () => void;
  onSearch: () => void;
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
}) => {
  const [timeStr, setTimeStr] = useState<string>("");
  const [dateStr, setDateStr] = useState<string>("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  return (
    <header className="fixed top-0 left-0 right-0 h-7 z-50 mac-menu-glass flex items-center justify-between px-3 text-[13px] text-black/85 dark:text-white/95 select-none font-medium whitespace-nowrap">
      {/* Left side: Logo, Name, Active App, Menu items */}
      <div className="flex items-center gap-4">
        {/* Apple Logo with menu dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15 focus:outline-none"
            aria-label="System Menu"
          >
            <FaApple className="w-4 h-4" />
            <span className="font-bold">
              Bhoomi Gupta
            </span>
          </button>

          {isMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsMenuOpen(false)}
              />
              <div className="absolute top-7 left-0 w-60 p-1.5 mac-glass rounded-xl shadow-xl z-50 animate-in fade-in zoom-in-95 duration-100 text-slate-800 dark:text-slate-200">
                <button
                  onClick={() => {
                    onOpenApp('about');
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-1 rounded-md hover:bg-[#0A6CFF] hover:text-white flex items-center justify-between text-[13px]"
                >
                  <span>About This Portfolio</span>
                  <span className="text-[12px] opacity-50">⌘I</span>
                </button>
                <button
                  onClick={() => {
                    onOpenApp('resume');
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-1 rounded-md hover:bg-[#0A6CFF] hover:text-white flex items-center justify-between text-[13px]"
                >
                  <span>View Resume</span>
                  <span className="text-[12px] opacity-50">⌘R</span>
                </button>
                <button
                  onClick={() => {
                    onQuickView();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-1 rounded-md hover:bg-[#0A6CFF] hover:text-white flex items-center justify-between text-[13px]"
                >
                  <span>Quick View</span>
                </button>
                <button
                  onClick={() => {
                    onSearch();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-1 rounded-md hover:bg-[#0A6CFF] hover:text-white flex items-center justify-between text-[13px]"
                >
                  <span>Search</span>
                  <span className="text-[12px] opacity-50">{searchShortcut}</span>
                </button>
                <div className="my-1 mx-2.5 border-t border-slate-200/60 dark:border-slate-700/50" />
                <button
                  onClick={() => {
                    onToggleTheme();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-1 rounded-md hover:bg-[#0A6CFF] hover:text-white flex items-center justify-between text-[13px]"
                >
                  <span>Toggle {isDark ? "Light" : "Dark"} Mode</span>
                  <span className="text-[12px] opacity-50">⌘T</span>
                </button>
                <div className="my-1 mx-2.5 border-t border-slate-200/60 dark:border-slate-700/50" />
                <button
                  disabled={openCount === 0}
                  onClick={() => {
                    onCloseAll();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-1 rounded-md hover:bg-[#0A6CFF] hover:text-white text-[13px] disabled:opacity-40 disabled:pointer-events-none"
                >
                  Close All Windows
                </button>
                <button
                  onClick={() => {
                    window.location.reload();
                  }}
                  className="w-full text-left px-2.5 py-1 rounded-md hover:bg-[#0A6CFF] hover:text-white flex items-center justify-between text-[13px]"
                >
                  <span>Restart Desktop</span>
                  <span className="text-[12px] opacity-50">⌘⇧R</span>
                </button>
              </div>
            </>
          )}
        </div>

        {/* Active Application / Window Indicator */}
        <span className="font-semibold hidden sm:inline-block">
          {activeAppName}
        </span>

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
