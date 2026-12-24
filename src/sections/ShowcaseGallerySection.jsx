import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import {
  AI_AGRI_SHOWCASE_SCREENS,
  AI_INTERIOR_SHOWCASE_SCREENS,
  AI_STARTUP_SHOWCASE_SCREENS,
  GYMORA_SHOWCASE_SCREENS,
} from '../data/showcaseData';
import { useScrollLock } from '../hooks/useScrollLock';

const GALLERY_COLLECTIONS = [
  {
    id: 'all',
    label: 'All Screens',
    screens: [
      ...GYMORA_SHOWCASE_SCREENS.map((s) => ({ ...s, projectLabel: 'AI Gym SaaS' })),
      ...AI_STARTUP_SHOWCASE_SCREENS.map((s) => ({ ...s, projectLabel: 'AI Startup' })),
      ...AI_AGRI_SHOWCASE_SCREENS.map((s) => ({ ...s, projectLabel: 'AI Smart Agri' })),
      ...AI_INTERIOR_SHOWCASE_SCREENS.map((s) => ({ ...s, projectLabel: 'AI Interior' })),
    ],
  },
  {
    id: 'gym',
    label: 'AI Gym SaaS',
    screens: GYMORA_SHOWCASE_SCREENS.map((s) => ({ ...s, projectLabel: 'AI Gym SaaS' })),
  },
  {
    id: 'startup',
    label: 'AI Startup Platform',
    screens: AI_STARTUP_SHOWCASE_SCREENS.map((s) => ({ ...s, projectLabel: 'AI Startup' })),
  },
  {
    id: 'agri',
    label: 'AI Smart Agriculture',
    screens: AI_AGRI_SHOWCASE_SCREENS.map((s) => ({ ...s, projectLabel: 'AI Smart Agri' })),
  },
  {
    id: 'interior',
    label: 'AI Interior Design',
    screens: AI_INTERIOR_SHOWCASE_SCREENS.map((s) => ({ ...s, projectLabel: 'AI Interior' })),
  },
];

