import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function CircularMenu({ isOpen, activeSection, onSelectSection, onClose }) {
  const [hoveredItem, setHoveredItem] = useState(
    () => portfolioData.navigation[activeSection] || portfolioData.navigation[0]
  );

  const handleSelect = (index) => {
    onSelectSection(index);
    onClose();
  };

  return (
    <nav
      aria-label="Full screen navigation"
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#080808] px-6 pb-10 pt-28 md:px-12 md:pb-12 md:pt-32 ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      style={{
        clipPath: isOpen ? 'circle(150% at 95% 5%)' : 'circle(0% at 95% 5%)',
        transition: 'clip-path 0.85s cubic-bezier(0.23, 1, 0.32, 1)',
      }}
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Menu links */}
        <ul className="flex flex-col justify-center gap-2 lg:col-span-7">
          {portfolioData.navigation.map((item) => {
            const isActive = activeSection === item.index;
            return (
              <li key={item.number}>
                <button
                  type="button"
                  onMouseEnter={() => setHoveredItem(item)}
                  onFocus={() => setHoveredItem(item)}
                  onClick={() => handleSelect(item.index)}
                  className="group flex w-full items-baseline gap-4 text-left focus-visible:outline-none md:gap-6"
                >
                  <span className="font-mono text-xs tracking-[0.35em] text-[#FF4D00] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2">
                    {item.number}
                  </span>
                  <span
                    className={`font-display text-[13vw] font-black leading-[0.9] tracking-[-0.04em] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-[20px] sm:text-[9.5vw] md:text-[8vw] ${
                      isActive
                        ? 'text-[#FF4D00]'
                        : 'text-outline-interactive'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Adjacent 300x400px project preview image on hover */}
        <div className="hidden items-center justify-center lg:col-span-5 lg:flex">
          <div className="relative flex flex-col items-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-[#FF4D00]/20 blur-[70px]"
            />
            <div className="relative h-[400px] w-[300px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-zinc-950 shadow-2xl">
              {portfolioData.navigation.map((item) => {
                const isShown = hoveredItem?.index === item.index;
                return (
                  <img
                    key={item.number}
                    src={item.previewImage}
                    alt={`${item.label} preview`}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isShown ? 'scale-100 opacity-80' : 'scale-105 opacity-0'
                    } ${item.index === 1 ? 'object-top' : 'object-center'}`}
                  />
                );
              })}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#FF4D00]">
                  {hoveredItem?.number} // PREVIEW
                </p>
                <p className="mt-1 font-sans text-sm font-medium text-white">
                  {hoveredItem?.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay footer strip */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={portfolioData.personal.emailHref}
            className="font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-400 transition-colors hover:text-[#FF4D00]"
          >
            {portfolioData.personal.email}
          </a>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-600 md:inline">
            {portfolioData.personal.location}
          </span>
        </div>
        <div className="flex items-center gap-5">
          {portfolioData.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-400 transition-colors hover:text-[#FF4D00]"
            >
              {s.name}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
