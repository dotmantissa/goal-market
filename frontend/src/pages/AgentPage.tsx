import Card from '../components/ui/Card';
import AgentCard from '../components/agent/AgentCard';
import { useAgentPredictions } from '../hooks/useAgentPredictions';
import { useSocket } from '../hooks/useSocket';

export default function AgentPage() {
  useSocket();
  const { data } = useAgentPredictions();
  const predictions = data?.predictions ?? [];
  const latest = predictions[0];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <Card className="p-5">
        <h1 className="text-3xl font-extrabold">GoalMarket AI Agent</h1>
        <p className="mt-2 text-cream-dim">Autonomous predictions recorded on-chain.</p>
        <div className="mt-6 flex items-center gap-6">
          <AgentCard confidence={latest?.confidence ?? 73} />
          <div>
            <div className="text-sm uppercase tracking-[0.3em] text-teal">Latest</div>
            <div className="text-xl font-bold">{latest?.prediction ?? 'HOME_WIN'}</div>
            <p className="text-cream-dim">{latest?.reasoning ?? 'Awaiting next prediction.'}</p>
          </div>
        </div>
      </Card>
    </main>
  );
}
