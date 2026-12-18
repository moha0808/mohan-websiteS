import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function PageLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    let timerId;
    const counter = { val: 0 };

    const tween = gsap.to(counter, {
      val: 100,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        setProgress(Math.round(counter.val));
      },
      onComplete: () => {
        setIsLeaving(true);
        timerId = window.setTimeout(() => {
          onCompleteRef.current?.();
        }, 650);
      },
    });

    return () => {
      tween.kill();
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  const formattedProgress = String(progress).padStart(2, '0');
  const statusMessage =
    progress < 40
      ? 'INITIALIZING EXPERIENCE'
      : progress < 85
        ? 'LOADING PORTFOLIO ARCHIVE'
        : 'SYSTEM READY';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        isLeaving ? 'pointer-events-none scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center justify-center">
        {/* 256px glowing pulsing orb behind the numbers */}
        <div
          aria-hidden="true"
          className="animate-loader-orb pointer-events-none absolute h-64 w-64 rounded-full opacity-75"
          style={{
            background: 'linear-gradient(135deg, #FF4D00 0%, #B22222 100%)',
            filter: 'blur(52px)',
          }}
        />

        <div className="relative z-10 flex items-baseline gap-1 font-display text-[20vw] font-black leading-none tracking-tighter text-white sm:text-[13vw] md:text-[10vw]">
          <span>{formattedProgress}</span>
          <span className="text-[0.35em] text-[#FF4D00]">%</span>
        </div>

        <p className="relative z-10 mt-6 font-mono text-[10px] uppercase tracking-[0.5em] text-zinc-400 sm:text-xs">
          {statusMessage}
        </p>
      </div>
    </div>
  );
}
