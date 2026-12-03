import { ArrowLeft, Folder, FolderOpen, LayoutGrid, List } from 'lucide-react';
import { useState } from 'react';
import { PROJECT_FILES } from '../data/portfolioData';
import { ProjectFile } from '../types/portfolio';
import { ProjectFolderCard } from './ProjectFolderCard';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectFile) => void;
  onBackHome?: () => void;
}

type CategoryFilter = 'All' | 'AI & ML' | 'Full-Stack';

export function ProjectsPage({ onSelectProject, onBackHome }: ProjectsPageProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [layout, setLayout] = useState<'folders' | 'drawer'>('folders');

  const filtered = PROJECT_FILES.filter((item) =>
    filter === 'All' ? true : item.category === filter
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      {onBackHome && (
        <button
          type="button"
          onClick={onBackHome}
          className="group mb-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted hover:text-ink cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1.5" />
          Back to Portfolio
        </button>
      )}
      {/* Header echoing Image 5 ("04 Projects") */}
      <div className="flex flex-col gap-6 border-b border-hairline pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center rounded border border-ink bg-marigold px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-ink">
              04
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Project Files
            </h1>
          </div>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
            Organized as physical archival folders rather than flat tiles. Select any
            dossier to inspect its summary, architecture outline, and stack.
          </p>
        </div>

        {/* Interactive Filter Tabs + View Switch */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-paper p-1"
          >
            {(['All', 'AI & ML', 'Full-Stack'] as CategoryFilter[]).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
                    ? 'bg-ink text-canvas'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {cat === 'All' ? 'All Files' : cat}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-paper p-1">
            <button
              type="button"
              onClick={() => setLayout('folders')}
              aria-label="Folder Grid View"
              className={`group inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                layout === 'folders'
                  ? 'bg-marigold text-ink font-semibold'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-115 group-hover:rotate-6" />
              <span className="hidden sm:inline">Folders</span>
            </button>
            <button
              type="button"
              onClick={() => setLayout('drawer')}
              aria-label="Filing Drawer List View"
              className={`group inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                layout === 'drawer'
                  ? 'bg-marigold text-ink font-semibold'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <List className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-115" />
              <span className="hidden sm:inline">Drawer Index</span>
            </button>
          </div>
        </div>
      </div>

      {/* Folder Grid View */}
      {layout === 'folders' ? (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectFolderCard
              key={project.id}
              project={project}
              onOpenFile={onSelectProject}
            />
          ))}
        </div>
      ) : (
        /* Filing Drawer Index View */
        <div className="mt-8 divide-y divide-hairline rounded-xl border-2 border-ink bg-paper shadow-[4px_4px_0px_#1c1815]">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between hover:bg-canvas/60 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink bg-marigold text-ink transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-[2px_2px_0px_#1c1815]">
                  <Folder className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                    <span className="font-semibold text-ink">{project.fileCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-bold text-ink">
                    {project.title}
                  </h2>
                  <p className="mt-0.5 text-sm text-ink-muted">{project.subtitle}</p>
                  <p className="mt-2 font-mono text-xs text-ink-muted">
                    {project.techStack.join(' · ')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="group/open inline-flex items-center gap-2 self-start sm:self-center rounded-lg border border-ink bg-canvas px-4 py-2 font-mono text-xs font-semibold text-ink hover:bg-marigold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FolderOpen className="h-3.5 w-3.5 transition-transform duration-200 group-hover/open:scale-115 group-hover/open:rotate-6" />
                Open File
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Outline Expansion Prompt */}
      <div className="mt-12 rounded-xl border border-dashed border-ink/40 bg-paper/60 p-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
            Expandable File Slot
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Ready to add more engineering projects, GitHub links, or live demos as your portfolio grows.
          </p>
        </div>
        <a
          href="https://github.com/layams11"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-lg border border-ink bg-canvas px-4 py-2 font-mono text-xs font-semibold text-ink hover:bg-marigold whitespace-nowrap shrink-0"
        >
          Explore GitHub Repositories
        </a>
      </div>
    </section>
  );
}
