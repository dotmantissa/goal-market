import Card from '../ui/Card';
import OddsChart from './OddsChart';
import PoolDistribution from './PoolDistribution';

const sampleOdds = [
  { time: '0m', home: 2.4, draw: 3.1, away: 2.8 },
  { time: '30m', home: 2.3, draw: 3.2, away: 2.9 },
  { time: '60m', home: 2.35, draw: 3.15, away: 2.75 }
];

export default function MarketDetailComponent() {
  return (
    <div className="space-y-6">
      <Card className="p-5">
        <h2 className="text-2xl font-extrabold">Argentina vs France</h2>
        <p className="text-cream-dim">Quarter-Final · Lusail Stadium</p>
      </Card>
      <OddsChart data={sampleOdds} />
      <Card className="p-5">
        <PoolDistribution home={52} draw={21} away={27} pool="1.24" />
      </Card>
    </div>
  );
}
