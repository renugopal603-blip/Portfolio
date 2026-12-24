import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  MapPin,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);
  const showPhoto = Boolean(PERSONAL_INFO.profileImage) && !imageFailed;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#0F172A]"
    >
      {/* Subtle ambient backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#38BDF8]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#D4AF77]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-10 xl:py-16 2xl:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 xl:gap-12 items-center">
          {/* Left Column: Primary Identity & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-4 sm:space-y-5 xl:space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-700/80 bg-[#1E293B]/80 px-3.5 py-1.5 text-xs font-medium text-[#94A3B8]">
              <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              <span>Junior Full-Stack Developer</span>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <span className="text-[#D4AF77]">Forge India Connect Pvt. Ltd.</span>
            </div>

            <div className="space-y-2 xl:space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-[#F8FAFC] leading-[1.08]">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-lg sm:text-2xl font-semibold text-[#38BDF8] tracking-tight">
                {PERSONAL_INFO.designation}
              </p>
            </div>

            <p className="max-w-2xl text-sm sm:text-base xl:text-lg text-[#94A3B8] leading-relaxed">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold text-[#0F172A] hover:bg-[#7DD3FC] transition-colors shadow-lg shadow-[#38BDF8]/15 cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-transparent px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#38BDF8]/60 hover:text-[#38BDF8] transition-colors cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Links & Location Meta */}
            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-slate-800/80">
              <div className="flex items-center gap-2.5">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#1E293B]/70 text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#1E293B]/70 text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#94A3B8]">
                <MapPin className="h-4 w-4 text-[#D4AF77] shrink-0" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Executive Profile Card / Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-[360px] xl:max-w-[410px] 2xl:max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-[#38BDF8]/30 via-slate-700/20 to-[#D4AF77]/30 blur-sm"
              />
              <div className="relative glass-panel rounded-2xl p-3 sm:p-4">
                {showPhoto ? (
                  <div className="relative overflow-hidden rounded-xl border border-slate-700/80 aspect-[4/4.2] bg-[#0F172A] shadow-inner">
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt={`${PERSONAL_INFO.name} - ${PERSONAL_INFO.designation}`}
                      loading="eager"
                      onError={() => setImageFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="relative overflow-hidden rounded-xl border border-slate-700/80 bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#1E293B] p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[260px]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-grid-pattern opacity-40"
                    />
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-[#38BDF8]/40 bg-[#0F172A]/90 shadow-inner">
                      <span className="font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
                        R<span className="text-[#38BDF8]">Y</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-[#0F172A] bg-[#D4AF77]"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
