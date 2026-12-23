import React, { useId } from 'react';
import notesImg from '../../assets/icons/notes.webp';
import shortcutsImg from '../../assets/icons/shortcuts.webp';

// Icons for apps that exist on iPhone and iPad but have no counterpart on the desktop
// side of the site. Same 86% grid as MacIcons.

interface IconProps {
  className?: string;
}

const image = (src: string): React.FC<IconProps> => ({ className }) => (
  <img src={src} alt="" draggable={false} className={`object-contain pointer-events-none ${className}`} />
);

export const NotesIcon = image(notesImg);
export const ShortcutsIcon = image(shortcutsImg);

// Shows today's date, as the real Calendar icon does
export const CalendarIcon: React.FC<IconProps> = ({ className }) => {
  const today = new Date();
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <rect x="18" y="18" width="220" height="220" rx="51" fill="#fff" />
      <text x="128" y="74" textAnchor="middle" fontSize="36" fontWeight="600" fill="#FF3B30">
        {today.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}
      </text>
      <text x="128" y="201" textAnchor="middle" fontSize="138" fontWeight="300" letterSpacing="-5" fill="#1D1D1F">
        {today.getDate()}
      </text>
    </svg>
  );
};

export const FilesIcon: React.FC<IconProps> = ({ className }) => {
  const front = useId(); // the icon can be on the page twice
  return (
  <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
    <defs>
      <linearGradient id={front} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3FC1FB" />
        <stop offset="1" stopColor="#1583F2" />
      </linearGradient>
    </defs>
    <rect x="18" y="18" width="220" height="220" rx="51" fill="#fff" />
    <path d="M52 92a16 16 0 0 1 16-16h34c5 0 9 2 12 5l8 8c3 3 7 5 12 5h54a16 16 0 0 1 16 16v40H52Z" fill="#1B9DF3" />
    <rect x="62" y="102" width="132" height="40" rx="6" fill="#fff" opacity=".85" />
    <rect x="52" y="116" width="152" height="74" rx="16" fill={`url(#${front})`} />
  </svg>
  );
};
