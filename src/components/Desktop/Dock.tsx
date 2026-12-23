import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimationControls, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { WindowId } from '../../types';
import {
  MacFinderIcon,
  MacSafariIcon,
  MacBriefcaseIcon,
  MacTerminalIcon,
  MacBooksIcon,
  MacAppStoreIcon,
  MacMusicIcon,
  MacMessagesIcon,
  MacMailIcon,
  MacPreviewIcon,
  MacGithubIcon,
  MacLinkedinIcon,
  MacTrashIcon,
} from './MacIcons';

interface DockProps {
  openWindows: WindowId[];
  onOpenApp: (id: WindowId) => void;
}

interface DockItemConfig {
  id: WindowId | 'github' | 'linkedin' | 'trash';
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  isExternal?: boolean;
  externalUrl?: string;
}

const dockItems: DockItemConfig[] = [
  {
    id: 'about',
    label: 'About Me',
    icon: MacFinderIcon,
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: MacSafariIcon,
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: MacBriefcaseIcon,
  },
  {
    id: 'skills',
    label: 'Skills',
    icon: MacTerminalIcon,
  },
  {
    id: 'education',
    label: 'Education',
    icon: MacBooksIcon,
  },
  {
    id: 'certifications',
    label: 'Achievements',
    icon: MacAppStoreIcon,
  },
  {
    id: 'music',
    label: 'Music Box',
    icon: MacMusicIcon,
  },
  {
    id: 'chat',
    label: 'Ask Bhoomi AI',
    icon: MacMessagesIcon,
  },
  {
    id: 'mail',
    label: 'Mail',
    icon: MacMailIcon,
  },
  {
    id: 'resume',
    label: 'Resume',
    icon: MacPreviewIcon,
  },
  {
    id: 'github',
    label: 'GitHub',
    icon: MacGithubIcon,
    isExternal: true,
    externalUrl: 'https://github.com/bhoomi2310',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: MacLinkedinIcon,
    isExternal: true,
    externalUrl: 'https://www.linkedin.com/in/bhoomi23/',
  },
  {
    id: 'trash',
    label: 'Trash',
    icon: MacTrashIcon,
  },
];

// 58px icons, shrinking so the whole dock still fits on narrow windows
const getIconSize = () => Math.min(58, (window.innerWidth - 80) / dockItems.length);

interface DockIconItemProps {
  item: DockItemConfig;
  isOpen: boolean;
  mouseX: any;
  onOpenApp: (id: WindowId) => void;
  size: number;
  isHovered: boolean;
  onHover: (id: DockItemConfig['id'] | null) => void;
}

const DockIconItem: React.FC<DockIconItemProps> = ({
  item,
  isOpen,
  mouseX,
  onOpenApp,
  size,
  isHovered,
  onHover,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  // Calculate distance from mouse for smooth macOS magnification
  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Magnify by up to 45% under the pointer
  const widthSync = useTransform(() => {
    const proximity = Math.max(0, 1 - Math.abs(distance.get()) / 140);
    return size * (1 + 0.45 * proximity);
  });
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 200, damping: 14 });

  // Launch bounce, as macOS does when an app is opened from the Dock
  const bounce = useAnimationControls();
  const reduceMotion = useReducedMotion();

  const handleClick = () => {
    if (item.id === 'trash') {
      alert("The Trash is full of bugs I already fixed.");
    } else if (item.isExternal && item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
    } else {
      if (!isOpen && !reduceMotion) {
        bounce.start({
          y: [0, -22, 0, -10, 0],
          transition: { duration: 0.75, times: [0, 0.28, 0.56, 0.78, 1], ease: 'easeInOut' },
        });
      }
      onOpenApp(item.id as WindowId);
    }
  };

  const IconComponent = item.icon;

  return (
    <div
      ref={ref}
      onMouseEnter={() => onHover(item.id)}
      onMouseLeave={() => onHover(null)}
      className="relative flex flex-col items-center justify-end"
    >
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, x: '-50%' }}
          animate={{ opacity: 1, x: '-50%' }}
          transition={{ duration: 0.1 }}
          className="mac-tooltip absolute bottom-full left-1/2 mb-2.5 px-3 py-1 rounded-md text-[13px] whitespace-nowrap pointer-events-none z-50"
        >
          {item.label}
          <div className="mac-tooltip-caret absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent" />
        </motion.div>
      )}

      {/* Magnified App Icon */}
      <motion.button
        style={{ width, height: width }}
        animate={bounce}
        onClick={handleClick}
        className="flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-2xl relative select-none"
        whileTap={{ filter: 'brightness(0.65)' }}
        aria-label={item.label}
      >
        <div className="w-full h-full drop-shadow-[0_2px_3px_rgba(0,0,0,0.22)]">
          <IconComponent className="w-full h-full" />
        </div>
      </motion.button>

      {/* Running indicator dot */}
      <div className="h-1 flex items-center justify-center">
        {isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-1 h-1 rounded-full bg-black/75 dark:bg-white/85"
          />
        )}
      </div>
    </div>
  );
};

export const Dock: React.FC<DockProps> = ({ openWindows, onOpenApp }) => {
  const mouseX = useMotionValue(Infinity);
  const [hoveredId, setHoveredId] = useState<DockItemConfig['id'] | null>(null);
  const [iconSize, setIconSize] = useState(getIconSize);

  useEffect(() => {
    const onResize = () => setIconSize(getIconSize());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <nav
      aria-label="Application Dock"
      className="fixed bottom-1.5 left-1/2 -translate-x-1/2 z-40 pointer-events-auto"
    >
      {/* Authentic macOS Dock Glass Tray */}
      <div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => {
          mouseX.set(Infinity);
          setHoveredId(null);
        }}
        style={{ height: iconSize + 12 }}
        className="mac-dock-glass px-1.5 pb-1 rounded-[22px] flex items-end"
      >
        {dockItems.map((item) => {
          const isOpen = openWindows.includes(item.id as WindowId);
          return (
            <React.Fragment key={item.id}>
              {/* Authentic macOS dock divider separating built-in apps, web shortcuts, and trash */}
              {(item.id === 'github' || item.id === 'trash') && (
                <div className="h-[70%] w-px bg-black/20 dark:bg-white/25 mx-1.5 self-center pointer-events-none" />
              )}
              <DockIconItem
                item={item}
                isOpen={isOpen}
                mouseX={mouseX}
                onOpenApp={onOpenApp}
                size={iconSize}
                isHovered={hoveredId === item.id}
                onHover={setHoveredId}
              />
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
