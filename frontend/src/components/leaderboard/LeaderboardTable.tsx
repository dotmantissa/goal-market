import { useRipple } from '../../hooks/useRipple';
import Badge from '../ui/Badge';

export default function LeaderboardTable({ rows }: { rows: Array<any> }) {
  const ripple = useRipple('teal');
  return (
    <table className="w-full text-left text-sm">
      <thead className="bg-navy-mid/40 text-cream-dim">
        <tr>
          <th className="p-3">#</th><th>Predictor</th><th>Predictions</th><th>Accuracy</th><th>Streak</th><th>Total Won</th><th>Score</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.rank} className="border-t border-navy-mid/50 hover:bg-navy-mid/20" onClick={ripple}>
            <td className="p-3">{row.rank}</td>
            <td>{row.user}</td>
            <td>{row.predictions}</td>
            <td><Badge tone="settled">{row.accuracy}</Badge></td>
            <td>{row.streak}</td>
            <td>{row.won} OKB</td>
            <td className="font-mono">{row.score}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
