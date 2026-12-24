import { useState } from 'react';
import { ArrowUpRight, Check, Eye } from 'lucide-react';
import { GitHubIcon } from '../components/SocialIcons';
import { ProjectCaseStudyModal } from '../components/ProjectCaseStudyModal';
import { ProjectPreviewVisual } from '../components/ProjectPreviewVisual';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { PROJECTS } from '../data/portfolioData';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-b border-slate-800/70 bg-[#1E293B]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Projects"
          title="Full-Stack Applications & AI Platforms"
          description="Production-deployed MERN and full-stack projects featuring multi-role dashboards, JWT security, REST APIs, and AI integrations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <article className="group glass-panel glass-panel-hover h-full rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <ProjectPreviewVisual project={project} />

                  <div className="mt-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Key Features */}
                  <ul className="mt-4 space-y-1.5 border-t border-slate-800/80 pt-4">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#94A3B8]"
                      >
                        <Check
                          className="h-4 w-4 text-[#D4AF77] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-700/80 bg-[#0F172A]/85 px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] hover:bg-[#7DD3FC] transition-colors cursor-pointer"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>View Details</span>
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F172A]/80 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  ) : null}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF77]/45 bg-[#0F172A]/80 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#F8FAFC] hover:border-[#D4AF77] hover:text-[#D4AF77] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
