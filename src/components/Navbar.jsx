import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { PERSONAL_INFO, SITE_CONFIG } from '../data/portfolioData';

export function Navbar({ activeSection, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-800/90 shadow-lg shadow-slate-950/30'
          : 'bg-[#0F172A]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#38BDF8] focus:px-3 py-1.5 focus:text-sm focus:font-semibold focus:text-[#0F172A]"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-18"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 rounded-lg py-1 pr-2 focus-visible:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E293B] border border-[#38BDF8]/30 text-sm font-bold tracking-tight text-[#F8FAFC] group-hover:border-[#38BDF8] transition-colors">
            <span className="text-[#F8FAFC]">R</span>
            <span className="text-[#38BDF8]">Y</span>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm sm:text-base font-bold text-[#F8FAFC] tracking-tight">
              {PERSONAL_INFO.name}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-[#94A3B8]">
              {PERSONAL_INFO.designation}
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {SITE_CONFIG.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#38BDF8] bg-[#1E293B]/80'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B]/45'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[#38BDF8]"
                  />
                ) : null}
              </a>
            );
          })}
        </div>

        {/* Desktop Resume Action */}
        <div className="hidden lg:flex items-center">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#1E293B]/70 px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>View Resume</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-700/80 bg-[#1E293B]/80 p-2 text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-slate-800 bg-[#0F172A]/98 backdrop-blur-lg"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-1">
              {SITE_CONFIG.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1E293B] text-[#38BDF8] border border-[#38BDF8]/25'
                        : 'text-[#94A3B8] hover:bg-[#1E293B]/60 hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                    ) : null}
                  </a>
                );
              })}

              <div className="pt-3 mt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#1E293B] px-3 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-colors cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>View Resume</span>
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
