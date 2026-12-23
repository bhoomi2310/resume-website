import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown } from 'lucide-react';
import { WindowId } from '../../types';

interface MobileSheetProps {
  id: WindowId | null;
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export const MobileSheet: React.FC<MobileSheetProps> = ({
  title,
  isOpen,
  onClose,
  children,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Full Screen Sheet Modal */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="relative w-full h-[92dvh] max-w-2xl mx-auto bg-white dark:bg-[#1E1E20] rounded-t-[22px] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Top Sheet Drag/Header Bar */}
            <div className="pt-3 pb-2 px-5 flex flex-col items-center border-b border-black/[0.07] dark:border-black/30 bg-[#F6F6F6] dark:bg-[#2A2A2C] flex-shrink-0">
              {/* Sheet Grab Handle */}
              <div className="w-9 h-[5px] rounded-full bg-black/20 dark:bg-white/25 mb-3" />

              <div className="w-full flex items-center justify-between">
                <button
                  onClick={onClose}
                  className="p-1 rounded-full text-gray-500 hover:text-black dark:hover:text-white"
                  aria-label="Close"
                >
                  <ChevronDown className="w-5 h-5 text-black/60 dark:text-white/70" />
                </button>

                <h2 className="font-bold text-[15px] text-black/85 dark:text-white/90 truncate px-2">
                  {title}
                </h2>

                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-full bg-black/[0.07] dark:bg-white/[0.12] flex items-center justify-center text-black/60 dark:text-white/70"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Sheet Scrollable Body */}
            <div className="app-window-body flex-1 overflow-y-auto overscroll-contain">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
