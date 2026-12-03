import { Brain, Code2, Database, Languages, Sparkles, Wrench, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { MagneticIcon, useMagneticIcon } from './InteractiveIcon';

interface SkillItem {
  name: string;
  badge: string;
  context: string;
}

interface SkillCategory {
  id: string;
  title: string;
  accent: 'sage' | 'marigold' | 'terracotta' | 'cobalt' | 'plum';
  icon: 'code' | 'database' | 'brain' | 'wrench' | 'languages';
  skills: SkillItem[];
}

const TOP_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages-web',
    title: 'Languages & Web Frameworks',
    accent: 'sage',
    icon: 'code',
    skills: [
      {
        name: 'Java',
        badge: 'Jv',
        context:
          'Oracle Certified Professional (Java SE 17 Developer) — my primary language for solving 500+ DSA problems and building object-oriented systems.',
      },
      {
        name: 'Python',
        badge: 'Py',
        context:
          'Used in Finance Tracker for Students and Digital Closet (AI Outfit Generator), plus NPTEL Python for Data Science (Elite Certification).',
      },
      {
        name: 'JavaScript',
        badge: 'JS',
        context:
          'Used across ChaatBazaar, Finance Tracker for Students, and interactive web applications with React.js and Node.js.',
      },
      {
        name: 'C',
        badge: 'C',
        context:
          'Foundational knowledge — comfortable with core syntax, pointers, arrays, and memory concepts from CS coursework.',
      },
      {
        name: 'HTML',
        badge: '</>',
        context:
          'Used in ChaatBazaar, Finance Tracker for Students, Digital Closet, and this portfolio for semantic page structure and accessible forms.',
      },
      {
        name: 'CSS',
        badge: '{}',
        context:
          'Used in ChaatBazaar and my portfolio for responsive layouts, custom color themes, and clean multi-device styling.',
      },
      {
        name: 'React.js',
        badge: 'Re',
        context:
          'Used to build ChaatBazaar’s multilingual storefront, Finance Tracker’s interface, Digital Closet’s wardrobe UI, and this portfolio.',
      },
      {
        name: 'Node.js',
        badge: 'Nd',
        context:
          'Used in ChaatBazaar and backend web workflows to connect client interfaces with server-side routes and databases.',
      },
      {
        name: 'REST APIs',
        badge: 'API',
        context:
          'Used during my Software Development Internship at SV Tawny Infotech Pvt. Ltd. and in ChaatBazaar for data exchange and authentication.',
      },
      {
        name: 'ASP.NET',
        badge: '.N',
        context:
          'Basic knowledge — familiar with MVC structure, server-side routing, and foundational enterprise web backend patterns.',
      },
    ],
  },
  {
    id: 'fundamentals-db',
    title: 'Core CS & Databases',
    accent: 'marigold',
    icon: 'database',
    skills: [
      {
        name: 'Data Structures',
        badge: 'DS',
        context:
          'Applied trees, graphs, heaps, stacks, and hash maps across 500+ solved DSA problems and backend optimization.',
      },
      {
        name: 'Algorithms',
        badge: 'Al',
        context:
          'Practiced dynamic programming, greedy methods, sliding windows, and graph traversals across 500+ coding problems.',
      },
      {
        name: 'OOP',
        badge: 'OO',
        context:
          'Applied across Java SE 17 development and modular backend architecture during my SV Tawny Infotech internship.',
      },
      {
        name: 'SQL',
        badge: 'SQ',
        context:
          'Used at SV Tawny Infotech Pvt. Ltd. and in Finance Tracker for designing relational tables and efficient data retrieval queries.',
      },
      {
        name: 'MySQL',
        badge: 'My',
        context:
          'Used as the relational database in ChaatBazaar to store vendor profiles, wholesale catalogs, and procurement orders.',
      },
    ],
  },
];

