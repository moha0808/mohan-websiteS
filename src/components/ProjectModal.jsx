import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="no-scrollbar relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-white/10 bg-[#0d0d0d] p-6 shadow-2xl sm:p-10"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#FF4D00] sm:text-xs">
              {project.number} // {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-3xl font-black tracking-tight text-white sm:text-4xl"
            >
              {project.title}
              {project.subtitle ? (
                <span className="block font-sans text-base font-medium text-zinc-400 sm:text-lg">
                  {project.subtitle}
                </span>
              ) : null}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-[#080808]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 aspect-video w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-zinc-950">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        <p className="mt-6 font-sans text-base leading-[1.75] text-zinc-300 sm:text-lg">
          {project.description}
        </p>

        <div className="mt-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-400">
            {project.highlightsLabel}
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 font-sans text-sm text-zinc-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-zinc-300"
              >
                {tool}
              </span>
            ))}
          </div>

          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF4D00] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#080808] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-white"
            >
              {project.buttonLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              {project.linkPendingNote}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
