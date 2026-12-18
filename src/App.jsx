import { useCallback, useEffect, useRef, useState } from 'react';
import AboutSection from './components/AboutSection';
import CircularMenu from './components/CircularMenu';
import ContactModal from './components/ContactModal';
import ContactSection from './components/ContactSection';
import CredentialsModal from './components/CredentialsModal';
import CustomCursor from './components/CustomCursor';
import FilmGrain from './components/FilmGrain';
import FixedHeader from './components/FixedHeader';
import HeroSection from './components/HeroSection';
import MeshBlobs from './components/MeshBlobs';
import PageLoader from './components/PageLoader';
import ProjectModal from './components/ProjectModal';
import SectionIndicator from './components/SectionIndicator';
import WorkSection from './components/WorkSection';

const TOTAL_SECTIONS = 4;

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isCredentialsOpen, setIsCredentialsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const sectionRefs = useRef([]);
  const transitionLockRef = useRef(false);
  const touchStartYRef = useRef(null);

  const hasOverlayOpen =
    !isLoaded ||
    isMenuOpen ||
    Boolean(selectedProject) ||
    isCredentialsOpen ||
    isContactOpen;

  const goToSection = useCallback((nextIndex) => {
    const clamped = Math.max(0, Math.min(TOTAL_SECTIONS - 1, nextIndex));
    setActiveSection((prev) => {
      if (prev === clamped) return prev;
      transitionLockRef.current = true;
      window.setTimeout(() => {
        transitionLockRef.current = false;
      }, 720);

      const targetEl = sectionRefs.current[clamped];
      const scrollable = targetEl?.querySelector('[data-scrollable-section="true"]');
      if (scrollable) {
        scrollable.scrollTop = 0;
      }
      return clamped;
    });
  }, []);

  const stepSection = useCallback(
    (delta) => {
      if (transitionLockRef.current || hasOverlayOpen) return;
      goToSection(activeSection + delta);
    },
    [activeSection, goToSection, hasOverlayOpen]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isMenuOpen) setIsMenuOpen(false);
        return;
      }

      if (hasOverlayOpen) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepSection(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepSection(-1);
      } else if (e.key >= '1' && e.key <= '4') {
        goToSection(Number(e.key) - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasOverlayOpen, isMenuOpen, stepSection, goToSection]);

  // Wheel navigation respecting internal section scrolling
  useEffect(() => {
    const handleWheel = (e) => {
      if (hasOverlayOpen || transitionLockRef.current) return;
      if (Math.abs(e.deltaY) < 16) return;

      const currentSectionEl = sectionRefs.current[activeSection];
      const scrollable = currentSectionEl?.querySelector(
        '[data-scrollable-section="true"], .overflow-y-auto'
      );

      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 4) {
        const atTop = scrollable.scrollTop <= 2;
        const atBottom =
          scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;

        if (e.deltaY > 0 && !atBottom) return;
        if (e.deltaY < 0 && !atTop) return;
      }

      stepSection(e.deltaY > 0 ? 1 : -1);
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [activeSection, hasOverlayOpen, stepSection]);

  // Touch swipe navigation
  useEffect(() => {
    const handleTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      if (touchStartYRef.current === null || hasOverlayOpen || transitionLockRef.current) {
        touchStartYRef.current = null;
        return;
      }
      const deltaY = touchStartYRef.current - e.changedTouches[0].clientY;
      touchStartYRef.current = null;
      if (Math.abs(deltaY) < 55) return;

      const currentSectionEl = sectionRefs.current[activeSection];
      const scrollable = currentSectionEl?.querySelector(
        '[data-scrollable-section="true"], .overflow-y-auto'
      );

      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 4) {
        const atTop = scrollable.scrollTop <= 2;
        const atBottom =
          scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;
        if (deltaY > 0 && !atBottom) return;
        if (deltaY < 0 && !atTop) return;
      }

      stepSection(deltaY > 0 ? 1 : -1);
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [activeSection, hasOverlayOpen, stepSection]);

  const sections = [
    {
      id: 'hero',
      label: 'Hero',
      node: (
        <HeroSection
          onExploreWork={() => goToSection(2)}
          onOpenCredentials={() => setIsCredentialsOpen(true)}
        />
      ),
    },
    {
      id: 'about',
      label: 'About',
      node: <AboutSection onOpenCredentials={() => setIsCredentialsOpen(true)} />,
    },
    {
      id: 'work',
      label: 'Work',
      node: <WorkSection onSelectProject={setSelectedProject} />,
    },
    {
      id: 'contact',
      label: 'Contact',
      node: <ContactSection onOpenContactModal={() => setIsContactOpen(true)} />,
    },
  ];

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#080808] text-white">
      {/* Ambient magnetic mesh blobs */}
      <MeshBlobs />

      {/* Fixed SVG turbulence film grain overlay */}
      <FilmGrain />

      {/* Custom 12px circular cursor scaling 6x with mix-blend-difference */}
      <CustomCursor />

      {/* Page loader overlay */}
      {!isLoaded ? <PageLoader onComplete={() => setIsLoaded(true)} /> : null}

      {/* Fixed top bar */}
      <FixedHeader
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
        onGoHome={() => {
          setIsMenuOpen(false);
          goToSection(0);
        }}
      />

      {/* Full-screen circular navigation overlay */}
      <CircularMenu
        isOpen={isMenuOpen}
        activeSection={activeSection}
        onSelectSection={goToSection}
        onClose={() => setIsMenuOpen(false)}
      />

      {/* Fixed-height section stage with scale/fade transitions */}
      <main aria-label="Portfolio sections" className="relative z-10 h-full w-full">
        {sections.map((section, idx) => {
          const isActive = activeSection === idx;
          const isPast = idx < activeSection;
          const transformClass = isActive
            ? 'scale-100 opacity-100 pointer-events-auto z-20'
            : isPast
              ? 'scale-95 opacity-0 pointer-events-none z-10'
              : 'scale-105 opacity-0 pointer-events-none z-10';

          return (
            <section
              key={section.id}
              ref={(el) => {
                sectionRefs.current[idx] = el;
              }}
              aria-hidden={!isActive}
              aria-label={section.label}
              className={`fixed inset-0 h-dvh w-full transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${transformClass}`}
            >
              {section.node}
            </section>
          );
        })}
      </main>

      {/* Bottom-left section indicator + bottom-right step controls */}
      <SectionIndicator
        currentIndex={activeSection}
        totalSections={TOTAL_SECTIONS}
        onPrev={() => stepSection(-1)}
        onNext={() => stepSection(1)}
      />

      {/* Case Study, Credentials & Contact Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CredentialsModal
        isOpen={isCredentialsOpen}
        onClose={() => setIsCredentialsOpen(false)}
      />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
