import { Award } from 'lucide-react';
import { motion } from 'motion/react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { CertificationItem } from '../types/portfolio';
import { MagneticIcon, useMagneticIcon } from './InteractiveIcon';

function IssuerLogo({ kind }: { kind: CertificationItem['logoKind'] }) {
  switch (kind) {
    case 'oracle':
      return (
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink bg-[#FFF5F3] transition-shadow duration-150 group-hover/cert:shadow-[2px_2px_0px_#1c1815]"
        >
          <svg
            viewBox="0 0 36 36"
            className="h-6 w-6 transition-transform duration-200 ease-out group-hover/cert:scale-110 group-hover/cert:-rotate-6"
          >
            <rect
              x="4"
              y="11"
              width="28"
              height="14"
              rx="7"
              fill="none"
              stroke="#C74634"
              strokeWidth="4.2"
            />
          </svg>
        </div>
      );
    case 'nptel':
      return (
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink bg-[#FFF8EB] transition-shadow duration-150 group-hover/cert:shadow-[2px_2px_0px_#1c1815]"
        >
          <svg
            viewBox="0 0 36 36"
            className="h-7 w-7 transition-transform duration-300 ease-out group-hover/cert:rotate-45 group-hover/cert:scale-110"
          >
            <circle cx="18" cy="18" r="13" fill="none" stroke="#B82925" strokeWidth="2.5" />
            <circle cx="18" cy="18" r="8" fill="#F2B705" stroke="#1C1815" strokeWidth="1.2" />
            <circle
              cx="18"
              cy="18"
              r="3.2"
              fill="#B82925"
              className="origin-center transition-transform duration-200 group-hover/cert:scale-125"
            />
          </svg>
        </div>
      );
    case 'cisco':
      return (
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink bg-[#0D274D] transition-shadow duration-150 group-hover/cert:shadow-[2px_2px_0px_#1c1815]"
        >
          <svg viewBox="0 0 36 36" className="h-6 w-6">
            <g stroke="#049FD9" strokeWidth="2.6" strokeLinecap="round">
              <line
                x1="7"
                y1="16"
                x2="7"
                y2="21"
                className="origin-bottom transition-transform duration-200 group-hover/cert:scale-y-125"
              />
              <line
                x1="12.5"
                y1="12"
                x2="12.5"
                y2="23"
                className="origin-bottom transition-transform duration-200 delay-75 group-hover/cert:scale-y-115"
              />
              <line
                x1="18"
                y1="9"
                x2="18"
                y2="24"
                className="origin-bottom transition-transform duration-200 delay-100 group-hover/cert:scale-y-110"
              />
              <line
                x1="23.5"
                y1="12"
                x2="23.5"
                y2="23"
                className="origin-bottom transition-transform duration-200 delay-75 group-hover/cert:scale-y-115"
              />
              <line
                x1="29"
                y1="16"
                x2="29"
                y2="21"
                className="origin-bottom transition-transform duration-200 group-hover/cert:scale-y-125"
              />
            </g>
          </svg>
        </div>
      );
    case 'paloalto':
      return (
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink bg-[#FFF4F0] transition-shadow duration-150 group-hover/cert:shadow-[2px_2px_0px_#1c1815]"
        >
          <svg
            viewBox="0 0 36 36"
            className="h-6 w-6 transition-transform duration-200 ease-out group-hover/cert:scale-110"
          >
            <g fill="#FA582D">
              <polygon
                points="8,18 16,10 20,14 12,22"
                className="transition-transform duration-200 group-hover/cert:-translate-x-0.5 group-hover/cert:-translate-y-0.5"
              />
              <polygon
                points="15,25 23,17 27,21 19,29"
                className="transition-transform duration-200 group-hover/cert:translate-x-0.5 group-hover/cert:translate-y-0.5"
              />
              <polygon
                points="16,12 24,4 28,8 20,16"
                className="transition-transform duration-200 group-hover/cert:translate-x-0.5 group-hover/cert:-translate-y-0.5"
              />
            </g>
          </svg>
        </div>
      );
    default:
      return (
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink bg-[#EEF6FC] transition-shadow duration-150 group-hover/cert:shadow-[2px_2px_0px_#1c1815]"
        >
          <svg
            viewBox="0 0 36 36"
            className="h-6 w-6 transition-transform duration-200 ease-out group-hover/cert:scale-110 group-hover/cert:rotate-6"
          >
            <circle cx="18" cy="18" r="11" fill="none" stroke="#007CC3" strokeWidth="2.8" />
            <text
              x="18"
              y="22"
              textAnchor="middle"
              fill="#007CC3"
              fontSize="11"
              fontFamily="sans-serif"
              fontWeight="bold"
            >
              In
            </text>
          </svg>
        </div>
      );
  }
}

function CertificationCard({
  cert,
  idx,
}: {
  cert: CertificationItem;
  idx: number;
}) {
  const logoMagnetic = useMagneticIcon(5, 8);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.35,
        delay: Math.min(idx * 0.035, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      onMouseMove={logoMagnetic.handlers.onMouseMove}
      onMouseEnter={logoMagnetic.handlers.onMouseEnter}
      onMouseLeave={logoMagnetic.handlers.onMouseLeave}
      className="group/cert flex items-center gap-3.5 rounded-xl border-2 border-ink bg-paper p-4 shadow-[3px_3px_0px_#1c1815] transition-all duration-200 hover:bg-canvas hover:shadow-[3px_3px_0px_#1c1815,0_0_24px_rgba(242,183,5,0.48)]"
    >
      <motion.div style={logoMagnetic.iconStyle} className="shrink-0">
        <IssuerLogo kind={cert.logoKind} />
      </motion.div>
      <div className="min-w-0">
        <h3 className="font-display text-sm sm:text-base font-bold leading-snug text-ink">
          {cert.title}
        </h3>
        <p className="mt-0.5 font-mono text-xs text-ink-muted truncate">
          {cert.issuer}
          {cert.meta ? ` · ${cert.meta}` : ''}
        </p>
      </div>
    </motion.div>
  );
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl px-6 py-14 border-b border-hairline scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center rounded border border-ink bg-marigold px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-ink">
              05
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
              Certifications
            </h2>
          </div>
          <p className="mt-2 text-sm text-ink-muted">
            Verified credentials across Java, Cybersecurity, AI, IoT, Blockchain, and Data Science
          </p>
        </div>

        <span className="group inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
          <MagneticIcon strength={3} hoverScale={1.25} hoverRotate={-15}>
            <Award className="h-4 w-4 text-marigold-deep" />
          </MagneticIcon>
          <span className="tabular-nums">{CERTIFICATIONS.length} Credentials</span>
        </span>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert, idx) => (
          <CertificationCard
            key={`${cert.issuer}-${cert.title}`}
            cert={cert}
            idx={idx}
          />
        ))}
      </div>
    </section>
  );
}
