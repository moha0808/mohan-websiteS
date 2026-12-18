import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function MeshBlobs() {
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const blob3Ref = useRef(null);

  useEffect(() => {
    const blobs = [
      { el: blob1Ref.current, mult: 0.5 },
      { el: blob2Ref.current, mult: 1.0 },
      { el: blob3Ref.current, mult: 1.5 },
    ].filter((b) => Boolean(b.el));

    if (blobs.length === 0) return;

    const handleMouseMove = (e) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 40;
      const dy = (e.clientY / window.innerHeight - 0.5) * 40;

      blobs.forEach(({ el, mult }) => {
        gsap.to(el, {
          x: dx * mult,
          y: dy * mult,
          duration: 1.2,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080808]"
    >
      {/* Subtle ambient depth stage so soft-light blobs create rich atmospheric glow on #080808 */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 22% 24%, rgba(255, 77, 0, 0.14), transparent 46%), radial-gradient(circle at 78% 72%, rgba(178, 34, 34, 0.16), transparent 50%), radial-gradient(circle at 52% 48%, rgba(255, 140, 0, 0.08), transparent 58%)',
        }}
      />

      {/* Blob 1 — #FF4D00, 0.5x parallax */}
      <div
        ref={blob1Ref}
        className="absolute -left-[8vw] -top-[10vh] h-[44vw] w-[44vw] min-h-[340px] min-w-[340px]"
      >
        <div
          className="animate-mesh-float-1 h-full w-full rounded-full opacity-[0.28]"
          style={{
            backgroundColor: '#FF4D00',
            filter: 'blur(100px)',
            mixBlendMode: 'soft-light',
          }}
        />
      </div>

      {/* Blob 2 — #B22222, 1.0x parallax */}
      <div
        ref={blob2Ref}
        className="absolute -bottom-[14vh] -right-[6vw] h-[48vw] w-[48vw] min-h-[360px] min-w-[360px]"
      >
        <div
          className="animate-mesh-float-2 h-full w-full rounded-full opacity-[0.30]"
          style={{
            backgroundColor: '#B22222',
            filter: 'blur(100px)',
            mixBlendMode: 'soft-light',
          }}
        />
      </div>

      {/* Blob 3 — #FF8C00, 1.5x parallax */}
      <div
        ref={blob3Ref}
        className="absolute left-[34vw] top-[26vh] h-[36vw] w-[36vw] min-h-[280px] min-w-[280px]"
      >
        <div
          className="animate-mesh-float-3 h-full w-full rounded-full opacity-[0.24]"
          style={{
            backgroundColor: '#FF8C00',
            filter: 'blur(100px)',
            mixBlendMode: 'soft-light',
          }}
        />
      </div>
    </div>
  );
}
