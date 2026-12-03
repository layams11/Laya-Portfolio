import { useState } from 'react';

type KalaMode = 'vilambita' | 'madhyama' | 'druta';

const KALA_INFO: Record<
  KalaMode,
  { label: string; ratio: string; beatsPerCycle: number; pattern: string; codeEquivalent: string }
> = {
  vilambita: {
    label: '1st Speed · Vilambita (1x)',
    ratio: '1 syllable / beat',
    beatsPerCycle: 8,
    pattern: 'Ta . Di . Tom . Nam .',
    codeEquivalent: 'O(N) linear pass — one state transition per clock tick',
  },
  madhyama: {
    label: '2nd Speed · Madhyama (2x)',
    ratio: '2 syllables / beat',
    beatsPerCycle: 16,
    pattern: 'Ta Di Tom Nam Ta Di Tom Nam',
    codeEquivalent: 'Recursive split(n / 2) — double density inside the same frame',
  },
  druta: {
    label: '3rd Speed · Druta (4x)',
    ratio: '4 syllables / beat',
    beatsPerCycle: 32,
    pattern: 'Ta-Ka-Di-Mi Ta-Ka-Jo-Nu (×4)',
    codeEquivalent: '4-way branching tree — resolving cleanly back to base beat 1 (Sam)',
  },
};

