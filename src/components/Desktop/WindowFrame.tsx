import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls, useMotionValue } from 'framer-motion';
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
  defaultWidth?: number;
  defaultHeight?: number;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  children: React.ReactNode;
}

const MIN_WIDTH = 360;
const MIN_HEIGHT = 280;
const MENU_BAR = 28;
const maxWidth = () => window.innerWidth * 0.96;
const maxHeight = () => window.innerHeight - 100;

// Edges first, then corners on top. x and y say which way each handle pulls.
const HANDLES = [
  { x: 0, y: -1, className: 'inset-x-2 -top-1 h-2 cursor-ns-resize' },
  { x: 0, y: 1, className: 'inset-x-2 -bottom-1 h-2 cursor-ns-resize' },
  { x: -1, y: 0, className: 'inset-y-2 -left-1 w-2 cursor-ew-resize' },
  { x: 1, y: 0, className: 'inset-y-2 -right-1 w-2 cursor-ew-resize' },
  { x: -1, y: -1, className: '-left-1.5 -top-1.5 w-4 h-4 cursor-nwse-resize' },
  { x: 1, y: 1, className: '-right-1.5 -bottom-1.5 w-4 h-4 cursor-nwse-resize' },
  { x: 1, y: -1, className: '-right-1.5 -top-1.5 w-4 h-4 cursor-nesw-resize' },
  { x: -1, y: 1, className: '-left-1.5 -bottom-1.5 w-4 h-4 cursor-nesw-resize' },
];

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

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

  // Where the window sits when it is not maximized. The motion values follow the pointer;
  // the state is saved when a move or resize ends, so reopening and restoring return here.
  const [position, setPosition] = useState(defaultPosition);
  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight });
  const x = useMotionValue<number>(defaultPosition.x);
  const y = useMotionValue<number>(defaultPosition.y);
  const width = useMotionValue<number | string>(defaultWidth);
  const height = useMotionValue<number | string>(defaultHeight);

  useLayoutEffect(() => {
    if (!isOpen || isMaximized) return;
    x.jump(position.x);
    y.jump(position.y);
    width.jump(size.width);
    height.jump(size.height);
    // Only when the window opens
  }, [isOpen]);

  const startResize = (e: React.PointerEvent<HTMLDivElement>, pullX: number, pullY: number) => {
    if (e.button !== 0 || !windowRef.current) return;
    e.preventDefault();
    onFocus();
    const handle = e.currentTarget;
    const from = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      x: x.get(),
      y: y.get(),
      width: windowRef.current.offsetWidth,
      height: windowRef.current.offsetHeight,
    };
    let next = { x: from.x, y: from.y, width: from.width, height: from.height };

    const onMove = (event: PointerEvent) => {
      const w = clamp(from.width + pullX * (event.clientX - from.pointerX), MIN_WIDTH, maxWidth());
      // The top edge stops at the menu bar
      const tallest = pullY < 0 ? Math.min(maxHeight(), from.y + from.height - MENU_BAR) : maxHeight();
      const h = clamp(from.height + pullY * (event.clientY - from.pointerY), MIN_HEIGHT, tallest);
      // Pulling the left or top edge keeps the opposite edge still
      next = {
        x: pullX < 0 ? from.x + from.width - w : from.x,
        y: pullY < 0 ? from.y + from.height - h : from.y,
        width: pullX ? w : from.width,
        height: pullY ? h : from.height,
      };
      x.set(next.x);
      y.set(next.y);
      width.set(next.width);
      height.set(next.height);
    };
    const onEnd = () => {
      handle.removeEventListener('pointermove', onMove);
      handle.removeEventListener('lostpointercapture', onEnd);
      setPosition({ x: next.x, y: next.y });
      setSize({ width: next.width, height: next.height });
    };
    handle.setPointerCapture(e.pointerId);
    handle.addEventListener('pointermove', onMove);
    handle.addEventListener('lostpointercapture', onEnd);
  };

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
      onDragEnd={() => setPosition({ x: x.get(), y: y.get() })}
      onMouseDown={onFocus}
      initial={
        isMaximized
          ? { opacity: 0, scale: 0.98 }
          : {
              opacity: 0,
              scale: 0.92,
            }
      }
      animate={
        isMaximized
          ? {
              opacity: 1,
              scale: 1,
              x: 0,
              y: MENU_BAR,
              width: '100vw',
              height: 'calc(100vh - 90px)',
            }
          : {
              opacity: 1,
              scale: 1,
              ...position,
              ...size,
            }
      }
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      style={{
        x,
        y,
        width,
        height,
        zIndex,
        position: 'fixed',
        maxWidth: isMaximized ? '100vw' : '96vw',
        maxHeight: isMaximized ? 'calc(100vh - 90px)' : 'calc(100vh - 100px)',
      }}
      className={`mac-window ${isMaximized ? '' : 'rounded-[14px]'} ${isFocused ? 'is-focused' : ''}`}
      role="dialog"
      aria-labelledby={`window-title-${id}`}
      aria-modal="false"
    >
      <div className={`h-full flex flex-col overflow-hidden ${isMaximized ? '' : 'rounded-[14px]'}`}>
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
      <div className="app-window-body flex-1 overflow-y-auto overflow-x-hidden">
        {children}
      </div>
      </div>

      {/* Drag any edge or corner to resize */}
      {!isMaximized &&
        HANDLES.map((handle) => (
          <div
            key={handle.className}
            onPointerDown={(e) => startResize(e, handle.x, handle.y)}
            className={`absolute touch-none ${handle.className}`}
          />
        ))}
    </motion.div>
    )}
    </AnimatePresence>
  );
};
