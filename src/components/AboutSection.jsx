import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AboutSection({ onOpenCredentials }) {
  const { about, personal, education } = portfolioData;

  return (
    <div className="no-scrollbar mx-auto flex h-full w-full max-w-7xl items-center overflow-y-auto px-6 pb-20 pt-24 sm:px-8 md:px-12 md:pb-24 md:pt-28">
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left side: Display heading, Satoshi bio, 3 stats */}
        <div className="lg:col-span-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-[#FF4D00] sm:text-xs">
            {about.label}
          </p>

          <h2 className="mt-4 font-display text-[11vw] font-black leading-[0.9] tracking-[-0.03em] text-white sm:text-[7vw] lg:text-[4.8vw]">
            {about.headingPrefix}{' '}
            <span className="text-outline-white italic">{about.headingOutline}</span>
          </h2>

          <div className="mt-6 max-w-2xl space-y-4 font-sans text-base leading-[1.75] text-zinc-300 sm:text-lg md:text-[1.25rem]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Row of three stats */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/10 py-6 sm:gap-8">
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-400 sm:text-[10px] sm:tracking-[0.3em]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onOpenCredentials}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.3em] text-white backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-[#080808] sm:text-[11px]"
            >
              Experience, Stack &amp; Credentials
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>

            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              {education.degree.split('–')[0].trim()} · {education.cgpa} CGPA
            </span>
          </div>
        </div>

        {/* Right side: Aspect-ratio 4:5 portrait with 2rem rounded corners, grayscale -> color, #FF4D00 bottom-right glow */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]">
            {/* #FF4D00 glow behind bottom-right corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -right-6 h-52 w-52 rounded-full bg-[#FF4D00] opacity-55 blur-[72px]"
            />

            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950 shadow-2xl">
              <img
                src={personal.portrait}
                alt={`${personal.fullName} — ${personal.title}`}
                className="h-full w-full object-cover object-top grayscale transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03] group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FF4D00]">
                  {personal.timezone}
                </p>
                <p className="mt-1 font-display text-lg font-black text-white">
                  {personal.fullName}
                </p>
                <p className="font-sans text-xs text-zinc-300">
                  {personal.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
