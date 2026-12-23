import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { WindowTrafficLights } from '../UI/WindowTrafficLights';
import { WindowId } from '../../types';

interface WindowFrameProps {
  id: WindowId;
  title: string;
  icon?: React.ReactNode;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  isFocused: boolean;
  defaultPosition?: { x: number; y: number };
  defaultWidth?: number | string;
  defaultHeight?: number | string;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  id,
  title,
  icon,
  isOpen,
  isMinimized,
  isMaximized,
  zIndex,
  isFocused,
  defaultPosition = { x: 80, y: 50 },
  defaultWidth = 720,
  defaultHeight = 520,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  children,
}) => {
  const dragControls = useDragControls();
  const windowRef = useRef<HTMLDivElement>(null);

  // Close with Esc key when focused
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFocused && isOpen && !isMinimized) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFocused, isOpen, isMinimized, onClose]);

  return (
    <AnimatePresence>
    {isOpen && !isMinimized && (
    <motion.div
      ref={windowRef}
      drag={!isMaximized}
      dragListener={false}
      dragControls={dragControls}
      dragMomentum={false}
      dragElastic={0.05}
      onMouseDown={onFocus}
      initial={
        isMaximized
          ? { opacity: 0, scale: 0.98 }
          : {
              opacity: 0,
              scale: 0.92,
              x: defaultPosition.x,
              y: defaultPosition.y,
            }
      }
      animate={
        isMaximized
          ? {
              opacity: 1,
              scale: 1,
              x: 0,
              y: 28,
              width: '100vw',
              height: 'calc(100vh - 90px)',
            }
          : {
              opacity: 1,
              scale: 1,
              width: typeof defaultWidth === 'number' ? `${defaultWidth}px` : defaultWidth,
              height: typeof defaultHeight === 'number' ? `${defaultHeight}px` : defaultHeight,
            }
      }
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      style={{
        zIndex,
        position: 'fixed',
        maxWidth: isMaximized ? '100vw' : '96vw',
        maxHeight: isMaximized ? 'calc(100vh - 90px)' : 'calc(100vh - 100px)',
      }}
      className={`mac-window flex flex-col overflow-hidden ${isMaximized ? '' : 'rounded-[14px]'} ${isFocused ? 'is-focused' : ''}`}
      role="dialog"
      aria-labelledby={`window-title-${id}`}
      aria-modal="false"
    >
      {/* Window Title Bar / Drag Handle */}
      <div
        onPointerDown={(e) => {
          if (!isMaximized) {
            dragControls.start(e);
          }
        }}
        onDoubleClick={onMaximize}
        className="h-10 px-4 bg-[#F6F6F6] dark:bg-[#2A2A2C] border-b border-black/[0.07] dark:border-black/30 flex items-center justify-between select-none flex-shrink-0"
      >
        {/* Left: Traffic Lights */}
        <div className="flex items-center gap-3">
          <WindowTrafficLights
            onClose={onClose}
            onMinimize={onMinimize}
            onMaximize={onMaximize}
            isMaximized={isMaximized}
          />
        </div>

        {/* Center: Title and optional Icon */}
        <div
          id={`window-title-${id}`}
          className="flex items-center gap-2 text-[13px] font-bold text-black/80 dark:text-white/85 truncate px-2"
        >
          {icon && <span className="opacity-80 flex-shrink-0">{icon}</span>}
          <span className="truncate">{title}</span>
        </div>

        {/* Right side spacer to keep title perfectly centered */}
        <div className="w-14" />
      </div>

      {/* Window Body / Content Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        {children}
      </div>
    </motion.div>
    )}
    </AnimatePresence>
  );
};
