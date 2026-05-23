import Card from '../components/ui/Card';
import MarketCard from '../components/markets/MarketCard';

export default function Home() {
  const markets = [{ id: 1, homeTeam: 'Argentina', awayTeam: 'France', stage: 'QF', status: 'OPEN' }];
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="text-5xl font-extrabold leading-none text-cream md:text-7xl">
            <div>PREDICT.</div>
            <div className="text-teal">STAKE.</div>
            <div>WIN.</div>
          </div>
          <p className="mt-6 max-w-xl text-lg text-cream-dim">The AI-powered World Cup prediction market on X Layer. Stake OKB, follow the AI agent, climb the leaderboard.</p>
        </div>
        <Card className="p-5">
          <div className="text-sm uppercase tracking-[0.3em] text-teal">Latest Agent Prediction</div>
          <div className="mt-4 text-2xl font-extrabold">HOME WIN</div>
          <p className="mt-3 text-cream-dim">Market pressure and recent form favor the home side.</p>
        </Card>
      </section>
      <section className="mt-10">
        <div className="mb-4 flex items-center gap-2 text-xl font-bold"><span className="h-2 w-2 rounded-full bg-teal" /> LIVE MARKETS</div>
        <div className="grid gap-4 md:grid-cols-3">
          {markets.map((m) => <MarketCard key={m.id} market={m} />)}
        </div>
      </section>
    </main>
  );
}
