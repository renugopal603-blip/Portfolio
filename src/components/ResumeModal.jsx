import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useScrollLock } from '../hooks/useScrollLock';
import { downloadResumeFile } from '../utils/helpers';

export function ResumeModal({ isOpen, onClose }) {
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col w-full max-w-5xl h-[88vh] rounded-2xl border border-slate-700/80 bg-[#0F172A] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0F172A] px-4 sm:px-6 py-4">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                <div>
                  <h3
                    id="resume-modal-title"
                    className="text-base sm:text-lg font-bold text-[#F8FAFC]"
                  >
                    {PERSONAL_INFO.name} — Resume
                  </h3>
                  <p className="text-xs text-[#94A3B8]">
                    {PERSONAL_INFO.designation}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#1E293B] px-3 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Open in New Tab</span>
                  <span className="sm:hidden">Open</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    downloadResumeFile(PERSONAL_INFO.resumePath, PERSONAL_INFO.resumeFileName)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8] px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#7DD3FC] transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="relative flex-1 bg-slate-900">
              <iframe
                title={`${PERSONAL_INFO.name} Resume PDF`}
                src={`${PERSONAL_INFO.resumePath}#view=FitH`}
                className="h-full w-full border-0"
              />
            </div>

            {/* Mobile Helper Bar */}
            <div className="sm:hidden flex items-center justify-between gap-2 border-t border-slate-800 bg-[#0F172A] px-4 py-2.5 text-xs text-[#94A3B8]">
              <span>If preview is unavailable on mobile:</span>
              <a
                href={PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#38BDF8]"
              >
                Open PDF
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
