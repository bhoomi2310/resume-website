import React, { useState } from 'react';
import { Check, Copy, FileText, Mail, MessageCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../UI/BrandIcons';
import { profileData } from '../../data/profile';
import { WindowId } from '../../types';
import { mac } from '../UI/mac';

interface ContactWindowProps {
  onOpenApp: (id: WindowId) => void;
}

const fields = [
  { label: 'email', value: profileData.email, href: `mailto:${profileData.email}` },
  { label: 'GitHub', value: profileData.github.replace('https://', ''), href: profileData.github },
  { label: 'LinkedIn', value: profileData.linkedin.replace(/^https:\/\/www\.|\/$/g, ''), href: profileData.linkedin },
];

const saveContact = () => {
  const [first, last] = profileData.name.split(' ');
  const card = [
    'BEGIN:VCARD', 'VERSION:3.0', `N:${last};${first};;;`, `FN:${profileData.name}`,
    `EMAIL;TYPE=INTERNET:${profileData.email}`, `URL:${profileData.github}`, `URL:${profileData.linkedin}`, 'END:VCARD',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([card], { type: 'text/vcard' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Bhoomi Gupta.vcf';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

// A Contacts card
export const ContactWindow: React.FC<ContactWindowProps> = ({ onOpenApp }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  const actions = [
    { label: 'mail', icon: Mail, onClick: () => onOpenApp('mail') },
    { label: 'ask AI', icon: MessageCircle, onClick: () => onOpenApp('chat') },
    { label: 'resume', icon: FileText, onClick: () => onOpenApp('resume') },
    { label: 'GitHub', icon: GithubIcon, href: profileData.github },
    { label: 'LinkedIn', icon: LinkedinIcon, href: profileData.linkedin },
  ];
  const actionClass = 'group w-[58px] flex flex-col items-center gap-1.5 text-[12px] focus:outline-none';
  const circle =
    'w-10 h-10 rounded-full grid place-items-center bg-[#0A6CFF] text-white group-hover:bg-[#005FE8] group-focus-visible:ring-2 ring-offset-2 ring-[#0A6CFF] dark:ring-offset-[#1E1E20]';

  return (
    <div className={`min-h-full px-6 py-7 ${mac.window}`}>
      <div className="flex flex-col items-center text-center">
        <img
          src={profileData.photoUrl}
          alt={profileData.name}
          draggable={false}
          className="w-24 h-24 rounded-full object-cover shadow-[0_3px_14px_rgba(0,0,0,0.25)]"
        />
        <h2 className="mt-3 text-[24px] leading-tight font-bold tracking-tight">{profileData.name}</h2>
        <p className={`mt-1 text-[13px] ${mac.secondary}`}>{profileData.subtitle}</p>
        <div className="mt-5 flex justify-center gap-1 wsm:gap-2">
          {actions.map(({ label, icon: Icon, onClick, href }) =>
            href ? (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={actionClass}>
                <span className={circle}><Icon className="w-[18px] h-[18px]" /></span>
                {label}
              </a>
            ) : (
              <button key={label} onClick={onClick} className={actionClass}>
                <span className={circle}><Icon className="w-[18px] h-[18px]" /></span>
                {label}
              </button>
            )
          )}
        </div>
      </div>

      <dl className={`mt-7 max-w-md mx-auto px-4 ${mac.group}`}>
        {[...fields, { label: 'location', value: profileData.location, href: undefined }].map(({ label, value, href }) => (
          <div key={label} className={`py-2.5 flex items-center justify-between gap-3 border-b last:border-0 ${mac.hairline}`}>
            <div className="min-w-0">
              <dt className={`text-[12px] ${mac.secondary}`}>{label}</dt>
              <dd className="text-[14px] break-words">
                {href ? (
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={mac.link}>{value}</a>
                ) : (
                  value
                )}
              </dd>
            </div>
            {href && (
              <button
                onClick={() => copy(label, label === 'email' ? value : href)}
                aria-label={`Copy ${label}`}
                title={copied === label ? 'Copied' : `Copy ${label}`}
                className="p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10 flex-shrink-0"
              >
                {copied === label ? <Check className="w-4 h-4 text-[#1F9D3F] dark:text-[#32D74B]" /> : <Copy className="w-4 h-4 opacity-60" />}
              </button>
            )}
          </div>
        ))}
      </dl>

      <div className="mt-5 text-center">
        <button onClick={saveContact} className={mac.button}>Save to my contacts</button>
      </div>
    </div>
  );
};
