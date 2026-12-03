import { motion } from 'motion/react';

const PHRASES = [
  '500+ DSA Problems',
  'Easwari Startup Peravai',
  'Content Writing',
  'Full-Stack Development',
  'Software Engineering',
  'AI Security',
  'Performing Arts',
  'Design Thinking',
  'Project Management',
];

export function MarqueeRibbon() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y-2 border-ink bg-ink py-3.5 text-canvas select-none"
    >
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 20,
            ease: 'linear',
          },
        }}
        className="flex w-max items-center whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.18em]"
      >
        {[0, 1].map((copyIdx) => (
          <div key={copyIdx} className="flex items-center gap-7 pr-7">
            {PHRASES.map((phrase, idx) => (
              <span key={`${copyIdx}-${phrase}`} className="inline-flex items-center gap-7">
                <span
                  className={
                    idx % 3 === 0
                      ? 'font-semibold text-marigold'
                      : idx % 3 === 1
                        ? 'text-canvas'
                        : 'text-[#F3B08D]'
                  }
                >
                  {phrase}
                </span>
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-terracotta" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
