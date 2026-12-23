import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { achievementsData } from '../../data/achievements';
import { experiencesData } from '../../data/experience';
import { experienceLogos } from '../../data/experienceLogos';
import { projectsData } from '../../data/projects';
import { WindowId } from '../../types';

export type OpenApp = (id: WindowId, itemId?: string | null) => void;

export const focusRing = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-white';
export const press = 'active:scale-[0.96] transition-transform duration-150';
export const label =
  'text-[12px] max-[350px]:text-[10px] leading-tight font-medium text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]';
export const surface = 'bg-white dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-[#F5F5F7]';
const muted = 'text-black/60 dark:text-white/65';
const frame = `relative block w-full overflow-hidden rounded-[24px] text-left shadow-[0_8px_24px_rgba(0,0,0,0.2)] h-[clamp(132px,19dvh,168px)] short:h-[112px] landscape:h-[112px] ${surface}`;

const Widget: React.FC<{ name: string; className?: string; children: React.ReactNode }> = ({ name, className = '', children }) => (
  <div className={`min-w-0 text-center ${className}`}>
    {children}
    <span aria-hidden="true" className={`mt-1.5 short:mt-1 block ${label}`}>{name}</span>
  </div>
);

interface SlideshowProps<T extends { id: string }> {
  items: T[];
  /** Milliseconds before the first change, so the widgets do not all move together */
  delay: number;
  describe: (item: T) => string;
  onOpen: (item: T) => void;
  children: (item: T) => React.ReactNode;
}

