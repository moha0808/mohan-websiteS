import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function FixedHeader({ isMenuOpen, onToggleMenu, onGoHome }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex items-center justify-between p-8 md:px-12 md:py-10">
      <button
        type="button"
        onClick={onGoHome}
        aria-label={`${portfolioData.personal.fullName} — return to Hero`}
        className="pointer-events-auto font-display text-2xl font-black tracking-tight text-white transition-colors duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-[#FF4D00] focus-visible:outline-none"
      >
        MS<span className="text-[#FF4D00]">.</span>
      </button>

      <button
        type="button"
        onClick={onToggleMenu}
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="group pointer-events-auto inline-flex items-center gap-4 focus-visible:outline-none"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.5em] text-zinc-300 transition-colors duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-white">
          {isMenuOpen ? 'CLOSE' : 'MENU'}
        </span>
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isMenuOpen
              ? 'border-[#FF4D00] bg-[#FF4D00] text-[#080808]'
              : 'border-white/10 bg-white/10 text-white group-hover:border-[#FF4D00] group-hover:bg-[#FF4D00] group-hover:text-[#080808]'
          }`}
        >
          {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </span>
      </button>
    </header>
  );
}
