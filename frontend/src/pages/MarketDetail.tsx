import { useParams } from 'react-router-dom';
import Card from '../components/ui/Card';
import MarketDetailComponent from '../components/markets/MarketDetail';
import BetPanel from '../components/markets/BetPanel';
import AgentPredictionBadge from '../components/agent/AgentPredictionBadge';

export default function MarketDetail() {
  const { id } = useParams();
  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[2fr_1fr]">
      <section className="space-y-6">
        <Card className="p-5">
          <h1 className="text-3xl font-extrabold">Market #{id}</h1>
          <p className="mt-2 text-cream-dim">Argentina vs France • Quarter-Final • Lusail</p>
        </Card>
        <MarketDetailComponent />
        <Card className="p-5">
          <h2 className="text-xl font-bold">AI Agent Analysis</h2>
          <p className="mt-3 text-cream-dim">GoalMarket AI favors HOME WIN with controlled uncertainty.</p>
          <div className="mt-3">
            <AgentPredictionBadge prediction="HOME_WIN" confidence={73} />
          </div>
        </Card>
      </section>
      <aside>
        <BetPanel />
      </aside>
    </main>
  );
}
