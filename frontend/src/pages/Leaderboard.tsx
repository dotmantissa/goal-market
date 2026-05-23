import Card from '../components/ui/Card';

export default function Leaderboard() {
  const rows = [
    { rank: 1, user: '0x8f...12', predictions: 24, accuracy: '73%', streak: 5, won: '1.24', score: 984 },
    { rank: 2, user: '0x31...aa', predictions: 19, accuracy: '68%', streak: 4, won: '0.92', score: 937 }
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">GLOBAL LEADERBOARD</h1>
      <p className="mt-2 text-cream-dim">Updated in real-time from on-chain data</p>
      <Card className="mt-6 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy-mid/40 text-cream-dim">
            <tr>
              <th className="p-3">#</th><th>Predictor</th><th>Predictions</th><th>Accuracy</th><th>Streak</th><th>Total Won</th><th>Score</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.rank} className="border-t border-navy-mid/50">
                <td className="p-3">{row.rank}</td><td>{row.user}</td><td>{row.predictions}</td><td>{row.accuracy}</td><td>{row.streak}</td><td>{row.won} OKB</td><td>{row.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </main>
  );
}
