import Badge from '../ui/Badge';

export default function AgentPredictionBadge({ prediction, confidence }: { prediction: string; confidence: number }) {
  return <Badge tone="agent">Agent: {prediction} {confidence}%</Badge>;
}
