import { useState } from 'react';
import { Check, Copy, Github, Globe, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function BehanceGlyph({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 7h5.2a2.3 2.3 0 0 1 0 4.6H3V7Z" />
      <path d="M3 11.6h5.7a2.45 2.45 0 0 1 0 4.9H3v-4.9Z" />
      <path d="M14.5 9.5h4.5" />
      <path d="M13.5 14a3.5 3.5 0 1 1 6.7 1.3h-6.7" />
    </svg>
  );
}

const SOCIAL_ICON_MAP = {
  LinkedIn: Linkedin,
  Behance: BehanceGlyph,
  GitHub: Github,
};

export default function ContactSection({ onOpenContactModal }) {
  const { personal, socials } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-between px-6 pb-20 pt-28 text-center sm:px-8 md:px-12 md:pb-12 md:pt-32">
      <div />

      <div className="flex flex-col items-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-[#FF4D00] sm:text-xs">
          04 // LET&apos;S COLLABORATE · {personal.location}
        </p>

        {/* Hero-sized 'Let's Build' text with 1px outline that fills with #FF4D00 on hover */}
        <button
          type="button"
          onClick={onOpenContactModal}
          className="text-outline-interactive mt-5 select-none font-display text-[15vw] font-black leading-[0.88] tracking-[-0.04em] focus-visible:outline-none sm:text-[12vw] md:text-[10vw]"
        >
          Let&apos;s Build
        </button>

        {/* Direct contact quick strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[11px] tracking-[0.15em] text-zinc-200 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#FF4D00] hover:text-[#FF4D00]"
          >
            <Mail className="h-3.5 w-3.5 text-[#FF4D00]" />
            <span>{personal.email}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3 w-3 text-zinc-500" />
            )}
          </button>

          <a
            href={personal.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[11px] tracking-[0.15em] text-zinc-200 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#FF4D00] hover:text-[#FF4D00]"
          >
            <Phone className="h-3.5 w-3.5 text-[#FF4D00]" />
            <span>{personal.phone}</span>
          </a>
        </div>

        {/* Three 64px circular social icons with 10% white borders inverting to white bg / black icon on hover */}
        <div className="mt-10 flex items-center justify-center gap-5">
          {socials.map((social) => {
            const Icon = SOCIAL_ICON_MAP[social.name] || Globe;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.name} — ${social.handle}`}
                title={`${social.name} (${social.handle})`}
                className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-105 hover:border-white hover:bg-white hover:text-black"
              >
                <Icon className="h-6 w-6" />
              </a>
            );
          })}
        </div>
      </div>

      {/* Final footer line: 10px mono text with 0.3em letter spacing */}
      <footer className="w-full pt-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          © 2026 {personal.fullName.toUpperCase()} · {personal.location.toUpperCase()} · UI/UX · DATA · TRAINING
        </p>
      </footer>
    </div>
  );
}
