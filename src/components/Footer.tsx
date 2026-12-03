import { PROFILE } from '../data/portfolioData';
import { PageRoute } from '../types/portfolio';

interface FooterProps {
  onNavigatePage: (route: PageRoute) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({ onNavigatePage, onNavigateSection }: FooterProps) {
  return (
    <footer className="border-t border-hairline bg-paper/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-base font-bold text-ink">{PROFILE.name}</p>
          <p className="mt-1 font-mono text-xs text-ink-muted">
            B.E. Computer Science &amp; Engineering · {PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigateSection('about')}
            className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-ink cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('experience')}
            className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-ink cursor-pointer"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('skills')}
            className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-ink cursor-pointer"
          >
            Skills
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('projects')}
            className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-ink cursor-pointer"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('blog')}
            className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-ink cursor-pointer"
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('contact')}
            className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-ink cursor-pointer"
          >
            Contact Me
          </button>
        </nav>
      </div>
    </footer>
  );
}