export function KorvaiTreeDiagram() {
  const [kala, setKala] = useState<KalaMode>('madhyama');
  const active = KALA_INFO[kala];

  return (
    <div className="my-6 rounded-xl border-2 border-ink bg-paper p-5 shadow-[4px_4px_0px_#1c1815]">
      <div className="flex flex-col gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
            Diagram 01 · Tri-Kala Recursive Subdivision
          </p>
          <h3 className="mt-1 font-display text-lg font-bold text-ink">
            How an 8-Beat Adi Tala Branches Like a Recursion Tree
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Select Bharatanatyam speed"
          className="inline-flex flex-wrap gap-1 rounded-lg border border-hairline bg-canvas p-1"
        >
          {(['vilambita', 'madhyama', 'druta'] as KalaMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={kala === mode}
              onClick={() => setKala(mode)}
              className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                kala === mode
                  ? 'bg-ink text-canvas'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {mode === 'vilambita' ? '1x Speed' : mode === 'madhyama' ? '2x Speed' : '4x Speed'}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Recursion Tree */}
      <div className="mt-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 240"
          className="w-full min-w-[460px] h-auto"
          role="img"
          aria-label="Recursion tree comparing Adi Tala speed doubling to binary recursion"
        >
          {/* Root Node */}
          <rect x="235" y="12" width="170" height="36" rx="6" fill="#F2B705" stroke="#1C1815" strokeWidth="2" />
          <text x="320" y="34" textAnchor="middle" fill="#1C1815" fontSize="12" fontFamily="monospace" fontWeight="bold">
            Adi Tala (8 Beats)
          </text>

          {/* Level 1 Lines */}
          <line x1="320" y1="48" x2="170" y2="88" stroke="#1C1815" strokeWidth="1.8" />
          <line x1="320" y1="48" x2="470" y2="88" stroke="#1C1815" strokeWidth="1.8" />

          {/* Level 1 Nodes */}
          <rect
            x="95"
            y="88"
            width="150"
            height="34"
            rx="6"
            fill={kala === 'vilambita' ? '#D95D24' : '#FBF7EE'}
            stroke="#1C1815"
            strokeWidth="2"
          />
          <text
            x="170"
            y="109"
            textAnchor="middle"
            fill={kala === 'vilambita' ? '#FBF7EE' : '#1C1815'}
            fontSize="11"
            fontFamily="monospace"
            fontWeight="bold"
          >
            Laghu (4 Beats)
          </text>

          <rect
            x="395"
            y="88"
            width="150"
            height="34"
            rx="6"
            fill={kala === 'vilambita' ? '#D95D24' : '#FBF7EE'}
            stroke="#1C1815"
            strokeWidth="2"
          />
          <text
            x="470"
            y="109"
            textAnchor="middle"
            fill={kala === 'vilambita' ? '#FBF7EE' : '#1C1815'}
            fontSize="11"
            fontFamily="monospace"
            fontWeight="bold"
          >
            Drutam ×2 (4 Beats)
          </text>

          {/* Level 2 Lines */}
          <line x1="170" y1="122" x2="90" y2="164" stroke="#1C1815" strokeWidth="1.5" strokeDasharray={kala === 'vilambita' ? '4 4' : undefined} />
          <line x1="170" y1="122" x2="250" y2="164" stroke="#1C1815" strokeWidth="1.5" strokeDasharray={kala === 'vilambita' ? '4 4' : undefined} />
          <line x1="470" y1="122" x2="390" y2="164" stroke="#1C1815" strokeWidth="1.5" strokeDasharray={kala === 'vilambita' ? '4 4' : undefined} />
          <line x1="470" y1="122" x2="550" y2="164" stroke="#1C1815" strokeWidth="1.5" strokeDasharray={kala === 'vilambita' ? '4 4' : undefined} />

          {/* Level 2 Leaf Syllables */}
          {[
            { x: 30, label: 'Ta Ka', sub: '1–2' },
            { x: 190, label: 'Di Mi', sub: '3–4' },
            { x: 330, label: 'Ta Ka', sub: '5–6' },
            { x: 490, label: 'Jo Nu', sub: '7–8 → Sam' },
          ].map((leaf, idx) => {
            const highlighted =
              kala === 'druta' || (kala === 'madhyama' && idx % 2 === 0);
            return (
              <g key={leaf.sub}>
                <rect
                  x={leaf.x}
                  y="164"
                  width="120"
                  height="48"
                  rx="6"
                  fill={
                    kala === 'druta'
                      ? '#3D7A5A'
                      : highlighted
                        ? '#3A5FA0'
                        : '#FBF7EE'
                  }
                  stroke="#1C1815"
                  strokeWidth="1.8"
                />
                <text
                  x={leaf.x + 60}
                  y="185"
                  textAnchor="middle"
                  fill={kala === 'druta' || highlighted ? '#FBF7EE' : '#1C1815'}
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {leaf.label}
                </text>
                <text
                  x={leaf.x + 60}
                  y="202"
                  textAnchor="middle"
                  fill={kala === 'druta' || highlighted ? '#F2B705' : '#5A5147'}
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {kala === 'druta' ? `4× (${leaf.sub})` : leaf.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Speed Readout */}
      <div className="mt-4 grid grid-cols-1 gap-3 rounded-lg border border-hairline bg-canvas p-4 sm:grid-cols-3">
        <div>
          <div className="font-mono text-[11px] uppercase text-ink-muted">Active Speed</div>
          <div className="mt-0.5 font-mono text-xs font-semibold text-ink">{active.label}</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase text-ink-muted">Syllable Cadence</div>
          <div className="mt-0.5 font-mono text-xs font-semibold text-terracotta">
            {active.pattern}
          </div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase text-ink-muted">Algorithmic Parallel</div>
          <div className="mt-0.5 text-xs text-ink">{active.codeEquivalent}</div>
        </div>
      </div>
    </div>
  );
}

export function TalaStackDiagram() {
  return (
    <div className="my-6 rounded-xl border-2 border-ink bg-paper p-5 shadow-[4px_4px_0px_#1c1815]">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cobalt">
        Diagram 02 · Korvai Closure &amp; Call-Stack Return
      </p>
      <h3 className="mt-1 font-display text-lg font-bold text-ink">
        Landing on Sam (Beat 1) Mirrors Returning the Base-Case Invariant
      </h3>

      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
        {/* Left: Circular Adi Tala Cycle */}
        <div className="flex flex-col items-center">
          <svg
            viewBox="0 0 260 240"
            className="w-full max-w-[250px] h-auto"
            role="img"
            aria-label="Circular 8-beat Adi Tala cycle returning to Sam on Beat 1"
          >
            <circle cx="130" cy="120" r="82" fill="none" stroke="#1C1815" strokeWidth="2" strokeDasharray="5 5" />
            {[
              { beat: '1 (Sam)', x: 130, y: 38, highlight: true },
              { beat: '2', x: 188, y: 62, highlight: false },
              { beat: '3', x: 212, y: 120, highlight: false },
              { beat: '4', x: 188, y: 178, highlight: false },
              { beat: '5', x: 130, y: 202, highlight: false },
              { beat: '6', x: 72, y: 178, highlight: false },
              { beat: '7', x: 48, y: 120, highlight: false },
              { beat: '8', x: 72, y: 62, highlight: false },
            ].map((node) => (
              <g key={node.beat}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.highlight ? 20 : 14}
                  fill={node.highlight ? '#F2B705' : '#FBF7EE'}
                  stroke="#1C1815"
                  strokeWidth="2"
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fill="#1C1815"
                  fontSize={node.highlight ? '10' : '11'}
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {node.beat}
                </text>
              </g>
            ))}
            <text x="130" y="116" textAnchor="middle" fill="#1C1815" fontSize="11" fontFamily="monospace" fontWeight="bold">
              3× Korvai
            </text>
            <text x="130" y="132" textAnchor="middle" fill="#D95D24" fontSize="10" fontFamily="monospace">
              (mod 8 === 0)
            </text>
          </svg>
        </div>

        {/* Right: Recursive Call Stack Trace */}
        <div className="space-y-2.5 font-mono text-xs">
          <div className="rounded-lg border border-ink bg-canvas p-3">
            <div className="text-ink-muted">Frame 3 (Deepest)</div>
            <div className="mt-0.5 font-semibold text-terracotta">
              tihai_phrase(rep=3) → &quot;Ta-Di-Gi-Na-Tom&quot;
            </div>
          </div>
          <div className="rounded-lg border border-ink bg-canvas p-3">
            <div className="text-ink-muted">Frame 2 (Unwinding)</div>
            <div className="mt-0.5 font-semibold text-cobalt">
              korvai_bridge(gap=2) → karvai pause (2 matras)
            </div>
          </div>
          <div className="rounded-lg border-2 border-ink bg-marigold p-3">
            <div className="text-ink/80">Base Return (Beat 1)</div>
            <div className="mt-0.5 font-bold text-ink">
              return Sam → invariant verified at beat % 8 === 0
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
