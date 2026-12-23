import React from 'react';
import { Award, Medal, Rocket, Trophy } from 'lucide-react';
import { achievementsData } from '../../data/achievements';
import epsilonImage from '../../assets/projects/epsilon-1600.webp';
import { mac } from '../UI/mac';

const tiles: Record<string, { icon: React.ElementType; color: string }> = {
  'dtu-brainwave': { icon: Medal, color: 'bg-[#5E5CE6]' },
  'amazon-hackon': { icon: Rocket, color: 'bg-[#E8780A]' },
  'flipkart-grid': { icon: Trophy, color: 'bg-[#1F6FE5]' },
};

const pill =
  'h-7 px-4 rounded-full bg-black/[0.07] dark:bg-white/[0.14] hover:bg-black/[0.12] dark:hover:bg-white/20 text-[#0060DF] dark:text-[#6DB0FF] text-[13px] font-bold inline-flex items-center flex-shrink-0';

// App Store layout: one featured story, then the rest as an app list
export const CertificationsWindow: React.FC = () => {
  const [featured, ...rest] = achievementsData;

  return (
    <div className={`min-h-full p-5 sm:p-7 ${mac.window}`}>
      <article className="rounded-2xl overflow-hidden bg-[#141414] text-white shadow-[0_6px_22px_rgba(0,0,0,0.25)]">
        <div className="h-32 sm:h-52 overflow-hidden">
          <img src={epsilonImage} alt="Epsilon landing page" draggable={false} className="w-full h-full object-cover object-top" />
        </div>
        <div className="p-5 flex items-end justify-between gap-5 bg-[#7D1D26]">
          <div>
            <h2 className="text-[26px] leading-tight font-bold tracking-tight">{featured.title}</h2>
            <p className="text-[15px] font-medium">{featured.organization}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-white/85 max-w-[56ch]">{featured.projectOrNote}</p>
          </div>
          {featured.link && (
            <a
              href={featured.link}
              target="_blank"
              rel="noopener noreferrer"
              className="h-7 px-4 rounded-full bg-white text-[#7D1D26] text-[13px] font-bold inline-flex items-center flex-shrink-0 hover:bg-white/90"
            >
              View
            </a>
          )}
        </div>
      </article>

      <ul className="mt-4">
        {rest.map((item) => {
          const tile = tiles[item.id] ?? { icon: Award, color: 'bg-[#0A6CFF]' };
          const Icon = tile.icon;
          return (
            <li key={item.id} className="flex items-center gap-4 group">
              <span className={`w-[60px] h-[60px] my-3 rounded-[14px] grid place-items-center text-white flex-shrink-0 ${tile.color}`}>
                <Icon className="w-8 h-8" strokeWidth={1.8} />
              </span>
              <div className={`flex-1 self-stretch flex items-center justify-between gap-4 py-3 border-b group-last:border-0 ${mac.hairline}`}>
                <div>
                  <h3 className="text-[15px] font-semibold">{item.title}</h3>
                  <p className="text-[13px]">{item.organization}</p>
                  {item.projectOrNote && <p className={`mt-0.5 text-[12px] leading-snug ${mac.secondary}`}>{item.projectOrNote}</p>}
                </div>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className={pill}>View</a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
