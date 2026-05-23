import { useParams } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function MarketDetail() {
  const { id } = useParams();
  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[2fr_1fr]">
      <section className="space-y-6">
        <Card className="p-5">
          <h1 className="text-3xl font-extrabold">Market #{id}</h1>
          <p className="mt-2 text-cream-dim">Argentina vs France • Quarter-Final • Lusail</p>
        </Card>
        <Card className="p-5">
          <h2 className="text-xl font-bold">AI Agent Analysis</h2>
          <p className="mt-3 text-cream-dim">GoalMarket AI favors HOME WIN with controlled uncertainty.</p>
        </Card>
      </section>
      <aside>
        <Card className="sticky top-24 p-5">
          <h2 className="text-xl font-bold">Place Prediction</h2>
          <div className="mt-4 space-y-2">
            <Button className="w-full border border-teal bg-teal/10">HOME WIN</Button>
            <Button className="w-full border border-navy-mid">DRAW</Button>
            <Button className="w-full border border-navy-mid">AWAY WIN</Button>
          </div>
          <input className="mt-4 w-full rounded-lg border border-navy-mid bg-navy px-3 py-2 font-mono" defaultValue="0.05" />
          <Button className="mt-4 w-full bg-teal text-navy">Place Prediction</Button>
        </Card>
      </aside>
    </main>
  );
}
