import Card from '../components/ui/Card';
import MyPredictionsComponent from '../components/predictions/MyPredictions';

export default function MyPredictions() {
  const rows = [
    { id: 1, match: 'Argentina vs France', pick: 'HOME_WIN', stake: '0.05', status: 'Unclaimed', payout: '0.12' },
    { id: 2, match: 'Brazil vs England', pick: 'DRAW', stake: '0.10', status: 'Won', payout: '0.21' }
  ];
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <Card className="p-5">
        <h1 className="text-3xl font-extrabold">My Predictions</h1>
      </Card>
      <div className="mt-6">
        <MyPredictionsComponent rows={rows} />
      </div>
    </main>
  );
}
