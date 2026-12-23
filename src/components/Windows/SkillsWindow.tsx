import React, { useEffect, useRef, useState } from 'react';
import {
  SiC, SiCplusplus, SiJavascript, SiTypescript, SiPython, SiReact, SiHtml5, SiCss3, SiTailwindcss, SiNodedotjs,
  SiExpress, SiJsonwebtokens, SiMongodb, SiPostgresql, SiMysql, SiMicrosoftsqlserver, SiGit, SiLinux, SiPostman,
  SiVisualstudiocode, SiOpenai,
} from 'react-icons/si';
import { FaAws, FaGithub } from 'react-icons/fa';
import { skillGroupsData, SkillGroup } from '../../data/skills';
import { profileData } from '../../data/profile';
import { WindowId } from '../../types';

// Brand marks, in colours that stay readable on the black terminal
const marks: Record<string, [React.ElementType, string]> = {
  C: [SiC, '#7FA9DE'],
  'C++': [SiCplusplus, '#5C9FDB'],
  JavaScript: [SiJavascript, '#F7DF1E'],
  TypeScript: [SiTypescript, '#4C9AE8'],
  Python: [SiPython, '#FFD43B'],
  'React.js': [SiReact, '#61DAFB'],
  HTML5: [SiHtml5, '#F16529'],
  CSS3: [SiCss3, '#3C9CD7'],
  'Tailwind CSS': [SiTailwindcss, '#38BDF8'],
  'Node.js': [SiNodedotjs, '#6CC24A'],
  'Express.js': [SiExpress, '#FFFFFF'],
  'JWT auth': [SiJsonwebtokens, '#F56BC8'],
  MongoDB: [SiMongodb, '#4DB33D'],
  PostgreSQL: [SiPostgresql, '#7FA6E8'],
  MySQL: [SiMysql, '#6FA8CF'],
  'SQL Server': [SiMicrosoftsqlserver, '#F0605F'],
  Git: [SiGit, '#F4634A'],
  GitHub: [FaGithub, '#FFFFFF'],
  'Bash / Linux': [SiLinux, '#FCC624'],
  Postman: [SiPostman, '#FF7F50'],
  'VS Code': [SiVisualstudiocode, '#3AA0F3'],
  'Azure OpenAI': [SiOpenai, '#FFFFFF'],
  AWS: [FaAws, '#FF9900'],
};

const groupColors = ['#5AC8FA', '#BF8CFF', '#32D74B', '#FFD60A', '#FF9F0A', '#FF6B8A'];

const fileName = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, '-');

const Group: React.FC<{ group: SkillGroup }> = ({ group }) => (
  <div className="wsm:grid wsm:grid-cols-[172px_1fr] gap-x-3 py-1.5">
    <div className="font-bold" style={{ color: groupColors[skillGroupsData.indexOf(group)] }}>{group.category}</div>
    <div className="flex flex-wrap gap-x-5 gap-y-1">
      {group.skills.map((skill) => {
        const [Mark, color] = marks[skill] ?? [];
        return (
          <span key={skill} className="inline-flex items-center gap-1.5 whitespace-nowrap">
            {Mark && <Mark className="w-3.5 h-3.5 flex-shrink-0" style={{ color }} />}
            {skill}
          </span>
        );
      })}
    </div>
  </div>
);

const Prompt = () => (
  <span className="whitespace-nowrap">
    <span className="text-[#32D74B]">bhoomi@macbook</span> <span className="text-[#5AC8FA]">~</span> %{' '}
  </span>
);

const APPS: Record<string, WindowId> = {
  about: 'about', projects: 'projects', experience: 'experience', education: 'education', achievements: 'certifications',
  contact: 'contact', resume: 'resume', mail: 'mail', chat: 'chat', music: 'music', photo: 'photo', trash: 'trash',
};

interface Entry {
  id: number;
  command: string;
  output: React.ReactNode;
}

const allSkills = skillGroupsData.map((group) => <Group key={group.category} group={group} />);

// A working terminal. It has already run `skills`, so nobody has to type to read it.
export const SkillsWindow: React.FC<{ onOpenApp: (id: WindowId) => void }> = ({ onOpenApp }) => {
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, command: 'skills', output: allSkills }]);
  const [input, setInput] = useState('');
  const [recall, setRecall] = useState(0);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (entries.length > 1) inputRef.current?.scrollIntoView({ block: 'end' });
  }, [entries]);

  const run = (raw: string): React.ReactNode => {
    const [command, ...rest] = raw.toLowerCase().split(/\s+/);
    const arg = rest.join(' ').replace(/\.txt$/, '');
    switch (command) {
      case 'skills':
        return allSkills;
      case 'ls':
        return skillGroupsData.map((g) => `${fileName(g.category)}.txt`).join('   ');
      case 'cat': {
        const group = skillGroupsData.find((g) => fileName(g.category) === arg || g.category.toLowerCase() === arg);
        return group ? <Group group={group} /> : `cat: ${arg || 'missing file name'}: try one of the files in ls`;
      }
      case 'whoami':
        return `${profileData.name}. ${profileData.subtitle}`;
      case 'open':
        if (!APPS[arg]) return `open: choose one of ${Object.keys(APPS).join(', ')}`;
        onOpenApp(APPS[arg]);
        return `Opening ${arg}`;
      case 'help':
        return (
          <div className="grid grid-cols-[130px_1fr]">
            {[['skills', 'show everything'], ['ls', 'list skill files'], ['cat languages', 'show one group'], ['whoami', 'who built this'], ['open projects', 'open another app'], ['clear', 'clear the screen']].map(
              ([name, text]) => (
                <React.Fragment key={name}>
                  <span className="text-[#FFD60A]">{name}</span>
                  <span>{text}</span>
                </React.Fragment>
              )
            )}
          </div>
        );
      default:
        return `zsh: command not found: ${command}. Type help to see what works.`;
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const command = input.trim();
    setInput('');
    setRecall(0);
    if (!command) return;
    if (command.toLowerCase() === 'clear') return setEntries([]);
    const output = run(command);
    setEntries((prev) => [...prev, { id: nextId.current++, command, output }]);
  };

  // Up and down arrows walk through earlier commands
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const next = Math.min(entries.length, Math.max(0, recall + (e.key === 'ArrowUp' ? 1 : -1)));
    setRecall(next);
    setInput(next ? entries[entries.length - next].command : '');
  };

  return (
    <div
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
      className="min-h-full p-4 wsm:p-5 bg-[#141416] text-[#EDEDED] font-mono text-[13px] leading-relaxed cursor-text"
    >
      <p className="text-white/60 mb-3">Type help to see what else this terminal can do.</p>
      {entries.map((entry) => (
        <div key={entry.id} className="mb-3">
          <div><Prompt />{entry.command}</div>
          <div className="mt-1 break-words">{entry.output}</div>
        </div>
      ))}
      <form onSubmit={submit} className="flex">
        <Prompt />
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal command"
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          className="ml-2 flex-1 min-w-0 bg-transparent outline-none caret-[#32D74B]"
        />
      </form>
    </div>
  );
};
