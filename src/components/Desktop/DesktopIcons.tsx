import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WindowId } from '../../types';
import {
  MacDesktopFolder,
  MacAboutFileIcon,
  MacContactFileIcon,
  MacResumeFileIcon,
} from './MacIcons';
import { Cpu, Code2, Trophy } from 'lucide-react';

interface DesktopIconsProps {
  onOpenApp: (id: WindowId) => void;
}

interface DesktopIconConfig {
  id: WindowId;
  label: string;
  icon: React.ReactNode;
  position: {
    top?: number | string;
    bottom?: number | string;
    left?: number | string;
    right?: number | string;
  };
}

export const DesktopIcons: React.FC<DesktopIconsProps> = ({ onOpenApp }) => {
  const [selectedId, setSelectedId] = useState<WindowId | null>(null);

  const icons: DesktopIconConfig[] = [
    // Top Left: about me (text document showing the bio)
    {
      id: 'about',
      label: 'about me',
      position: { top: '18%', left: '5%' },
      icon: <MacAboutFileIcon />,
    },
    // Mid Left: contact me (contact card file)
    {
      id: 'contact',
      label: 'contact me',
      position: { top: '35%', left: '22%' },
      icon: <MacContactFileIcon />,
    },
    // Lower Left: skills (system folder with chip symbol)
    {
      id: 'skills',
      label: 'skills',
      position: { top: '62%', left: '13%' },
      icon: (
        <MacDesktopFolder
          badge={<Cpu className="w-6 h-6" strokeWidth={2.4} />}
        />
      ),
    },
    // Top Right: resume.pdf (thumbnail of the actual PDF)
    {
      id: 'resume',
      label: 'resume.pdf',
      position: { top: '19%', right: '11%' },
      icon: <MacResumeFileIcon />,
    },
    // Mid Right: projects (system folder with code symbol)
    {
      id: 'projects',
      label: 'projects',
      position: { top: '41%', right: '23%' },
      icon: (
        <MacDesktopFolder
          badge={<Code2 className="w-6 h-6" strokeWidth={2.6} />}
        />
      ),
    },
    // Lower Right: achievements (system folder with trophy symbol)
    {
      id: 'certifications',
      label: 'achievements',
      position: { top: '62%', right: '13%' },
      icon: (
        <MacDesktopFolder
          badge={<Trophy className="w-6 h-6" strokeWidth={2.4} />}
        />
      ),
    },
  ];

  const handleIconClick = (id: WindowId) => {
    setSelectedId(id);
    onOpenApp(id);
  };

  const handleDoubleClick = (id: WindowId) => {
    onOpenApp(id);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setSelectedId(null);
        }
      }}
      className="absolute inset-0 pointer-events-none z-20 select-none overflow-hidden"
    >
      {icons.map((item) => {
        const isSelected = selectedId === item.id;
        return (
          <motion.div
            key={item.id}
            drag
            dragMomentum={false}
            dragElastic={0.1}
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              handleIconClick(item.id);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              handleDoubleClick(item.id);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onOpenApp(item.id);
              }
            }}
            onTouchEnd={() => {
              onOpenApp(item.id);
            }}
            style={{
              position: 'absolute',
              top: item.position.top,
              bottom: item.position.bottom,
              left: item.position.left,
              right: item.position.right,
            }}
            className={`min-w-[5.5rem] px-2 py-2 rounded-xl flex flex-col items-center text-center cursor-pointer pointer-events-auto group transition-all duration-150 focus:outline-none ${
              isSelected
                ? ''
                : 'focus-visible:ring-2 focus-visible:ring-sky-400'
            }`}
          >
            {/* Icon Graphic Container with strict bounds */}
            <div className={`w-[76px] h-[76px] p-1 flex items-center justify-center relative rounded-lg ${
                isSelected ? 'bg-black/25 ring-1 ring-white/25' : ''
              }`}>
              {item.icon}
            </div>

            {/* macOS Desktop Icon Label with Authentic Text Shadow & Selection Pill */}
            <span
              className={`mt-1 px-1.5 py-0.5 rounded text-[12px] font-medium tracking-normal leading-tight whitespace-nowrap transition-colors select-none ${
                isSelected
                  ? 'bg-[#0058D0] text-white'
                  : 'text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.75),0_0_4px_rgba(0,0,0,0.35)]'
              }`}
            >
              {item.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};
