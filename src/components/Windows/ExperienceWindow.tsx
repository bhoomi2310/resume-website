import React, { useEffect, useRef, useState } from 'react';
import { experiencesData, ExperienceItem } from '../../data/experience';
import { experienceLogos } from '../../data/experienceLogos';
import { mac } from '../UI/mac';

const groups = [
  { label: 'Internships', items: experiencesData.filter((e) => e.category === 'internship') },
  { label: 'Campus and creative', items: experiencesData.filter((e) => e.category !== 'internship') },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthIndex = (label: string) => {
  if (label === 'Present') return new Date().getFullYear() * 12 + new Date().getMonth();
  const [month, year] = label.split(' ');
  return Number(year) * 12 + MONTHS.indexOf(month);
};
const spanOf = (item: ExperienceItem) => {
  const [from, to] = item.period.split(' - ').map(monthIndex);
  return { from, to: to + 1 };
};
const spans = experiencesData.map((item) => ({ item, ...spanOf(item) }));
const start = Math.min(...spans.map((s) => s.from));
const end = Math.max(...spans.map((s) => s.to));
const percent = (month: number) => ((month - start) / (end - start)) * 100;
const years = Array.from({ length: Math.floor(end / 12) - Math.floor(start / 12) + 1 }, (_, i) => Math.floor(start / 12) + i)
  .filter((year) => year * 12 >= start && year * 12 < end);

const Logo: React.FC<{ item: ExperienceItem; className: string }> = ({ item, className }) =>
  experienceLogos[item.id] ? (
    <img src={experienceLogos[item.id]} alt="" draggable={false} className={`object-cover ring-1 ring-black/10 dark:ring-white/15 ${className}`} />
  ) : (
    <span className={`grid place-items-center bg-[#8A5C36] text-white font-bold ${className}`}>{item.company[0]}</span>
  );

/** openId: the role to show first, when a widget or search result asked for one */
export const ExperienceWindow: React.FC<{ openId?: string | null }> = ({ openId }) => {
  const [selectedId, setSelectedId] = useState(openId ?? experiencesData[0].id);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openId) return;
    setSelectedId(openId);
    // The phone list shows every role, so scroll to the right one
    const body = rootRef.current?.parentElement;
    const role = rootRef.current?.querySelector(`[data-role="${openId}"]`);
    if (body && role) body.scrollTop += role.getBoundingClientRect().top - body.getBoundingClientRect().top;
  }, [openId]);

  const selected = experiencesData.find((e) => e.id === selectedId) ?? experiencesData[0];

  return (
    <div ref={rootRef} className={`wmd:h-full wmd:flex ${mac.window}`}>
      <nav aria-label="Roles" className={`hidden wmd:block w-[250px] flex-shrink-0 overflow-y-auto p-2.5 ${mac.sidebar}`}>
        {groups.map((group) => (
          <div key={group.label} className="mb-3">
            <h3 className={`px-2 pt-1.5 pb-1 text-[11px] font-semibold ${mac.secondary}`}>{group.label}</h3>
            {group.items.map((item) => {
              const active = item.id === selected.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  aria-current={active}
                  className={`w-full p-2 rounded-lg flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6CFF] ${
                    active ? 'bg-[#0A6CFF] text-white' : 'hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <Logo item={item} className="w-9 h-9 rounded-lg flex-shrink-0 text-[15px]" />
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold truncate">{item.company}</span>
                    <span className={`block text-[12px] truncate ${active ? 'text-white/85' : mac.secondary}`}>{item.role}</span>
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Desktop: the selected role. Phones: every role, one after the other. */}
      <div className="hidden wmd:block flex-1 min-w-0 overflow-y-auto p-7">
        <RoleDetail item={selected} />
        <Timeline selectedId={selected.id} onSelect={setSelectedId} />
      </div>
      <div className="wmd:hidden px-5 divide-y divide-black/10 dark:divide-white/10">
        {experiencesData.map((item) => (
          <div key={item.id} data-role={item.id} className="py-6">
            <RoleDetail item={item} />
          </div>
        ))}
      </div>
    </div>
  );
};

const RoleDetail: React.FC<{ item: ExperienceItem }> = ({ item }) => (
  <article>
    <header className="flex items-center gap-4">
      <Logo item={item} className="w-16 h-16 rounded-[15px] flex-shrink-0 text-[28px]" />
      <div>
        <h2 className="text-[22px] leading-tight font-bold tracking-tight">{item.role}</h2>
        <p className="mt-0.5 text-[15px]">{item.company}</p>
        <p className={`mt-0.5 text-[13px] ${mac.secondary}`}>
          {item.period.replace(' - ', ' to ')}, {item.location}
        </p>
      </div>
    </header>
    <ul className="mt-5 space-y-2.5 text-[14px] leading-relaxed list-disc pl-5 marker:text-black/30 dark:marker:text-white/35">
      {item.bullets.map((bullet) => (
        <li key={bullet}>{bullet}</li>
      ))}
    </ul>
    {item.skills && (
      <p className="mt-5 text-[13px] leading-relaxed">
        <span className={mac.secondary}>Used </span>
        <span className="font-medium">{item.skills.join(', ')}</span>
      </p>
    )}
  </article>
);

// Calendar-style bars that show how the roles overlap
const Timeline: React.FC<{ selectedId: string; onSelect: (id: string) => void }> = ({ selectedId, onSelect }) => (
  <section aria-label="Timeline" className={`mt-5 px-4 pt-3 pb-4 ${mac.group}`}>
    <div className={`relative h-5 text-[11px] font-medium ${mac.secondary}`}>
      {years.map((year) => (
        <span key={year} className="absolute -translate-x-1/2" style={{ left: `${percent(year * 12)}%` }}>{year}</span>
      ))}
    </div>
    <div className="relative space-y-[3px]">
      {years.map((year) => (
        <span key={year} className="absolute inset-y-0 w-px bg-black/10 dark:bg-white/10" style={{ left: `${percent(year * 12)}%` }} />
      ))}
      {[...spans].sort((a, b) => a.from - b.from).map(({ item, from, to }) => (
        <div key={item.id} className="relative h-2.5">
          <button
            onClick={() => onSelect(item.id)}
            title={`${item.company}, ${item.period}`}
            aria-label={`${item.company}, ${item.period}`}
            className={`absolute inset-y-0 rounded-[3px] transition-colors ${
              item.id === selectedId ? 'bg-[#0A6CFF]' : 'bg-black/15 hover:bg-black/25 dark:bg-white/20 dark:hover:bg-white/30'
            }`}
            style={{ left: `${percent(from)}%`, width: `${percent(to) - percent(from)}%` }}
          />
        </div>
      ))}
    </div>
  </section>
);
