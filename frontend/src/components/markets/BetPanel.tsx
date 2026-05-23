import Button from '../ui/Button';
import Card from '../ui/Card';

export default function BetPanel({
  locked = false,
  settled = false
}: {
  locked?: boolean;
  settled?: boolean;
}) {
  return (
    <Card className="sticky top-24 p-5">
      <h2 className="text-xl font-bold">Place Prediction</h2>
      <p className="mt-2 text-sm text-cream-dim">
        {settled ? 'Market settled - claim winnings' : locked ? 'Betting closed - match in progress' : 'Select an outcome and stake OKB.'}
      </p>
      <div className="mt-4 grid gap-2">
        <Button variant="ghost">HOME WIN</Button>
        <Button variant="ghost">DRAW</Button>
        <Button variant="ghost">AWAY WIN</Button>
      </div>
      <input className="mt-4 w-full rounded-lg border border-navy-mid bg-navy px-3 py-2 font-mono text-cream" defaultValue="0.05" />
      <Button variant="primary" className="mt-4 w-full">Place Prediction</Button>
    </Card>
  );
}
