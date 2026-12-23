import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, SquarePen } from 'lucide-react';
import { achievementsData } from '../../data/achievements';
import { profileData } from '../../data/profile';
import { projectsData } from '../../data/projects';
import { skillGroupsData } from '../../data/skills';
import { actionsFor, ChatAction, wantsToOpen } from '../../lib/chatActions';
import { WindowId } from '../../types';
import { ChatText } from '../UI/ChatText';
import { mac } from '../UI/mac';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  actions?: ChatAction[];
}

interface ChatbotWindowProps {
  onOpenApp: (id: WindowId, projectId?: string | null) => void;
}

export const ChatbotWindow: React.FC<ChatbotWindowProps> = ({ onOpenApp }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: "Hi there! I am Bhoomi's AI assistant. Ask me anything about her projects, internships at Genpact or RITES, technical skills, or education at NSUT.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "What projects has Bhoomi built?",
    "Tell me about her Genpact internship",
    "Show me the resume",
    "What are her skills?",
    "Where does she study?",
    "How can I contact her?",
  ];

  // Follow the conversation, but start a long reply at its first line
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const newest = list.querySelector<HTMLElement>('[data-newest]');
    const startsAt = newest ? newest.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop - 12 : 0;
    const bottom = list.scrollHeight - list.clientHeight;
    list.scrollTo({ top: isTyping ? bottom : Math.min(startsAt, bottom), behavior: 'smooth' });
  }, [messages, isTyping]);

  // Intelligent local keyword fallback matching verified resume facts
  const getLocalAnswer = (query: string): string => {
    const q = query.toLowerCase().trim();

    // Resume
    if (/\b(resume|résumé|cv)\b/.test(q)) {
      return "Here is Bhoomi's resume. You can open it right here or download the PDF.";
    }

    // 1. Who is Bhoomi / About / Bio / Summary / Introduce
    if (
      q.includes('who is') ||
      q.includes('who are you') ||
      q.includes('about yourself') ||
      q.includes('introduce') ||
      /about (bhoomi|her)\W*$/.test(q) ||
      q.includes('bio') ||
      q.includes('summary') ||
      q.includes('overview') ||
      q === 'bhoomi' ||
      q === 'who' ||
      q === 'about'
    ) {
      return "Hey, I'm Bhoomi! I write code that ships, not code that just compiles. I'm a 3rd-year B.Tech undergrad at NSUT Delhi, with experience building autonomous Agentic AI systems at Genpact and full-stack software at RITES. I build things 1,000+ students actually use (like DSABuddy), and I debug like it's personal. Looking for roles where the bar is high and the bugs are scared!";
    }

    // 2. Greetings
    if (q === 'hi' || q === 'hello' || q === 'hey' || q.startsWith('hi ') || q.startsWith('hello ') || q.startsWith('hey ') || q.includes('good morning') || q.includes('good evening')) {
      return "Hey there! Great to meet you. Ask me anything about Bhoomi's projects (like DSABuddy or Wajah), her Agentic AI internship at Genpact, tech stack, or education at NSUT!";
    }

    // 3. Why hire / strengths / why Bhoomi
    if (q.includes('why hire') || q.includes('strengths') || q.includes('why should') || q.includes('stand out') || q.includes('best qualities')) {
      return "Bhoomi is a builder who ships production software: full-stack fluency (React on the front, Node & Python on the back, SQL underneath), real-world Agentic AI experience at Genpact, and a track record of building tools that 1,000+ students actually use daily.";
    }

    // 4. Agentic AI / AI experience
    if (q.includes('agentic') || (q.includes('ai') && (q.includes('experience') || q.includes('work') || q.includes('build')))) {
      return "Bhoomi specialized in Agentic AI as an intern at Genpact (Gurugram). She developed a multi-agent Balance Sheet Reconciliation System and contributed to a production-grade Agentic Failure Monitoring & Auto-Triage System using Azure OpenAI, ArcadeDB OKG, SQL Server, and Knowledge Graphs.";
    }

    // 5. Work experience / Internships
    if (q.includes('genpact') || q.includes('intern') || q.includes('experience') || q.includes('work') || q.includes('job')) {
      if (q.includes('rites')) {
        return "At RITES Ltd. (May 2026 to Jul 2026), Bhoomi built a full-stack Executive Health Checkup system using React.js, Node.js, and SQL Server with SAP integration and production-grade REST APIs.";
      }
      return [
        'Bhoomi has done two internships, both in Gurugram:',
        '- **Genpact, Agentic AI Intern** (Jun 2026 to Aug 2026): built multi-agent systems with Azure OpenAI, ArcadeDB and Python.',
        '- **RITES Ltd., IT Intern** (May 2026 to Jul 2026): built a full-stack health checkup system with React.js, Node.js and SQL Server.',
      ].join('\n');
    }

    // 6. Projects
    if (q.includes('project') || q.includes('built') || q.includes('apps') || q.includes('dsabuddy') || q.includes('wajah') || q.includes('workmark') || q.includes('epsilon') || q.includes('gupshup') || q.includes('naksha')) {
      return ['Here is what Bhoomi has built:', ...projectsData.map((p) => `- **${p.name}**: ${p.tagline}${p.badge ? ` (${p.badge})` : ''}`)].join('\n');
    }

    // 7. Technical Skills & Stack
    if (q.includes('skill') || q.includes('stack') || q.includes('language') || q.includes('tech') || q.includes('react') || q.includes('python') || q.includes('coding')) {
      return ['Bhoomi works with:', ...skillGroupsData.map((g) => `- **${g.category}**: ${g.skills.join(', ')}`)].join('\n');
    }

    // 8. Education & College
    if (q.includes('education') || q.includes('college') || q.includes('nsut') || q.includes('school') || q.includes('study') || q.includes('degree') || q.includes('branch')) {
      return "Bhoomi is a third-year undergraduate pursuing B.Tech in Instrumentation and Control Engineering (ICE) at Netaji Subhas University of Technology (NSUT), Delhi (2024 to 2028). She finished high school at Amity International School Pushp Vihar with 94.4%.";
    }

    // 9. Achievements & Hackathons
    if (q.includes('achievement') || q.includes('award') || q.includes('hackathon') || q.includes('rank') || q.includes('win') || q.includes('contest')) {
      return ['Bhoomi has these results so far:', ...achievementsData.map((a) => `- **${a.title}**, ${a.organization}`)].join('\n');
    }

    // 10. Target Roles & Hiring
    if (q.includes('role') || q.includes('target') || q.includes('analyst') || q.includes('product manager') || q.includes('sde') || q.includes('hiring') || q.includes('looking for') || q.includes('open to')) {
      return "Bhoomi is targeting SDE, AI Engineer, Product Manager, Data Analyst and Business Analyst roles.";
    }

    // 11. Contact & Socials
    if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('linkedin') || q.includes('github') || q.includes('message')) {
      return [
        'You can reach Bhoomi here:',
        `- **Email**: ${profileData.email}`,
        `- **LinkedIn**: ${profileData.linkedin}`,
        `- **GitHub**: ${profileData.github}`,
      ].join('\n');
    }

    // 12. Leadership & Extracurriculars
    if (q.includes('leadership') || q.includes('debugging') || q.includes('ieee') || q.includes('tedx') || q.includes('society') || q.includes('club')) {
      return [
        'Bhoomi helps lead three groups at NSUT:',
        '- **The Debugging Society**: Joint General Secretary',
        '- **IEEE NSUT**: Joint Secretary',
        '- **TEDxNSUT**: Core Member',
      ].join('\n');
    }

    // 13. Music & Fun
    if (q.includes('music') || q.includes('song') || q.includes('taylor') || q.includes('hobby') || q.includes('fun')) {
      return "Bhoomi loves Taylor Swift! Check out the Music Box app right on this desktop to listen to 'Lavender Haze' on a spinning record!";
    }

    return "Bhoomi is a full-stack & Agentic AI developer at NSUT Delhi (ICE, 2024-2028), former intern at Genpact & RITES, and builder of DSABuddy (1000+ users). For specific inquiries, feel free to email her directly at imbhoomigupta@gmail.com!";
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isTyping) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');

    const actions = actionsFor(text);
    const first = actions[0];
    if (first && 'window' in first && wantsToOpen(text)) {
      setMessages((prev) => [
        ...prev,
        { id: `msg-${Date.now()}-open`, sender: 'assistant', text: 'Opening it now.', timestamp: userMessage.timestamp, actions },
      ]);
      onOpenApp(first.window, first.projectId);
      return;
    }

    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.map((m) => ({ role: m.sender, content: m.text })),
        }),
      });

      const data = await response.json();

      let replyText = '';
      if (response.ok && data.reply && !data.fallback) {
        replyText = data.reply;
      } else {
        replyText = getLocalAnswer(text);
      }

      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-${Date.now()}-reply`,
            sender: 'assistant',
            text: replyText,
            actions,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setIsTyping(false);
      }, 400);

    } catch (err) {
      console.error('Chat error:', err);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-${Date.now()}-fallback`,
            sender: 'assistant',
            text: getLocalAnswer(text),
            actions,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setIsTyping(false);
      }, 300);
    }
  };

  return (
    <div className={`h-full flex flex-col ${mac.window}`}>
      <div className={`flex-shrink-0 py-2.5 px-4 grid grid-cols-[1fr_auto_1fr] items-center ${mac.toolbar}`}>
        <div className="col-start-2 flex flex-col items-center">
          <span className="w-9 h-9 rounded-full grid place-items-center bg-gradient-to-b from-[#A5ABB9] to-[#858B99] text-white text-[14px] font-semibold">BG</span>
          <span className="mt-1 text-[12px] font-medium">Bhoomi’s AI assistant</span>
        </div>
        <button
          onClick={() =>
            setMessages([
              {
                id: 'msg-reset',
                sender: 'assistant',
                text: 'Fresh start. What would you like to know about Bhoomi?',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ])
          }
          className="justify-self-end p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
          title="New conversation"
          aria-label="New conversation"
        >
          <SquarePen className="w-4 h-4" />
        </button>
      </div>

      <div ref={listRef} className="flex-1 min-h-0 overflow-y-auto px-4 py-4" aria-live="polite">
        <p className={`mb-3 text-center text-[11px] font-medium ${mac.secondary}`}>Today {messages[0]?.timestamp}</p>
        {messages.map((msg, index) => {
          const isUser = msg.sender === 'user';
          const lastOfGroup = messages[index + 1]?.sender !== msg.sender;
          return (
            <div
              key={msg.id}
              data-newest={index === messages.length - 1 ? '' : undefined}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} ${lastOfGroup ? 'mb-3' : 'mb-0.5'}`}
            >
              <div
                title={msg.timestamp}
                className={`px-3.5 py-2 rounded-[18px] text-[14px] leading-snug select-text break-words ${
                  isUser ? 'max-w-[78%] whitespace-pre-wrap bg-[#0A6CFF] text-white' : 'max-w-[88%] bg-[#E9E9EB] dark:bg-[#3A3A3C]'
                } ${lastOfGroup ? (isUser ? 'rounded-br-[5px]' : 'rounded-bl-[5px]') : ''}`}
              >
                {isUser ? msg.text : <ChatText text={msg.text} />}
              </div>
              {msg.actions && msg.actions.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {msg.actions.map((action, i) =>
                    'window' in action ? (
                      <button
                        key={action.label}
                        onClick={() => onOpenApp(action.window, action.projectId)}
                        className={i === 0 ? mac.primary : mac.button}
                      >
                        {action.label}
                      </button>
                    ) : (
                      <a key={action.label} href={action.download} download="Bhoomi_Gupta_Resume.pdf" className={mac.button}>
                        {action.label}
                      </a>
                    )
                  )}
                </div>
              )}
            </div>
          );
        })}
        {isTyping && (
          <div className="w-fit px-4 py-3 rounded-[18px] rounded-bl-[5px] bg-[#E9E9EB] dark:bg-[#3A3A3C] flex gap-1" aria-label="Typing">
            {[0, 1, 2].map((i) => (
              <span key={i} className="typing-dot w-2 h-2 rounded-full bg-black/45 dark:bg-white/55" style={{ animationDelay: `${i * 180}ms` }} />
            ))}
          </div>
        )}
      </div>

      <div className="flex-shrink-0 px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
        {suggestedQuestions.map((q) => (
          <button
            key={q}
            onClick={() => handleSendMessage(q)}
            className="h-7 px-3 rounded-full border border-[#0A6CFF]/50 text-[#0060DF] dark:text-[#6DB0FF] text-[12px] whitespace-nowrap hover:bg-[#0A6CFF]/10"
          >
            {q}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex-shrink-0 px-4 pb-4 pt-1"
      >
        <div className="h-9 pl-4 pr-1 rounded-full border border-black/20 dark:border-white/20 flex items-center focus-within:border-[#0A6CFF]">
          <input
            type="text"
            placeholder="Ask about Bhoomi"
            aria-label="Message"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 min-w-0 bg-transparent outline-none text-[14px] placeholder:text-black/45 dark:placeholder:text-white/45"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            aria-label="Send message"
            className="w-7 h-7 rounded-full bg-[#0A6CFF] text-white grid place-items-center disabled:opacity-0 transition-opacity"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={2.75} />
          </button>
        </div>
      </form>
    </div>
  );
};
