import { useEffect, useState } from 'react';
import {
  Building,
  Dumbbell,
  Layers,
  Sparkles,
  Sprout,
} from 'lucide-react';

const PROJECT_ICON_MAP = {
  'ai-gym-management-saas': Dumbbell,
  'ai-startup-development-platform': Sparkles,
  'ai-smart-agriculture-platform': Sprout,
  'ai-interior-design-platform': Building,
};

/**
 * Displays an auto-scrolling multi-screen preview when multiple screenshots exist,
 * a single screenshot when thumbnail is set, or a clean architectural preview fallback.
 */
export function ProjectPreviewVisual({ project }) {
  const [imgError, setImgError] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const screenshots = project.screenshots || [];
  const hasCarousel = screenshots.length > 1 && !imgError;
  const Icon = PROJECT_ICON_MAP[project.id] || Layers;

  useEffect(() => {
    if (!hasCarousel || isHovered) return undefined;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % screenshots.length);
    }, 2600);

    return () => clearInterval(timer);
  }, [hasCarousel, isHovered, screenshots.length]);

  if (hasCarousel) {
    const currentScreen = screenshots[activeSlide] || screenshots[0];

    return (
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-700/80 bg-[#0F172A]"
      >
        {/* Sliding Track */}
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {screenshots.map((shot, idx) => {
            const isSquare = shot.width && shot.height && shot.width === shot.height;
            return (
              <div
                key={shot.id || idx}
                className="h-full w-full shrink-0 bg-[#070E1D]"
              >
                <img
                  src={shot.src}
                  alt={shot.alt || `${project.title} screen ${idx + 1}`}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  onError={() => setImgError(true)}
                  className={`h-full w-full ${
                    isSquare ? 'object-contain' : 'object-cover'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom Caption & Slide Counter */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/45 to-transparent" />
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2">
          <span className="truncate rounded-md border border-slate-700/80 bg-[#0F172A]/85 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC]">
            {currentScreen.title || `${project.title}`}
          </span>
          <span className="shrink-0 rounded-md border border-[#38BDF8]/35 bg-[#0F172A]/90 backdrop-blur-sm px-2 py-1 font-mono-code text-[11px] font-semibold text-[#38BDF8]">
            {String(activeSlide + 1).padStart(2, '0')} /{' '}
            {String(screenshots.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    );
  }

  if (project.thumbnail && !imgError) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-700/80 bg-[#0F172A]">
        <img
          src={project.thumbnail}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-700/80 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] p-4 flex flex-col justify-between">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-45" />

      {/* Top Mini Window Bar */}
      <div className="relative flex items-center justify-between border-b border-slate-700/60 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-slate-600" />
        </div>
        <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#94A3B8]">
          Architecture Overview
        </span>
      </div>

      {/* Role / Module Schematic */}
      <div className="relative my-auto py-2 flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#0F172A]/90 text-[#38BDF8]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold uppercase tracking-wider text-[#D4AF77]">
            {project.category}
          </p>
          <p className="truncate text-sm font-bold text-[#F8FAFC] mt-0.5">
            {project.title}
          </p>
        </div>
      </div>

      {/* Bottom Role Chips */}
      <div className="relative flex flex-wrap gap-1.5">
        {project.caseStudy.userRoles.map((item) => (
          <span
            key={item.role}
            className="rounded-md border border-slate-700/80 bg-[#0F172A]/90 px-2 py-0.5 text-[11px] font-medium text-[#94A3B8]"
          >
            {item.role}
          </span>
        ))}
      </div>
    </div>
  );
}
