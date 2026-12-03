import { Download, Printer, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  LEADERSHIP,
  PROFILE,
  PROJECT_FILES,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border-2 border-ink bg-canvas p-6 sm:p-8 shadow-[6px_6px_0px_#1c1815]"
            onClick={(e) => e.stopPropagation()}
          >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-ink"
            >
              {PROFILE.name}
            </h2>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/assets/aistudio/Laya_Resume_1f1f6b3c.pdf"
              download="Laya_M_S_Resume.pdf"
              className="group inline-flex items-center gap-1.5 rounded-lg border border-ink bg-marigold px-3 py-2 font-mono text-xs font-semibold text-ink hover:bg-marigold-deep whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:scale-110" />
              PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="group hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-ink bg-paper px-3 py-2 font-mono text-xs font-semibold text-ink hover:bg-canvas whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110" />
              Print
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="group inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink bg-paper text-ink hover:bg-marigold cursor-pointer"
            >
              <X className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90 group-hover:scale-110" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-ink">
          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Professional Summary
            </h3>
            <p className="mt-2">{PROFILE.summary}</p>
          </section>

          <section className="border-t border-hairline pt-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Education
            </h3>
            <div className="mt-2 space-y-2.5">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="flex flex-col sm:flex-row sm:justify-between">
                  <div>
                    <div className="font-semibold">{edu.degree}</div>
                    <div className="text-ink-muted">{edu.institution}</div>
                  </div>
                  <div className="font-mono text-xs text-ink-muted sm:text-right">
                    <div>{edu.period}</div>
                    <div className="font-semibold text-ink">{edu.score}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-hairline pt-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Experience
            </h3>
            <div className="mt-2 space-y-3">
              {EXPERIENCES.map((exp) => (
                <div key={`${exp.organization}-${exp.role}`}>
                  <div className="flex justify-between font-semibold">
                    <span>
                      {exp.role} — {exp.organization}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">{exp.period}</span>
                  </div>
                  <ul className="mt-1 list-disc pl-5 text-ink-muted space-y-0.5">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-hairline pt-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Projects
            </h3>
            <div className="mt-2 space-y-2">
              {PROJECT_FILES.map((proj) => (
                <div key={proj.id}>
                  <div className="font-semibold">
                    {proj.title} — <span className="font-normal text-ink-muted">{proj.subtitle}</span>
                  </div>
                  <p className="text-ink-muted">{proj.summaryPoints[0]}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-hairline pt-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Skills &amp; Certifications
            </h3>
            <div className="mt-2 space-y-1.5">
              {SKILL_GROUPS.map((g) => (
                <div key={g.label}>
                  <span className="font-semibold">{g.label}: </span>
                  <span className="text-ink-muted">{g.items.join(', ')}</span>
                </div>
              ))}
            </div>
            <ul className="mt-3 list-disc pl-5 text-ink-muted">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  {c.title} ({c.issuer})
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-hairline pt-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Leadership &amp; Activities
            </h3>
            <div className="mt-2 space-y-2">
              {LEADERSHIP.map((l) => (
                <div key={l.role}>
                  <div className="font-semibold">
                    {l.role} · <span className="text-ink-muted font-normal">{l.organization} ({l.period})</span>
                  </div>
                  <p className="text-ink-muted">{l.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
