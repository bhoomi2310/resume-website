import React from 'react';
import { mac } from './mac';

// Shows the small part of Markdown that chat replies use: paragraphs, headings,
// bulleted and numbered lists, bold text, links, web addresses and emails.

const INLINE =
  /\*\*(.+?)\*\*|\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)|(https?:\/\/[^\s<>()]*[^\s<>().,;:!?])|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|`([^`]+)`/g;

const Link: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`font-medium break-words ${mac.link} dark:text-[#7DB9FF]`}>
    {children}
  </a>
);

const inline = (text: string): React.ReactNode[] => {
  const parts: React.ReactNode[] = [];
  let end = 0;
  for (const match of text.matchAll(INLINE)) {
    const [whole, bold, label, href, url, email, code] = match;
    parts.push(text.slice(end, match.index));
    const key = match.index;
    if (bold) parts.push(<strong key={key} className="font-semibold">{inline(bold)}</strong>);
    else if (href) parts.push(<Link key={key} href={href}>{label}</Link>);
    else if (url) parts.push(<Link key={key} href={url}>{url.replace(/^https?:\/\/(www\.)?|\/$/g, '')}</Link>);
    else if (email) parts.push(<Link key={key} href={`mailto:${email}`}>{email}</Link>);
    else parts.push(code);
    end = match.index! + whole.length;
  }
  parts.push(text.slice(end));
  return parts;
};

type Block = { type: 'text' | 'heading'; text: string } | { type: 'ul' | 'ol'; items: string[] };

const parse = (source: string): Block[] => {
  const blocks: Block[] = [];
  let open = false; // whether the next line can continue the last block
  for (const line of source.split('\n')) {
    const text = line.trim();
    const last = blocks[blocks.length - 1];
    const item = text.match(/^(?:([-*•])|\d+[.)])\s+(.*)$/);
    const heading = text.match(/^#{1,6}\s+(.*)$/);
    if (!text) {
      open = false;
    } else if (item) {
      const type = item[1] ? 'ul' : 'ol';
      if (last?.type === type) (last as { items: string[] }).items.push(item[2]);
      else blocks.push({ type, items: [item[2]] });
      open = true;
    } else if (heading) {
      blocks.push({ type: 'heading', text: heading[1].replace(/\*\*/g, '') });
      open = false;
    } else if (open && last && 'items' in last) {
      last.items[last.items.length - 1] += ` ${text}`;
    } else if (open && last?.type === 'text') {
      last.text += `\n${text}`;
    } else {
      blocks.push({ type: 'text', text });
      open = true;
    }
  }
  return blocks;
};

export const ChatText: React.FC<{ text: string }> = ({ text }) => (
  <div className="space-y-2">
    {parse(text).map((block, index) => {
      if ('items' in block) {
        const List = block.type;
        return (
          <List
            key={index}
            className={`pl-[18px] space-y-1.5 marker:text-black/45 dark:marker:text-white/50 ${List === 'ul' ? 'list-disc' : 'list-decimal'}`}
          >
            {block.items.map((entry, i) => <li key={i}>{inline(entry)}</li>)}
          </List>
        );
      }
      return (
        <p key={index} className={block.type === 'heading' ? 'font-semibold' : 'whitespace-pre-line'}>
          {inline(block.text)}
        </p>
      );
    })}
  </div>
);
