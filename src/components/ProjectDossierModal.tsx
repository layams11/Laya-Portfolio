import { ArrowUpRight, FolderOpen, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import { ProjectFile } from '../types/portfolio';
import { ProjectPreviewGraphic } from './ProjectPreviewGraphic';

interface ProjectDossierModalProps {
  project: ProjectFile | null;
  onClose: () => void;
}

export function ProjectDossierModal({ project, onClose }: ProjectDossierModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border-2 border-ink bg-canvas p-6 sm:p-8 shadow-[6px_6px_0px_#1c1815]"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Top File Strip */}
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
              <FolderOpen className="h-3.5 w-3.5 text-terracotta" />
              <span className="font-semibold text-ink">{project.fileCode}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h2
              id="dossier-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-ink-muted">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project file"
            className="group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink bg-paper text-ink hover:bg-marigold cursor-pointer"
          >
            <X className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90 group-hover:scale-110" />
          </button>
        </div>

        {/* Visual Preview Frame */}
        <div className="mt-5 h-52 w-full overflow-hidden rounded-lg border border-ink">
          <ProjectPreviewGraphic kind={project.previewKind} />
        </div>

        {/* Summary Highlights */}
        <div className="mt-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Project Summary
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink">
            {project.summaryPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-0.5 text-xs font-bold text-terracotta">
                  ▸
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Architecture Outline */}
        <div className="mt-6 border-t border-hairline pt-5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Architecture &amp; Scope Outline
          </h3>
          <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink/90">
            {project.architectureOutline.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold tabular-nums text-cobalt mt-0.5">
                  0{i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Tech Stack (Clean Unboxed Inline Text) */}
        <div className="mt-6 border-t border-hairline pt-5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Stack &amp; Tooling
          </h3>
          <p className="mt-2 font-mono text-xs text-ink">
            {project.techStack.join('  ·  ')}
          </p>
        </div>

        {/* Elaboration Note */}
        <div className="mt-6 rounded-lg border border-hairline bg-paper p-4 text-xs leading-relaxed text-ink-muted">
          <span className="font-semibold text-ink">Content Outline Note: </span>
          {project.elaborationNotes}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-hairline pt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border border-ink bg-paper px-4 py-2 font-mono text-xs font-semibold text-ink hover:bg-marigold whitespace-nowrap shrink-0"
          >
            <Github className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110" />
            View on GitHub
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center rounded-lg border border-ink bg-ink px-4 py-2 font-mono text-xs font-semibold text-canvas hover:bg-ink/90 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Close File
          </button>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
