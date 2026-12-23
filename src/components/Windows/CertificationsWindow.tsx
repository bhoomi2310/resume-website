import React, { useEffect, useRef, useState } from 'react';
import { Award, ChevronLeft, ExternalLink, Rocket } from 'lucide-react';
import { achievementsData } from '../../data/achievements';
import { mac } from '../UI/mac';

const tiles: Record<string, { icon: React.ElementType; color: string }> = {
  'amazon-hackon': { icon: Rocket, color: 'bg-[#E8780A]' },
};

const pill =
  'h-7 px-4 rounded-full bg-black/[0.07] dark:bg-white/[0.14] hover:bg-black/[0.12] dark:hover:bg-white/20 text-[#0060DF] dark:text-[#6DB0FF] text-[13px] font-bold inline-flex items-center flex-shrink-0';

const thumb = 'w-[92px] h-[65px] my-3 rounded-[9px] flex-shrink-0 overflow-hidden';

// App Store layout: one featured story, then the rest as an app list.
// Certificates open as a page inside the window.
export const CertificationsWindow: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [featured, ...rest] = achievementsData;
  const open = achievementsData.find((item) => item.id === openId);

  useEffect(() => {
    rootRef.current?.parentElement?.scrollTo({ top: 0 });
  }, [openId]);

  if (open?.certificate) {
    return (
      <div ref={rootRef} className={`min-h-full flex flex-col ${mac.window}`}>
        <div className={`sticky top-0 z-10 h-12 flex-shrink-0 px-3 flex items-center justify-between gap-3 ${mac.toolbar}`}>
          <button
            onClick={() => setOpenId(null)}
            className="h-8 pl-1 pr-2 rounded-md flex items-center text-[13px] hover:bg-black/5 dark:hover:bg-white/10"
          >
            <ChevronLeft className="w-5 h-5" />
            Achievements
          </button>
          <a href={open.certificate} target="_blank" rel="noopener noreferrer" className={mac.button}>
            <ExternalLink className="w-3.5 h-3.5" />
            Full size
          </a>
        </div>
        <div className="flex-1 p-4 wsm:p-6 grid place-items-center bg-[#E4E4E7] dark:bg-[#161617]">
          <img
            src={open.certificate}
            alt={`Certificate: ${open.title}, ${open.organization}`}
            draggable={false}
            className="w-full max-w-[1000px] shadow-[0_6px_24px_rgba(0,0,0,0.3)]"
          />
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef} className={`min-h-full p-5 wsm:p-7 ${mac.window}`}>
      <article className="rounded-2xl overflow-hidden bg-[#7D1D26] text-white shadow-[0_6px_22px_rgba(0,0,0,0.25)]">
        {/* The banner is the top strip of the certificate */}
        <button
          onClick={() => setOpenId(featured.id)}
          aria-label={`Open the ${featured.organization} certificate`}
          className="block w-full aspect-[1305/346] overflow-hidden"
        >
          <img src={featured.certificate} alt="" draggable={false} className="w-full h-full object-cover object-top" />
        </button>
        <div className="p-5">
          <h2 className="text-[26px] leading-tight font-bold tracking-tight">{featured.title}</h2>
          <p className="text-[15px] font-medium">
            {featured.organization}, {featured.date}
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-white/85 max-w-[60ch]">{featured.projectOrNote}</p>
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => setOpenId(featured.id)}
              className="h-7 px-4 rounded-full bg-white text-[#7D1D26] text-[13px] font-bold hover:bg-white/90"
            >
              Certificate
            </button>
            {featured.link && (
              <a
                href={featured.link}
                target="_blank"
                rel="noopener noreferrer"
                className="h-7 px-4 rounded-full bg-white/20 hover:bg-white/30 text-[13px] font-bold inline-flex items-center"
              >
                Project
              </a>
            )}
          </div>
        </div>
      </article>

      <ul className="mt-4">
        {rest.map((item) => {
          const tile = tiles[item.id] ?? { icon: Award, color: 'bg-[#0A6CFF]' };
          const Icon = tile.icon;
          return (
            <li key={item.id} className="flex items-center gap-4 group">
              {item.certificate ? (
                <button
                  onClick={() => setOpenId(item.id)}
                  aria-label={`Open the ${item.organization} certificate`}
                  className={`${thumb} ring-1 ring-black/10 dark:ring-white/15`}
                >
                  <img src={item.certificate} alt="" draggable={false} className="w-full h-full object-cover" />
                </button>
              ) : (
                <span className={`${thumb} grid place-items-center text-white ${tile.color}`}>
                  <Icon className="w-8 h-8" strokeWidth={1.8} />
                </span>
              )}
              <div className={`flex-1 min-w-0 self-stretch flex items-center justify-between gap-3 py-3 border-b group-last:border-0 ${mac.hairline}`}>
                <div>
                  <h3 className="text-[15px] font-semibold">{item.title}</h3>
                  <p className="text-[13px]">{item.organization}</p>
                  {item.date && <p className={`text-[12px] ${mac.secondary}`}>{item.date}</p>}
                  {item.projectOrNote && <p className={`mt-0.5 text-[12px] leading-snug ${mac.secondary}`}>{item.projectOrNote}</p>}
                </div>
                {item.certificate && (
                  <button onClick={() => setOpenId(item.id)} className={pill}>View</button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
