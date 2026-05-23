import ProgressBar from '../ui/ProgressBar';

export default function PoolDistribution({
  home,
  draw,
  away,
  pool
}: {
  home: number;
  draw: number;
  away: number;
  pool: string;
}) {
  const total = home + draw + away || 1;
  return (
    <div className="space-y-3">
      <ProgressBar homePct={(home / total) * 100} drawPct={(draw / total) * 100} awayPct={(away / total) * 100} />
      <div className="text-sm text-cream-dim">Total pool: <span className="font-mono text-cream">{pool} OKB</span></div>
    </div>
  );
}
