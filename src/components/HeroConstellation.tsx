import { motion, useReducedMotion } from 'motion/react';
import { MouseEvent, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

type HudMode = 'backend' | 'security' | 'web';

const HUD_MODES: { id: HudMode; label: string }[] = [
  { id: 'backend', label: 'Backend' },
  { id: 'security', label: 'AI Security' },
  { id: 'web', label: 'Web' },
];

const TERMINAL_STEPS = [
  'training model...',
  'scan complete ✓',
  '0 vulnerabilities',
];

const KEYBOARD_GLOW_SPOTS = [
  { x: 132, y: 369, c: '#F6B73C' },
  { x: 145, y: 369, c: '#53A8C8' },
  { x: 158, y: 369, c: '#E56B45' },
  { x: 171, y: 369, c: '#F6B73C' },
  { x: 184, y: 369, c: '#BCECD6' },
  { x: 197, y: 369, c: '#53A8C8' },
  { x: 210, y: 369, c: '#F6B73C' },
  { x: 223, y: 369, c: '#E56B45' },
  { x: 236, y: 369, c: '#53A8C8' },
];

const BACKEND_BAR_POSITIONS = [
  { x: 277, y: 294, h: 15, c: '#F6B73C' },
  { x: 287.5, y: 288, h: 21, c: '#53A8C8' },
  { x: 298, y: 291, h: 18, c: '#F6B73C' },
  { x: 308.5, y: 284, h: 25, c: '#53A8C8' },
  { x: 319, y: 290, h: 19, c: '#F6B73C' },
  { x: 329.5, y: 287, h: 22, c: '#53A8C8' },
  { x: 340, y: 281, h: 28, c: '#F6B73C' },
  { x: 350.5, y: 289, h: 20, c: '#53A8C8' },
];

export function HeroConstellation() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      viewBox="0 0 1200 560"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="#CFC0A3" strokeWidth="1">
        <line x1="80" y1="90" x2="240" y2="170" />
        <line x1="240" y1="170" x2="410" y2="95" />
        <line x1="410" y1="95" x2="540" y2="220" />
        <line x1="240" y1="170" x2="320" y2="340" />
        <line x1="320" y1="340" x2="540" y2="220" />
        <line x1="540" y1="220" x2="730" y2="115" />
        <line x1="730" y1="115" x2="920" y2="205" />
        <line x1="920" y1="205" x2="1110" y2="90" />
        <line x1="730" y1="115" x2="660" y2="370" />
        <line x1="660" y1="370" x2="920" y2="205" />
        <line x1="660" y1="370" x2="1040" y2="440" />
        <line x1="320" y1="340" x2="140" y2="450" />
        <line x1="320" y1="340" x2="510" y2="465" />
      </g>
      <g fill="#B9A682">
        <circle cx="80" cy="90" r="3" />
        <circle cx="240" cy="170" r="3.5" fill="#D95D24" opacity="0.6" />
        <circle cx="410" cy="95" r="2.5" />
        <circle cx="540" cy="220" r="3" />
        <circle cx="320" cy="340" r="3.5" fill="#F2B705" opacity="0.8" />
        <circle cx="730" cy="115" r="3" />
        <circle cx="920" cy="205" r="3" fill="#3D7A5A" opacity="0.65" />
        <circle cx="1110" cy="90" r="2.5" />
        <circle cx="660" cy="370" r="3" />
        <circle cx="1040" cy="440" r="2.5" />
        <circle cx="140" cy="450" r="2.5" />
        <circle cx="510" cy="465" r="3" />
      </g>
    </svg>
  );
}

