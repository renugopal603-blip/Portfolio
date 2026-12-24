import { Compass, Cpu, Globe2, Layers } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolioData';

const HIGHLIGHT_ICONS = [Layers, Cpu, Compass];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-slate-800/70 bg-[#0F172A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Reliable End-to-End Web Applications"
          description="Combining full-stack JavaScript development with structured analytical problem-solving."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative & Factual Stats */}
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-base text-[#94A3B8] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 mt-4 border-t border-slate-800 flex flex-wrap gap-6 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-[#94A3B8]">
                  <Globe2 className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#F8FAFC]">Languages:</strong>{' '}
                    {PERSONAL_INFO.languages.join(', ')}
                  </span>
                </div>
                <div className="text-[#94A3B8]">
                  <strong className="font-semibold text-[#F8FAFC]">Interests:</strong>{' '}
                  {PERSONAL_INFO.interests.join(', ')}
                </div>
              </div>
            </div>

            {/* Verified Resume Statistics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {ABOUT_CONTENT.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel rounded-xl p-4 text-center sm:text-left"
                >
                  <p className="font-display text-2xl font-bold text-[#F8FAFC]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#94A3B8] leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Engineering Pillars */}
          <div className="lg:col-span-5 space-y-4">
            {ABOUT_CONTENT.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E293B] border border-[#38BDF8]/25 text-[#38BDF8]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-[#F8FAFC]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#94A3B8] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
