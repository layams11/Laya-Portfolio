import { ExternalLink, FolderOpen, Github } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectFile } from '../types/portfolio';
import { ProjectPreviewGraphic } from './ProjectPreviewGraphic';

interface ProjectFolderCardProps {
  project: ProjectFile;
  onOpenFile: (project: ProjectFile) => void;
}

const TAB_STYLE_MAP: Record<ProjectFile['tabColor'], { tab: string; accentBar: string }> = {
  marigold: {
    tab: 'bg-marigold text-ink',
    accentBar: 'bg-marigold',
  },
  terracotta: {
    tab: 'bg-terracotta text-canvas',
    accentBar: 'bg-terracotta',
  },
  sage: {
    tab: 'bg-sage text-canvas',
    accentBar: 'bg-sage',
  },
  cobalt: {
    tab: 'bg-cobalt text-canvas',
    accentBar: 'bg-cobalt',
  },
};

export function ProjectFolderCard({ project, onOpenFile }: ProjectFolderCardProps) {
  const palette = TAB_STYLE_MAP[project.tabColor];

  return (
    <motion.article
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="group relative pt-8 flex flex-col h-full"
    >
      {/* Protruding Physical File Tab */}
      <div className="absolute top-0 left-0 z-20 flex items-end">
        <button
          type="button"
          onClick={() => onOpenFile(project)}
          className={`folder-tab-clip border-t-2 border-l-2 border-r-2 border-ink px-4 py-1.5 pr-7 font-mono text-xs font-semibold tracking-wide cursor-pointer transition-transform duration-150 group-hover:-translate-y-0.5 ${palette.tab}`}
        >
          {project.tabLabel}
        </button>
      </div>

      {/* Back Sheet / Manila Folder Sleeve Layer */}
      <div
        aria-hidden="true"
        className="absolute top-5 right-2 left-4 h-6 rounded-t-md border-2 border-ink bg-[#E8DAC0]"
      />

      {/* Main File Folder Body */}
      <div className="relative z-10 flex flex-1 flex-col rounded-b-xl rounded-tr-xl border-2 border-ink bg-paper p-5 shadow-[4px_4px_0px_#1c1815] transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-[4px_4px_0px_#1c1815,0_0_26px_rgba(242,183,5,0.45)]">
        {/* Top File Metadata Line (Zero-Pill Rule) */}
        <div className="mb-3 flex items-center justify-between text-xs font-mono text-ink-muted">
          <span className="font-semibold text-ink">{project.fileCode}</span>
          <div className="flex items-center gap-2">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
        </div>

        {/* File Preview Sleeve matching Image 5's top preview + action buttons */}
        <div className="relative mb-4 h-44 w-full overflow-hidden rounded-lg border border-ink bg-canvas">
          <ProjectPreviewGraphic kind={project.previewKind} />
          <div className="absolute inset-0 bg-ink/55 opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-within:opacity-100 flex items-center justify-center gap-2.5 p-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group/btn inline-flex items-center gap-1.5 rounded-md border border-ink bg-canvas px-3 py-2 font-mono text-xs font-semibold text-ink hover:bg-paper whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:scale-115 group-hover/btn:-rotate-8" />
              GitHub
            </a>
            <button
              type="button"
              onClick={() => onOpenFile(project)}
              className="group/btn inline-flex items-center gap-1.5 rounded-md border border-ink bg-marigold px-3 py-2 font-mono text-xs font-semibold text-ink hover:bg-marigold-deep whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FolderOpen className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:scale-115 group-hover/btn:rotate-6" />
              Open File
            </button>
          </div>
        </div>

        {/* Accent divider bar matching Image 5's crisp colored divider */}
        <div className={`mb-4 h-1 w-full rounded-full ${palette.accentBar}`} />

        {/* File Title & Subtitle */}
        <h3 className="font-display text-xl font-bold tracking-tight text-ink">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-ink-muted">{project.subtitle}</p>

        {/* Key Highlights matching Image 5's bullet format */}
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink/90 flex-1">
          {project.summaryPoints.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-1 text-xs font-bold text-terracotta">
                ▸
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Footer of File: Clean unboxed tech stack + Open Dossier link */}
        <div className="mt-5 border-t border-hairline pt-3.5 flex items-center justify-between gap-3">
          <p className="truncate font-mono text-xs text-ink-muted">
            {project.techStack.join(' · ')}
          </p>
          <button
            type="button"
            onClick={() => onOpenFile(project)}
            className="group/inspect inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink hover:text-terracotta whitespace-nowrap shrink-0 cursor-pointer"
          >
            Inspect
            <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover/inspect:translate-x-0.5 group-hover/inspect:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
