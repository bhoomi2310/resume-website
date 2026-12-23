import React from 'react';
import { educationData } from '../../data/education';
import nsutCrest from '../../assets/nsut.jpg';
import amityCrest from '../../assets/amity_pushp.jpg';
import { mac } from '../UI/mac';

// Cover art per book, in the same order as educationData
const covers = [
  { crest: nsutCrest, color: '#A8201A', title: 'B.Tech', subtitle: 'Instrumentation and Control' },
  { crest: amityCrest, color: '#14509B', title: 'Class XII', subtitle: 'CBSE Senior Secondary' },
  { crest: amityCrest, color: '#B07A0C', title: 'Class X', subtitle: 'CBSE Secondary' },
];

// A Books library: one volume per qualification
export const EducationWindow: React.FC = () => (
  <div className={`min-h-full p-6 wsm:p-8 ${mac.window}`}>
    <h2 className="text-[26px] font-bold tracking-tight">Library</h2>
    <div className="mt-6 grid wsm:grid-cols-3 gap-x-8 gap-y-9">
      {educationData.map((item, index) => {
        const cover = covers[index];
        return (
          <article key={item.degree} className="grid grid-cols-[120px_1fr] wsm:block gap-5 items-center">
            <div
              className="relative aspect-[5/7] rounded-l-[3px] rounded-r-[7px] overflow-hidden bg-white flex flex-col shadow-[0_10px_22px_-6px_rgba(0,0,0,0.45),0_1px_3px_rgba(0,0,0,0.3)] wsm:hover:-translate-y-1.5 transition-transform duration-300"
            >
              <img src={cover.crest} alt="" draggable={false} className="h-[56%] w-full object-cover" />
              <div className="flex-1 px-[9%] pt-[8%] text-white" style={{ backgroundColor: cover.color }}>
                <p className="text-[17px] wsm:text-[22px] leading-none font-serif italic font-semibold">{cover.title}</p>
                <p className="mt-1.5 text-[11px] wsm:text-[12px] leading-snug">{cover.subtitle}</p>
              </div>
              {/* Spine crease */}
              <span className="absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/25 via-white/20 to-black/15" />
            </div>

            <div className="wsm:mt-4">
              {item.score ? (
                <p className="text-[22px] leading-none font-bold tracking-tight">{item.score}</p>
              ) : (
                item.progress && (
                  <div>
                    <p className="text-[13px] font-semibold">
                      Year {item.progress.current} of {item.progress.total}
                    </p>
                    <div className="mt-2 flex gap-1" aria-hidden="true">
                      {Array.from({ length: item.progress.total }, (_, i) => (
                        <span
                          key={i}
                          className={`h-1 flex-1 rounded-full ${i < item.progress!.current ? 'bg-[#FF7A00]' : 'bg-black/10 dark:bg-white/15'}`}
                        />
                      ))}
                    </div>
                  </div>
                )
              )}
              <h3 className="mt-3 text-[14px] leading-snug font-semibold">{item.institution}</h3>
              <p className={`mt-1 text-[13px] leading-snug ${mac.secondary}`}>
                {item.location}
                <br />
                {item.duration.replace(' - ', ' to ')}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  </div>
);
