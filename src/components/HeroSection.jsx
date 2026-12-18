import { ArrowRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function HeroSection({ onExploreWork, onOpenCredentials }) {
  const { hero, personal } = portfolioData;

  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-cols-12 grid-rows-[auto_1fr_auto] px-6 pb-20 pt-24 sm:px-8 md:px-12 md:pb-24 md:pt-28">
      {/* Top-left small mono tag in #FF4D00 */}
      <div className="col-span-12 flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#FF4D00] sm:text-xs sm:tracking-[0.5em]">
          {hero.tag}
        </p>
        <span className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-300 backdrop-blur-md sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
          {personal.availability}
        </span>
      </div>

      {/* Center-left massive 14vw Cabinet Grotesk text */}
      <div className="relative col-span-12 flex flex-col justify-center">
        {/* Large soft-light mesh blob behind the outline text for depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[6vw] top-1/2 h-[34vw] w-[52vw] min-h-[240px] min-w-[260px] -translate-y-1/2 rounded-full opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(255,77,0,0.9) 0%, rgba(255,140,0,0.55) 45%, rgba(178,34,34,0.2) 75%, transparent 100%)',
            filter: 'blur(90px)',
            mixBlendMode: 'soft-light',
          }}
        />

        <h1 className="relative z-10 select-none font-display text-[17vw] font-black uppercase leading-[0.84] tracking-[-0.04em] sm:text-[15vw] md:text-[14vw]">
          <span className="block text-white">{hero.lineOne}</span>
          <span className="text-outline-white mt-1 block italic">{hero.lineTwo}</span>
        </h1>
      </div>

      {/* Footer of Hero Section: 1.5rem Satoshi text max-width 28rem */}
      <div className="col-span-12 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-6 md:flex-row md:items-end">
        <p className="max-w-[28rem] font-sans text-lg leading-relaxed text-zinc-300 md:text-[1.5rem] md:leading-[1.45]">
          {hero.description}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onExploreWork}
            className="inline-flex items-center gap-3 rounded-full bg-[#FF4D00] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#080808] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-white"
          >
            Selected Work
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenCredentials}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-200 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#FF4D00] hover:text-[#FF4D00]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FF4D00]" />
            Profile &amp; CV
          </button>
        </div>
      </div>
    </div>
  );
}