const BOTTOM_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI & Data Science',
    accent: 'terracotta',
    icon: 'brain',
    skills: [
      {
        name: 'Machine Learning',
        badge: 'ML',
        context:
          'Used in Finance Tracker for Students (expense categorization & recommendations) and Digital Closet (clothing classification).',
      },
      {
        name: 'Artificial Intelligence',
        badge: 'AI',
        context:
          'Infosys Springboard AI & Cisco Modern AI certified — applied in Digital Closet’s outfit recommendation engine and Finance Tracker’s savings insights.',
      },
      {
        name: 'Vision AI Security',
        badge: 'VS',
        context:
          'Applied during my AI Security Internship at Madello Global Consulting — analyzed adversarial threats across image & video pipelines.',
      },
      {
        name: 'Pandas',
        badge: 'Pd',
        context:
          'Used in Finance Tracker for Students and Digital Closet to clean, group, and analyze structured datasets.',
      },
      {
        name: 'NumPy',
        badge: 'Np',
        context:
          'Used in Digital Closet and ML coursework for array transformations and feature preprocessing.',
      },
      {
        name: 'Scikit-learn',
        badge: 'Sk',
        context:
          'Used in Finance Tracker for Students to classify student spending categories and build lightweight predictive models.',
      },
    ],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    accent: 'cobalt',
    icon: 'wrench',
    skills: [
      {
        name: 'Git',
        badge: 'Gt',
        context:
          'Used across every project (Finance Tracker, ChaatBazaar, Digital Closet) and internship for version control and branching.',
      },
      {
        name: 'GitHub',
        badge: 'GH',
        context:
          'Used to host, document, and collaborate on project repositories under github.com/layams11.',
      },
      {
        name: 'VS Code',
        badge: 'VS',
        context:
          'Daily code editor for React, JavaScript, Python, and Java engineering workflows.',
      },
    ],
  },
  {
    id: 'spoken-languages',
    title: 'Spoken Languages',
    accent: 'plum',
    icon: 'languages',
    skills: [
      {
        name: 'Tamil',
        badge: 'த',
        context:
          'Native fluency — used in multilingual UX thinking (ChaatBazaar), public relations outreach, and cultural stage work.',
      },
      {
        name: 'English',
        badge: 'EN',
        context:
          'Professional proficiency — used for technical documentation, startup summit PR, and live event compering.',
      },
      {
        name: 'Hindi',
        badge: 'हि',
        context:
          'Beginner proficiency — conversational basics supporting multilingual user interfaces like ChaatBazaar.',
      },
      {
        name: 'Dutch',
        badge: 'NL',
        context:
          'Beginner proficiency — currently learning foundational vocabulary and grammar out of personal curiosity.',
      },
    ],
  },
];

