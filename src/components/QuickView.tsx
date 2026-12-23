import React, { useEffect, useRef } from 'react';
import { achievementsData } from '../data/achievements';
import { educationData } from '../data/education';
import { experiencesData } from '../data/experience';
import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import { skillGroupsData } from '../data/skills';
import { WindowId } from '../types';
import { mac } from './UI/mac';

interface QuickViewProps {
  onClose: () => void;
  onOpenApp: (id: WindowId, projectId?: string | null) => void;
}

// Shown with a picture; the rest follow as a short list
const TOP_PROJECTS = ['dsabuddy', 'epsilon', 'gupshup', 'naksha'];
const topProjects = projectsData.filter((p) => TOP_PROJECTS.includes(p.id));
const otherProjects = projectsData.filter((p) => !TOP_PROJECTS.includes(p.id));
const internships = experiencesData.filter((e) => e.category === 'internship');
const otherRoles = experiencesData.filter((e) => e.category !== 'internship');

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className={`py-9 border-t grid md:grid-cols-[150px_1fr] gap-x-8 gap-y-5 ${mac.hairline}`}>
    <h2 className="text-[20px] font-bold tracking-tight">{title}</h2>
    <div className="min-w-0">{children}</div>
  </section>
);

// The whole portfolio on one plain page, for visitors who only have a minute
export const QuickView: React.FC<QuickViewProps> = ({ onClose, onOpenApp }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => rootRef.current?.focus(), []);

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      className={`fixed inset-0 z-[60] overflow-y-auto overscroll-contain outline-none select-text ${mac.window}`}
    >
      <div className={`sticky top-0 z-10 ${mac.toolbar}`}>
        <div className="max-w-[860px] mx-auto h-12 px-5 flex items-center justify-between">
          <span className="text-[13px] font-semibold">Quick view</span>
          <button onClick={onClose} className={mac.button}>
            <span className="md:hidden">Home screen</span>
            <span className="hidden md:inline">Explore the desktop</span>
          </button>
        </div>
      </div>

      <main className="max-w-[860px] mx-auto px-5 pb-16">
        <header className="py-10">
          <h1 className="text-[36px] sm:text-[44px] leading-[1.1] font-bold tracking-tight">{profileData.name}</h1>
          <p className={`mt-2 text-[17px] ${mac.secondary}`}>{profileData.subtitle}</p>
          <p className="mt-5 max-w-[65ch] text-[16px] leading-relaxed">{profileData.bio}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={profileData.resumePdfUrl} target="_blank" rel="noopener noreferrer" className={mac.primary}>Open resume</a>
            <a href={`mailto:${profileData.email}`} className={mac.button}>Email me</a>
            <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className={mac.button}>LinkedIn</a>
            <a href={profileData.github} target="_blank" rel="noopener noreferrer" className={mac.button}>GitHub</a>
          </div>
        </header>

        <Section title="Projects">
          <div className="space-y-8">
            {topProjects.map((p) => (
              <article key={p.id} className="grid sm:grid-cols-[230px_1fr] gap-x-6 gap-y-3 items-start">
                <img
                  src={p.image.small}
                  width={800}
                  height={392}
                  loading="lazy"
                  alt={`${p.name} landing page`}
                  className="w-full h-auto rounded-lg ring-1 ring-black/10 dark:ring-white/15"
                />
                <div>
                  <h3 className="text-[17px] leading-tight font-bold">{p.name}</h3>
                  {p.badge && <p className="mt-1 text-[13px] font-semibold">{p.badge}</p>}
                  <p className={`mt-1 text-[14px] leading-relaxed ${mac.secondary}`}>{p.feature}.</p>
                  <p className="mt-2 flex gap-4 text-[13px] font-medium">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name}`} className={mac.link}>Visit site</a>
                    )}
                    <button onClick={() => onOpenApp('projects', p.id)} aria-label={`More about ${p.name}`} className={mac.link}>Details</button>
                  </p>
                </div>
              </article>
            ))}
          </div>
          <ul className="mt-8 space-y-3 text-[14px] leading-relaxed">
            {otherProjects.map((p) => (
              <li key={p.id}>
                <button onClick={() => onOpenApp('projects', p.id)} className={`font-semibold ${mac.link}`}>{p.name}</button>
                <span className={`block ${mac.secondary}`}>{p.feature}.</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Experience">
          <div className="space-y-7">
            {internships.map((e) => (
              <article key={e.id}>
                <h3 className="text-[17px] leading-tight font-bold">{e.role}, {e.company}</h3>
                <p className={`mt-1 text-[13px] ${mac.secondary}`}>{e.period.replace(' - ', ' to ')}</p>
                <ul className="mt-2 pl-4 list-disc space-y-1.5 text-[14px] leading-relaxed max-w-[70ch]">
                  {e.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <ul className="mt-7 space-y-2.5 text-[14px]">
            {otherRoles.map((e) => (
              <li key={e.id} className="sm:flex justify-between gap-4">
                <span><span className="font-semibold">{e.role}</span>, {e.company}</span>
                <span className={`block whitespace-nowrap ${mac.secondary}`}>{e.period.replace(' - ', ' to ')}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Achievements">
          <ul className="space-y-2.5 text-[14px]">
            {achievementsData.map((a) => (
              <li key={a.id}><span className="font-semibold">{a.title}</span>, {a.organization}</li>
            ))}
          </ul>
          <button onClick={() => onOpenApp('certifications')} className={`mt-4 text-[13px] font-medium ${mac.link}`}>
            See certificates
          </button>
        </Section>

        <Section title="Skills">
          <dl className="space-y-2.5 text-[14px] leading-relaxed">
            {skillGroupsData.map((g) => (
              <div key={g.category} className="sm:grid grid-cols-[150px_1fr] gap-4">
                <dt className="font-semibold">{g.category}</dt>
                <dd className={mac.secondary}>{g.skills.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Education">
          <ul className="space-y-4 text-[14px] leading-relaxed">
            {educationData.map((e) => (
              <li key={e.degree}>
                <span className="block font-semibold">{e.degree}{e.score && `, ${e.score}`}</span>
                <span className={mac.secondary}>{e.institution}, {e.duration.replace(' - ', ' to ')}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Contact">
          <p className="text-[16px] leading-relaxed">
            I'm looking for {profileData.roleTarget}. Write to me at{' '}
            <a href={`mailto:${profileData.email}`} className={`break-words ${mac.link}`}>{profileData.email}</a>.
          </p>
        </Section>
      </main>
    </div>
  );
};
