import { BadgeCheck, Calendar, ExternalLink } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { CERTIFICATIONS } from '../data/portfolioData';

export function CertificationsSection() {
  if (!CERTIFICATIONS || CERTIFICATIONS.length === 0) {
    return null;
  }

  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 border-b border-slate-800/70 bg-[#1E293B]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications & Training"
          title="Verified Technical Training"
          description="Structured software testing training complementing full-stack application development."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.06}>
              <article className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] border border-[#D4AF77]/35 text-[#D4AF77]">
                    <BadgeCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                      {cert.credential}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8]">{cert.issuer}</p>
                  </div>
                </div>

                {cert.skillsCovered && cert.skillsCovered.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {cert.skillsCovered.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-700/80 bg-[#0F172A]/85 px-2.5 py-1 text-xs font-medium text-[#F8FAFC]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#94A3B8]">
                    <Calendar className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>Completed: {cert.date}</span>
                  </span>

                  {cert.certificateUrl ? (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#38BDF8]/40 bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#0F172A] transition-colors"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
