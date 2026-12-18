import { useEffect, useState } from 'react';
import { Award, Briefcase, GraduationCap, Layers, MapPin, Sparkles, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const TABS = [
  { id: 'experience', label: 'EXPERIENCE & EDU' },
  { id: 'services', label: 'SERVICES & PROCESS' },
  { id: 'stack', label: 'STACK & MILESTONES' },
];

export default function CredentialsModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('experience');

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { experience, education, services, process, techStack, achievements, personal } =
    portfolioData;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="credentials-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="no-scrollbar relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-white/10 bg-[#0d0d0d] p-6 shadow-2xl sm:p-10"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-[#FF4D00]">
              CURRICULUM VITAE // {personal.fullName.toUpperCase()}
            </p>
            <h3
              id="credentials-modal-title"
              className="mt-2 font-display text-3xl font-black tracking-tight text-white sm:text-4xl"
            >
              Experience, Craft &amp; Credentials
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close credentials"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-[#080808]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                activeTab === tab.id
                  ? 'border-[#FF4D00] bg-[#FF4D00] font-semibold text-[#080808]'
                  : 'border-white/10 bg-white/[0.04] text-zinc-400 hover:border-white/30 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'experience' ? (
          <div className="mt-8 space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {experience.map((role) => (
                <article
                  key={role.company}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-[#FF4D00]">
                      {role.index}
                    </span>
                    {role.isCurrent ? (
                      <span className="rounded-full border border-[#FF4D00]/40 bg-[#FF4D00]/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#FF4D00]">
                        CURRENT
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] text-zinc-500">
                        {role.duration}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-3 font-display text-xl font-black text-white">
                    {role.position}
                  </h4>
                  <p className="mt-0.5 flex items-center gap-2 font-sans text-sm font-medium text-zinc-300">
                    <Briefcase className="h-3.5 w-3.5 text-[#FF4D00]" />
                    <span>{role.company}</span>
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                    <MapPin className="h-3 w-3" />
                    <span>
                      {role.location} · {role.duration}
                    </span>
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
                    {role.responsibilities.slice(0, 4).map((item) => (
                      <li key={item} className="font-sans text-xs leading-relaxed text-zinc-400">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Education Card */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#FF4D00]/15 text-[#FF4D00]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF4D00]">
                    {education.label} · {education.duration}
                  </p>
                  <h4 className="mt-1 font-display text-xl font-black text-white">
                    {education.degree}
                  </h4>
                  <p className="font-sans text-sm text-zinc-400">{education.institution}</p>
                </div>
              </div>
              <div className="shrink-0 rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-left sm:text-right">
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500">
                  {education.achievementLabel}
                </p>
                <p className="mt-0.5 font-display text-2xl font-black text-white">
                  {education.cgpa}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === 'services' ? (
          <div className="mt-8 space-y-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.number}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                >
                  <div>
                    <span className="font-mono text-xs tracking-[0.3em] text-[#FF4D00]">
                      {service.number}
                    </span>
                    <h4 className="mt-3 font-display text-xl font-black text-white">
                      {service.title}
                    </h4>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-zinc-400">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FF4D00]">
                HOW A PROJECT MOVES
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                {process.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <span className="font-mono text-[10px] text-[#FF4D00]">{step.step}</span>
                    <h5 className="mt-2 font-display text-base font-black text-white">
                      {step.title}
                    </h5>
                    <p className="mt-1 font-sans text-[11px] leading-snug text-zinc-400">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === 'stack' ? (
          <div className="mt-8 space-y-8">
            <div>
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.35em] text-[#FF4D00]">
                <Layers className="h-3.5 w-3.5" />
                TOOLS BEHIND THE WORKFLOW
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                {techStack.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-base font-black text-white">
                        {tool.name}
                      </h4>
                      <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[9px] text-zinc-400">
                        {tool.role}
                      </span>
                    </div>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-zinc-400">
                      {tool.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.35em] text-[#FF4D00]">
                <Award className="h-3.5 w-3.5" />
                CERTIFICATIONS &amp; MILESTONES
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {achievements.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500">
                        {item.category}
                      </p>
                      <p className="mt-1 font-sans text-xs font-medium leading-relaxed text-zinc-200">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