export function HeroPortraitCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [hudMode, setHudMode] = useState<HudMode>('backend');
  const [isHovered, setIsHovered] = useState(false);
  const [cursorNorm, setCursorNorm] = useState({ x: 0.2, y: 0 });
  const [termIdx, setTermIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(TERMINAL_STEPS[0].length);
  const [activeKey, setActiveKey] = useState(2);
  const [threatPing, setThreatPing] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);

  // Typing loop synced with keyboard glow highlights
  useEffect(() => {
    if (prefersReduced) return;

    let stepIndex = 0;
    let charCount = 0;
    let pauseTicks = 0;

    const timer = window.setInterval(() => {
      const target = TERMINAL_STEPS[stepIndex];
      if (charCount < target.length) {
        charCount += 1;
        setTypedChars(charCount);
        setActiveKey((prev) => (prev + 2 + (charCount % 4)) % KEYBOARD_GLOW_SPOTS.length);
      } else {
        pauseTicks += 1;
        if (pauseTicks > 14) {
          stepIndex = (stepIndex + 1) % TERMINAL_STEPS.length;
          charCount = 0;
          pauseTicks = 0;
          setTermIdx(stepIndex);
          setTypedChars(0);
        }
      }
    }, 85);

    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  // Occasional threat-detected ping and playful micro-glitch
  useEffect(() => {
    if (prefersReduced) return;

    const threatTimer = window.setInterval(() => {
      setThreatPing(true);
      window.setTimeout(() => setThreatPing(false), 1200);
    }, 4500);

    const glitchTimer = window.setInterval(() => {
      setGlitchActive(true);
      window.setTimeout(() => setGlitchActive(false), 180);
    }, 3900);

    return () => {
      window.clearInterval(threatTimer);
      window.clearInterval(glitchTimer);
    };
  }, [prefersReduced]);

  // Global cursor parallax tracking for character & floating robot companion
  useEffect(() => {
    if (prefersReduced) return;

    const handleWindowMove = (e: globalThis.MouseEvent) => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.44;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const maxDist = 280;
      setCursorNorm({
        x: Math.max(-1, Math.min(1, dx / maxDist)),
        y: Math.max(-1, Math.min(1, dy / maxDist)),
      });
    };

    window.addEventListener('mousemove', handleWindowMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleWindowMove);
  }, [prefersReduced]);

  // Hover across the card smoothly switches HUD modes (Backend / AI Security / Web)
  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = (e.clientX - rect.left) / rect.width;
    if (ratio < 0.34) {
      setHudMode('backend');
    } else if (ratio < 0.67) {
      setHudMode('security');
    } else {
      setHudMode('web');
    }
  };

  const handleCardMouseEnter = () => {
    setIsHovered(true);
    setHudMode((prev) =>
      prev === 'backend' ? 'security' : prev === 'security' ? 'web' : 'backend'
    );
  };

  const handleCardMouseLeave = () => {
    setIsHovered(false);
    setHudMode('backend');
  };

  const currentTerminalLine = TERMINAL_STEPS[termIdx].slice(0, typedChars);

  return (
    <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none lg:h-full flex items-center justify-center">
      <div ref={cardRef} className="relative w-full max-w-[410px]">
        {/* Offset solid structural back-plate */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl border border-ink bg-marigold"
        />

        <div
          onMouseEnter={handleCardMouseEnter}
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
          className="group relative overflow-hidden rounded-xl border-2 border-ink bg-paper p-4 sm:p-5 transition-shadow duration-200 hover:shadow-[0_0_28px_rgba(242,183,5,0.45)]"
        >
          {/* Warm Textured Digital-Art Canvas matching all custom illustrations */}
          <div className="relative aspect-[4/4.45] w-full overflow-hidden rounded-lg border-2 border-[#2A1612] bg-[#FAF2E6]">
            <svg
              viewBox="0 0 380 420"
              className="h-full w-full select-none"
              role="img"
              aria-label="Digital art animation featuring centered Laya typing in her Chikankari kurti and dupatta alongside her zsh terminal, dbg ok robot companion, AI Security shield, glowing neural network, and interactive HUD"
            >
              <defs>
                {/* Organic charcoal / brush-pen line displacement for cohesive hand-drawn digital art */}
                <filter id="brushInk" x="-8%" y="-8%" width="116%" height="116%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.045"
                    numOctaves="2"
                    seed="7"
                    result="noise"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale="1.6"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>

                {/* Subtle sketchbook paper grain */}
                <filter id="paperGrain" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.72"
                    numOctaves="3"
                    stitchTiles="stitch"
                    result="grain"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.22  0 0 0 0.05 0"
                  />
                </filter>

                <radialGradient id="artWarmAura" cx="50%" cy="56%" r="48%">
                  <stop offset="0%" stopColor="#F6B73C" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="#E56B45" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#FAF2E6" stopOpacity="0" />
                </radialGradient>

                <linearGradient id="artShieldScan" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#53A8C8" stopOpacity="0" />
                  <stop offset="50%" stopColor="#53A8C8" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#53A8C8" stopOpacity="0" />
                </linearGradient>

                <clipPath id="artShieldClip">
                  <path d="M50 28 L80 38 L80 63 C80 81 65 93 50 99 C35 93 20 81 20 63 L20 38 Z" />
                </clipPath>

                <clipPath id="artHudClip">
                  <rect x="260" y="228" width="112" height="100" rx="13" />
                </clipPath>
              </defs>

              {/* Cozy Hand-Inked Digital-Art Studio Wall & Sunlit Alcove Background */}
              <rect x="0" y="0" width="380" height="360" fill="#EFE0C6" />
              {/* Subtle vertical textured studio wall paneling */}
              <g stroke="#E0CCA9" strokeWidth="1" opacity="0.6">
                {[38, 76, 304, 342].map((x) => (
                  <line key={`wall-${x}`} x1={x} y1="0" x2={x} y2="358" />
                ))}
              </g>
              {/* Soft sunlit cream arch alcove behind Laya (keeps her cream kurti & eyes crisp!) */}
              <path
                d="M52 360 L52 152 A138 138 0 0 1 328 152 L328 360 Z"
                fill="#FAF2E6"
                stroke="#D4B78E"
                strokeWidth="2.2"
              />
              <path
                d="M62 360 L62 154 A128 128 0 0 1 318 154 L318 360 Z"
                fill="none"
                stroke="#E8D6BA"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* Subtle Hand-Sketched Blueprint Grid Inside Arch */}
              <g stroke="#EADBC4" strokeWidth="0.75" strokeDasharray="3 5" opacity="0.8">
                {[96, 144, 192, 240, 288].map((x) => (
                  <line key={`vx-${x}`} x1={x} y1="40" x2={x} y2="356" />
                ))}
                {[52, 104, 156, 208, 260, 312].map((y) => (
                  <line key={`hy-${y}`} x1="56" y1={y} x2="324" y2={y} />
                ))}
              </g>

              {/* Subtle Floating Studio Sparkles & Stars */}
              <g fill="#F6B73C" opacity="0.55">
                <circle cx="98" cy="128" r="2.2" />
                <circle cx="274" cy="146" r="2.5" />
                <circle cx="74" cy="186" r="1.8" fill="#E56B45" />
                <circle cx="302" cy="198" r="2" fill="#53A8C8" />
              </g>

              {/* Warm Gouache Aura Behind Character */}
              <circle cx="190" cy="252" r="138" fill="url(#artWarmAura)" />

              {/* Cozy Honey-Wood Studio Desk Surface + Cream Desk Mat */}
              <g>
                <rect x="0" y="358" width="380" height="62" fill="#DFBE92" />
                <line x1="0" y1="358" x2="380" y2="358" stroke="#2A1612" strokeWidth="2.2" />
                {/* Subtle hand-drawn wood grain lines */}
                <g stroke="#C69E6B" strokeWidth="1.2" strokeLinecap="round" opacity="0.7">
                  <path d="M16 376 Q64 374 102 377" fill="none" />
                  <path d="M294 374 Q338 377 368 374" fill="none" />
                  <path d="M28 398 Q82 401 124 397" fill="none" />
                  <path d="M266 402 Q318 399 362 403" fill="none" />
                </g>
                {/* Warm Cream Desk Pad Under Her Keyboard & Sleeves */}
                <rect
                  x="92"
                  y="362"
                  width="196"
                  height="36"
                  rx="10"
                  fill="#FAF2E6"
                  stroke="#C9AB84"
                  strokeWidth="1.5"
                />
              </g>

              {/* Cozy Left Desk Mug with Gentle Steam */}
              <g filter="url(#brushInk)">
                <ellipse cx="44" cy="368" rx="18" ry="4" fill="#2A1612" opacity="0.14" />
                <path
                  d="M56 341 C65 341, 65 356, 56 356"
                  fill="none"
                  stroke="#2A1612"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <rect
                  x="30"
                  y="335"
                  width="27"
                  height="30"
                  rx="5"
                  fill="#FFF8EC"
                  stroke="#2A1612"
                  strokeWidth="2.1"
                />
                <rect x="31" y="345" width="25" height="9" fill="#E56B45" opacity="0.9" />
                {!prefersReduced && (
                  <motion.path
                    d="M39 330 Q35 322 41 315 M48 330 Q52 321 46 313"
                    fill="none"
                    stroke="#C7A680"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    animate={{ y: [-2, -6, -2], opacity: [0.35, 0.75, 0.35] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </g>

              {/* Cozy Right Desk Potted Succulent */}
              <g filter="url(#brushInk)">
                <ellipse cx="338" cy="368" rx="17" ry="4" fill="#2A1612" opacity="0.14" />
                {/* Terracotta pot */}
                <polygon
                  points="324,344 352,344 348,365 328,365"
                  fill="#E56B45"
                  stroke="#2A1612"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                <rect
                  x="322"
                  y="339"
                  width="32"
                  height="6"
                  rx="2"
                  fill="#F0805B"
                  stroke="#2A1612"
                  strokeWidth="1.9"
                />
                {/* Sage leaves */}
                <path
                  d="M338 339 C330 326, 322 329, 328 339 Z"
                  fill="#4C8664"
                  stroke="#2A1612"
                  strokeWidth="1.8"
                />
                <path
                  d="M338 339 C346 326, 354 329, 348 339 Z"
                  fill="#4C8664"
                  stroke="#2A1612"
                  strokeWidth="1.8"
                />
                <path
                  d="M338 339 C332 320, 344 320, 338 339 Z"
                  fill="#67A47F"
                  stroke="#2A1612"
                  strokeWidth="1.8"
                />
              </g>

              {/* Sketchy Dashed Data Conduits Linking Shield <-> Terminal <-> Bot <-> HUD <-> Sleeve */}
              <g fill="none" strokeWidth="1.9" strokeDasharray="5 4" filter="url(#brushInk)">
                <path
                  d="M82 54 C96 54, 98 46, 112 46 L268 46 C280 46, 284 70, 296 80"
                  stroke="#53A8C8"
                  opacity="0.72"
                />
                <path
                  d="M50 100 L50 144 C50 172, 28 184, 28 214 L46 280 C56 306, 84 316, 114 324"
                  stroke="#4C8664"
                  opacity="0.72"
                />
                <path
                  d="M328 124 C328 158, 320 190, 316 228"
                  stroke="#E56B45"
                  opacity="0.74"
                />
              </g>

              {/* Animated Ink-Ringed Gouache Sparks / Data Packets */}
              {!prefersReduced && (
                <g>
                  <circle r="3.6" fill="#53A8C8" stroke="#2A1612" strokeWidth="1.1">
                    <animateMotion
                      dur="2.8s"
                      repeatCount="indefinite"
                      path="M82 54 C96 54, 98 46, 112 46 L268 46 C280 46, 284 70, 296 80"
                    />
                  </circle>
                  <circle r="3.5" fill="#F6B73C" stroke="#2A1612" strokeWidth="1.1">
                    <animateMotion
                      dur="2.6s"
                      repeatCount="indefinite"
                      path="M50 100 L50 144 C50 172, 28 184, 28 214 L46 280 C56 306, 84 316, 114 324"
                    />
                  </circle>
                  <circle r="3.3" fill="#E56B45" stroke="#2A1612" strokeWidth="1.1">
                    <animateMotion
                      dur="2.2s"
                      repeatCount="indefinite"
                      path="M328 124 C328 158, 320 190, 316 228"
                    />
                  </circle>
                </g>
              )}

              {/* 1. AI SECURITY CIRCUIT SHIELD (Top-Left, Matched to Digital Art Style) */}
              <g filter="url(#brushInk)">
                {threatPing && (
                  <motion.path
                    initial={{ opacity: 0.9, scale: 0.95 }}
                    animate={{ opacity: 0, scale: 1.2 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    style={{ transformOrigin: '50px 62px' }}
                    d="M50 22 L86 34 L86 64 C86 86 68 100 50 107 C32 100 14 86 14 64 L14 34 Z"
                    fill="none"
                    stroke="#E56B45"
                    strokeWidth="2.8"
                  />
                )}

                <path
                  d="M50 28 L80 38 L80 63 C80 81 65 93 50 99 C35 93 20 81 20 63 L20 38 Z"
                  fill={threatPing ? '#FCE2D4' : '#DCEFE3'}
                  stroke="#2A1612"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                <g stroke="#2A1612" strokeWidth="1.5" fill="none" strokeLinecap="round">
                  <path d="M50 38 L50 84" />
                  <path d="M34 50 L42 50 L50 58 L58 50 L66 50" />
                  <path d="M32 68 L41 68 L50 75 L59 68 L68 68" />
                  <circle cx="34" cy="50" r="2.2" fill="#53A8C8" />
                  <circle cx="66" cy="50" r="2.2" fill="#53A8C8" />
                  <circle
                    cx="50"
                    cy="63"
                    r="3.2"
                    fill={threatPing ? '#E56B45' : '#F6B73C'}
                  />
                </g>

                {!prefersReduced && (
                  <g clipPath="url(#artShieldClip)">
                    <motion.rect
                      x="16"
                      width="68"
                      height="14"
                      fill="url(#artShieldScan)"
                      animate={{ y: [22, 92, 22] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </g>
                )}

                <g transform="translate(6, 106)">
                  <rect
                    x="0"
                    y="0"
                    width="88"
                    height="19"
                    rx="6"
                    fill={threatPing ? '#E56B45' : '#4C8664'}
                    stroke="#2A1612"
                    strokeWidth="2"
                  />
                  <text
                    x="44"
                    y="12.5"
                    textAnchor="middle"
                    fill="#FFF8EC"
                    fontSize="7.4"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {threatPing ? '! THREAT DETECTED' : 'SHIELD: ACTIVE'}
                  </text>
                </g>
              </g>

              {/* 2. USER'S CUSTOM TERMINAL ARTWORK (image_3252232b.png) + LIVE CYCLING LINE */}
              <motion.g
                animate={
                  prefersReduced
                    ? undefined
                    : glitchActive
                      ? { x: [0, -2, 2, 0], y: [0, -1, 0] }
                      : { y: [0, -1.8, 0] }
                }
                transition={
                  glitchActive
                    ? { duration: 0.16 }
                    : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <image
                  href="/assets/aistudio/image_3252232b.png"
                  x="107"
                  y="10"
                  width="166"
                  height="84"
                  style={{ mixBlendMode: 'multiply' }}
                  preserveAspectRatio="xMidYMid meet"
                />
                {/* Live typing overlay replacing line 2 seamlessly inside the terminal slate */}
                <rect x="127" y="60" width="112" height="15" rx="2" fill="#241712" />
                <text
                  x="129"
                  y="71"
                  fill="#BCECD6"
                  fontSize="8.2"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  &gt; {currentTerminalLine}
                  <tspan fill="#F6B73C">{!prefersReduced ? '_' : ''}</tspan>
                </text>
              </motion.g>

              {/* 3. USER'S CUSTOM FLOATING COMPANION BOT (image_ab1f9671.png) */}
              <motion.g
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: [-4, 4, -4],
                        rotate: [-1.5 + cursorNorm.x * 2, 1.5 + cursorNorm.x * 2, -1.5 + cursorNorm.x * 2],
                        x: cursorNorm.x * 3,
                      }
                }
                transition={{
                  y: { duration: 3.1, repeat: Infinity, ease: 'easeInOut' },
                  rotate: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                  x: { type: 'spring', stiffness: 120, damping: 18 },
                }}
                style={{ transformOrigin: '328px 80px' }}
              >
                <ellipse cx="328" cy="129" rx="18" ry="3.8" fill="#2A1612" opacity="0.14" />
                <image
                  href="/assets/aistudio/image_ab1f9671.png"
                  x="283"
                  y="34"
                  width="90"
                  height="90"
                  style={{ mixBlendMode: 'multiply' }}
                  preserveAspectRatio="xMidYMid meet"
                />
                {/* Animated twinkle on its golden antenna bulb */}
                {!prefersReduced && (
                  <motion.circle
                    cx="328"
                    cy="48"
                    r="6"
                    fill="#F6B73C"
                    animate={{ opacity: [0, 0.45, 0], scale: [0.8, 1.35, 0.8] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '328px 48px' }}
                  />
                )}
              </motion.g>

              {/* 4. NEURAL NETWORK OF GLOWING NODES (Mid-Left, Linked to Left Sleeve) */}
              <g filter="url(#brushInk)">
                <g stroke="#2A1612" strokeWidth="1.6" opacity="0.78" strokeLinecap="round">
                  <line x1="20" y1="222" x2="48" y2="236" />
                  <line x1="48" y1="236" x2="70" y2="218" />
                  <line x1="20" y1="222" x2="26" y2="270" />
                  <line x1="48" y1="236" x2="54" y2="284" />
                  <line x1="70" y1="218" x2="54" y2="284" />
                  <line x1="26" y1="270" x2="54" y2="284" />
                  <line x1="54" y1="284" x2="114" y2="324" strokeDasharray="4 4" stroke="#4C8664" />
                </g>

                {[
                  { cx: 20, cy: 222, r: 4.5, fill: '#F6B73C', delay: 0 },
                  { cx: 48, cy: 236, r: 5.5, fill: '#53A8C8', delay: 0.4 },
                  { cx: 70, cy: 218, r: 4.2, fill: '#4C8664', delay: 0.8 },
                  { cx: 26, cy: 270, r: 4.5, fill: '#E56B45', delay: 1.1 },
                  { cx: 54, cy: 284, r: 5.5, fill: '#F6B73C', delay: 0.6 },
                ].map((node, i) => (
                  <g key={i}>
                    {!prefersReduced && (
                      <motion.circle
                        cx={node.cx}
                        cy={node.cy}
                        r={node.r * 1.9}
                        fill={node.fill}
                        animate={{ opacity: [0.16, 0.45, 0.16], scale: [0.9, 1.25, 0.9] }}
                        transition={{
                          duration: 2.2,
                          delay: node.delay,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                      />
                    )}
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={node.r}
                      fill={node.fill}
                      stroke="#2A1612"
                      strokeWidth="1.8"
                    />
                  </g>
                ))}
              </g>

              {/* 5. CENTERED CHARACTER (image_5843c0e7.png) WITH NATURAL UNMODIFIED EYES, TYPING & CURSOR TILT */}
              <motion.g
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: [0, -2.5, 0, -1.5, 0],
                        x: cursorNorm.x * 3.8,
                        rotate: cursorNorm.x * 2.6,
                      }
                }
                transition={{
                  y: { duration: 1.35, repeat: Infinity, ease: 'easeInOut' },
                  x: { type: 'spring', stiffness: 135, damping: 16 },
                  rotate: { type: 'spring', stiffness: 135, damping: 16 },
                }}
                style={{ transformOrigin: '190px 320px' }}
              >
                {/* Centered Desk Shadow Below Keyboard */}
                <ellipse cx="190" cy="385" rx="76" ry="7.5" fill="#2A1612" opacity="0.16" />

                <image
                  href="/assets/aistudio/image_5843c0e7.png"
                  x="86"
                  y="148"
                  width="208"
                  height="238"
                  style={{ mixBlendMode: 'multiply' }}
                  preserveAspectRatio="xMidYMid meet"
                />

                {/* Animated Keycap Lights Directly Over Her Drawn Keyboard Keys */}
                {!prefersReduced &&
                  KEYBOARD_GLOW_SPOTS.map((spot, idx) => {
                    const isLit = idx === activeKey || (idx + 4) % KEYBOARD_GLOW_SPOTS.length === activeKey;
                    return (
                      <rect
                        key={idx}
                        x={spot.x}
                        y={spot.y}
                        width="8.5"
                        height="4.2"
                        rx="1.5"
                        fill={spot.c}
                        opacity={isLit ? 0.85 : 0}
                      />
                    );
                  })}

                {/* Playful Animated Shimmer Over Her Top Burst Wedges & Gold Bangles */}
                {!prefersReduced && (
                  <g>
                    <motion.circle
                      cx="116"
                      cy="173"
                      r="3"
                      fill="#F6B73C"
                      animate={{ opacity: [0.15, 0.75, 0.15], scale: [0.8, 1.3, 0.8] }}
                      transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ transformOrigin: '116px 173px' }}
                    />
                    <motion.circle
                      cx="148"
                      cy="352"
                      r="2.8"
                      fill="#F6B73C"
                      animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.85, 1.35, 0.85] }}
                      transition={{ duration: 1.9, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ transformOrigin: '148px 352px' }}
                    />
                  </g>
                )}
              </motion.g>

              {/* 6. FLOATING DIGITAL-ART HUD PANEL (Backend Artwork image_418c25df.png + AI Security & Web Modes on Hover) */}
              <g
                clipPath="url(#artHudClip)"
                transform={glitchActive ? 'translate(2, -1)' : undefined}
              >
                {/* MODE 1: USER'S CUSTOM BACKEND HUD (image_418c25df.png) + LIVE PULSING BARS */}
                {hudMode === 'backend' && (
                  <g>
                    <image
                      href="/assets/aistudio/image_418c25df.png"
                      x="260"
                      y="228"
                      width="112"
                      height="100"
                      style={{ mixBlendMode: 'multiply' }}
                      preserveAspectRatio="xMidYMid meet"
                    />
                    {/* Animated live bar highlights pulsing gently over the artwork's chart */}
                    {!prefersReduced &&
                      BACKEND_BAR_POSITIONS.map((bar, idx) => (
                        <motion.rect
                          key={idx}
                          x={bar.x}
                          y={bar.y}
                          width="6.2"
                          height={bar.h}
                          rx="2.6"
                          fill={bar.c}
                          animate={{ opacity: [0.05, 0.36, 0.05], scaleY: [0.94, 1.06, 0.94] }}
                          transition={{
                            duration: 1.5,
                            delay: idx * 0.14,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          style={{ transformOrigin: `${bar.x + 3.1}px ${bar.y + bar.h}px` }}
                        />
                      ))}
                  </g>
                )}

                {/* MODE 2: AI SECURITY (Matched Thick Marigold & Espresso Ink Digital Art Style) */}
                {hudMode === 'security' && (
                  <g filter="url(#brushInk)">
                    <rect
                      x="262"
                      y="230"
                      width="108"
                      height="96"
                      rx="13"
                      fill="#241712"
                      stroke="#F6B73C"
                      strokeWidth="3"
                    />
                    <text x="270" y="246" fill="#FFF8EC" fontSize="7.4" fontFamily="monospace" fontWeight="bold">
                      MODE: AI SECURITY
                    </text>
                    <circle cx="359" cy="243" r="3" fill="#A6E3B9" />
                    <line x1="269" y1="252" x2="363" y2="252" stroke="#D5C3AA" strokeWidth="1.1" />

                    <path
                      d="M284 259 L297 264 L297 278 C297 286 290 292 284 295 C278 292 271 286 271 278 L271 264 Z"
                      fill="#224432"
                      stroke="#BCECD6"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M279 277 L283 281 L291 272"
                      fill="none"
                      stroke="#BCECD6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <text x="304" y="270" fill="#BCECD6" fontSize="7.2" fontFamily="monospace" fontWeight="bold">
                      ROBUST: OK
                    </text>
                    <text x="304" y="281" fill="#F2E4CE" fontSize="6.4" fontFamily="monospace">
                      L2 ε = 0.03
                    </text>
                    <text x="304" y="291" fill="#F2E4CE" fontSize="6.4" fontFamily="monospace">
                      0 EVASIONS
                    </text>
                    <rect x="270" y="302" width="90" height="7" rx="3.5" fill="#3B2923" stroke="#4C8664" strokeWidth="1" />
                    <rect x="272" y="303.5" width="70" height="4" rx="2" fill="#BCECD6" />
                    <text x="270" y="319" fill="#DECBB4" fontSize="6.2" fontFamily="monospace">
                      PIPELINE SANITIZER ON
                    </text>
                  </g>
                )}

                {/* MODE 3: WEB UI (Matched Thick Marigold & Espresso Ink Digital Art Style) */}
                {hudMode === 'web' && (
                  <g filter="url(#brushInk)">
                    <rect
                      x="262"
                      y="230"
                      width="108"
                      height="96"
                      rx="13"
                      fill="#241712"
                      stroke="#F6B73C"
                      strokeWidth="3"
                    />
                    <text x="270" y="246" fill="#FFF8EC" fontSize="7.4" fontFamily="monospace" fontWeight="bold">
                      MODE: WEB UI
                    </text>
                    <circle cx="359" cy="243" r="3" fill="#53A8C8" />
                    <line x1="269" y1="252" x2="363" y2="252" stroke="#D5C3AA" strokeWidth="1.1" />

                    <rect x="270" y="258" width="90" height="60" rx="5" fill="#1A100D" stroke="#53A8C8" strokeWidth="1.4" />
                    <rect x="274" y="262" width="82" height="8" rx="2" fill="#3B5B93" />
                    <circle cx="279" cy="266" r="1.8" fill="#F6B73C" />
                    <rect x="274" y="273" width="49" height="21" rx="2.5" fill="#36241E" stroke="#F6B73C" strokeWidth="1" />
                    <line x1="278" y1="280" x2="308" y2="280" stroke="#FFF8EC" strokeWidth="2" strokeLinecap="round" />
                    <line x1="278" y1="286" x2="316" y2="286" stroke="#C5B39E" strokeWidth="1.4" strokeLinecap="round" />
                    <rect x="326" y="273" width="30" height="21" rx="2.5" fill="#E56B45" />
                    <rect x="274" y="297" width="25" height="17" rx="2.5" fill="#36241E" stroke="#BCECD6" strokeWidth="1" />
                    <rect x="302.5" y="297" width="25" height="17" rx="2.5" fill="#36241E" stroke="#BCECD6" strokeWidth="1" />
                    <rect x="331" y="297" width="25" height="17" rx="2.5" fill="#36241E" stroke="#BCECD6" strokeWidth="1" />
                  </g>
                )}

                {/* Continuous Subtle Holographic Scanline Across HUD */}
                {!prefersReduced && (
                  <motion.rect
                    x="260"
                    width="112"
                    height="6"
                    fill="#53A8C8"
                    opacity="0.18"
                    animate={{ y: [228, 322, 228] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
                  />
                )}
              </g>

              {/* Subtle paper grain overlay across entire composition */}
              <rect
                x="0"
                y="0"
                width="380"
                height="420"
                filter="url(#paperGrain)"
                pointerEvents="none"
              />
            </svg>
          </div>

          {/* Interactive Mode Selector Strip + Caption inside frame */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label="HUD Workspace Mode"
              className="inline-flex items-center gap-1 rounded-md border border-hairline bg-canvas p-0.5"
            >
              {HUD_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={hudMode === m.id}
                  onMouseEnter={() => setHudMode(m.id)}
                  onClick={() => setHudMode(m.id)}
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    hudMode === m.id
                      ? 'bg-ink text-marigold'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
              <span>{isHovered ? 'HUD Interactive' : PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-ink">{PROFILE.degreeTag}</span>
            </div>
          </div>
        </div>

        {/* Floating corner markers */}
        <div className="pointer-events-none absolute left-3 -top-3 rounded-md border border-ink bg-canvas px-3 py-1.5 font-mono text-xs font-medium text-ink shadow-[2px_2px_0px_#1c1815]">
          Chennai, IN
        </div>
        <div className="pointer-events-none absolute right-3 bottom-12 rounded-md border border-ink bg-terracotta px-3 py-1.5 font-mono text-xs font-medium text-canvas shadow-[2px_2px_0px_#1c1815]">
          B.E. CSE &apos;28
        </div>
      </div>
    </div>
  );
}
