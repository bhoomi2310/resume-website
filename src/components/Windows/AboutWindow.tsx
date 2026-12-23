import React from 'react';
import { profileData } from '../../data/profile';
import { WindowId } from '../../types';
import { GithubIcon, LinkedinIcon } from '../UI/BrandIcons';
import { mac } from '../UI/mac';

interface AboutWindowProps {
  onOpenApp: (id: WindowId) => void;
}

const specs = [
  ['College', 'NSUT, Delhi'],
  ['Degree', profileData.degree],
  ['Batch', profileData.gradYear.replace(' - ', ' to ')],
  ['Based in', profileData.location],
  ['Looking for', 'SDE, Data Analyst, and Cloud / AI roles'],
];

// Laid out like "About This Mac"
export const AboutWindow: React.FC<AboutWindowProps> = ({ onOpenApp }) => (
  <div className={`min-h-full px-7 pt-6 pb-6 flex flex-col items-center ${mac.window}`}>
    <img
      src={profileData.photoUrl}
      alt={profileData.name}
      draggable={false}
      className="w-24 h-24 rounded-full object-cover shadow-[0_4px_18px_rgba(0,0,0,0.28)]"
    />
    <h2 className="mt-3 text-[26px] leading-tight font-bold tracking-tight">{profileData.name}</h2>
    <p className={`mt-1 text-[13px] ${mac.secondary}`}>{profileData.subtitle}</p>

    <dl className="mt-4 w-full max-w-[410px] text-[13px] leading-snug space-y-1.5">
      {specs.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[88px_1fr] gap-3">
          <dt className="text-right font-semibold">{label}</dt>
          <dd className={mac.secondary}>{value}</dd>
        </div>
      ))}
    </dl>

    <p className={`mt-4 pt-4 border-t max-w-[410px] text-[14px] leading-relaxed ${mac.hairline}`}>{profileData.bio}</p>

    <div className="mt-5 flex flex-wrap justify-center gap-2">
      <button onClick={() => onOpenApp('resume')} className={mac.primary}>View resume</button>
      <button onClick={() => onOpenApp('mail')} className={mac.button}>Send email</button>
      <a href={profileData.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className={mac.button}>
        <GithubIcon className="w-4 h-4" />
      </a>
      <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className={mac.button}>
        <LinkedinIcon className="w-4 h-4" />
      </a>
    </div>
  </div>
);
