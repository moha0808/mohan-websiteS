import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, [data-cursor="interactive"]';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const visibleRef = useRef(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer || !cursorRef.current) return undefined;

    const el = cursorRef.current;
    gsap.set(el, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' });

    const handleMove = (e) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target;
      const interactive = target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));
      setIsHovering(interactive);
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    const handleEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[120] hidden h-3 w-3 rounded-full transition-[transform,background-color,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] md:block ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        transform: `scale(${isHovering ? 6 : 1})`,
        backgroundColor: isHovering ? '#FFFFFF' : '#FF4D00',
        mixBlendMode: isHovering ? 'difference' : 'normal',
      }}
    />
  );
}