const ACCENT_MAP = {
  sage: {
    divider: 'bg-sage',
    iconBg: 'bg-sage text-canvas',
    cardGlow: 'hover:shadow-[4px_4px_0px_#1c1815,0_0_28px_rgba(61,122,90,0.34)]',
    hoverSkill:
      'hover:bg-sage hover:text-canvas hover:border-ink hover:shadow-[2px_2px_0px_#1c1815,0_0_16px_rgba(61,122,90,0.45)]',
    hoverBadge: 'group-hover:bg-canvas/20 group-hover:text-canvas group-hover:border-transparent',
    contextTag: 'text-sage',
  },
  marigold: {
    divider: 'bg-marigold',
    iconBg: 'bg-marigold text-ink',
    cardGlow: 'hover:shadow-[4px_4px_0px_#1c1815,0_0_28px_rgba(242,183,5,0.45)]',
    hoverSkill:
      'hover:bg-marigold hover:text-ink hover:border-ink hover:shadow-[2px_2px_0px_#1c1815,0_0_16px_rgba(242,183,5,0.55)]',
    hoverBadge: 'group-hover:bg-ink/15 group-hover:text-ink group-hover:border-transparent',
    contextTag: 'text-marigold-deep',
  },
  terracotta: {
    divider: 'bg-terracotta',
    iconBg: 'bg-terracotta text-canvas',
    cardGlow: 'hover:shadow-[4px_4px_0px_#1c1815,0_0_28px_rgba(217,93,36,0.36)]',
    hoverSkill:
      'hover:bg-terracotta hover:text-canvas hover:border-ink hover:shadow-[2px_2px_0px_#1c1815,0_0_16px_rgba(217,93,36,0.48)]',
    hoverBadge: 'group-hover:bg-canvas/20 group-hover:text-canvas group-hover:border-transparent',
    contextTag: 'text-terracotta',
  },
  cobalt: {
    divider: 'bg-cobalt',
    iconBg: 'bg-cobalt text-canvas',
    cardGlow: 'hover:shadow-[4px_4px_0px_#1c1815,0_0_28px_rgba(58,95,160,0.36)]',
    hoverSkill:
      'hover:bg-cobalt hover:text-canvas hover:border-ink hover:shadow-[2px_2px_0px_#1c1815,0_0_16px_rgba(58,95,160,0.48)]',
    hoverBadge: 'group-hover:bg-canvas/20 group-hover:text-canvas group-hover:border-transparent',
    contextTag: 'text-cobalt',
  },
  plum: {
    divider: 'bg-plum',
    iconBg: 'bg-plum text-canvas',
    cardGlow: 'hover:shadow-[4px_4px_0px_#1c1815,0_0_28px_rgba(140,59,102,0.36)]',
    hoverSkill:
      'hover:bg-plum hover:text-canvas hover:border-ink hover:shadow-[2px_2px_0px_#1c1815,0_0_16px_rgba(140,59,102,0.48)]',
    hoverBadge: 'group-hover:bg-canvas/20 group-hover:text-canvas group-hover:border-transparent',
    contextTag: 'text-plum',
  },
};

function CategoryIcon({ kind }: { kind: SkillCategory['icon'] }) {
  switch (kind) {
    case 'code':
      return <Code2 className="h-4 w-4" />;
    case 'database':
      return <Database className="h-4 w-4" />;
    case 'brain':
      return <Brain className="h-4 w-4" />;
    case 'languages':
      return <Languages className="h-4 w-4" />;
    default:
      return <Wrench className="h-4 w-4" />;
  }
}

interface SkillCategoryCardProps {
  category: SkillCategory;
  catIdx: number;
  selectedSkillName: string | null;
  onSelectSkill: (skill: SkillItem, accent: SkillCategory['accent']) => void;
}

