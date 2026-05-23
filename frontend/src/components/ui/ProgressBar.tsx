export default function ProgressBar({
  homePct,
  drawPct,
  awayPct
}: {
  homePct: number;
  drawPct: number;
  awayPct: number;
}) {
  return (
    <div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-cream/20">
        <div className="flex h-full">
          <div className="bg-teal transition-all" style={{ width: `${homePct}%` }} />
          <div className="bg-cream-dim transition-all" style={{ width: `${drawPct}%` }} />
          <div className="bg-amber transition-all" style={{ width: `${awayPct}%` }} />
        </div>
      </div>
      <div className="mt-2 flex justify-between text-xs text-cream-dim">
        <span>Home {homePct.toFixed(0)}%</span>
        <span>Draw {drawPct.toFixed(0)}%</span>
        <span>Away {awayPct.toFixed(0)}%</span>
      </div>
    </div>
  );
}
