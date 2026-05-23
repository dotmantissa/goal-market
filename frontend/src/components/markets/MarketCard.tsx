import { Link } from 'react-router-dom';
import Card from '../ui/Card';

export default function MarketCard({ market }: { market: any }) {
  return (
    <Link to={`/markets/${market.id}`}>
      <Card className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-cream-dim">{market.stage ?? 'Stage'}</div>
            <div className="mt-2 text-lg font-extrabold">{market.homeTeam} vs {market.awayTeam}</div>
          </div>
          <div className="rounded-full border border-navy-mid px-3 py-1 text-xs text-cream-dim">{market.status ?? 'OPEN'}</div>
        </div>
      </Card>
    </Link>
  );
}
