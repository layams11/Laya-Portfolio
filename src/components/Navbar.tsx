import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PageRoute } from '../types/portfolio';
import { useMagneticIcon } from './InteractiveIcon';

export type NavTarget =
  | { type: 'section'; id: string; label: string }
  | { type: 'page'; route: PageRoute; label: string };

interface NavbarProps {
  activeRoute: PageRoute;
  activeSection: string;
  onNavigatePage: (route: PageRoute) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenResume: () => void;
}

const NAV_ITEMS: NavTarget[] = [
  { type: 'section', id: 'about', label: 'About' },
  { type: 'section', id: 'experience', label: 'Experience' },
  { type: 'section', id: 'skills', label: 'Skills' },
  { type: 'page', route: 'projects', label: 'Projects' },
  { type: 'page', route: 'blog', label: 'Blog' },
  { type: 'section', id: 'contact', label: 'Contact Me' },
];

export function Navbar({
  activeRoute,
  activeSection,
  onNavigatePage,
  onNavigateSection,
  onOpenResume,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const emblemMagnetic = useMagneticIcon(4, 12);

  const handleItemClick = (item: NavTarget) => {
    setMobileOpen(false);
    if (item.type === 'page') {
      onNavigatePage(item.route);
    } else {
      onNavigateSection(item.id);
    }
  };

  const isItemActive = (item: NavTarget) => {
    if (item.type === 'page') {
      return activeRoute === item.route;
    }
    return activeRoute === 'home' && activeSection === item.id;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Geometric Emblem + Editorial Wordmark */}
        <button
          type="button"
          onMouseMove={emblemMagnetic.handlers.onMouseMove}
          onMouseEnter={emblemMagnetic.handlers.onMouseEnter}
          onMouseLeave={emblemMagnetic.handlers.onMouseLeave}
          onClick={() => {
            setMobileOpen(false);
            onNavigatePage('home');
          }}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <motion.span
            style={emblemMagnetic.iconStyle}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 28 28"
              className="h-7 w-7 shrink-0 transition-transform duration-300 ease-out group-hover:rotate-90"
            >
              <circle cx="14" cy="14" r="12" fill="#F2B705" stroke="#1C1815" strokeWidth="1.8" />
              <path
                d="M14 5 L16.4 11.6 L23 14 L16.4 16.4 L14 23 L11.6 16.4 L5 14 L11.6 11.6 Z"
                fill="#D95D24"
                stroke="#1C1815"
                strokeWidth="1.2"
                strokeLinejoin="round"
                className="origin-center transition-transform duration-300 group-hover:scale-105"
              />
              <circle
                cx="14"
                cy="14"
                r="2.2"
                fill="#FBF7EE"
                className="origin-center transition-transform duration-200 group-hover:scale-125"
              />
            </svg>
          </motion.span>
          <span className="font-display text-xl font-bold tracking-tight text-ink transition-colors duration-150 group-hover:text-terracotta">
            Laya M S
          </span>
        </button>

        {/* Zone 2: Ordered navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleItemClick(item)}
                className={`relative py-1 font-mono text-xs uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
                  active ? 'text-ink font-semibold' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-terracotta transition-transform duration-150 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Availability + Primary Resume action */}
        <div className="flex items-center gap-3.5 shrink-0">
          <span className="hidden sm:inline-block font-mono text-xs font-medium tracking-[0.08em] text-sage whitespace-nowrap shrink-0">
            open to work
          </span>
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center justify-center rounded-lg border border-ink bg-marigold px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink shadow-[2px_2px_0px_#1c1815] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Resume
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-paper text-ink lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-hairline bg-canvas px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleItemClick(item)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-marigold/30 font-semibold text-ink'
                      : 'text-ink-muted hover:bg-paper hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-terracotta">Active</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="mt-2 w-full rounded-lg border border-ink bg-marigold px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink"
            >
              View Printable Resume
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
