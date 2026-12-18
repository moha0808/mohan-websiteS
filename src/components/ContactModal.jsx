import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ContactModal({ isOpen, onClose }) {
  const { personal } = portfolioData;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${form.message.trim() || 'Hi Mohanasundar,'}\n\nReply-To: ${form.email.trim()}`
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ||
      form.message.trim().length < 10
    ) {
      setFeedback({
        type: 'error',
        text: 'Please provide your name, a valid email, and a message (10+ characters).',
      });
      return;
    }

    setFeedback({
      type: 'ready',
      text: 'Opening your default email app with your prefilled inquiry...',
    });
    window.location.href = mailtoUrl;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="no-scrollbar relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-white/10 bg-[#0d0d0d] p-6 shadow-2xl sm:p-10"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-[#FF4D00]">
              START A CONVERSATION // {personal.availability.toUpperCase()}
            </p>
            <h3
              id="contact-modal-title"
              className="mt-2 font-display text-3xl font-black tracking-tight text-white sm:text-4xl"
            >
              Let&apos;s Build Together
            </h3>
            <p className="mt-2 font-sans text-sm text-zinc-400">
              Tell me about your product design, Power BI analytics, or technical workshop inquiry.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-[#080808]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick direct contacts */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-[#FF4D00]"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#FF4D00]" />
              <span className="truncate font-mono text-xs text-zinc-200">{personal.email}</span>
            </span>
            {copied ? (
              <Check className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
            )}
          </button>

          <a
            href={personal.phoneHref}
            className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-xs text-zinc-200 transition-colors hover:border-[#FF4D00]"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#FF4D00]" />
            <span>{personal.phone}</span>
          </a>
        </div>

        {/* Inquiry Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Name or company"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4D00] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4D00] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400"
            >
              Project Brief
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Tell me about your UI/UX project, analytics dashboard, or training workshop..."
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4D00] focus:outline-none"
            />
          </div>

          {feedback ? (
            <p
              className={`rounded-2xl border px-4 py-3 font-sans text-xs ${
                feedback.type === 'error'
                  ? 'border-rose-500/40 bg-rose-500/10 text-rose-400'
                  : 'border-[#FF4D00]/40 bg-[#FF4D00]/10 text-[#FF4D00]'
              }`}
            >
              {feedback.text}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF4D00] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#080808] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-white"
            >
              <Send className="h-3.5 w-3.5" />
              Send Inquiry
            </button>

            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-200 transition-colors hover:border-white/30"
            >
              Open Email App
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