function SkillCategoryCard({
  category,
  catIdx,
  selectedSkillName,
  onSelectSkill,
}: SkillCategoryCardProps) {
  const theme = ACCENT_MAP[category.accent];
  const headerIconMagnetic = useMagneticIcon(5, 9);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: catIdx * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={headerIconMagnetic.handlers.onMouseMove}
      onMouseEnter={headerIconMagnetic.handlers.onMouseEnter}
      onMouseLeave={headerIconMagnetic.handlers.onMouseLeave}
      className={`group/cat rounded-xl border-2 border-ink bg-paper p-5 sm:p-6 shadow-[4px_4px_0px_#1c1815] transition-shadow duration-200 ${theme.cardGlow}`}
    >
      {/* Category Header */}
      <div className="flex items-center gap-3">
        <motion.span
          style={headerIconMagnetic.iconStyle}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-ink transition-shadow duration-150 group-hover/cat:shadow-[2px_2px_0px_#1c1815] ${theme.iconBg}`}
        >
          <span className="inline-flex transition-transform duration-200 ease-out group-hover/cat:-rotate-12 group-hover/cat:scale-110">
            <CategoryIcon kind={category.icon} />
          </span>
        </motion.span>
        <h3 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-ink">
          {category.title}
        </h3>
      </div>

      {/* Colored Accent Rule */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.42,
          delay: 0.08 + catIdx * 0.05,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`mt-4 h-[2px] w-full origin-left ${theme.divider}`}
      />

      {/* Skill Buttons: colored ONLY on hover, neutral at rest */}
      <div className="mt-5 flex flex-wrap gap-2.5">
        {category.skills.map((skill) => {
          const isInspected = selectedSkillName === skill.name;
          return (
            <motion.button
              key={skill.name}
              type="button"
              whileHover={{ y: -2.5, scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              onClick={() => onSelectSkill(skill, category.accent)}
              aria-pressed={isInspected}
              className={`group inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-medium bg-canvas text-ink transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isInspected ? 'border-ink ring-1 ring-ink' : 'border-ink/25'
              } ${theme.hoverSkill}`}
            >
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded border border-hairline bg-paper px-1 font-mono text-[10px] font-bold text-ink-muted transition-all duration-200 ease-out group-hover:scale-115 group-hover:-rotate-6 ${theme.hoverBadge}`}
              >
                {skill.badge}
              </span>
              <span>{skill.name}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<{
    skill: SkillItem;
    accent: SkillCategory['accent'];
  } | null>(null);

  const handleSkillClick = (skill: SkillItem, accent: SkillCategory['accent']) => {
    if (selectedSkill?.skill.name === skill.name) {
      setSelectedSkill(null);
    } else {
      setSelectedSkill({ skill, accent });
    }
  };

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-14 border-b border-hairline scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center rounded border border-ink bg-marigold px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-ink">
            04
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Skills
          </h2>
        </div>
        <p className="mt-2 text-sm text-ink-muted">
          Hover over a skill to highlight it, or click any skill to see where I&apos;ve
          used it or my current proficiency in the detail bar between the rows.
        </p>
      </motion.div>

      {/* Top Row: 2 Skill Boxes */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {TOP_CATEGORIES.map((category, idx) => (
          <SkillCategoryCard
            key={category.id}
            category={category}
            catIdx={idx}
            selectedSkillName={selectedSkill?.skill.name ?? null}
            onSelectSkill={handleSkillClick}
          />
        ))}
      </div>

      {/* Middle Skill Detail Slot — always visible between top & bottom rows */}
      <div className="my-6">
        <AnimatePresence mode="wait">
          {selectedSkill ? (
            <motion.div
              key={selectedSkill.skill.name}
              initial={{ opacity: 0, y: -6, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.99 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="group flex items-start justify-between gap-4 rounded-xl border-2 border-ink bg-paper px-5 py-4 shadow-[3px_3px_0px_#1c1815]"
            >
              <div className="flex items-start gap-3">
                <MagneticIcon strength={3} hoverScale={1.25} hoverRotate={22} className="mt-0.5 inline-flex shrink-0">
                  <Sparkles
                    className={`h-4 w-4 ${ACCENT_MAP[selectedSkill.accent].contextTag}`}
                  />
                </MagneticIcon>
                <p className="text-sm leading-relaxed text-ink">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    {selectedSkill.skill.name}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-ink-muted">
                    —
                  </span>
                  <span>{selectedSkill.skill.context}</span>
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.18 }}
                onClick={() => setSelectedSkill(null)}
                aria-label="Close skill note"
                className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-hairline bg-canvas text-ink-muted hover:border-ink hover:text-ink cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </motion.button>
            </motion.div>
          ) : (
            <div className="group flex items-center gap-2.5 rounded-xl border border-dashed border-ink/35 bg-paper/45 px-5 py-3 text-xs font-mono text-ink-muted">
              <MagneticIcon strength={3} hoverScale={1.25} hoverRotate={22} className="inline-flex shrink-0">
                <Sparkles className="h-3.5 w-3.5 text-terracotta transition-transform duration-300 group-hover:rotate-45" />
              </MagneticIcon>
              <span>
                Click any skill from the boxes above or below to view project usage and
                proficiency notes here.
              </span>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Row: 3 Separate Boxes (AI & Data Science, Developer Tools, Spoken Languages) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {BOTTOM_CATEGORIES.map((category, idx) => (
          <SkillCategoryCard
            key={category.id}
            category={category}
            catIdx={idx + 2}
            selectedSkillName={selectedSkill?.skill.name ?? null}
            onSelectSkill={handleSkillClick}
          />
        ))}
      </div>
    </section>
  );
}
