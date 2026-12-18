import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'ALL [06]' },
  { id: 'design', label: 'UI/UX [04]' },
  { id: 'data', label: 'DATA [01]' },
  { id: 'mobile', label: 'MOBILE [01]' },
];

export default function WorkSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return portfolioData.projects;
    return portfolioData.projects.filter((project) => project.filterGroup === activeFilter);
  }, [activeFilter]);

  return (
    <div
      data-scrollable-section="true"
      className="no-scrollbar mx-auto h-full w-full max-w-7xl overflow-y-auto px-6 pb-24 pt-24 sm:px-8 md:px-12 md:pb-28 md:pt-28"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-[#FF4D00] sm:text-xs">
            03 // SELECTED PROJECTS
          </p>
          <h2 className="mt-2 font-display text-[13vw] font-black uppercase leading-[0.86] tracking-[-0.04em] text-white sm:text-[10vw] md:text-[9vw]">
            WORK<span className="text-[#FF4D00]">.</span>
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter projects"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((filter) => {
            const selected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  selected
                    ? 'border-[#FF4D00] bg-[#FF4D00] font-semibold text-[#080808]'
                    : 'border-white/10 bg-white/[0.04] text-zinc-400 hover:border-white/30 hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-column grid of aspect-video cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            className="group relative aspect-video w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-zinc-950 text-left focus-visible:outline-none"
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
            />

            {/* Subtle corner index badge at rest */}
            <div className="pointer-events-none absolute left-5 top-5 rounded-full border border-white/10 bg-black/55 px-3 py-1 font-mono text-[10px] tracking-[0.3em] text-zinc-300 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-0">
              {project.number}
            </div>

            {/* Hover overlay: 40% black tint, title in display font, category in mono #FF4D00 */}
            <div className="absolute inset-0 flex flex-col justify-end bg-black/40 p-6 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-8">
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
              <div className="relative z-10 flex items-end justify-between gap-4 translate-y-3 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#FF4D00] sm:text-xs">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-black tracking-tight text-white sm:text-3xl">
                    {project.title}
                  </h3>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-[#FF4D00] group-hover:bg-[#FF4D00] group-hover:text-[#080808]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>

            {/* Touch-device compact caption bar (hidden on md+ hover devices) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 md:hidden">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-[#FF4D00]">
                  {project.category}
                </p>
                <p className="font-display text-lg font-black text-white">{project.title}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-white/80" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
