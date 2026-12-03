import { motion, useScroll, useSpring } from 'motion/react';
import { useRef, useState } from 'react';
import { TIMELINE_MILESTONES } from '../data/portfolioData';
import { TimelineMilestone } from '../types/portfolio';

type KindFilter = 'All' | 'Industry Experience' | 'Milestones';

const KIND_ACCENT: Record<TimelineMilestone['kind'], string> = {
  'Industry Experience': 'text-cobalt',
  Milestones: 'text-terracotta',
};

export function ExperienceTimeline() {
  const [filter, setFilter] = useState<KindFilter>('All');
  const [openId, setOpenId] = useState<string | null>(TIMELINE_MILESTONES[0].id);

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const items = TIMELINE_MILESTONES.filter((m) =>
    filter === 'All' ? true : m.kind === filter
  );

  const handleFilterChange = (next: KindFilter) => {
    setFilter(next);
    const nextList = TIMELINE_MILESTONES.filter((m) =>
      next === 'All' ? true : m.kind === next
    );
    setOpenId(nextList[0]?.id ?? null);
  };

  const handleStepToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-6 py-14 border-b border-hairline scroll-mt-20"
    >
      {/* Header + Category Filter Tabs Only (Focus Step & Stepper Toolbar removed as requested) */}
      <div className="flex flex-col gap-6 border-b border-hairline pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center rounded border border-ink bg-marigold px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-ink">
              03
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Experience
            </h2>
          </div>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
            Interactive vertical stepper covering industry internships and milestones
            across leadership, startup summits, and ventures.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter experience and milestones"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-hairline bg-paper p-1 self-start lg:self-auto"
        >
          {(['All', 'Industry Experience', 'Milestones'] as KindFilter[]).map(
            (kind) => (
              <motion.button
                key={kind}
                type="button"
                role="tab"
                whileTap={{ scale: 0.95 }}
                aria-selected={filter === kind}
                onClick={() => handleFilterChange(kind)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === kind
                    ? 'bg-ink text-canvas'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {kind}
              </motion.button>
            )
          )}
        </div>
      </div>

      {/* Vertical Stepper Timeline */}
      <div ref={timelineRef} className="relative mt-10 pl-10 sm:pl-14">
        {/* Static Track Line */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[15px] sm:left-[19px] w-[2px] bg-hairline"
        />

        {/* Scroll-Driven Active Progress Track */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: railScaleY }}
          className="absolute top-3 bottom-3 left-[15px] sm:left-[19px] w-[2px] origin-top bg-terracotta"
        />

        <ol className="space-y-6">
          {items.map((item, idx) => {
            const isActive = openId === item.id;
            const stepNumber = String(idx + 1).padStart(2, '0');

            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                {/* Stepper Node */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  aria-label={`Toggle step ${stepNumber}: ${item.title}`}
                  onClick={() => handleStepToggle(item.id)}
                  className={`absolute -left-10 sm:-left-14 top-5 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg border-2 border-ink font-mono text-xs font-bold tabular-nums transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-marigold text-ink shadow-[2px_2px_0px_#1c1815]'
                      : 'bg-canvas text-ink-muted hover:bg-paper hover:text-ink'
                  }`}
                >
                  {stepNumber}
                </motion.button>

                {/* Stepper Card */}
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => handleStepToggle(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleStepToggle(item.id);
                    }
                  }}
                  aria-expanded={isActive}
                  className={`rounded-xl border-2 transition-all duration-200 p-5 sm:p-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    isActive
                      ? 'border-ink bg-paper shadow-[4px_4px_0px_#1c1815] hover:shadow-[4px_4px_0px_#1c1815,0_0_26px_rgba(242,183,5,0.45)]'
                      : 'border-hairline bg-canvas hover:border-marigold-deep hover:bg-paper/60 hover:shadow-[0_0_24px_rgba(242,183,5,0.42)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                      <span className={`font-semibold ${KIND_ACCENT[item.kind]}`}>
                        {item.kind}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.locationOrTag}</span>
                    </div>
                    <span className="font-mono text-xs font-medium tabular-nums text-ink-muted">
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-cobalt">
                        {item.organization}
                      </p>
                    </div>
                    <span className="mt-1 shrink-0 font-mono text-xs text-ink-muted">
                      {isActive ? 'Open' : 'Expand'}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-4 border-t border-hairline pt-4"
                    >
                      <ul className="space-y-2.5 text-sm leading-relaxed text-ink/90">
                        {item.highlights.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-1 text-xs font-bold text-terracotta"
                            >
                              ▸
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </motion.div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