export function ShowcaseGallerySection() {
  const trackRef = useRef(null);
  const floatPosRef = useRef(0);
  const resumeTimerRef = useRef(null);

  const [selectedCollectionId, setSelectedCollectionId] = useState('all');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useScrollLock(lightboxIndex !== null);

  const screens = useMemo(() => {
    const found = GALLERY_COLLECTIONS.find((c) => c.id === selectedCollectionId);
    return found ? found.screens : GALLERY_COLLECTIONS[0].screens;
  }, [selectedCollectionId]);

  const handleCollectionChange = (collectionId) => {
    setSelectedCollectionId(collectionId);
    setActiveIndex(0);
    setLightboxIndex(null);
    floatPosRef.current = 0;
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  };

  // Smooth continuous auto-scroll loop across the duplicated track
  useEffect(() => {
    const container = trackRef.current;
    if (!container || !isPlaying || isHovered || lightboxIndex !== null) {
      return undefined;
    }

    floatPosRef.current = container.scrollLeft;
    let rafId;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const halfWidth = container.scrollWidth / 2;
      if (halfWidth > 0) {
        floatPosRef.current += dt * 0.065; // ~65px per second
        if (floatPosRef.current >= halfWidth) {
          floatPosRef.current -= halfWidth;
        }
        container.scrollLeft = floatPosRef.current;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isHovered, lightboxIndex, screens.length]);

  // Track active slide index while auto-scrolling or manually scrolling
  useEffect(() => {
    const container = trackRef.current;
    if (!container) return undefined;

    const updateActive = () => {
      const halfWidth = container.scrollWidth / 2;
      if (halfWidth <= 0) return;
      const normalized = container.scrollLeft % halfWidth;
      const cardSpan = halfWidth / screens.length;
      const index = Math.round(normalized / cardSpan) % screens.length;
      setActiveIndex(index);
    };

    container.addEventListener('scroll', updateActive, { passive: true });
    return () => container.removeEventListener('scroll', updateActive);
  }, [screens.length]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % screens.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + screens.length) % screens.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, screens.length]);

  const jumpToScreen = (index) => {
    const container = trackRef.current;
    if (!container) return;

    const halfWidth = container.scrollWidth / 2;
    const cardSpan = halfWidth / screens.length;
    const targetLeft = index * cardSpan;

    setIsHovered(true);
    floatPosRef.current = targetLeft;
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setActiveIndex(index);

    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setIsHovered(false), 2200);
  };

  const duplicatedScreens = [...screens, ...screens];
  const currentLightboxScreen = lightboxIndex !== null ? screens[lightboxIndex] : null;

  return (
    <section
      id="showcase"
      className="py-20 sm:py-24 border-b border-slate-800/70 bg-[#0F172A] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div className="[&>div]:mb-0">
            <SectionHeader
              eyebrow="Application Showcase"
              title="Project Interface & Visual Gallery"
              description="Auto-scrolling showcase of multi-role UI dashboards and AI visuals across all four full-stack projects. Hover or click any screen to inspect."
            />
          </div>

          {/* Playback Controls */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="rounded-lg border border-slate-800 bg-[#1E293B]/70 px-3 py-2 font-mono-code text-xs text-[#94A3B8]">
              Screen{' '}
              <strong className="text-[#F8FAFC]">
                {String(activeIndex + 1).padStart(2, '0')}
              </strong>{' '}
              / {String(screens.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause auto-scroll' : 'Resume auto-scroll'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#1E293B]/80 px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Auto-Scroll</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Collection Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {GALLERY_COLLECTIONS.map((collection) => {
            const isSelected = selectedCollectionId === collection.id;
            return (
              <button
                key={collection.id}
                type="button"
                onClick={() => handleCollectionChange(collection.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#38BDF8] text-[#0F172A]'
                    : 'border border-slate-700/80 bg-[#1E293B]/70 text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-[#F8FAFC]'
                }`}
              >
                <span>{collection.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono-code text-[11px] ${
                    isSelected
                      ? 'bg-[#0F172A]/15 text-[#0F172A]'
                      : 'bg-[#0F172A]/80 text-[#38BDF8]'
                  }`}
                >
                  {collection.screens.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Width Auto-Scrolling Carousel Container */}
      <div
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => {
          if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
          resumeTimerRef.current = setTimeout(() => setIsHovered(false), 1800);
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0F172A] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0F172A] to-transparent"
        />

        <div
          ref={trackRef}
          role="region"
          aria-label="Auto-scrolling project screenshots gallery"
          style={{ scrollBehavior: 'auto' }}
          className="flex gap-5 overflow-x-auto px-4 sm:px-6 lg:px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {duplicatedScreens.map((screen, idx) => {
            const realIndex = idx % screens.length;
            const isDuplicate = idx >= screens.length;
            const isSquare = screen.width && screen.height && screen.width === screen.height;

            return (
              <article
                key={`${selectedCollectionId}-${screen.id}-${idx}`}
                aria-hidden={isDuplicate ? 'true' : undefined}
                className="group glass-panel glass-panel-hover shrink-0 w-[84vw] max-w-[330px] sm:w-[380px] sm:max-w-none lg:w-[410px] xl:w-[440px] rounded-2xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  tabIndex={isDuplicate ? -1 : 0}
                  onClick={() => setLightboxIndex(realIndex)}
                  aria-label={`Inspect ${screen.title}`}
                  className="relative aspect-[16/9] w-full overflow-hidden bg-[#070E1D] text-left cursor-pointer focus-visible:outline-none"
                >
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    width={screen.width}
                    height={screen.height}
                    loading={realIndex < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      isSquare ? 'object-contain' : 'object-cover'
                    }`}
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-md border border-slate-700/80 bg-[#0F172A]/85 backdrop-blur-sm px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F8FAFC]">
                    {screen.projectLabel}
                  </span>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-3">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600/80 bg-[#0F172A]/90 px-2.5 py-1 text-[11px] font-semibold text-[#F8FAFC]">
                      <Maximize2 className="h-3 w-3 text-[#38BDF8]" aria-hidden="true" />
                      <span>Expand</span>
                    </span>
                  </div>
                </button>

                <div className="p-4 sm:p-5 flex items-center justify-between gap-3 border-t border-slate-800/80">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-[11px] font-semibold text-[#38BDF8]">
                        {String(realIndex + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#D4AF77]">
                        {screen.role}
                      </span>
                    </div>
                    <h3 className="mt-1 truncate text-sm sm:text-base font-semibold text-[#F8FAFC]">
                      {screen.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    tabIndex={isDuplicate ? -1 : 0}
                    onClick={() => setLightboxIndex(realIndex)}
                    aria-label={`View full size ${screen.title}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0F172A]/80 text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Quick Jump Progress Pills */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {screens.map((screen, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => jumpToScreen(index)}
                aria-label={`Jump to ${screen.title}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  isActive
                    ? 'w-8 bg-[#38BDF8]'
                    : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentLightboxScreen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-screen-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-sm p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-2xl border border-slate-700/80 bg-[#0F172A] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 sm:px-6 py-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono-code font-semibold text-[#38BDF8]">
                      {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                      {String(screens.length).padStart(2, '0')}
                    </span>
                    <span className="text-slate-600" aria-hidden="true">•</span>
                    <span className="font-semibold uppercase tracking-wider text-[#D4AF77]">
                      {currentLightboxScreen.projectLabel} — {currentLightboxScreen.role}
                    </span>
                  </div>
                  <h3
                    id="lightbox-screen-title"
                    className="mt-0.5 truncate text-base sm:text-lg font-bold text-[#F8FAFC]"
                  >
                    {currentLightboxScreen.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close screenshot preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-[#070E1D] p-2 sm:p-4">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-800">
                  <img
                    src={currentLightboxScreen.src}
                    alt={currentLightboxScreen.alt}
                    className="h-full w-full object-contain bg-[#0F172A]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-slate-800 px-4 sm:px-6 py-3.5">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + screens.length) % screens.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#1E293B] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % screens.length)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8] px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#7DD3FC] transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
