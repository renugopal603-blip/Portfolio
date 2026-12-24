import {
  Cloud,
  Code2,
  Database,
  FlaskConical,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICON_MAP = {
  frontend: Layout,
  backend: Server,
  database: Database,
  languages: Code2,
  testing: FlaskConical,
  tools: Wrench,
  cloud: Cloud,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-b border-slate-800/70 bg-[#1E293B]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core Technologies & Engineering Capabilities"
          description="Practical full-stack competencies spanning frontend UI development, backend REST APIs, database integration, testing, and deployment."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICON_MAP[category.id] || Code2;
            const isWide = idx === SKILL_CATEGORIES.length - 1 && SKILL_CATEGORIES.length % 3 === 1;

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.04}
                className={isWide ? 'md:col-span-2 lg:col-span-3' : ''}
              >
                <article className="glass-panel glass-panel-hover h-full rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] border border-[#38BDF8]/25 text-[#38BDF8]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#F8FAFC]">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#94A3B8] leading-relaxed mb-5">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0F172A]/85 px-3 py-1.5 text-xs font-medium text-[#F8FAFC]"
                      >
                        <span>{skill.name}</span>
                        <span className="text-[10px] font-mono-code text-[#94A3B8]">
                          {skill.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
