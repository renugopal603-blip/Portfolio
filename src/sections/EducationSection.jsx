import { Award, GraduationCap } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { EDUCATION } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 border-b border-slate-800/70 bg-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          description="Strong analytical and scientific foundation built through postgraduate and undergraduate physics studies."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.06}>
              <article className="glass-panel glass-panel-hover h-full rounded-2xl p-6 flex flex-col justify-between gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1E293B] border border-[#38BDF8]/25 text-[#38BDF8]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF77]">
                        {edu.level}
                      </span>
                      <h3 className="mt-0.5 text-lg font-bold text-[#F8FAFC]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-[#94A3B8]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-sm">
                  <span className="text-[#94A3B8]">
                    Graduation Year:{' '}
                    <strong className="font-semibold text-[#F8FAFC]">{edu.year}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#38BDF8]/25 bg-[#1E293B]/80 px-3 py-1 text-xs font-semibold text-[#38BDF8]">
                    <Award className="h-3.5 w-3.5 text-[#D4AF77]" aria-hidden="true" />
                    <span>Score: {edu.score}</span>
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
