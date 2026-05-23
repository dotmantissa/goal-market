import Card from '../ui/Card';

export default function UserRankCard({ rank, accuracy, correct, won }: { rank: number; accuracy: string; correct: number; won: string }) {
  return <Card className="p-5">Your Rank #{rank} · {accuracy} accuracy · {correct} correct · {won} OKB won</Card>;
}
