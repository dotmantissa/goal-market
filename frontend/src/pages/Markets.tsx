import MarketCard from '../components/markets/MarketCard';

export default function Markets() {
  const markets = [
    { id: 1, homeTeam: 'Argentina', awayTeam: 'France', stage: 'Quarter-Final', status: 'LIVE' },
    { id: 2, homeTeam: 'Brazil', awayTeam: 'Spain', stage: 'Semi-Final', status: 'UPCOMING' }
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">Markets</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {markets.map((market) => <MarketCard key={market.id} market={market} />)}
      </div>
    </main>
  );
}
