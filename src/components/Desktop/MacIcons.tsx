import React from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { IoBriefcase } from 'react-icons/io5';
import aboutImg from '../../assets/icons/about.webp';
import appStoreImg from '../../assets/icons/appstore.webp';
import booksImg from '../../assets/icons/books.webp';
import contactsImg from '../../assets/icons/contacts.webp';
import finderImg from '../../assets/icons/finder.webp';
import folderImg from '../../assets/icons/folder.webp';
import mailImg from '../../assets/icons/mail.webp';
import messagesImg from '../../assets/icons/messages.webp';
import musicImg from '../../assets/icons/music.webp';
import photoImg from '../../assets/icons/photo.webp';
import photosImg from '../../assets/icons/photos.webp';
import previewImg from '../../assets/icons/preview.webp';
import resumeImg from '../../assets/icons/resume.webp';
import safariImg from '../../assets/icons/safari.webp';
import terminalImg from '../../assets/icons/terminal.webp';
import trashImg from '../../assets/icons/trash.webp';
import vcardImg from '../../assets/icons/vcard.webp';

interface IconProps {
  className?: string;
}

// Every image is a 256px square with the artwork centred at ~86% of the canvas,
// so all icons line up at the same optical size and keep room for their shadow.
const imageIcon = (src: string): React.FC<IconProps> =>
  ({ className = 'w-full h-full' }) => (
    <img
      src={src}
      alt=""
      draggable={false}
      decoding="async"
      className={`object-contain select-none pointer-events-none ${className}`}
    />
  );

// App tile for apps that have no macOS counterpart, on the same 86% grid.
const tileIcon = (Glyph: React.ComponentType<IconProps>, gradient: string): React.FC<IconProps> =>
  ({ className = 'w-full h-full' }) => (
    <div className={`p-[7%] ${className}`}>
      <div
        className={`w-full h-full rounded-[23%] flex items-center justify-center bg-gradient-to-b ${gradient} shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.35)]`}
      >
        <Glyph className="w-[60%] h-[60%] text-white" />
      </div>
    </div>
  );

// Apps
export const MacFinderIcon = imageIcon(finderImg);
export const MacSafariIcon = imageIcon(safariImg);
export const MacTerminalIcon = imageIcon(terminalImg);
export const MacBooksIcon = imageIcon(booksImg);
export const MacAppStoreIcon = imageIcon(appStoreImg);
export const MacMusicIcon = imageIcon(musicImg);
export const MacMessagesIcon = imageIcon(messagesImg);
export const MacMailIcon = imageIcon(mailImg);
export const MacPreviewIcon = imageIcon(previewImg);
export const MacContactsIcon = imageIcon(contactsImg);
export const MacPhotosIcon = imageIcon(photosImg);
export const MacTrashIcon = imageIcon(trashImg);
export const MacBriefcaseIcon = tileIcon(IoBriefcase, 'from-[#B98A5E] to-[#7A4E2A]');
export const MacGithubIcon = tileIcon(FaGithub, 'from-[#3A3F47] to-[#16191D]');
export const MacLinkedinIcon = tileIcon(FaLinkedinIn, 'from-[#2487E0] to-[#0A5CB0]');

// Desktop files (Quick Look style thumbnails)
export const MacAboutFileIcon = imageIcon(aboutImg);
export const MacResumeFileIcon = imageIcon(resumeImg);
export const MacPhotoFileIcon = imageIcon(photoImg);
export const MacContactFileIcon = imageIcon(vcardImg);

// Folder with a symbol pressed into the front, like the system Documents folder
export const MacDesktopFolder: React.FC<IconProps & { badge?: React.ReactNode }> = ({
  className = 'w-full h-full',
  badge,
}) => (
  <div className={`relative ${className}`}>
    <img src={folderImg} alt="" draggable={false} className="w-full h-full object-contain pointer-events-none" />
    {badge && (
      <div className="absolute inset-x-0 top-[31%] bottom-[18%] flex items-center justify-center text-[#2382B8] drop-shadow-[0_0.5px_0_rgba(255,255,255,0.45)]">
        {badge}
      </div>
    )}
  </div>
);
