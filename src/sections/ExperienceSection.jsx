import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-b border-slate-800/70 bg-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Professional Experience"
          title="Work History & Full-Stack Contributions"
          description="Hands-on industry experience building responsive frontends, RESTful backend services, and database-driven web applications."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-[#38BDF8] via-slate-700 to-transparent"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.08} className="relative">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[35px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#38BDF8] bg-[#0F172A]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#D4AF77]" />
                </span>

                <article className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-slate-800">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{exp.type}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                        {exp.role}
                      </h3>
                      <p className="text-base font-semibold text-[#D4AF77]">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-2 text-xs sm:text-sm text-[#94A3B8]">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0F172A]/80 px-3 py-1.5 font-medium text-[#F8FAFC]">
                        <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                        <span>{exp.duration}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-1">
                        <MapPin className="h-3.5 w-3.5 text-[#D4AF77]" aria-hidden="true" />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="mt-6 space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                      Key Responsibilities & Contributions
                    </h4>
                    <ul className="space-y-2.5">
                      {exp.responsibilities.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-[#38BDF8] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies Used */}
                  <div className="mt-6 pt-5 border-t border-slate-800/80">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-3">
                      Technologies Applied
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-700/80 bg-[#0F172A]/80 px-2.5 py-1 text-xs font-medium text-[#F8FAFC]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
