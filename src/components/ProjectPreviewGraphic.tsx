import { ProjectFile } from '../types/portfolio';

interface ProjectPreviewGraphicProps {
  kind: ProjectFile['previewKind'];
}

export function ProjectPreviewGraphic({ kind }: ProjectPreviewGraphicProps) {
  if (kind === 'finance') {
    return (
      <div className="h-full w-full bg-[#1C1815] p-4 text-canvas flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] font-mono text-marigold">
          <span>STUDENT FINANCE TRACKER</span>
          <span className="tabular-nums">BUDGET: 82% ON TRACK</span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2">
          <div className="rounded border border-white/10 bg-white/5 p-2">
            <div className="text-[10px] text-white/60">Monthly Spend</div>
            <div className="font-mono text-sm font-semibold tabular-nums text-canvas">₹4,280</div>
          </div>
          <div className="rounded border border-white/10 bg-white/5 p-2">
            <div className="text-[10px] text-white/60">Saved</div>
            <div className="font-mono text-sm font-semibold tabular-nums text-marigold">₹1,720</div>
          </div>
          <div className="rounded border border-white/10 bg-white/5 p-2">
            <div className="text-[10px] text-white/60">AI Tip</div>
            <div className="font-mono text-[11px] text-[#7BD3A8] truncate">-12% dining</div>
          </div>
        </div>

        {/* Mini bar chart */}
        <div className="flex items-end gap-2 h-14 pt-1">
          {[42, 68, 54, 85, 48, 62, 38].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className={`w-full rounded-t-sm ${i === 3 ? 'bg-terracotta' : 'bg-marigold/85'}`}
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'chaatbazaar') {
    return (
      <div className="h-full w-full bg-[#FFFDF8] p-4 text-ink flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-hairline pb-2">
          <span className="font-display text-xs font-bold tracking-tight text-terracotta">
            ChaatBazaar Wholesale
          </span>
          <span className="font-mono text-[10px] text-ink-muted">EN / தமிழ் / हिं</span>
        </div>

        <div className="space-y-1.5 my-2">
          <div className="flex items-center justify-between rounded border border-hairline bg-paper/70 px-2.5 py-1.5 text-[11px]">
            <span className="font-medium">Bulk Spices &amp; Dry Mix (10kg)</span>
            <span className="font-mono font-semibold tabular-nums text-sage">₹1,140</span>
          </div>
          <div className="flex items-center justify-between rounded border border-hairline bg-paper/70 px-2.5 py-1.5 text-[11px]">
            <span className="font-medium">Eco Serving Bowls (500 pcs)</span>
            <span className="font-mono font-semibold tabular-nums text-sage">₹680</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-ink-muted">
          <span>Doorstep Vendor Delivery</span>
          <span className="text-terracotta font-semibold">Direct Wholesale</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#24302A] p-4 text-canvas flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#A8E6C3]">
        <span>DIGITAL CLOSET AI</span>
        <span>MATCH SCORE · 94%</span>
      </div>

      <div className="grid grid-cols-3 gap-2 my-2">
        <div className="rounded border border-white/15 bg-white/10 p-2 text-center">
          <div className="mx-auto mb-1 h-7 w-7 rounded bg-marigold/85" />
          <div className="text-[10px] text-white/85 truncate">Linen Kurta</div>
        </div>
        <div className="rounded border border-white/15 bg-white/10 p-2 text-center">
          <div className="mx-auto mb-1 h-7 w-7 rounded bg-cobalt" />
          <div className="text-[10px] text-white/85 truncate">Denim Trouser</div>
        </div>
        <div className="rounded border border-white/15 bg-white/10 p-2 text-center">
          <div className="mx-auto mb-1 h-7 w-7 rounded bg-terracotta" />
          <div className="text-[10px] text-white/85 truncate">Canvas Tote</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-white/70">
        <span>Auto-Categorized · 42 Items</span>
        <span className="text-marigold">Outfit Ready</span>
      </div>
    </div>
  );
}
