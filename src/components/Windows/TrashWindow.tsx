import React, { useState } from 'react';
import { FileCode2 } from 'lucide-react';
import { MacTrashIcon } from '../Desktop/MacIcons';
import { mac } from '../UI/mac';

const bugs = [
  ['off-by-one-error.cpp', 'Was one line away from working'],
  ['undefined-is-not-a-function.ts', 'It is now'],
  ['infinite-loop.py', 'Finally ended'],
  ['missing-semicolon.js', 'Found after two hours'],
  ['works-on-my-machine.log', 'Works on yours too'],
  ['div-that-would-not-center.css', 'Centered'],
];

export const TrashWindow: React.FC = () => {
  const [isEmpty, setIsEmpty] = useState(false);

  return (
    <div className={`min-h-full flex flex-col ${mac.window}`}>
      <div className={`h-12 flex-shrink-0 px-4 flex items-center justify-between gap-3 ${mac.toolbar}`}>
        <p className={`text-[13px] ${mac.secondary}`}>
          {isEmpty ? '0 items' : 'The Trash is full of bugs I already fixed.'}
        </p>
        <button onClick={() => setIsEmpty(true)} disabled={isEmpty} className={`${mac.button} disabled:opacity-40`}>
          Empty
        </button>
      </div>

      {isEmpty ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-2 p-6 text-center">
          <MacTrashIcon className="w-20 h-20" />
          <p className="text-[15px] font-semibold">The Trash is empty</p>
          <p className={`text-[13px] ${mac.secondary}`}>No bugs left. For now.</p>
        </div>
      ) : (
        <ul className="p-2">
          {bugs.map(([name, note]) => (
            <li
              key={name}
              className="px-3 py-2 rounded-lg flex items-center gap-3 text-[13px] odd:bg-black/[0.035] dark:odd:bg-white/[0.05]"
            >
              <FileCode2 className="w-5 h-5 flex-shrink-0 text-[#0A6CFF] dark:text-[#5AA5FF]" strokeWidth={1.7} />
              <span className="flex-1 min-w-0 truncate font-medium">{name}</span>
              <span className={mac.secondary}>{note}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
