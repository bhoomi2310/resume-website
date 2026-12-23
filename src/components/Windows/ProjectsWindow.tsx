import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock, Search } from 'lucide-react';
import { GithubIcon } from '../UI/BrandIcons';
import { projectsData, ProjectItem } from '../../data/projects';

// The Projects app opens from the Safari icon, so it behaves like Safari: a start
// page of landing-page previews, and one page per project with its real address.

const addressOf = (project: ProjectItem) =>
  (project.liveUrl ?? project.githubUrl ?? '')
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/$/, '');

const matches = (project: ProjectItem, query: string) =>
  [project.name, project.tagline, project.description, ...project.techStack]
    .join(' ')
    .toLowerCase()
    .includes(query.trim().toLowerCase());

const Preview: React.FC<{ project: ProjectItem; sizes: string; className?: string }> = ({
  project,
  sizes,
  className = '',
}) => (
  <img
    src={project.image.large}
    srcSet={`${project.image.small} 800w, ${project.image.large} 1600w`}
    sizes={sizes}
    width={1600}
    height={784}
    alt={`${project.name} landing page`}
    draggable={false}
    className={`block w-full h-auto ${className}`}
  />
);

const previewFrame =
  'overflow-hidden rounded-[10px] ring-1 ring-black/10 dark:ring-white/15 shadow-[0_2px_10px_rgba(0,0,0,0.16)]';

export const ProjectsWindow: React.FC = () => {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const openIndex = projectsData.findIndex((p) => p.id === openId);
  const project = openIndex >= 0 ? projectsData[openIndex] : null;
  const results = projectsData.filter((p) => matches(p, query));

  // Each page starts at the top, like a fresh page load
  useEffect(() => {
    rootRef.current?.parentElement?.scrollTo({ top: 0 });
  }, [openId]);

  return (
    <div ref={rootRef} className="min-h-full bg-white dark:bg-[#1E1E20] text-[#1D1D1F] dark:text-[#F5F5F7]">
      {/* Safari toolbar */}
      <div className="sticky top-0 z-10 h-12 px-3 grid grid-cols-[1fr_minmax(0,26rem)_1fr] items-center gap-2 bg-[#F6F6F6] dark:bg-[#2A2A2C] border-b border-black/10 dark:border-black/40">
        <button
          onClick={() => setOpenId(null)}
          disabled={!project}
          className="justify-self-start h-8 pl-1 pr-2 rounded-md flex items-center text-[13px] hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="hidden sm:inline">All projects</span>
          <span className="sr-only sm:hidden">All projects</span>
        </button>

        {project ? (
          <div className="h-8 px-3 rounded-lg bg-black/[0.06] dark:bg-white/10 flex items-center justify-center gap-1.5 text-[13px] min-w-0">
            <Lock className="w-3 h-3 flex-shrink-0 opacity-60" />
            <span className="truncate">{addressOf(project)}</span>
          </div>
        ) : (
          <label className="h-8 px-3 rounded-lg bg-black/[0.06] dark:bg-white/10 flex items-center gap-2 text-[13px] focus-within:ring-2 focus-within:ring-[#0A6CFF]">
            <Search className="w-3.5 h-3.5 flex-shrink-0 opacity-60" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or tech"
              aria-label="Search projects"
              className="w-full min-w-0 bg-transparent outline-none placeholder:text-black/55 dark:placeholder:text-white/55"
            />
          </label>
        )}
      </div>

      {project ? (
        <ProjectPage
          project={project}
          previous={projectsData[openIndex - 1]}
          next={projectsData[openIndex + 1]}
          onOpen={setOpenId}
        />
      ) : (
        <StartPage projects={results} query={query} onOpen={setOpenId} />
      )}
    </div>
  );
};

