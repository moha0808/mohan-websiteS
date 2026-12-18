import { ArrowDown, ArrowUp } from 'lucide-react';

export default function SectionIndicator({ currentIndex, totalSections, onPrev, onNext }) {
  const currentNum = String(currentIndex + 1).padStart(2, '0');
  const totalNum = String(totalSections).padStart(2, '0');

  return (
    <>
      {/* Fixed bottom-left progress indicator */}
      <div
        aria-label={`Section ${currentNum} of ${totalNum}`}
        className="pointer-events-none fixed bottom-8 left-8 z-40 flex items-center gap-3 md:bottom-10 md:left-12"
      >
        <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF4D00]">
          {currentNum}
        </span>
        <span className="h-px w-12 bg-zinc-800" aria-hidden="true" />
        <span className="font-mono text-xs tracking-[0.2em] text-zinc-600">{totalNum}</span>
      </div>

      {/* Fixed bottom-right compact section step controls */}
      <div className="fixed bottom-7 right-8 z-40 flex items-center gap-2 md:bottom-9 md:right-12">
        <span className="mr-2 hidden font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-600 sm:inline">
          SCROLL / ARROWS
        </span>
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          aria-label="Previous section"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-[#080808] disabled:pointer-events-none disabled:opacity-25"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={currentIndex === totalSections - 1}
          aria-label="Next section"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-[#080808] disabled:pointer-events-none disabled:opacity-25"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </>
  );
}
