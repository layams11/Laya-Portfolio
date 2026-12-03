import {
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import {
  ABOUT_FACETS,
  BLOG_POSTS,
  EDUCATION,
  KEY_METRICS,
  PROFILE,
  PROJECT_FILES,
} from '../data/portfolioData';
import { PageRoute, ProjectFile } from '../types/portfolio';
import { CertificationsSection } from './CertificationsSection';
import { ContactSection } from './ContactSection';
import { ExperienceTimeline } from './ExperienceTimeline';
import { HeroPortraitCard } from './HeroConstellation';
import { MagneticIcon } from './InteractiveIcon';
import { MarqueeRibbon } from './MarqueeRibbon';
import { ProjectFolderCard } from './ProjectFolderCard';
import { ScrollReveal } from './ScrollReveal';
import { SkillsSection } from './SkillsSection';

interface LandingPageProps {
  onNavigatePage: (route: PageRoute) => void;
  onOpenBlogPost: (postId: string) => void;
  onOpenResume: () => void;
  onSelectProject: (project: ProjectFile) => void;
}

export function LandingPage({
  onNavigatePage,
  onOpenBlogPost,
  onOpenResume,
  onSelectProject,
}: LandingPageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(heroScroll, [0, 1], [0, 32]);

  return (
    <div>
      {/* SECTION 1: HERO INTRODUCTION */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-hairline">
        <div className="relative mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            {/* Left Column: Staggered Intro Hierarchy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-7"
            >
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-terracotta">
                {PROFILE.roleHeadline}
              </p>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-6xl leading-[1.06]">
                Hi! I&apos;m{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-ink">Laya M S.</span>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 bottom-1 -z-0 h-4 origin-left bg-marigold sm:h-5"
                  />
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {PROFILE.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigatePage('projects')}
                  className="group inline-flex items-center gap-2 rounded-lg border-2 border-ink bg-marigold px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink shadow-[3px_3px_0px_#1c1815] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Project Files
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1.5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="group inline-flex items-center gap-2 rounded-lg border-2 border-ink bg-paper px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-canvas whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-y-0.5 group-hover:scale-110" />
                  Printable Resume
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium text-ink-muted">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 hover:text-ink transition-colors whitespace-nowrap shrink-0"
                >
                  <MagneticIcon
                    strength={4}
                    hoverScale={1.2}
                    hoverRotate={-10}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-hairline bg-paper transition-colors duration-150 group-hover:border-ink group-hover:bg-cobalt group-hover:text-canvas group-hover:shadow-[2px_2px_0px_#1c1815]"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-cobalt transition-colors group-hover:text-canvas" />
                  </MagneticIcon>
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 hover:text-ink transition-colors whitespace-nowrap shrink-0"
                >
                  <MagneticIcon
                    strength={4}
                    hoverScale={1.2}
                    hoverRotate={8}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-hairline bg-paper transition-colors duration-150 group-hover:border-ink group-hover:bg-ink group-hover:text-canvas group-hover:shadow-[2px_2px_0px_#d95d24]"
                  >
                    <Github className="h-3.5 w-3.5 text-ink transition-colors group-hover:text-canvas" />
                  </MagneticIcon>
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group inline-flex items-center gap-2 hover:text-ink transition-colors whitespace-nowrap shrink-0"
                >
                  <MagneticIcon
                    strength={4}
                    hoverScale={1.2}
                    hoverRotate={-8}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-hairline bg-paper transition-colors duration-150 group-hover:border-ink group-hover:bg-terracotta group-hover:text-canvas group-hover:shadow-[2px_2px_0px_#1c1815]"
                  >
                    <Mail className="h-3.5 w-3.5 text-terracotta transition-colors group-hover:text-canvas" />
                  </MagneticIcon>
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column: Framed Portrait Card with Scroll Parallax */}
            <motion.div
              style={{ y: portraitY }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <HeroPortraitCard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: KEY METRICS STRIP */}
      <section aria-label="Key Highlights" className="border-b border-hairline bg-paper/45">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {KEY_METRICS.map((metric, idx) => (
              <ScrollReveal key={metric.label} delay={idx * 0.05} yOffset={14}>
                <div className="h-full rounded-xl border border-hairline bg-canvas p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-marigold-deep hover:bg-gradient-to-br hover:from-canvas hover:to-marigold/15 hover:shadow-[0_0_24px_rgba(242,183,5,0.42)]">
                  <div className="font-display text-2xl font-bold tabular-nums text-ink">
                    {metric.value}
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold text-terracotta">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 text-xs text-ink-muted">{metric.detail}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <MarqueeRibbon />

      {/* SECTION 3: ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-14 border-b border-hairline scroll-mt-20">
        <ScrollReveal>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center rounded border border-ink bg-marigold px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-ink">
              01
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              About
            </h2>
          </div>

          <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
            Who I Am
          </p>

          <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Narrative Quote Block */}
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold leading-snug tracking-tight text-ink">
                <span aria-hidden="true" className="mr-1.5 text-terracotta">
                  &ldquo;
                </span>
                I&apos;ve always been a little difficult to put into one box.
              </h3>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  I&apos;m a Computer Science student who builds software and AI systems, from
                  backend modules to Vision AI security research, and I&apos;ve solved 500+ DSA
                  problems along the way. But I&apos;ve never been satisfied with only knowing how
                  things are built. I want to understand why people need them.
                </p>
                <p>
                  That curiosity pushed me into business early. I started a small venture and ran
                  live stalls at college fests, learning about customers, pricing, and pitching by
                  doing. As Core Member and Head of Public Relations for Easwari Startup Peravai
                  2026, Tamil Nadu&apos;s largest student startup summit, I helped connect founders,
                  speakers, and student innovators from across the state.
                </p>
                <p>
                  Off the keyboard, I&apos;m a classical Bharatanatyam dancer, a live-event
                  compere, and someone who paints and makes digital art. Performing taught me to
                  hold an audience, and art taught me to notice details. Both show up in how I
                  build.
                  <span
                    aria-hidden="true"
                    className="ml-1.5 font-display text-xl font-bold text-terracotta"
                  >
                    &rdquo;
                  </span>
                </p>
              </div>

              <div className="mt-7 inline-block rounded-lg border-2 border-ink bg-marigold px-5 py-3.5 shadow-[3px_3px_0px_#1c1815] transition-shadow duration-200 hover:shadow-[3px_3px_0px_#1c1815,0_0_24px_rgba(242,183,5,0.55)]">
                <p className="font-display text-sm sm:text-base font-bold text-ink">
                  Where code, business, and people meet is where I do my best work
                </p>
              </div>
            </div>

            {/* Structured Key Points */}
            <div className="lg:col-span-5 rounded-xl border border-hairline bg-paper/65 p-6 transition-all duration-200 hover:border-marigold-deep hover:shadow-[0_0_26px_rgba(242,183,5,0.35)]">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                At a Glance
              </h3>
              <ul className="mt-4 space-y-4">
                {ABOUT_FACETS.map((facet) => (
                  <li key={facet.title} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-1 text-xs font-bold text-terracotta">
                      ▸
                    </span>
                    <div>
                      <div className="font-display text-base font-bold text-ink">
                        {facet.title}
                      </div>
                      <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                        {facet.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* HOW I WORK block inspired by reference */}
          <div className="mt-10 rounded-xl border border-hairline bg-paper/65 p-6 sm:p-8 transition-all duration-200 hover:border-marigold-deep hover:shadow-[0_0_26px_rgba(242,183,5,0.35)]">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              How I Work
            </p>

            <ul className="mt-5 space-y-3.5 text-base leading-relaxed text-ink/90">
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-1 text-xs font-bold text-terracotta">
                  ▸
                </span>
                <span>
                  Start from the backbone, build for the human. Whether it&apos;s a SQL schema,
                  an API security boundary, or a multilingual storefront like ChaatBazaar, clean
                  logic underneath is what makes an experience effortless on top.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-1 text-xs font-bold text-terracotta">
                  ▸
                </span>
                <span>
                  Learn directly from real people. Running college fest stalls and leading Public
                  Relations for Easwari Startup Peravai taught me to listen first and test ideas
                  in the open rather than guessing from a desk.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-1 text-xs font-bold text-terracotta">
                  ▸
                </span>
                <span>
                  Bring patience and rhythm into engineering. Solving 500+ DSA problems sharpens
                  my systems thinking, while Bharatanatyam and painting keep my eye tuned to timing,
                  balance, and finish.
                </span>
              </li>
            </ul>

            <div className="my-6 border-t border-dashed border-ink/25" />

            <p className="max-w-4xl text-sm sm:text-base leading-relaxed text-ink-muted">
              Outside of code and rehearsals, I&apos;m happiest with a paintbrush or digital stylus
              nearby, sketching color palettes, stepping up to compere a lively campus stage, or
              picking up a few new Dutch phrases just out of curiosity.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 4: EDUCATION (B.E. CSE & BFA Bharatanatyam) */}
      <section id="education" className="mx-auto max-w-6xl px-6 py-14 border-b border-hairline scroll-mt-20">
        <ScrollReveal>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center rounded border border-ink bg-marigold px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-ink">
              02
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
              Education
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <ScrollReveal key={edu.degree} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-hairline bg-paper/65 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-marigold-deep hover:bg-paper hover:shadow-[0_0_26px_rgba(242,183,5,0.42)]">
                <div>
                  <div className="font-mono text-xs tabular-nums text-ink-muted">
                    {edu.period}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {edu.institution}
                  </p>
                </div>
                <div className="mt-5 border-t border-hairline pt-3 font-mono text-xs font-semibold tabular-nums text-terracotta">
                  {edu.score}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE VERTICAL STEPPER TIMELINE (CAREER MILESTONES, INTERNSHIPS & LEADERSHIP) */}
      <ExperienceTimeline />

      {/* SECTION 6: SKILLS */}
      <SkillsSection />

      {/* SECTION 7: CERTIFICATIONS */}
      <CertificationsSection />

      {/* SECTION 8: PROJECTS (FILE-STYLED FOLDERS) */}
      <section id="projects" className="mx-auto max-w-6xl px-6 py-14 border-b border-hairline scroll-mt-20">
        <ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center rounded border border-ink bg-marigold px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-ink">
                  06
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                  Project File Cabinet
                </h2>
              </div>
              <p className="mt-2 text-sm text-ink-muted">
                Selected builds organized as tabbed dossiers
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('projects')}
              className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:text-terracotta cursor-pointer whitespace-nowrap shrink-0"
            >
              Open Full Projects Page
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
            </button>
          </div>
        </ScrollReveal>

        <div className="mt-9 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECT_FILES.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 0.07} className="h-full">
              <ProjectFolderCard
                project={project}
                onOpenFile={onSelectProject}
              />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* SECTION 9: BLOG PREVIEW */}
      <section id="blog-preview" className="mx-auto max-w-6xl px-6 py-14 border-b border-hairline">
        <ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center rounded border border-ink bg-marigold px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-ink">
                  07
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                  Blog &amp; Essays
                </h2>
              </div>
              <p className="mt-2 text-sm text-ink-muted">
                Notes on Vision AI security, DSA patterns, and counting backward from Sam
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('blog')}
              className="group inline-flex items-center gap-2 rounded-lg border border-ink bg-marigold px-4 py-2 font-mono text-xs font-semibold text-ink hover:bg-marigold-deep cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110" />
              Open Blog Page
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <ScrollReveal key={post.id} delay={idx * 0.06} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-xl border border-hairline bg-paper/65 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-marigold-deep hover:bg-paper hover:shadow-[0_0_26px_rgba(242,183,5,0.42)]">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                    <span className="font-semibold text-terracotta">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBlogPost(post.id)}
                  className="group mt-4 inline-flex items-center gap-1.5 self-start font-mono text-xs font-semibold text-ink hover:text-terracotta cursor-pointer"
                >
                  {post.status === 'Full Essay' ? 'Read Full Essay' : 'Read on Blog Page'}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* SECTION 10: CONTACT ME */}
      <ScrollReveal>
        <ContactSection />
      </ScrollReveal>
    </div>
  );
}