const StartPage: React.FC<{
  projects: ProjectItem[];
  query: string;
  onOpen: (id: string) => void;
}> = ({ projects, query, onOpen }) => {
  if (projects.length === 0) {
    return (
      <p className="py-20 px-6 text-center text-[13px] text-black/60 dark:text-white/60">
        No projects match “{query}”. Try a name like Wajah or a tool like React.
      </p>
    );
  }

  // Lead with the first project; while searching, show plain results instead
  const lead = query.trim() ? null : projects[0];
  const rest = lead ? projects.slice(1) : projects;

  return (
    <div className="p-5 sm:p-7">
      {lead && (
        <button
          onClick={() => onOpen(lead.id)}
          className="group w-full mb-8 grid md:grid-cols-[1.65fr_1fr] gap-4 md:gap-7 items-center text-left rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6CFF] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#1E1E20]"
        >
          <div className={previewFrame}>
            <Preview
              project={lead}
              sizes="(min-width: 768px) 560px, 92vw"
              className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
          <div>
            <h3 className="text-[26px] leading-tight font-bold tracking-tight">{lead.name}</h3>
            <p className="mt-1.5 text-[15px] leading-snug text-black/70 dark:text-white/70">{lead.tagline}</p>
            {lead.badge && <p className="mt-3 text-[13px] font-semibold">{lead.badge}</p>}
          </div>
        </button>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-7">
        {rest.map((p) => (
          <button
            key={p.id}
            onClick={() => onOpen(p.id)}
            className="group text-left rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6CFF] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#1E1E20]"
          >
            <div className={previewFrame}>
              <Preview
                project={p}
                sizes="(min-width: 768px) 300px, (min-width: 640px) 45vw, 92vw"
                className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="mt-2.5 text-[15px] font-semibold">{p.name}</h3>
            <p className="mt-0.5 text-[13px] leading-snug text-black/65 dark:text-white/65">{p.tagline}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

const ProjectPage: React.FC<{
  project: ProjectItem;
  previous?: ProjectItem;
  next?: ProjectItem;
  onOpen: (id: string) => void;
}> = ({ project, previous, next, onOpen }) => (
  <article>
    {project.liveUrl ? (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        draggable={false}
        aria-label={`Open the live ${project.name} site`}
        className="block border-b border-black/10 dark:border-black/40"
      >
        <Preview project={project} sizes="(min-width: 768px) 980px, 100vw" />
      </a>
    ) : (
      <div className="border-b border-black/10 dark:border-black/40">
        <Preview project={project} sizes="(min-width: 768px) 980px, 100vw" />
      </div>
    )}

    <div className="p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div>
          <h3 className="text-[26px] leading-tight font-bold tracking-tight">{project.name}</h3>
          <p className="mt-1 text-[15px] text-black/70 dark:text-white/70">{project.tagline}</p>
        </div>
        <div className="flex gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 px-3.5 rounded-lg bg-[#0A6CFF] hover:bg-[#005FE8] text-white text-[13px] font-medium flex items-center gap-1"
            >
              Visit site
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 px-3.5 rounded-lg bg-black/[0.07] hover:bg-black/[0.12] dark:bg-white/[0.12] dark:hover:bg-white/[0.18] text-[13px] font-medium flex items-center gap-1.5"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              View code
            </a>
          )}
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-[1.9fr_1fr] gap-x-10 gap-y-6">
        <p className="text-[15px] leading-relaxed text-black/80 dark:text-white/80 max-w-[65ch]">
          {project.description}
        </p>
        <dl className="text-[13px] leading-relaxed space-y-4">
          {project.badge && (
            <div>
              <dt className="text-black/60 dark:text-white/60">Highlight</dt>
              <dd className="font-medium">{project.badge}</dd>
            </div>
          )}
          <div>
            <dt className="text-black/60 dark:text-white/60">Built with</dt>
            <dd className="font-medium">{project.techStack.join(', ')}</dd>
          </div>
        </dl>
      </div>

      <nav
        aria-label="More projects"
        className="mt-8 pt-4 border-t border-black/10 dark:border-white/10 flex justify-between text-[13px] font-medium text-[#0060DF] dark:text-[#5AA5FF]"
      >
        {previous ? (
          <button onClick={() => onOpen(previous.id)} className="flex items-center gap-0.5 hover:underline">
            <ChevronLeft className="w-4 h-4" />
            {previous.name}
          </button>
        ) : (
          <span />
        )}
        {next && (
          <button onClick={() => onOpen(next.id)} className="flex items-center gap-0.5 hover:underline">
            {next.name}
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </nav>
    </div>
  </article>
);
