import Badge from '../ui/Badge';
import ClaimButton from './ClaimButton';

export default function PredictionRow({ row }: { row: any }) {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-xl border border-navy-mid bg-navy-dark p-4 md:grid-cols-6 md:items-center">
      <div className="font-semibold">{row.match}</div>
      <div>{row.pick}</div>
      <div className="font-mono">{row.stake} OKB</div>
      <Badge tone={row.status === 'Won' ? 'settled' : row.status === 'Lost' ? 'live' : 'upcoming'}>{row.status}</Badge>
      <div className="font-mono">{row.payout}</div>
      <ClaimButton disabled={row.status !== 'Unclaimed'} />
    </div>
  );
}
