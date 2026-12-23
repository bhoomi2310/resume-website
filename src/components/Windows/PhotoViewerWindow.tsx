import React, { useState } from 'react';
import { Download, Minus, Plus } from 'lucide-react';
import { profileData } from '../../data/profile';
import { mac } from '../UI/mac';

const styles = ['Original', 'Polaroid', 'Circle'] as const;

// Photos: zoom on the left, view switcher in the middle, download on the right
export const PhotoViewerWindow: React.FC = () => {
  const [style, setStyle] = useState<(typeof styles)[number]>('Original');
  const [zoom, setZoom] = useState(1);

  const photo = (
    <img
      src={profileData.photoUrl}
      alt={profileData.name}
      draggable={false}
      className={`object-cover ${
        style === 'Original' ? 'max-w-full max-h-full' : `w-64 h-64 wsm:w-80 wsm:h-80 ${style === 'Circle' ? 'rounded-full' : ''}`
      }`}
    />
  );

  return (
    <div className={`h-full flex flex-col ${mac.window}`}>
      <div className={`h-12 flex-shrink-0 px-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3 ${mac.toolbar}`}>
        <div className="hidden wsm:flex items-center gap-1.5 max-w-[130px]">
          <Minus className="w-3.5 h-3.5 opacity-60 flex-shrink-0" />
          <input
            type="range"
            min={1}
            max={2.5}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            aria-label="Zoom"
            className="mac-range"
            style={{ '--fill': `${((zoom - 1) / 1.5) * 100}%` } as React.CSSProperties}
          />
          <Plus className="w-3.5 h-3.5 opacity-60 flex-shrink-0" />
        </div>
        <div className="col-start-2 p-0.5 rounded-lg bg-black/[0.07] dark:bg-white/10 flex">
          {styles.map((name) => (
            <button
              key={name}
              onClick={() => setStyle(name)}
              aria-pressed={style === name}
              className={`h-7 px-3 rounded-md text-[13px] font-medium ${style === name ? 'bg-white dark:bg-[#636366] shadow-sm' : ''}`}
            >
              {name}
            </button>
          ))}
        </div>
        <a
          href={profileData.photoUrl}
          download="Bhoomi_Gupta.jpg"
          aria-label="Download photo"
          title="Download photo"
          className="justify-self-end p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
        >
          <Download className="w-4 h-4" />
        </a>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden bg-[#ECECEE] dark:bg-black">
        <div
          className="w-full h-full flex items-center justify-center transition-transform duration-200"
          style={{ transform: `scale(${zoom})` }}
        >
          {style === 'Polaroid' ? (
            <figure className="bg-white p-3.5 pb-4 shadow-[0_10px_34px_rgba(0,0,0,0.4)] -rotate-2">
              {photo}
              <figcaption className="pt-3 text-center text-[20px] text-[#2B2B2B] font-serif italic">{profileData.name}</figcaption>
            </figure>
          ) : (
            photo
          )}
        </div>
      </div>
    </div>
  );
};