// Fades through its items; tapping opens the one on screen
function Slideshow<T extends { id: string }>({ items, delay, describe, onOpen, children }: SlideshowProps<T>) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const item = items[index];

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setTimeout(() => setIndex((index + 1) % items.length), index === 0 ? delay : 4500);
    return () => clearTimeout(timer);
  }, [index, reduceMotion, delay, items.length]);

  return (
    <button onClick={() => onOpen(item)} aria-label={describe(item)} className={`${frame} ${press} ${focusRing}`}>
      <AnimatePresence initial={false}>
        <motion.span
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 flex ${surface}`}
        >
          {children(item)}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export const ProjectsWidget: React.FC<{ onOpenApp: OpenApp }> = ({ onOpenApp }) => (
  <Widget name="Projects">
    <Slideshow items={projectsData} delay={4500} describe={(p) => `Project: ${p.name}`} onOpen={(p) => onOpenApp('projects', p.id)}>
      {(p) => (
        <span className="w-full flex flex-col">
          <img src={p.image.small} alt="" draggable={false} className="flex-1 min-h-0 w-full object-cover object-top" />
          <span className="px-3.5 pt-2 pb-2.5">
            <span className="block text-[15px] leading-tight font-bold truncate">{p.name}</span>
            <span className={`block mt-0.5 text-[12px] leading-tight truncate ${muted}`}>{p.badge ?? p.tagline}</span>
          </span>
        </span>
      )}
    </Slideshow>
  </Widget>
);

export const ExperienceWidget: React.FC<{ onOpenApp: OpenApp }> = ({ onOpenApp }) => (
  <Widget name="Experience">
    <Slideshow
      items={experiencesData}
      delay={6750}
      describe={(e) => `Experience: ${e.role}, ${e.company}`}
      onOpen={(e) => onOpenApp('experience', e.id)}
    >
      {(e) => (
        <span className="w-full p-3.5 short:p-3 landscape:p-3 flex flex-col">
          <img
            src={experienceLogos[e.id]}
            alt=""
            draggable={false}
            className="w-12 h-12 short:w-9 short:h-9 landscape:w-9 landscape:h-9 rounded-[12px] object-cover ring-1 ring-black/10 dark:ring-white/15"
          />
          <span className="mt-auto text-[15px] short:text-[14px] leading-tight font-bold line-clamp-2">{e.role}</span>
          <span className={`mt-0.5 text-[12px] leading-tight truncate ${muted}`}>{e.company}</span>
        </span>
      )}
    </Slideshow>
  </Widget>
);

// Left out: the DTU certificate says "participation", which clashes with the title beside it
const certified = achievementsData.filter((a) => a.certificate && a.id !== 'dtu-brainwave');

export const AchievementsWidget: React.FC<{ onOpenApp: OpenApp }> = ({ onOpenApp }) => (
  <Widget name="Achievements">
    <Slideshow items={certified} delay={4500} describe={(a) => `Achievement: ${a.title}, ${a.organization}`} onOpen={() => onOpenApp('certifications')}>
      {(a) => (
        <span className="w-full p-3.5 short:p-3 landscape:p-3 flex items-center gap-3.5">
          <span className="w-[46%] h-full flex items-center">
            <img src={a.certificate} alt="" draggable={false} className="max-w-full max-h-full mx-auto rounded-lg ring-1 ring-black/10 dark:ring-white/15" />
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-[17px] leading-tight font-bold">{a.title}</span>
            <span className={`block mt-1 text-[13px] leading-snug ${muted}`}>{a.organization}</span>
          </span>
        </span>
      )}
    </Slideshow>
  </Widget>
);

const delhi = (now: Date) => new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));

export const ClockWidget: React.FC<{ now: Date }> = ({ now }) => {
  const time = delhi(now);
  const seconds = time.getSeconds();
  const minutes = time.getMinutes() + seconds / 60;
  const hours = (time.getHours() % 12) + minutes / 60;
  return (
    <Widget name="Clock">
      <div
        role="img"
        aria-label={`Time in Delhi: ${time.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`}
        className={`${frame} grid place-items-center`}
      >
        <svg viewBox="0 0 200 200" className="h-[90%]" fill="currentColor" stroke="currentColor">
          {Array.from({ length: 60 }, (_, i) => (
            <line key={i} x1="100" y1="5" x2="100" y2="12" strokeWidth={i % 5 ? 1.2 : 2.6} opacity={i % 5 ? 0.35 : 1} transform={`rotate(${i * 6} 100 100)`} />
          ))}
          {Array.from({ length: 12 }, (_, i) => {
            const angle = ((i + 1) * Math.PI) / 6;
            return (
              <text key={i} x={100 + 72 * Math.sin(angle)} y={100 - 72 * Math.cos(angle) + 7} textAnchor="middle" fontSize="20" fontWeight="600" stroke="none">
                {i + 1}
              </text>
            );
          })}
          <text x="100" y="140" textAnchor="middle" fontSize="13" fontWeight="600" stroke="none" opacity="0.6">DEL</text>
          <g strokeLinecap="round">
            <line x1="100" y1="100" x2="100" y2="58" strokeWidth="7" transform={`rotate(${hours * 30} 100 100)`} />
            <line x1="100" y1="100" x2="100" y2="28" strokeWidth="5" transform={`rotate(${minutes * 6} 100 100)`} />
            <line x1="100" y1="116" x2="100" y2="18" strokeWidth="2" stroke="#FF9500" transform={`rotate(${seconds * 6} 100 100)`} />
          </g>
          <circle cx="100" cy="100" r="4.5" fill="#FF9500" stroke="none" />
        </svg>
      </div>
    </Widget>
  );
};

const current = experiencesData.filter((e) => e.period.endsWith('Present')).slice(0, 2);

// Today's date, with what is going on right now as the day's events
export const CalendarWidget: React.FC<{ now: Date; onOpenApp: OpenApp }> = ({ now, onOpenApp }) => (
  <Widget name="Calendar">
    <button onClick={() => onOpenApp('experience', current[0]?.id)} className={`${frame} ${press} ${focusRing}`}>
      <span className="absolute inset-0 p-3.5 short:p-2.5 landscape:p-2.5 flex flex-col">
        <span className="text-[11px] leading-none font-semibold text-[#E0281E] dark:text-[#FF6961]">
          {now.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase()}
        </span>
        <span className="mt-0.5 text-[32px] short:text-[26px] landscape:text-[26px] leading-none tracking-tight">{now.getDate()}</span>
        <span className="mt-auto space-y-1.5 short:space-y-1 landscape:space-y-1">
          {current.map((e, i) => (
            <span key={e.id} className={`${i ? 'short:hidden landscape:hidden' : ''} block pl-2 border-l-[3px] border-[#0A84FF]`}>
              <span className="block text-[11px] leading-[1.15] font-semibold truncate">{e.role}</span>
              <span className={`block text-[11px] leading-[1.15] truncate ${muted}`}>{e.company}</span>
            </span>
          ))}
        </span>
      </span>
    </button>
  </Widget>
);
