import Card from '../components/ui/Card';
import LeaderboardTable from '../components/leaderboard/LeaderboardTable';
import UserRankCard from '../components/leaderboard/UserRankCard';

export default function Leaderboard() {
  const rows = [
    { rank: 1, user: '0x8f...12', predictions: 24, accuracy: '73%', streak: 5, won: '1.24', score: 984 },
    { rank: 2, user: '0x31...aa', predictions: 19, accuracy: '68%', streak: 4, won: '0.92', score: 937 }
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">GLOBAL LEADERBOARD</h1>
      <p className="mt-2 text-cream-dim">Updated in real-time from on-chain data</p>
      <div className="mt-6">
        <UserRankCard rank={42} accuracy="73%" correct={12} won="1.24" />
      </div>
      <Card className="mt-6 overflow-hidden">
        <LeaderboardTable rows={rows} />
      </Card>
    </main>
  );
}
