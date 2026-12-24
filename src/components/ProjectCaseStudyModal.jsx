import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import { useScrollLock } from '../hooks/useScrollLock';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';

export function ProjectCaseStudyModal({ project, onClose }) {
  useScrollLock(Boolean(project));

  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0F172A] shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0F172A]/95 backdrop-blur-md px-5 sm:px-8 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                  {project.category}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1 text-xl sm:text-2xl font-bold text-[#F8FAFC]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#1E293B] text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-[#F8FAFC] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-8 space-y-8">
              {/* Screenshots or Architecture Preview */}
              {project.screenshots && project.screenshots.length > 0 ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                      Application Screenshots ({project.screenshots.length})
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {project.screenshots.map((shot, idx) => {
                      const isSquare = shot.width && shot.height && shot.width === shot.height;
                      return (
                        <figure
                          key={shot.id || idx}
                          className="overflow-hidden rounded-xl border border-slate-700/80 bg-[#1E293B]/60"
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden bg-[#070E1D]">
                            <img
                              src={shot.src}
                              alt={shot.alt || `${project.title} screenshot ${idx + 1}`}
                              loading="lazy"
                              decoding="async"
                              className={`h-full w-full ${
                                isSquare ? 'object-contain' : 'object-cover'
                              }`}
                            />
                          </div>
                          {shot.title ? (
                            <figcaption className="px-3 py-2 text-xs font-medium text-[#F8FAFC] truncate border-t border-slate-800">
                              {shot.title}
                            </figcaption>
                          ) : null}
                        </figure>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <ProjectPreviewVisual project={project} />
                  <p className="text-xs text-[#94A3B8]">
                    Interactive architectural overview based on documented project modules.
                    {project.liveUrl ? ' Visit the live deployment below to explore the running interface.' : ''}
                  </p>
                </div>
              )}

              {/* Overview, Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-800 bg-[#1E293B]/50 p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-2">
                    Project Overview
                  </h4>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {project.caseStudy.overview}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#1E293B]/50 p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF77] mb-2">
                    Problem Statement
                  </h4>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {project.caseStudy.problemStatement}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#1E293B]/50 p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-2">
                    Proposed Solution
                  </h4>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {project.caseStudy.proposedSolution}
                  </p>
                </div>
              </div>

              {/* Key Functionalities & My Contributions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl border border-slate-800 bg-[#1E293B]/40 p-5 sm:p-6">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] mb-4">
                    <Layers className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>Key Functionalities</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {project.caseStudy.keyFunctionalities.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[#94A3B8] leading-relaxed"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#38BDF8] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#1E293B]/40 p-5 sm:p-6">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] mb-4">
                    <Shield className="h-4 w-4 text-[#D4AF77]" aria-hidden="true" />
                    <span>My Contributions</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {project.caseStudy.contributions.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[#94A3B8] leading-relaxed"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#D4AF77] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* User Roles & Dashboards */}
              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] mb-3">
                  <Users className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>User Roles & Dashboards</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.caseStudy.userRoles.map((roleObj) => (
                    <div
                      key={roleObj.role}
                      className="rounded-xl border border-slate-800 bg-[#1E293B]/45 p-4"
                    >
                      <p className="text-sm font-semibold text-[#F8FAFC]">
                        {roleObj.role}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                        {roleObj.scope}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Used */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700 bg-[#1E293B] px-3 py-1.5 text-xs font-medium text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-slate-800">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#1E293B] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#38BDF8]/60 hover:text-[#38BDF8] transition-colors"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub Repository</span>
                    </a>
                  ) : null}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#1E293B] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#38BDF8]/60 hover:text-[#38BDF8] transition-colors"
                    >
                      <span>Live Deployment</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#7DD3FC] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
