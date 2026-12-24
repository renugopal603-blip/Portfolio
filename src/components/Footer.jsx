import {
  ArrowRight,
  ChevronRight,
  Heart,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO, SITE_CONFIG } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-800/80 bg-[#070E1D] text-[#F8FAFC]">
      {/* Subtle Top Wave Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 w-full h-20 opacity-30"
      >
        <path
          d="M0,48 C280,96 520,0 820,44 C1080,82 1280,24 1440,56 L1440,0 L0,0 Z"
          fill="url(#footerTopWave)"
        />
        <defs>
          <linearGradient id="footerTopWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="50%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle Decorative Right Chevron */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 260"
        fill="none"
        className="pointer-events-none hidden lg:block absolute right-0 top-10 h-64 w-44 opacity-[0.07]"
      >
        <path
          d="M40 20L150 130L40 240"
          stroke="#38BDF8"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        {/* Main 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-0 pb-12 border-b border-slate-800/80">
          {/* Column 1: Brand, Tagline & Socials */}
          <div className="sm:col-span-2 lg:col-span-5 lg:pr-8 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Scroll to top of main page"
              className="group inline-flex items-center gap-4 rounded-xl py-1 pr-2 transition-opacity hover:opacity-90 cursor-pointer"
            >
              {/* Stylized Geometric R Mark */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="h-10 w-10"
                  aria-hidden="true"
                >
                  <path
                    d="M8 34V6H22.5C28.2 6 32 9.4 32 14.5C32 18.4 29.7 21.3 25.8 22.3L33 34H25.8L19.4 23H14V34H8ZM14 18H21.8C24.5 18 26 16.7 26 14.5C26 12.3 24.5 11 21.8 11H14V18Z"
                    fill="url(#brandRGrad)"
                  />
                  <defs>
                    <linearGradient id="brandRGrad" x1="8" y1="6" x2="33" y2="34" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#38BDF8" />
                      <stop offset="1" stopColor="#0284C7" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="border-l border-slate-700/80 pl-4">
                <p className="font-display text-xl font-bold tracking-tight text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-sm font-medium text-[#94A3B8]">
                  {PERSONAL_INFO.designation}
                </p>
              </div>
            </a>

            <p className="max-w-xs text-sm text-[#94A3B8] leading-relaxed">
              Building modern and scalable web applications with a passion for clean engineering and continuous learning.
            </p>

            {/* Circular Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-[#1E293B]/60 text-[#F8FAFC] hover:border-[#38BDF8] hover:text-[#38BDF8] hover:bg-[#1E293B] transition-all"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-[#1E293B]/60 text-[#F8FAFC] hover:border-[#38BDF8] hover:text-[#38BDF8] hover:bg-[#1E293B] transition-all"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-[#1E293B]/60 text-[#F8FAFC] hover:border-[#38BDF8] hover:text-[#38BDF8] hover:bg-[#1E293B] transition-all"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 lg:border-l lg:border-slate-800/80 lg:px-8 space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-bold tracking-wide text-[#F8FAFC]">
              <span className="font-mono-code font-bold text-[#38BDF8]" aria-hidden="true">
                //
              </span>
              <span>Quick Links</span>
            </h3>
            <nav aria-label="Footer Quick Links">
              <ul className="space-y-2.5">
                {SITE_CONFIG.navigation.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="group inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-[#38BDF8] transition-colors"
                    >
                      <ChevronRight
                        className="h-3.5 w-3.5 text-slate-500 group-hover:text-[#38BDF8] group-hover:translate-x-0.5 transition-all"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Get In Touch */}
          <div className="lg:col-span-4 lg:border-l lg:border-slate-800/80 lg:pl-8 space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-bold tracking-wide text-[#F8FAFC]">
              <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>Get In Touch</span>
            </h3>

            <div className="space-y-3 text-xs xl:text-sm text-[#94A3B8]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#F8FAFC] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </div>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-[#38BDF8] transition-colors break-all"
              >
                <Mail className="h-4 w-4 text-[#F8FAFC] shrink-0" aria-hidden="true" />
                <span>{PERSONAL_INFO.email}</span>
              </a>

              <a
                href={`tel:+91${PERSONAL_INFO.phone}`}
                className="flex items-center gap-2.5 hover:text-[#38BDF8] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#F8FAFC] shrink-0" aria-hidden="true" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] px-6 py-2.5 text-sm font-semibold text-[#F8FAFC] shadow-lg shadow-[#0EA5E9]/25 hover:brightness-110 transition-all cursor-pointer"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Utilities Row */}
        <div className="pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            &copy; {CURRENT_YEAR} {PERSONAL_INFO.name}. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] border-l border-slate-800/80 pl-4">
            <span>Designed with</span>
            <Heart
              className="h-3.5 w-3.5 fill-[#38BDF8] text-[#38BDF8]"
              aria-hidden="true"
            />
            <span>for a better web</span>
          </p>
        </div>
      </div>

      {/* Bottom Glowing Cyan-Blue Wave */}
      <div aria-hidden="true" className="relative h-8 w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0,36 C260,8 520,48 840,26 C1120,6 1300,14 1440,24 L1440,60 L0,60 Z"
            fill="url(#footerBottomWave)"
            opacity="0.9"
          />
          <defs>
            <linearGradient id="footerBottomWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="45%" stopColor="#0F172A" />
              <stop offset="80%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </footer>
  );
}
